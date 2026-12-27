import {
  AI_DIFFICULTIES,
  CAR_MODELS,
  LIVERY_PRESETS,
  RACE_EVENTS,
  RACE_MODES,
  TRACK_LIST,
  type AIDifficulty,
  type AeroStyle,
  type AppScreen,
  type CarConfig,
  type CarModelId,
  type CarbonFinish,
  type GameMode,
  type GraphicsSettings,
  type NetRoomState,
  type PlayerRecords,
  type PublicRoomSummary,
  type RaceEventMeta,
  type RaceMode,
  type RimStyle,
  type StandingEntry,
  type TelemetrySnapshot,
  type TimeOfDay,
  type TireCompound,
  type TrackId,
  type WeatherMode,
  type WeatherState,
  type WingProfile,
} from '../types';
import type { ChatMessage } from '../game/multiplayer';

export interface UIActions {
  onStartRace: (mode: GameMode) => void;
  onStartEvent: (ev: RaceEventMeta) => void;
  onStartChampionship: (difficulty: AIDifficulty, reset: boolean) => void;
  onOpenEvents: () => void;
  onOpenGarage: () => void;
  onOpenLobby: () => void;
  onBackMenu: () => void;
  onCarChange: (cfg: CarConfig) => void;
  onGraphicsChange: (g: GraphicsSettings) => void;
  onSelectTrack: (t: TrackId) => void;
  onSelectWeather: (w: WeatherMode) => void;
  onSelectTime: (tod: TimeOfDay) => void;
  onSelectLaps: (laps: number) => void;
  onSelectAI: (n: number) => void;
  onToggleMute: () => boolean;
  onCycleCamera: () => void;
  onResetCar: () => void;
  onPitStop: () => void;
  onCreateRoom: (isPublic: boolean) => void;
  onJoinRoom: (code: string) => void;
  onLeaveRoom: () => void;
  onToggleReady: () => void;
  onStartMPRace: () => void;
  onRoomSettings: (patch: Partial<Pick<NetRoomState, 'trackId' | 'raceMode' | 'difficulty' | 'weatherMode' | 'timeOfDay' | 'laps' | 'aiCount' | 'isPublic'>>) => void;
  onReconnectMP: () => void;
  onRefreshRooms: () => void;
  onSendChat: (text: string) => void;
}

function fmtMs(ms: number): string {
  if (!ms || ms <= 0) return '--:--.---';
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = Math.floor(ms % 1000);
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
}

export class ApexUI {
  private root: HTMLElement;
  private actions: UIActions;
  public screen: AppScreen = 'menu';
  public trackId: TrackId = 'spa';
  public raceMode: RaceMode = 'grand_prix';
  public difficulty: AIDifficulty = 'pro';
  public weatherMode: WeatherMode = 'dynamic';
  public timeOfDay: TimeOfDay = 'golden';
  public laps = 3;
  public aiCount = 7;
  public car: CarConfig;
  public graphics: GraphicsSettings;
  public records: PlayerRecords;
  public activeEvent: RaceEventMeta | null = null;
  public room: NetRoomState | null = null;
  public publicRooms: PublicRoomSummary[] = [];
  public chatLog: ChatMessage[] = [];
  public mpConnected = false;
  public mpMode: 'ws' | 'local' | 'offline' = 'offline';
  public mpModeLabel = 'CONNECTING...';
  public mpError = '';
  public pingMs = 0;
  public isReady = false;
  public myId = '';
  private createPublicRoom = true;
  private garageTab: 'chassis' | 'livery' | 'aero' | 'setup' = 'chassis';
  private settingsOpen = false;
  private settingsTab: 'race' | 'controls' | 'graphics' = 'race';
  private lastStandings: StandingEntry[] = [];
  private lastEarnedMedal: 'gold' | 'silver' | 'bronze' | null = null;

  constructor(root: HTMLElement, car: CarConfig, graphics: GraphicsSettings, records: PlayerRecords, actions: UIActions) {
    this.root = root;
    this.car = car;
    this.graphics = graphics;
    this.records = records;
    this.actions = actions;
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && this.settingsOpen) {
        this.settingsOpen = false;
        this.render();
      }
    });
    this.render();
  }

  public setScreen(screen: AppScreen): void {
    this.screen = screen;
    this.settingsOpen = false;
    this.render();
  }

  public setRoom(room: NetRoomState | null): void {
    const prevCode = this.room?.code;
    this.room = room;
    if (room?.code !== prevCode) this.chatLog = [];
    if (this.screen === 'lobby') this.render();
  }

  public setPublicRooms(rooms: PublicRoomSummary[]): void {
    this.publicRooms = rooms;
    if (this.screen === 'lobby' && !this.room) this.render();
  }

  public setPing(ms: number): void {
    this.pingMs = ms;
    const el = this.root.querySelector('#mp-ping-badge');
    if (el) el.textContent = ms > 0 ? `${ms} ms` : '-- ms';
    const hudPing = this.root.querySelector('#hud-ping');
    if (hudPing) hudPing.textContent = ms > 0 ? `${ms}ms` : '';
  }

  public addChatMessage(msg: ChatMessage): void {
    this.chatLog.push(msg);
    if (this.chatLog.length > 30) this.chatLog.shift();
    if (this.screen === 'lobby' && this.room) {
      const box = this.root.querySelector('#chat-log');
      if (box) {
        box.innerHTML = this.renderChatRows();
        box.scrollTop = box.scrollHeight;
      }
    }
  }

  public setMpStatus(connected: boolean, mode: 'ws' | 'local' | 'offline', note?: string): void {
    this.mpConnected = connected;
    this.mpMode = mode;
    this.mpModeLabel =
      mode === 'ws'
        ? 'ONLINE WS SERVER CONNECTED'
        : mode === 'local'
          ? 'MULTI-TAB SYNC (LOCAL BROWSER)'
          : note || 'OFFLINE — RETRYING';
    if (this.screen === 'lobby') this.render();
  }

  public setMpError(msg: string): void {
    this.mpError = msg;
    if (this.screen === 'lobby') this.render();
    setTimeout(() => {
      if (this.mpError === msg) {
        this.mpError = '';
        if (this.screen === 'lobby') this.render();
      }
    }, 3500);
  }

  public showResults(standings: StandingEntry[], earnedMedal: 'gold' | 'silver' | 'bronze' | null = null): void {
    this.lastStandings = standings;
    this.lastEarnedMedal = earnedMedal;
    this.screen = 'results';
    this.render();
  }

  public setCountdown(value: number, label: string): void {
    const el = this.root.querySelector('#cd-wrap');
    if (!el) return;
    if (value === 0) {
      el.innerHTML = `<div class="countdown-lights">${Array(5).fill('<div class="cd-light green"></div>').join('')}</div><div class="cd-label" style="color:#22c55e">${label}</div>`;
      setTimeout(() => {
        const w = this.root.querySelector('#cd-wrap');
        if (w) w.innerHTML = '';
      }, 1100);
    } else if (value > 0 && value <= 5) {
      const lit = 6 - value;
      el.innerHTML = `<div class="countdown-lights">${Array.from({ length: 5 }, (_, i) => `<div class="cd-light ${i < lit ? 'red' : ''}"></div>`).join('')}</div><div class="cd-label">${label}</div>`;
    }
  }

  public updateHUD(
    p1: TelemetrySnapshot,
    p2: TelemetrySnapshot | null,
    standings: StandingEntry[],
    weather: WeatherState,
    minimap: { points: Array<{ x: number; z: number }>; cars: Array<{ x: number; z: number; color: string; isPlayer: boolean }> }
  ): void {
    if (this.screen !== 'racing') return;

    const tower = this.root.querySelector('#tower-rows');
    if (tower) {
      tower.innerHTML = standings
        .slice(0, 10)
        .map(
          (s) => `<div class="tower-row ${s.isPlayer ? 'me' : ''}" style="${s.eliminated ? 'opacity:0.42;text-decoration:line-through' : ''}">
            <span>${s.position}</span>
            <span class="tower-color" style="background:${s.color}"></span>
            <span>${s.name.slice(0, 9)}${s.isFastestLap ? ' <span style="color:#d946ef">FL</span>' : ''}</span>
            <span style="color:${s.eliminated ? '#ff2a3c' : '#8b95a7'}">${s.gapText}</span>
          </div>`
        )
        .join('');
    }

    const lapEl = this.root.querySelector('#hud-lap');
    if (lapEl) {
      lapEl.textContent =
        p1.raceMode === 'elimination' && typeof p1.elimTimerSec === 'number'
          ? `KO IN ${p1.elimTimerSec}S • LAP ${p1.lap}/${p1.totalLaps}`
          : `LAP ${p1.lap}/${p1.totalLaps}`;
    }
    const timeEl = this.root.querySelector('#hud-time');
    if (timeEl) timeEl.textContent = fmtMs(p1.currentLapMs);
    const bestEl = this.root.querySelector('#hud-best');
    if (bestEl) {
      const fl = p1.fastestLapMs && p1.fastestLapMs > 0 ? ` • FL ${fmtMs(p1.fastestLapMs)}` : '';
      bestEl.textContent = `BEST ${fmtMs(p1.bestLapMs)}${fl}`;
    }
    const wxEl = this.root.querySelector('#hud-wx');
    if (wxEl) wxEl.textContent = `${weather.phaseLabel} • ${Math.round(weather.wetness * 100)}% WET • ${Math.round(weather.trackTemp)}°C`;

    const pingEl = this.root.querySelector('#hud-ping');
    if (pingEl) pingEl.textContent = typeof p1.pingMs === 'number' && p1.pingMs > 0 ? `${p1.pingMs}ms` : '';

    const banner = this.root.querySelector('#status-banner');
    if (banner) {
      banner.classList.toggle('hidden', !p1.statusBanner);
      if (p1.statusBanner) banner.textContent = p1.statusBanner;
    }

    const gearEl = this.root.querySelector('#tele-gear');
    if (gearEl) gearEl.textContent = p1.gear === -1 ? 'R' : p1.gear === 0 ? 'N' : String(p1.gear);
    const spdEl = this.root.querySelector('#tele-speed');
    if (spdEl) spdEl.textContent = String(p1.speedKmh);

    const thr = this.root.querySelector('#bar-thr') as HTMLElement | null;
    if (thr) thr.style.width = `${Math.round(p1.throttle * 100)}%`;
    const brk = this.root.querySelector('#bar-brk') as HTMLElement | null;
    if (brk) brk.style.width = `${Math.round(p1.brake * 100)}%`;

    const leds = this.root.querySelector('#rpm-leds');
    if (leds) {
      const ratio = p1.rpm / p1.maxRpm;
      leds.innerHTML = Array.from({ length: 12 }, (_, i) => {
        const thresh = 0.48 + (i / 12) * 0.48;
        const cls = ratio >= thresh ? (i < 4 ? 'g' : i < 8 ? 'r' : 'b') : '';
        return `<div class="rpm-led ${cls}"></div>`;
      }).join('');
    }

    const drs = this.root.querySelector('#flag-drs');
    if (drs) {
      drs.className = `flag-pill ${p1.drsActive ? 'drs-on' : p1.drsAvailable ? 'drs-avail' : ''}`;
      drs.textContent = p1.drsActive ? 'DRS OPEN' : p1.drsAvailable ? 'DRS [F]' : (p1.slipstream && p1.slipstream > 0.25 ? 'TOW!' : 'DRS');
    }
    const ers = this.root.querySelector('#flag-ers');
    if (ers) {
      ers.className = `flag-pill ${p1.ersDeploying ? 'ers-on' : ''}`;
      ers.textContent = `ERS ${Math.round(p1.ersCharge * 100)}%`;
    }
    const surf = this.root.querySelector('#flag-surf');
    if (surf) surf.textContent = p1.surface;

    const tireGrid = this.root.querySelector('#tire-grid');
    if (tireGrid) {
      const labels = ['FL', 'FR', 'RL', 'RR'];
      tireGrid.innerHTML = labels
        .map((lb, i) => {
          const temp = Math.round(p1.tireTemp[i]);
          const wear = Math.round(p1.tireWear[i] * 100);
          const col = temp > 108 ? '#ef4444' : temp > 75 ? '#22c55e' : '#38bdf8';
          return `<div class="tire-cell" style="border-bottom:2px solid ${col}"><div>${lb} ${temp}°</div><div style="color:#8b95a7">${wear}%</div></div>`;
        })
        .join('');
    }

    const wrong = this.root.querySelector('#wrong-way');
    if (wrong) wrong.classList.toggle('hidden', !p1.wrongWay);

    const p2El = this.root.querySelector('#p2-hud');
    if (p2El) {
      if (p2) {
        p2El.classList.remove('hidden');
        p2El.innerHTML = `P2 • <strong>${p2.speedKmh}</strong> KM/H • G${p2.gear === -1 ? 'R' : p2.gear} • POS P${p2.position}`;
      } else {
        p2El.classList.add('hidden');
      }
    }

    const svg = this.root.querySelector('#minimap-svg');
    if (svg && minimap.points.length > 0) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const pt of minimap.points) {
        minX = Math.min(minX, pt.x);
        maxX = Math.max(maxX, pt.x);
        minZ = Math.min(minZ, pt.z);
        maxZ = Math.max(maxZ, pt.z);
      }
      const pad = 28;
      const w = maxX - minX + pad * 2;
      const h = maxZ - minZ + pad * 2;
      const d = minimap.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(0)},${p.z.toFixed(0)}`).join(' ') + ' Z';
      const dots = minimap.cars
        .map(
          (c) =>
            `<circle cx="${c.x.toFixed(0)}" cy="${c.z.toFixed(0)}" r="${c.isPlayer ? 22 : 14}" fill="${c.color}" stroke="#000" stroke-width="4" />`
        )
        .join('');
      svg.setAttribute('viewBox', `${minX - pad} ${minZ - pad} ${w} ${h}`);
      svg.innerHTML = `<path d="${d}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="18" stroke-linejoin="round" />${dots}`;
    }
  }

  private renderSettingsModal(): string {
    if (!this.settingsOpen) return '';
    const g = this.graphics;
    const toggles: Array<[keyof GraphicsSettings, string]> = [
      ['planarReflection', 'Planar Reflections'],
      ['ssao', 'Ambient Occlusion'],
      ['volumetricLight', 'Volumetric Light'],
      ['motionBlur', 'Motion Blur'],
      ['sss', 'Subsurface Scattering'],
      ['bloom', 'HDR Bloom'],
      ['colorGrade', 'ACES Color Grade'],
      ['particles', 'Particles & Spray'],
      ['shadows', 'Soft PCF Shadows'],
    ];

    const racePane = `
      ${
        this.screen !== 'racing'
          ? `<div class="field-group">
               <div class="chip-label">Race Mode</div>
               <div class="chip-row">
                 ${RACE_MODES.filter((m) => m.id !== 'championship')
                   .map((m) => `<button class="chip ${this.raceMode === m.id ? 'active' : ''}" data-rmode="${m.id}">${m.name}</button>`)
                   .join('')}
               </div>
             </div>
             <div class="field-group">
               <div class="chip-label">AI Difficulty</div>
               <div class="chip-row">
                 ${AI_DIFFICULTIES.map(
                   (d) => `<button class="chip ${this.difficulty === d.id ? 'active' : ''}" data-diff="${d.id}">${d.name}</button>`
                 ).join('')}
               </div>
             </div>
             <div class="field-group">
               <div class="chip-label">Select Circuit (6 GP Venues)</div>
               <div class="track-cards">
                 ${TRACK_LIST.map(
                   (t) => `
                   <button class="track-card ${this.trackId === t.id ? 'selected' : ''}" data-track="${t.id}">
                     <div class="t-name">${t.name}</div>
                     <div class="t-meta">${t.country} &bull; ${t.lengthKm}km &bull; ${t.turns}T</div>
                   </button>`
                 ).join('')}
               </div>
             </div>`
          : ''
      }

      <div class="field-group">
        <div class="chip-label">Weather Condition</div>
        <div class="chip-row">
          ${(['clear', 'overcast', 'light_rain', 'heavy_storm', 'dynamic'] as WeatherMode[])
            .map((w) => `<button class="chip ${this.weatherMode === w ? 'active' : ''}" data-wx="${w}">${w.replace('_', ' ')}</button>`)
            .join('')}
        </div>
      </div>

      <div class="field-group">
        <div class="chip-label">Time of Day</div>
        <div class="chip-row">
          ${(['dawn', 'noon', 'golden', 'dusk', 'night'] as TimeOfDay[])
            .map((t) => `<button class="chip ${this.timeOfDay === t ? 'active' : ''}" data-tod="${t}">${t}</button>`)
            .join('')}
        </div>
      </div>

      ${
        this.screen !== 'racing'
          ? `<div style="display:flex; gap:24px; flex-wrap:wrap">
               <div class="field-group">
                 <div class="chip-label">Race Laps</div>
                 <div class="chip-row">
                   ${[2, 3, 5, 10].map((l) => `<button class="chip ${this.laps === l ? 'active' : ''}" data-laps="${l}">${l}</button>`).join('')}
                 </div>
               </div>
               <div class="field-group">
                 <div class="chip-label">AI Grid Opponents</div>
                 <div class="chip-row">
                   ${[0, 5, 7, 11].map((a) => `<button class="chip ${this.aiCount === a ? 'active' : ''}" data-ai="${a}">${a}</button>`).join('')}
                 </div>
               </div>
             </div>`
          : ''
      }
    `;

    const controlsPane = `
      <div class="field-group">
        <div class="field-row">
          <span>Steering Sensitivity</span>
          <strong id="val-steer-sens">${Math.round((g.steeringSensitivity ?? 1) * 100)}%</strong>
        </div>
        <input type="range" id="ctrl-steer-sens" min="0.25" max="2.0" step="0.05" value="${g.steeringSensitivity ?? 1}" />
        <span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--muted)">Lower = smoother on straights &bull; Higher = sharper turn-in</span>
      </div>

      <div class="field-group">
        <div class="field-row">
          <span>Steering Response Speed</span>
          <strong id="val-steer-resp">${Math.round((g.steeringResponse ?? 1) * 100)}%</strong>
        </div>
        <input type="range" id="ctrl-steer-resp" min="0.5" max="2.0" step="0.05" value="${g.steeringResponse ?? 1}" />
        <span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--muted)">Controls how quickly front wheels snap to steering input</span>
      </div>

      <label class="fx-toggle" style="margin-top:4px">
        <span>Manual Gearbox (Q / E to Shift)</span>
        <input type="checkbox" id="ctrl-manual-gears" ${g.manualGears ? 'checked' : ''} />
      </label>

      <div style="display:flex;justify-content:flex-start;margin-top:4px">
        <button class="icon-btn" id="btn-reset-sens">Reset Controls to Default</button>
      </div>
    `;

    const gfxPane = `
      <div class="settings-grid-fx">
        ${toggles
          .map(
            ([k, label]) => `
            <label class="fx-toggle">
              <span>${label}</span>
              <input type="checkbox" data-fx="${k}" ${g[k] ? 'checked' : ''} />
            </label>`
          )
          .join('')}
      </div>
      <div class="field-group" style="margin-top:8px">
        <div class="field-row"><span>Motion Blur Strength</span><strong id="val-mb-str">${Math.round(g.motionBlurStrength * 100)}%</strong></div>
        <input type="range" id="fx-mb-str" min="0" max="1.5" step="0.05" value="${g.motionBlurStrength}" />
      </div>
    `;

    return `
      <div class="settings-overlay ui-interactive" id="settings-backdrop">
        <div class="settings-modal">
          <div class="settings-header">
            <h3>SETTINGS</h3>
            <button class="icon-btn" id="btn-close-settings">Close &times;</button>
          </div>
          <div class="settings-tabs">
            <button class="tab-btn ${this.settingsTab === 'race' ? 'active' : ''}" data-stab="race">${this.screen === 'racing' ? 'Weather & Sun' : 'Race & Circuits'}</button>
            <button class="tab-btn ${this.settingsTab === 'controls' ? 'active' : ''}" data-stab="controls">Controls</button>
            <button class="tab-btn ${this.settingsTab === 'graphics' ? 'active' : ''}" data-stab="graphics">Graphics &amp; FX</button>
          </div>
          <div class="settings-body">
            ${this.settingsTab === 'race' ? racePane : this.settingsTab === 'controls' ? controlsPane : gfxPane}
          </div>
          <div class="settings-footer">
            <button class="btn-secondary" id="btn-done-settings" style="height:40px;padding:0 24px">Done</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderMenu(): string {
    const trackMeta = TRACK_LIST.find((t) => t.id === this.trackId);
    const modeMeta = RACE_MODES.find((m) => m.id === this.raceMode);
    const modelMeta = CAR_MODELS.find((m) => m.id === this.car.carModel) || CAR_MODELS[0];
    const medalCount = Object.keys(this.records.eventMedals).length;
    const wxLabel = this.weatherMode.replace('_', ' ').toUpperCase();
    return `
      <div class="menu-screen">
        <div class="brand-top">
          <div class="brand-logo">
            <h1>APEX<span class="slash"> // </span>GP</h1>
            <span class="brand-badge">${modelMeta.name} &bull; ${this.records.totalWins} WINS &bull; ${medalCount}/6 MEDALS</span>
          </div>
          <div class="top-actions ui-interactive">
            <button class="icon-btn ${this.settingsOpen ? 'active' : ''}" id="btn-fx">Settings</button>
            <button class="icon-btn" id="btn-mute">Audio</button>
          </div>
        </div>

        <div class="menu-dock ui-interactive">
          <button class="session-pill" id="btn-open-race-settings" title="Change race mode, difficulty, circuit, weather, laps or AI">
            <strong>${modeMeta?.name || 'GRAND PRIX'}</strong> &nbsp;&bull;&nbsp; <strong>${trackMeta?.name || this.trackId.toUpperCase()}</strong> &nbsp;&bull;&nbsp; ${this.difficulty.toUpperCase()} &nbsp;&bull;&nbsp; ${wxLabel} &nbsp;&bull;&nbsp; ${this.laps}L &nbsp;&bull;&nbsp; ${this.aiCount} AI
          </button>

          <div class="menu-cta-row">
            <button class="btn-primary" id="btn-race">Race Now</button>
            <button class="btn-secondary" id="btn-events">Events &amp; Champ</button>
            <button class="btn-secondary" id="btn-garage">Garage</button>
            <button class="btn-secondary" id="btn-mp">Online</button>
            <button class="btn-secondary" id="btn-split">2P Split</button>
          </div>
        </div>
        ${this.renderSettingsModal()}
      </div>
    `;
  }

  private renderEvents(): string {
    const ch = this.records.championship;
    const nextTrack = TRACK_LIST[Math.min(TRACK_LIST.length - 1, ch.round)];
    const champList = Object.values(ch.standings).sort((a, b) => b.points - a.points || b.wins - a.wins);

    return `
      <div class="events-screen">
        <div class="events-shell ui-interactive">
          <div class="lobby-header">
            <div>
              <div class="chip-label">Competitive Season &amp; Curated Challenges</div>
              <h2>EVENTS &amp; WORLD CHAMPIONSHIP</h2>
            </div>
            <button class="icon-btn" id="btn-back">&larr; Main Menu</button>
          </div>

          <div class="champ-banner">
            <div style="display:flex;flex-direction:column;gap:10px">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="brand-badge">6-ROUND FIA SERIES</span>
                <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--muted)">
                  ${ch.active ? `ROUND ${ch.round + 1}/6 &bull; NEXT: ${nextTrack.name}` : '25-18-15-12-10-8-6-4-2-1 + 1 PT FL'}
                </span>
              </div>
              <h3 style="font-family:var(--font-display);font-size:1.45rem">APEX WORLD CHAMPIONSHIP</h3>
              <p style="font-size:0.82rem;color:var(--muted);line-height:1.45">
                Battle 9 rival AI across Monza, Spa, Suzuka, Silverstone, Monaco &amp; Interlagos in full dynamic conditions.
              </p>
              <div class="chip-row">
                ${AI_DIFFICULTIES.map(
                  (d) => `<button class="chip ${this.difficulty === d.id ? 'active' : ''}" data-diff="${d.id}">${d.name}</button>`
                ).join('')}
              </div>
              <div style="display:flex;gap:10px;margin-top:auto">
                <button class="btn-primary" id="btn-champ-go" style="padding:0 24px">
                  ${ch.active ? `Race Round ${ch.round + 1}: ${nextTrack.name}` : 'Start New Championship'}
                </button>
                ${ch.active ? '<button class="btn-secondary" id="btn-champ-reset" style="padding:0 18px">Reset Season</button>' : ''}
              </div>
            </div>

            <div style="background:rgba(0,0,0,0.34);border:1px solid var(--line);padding:12px;display:flex;flex-direction:column;gap:6px">
              <div class="chip-label">Championship Standings</div>
              ${
                champList.length === 0
                  ? '<div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--muted);margin:auto">No rounds raced yet. Start Round 1 at Monza!</div>'
                  : champList
                      .slice(0, 6)
                      .map(
                        (s, i) => `<div class="tower-row ${s.isPlayer ? 'me' : ''}">
                          <span>${i + 1}</span>
                          <span class="tower-color" style="background:${s.color}"></span>
                          <span>${s.name.slice(0, 10)}</span>
                          <span style="color:var(--cyan)">${s.points} PTS</span>
                        </div>`
                      )
                      .join('')
              }
            </div>
          </div>

          <div class="chip-label" style="margin-top:2px">Special Grand Prix Challenge Events</div>
          <div class="event-grid">
            ${RACE_EVENTS.map((ev) => {
              const medal = this.records.eventMedals[ev.id];
              const mName = CAR_MODELS.find((m) => m.id === ev.carModel)?.name || ev.carModel;
              const best = this.records.bestLaps[ev.trackId];
              return `
                <div class="event-card" style="border-top:3px solid ${ev.accent}">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span style="font-family:var(--font-mono);font-size:0.62rem;color:${ev.accent}">${ev.raceMode.replace('_', ' ').toUpperCase()} &bull; ${ev.difficulty.toUpperCase()}</span>
                    ${medal ? `<span class="medal-badge medal-${medal}">${medal}</span>` : '<span style="font-family:var(--font-mono);font-size:0.58rem;color:var(--muted)">UNPLAYED</span>'}
                  </div>
                  <strong style="font-size:1rem;letter-spacing:0.03em">${ev.title}</strong>
                  <span style="font-size:0.76rem;color:var(--muted);line-height:1.35">${ev.subtitle}</span>
                  <div style="font-family:var(--font-mono);font-size:0.62rem;color:var(--text);margin-top:2px">
                    ${ev.trackId.toUpperCase()} &bull; ${mName} &bull; ${ev.weatherMode.replace('_', ' ').toUpperCase()}
                  </div>
                  <div style="font-family:var(--font-mono);font-size:0.6rem;color:var(--cyan)">
                    ${ev.targetText}${best ? ` &bull; PB ${fmtMs(best)}` : ''}
                  </div>
                  <button class="btn-secondary" data-launch-ev="${ev.id}" style="height:38px;margin-top:auto">Launch Event</button>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  private renderGarage(): string {
    const c = this.car;
    const s = c.setup;
    const modelMeta = CAR_MODELS.find((m) => m.id === (c.carModel || 'formula_gp')) || CAR_MODELS[0];
    const dfScore = Math.round((((s.frontWing + s.rearWing) / 22) * 65 + ((11 - s.rideHeight) / 10) * 35) * modelMeta.downforceMult);
    const topSpd = Math.round((368 - (s.frontWing * 1.1 + s.rearWing * 2.1)) * (modelMeta.powerMult / Math.sqrt(modelMeta.dragMult)));
    const gripScore = Math.round(
      ({ soft: 98, medium: 88, hard: 78, inter: 72, wet: 66 }[c.tireCompound]) * (0.85 + dfScore * 0.002) * modelMeta.gripMult
    );

    let bodyHtml = '';
    if (this.garageTab === 'chassis') {
      bodyHtml = `
        <div class="field-group">
          <div class="chip-label">Select F1 Chassis Archetype (Live 3D + Physics)</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${CAR_MODELS.map(
              (m) => `
              <button class="model-card ${(c.carModel || 'formula_gp') === m.id ? 'active' : ''}" data-model="${m.id}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong>${m.name}</strong>
                  <span style="font-family:var(--font-mono);font-size:0.58rem;color:var(--cyan)">${m.tag} &bull; ${m.massKg}KG</span>
                </div>
                <span style="font-size:0.72rem;color:var(--muted)">${m.description}</span>
                <div class="stat-bar-row"><span>SPEED</span><div class="stat-bar-track"><div class="stat-bar-fill" style="width:${m.stats.speed}%"></div></div><strong>${m.stats.speed}</strong></div>
                <div class="stat-bar-row"><span>AERO</span><div class="stat-bar-track"><div class="stat-bar-fill" style="width:${m.stats.aero}%"></div></div><strong>${m.stats.aero}</strong></div>
                <div class="stat-bar-row"><span>GRIP</span><div class="stat-bar-track"><div class="stat-bar-fill" style="width:${m.stats.grip}%"></div></div><strong>${m.stats.grip}</strong></div>
                <div class="stat-bar-row"><span>ACCEL</span><div class="stat-bar-track"><div class="stat-bar-fill" style="width:${m.stats.accel}%"></div></div><strong>${m.stats.accel}</strong></div>
              </button>`
            ).join('')}
          </div>
        </div>
      `;
    } else if (this.garageTab === 'livery') {
      bodyHtml = `
        <div class="field-group">
          <div class="chip-label">Driver Identity</div>
          <div style="display:grid; grid-template-columns: 1fr 78px; gap:8px">
            <input type="text" id="inp-driver" value="${c.driverName}" maxlength="16" placeholder="DRIVER" />
            <input type="number" id="inp-num" value="${c.number}" min="1" max="99" />
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">12 Iconic Livery Presets</div>
          <div class="preset-grid">
            ${LIVERY_PRESETS.map(
              (p) => `
              <button class="preset-btn ${c.liveryPreset === p.id ? 'active' : ''}" data-preset="${p.id}">
                <span class="swatch" style="background:linear-gradient(135deg,${p.primary} 55%,${p.accent} 55%)"></span>
                <span>${p.name}</span>
              </button>`
            ).join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Custom Paint</div>
          <div class="color-grid">
            <div><span class="chip-label">Primary</span><input type="color" id="col-pri" value="${c.primaryColor}" /></div>
            <div><span class="chip-label">Secondary</span><input type="color" id="col-sec" value="${c.secondaryColor}" /></div>
            <div><span class="chip-label">Accent</span><input type="color" id="col-acc" value="${c.accentColor}" /></div>
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Carbon Material Finish</div>
          <div class="chip-row">
            ${(['gloss', 'satin', 'matte', 'forged'] as CarbonFinish[])
              .map((cf) => `<button class="chip ${c.carbonFinish === cf ? 'active' : ''}" data-carbon="${cf}">${cf}</button>`)
              .join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Helmet &amp; Visor</div>
          <div class="color-grid" style="grid-template-columns:1fr 1fr">
            <div><span class="chip-label">Helmet</span><input type="color" id="col-helm" value="${c.helmetColor}" /></div>
            <div><span class="chip-label">Visor Tint</span><input type="color" id="col-visor" value="${c.visorColor}" /></div>
          </div>
        </div>
      `;
    } else if (this.garageTab === 'aero') {
      bodyHtml = `
        <div class="field-group">
          <div class="chip-label">Front Wing Profile</div>
          <div class="chip-row">
            ${(['low', 'balanced', 'high'] as WingProfile[])
              .map((p) => `<button class="chip ${c.frontWingStyle === p ? 'active' : ''}" data-fw="${p}">${p}</button>`)
              .join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Rear Wing Profile</div>
          <div class="chip-row">
            ${(['low', 'balanced', 'high'] as WingProfile[])
              .map((p) => `<button class="chip ${c.rearWingStyle === p ? 'active' : ''}" data-rw="${p}">${p}</button>`)
              .join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Sidepod &amp; Engine Cover</div>
          <div class="chip-row">
            ${(['slim', 'sculpted', 'shark'] as AeroStyle[])
              .map((p) => `<button class="chip ${c.aeroStyle === p ? 'active' : ''}" data-aero="${p}">${p}</button>`)
              .join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Wheel Rim Design</div>
          <div class="chip-row">
            ${(['aero_disc', 'five_spoke', 'y_spoke', 'bbs_mesh'] as RimStyle[])
              .map((r) => `<button class="chip ${c.rimStyle === r ? 'active' : ''}" data-rim="${r}">${r.replace('_', ' ')}</button>`)
              .join('')}
          </div>
        </div>
        <div class="color-grid" style="grid-template-columns:1fr 1fr">
          <div><span class="chip-label">Rim Color</span><input type="color" id="col-rim" value="${c.rimColor}" /></div>
          <div><span class="chip-label">Brake Caliper</span><input type="color" id="col-cal" value="${c.caliperColor}" /></div>
        </div>
        <div class="field-group">
          <div class="chip-label">Pirelli Tire Compound (Affects Physics!)</div>
          <div class="chip-row">
            ${(['soft', 'medium', 'hard', 'inter', 'wet'] as TireCompound[])
              .map((tc) => `<button class="chip ${c.tireCompound === tc ? 'active' : ''}" data-tire="${tc}">${tc}</button>`)
              .join('')}
          </div>
        </div>
      `;
    } else {
      const sliders: Array<[keyof CarConfig['setup'], string, number, number, string]> = [
        ['frontWing', 'Front Wing Angle', 1, 11, ''],
        ['rearWing', 'Rear Wing Angle', 1, 11, ''],
        ['suspension', 'Suspension Stiffness', 1, 10, ''],
        ['brakeBias', 'Brake Bias (Front)', 50, 65, '%'],
        ['diffLock', 'Differential Lock', 30, 100, '%'],
        ['rideHeight', 'Ride Height (Low = Sparks)', 1, 10, ''],
      ];
      bodyHtml = `
        <div class="setup-stats">
          <div class="stat-box"><span>DOWNFORCE</span><strong>${dfScore}</strong></div>
          <div class="stat-box"><span>TOP SPEED</span><strong>${topSpd}</strong></div>
          <div class="stat-box"><span>GRIP INDEX</span><strong>${gripScore}</strong></div>
        </div>
        ${sliders
          .map(
            ([k, label, min, max, unit]) => `
            <div class="field-group">
              <div class="field-row"><span>${label}</span><strong>${s[k]}${unit}</strong></div>
              <input type="range" data-setup="${k}" min="${min}" max="${max}" step="1" value="${s[k]}" />
            </div>`
          )
          .join('')}
      `;
    }

    return `
      <div class="garage-screen">
        <div class="garage-left">
          <div class="garage-title">
            <h2>SHOWROOM GARAGE</h2>
            <div class="garage-hint">${modelMeta.name} &bull; DRAG TO ORBIT &bull; SCROLL TO ZOOM</div>
          </div>
          <div class="ui-interactive">
            <button class="icon-btn" id="btn-back">&larr; Main Menu</button>
          </div>
        </div>
        <div class="garage-panel ui-interactive">
          <div class="panel-tabs">
            <button class="tab-btn ${this.garageTab === 'chassis' ? 'active' : ''}" data-tab="chassis">Models</button>
            <button class="tab-btn ${this.garageTab === 'livery' ? 'active' : ''}" data-tab="livery">Livery</button>
            <button class="tab-btn ${this.garageTab === 'aero' ? 'active' : ''}" data-tab="aero">Aero</button>
            <button class="tab-btn ${this.garageTab === 'setup' ? 'active' : ''}" data-tab="setup">Setup</button>
          </div>
          <div class="panel-body">${bodyHtml}</div>
          <div class="panel-footer">
            <button class="btn-secondary" id="btn-garage-mp">Online Lobby</button>
            <button class="btn-primary" id="btn-garage-race">Track Test</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderChatRows(): string {
    return this.chatLog
      .map((c) => `<div><strong style="color:${c.color}">${c.from}:</strong> <span>${c.text.replace(/</g, '&lt;')}</span></div>`)
      .join('');
  }

  private renderLobby(): string {
    const r = this.room;
    const amHost = r ? r.players.find((p) => p.id === this.myId)?.isHost : false;
    return `
      <div class="lobby-screen">
        <div class="lobby-card ui-interactive">
          <div class="lobby-header">
            <div>
              <h2>MULTIPLAYER PADDOCK</h2>
              <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--muted);margin-top:4px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <span>
                  <span class="status-dot" style="background:${this.mpMode === 'ws' ? '#22c55e' : this.mpConnected ? '#06b6d4' : '#f59e0b'}"></span>
                  ${this.mpModeLabel}
                </span>
                <span id="mp-ping-badge" style="color:var(--cyan)">${this.pingMs > 0 ? `${this.pingMs} ms` : this.mpMode === 'local' ? 'LOCAL SYNC' : '-- ms'}</span>
                <button class="icon-btn" id="btn-mp-reconnect" style="height:24px;padding:0 8px;font-size:0.6rem">Reconnect WS</button>
              </div>
            </div>
            <button class="icon-btn" id="btn-back">&larr; Back</button>
          </div>

          ${this.mpError ? `<div style="padding:8px 12px;background:rgba(255,42,60,0.2);border:1px solid var(--accent);font-family:var(--font-mono);font-size:0.72rem">${this.mpError}</div>` : ''}

          ${
            !r
              ? `
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px">
                  <div style="padding:18px;border:1px solid var(--line);display:flex;flex-direction:column;gap:10px">
                    <div class="chip-label">Host a Grand Prix</div>
                    <p style="font-size:0.8rem;color:var(--muted)">Create a room with up to 12 drivers, custom race mode, weather &amp; competitive AI.</p>
                    <label class="fx-toggle">
                      <span>List in Public Server Browser</span>
                      <input type="checkbox" id="chk-rm-public" ${this.createPublicRoom ? 'checked' : ''} />
                    </label>
                    <button class="btn-primary" id="btn-create-room" style="margin-top:auto">Create Room</button>
                  </div>
                  <div style="padding:18px;border:1px solid var(--line);display:flex;flex-direction:column;gap:10px">
                    <div class="chip-label">Join with Code</div>
                    <input type="text" id="inp-room-code" maxlength="4" placeholder="ABCD" style="text-transform:uppercase;font-size:1.3rem;text-align:center;letter-spacing:0.3em" />
                    <button class="btn-secondary" id="btn-join-room" style="margin-top:auto">Join Room</button>
                  </div>
                </div>

                <div style="border:1px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:10px">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <div class="chip-label" style="margin:0">Live Public Paddock Servers (${this.publicRooms.length})</div>
                    <button class="icon-btn" id="btn-refresh-rooms" style="height:28px;font-size:0.62rem">Refresh</button>
                  </div>
                  <div class="lobby-player-list" style="max-height:170px">
                    ${
                      this.publicRooms.length === 0
                        ? '<div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--muted);padding:12px">No active public rooms yet. Create one above or start `npm run server` for cross-device LAN/Online lobbies!</div>'
                        : this.publicRooms
                            .map(
                              (pr) => `
                              <div class="lobby-player">
                                <span><strong>[${pr.code}]</strong> ${pr.trackId.toUpperCase()} &bull; ${pr.raceMode.replace('_', ' ').toUpperCase()} &bull; ${pr.hostName}</span>
                                <span style="display:flex;align-items:center;gap:10px">
                                  <span style="color:var(--muted)">${pr.playerCount}/${pr.maxPlayers} &bull; ${pr.phase.toUpperCase()}</span>
                                  <button class="icon-btn" data-quick-join="${pr.code}" style="height:28px;border-color:var(--cyan);color:var(--cyan)">Join</button>
                                </span>
                              </div>`
                            )
                            .join('')
                    }
                  </div>
                </div>
              `
              : `
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap">
                  <div>
                    <div class="chip-label">Room Code (${r.isPublic === false ? 'PRIVATE' : 'PUBLIC'})</div>
                    <div class="lobby-code-box">${r.code}</div>
                  </div>
                  <div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:300px">
                    <div class="chip-row">
                      ${TRACK_LIST.map(
                        (t) => `<button class="chip ${r.trackId === t.id ? 'active' : ''}" data-rm-track="${t.id}" ${amHost ? '' : 'disabled'}>${t.name}</button>`
                      ).join('')}
                    </div>
                    <div class="chip-row">
                      ${RACE_MODES.filter((m) => m.id !== 'championship')
                        .map((m) => `<button class="chip ${(r.raceMode || 'grand_prix') === m.id ? 'active' : ''}" data-rm-mode="${m.id}" ${amHost ? '' : 'disabled'}>${m.name}</button>`)
                        .join('')}
                    </div>
                    <div class="chip-row">
                      ${(['clear', 'overcast', 'light_rain', 'heavy_storm', 'dynamic'] as WeatherMode[])
                        .map((w) => `<button class="chip ${r.weatherMode === w ? 'active' : ''}" data-rm-wx="${w}" ${amHost ? '' : 'disabled'}>${w.replace('_', ' ')}</button>`)
                        .join('')}
                    </div>
                    <div class="chip-row">
                      ${[2, 3, 5, 10].map((l) => `<button class="chip ${r.laps === l ? 'active' : ''}" data-rm-laps="${l}" ${amHost ? '' : 'disabled'}>${l} LAPS</button>`).join('')}
                      ${[0, 3, 6, 9].map((a) => `<button class="chip ${r.aiCount === a ? 'active' : ''}" data-rm-ai="${a}" ${amHost ? '' : 'disabled'}>${a} AI</button>`).join('')}
                    </div>
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12px">
                  <div class="lobby-player-list">
                    ${r.players
                      .map(
                        (p) => `
                        <div class="lobby-player">
                          <span style="display:flex;align-items:center;gap:10px">
                            <span class="swatch" style="background:${p.car?.primaryColor || '#ef4444'}"></span>
                            <strong>${p.name}</strong>
                            ${p.isHost ? '<span style="color:#facc15;font-size:0.62rem">[HOST]</span>' : ''}
                            ${p.pingMs ? `<span style="color:var(--muted);font-size:0.62rem">${p.pingMs}ms</span>` : ''}
                          </span>
                          <span style="color:${p.ready ? '#22c55e' : '#8b95a7'}">${p.ready ? 'READY' : 'WAITING'}</span>
                        </div>`
                      )
                      .join('')}
                  </div>

                  <div class="chat-box">
                    <div class="chip-label" style="margin:0">Paddock Radio Chat</div>
                    <div class="chat-log" id="chat-log">${this.renderChatRows()}</div>
                    <div style="display:flex;gap:6px">
                      <input type="text" id="inp-chat" maxlength="120" placeholder="Type radio message..." style="flex:1;padding:6px 8px;font-size:0.72rem" />
                      <button class="icon-btn" id="btn-send-chat" style="height:30px">Send</button>
                    </div>
                  </div>
                </div>

                <div style="display:flex;justify-content:space-between;gap:10px">
                  <button class="btn-secondary" id="btn-leave-room" style="padding:0 18px">Leave</button>
                  <div style="display:flex;gap:10px">
                    <button class="btn-secondary" id="btn-ready" style="padding:0 20px">${this.isReady ? 'Unready' : 'Ready Up'}</button>
                    ${amHost ? '<button class="btn-primary" id="btn-mp-start" style="padding:0 26px">Start Race</button>' : ''}
                  </div>
                </div>
              `
          }
        </div>
      </div>
    `;
  }

  private renderRacing(): string {
    return `
      <div class="hud-screen">
        <div class="timing-tower">
          <div class="tower-header"><span>APEX // ${this.raceMode === 'elimination' ? 'KO' : this.raceMode === 'sprint' ? 'SPRINT' : 'GP'}</span><span>${this.trackId.toUpperCase()}</span></div>
          <div id="tower-rows"></div>
        </div>

        <div class="hud-top-center">
          <span class="weather-badge" id="hud-wx">DRY</span>
          <span id="hud-lap">LAP 1/${this.laps}</span>
          <span id="hud-time">0:00.000</span>
          <span id="hud-best" style="color:#8b95a7">BEST --:--.---</span>
          <span id="hud-ping" style="color:var(--green)"></span>
        </div>

        <div class="hud-top-right ui-interactive">
          <button class="icon-btn" id="btn-cam">Cam [C]</button>
          <button class="icon-btn" id="btn-pit" title="Fresh Tires &amp; Cooling [P]">Pit [P]</button>
          <button class="icon-btn" id="btn-reset">Reset [R]</button>
          <button class="icon-btn ${this.settingsOpen ? 'active' : ''}" id="btn-fx">Settings</button>
          <button class="icon-btn" id="btn-mute">Audio</button>
          <button class="icon-btn" id="btn-back">Exit</button>
        </div>

        <div class="status-banner hidden" id="status-banner"></div>
        <div class="countdown-banner" id="cd-wrap"></div>
        <div class="wrong-way hidden" id="wrong-way">WRONG WAY</div>

        <div class="minimap-box">
          <svg id="minimap-svg" width="100%" height="100%"></svg>
        </div>

        <div class="controls-hint">
          WASD DRIVE &bull; F DRS &bull; SHIFT ERS &bull; P PIT TIRES &bull; C CAM &bull; R RESET
        </div>

        <div class="p2-hud-badge hidden" id="p2-hud"></div>

        <div class="telemetry-pod">
          <div class="rpm-strip" id="rpm-leds"></div>
          <div class="tele-main">
            <div class="tele-gear" id="tele-gear">1</div>
            <div class="tele-speed">
              <div class="val" id="tele-speed">0</div>
              <div class="unit">KM/H</div>
            </div>
          </div>
          <div class="tele-bars">
            <div>
              <div class="mini-bar"><div id="bar-brk" style="width:0%;background:#ff2a3c"></div></div>
            </div>
            <div>
              <div class="mini-bar"><div id="bar-thr" style="width:0%;background:#22c55e"></div></div>
            </div>
          </div>
          <div class="tele-flags">
            <span class="flag-pill" id="flag-drs">DRS</span>
            <span class="flag-pill" id="flag-ers">ERS 100%</span>
            <span class="flag-pill" id="flag-surf">ASPHALT</span>
          </div>
          <div class="tire-grid" id="tire-grid"></div>
        </div>
        ${this.renderSettingsModal()}
      </div>
    `;
  }

  private renderResults(): string {
    const ch = this.records.championship;
    const isChamp = this.raceMode === 'championship';
    const champFinished = isChamp && !ch.active && ch.round >= TRACK_LIST.length;
    const nextTrack = TRACK_LIST[Math.min(TRACK_LIST.length - 1, ch.round)];

    return `
      <div class="lobby-screen">
        <div class="results-card ui-interactive">
          <div class="lobby-header">
            <div>
              <div class="chip-label">${this.activeEvent ? this.activeEvent.title : isChamp ? 'Championship Round Complete' : 'Chequered Flag'}</div>
              <h2 style="font-family:var(--font-display);font-size:2rem">FINAL CLASSIFICATION</h2>
            </div>
            ${this.lastEarnedMedal ? `<span class="medal-badge medal-${this.lastEarnedMedal}" style="font-size:0.8rem;padding:6px 12px">${this.lastEarnedMedal} MEDAL</span>` : ''}
          </div>
          <div class="lobby-player-list" style="max-height:310px">
            ${this.lastStandings
              .map(
                (s) => `
                <div class="lobby-player" style="${s.isPlayer ? 'border-color:var(--accent);background:rgba(255,42,60,0.12)' : ''}">
                  <span style="display:flex;align-items:center;gap:12px">
                    <strong style="width:22px">P${s.position}</strong>
                    <span class="swatch" style="background:${s.color}"></span>
                    <strong>#${s.number} ${s.name}</strong>
                    ${s.isFastestLap ? '<span style="color:#d946ef;font-size:0.65rem">[FASTEST LAP]</span>' : ''}
                  </span>
                  <span style="color:#8b95a7">${fmtMs(s.bestLapMs)} &bull; ${s.gapText} ${isChamp ? `&bull; <strong style="color:var(--cyan)">+${s.points || 0} PTS</strong>` : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:10px">
            <button class="btn-secondary" id="btn-back">Menu</button>
            <button class="btn-secondary" id="btn-events">Events Hub</button>
            ${
              isChamp && ch.active
                ? `<button class="btn-primary" id="btn-champ-next">Next Round: ${nextTrack.name}</button>`
                : champFinished
                  ? '<button class="btn-primary" id="btn-events">View Season Final</button>'
                  : '<button class="btn-primary" id="btn-race">Race Again</button>'
            }
          </div>
        </div>
      </div>
    `;
  }

  public render(): void {
    if (this.screen === 'menu') this.root.innerHTML = this.renderMenu();
    else if (this.screen === 'events') this.root.innerHTML = this.renderEvents();
    else if (this.screen === 'garage') this.root.innerHTML = this.renderGarage();
    else if (this.screen === 'lobby') this.root.innerHTML = this.renderLobby();
    else if (this.screen === 'racing') this.root.innerHTML = this.renderRacing();
    else this.root.innerHTML = this.renderResults();
    this.bindEvents();
  }

  private bindEvents(): void {
    const q = (sel: string) => this.root.querySelector(sel);
    const qa = (sel: string) => this.root.querySelectorAll(sel);

    q('#btn-fx')?.addEventListener('click', () => {
      this.settingsOpen = !this.settingsOpen;
      this.render();
    });
    q('#btn-open-race-settings')?.addEventListener('click', () => {
      this.settingsTab = 'race';
      this.settingsOpen = true;
      this.render();
    });
    q('#btn-close-settings')?.addEventListener('click', () => {
      this.settingsOpen = false;
      this.render();
    });
    q('#btn-done-settings')?.addEventListener('click', () => {
      this.settingsOpen = false;
      this.render();
    });
    q('#settings-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.settingsOpen = false;
        this.render();
      }
    });
    qa('[data-stab]').forEach((el) =>
      el.addEventListener('click', () => {
        this.settingsTab = (el as HTMLElement).dataset.stab as 'race' | 'controls' | 'graphics';
        this.render();
      })
    );
    q('#ctrl-steer-sens')?.addEventListener('input', (e) => {
      const v = Number((e.target as HTMLInputElement).value);
      this.graphics.steeringSensitivity = v;
      const lbl = q('#val-steer-sens');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      this.actions.onGraphicsChange(this.graphics);
    });
    q('#ctrl-steer-resp')?.addEventListener('input', (e) => {
      const v = Number((e.target as HTMLInputElement).value);
      this.graphics.steeringResponse = v;
      const lbl = q('#val-steer-resp');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      this.actions.onGraphicsChange(this.graphics);
    });
    q('#ctrl-manual-gears')?.addEventListener('change', (e) => {
      this.graphics.manualGears = (e.target as HTMLInputElement).checked;
      this.actions.onGraphicsChange(this.graphics);
    });
    q('#btn-reset-sens')?.addEventListener('click', () => {
      this.graphics.steeringSensitivity = 1.0;
      this.graphics.steeringResponse = 1.0;
      this.graphics.manualGears = false;
      this.actions.onGraphicsChange(this.graphics);
      this.render();
    });
    q('#btn-mute')?.addEventListener('click', (e) => {
      const muted = this.actions.onToggleMute();
      (e.currentTarget as HTMLElement).textContent = muted ? 'Muted' : 'Audio';
    });
    q('#btn-race')?.addEventListener('click', () => this.actions.onStartRace('solo'));
    q('#btn-split')?.addEventListener('click', () => this.actions.onStartRace('splitscreen'));
    qa('#btn-events').forEach((el) => el.addEventListener('click', () => this.actions.onOpenEvents()));
    q('#btn-garage')?.addEventListener('click', () => this.actions.onOpenGarage());
    q('#btn-mp')?.addEventListener('click', () => this.actions.onOpenLobby());
    q('#btn-garage-mp')?.addEventListener('click', () => this.actions.onOpenLobby());
    q('#btn-garage-race')?.addEventListener('click', () => this.actions.onStartRace('solo'));
    q('#btn-back')?.addEventListener('click', () => this.actions.onBackMenu());
    q('#btn-cam')?.addEventListener('click', () => this.actions.onCycleCamera());
    q('#btn-reset')?.addEventListener('click', () => this.actions.onResetCar());
    q('#btn-pit')?.addEventListener('click', () => this.actions.onPitStop());

    qa('[data-rmode]').forEach((el) =>
      el.addEventListener('click', () => {
        this.raceMode = (el as HTMLElement).dataset.rmode as RaceMode;
        const m = RACE_MODES.find((x) => x.id === this.raceMode);
        if (m) {
          this.laps = m.defaultLaps;
          this.aiCount = m.defaultAI;
        }
        this.render();
      })
    );
    qa('[data-diff]').forEach((el) =>
      el.addEventListener('click', () => {
        this.difficulty = (el as HTMLElement).dataset.diff as AIDifficulty;
        this.render();
      })
    );
    qa('[data-track]').forEach((el) =>
      el.addEventListener('click', () => {
        const id = (el as HTMLElement).dataset.track as TrackId;
        this.trackId = id;
        this.actions.onSelectTrack(id);
        this.render();
      })
    );
    qa('[data-wx]').forEach((el) =>
      el.addEventListener('click', () => {
        const w = (el as HTMLElement).dataset.wx as WeatherMode;
        this.weatherMode = w;
        this.actions.onSelectWeather(w);
        this.render();
      })
    );
    qa('[data-tod]').forEach((el) =>
      el.addEventListener('click', () => {
        const t = (el as HTMLElement).dataset.tod as TimeOfDay;
        this.timeOfDay = t;
        this.actions.onSelectTime(t);
        this.render();
      })
    );
    qa('[data-laps]').forEach((el) =>
      el.addEventListener('click', () => {
        this.laps = Number((el as HTMLElement).dataset.laps);
        this.actions.onSelectLaps(this.laps);
        this.render();
      })
    );
    qa('[data-ai]').forEach((el) =>
      el.addEventListener('click', () => {
        this.aiCount = Number((el as HTMLElement).dataset.ai);
        this.actions.onSelectAI(this.aiCount);
        this.render();
      })
    );

    // Events & Championship bindings
    qa('[data-launch-ev]').forEach((el) =>
      el.addEventListener('click', () => {
        const id = (el as HTMLElement).dataset.launchEv;
        const ev = RACE_EVENTS.find((x) => x.id === id);
        if (ev) this.actions.onStartEvent(ev);
      })
    );
    q('#btn-champ-go')?.addEventListener('click', () => this.actions.onStartChampionship(this.difficulty, false));
    q('#btn-champ-next')?.addEventListener('click', () => this.actions.onStartChampionship(this.difficulty, false));
    q('#btn-champ-reset')?.addEventListener('click', () => this.actions.onStartChampionship(this.difficulty, true));

    // FX drawer toggles
    qa('[data-fx]').forEach((el) =>
      el.addEventListener('change', () => {
        const k = (el as HTMLInputElement).dataset.fx as keyof GraphicsSettings;
        (this.graphics as any)[k] = (el as HTMLInputElement).checked;
        this.actions.onGraphicsChange(this.graphics);
      })
    );
    q('#fx-mb-str')?.addEventListener('input', (e) => {
      const v = Number((e.target as HTMLInputElement).value);
      this.graphics.motionBlurStrength = v;
      const lbl = q('#val-mb-str');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      this.actions.onGraphicsChange(this.graphics);
    });

    // Garage tabs & customization bindings
    qa('[data-tab]').forEach((el) =>
      el.addEventListener('click', () => {
        this.garageTab = (el as HTMLElement).dataset.tab as typeof this.garageTab;
        this.render();
      })
    );
    qa('[data-model]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.carModel = (el as HTMLElement).dataset.model as CarModelId;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-preset]').forEach((el) =>
      el.addEventListener('click', () => {
        const pid = (el as HTMLElement).dataset.preset;
        const p = LIVERY_PRESETS.find((x) => x.id === pid);
        if (!p) return;
        Object.assign(this.car, {
          liveryPreset: p.id,
          teamName: p.team,
          primaryColor: p.primary,
          secondaryColor: p.secondary,
          accentColor: p.accent,
          rimColor: p.rim,
          caliperColor: p.caliper,
          helmetColor: p.helmet,
          visorColor: p.visor,
          carbonFinish: p.carbon,
        });
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    q('#inp-driver')?.addEventListener('input', (e) => {
      this.car.driverName = (e.target as HTMLInputElement).value.toUpperCase();
      this.actions.onCarChange(this.car);
    });
    q('#inp-num')?.addEventListener('change', (e) => {
      this.car.number = Math.max(1, Math.min(99, Number((e.target as HTMLInputElement).value || 7)));
      this.actions.onCarChange(this.car);
    });
    const bindColor = (id: string, key: keyof CarConfig) => {
      q(id)?.addEventListener('input', (e) => {
        (this.car as any)[key] = (e.target as HTMLInputElement).value;
        this.actions.onCarChange(this.car);
      });
    };
    bindColor('#col-pri', 'primaryColor');
    bindColor('#col-sec', 'secondaryColor');
    bindColor('#col-acc', 'accentColor');
    bindColor('#col-helm', 'helmetColor');
    bindColor('#col-visor', 'visorColor');
    bindColor('#col-rim', 'rimColor');
    bindColor('#col-cal', 'caliperColor');

    qa('[data-carbon]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.carbonFinish = (el as HTMLElement).dataset.carbon as CarbonFinish;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-fw]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.frontWingStyle = (el as HTMLElement).dataset.fw as WingProfile;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-rw]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.rearWingStyle = (el as HTMLElement).dataset.rw as WingProfile;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-aero]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.aeroStyle = (el as HTMLElement).dataset.aero as AeroStyle;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-rim]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.rimStyle = (el as HTMLElement).dataset.rim as RimStyle;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-tire]').forEach((el) =>
      el.addEventListener('click', () => {
        this.car.tireCompound = (el as HTMLElement).dataset.tire as TireCompound;
        this.actions.onCarChange(this.car);
        this.render();
      })
    );
    qa('[data-setup]').forEach((el) =>
      el.addEventListener('input', (e) => {
        const k = (e.target as HTMLInputElement).dataset.setup as keyof CarConfig['setup'];
        this.car.setup[k] = Number((e.target as HTMLInputElement).value);
        this.actions.onCarChange(this.car);
        const rowStrong = (e.target as HTMLElement).parentElement?.querySelector('.field-row strong');
        if (rowStrong) rowStrong.textContent = `${this.car.setup[k]}${k === 'brakeBias' || k === 'diffLock' ? '%' : ''}`;
      })
    );

    // Multiplayer Lobby bindings
    q('#btn-mp-reconnect')?.addEventListener('click', () => this.actions.onReconnectMP());
    q('#btn-refresh-rooms')?.addEventListener('click', () => this.actions.onRefreshRooms());
    q('#chk-rm-public')?.addEventListener('change', (e) => {
      this.createPublicRoom = (e.target as HTMLInputElement).checked;
    });
    q('#btn-create-room')?.addEventListener('click', () => this.actions.onCreateRoom(this.createPublicRoom));
    q('#btn-join-room')?.addEventListener('click', () => {
      const code = (q('#inp-room-code') as HTMLInputElement | null)?.value || '';
      this.actions.onJoinRoom(code);
    });
    qa('[data-quick-join]').forEach((el) =>
      el.addEventListener('click', () => {
        const code = (el as HTMLElement).dataset.quickJoin || '';
        this.actions.onJoinRoom(code);
      })
    );
    q('#btn-leave-room')?.addEventListener('click', () => this.actions.onLeaveRoom());
    q('#btn-ready')?.addEventListener('click', () => this.actions.onToggleReady());
    q('#btn-mp-start')?.addEventListener('click', () => this.actions.onStartMPRace());
    qa('[data-rm-track]').forEach((el) =>
      el.addEventListener('click', () => {
        this.actions.onRoomSettings({ trackId: (el as HTMLElement).dataset.rmTrack as TrackId });
      })
    );
    qa('[data-rm-mode]').forEach((el) =>
      el.addEventListener('click', () => {
        this.actions.onRoomSettings({ raceMode: (el as HTMLElement).dataset.rmMode as RaceMode });
      })
    );
    qa('[data-rm-wx]').forEach((el) =>
      el.addEventListener('click', () => {
        this.actions.onRoomSettings({ weatherMode: (el as HTMLElement).dataset.rmWx as WeatherMode });
      })
    );
    qa('[data-rm-laps]').forEach((el) =>
      el.addEventListener('click', () => {
        this.actions.onRoomSettings({ laps: Number((el as HTMLElement).dataset.rmLaps) });
      })
    );
    qa('[data-rm-ai]').forEach((el) =>
      el.addEventListener('click', () => {
        this.actions.onRoomSettings({ aiCount: Number((el as HTMLElement).dataset.rmAi) });
      })
    );
    const sendChat = () => {
      const inp = q('#inp-chat') as HTMLInputElement | null;
      if (!inp || !inp.value.trim()) return;
      this.actions.onSendChat(inp.value);
      inp.value = '';
    };
    q('#btn-send-chat')?.addEventListener('click', sendChat);
    q('#inp-chat')?.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') sendChat();
    });
  }
}
