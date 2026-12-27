// Dual-Transport Multiplayer Manager:
// 1. WebSocket room server (works across LAN / internet / separate devices via `npm run server`)
// 2. Zero-config BroadcastChannel fallback (works instantaneously across multiple browser tabs!)
import type { CarConfig, NetCarState, NetRoomState, TimeOfDay, TrackId, WeatherMode, WeatherState } from '../types';

export interface MultiplayerEvents {
  onStatus?: (connected: boolean, mode: 'ws' | 'local' | 'offline', note?: string) => void;
  onRoomState?: (room: NetRoomState | null) => void;
  onRaceStart?: (room: NetRoomState, seed: number) => void;
  onRemoteCarState?: (state: NetCarState) => void;
  onWeatherSync?: (weather: WeatherState) => void;
  onError?: (msg: string) => void;
}

export class MultiplayerClient {
  public myId: string = 'local_' + Math.random().toString(36).slice(2, 9);
  public room: NetRoomState | null = null;
  public transport: 'ws' | 'local' | 'offline' = 'offline';
  public remoteStates = new Map<string, NetCarState>();

  private ws: WebSocket | null = null;
  private bc: BroadcastChannel | null = null;
  private events: MultiplayerEvents;
  private lastSend = 0;

  constructor(events: MultiplayerEvents) {
    this.events = events;
    this.tryConnectWS();
  }

  public get isHost(): boolean {
    if (!this.room) return true;
    const me = this.room.players.find((p) => p.id === this.myId);
    return !!me?.isHost;
  }

  public tryConnectWS(): void {
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    const url = `${proto}://${location.host}/ws`;
    try {
      const ws = new WebSocket(url);
      const timer = setTimeout(() => {
        if (ws.readyState !== WebSocket.OPEN) {
          ws.close();
          this.fallbackToBroadcast();
        }
      }, 1500);

      ws.onopen = () => {
        clearTimeout(timer);
        this.ws = ws;
        this.transport = 'ws';
        this.events.onStatus?.(true, 'ws', 'Online WS server connected');
      };
      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data));
          this.handleMessage(msg);
        } catch {}
      };
      ws.onerror = () => {
        clearTimeout(timer);
        if (this.transport !== 'ws') this.fallbackToBroadcast();
      };
      ws.onclose = () => {
        if (this.transport === 'ws') {
          this.transport = 'offline';
          this.ws = null;
          this.events.onStatus?.(false, 'offline', 'Disconnected');
        }
      };
    } catch {
      this.fallbackToBroadcast();
    }
  }

  private fallbackToBroadcast(): void {
    if (this.bc) return;
    if (typeof BroadcastChannel === 'undefined') {
      this.transport = 'offline';
      this.events.onStatus?.(false, 'offline', 'Multiplayer unavailable');
      return;
    }
    this.bc = new BroadcastChannel('apex_gp_multiplayer_v1');
    this.transport = 'local';
    this.events.onStatus?.(true, 'local', 'Multi-Tab Sync Ready (open a 2nd tab to join!)');
    this.bc.onmessage = (ev) => {
      const msg = ev.data;
      if (!msg || msg._sender === this.myId) return;
      this.handleLocalMessage(msg);
    };
  }

  private handleMessage(msg: any): void {
    switch (msg.type) {
      case 'welcome':
        this.myId = msg.id;
        break;
      case 'room_state':
        this.room = msg.room;
        this.events.onRoomState?.(msg.room);
        break;
      case 'race_start':
        this.room = msg.room;
        this.remoteStates.clear();
        this.events.onRaceStart?.(msg.room, msg.seed);
        break;
      case 'car_state':
        if (msg.state && msg.state.id !== this.myId) {
          this.remoteStates.set(msg.state.id, msg.state);
          this.events.onRemoteCarState?.(msg.state);
        }
        break;
      case 'weather_sync':
        if (msg.weather) this.events.onWeatherSync?.(msg.weather);
        break;
      case 'error':
        this.events.onError?.(msg.message || 'Multiplayer error');
        break;
    }
  }

  private handleLocalMessage(msg: any): void {
    if (msg.type === 'local_join_req' && this.room && this.isHost && this.room.code === msg.code) {
      if (!this.room.players.some((p) => p.id === msg.player.id)) {
        this.room.players.push(msg.player);
      }
      this.events.onRoomState?.(this.room);
      this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
    } else if (msg.type === 'local_update_player' && this.room && this.isHost && this.room.code === msg.code) {
      const p = this.room.players.find((x) => x.id === msg.player.id);
      if (p) Object.assign(p, msg.player);
      this.events.onRoomState?.(this.room);
      this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
    } else if (msg.type === 'room_state' && this.room && msg.room?.code === this.room.code) {
      this.room = msg.room;
      this.events.onRoomState?.(msg.room);
    } else if (msg.type === 'room_state' && !this.room && msg.room) {
      if (msg.room.players.some((p: any) => p.id === this.myId)) {
        this.room = msg.room;
        this.events.onRoomState?.(msg.room);
      }
    } else if (msg.type === 'race_start' && this.room && msg.room?.code === this.room.code) {
      this.room = msg.room;
      this.remoteStates.clear();
      this.events.onRaceStart?.(msg.room, msg.seed);
    } else if (msg.type === 'car_state' && msg.state && this.room?.code === msg.code) {
      this.remoteStates.set(msg.state.id, msg.state);
      this.events.onRemoteCarState?.(msg.state);
    } else if (msg.type === 'weather_sync' && msg.weather && this.room?.code === msg.code) {
      this.events.onWeatherSync?.(msg.weather);
    }
  }

  private sendWS(payload: object): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    }
  }

  public createRoom(car: CarConfig, trackId: TrackId, weatherMode: WeatherMode, timeOfDay: TimeOfDay, laps: number, aiCount: number): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'create_room', name: car.driverName, car, trackId, weatherMode, timeOfDay, laps, aiCount });
      return;
    }
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    this.room = {
      code,
      trackId,
      weatherMode,
      timeOfDay,
      laps,
      aiCount,
      phase: 'lobby',
      players: [{ id: this.myId, name: car.driverName, ready: true, isHost: true, car }],
    };
    this.events.onRoomState?.(this.room);
    this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
  }

  public joinRoom(code: string, car: CarConfig): void {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      this.events.onError?.('Enter a 4-letter room code.');
      return;
    }
    if (this.transport === 'ws') {
      this.sendWS({ type: 'join_room', code: clean, name: car.driverName, car });
      return;
    }
    // Same-browser tab join
    this.bc?.postMessage({
      type: 'local_join_req',
      code: clean,
      player: { id: this.myId, name: car.driverName, ready: false, isHost: false, car },
      _sender: this.myId,
    });
  }

  public updatePlayer(car: CarConfig, ready: boolean): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'update_player', name: car.driverName, car, ready });
      return;
    }
    if (!this.room) return;
    const me = this.room.players.find((p) => p.id === this.myId);
    if (me) {
      me.car = car;
      me.name = car.driverName;
      me.ready = ready;
    }
    this.events.onRoomState?.(this.room);
    if (this.isHost) {
      this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
    } else {
      this.bc?.postMessage({ type: 'local_update_player', code: this.room.code, player: me, _sender: this.myId });
    }
  }

  public updateSettings(patch: Partial<Pick<NetRoomState, 'trackId' | 'weatherMode' | 'timeOfDay' | 'laps' | 'aiCount'>>): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'update_settings', ...patch });
      return;
    }
    if (!this.room || !this.isHost) return;
    Object.assign(this.room, patch);
    this.events.onRoomState?.(this.room);
    this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
  }

  public startRace(): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'start_race' });
      return;
    }
    if (!this.room || !this.isHost) return;
    this.room.phase = 'racing';
    const seed = Math.floor(Math.random() * 1e9);
    this.remoteStates.clear();
    this.events.onRaceStart?.(this.room, seed);
    this.bc?.postMessage({ type: 'race_start', room: this.room, seed, _sender: this.myId });
  }

  public leaveRoom(): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'leave_room' });
    }
    this.room = null;
    this.remoteStates.clear();
    this.events.onRoomState?.(null);
  }

  public sendCarState(state: NetCarState): void {
    if (!this.room) return;
    const now = performance.now();
    if (now - this.lastSend < 38) return; // ~26 Hz low-bandwidth snapshot broadcast
    this.lastSend = now;
    if (this.transport === 'ws') {
      this.sendWS({ type: 'car_state', state });
    } else if (this.bc) {
      this.bc.postMessage({ type: 'car_state', code: this.room.code, state: { ...state, id: this.myId }, _sender: this.myId });
    }
  }

  public sendWeatherSync(weather: WeatherState): void {
    if (!this.room || !this.isHost) return;
    if (this.transport === 'ws') {
      this.sendWS({ type: 'weather_sync', weather });
    } else if (this.bc) {
      this.bc.postMessage({ type: 'weather_sync', code: this.room.code, weather, _sender: this.myId });
    }
  }

  public dispose(): void {
    this.ws?.close();
    this.bc?.close();
  }
}
