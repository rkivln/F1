// Dual-Transport Resilient Multiplayer Manager:
// 1. Auto-reconnecting WebSocket client (tries same-origin /ws proxy AND direct :8080/ws) with RTT ping & public room browser
// 2. Instantaneous BroadcastChannel multi-tab local sync fallback with live room discovery!
import type {
  AIDifficulty,
  CarConfig,
  NetCarState,
  NetRoomState,
  PublicRoomSummary,
  RaceMode,
  TimeOfDay,
  TrackId,
  WeatherMode,
  WeatherState,
} from '../types';

export interface ChatMessage {
  from: string;
  color: string;
  text: string;
  t: number;
}

export interface MultiplayerEvents {
  onStatus?: (connected: boolean, mode: 'ws' | 'local' | 'offline', note?: string) => void;
  onRoomState?: (room: NetRoomState | null) => void;
  onRoomsList?: (rooms: PublicRoomSummary[]) => void;
  onPing?: (pingMs: number) => void;
  onChat?: (msg: ChatMessage) => void;
  onRaceStart?: (room: NetRoomState, seed: number) => void;
  onRemoteCarState?: (state: NetCarState) => void;
  onWeatherSync?: (weather: WeatherState) => void;
  onError?: (msg: string) => void;
}

export class MultiplayerClient {
  public myId: string = 'local_' + Math.random().toString(36).slice(2, 9);
  public room: NetRoomState | null = null;
  public publicRooms: PublicRoomSummary[] = [];
  public transport: 'ws' | 'local' | 'offline' = 'offline';
  public pingMs = 0;
  public remoteStates = new Map<string, NetCarState>();

  private ws: WebSocket | null = null;
  private bc: BroadcastChannel | null = null;
  private events: MultiplayerEvents;
  private lastSend = 0;
  private seq = 0;
  private reconnectTimer: number | null = null;
  private pingTimer: number | null = null;
  private retryDelayMs = 2000;
  private disposed = false;
  private lastRoomBeaconMs = 0;

  constructor(events: MultiplayerEvents) {
    this.events = events;
    this.tryConnectWS();
    this.pingTimer = window.setInterval(() => this.tickHeartbeat(), 2500);
  }

  public get isHost(): boolean {
    if (!this.room) return true;
    const me = this.room.players.find((p) => p.id === this.myId);
    return !!me?.isHost;
  }

  public reconnectNow(): void {
    this.retryDelayMs = 2000;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    this.tryConnectWS();
  }

  public tryConnectWS(): void {
    if (this.disposed) return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;

    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    const candidates = [`${proto}://${location.host}/ws`];
    if (location.port && location.port !== '8080') {
      candidates.push(`${proto}://${location.hostname}:8080/ws`);
    }

    const attempt = (idx: number) => {
      if (this.disposed || idx >= candidates.length) {
        this.fallbackToBroadcast();
        this.scheduleReconnect();
        return;
      }
      const url = candidates[idx];
      let settled = false;
      try {
        const ws = new WebSocket(url);
        const timer = window.setTimeout(() => {
          if (!settled && ws.readyState !== WebSocket.OPEN) {
            settled = true;
            try { ws.close(); } catch {}
            attempt(idx + 1);
          }
        }, 1600);

        ws.onopen = () => {
          settled = true;
          clearTimeout(timer);
          if (this.bc) {
            this.bc.close();
            this.bc = null;
          }
          this.ws = ws;
          this.transport = 'ws';
          this.retryDelayMs = 2000;
          this.events.onStatus?.(true, 'ws', 'Online WS Server Connected');
          this.sendWS({ type: 'ping', t: performance.now() });
          this.requestRoomsList();
        };

        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data));
            this.handleMessage(msg);
          } catch {}
        };

        ws.onerror = () => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            try { ws.close(); } catch {}
            attempt(idx + 1);
          }
        };

        ws.onclose = () => {
          if (this.ws === ws) {
            this.ws = null;
            this.transport = 'offline';
            this.pingMs = 0;
            this.events.onPing?.(0);
            this.events.onStatus?.(false, 'offline', 'Connection lost — retrying...');
            this.fallbackToBroadcast();
            this.scheduleReconnect();
          }
        };
      } catch {
        attempt(idx + 1);
      }
    };

    attempt(0);
  }

  private scheduleReconnect(): void {
    if (this.disposed || this.reconnectTimer !== null) return;
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.retryDelayMs = Math.min(12000, Math.round(this.retryDelayMs * 1.35));
      this.tryConnectWS();
    }, this.retryDelayMs);
  }

  private tickHeartbeat(): void {
    if (this.transport === 'ws' && this.ws?.readyState === WebSocket.OPEN) {
      this.sendWS({ type: 'ping', t: performance.now() });
    } else if (this.transport === 'local' && this.bc) {
      // Broadcast room existence across tabs so Public Browser discovers multi-tab rooms too!
      if (this.room && this.isHost && this.room.isPublic !== false && performance.now() - this.lastRoomBeaconMs > 1800) {
        this.lastRoomBeaconMs = performance.now();
        this.bc.postMessage({
          type: 'local_room_beacon',
          summary: {
            code: this.room.code,
            trackId: this.room.trackId,
            raceMode: this.room.raceMode || 'grand_prix',
            weatherMode: this.room.weatherMode,
            laps: this.room.laps,
            playerCount: this.room.players.length,
            maxPlayers: 12,
            hostName: this.room.players[0]?.name || 'HOST',
            phase: this.room.phase,
          } satisfies PublicRoomSummary,
          _sender: this.myId,
        });
      }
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
    this.events.onStatus?.(true, 'local', 'Multi-Tab Sync Ready (run `npm run server` for cross-device WS)');
    this.bc.onmessage = (ev) => {
      const msg = ev.data;
      if (!msg || msg._sender === this.myId) return;
      this.handleLocalMessage(msg);
    };
    this.requestRoomsList();
  }

  public requestRoomsList(): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'list_rooms' });
    } else if (this.bc) {
      this.bc.postMessage({ type: 'local_list_req', _sender: this.myId });
    }
  }

  private handleMessage(msg: any): void {
    switch (msg.type) {
      case 'welcome':
        this.myId = msg.id;
        if (Array.isArray(msg.rooms)) {
          this.publicRooms = msg.rooms;
          this.events.onRoomsList?.(this.publicRooms);
        }
        break;
      case 'rooms_list':
        this.publicRooms = msg.rooms || [];
        this.events.onRoomsList?.(this.publicRooms);
        break;
      case 'pong':
        if (typeof msg.t === 'number') {
          this.pingMs = Math.max(1, Math.round(performance.now() - msg.t));
          this.events.onPing?.(this.pingMs);
        }
        break;
      case 'room_state':
        this.room = msg.room;
        this.events.onRoomState?.(msg.room);
        break;
      case 'chat':
        this.events.onChat?.({ from: msg.from, color: msg.color, text: msg.text, t: msg.t });
        break;
      case 'race_start':
        this.room = msg.room;
        this.remoteStates.clear();
        this.events.onRaceStart?.(msg.room, msg.seed);
        break;
      case 'car_state':
        if (msg.state && msg.state.id !== this.myId) {
          const prev = this.remoteStates.get(msg.state.id);
          if (prev?.seq && msg.state.seq && msg.state.seq < prev.seq) return;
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
    if (msg.type === 'local_list_req' && this.room && this.isHost && this.room.isPublic !== false) {
      this.bc?.postMessage({
        type: 'local_room_beacon',
        summary: {
          code: this.room.code,
          trackId: this.room.trackId,
          raceMode: this.room.raceMode || 'grand_prix',
          weatherMode: this.room.weatherMode,
          laps: this.room.laps,
          playerCount: this.room.players.length,
          maxPlayers: 12,
          hostName: this.room.players[0]?.name || 'HOST',
          phase: this.room.phase,
        } satisfies PublicRoomSummary,
        _sender: this.myId,
      });
    } else if (msg.type === 'local_room_beacon' && msg.summary) {
      const s = msg.summary as PublicRoomSummary;
      const idx = this.publicRooms.findIndex((r) => r.code === s.code);
      if (idx >= 0) this.publicRooms[idx] = s;
      else this.publicRooms.push(s);
      this.events.onRoomsList?.([...this.publicRooms]);
    } else if (msg.type === 'local_join_req' && this.room && this.isHost && this.room.code === msg.code) {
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
    } else if (msg.type === 'chat' && this.room?.code === msg.code) {
      this.events.onChat?.({ from: msg.from, color: msg.color, text: msg.text, t: msg.t });
    } else if (msg.type === 'race_start' && this.room && msg.room?.code === this.room.code) {
      this.room = msg.room;
      this.remoteStates.clear();
      this.events.onRaceStart?.(msg.room, msg.seed);
    } else if (msg.type === 'car_state' && msg.state && this.room?.code === msg.code) {
      const prev = this.remoteStates.get(msg.state.id);
      if (prev?.seq && msg.state.seq && msg.state.seq < prev.seq) return;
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

  public createRoom(
    car: CarConfig,
    trackId: TrackId,
    weatherMode: WeatherMode,
    timeOfDay: TimeOfDay,
    laps: number,
    aiCount: number,
    raceMode: RaceMode = 'grand_prix',
    difficulty: AIDifficulty = 'pro',
    isPublic = true
  ): void {
    if (this.transport === 'ws') {
      this.sendWS({
        type: 'create_room',
        name: car.driverName,
        car,
        trackId,
        raceMode,
        difficulty,
        weatherMode,
        timeOfDay,
        laps,
        aiCount,
        isPublic,
      });
      return;
    }
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    this.room = {
      code,
      trackId,
      raceMode,
      difficulty,
      weatherMode,
      timeOfDay,
      laps,
      aiCount,
      isPublic,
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
    this.bc?.postMessage({
      type: 'local_join_req',
      code: clean,
      player: { id: this.myId, name: car.driverName, ready: false, isHost: false, car },
      _sender: this.myId,
    });
  }

  public updatePlayer(car: CarConfig, ready: boolean): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'update_player', name: car.driverName, car, ready, pingMs: this.pingMs });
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

  public updateSettings(
    patch: Partial<Pick<NetRoomState, 'trackId' | 'raceMode' | 'difficulty' | 'weatherMode' | 'timeOfDay' | 'laps' | 'aiCount' | 'isPublic'>>
  ): void {
    if (this.transport === 'ws') {
      this.sendWS({ type: 'update_settings', ...patch });
      return;
    }
    if (!this.room || !this.isHost) return;
    Object.assign(this.room, patch);
    this.events.onRoomState?.(this.room);
    this.bc?.postMessage({ type: 'room_state', room: this.room, _sender: this.myId });
  }

  public sendChat(text: string, car: CarConfig): void {
    const clean = text.trim();
    if (!clean || !this.room) return;
    if (this.transport === 'ws') {
      this.sendWS({ type: 'chat', text: clean });
      return;
    }
    const msg: ChatMessage = { from: car.driverName, color: car.primaryColor, text: clean, t: Date.now() };
    this.events.onChat?.(msg);
    this.bc?.postMessage({ type: 'chat', code: this.room.code, ...msg, _sender: this.myId });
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
    if (now - this.lastSend < 33) return; // ~30 Hz snappy telemetry sync
    this.lastSend = now;
    const packet = { ...state, seq: ++this.seq };
    if (this.transport === 'ws') {
      this.sendWS({ type: 'car_state', state: packet });
    } else if (this.bc) {
      this.bc.postMessage({ type: 'car_state', code: this.room.code, state: { ...packet, id: this.myId }, _sender: this.myId });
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
    this.disposed = true;
    if (this.reconnectTimer !== null) clearTimeout(this.reconnectTimer);
    if (this.pingTimer !== null) clearInterval(this.pingTimer);
    this.ws?.close();
    this.bc?.close();
  }
}
