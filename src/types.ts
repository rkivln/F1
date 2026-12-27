export type TrackId = 'monza' | 'spa' | 'suzuka' | 'silverstone' | 'monaco' | 'interlagos';
export type CarModelId = 'formula_gp' | 'aero_prototype' | 'speed_rocket' | 'classic_v10';
export type RaceMode = 'grand_prix' | 'sprint' | 'time_trial' | 'elimination' | 'championship';
export type AIDifficulty = 'rookie' | 'pro' | 'legend' | 'apex';
export type WeatherMode = 'clear' | 'overcast' | 'light_rain' | 'heavy_storm' | 'dynamic';
export type TimeOfDay = 'dawn' | 'noon' | 'golden' | 'dusk' | 'night';
export type TireCompound = 'soft' | 'medium' | 'hard' | 'inter' | 'wet';
export type CarbonFinish = 'gloss' | 'satin' | 'matte' | 'forged';
export type WingProfile = 'low' | 'balanced' | 'high';
export type AeroStyle = 'slim' | 'sculpted' | 'shark';
export type RimStyle = 'aero_disc' | 'five_spoke' | 'y_spoke' | 'bbs_mesh';
export type CameraMode = 'chase' | 'tcam' | 'cockpit' | 'orbit';
export type GraphicsQuality = 'ultra' | 'high' | 'medium';
export type GameMode = 'solo' | 'splitscreen' | 'multiplayer';
export type AppScreen = 'menu' | 'events' | 'garage' | 'lobby' | 'racing' | 'results';

export interface CarSetup {
  frontWing: number;      // 1..11 (aero balance & downforce)
  rearWing: number;       // 1..11 (rear grip vs drag)
  suspension: number;     // 1..10 (stiffness)
  brakeBias: number;      // 50..65 (% front)
  diffLock: number;       // 30..100 (% on-power)
  rideHeight: number;     // 1..10 (low = more ground effect + sparks!)
}

export interface CarConfig {
  id: string;
  driverName: string;
  number: number;
  teamName: string;
  carModel: CarModelId;
  liveryPreset: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  carbonFinish: CarbonFinish;
  frontWingStyle: WingProfile;
  rearWingStyle: WingProfile;
  aeroStyle: AeroStyle;
  rimStyle: RimStyle;
  rimColor: string;
  caliperColor: string;
  tireCompound: TireCompound;
  helmetColor: string;
  visorColor: string;
  setup: CarSetup;
}

export interface CarModelMeta {
  id: CarModelId;
  name: string;
  tag: string;
  description: string;
  powerMult: number;
  downforceMult: number;
  dragMult: number;
  gripMult: number;
  massKg: number;
  stats: { speed: number; aero: number; grip: number; accel: number };
}

export const CAR_MODELS: CarModelMeta[] = [
  {
    id: 'formula_gp',
    name: 'APEX GP-26',
    tag: 'BALANCED',
    description: '2026 ground-effect open-wheeler tuned for all-around qualifying and race pace.',
    powerMult: 1.0,
    downforceMult: 1.0,
    dragMult: 1.0,
    gripMult: 1.0,
    massKg: 798,
    stats: { speed: 88, aero: 88, grip: 90, accel: 89 },
  },
  {
    id: 'aero_prototype',
    name: 'VALKYRIE X1',
    tag: 'HIGH DOWNFORCE',
    description: 'Wide-track shark-fin aero monster with twin diveplanes and razor cornering.',
    powerMult: 0.99,
    downforceMult: 1.24,
    dragMult: 1.09,
    gripMult: 1.08,
    massKg: 792,
    stats: { speed: 82, aero: 99, grip: 98, accel: 92 },
  },
  {
    id: 'speed_rocket',
    name: 'MONZA SPECIALE',
    tag: 'LOW DRAG',
    description: 'Needle-nose slipstream missile engineered for 395 km/h straights.',
    powerMult: 1.07,
    downforceMult: 0.84,
    dragMult: 0.78,
    gripMult: 0.95,
    massKg: 794,
    stats: { speed: 99, aero: 76, grip: 82, accel: 96 },
  },
  {
    id: 'classic_v10',
    name: 'LEGENDA V10',
    tag: 'RAW THROWBACK',
    description: 'Lightweight wide-stance V10 icon with blistering acceleration and fierce turn-in.',
    powerMult: 1.04,
    downforceMult: 0.94,
    dragMult: 0.92,
    gripMult: 1.04,
    massKg: 660,
    stats: { speed: 93, aero: 84, grip: 93, accel: 99 },
  },
];

export const RACE_MODES: Array<{
  id: RaceMode;
  name: string;
  badge: string;
  description: string;
  defaultLaps: number;
  defaultAI: number;
}> = [
  { id: 'grand_prix', name: 'GRAND PRIX', badge: 'FULL RACE', description: 'Classic standing start with dynamic weather, DRS battles, pit stops & fastest lap.', defaultLaps: 3, defaultAI: 7 },
  { id: 'sprint', name: 'SPRINT', badge: 'SHORT & FIERCE', description: 'Flat-out 2-lap shootout with aggressive pack AI and maximum slipstream chaos.', defaultLaps: 2, defaultAI: 9 },
  { id: 'elimination', name: 'ELIMINATION', badge: 'KNOCKOUT', description: 'Last-place driver is knocked out every 28s until only the champion survives.', defaultLaps: 5, defaultAI: 7 },
  { id: 'time_trial', name: 'TIME TRIAL', badge: 'HOTLAP', description: 'Solo qualifying run against Gold / Silver / Bronze sector benchmarks.', defaultLaps: 3, defaultAI: 0 },
  { id: 'championship', name: 'CHAMPIONSHIP', badge: '6-ROUND SERIES', description: 'World Championship across all 6 circuits using official FIA points scoring.', defaultLaps: 3, defaultAI: 9 },
];

export const AI_DIFFICULTIES: Array<{
  id: AIDifficulty;
  name: string;
  skillBase: number;
  skillSpread: number;
  aggression: number;
  accent: string;
}> = [
  { id: 'rookie', name: 'ROOKIE', skillBase: 0.80, skillSpread: 0.08, aggression: 0.35, accent: '#22c55e' },
  { id: 'pro', name: 'PRO', skillBase: 0.91, skillSpread: 0.07, aggression: 0.62, accent: '#06b6d4' },
  { id: 'legend', name: 'LEGEND', skillBase: 0.99, skillSpread: 0.06, aggression: 0.82, accent: '#f59e0b' },
  { id: 'apex', name: 'APEX ELITE', skillBase: 1.05, skillSpread: 0.045, aggression: 0.98, accent: '#ff2a3c' },
];

export const FIA_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1, 0, 0];

export interface RaceEventMeta {
  id: string;
  title: string;
  subtitle: string;
  trackId: TrackId;
  raceMode: RaceMode;
  weatherMode: WeatherMode;
  timeOfDay: TimeOfDay;
  difficulty: AIDifficulty;
  carModel: CarModelId;
  tireCompound: TireCompound;
  laps: number;
  aiCount: number;
  targetText: string;
  goldLapMs?: number;
  accent: string;
}

export const RACE_EVENTS: RaceEventMeta[] = [
  {
    id: 'monza_tow',
    title: 'MONZA 395 SHOOTOUT',
    subtitle: 'Low-drag slipstream battle under golden sunset',
    trackId: 'monza',
    raceMode: 'sprint',
    weatherMode: 'clear',
    timeOfDay: 'golden',
    difficulty: 'legend',
    carModel: 'speed_rocket',
    tireCompound: 'soft',
    laps: 2,
    aiCount: 9,
    targetText: 'Finish P1 (Gold) • Podium (Silver)',
    accent: '#ef4444',
  },
  {
    id: 'spa_storm',
    title: 'MIDNIGHT ARDENNES STORM',
    subtitle: 'Survive Eau Rouge in torrential rain & lightning',
    trackId: 'spa',
    raceMode: 'grand_prix',
    weatherMode: 'heavy_storm',
    timeOfDay: 'night',
    difficulty: 'pro',
    carModel: 'aero_prototype',
    tireCompound: 'wet',
    laps: 3,
    aiCount: 7,
    targetText: 'Finish P1 (Gold) • Top 3 (Silver)',
    accent: '#06b6d4',
  },
  {
    id: 'suzuka_blitz',
    title: 'SUZUKA QUALIFYING BLITZ',
    subtitle: 'Beat the benchmark hotlap through 130R & the Esses',
    trackId: 'suzuka',
    raceMode: 'time_trial',
    weatherMode: 'overcast',
    timeOfDay: 'dusk',
    difficulty: 'legend',
    carModel: 'formula_gp',
    tireCompound: 'soft',
    laps: 3,
    aiCount: 0,
    targetText: 'Beat 1:02.0 (Gold) • 1:10.0 (Silver)',
    goldLapMs: 62000,
    accent: '#f59e0b',
  },
  {
    id: 'monaco_elim',
    title: 'MONACO LAST STAND',
    subtitle: 'Tight harbor street knockout — survive every elimination',
    trackId: 'monaco',
    raceMode: 'elimination',
    weatherMode: 'clear',
    timeOfDay: 'golden',
    difficulty: 'pro',
    carModel: 'aero_prototype',
    tireCompound: 'soft',
    laps: 5,
    aiCount: 7,
    targetText: 'Last Car Standing (Gold)',
    accent: '#ec4899',
  },
  {
    id: 'silverstone_v10',
    title: 'LEGENDS V10 SHOWDOWN',
    subtitle: 'Flat-out Maggotts & Becketts in raw V10 throwbacks',
    trackId: 'silverstone',
    raceMode: 'grand_prix',
    weatherMode: 'dynamic',
    timeOfDay: 'noon',
    difficulty: 'apex',
    carModel: 'classic_v10',
    tireCompound: 'medium',
    laps: 3,
    aiCount: 9,
    targetText: 'Defeat Apex Elite Grid',
    accent: '#3b82f6',
  },
  {
    id: 'interlagos_finale',
    title: 'INTERLAGOS SUNSET FINALE',
    subtitle: 'Changeable tropical downpour championship decider',
    trackId: 'interlagos',
    raceMode: 'grand_prix',
    weatherMode: 'dynamic',
    timeOfDay: 'dusk',
    difficulty: 'legend',
    carModel: 'formula_gp',
    tireCompound: 'inter',
    laps: 4,
    aiCount: 9,
    targetText: 'Win the Finale (Gold)',
    accent: '#10b981',
  },
];

export interface ChampionshipState {
  active: boolean;
  round: number; // 0..5 index into TRACK_LIST
  difficulty: AIDifficulty;
  standings: Record<string, { name: string; number: number; color: string; points: number; wins: number; isPlayer: boolean }>;
  lastTrack?: TrackId;
}

export interface PlayerRecords {
  bestLaps: Partial<Record<TrackId, number>>;
  eventMedals: Record<string, 'gold' | 'silver' | 'bronze'>;
  totalWins: number;
  championship: ChampionshipState;
}

export interface GraphicsSettings {
  quality: GraphicsQuality;
  planarReflection: boolean;
  ssao: boolean;
  volumetricLight: boolean;
  motionBlur: boolean;
  motionBlurStrength: number; // 0..1.5
  bloom: boolean;
  sss: boolean;
  colorGrade: boolean;
  particles: boolean;
  shadows: boolean;
  steeringSensitivity: number; // 0.25..2.0
  steeringResponse: number;    // 0.5..2.0
  manualGears: boolean;
}

export interface WeatherState {
  mode: WeatherMode;
  rainIntensity: number;      // 0..1
  wetness: number;            // 0..1 surface water
  cloudCover: number;         // 0..1
  fogDensity: number;         // 0..0.008
  windSpeed: number;          // m/s
  windAngle: number;          // radians
  sunElevation: number;       // radians (0 = horizon, PI/2 = zenith)
  sunAzimuth: number;         // radians
  lightningFlash: number;     // 0..1 transient
  floodlights: number;        // 0..1 intensity
  trackTemp: number;          // °C
  airTemp: number;            // °C
  phaseLabel: string;         // e.g. "DRY", "DRIZZLE", "STORM", "DRYING"
  cycleTime: number;
}

export interface TelemetrySnapshot {
  speedKmh: number;
  rpm: number;
  maxRpm: number;
  gear: number;               // -1=R, 0=N, 1..8
  throttle: number;
  brake: number;
  steer: number;
  drsAvailable: boolean;
  drsActive: boolean;
  ersCharge: number;          // 0..1
  ersDeploying: boolean;
  tireTemp: [number, number, number, number];
  tireWear: [number, number, number, number];
  tireCompound: TireCompound;
  lap: number;
  totalLaps: number;
  position: number;
  totalCars: number;
  currentLapMs: number;
  bestLapMs: number;
  lastLapMs: number;
  sector: number;             // 0, 1, 2
  gapMs: number;
  wrongWay: boolean;
  surface: string;
  gForceLat: number;
  gForceLon: number;
  raceMode?: RaceMode;
  elimTimerSec?: number;
  eliminated?: boolean;
  slipstream?: number;
  fastestLapMs?: number;
  pitCooldown?: number;
  pingMs?: number;
  statusBanner?: string;
}

export interface StandingEntry {
  id: string;
  name: string;
  number: number;
  color: string;
  position: number;
  lap: number;
  progress: number;           // lap + normalized track s
  bestLapMs: number;
  totalTimeMs: number;
  finished: boolean;
  eliminated?: boolean;
  isFastestLap?: boolean;
  points?: number;
  isPlayer: boolean;
  isRemote: boolean;
  isAI: boolean;
  gapText: string;
}

export interface NetCarState {
  id: string;
  seq?: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  roll: number;
  vx: number;
  vy: number;
  vz: number;
  steer: number;
  speed: number;
  rpm: number;
  gear: number;
  braking: boolean;
  drs: boolean;
  lap: number;
  s: number;
  finished: boolean;
  eliminated?: boolean;
  finishTimeMs: number;
  bestLapMs: number;
  sparks: boolean;
  t: number;
}

export interface NetPlayerInfo {
  id: string;
  name: string;
  ready: boolean;
  isHost: boolean;
  pingMs?: number;
  car: CarConfig;
}

export interface NetRoomState {
  code: string;
  trackId: TrackId;
  raceMode?: RaceMode;
  difficulty?: AIDifficulty;
  weatherMode: WeatherMode;
  timeOfDay: TimeOfDay;
  laps: number;
  aiCount: number;
  isPublic?: boolean;
  phase: 'lobby' | 'countdown' | 'racing' | 'finished';
  players: NetPlayerInfo[];
}

export interface PublicRoomSummary {
  code: string;
  trackId: TrackId;
  raceMode: RaceMode;
  weatherMode: WeatherMode;
  laps: number;
  playerCount: number;
  maxPlayers: number;
  hostName: string;
  phase: string;
}

export interface TrackMeta {
  id: TrackId;
  name: string;
  country: string;
  lengthKm: number;
  turns: number;
  record: string;
  goldLapMs: number;
  description: string;
  accent: string;
  defaultTime: TimeOfDay;
  defaultWeather: WeatherMode;
}

export const TRACK_LIST: TrackMeta[] = [
  {
    id: 'monza',
    name: 'MONZA',
    country: 'ITALY',
    lengthKm: 5.79,
    turns: 11,
    record: '1:19.119',
    goldLapMs: 52000,
    description: 'Temple of Speed — long straights, heavy braking chicanes, sweeping Parabolica.',
    accent: '#ef4444',
    defaultTime: 'golden',
    defaultWeather: 'clear',
  },
  {
    id: 'spa',
    name: 'SPA-FRANCORCHAMPS',
    country: 'BELGIUM',
    lengthKm: 7.0,
    turns: 19,
    record: '1:44.701',
    goldLapMs: 65000,
    description: 'Ardennes rollercoaster — Eau Rouge elevation surge, Kemmel tow, changeable rain.',
    accent: '#06b6d4',
    defaultTime: 'noon',
    defaultWeather: 'dynamic',
  },
  {
    id: 'suzuka',
    name: 'SUZUKA',
    country: 'JAPAN',
    lengthKm: 5.81,
    turns: 18,
    record: '1:27.064',
    goldLapMs: 62000,
    description: 'Figure-8 icon — rhythmic Esses, overpass crossover, 130R, Casio Triangle.',
    accent: '#f59e0b',
    defaultTime: 'dusk',
    defaultWeather: 'overcast',
  },
  {
    id: 'silverstone',
    name: 'SILVERSTONE',
    country: 'UK',
    lengthKm: 5.89,
    turns: 18,
    record: '1:27.097',
    goldLapMs: 58000,
    description: 'Home of Motorsport — ultra-fast Copse, Maggotts-Becketts, Hangar Straight & Stowe.',
    accent: '#3b82f6',
    defaultTime: 'noon',
    defaultWeather: 'dynamic',
  },
  {
    id: 'monaco',
    name: 'MONACO',
    country: 'MONACO',
    lengthKm: 3.34,
    turns: 19,
    record: '1:12.909',
    goldLapMs: 48000,
    description: 'Tight harbor jewel — unforgiving walls, Casino climb, tunnel blast & Swimming Pool.',
    accent: '#ec4899',
    defaultTime: 'golden',
    defaultWeather: 'clear',
  },
  {
    id: 'interlagos',
    name: 'INTERLAGOS',
    country: 'BRAZIL',
    lengthKm: 4.31,
    turns: 15,
    record: '1:10.540',
    goldLapMs: 46000,
    description: 'Senna S plunge, anti-clockwise drama, elevation switchbacks & tropical downpours.',
    accent: '#10b981',
    defaultTime: 'dusk',
    defaultWeather: 'dynamic',
  },
];

export const LIVERY_PRESETS: Array<{
  id: string;
  name: string;
  team: string;
  primary: string;
  secondary: string;
  accent: string;
  rim: string;
  caliper: string;
  helmet: string;
  visor: string;
  carbon: CarbonFinish;
}> = [
  {
    id: 'rossa',
    name: 'SCUDERIA CORSA',
    team: 'Corsa GP',
    primary: '#c8102e',
    secondary: '#121316',
    accent: '#f6c90e',
    rim: '#181a1f',
    caliper: '#f6c90e',
    helmet: '#c8102e',
    visor: '#ffbe0b',
    carbon: 'gloss',
  },
  {
    id: 'veloce',
    name: 'SILVER ARROW',
    team: 'Silberwerk',
    primary: '#161b22',
    secondary: '#c7d2dd',
    accent: '#00d2be',
    rim: '#0f1419',
    caliper: '#00d2be',
    helmet: '#00d2be',
    visor: '#111827',
    carbon: 'satin',
  },
  {
    id: 'papaya',
    name: 'PAPAYA WORKS',
    team: 'Woking Aero',
    primary: '#ff7a00',
    secondary: '#14171c',
    accent: '#00b4ff',
    rim: '#161920',
    caliper: '#ff7a00',
    helmet: '#00b4ff',
    visor: '#ff7a00',
    carbon: 'matte',
  },
  {
    id: 'taurus',
    name: 'MIDNIGHT BULL',
    team: 'Taurus Racing',
    primary: '#0f1a3c',
    secondary: '#d90429',
    accent: '#ffd60a',
    rim: '#13161f',
    caliper: '#d90429',
    helmet: '#ffd60a',
    visor: '#d90429',
    carbon: 'matte',
  },
  {
    id: 'british',
    name: 'RACING EMERALD',
    team: 'Verdant AMR',
    primary: '#00594f',
    secondary: '#0b1414',
    accent: '#cedc00',
    rim: '#141a1a',
    caliper: '#cedc00',
    helmet: '#cedc00',
    visor: '#00594f',
    carbon: 'gloss',
  },
  {
    id: 'alpine_carbon',
    name: 'FORGED STEALTH',
    team: 'Apex Factory',
    primary: '#17191d',
    secondary: '#2b303a',
    accent: '#ff2e63',
    rim: '#d0d5dd',
    caliper: '#ff2e63',
    helmet: '#f8fafc',
    visor: '#ff2e63',
    carbon: 'forged',
  },
  {
    id: 'gulf_aero',
    name: 'GULF HERITAGE',
    team: 'Gulf Works',
    primary: '#5cb8e4',
    secondary: '#121922',
    accent: '#ff6d00',
    rim: '#ff6d00',
    caliper: '#5cb8e4',
    helmet: '#ff6d00',
    visor: '#121922',
    carbon: 'gloss',
  },
  {
    id: 'alpine_bleu',
    name: 'BLEU DE FRANCE',
    team: 'Alpine GP',
    primary: '#0055a5',
    secondary: '#10141c',
    accent: '#ff4da6',
    rim: '#151b26',
    caliper: '#ff4da6',
    helmet: '#ff4da6',
    visor: '#0055a5',
    carbon: 'satin',
  },
  {
    id: 'lotus_jps',
    name: 'NOIR ET OR',
    team: 'Lotus Classic',
    primary: '#111214',
    secondary: '#1e1f22',
    accent: '#eab308',
    rim: '#eab308',
    caliper: '#eab308',
    helmet: '#eab308',
    visor: '#111214',
    carbon: 'gloss',
  },
  {
    id: 'azure_racing',
    name: 'AZURE WILLIAMS',
    team: 'Azure GP',
    primary: '#002f6c',
    secondary: '#0a1426',
    accent: '#00e5ff',
    rim: '#142038',
    caliper: '#00e5ff',
    helmet: '#f8fafc',
    visor: '#00e5ff',
    carbon: 'satin',
  },
  {
    id: 'sauber_neon',
    name: 'VENOM GREEN',
    team: 'Stake Aero',
    primary: '#14171a',
    secondary: '#0b0d0f',
    accent: '#39ff14',
    rim: '#39ff14',
    caliper: '#39ff14',
    helmet: '#39ff14',
    visor: '#111316',
    carbon: 'matte',
  },
  {
    id: 'chrome_arrow',
    name: 'LIQUID CHROME',
    team: 'Titanium Lab',
    primary: '#c8d1dc',
    secondary: '#14181f',
    accent: '#ff2a3c',
    rim: '#11151b',
    caliper: '#ff2a3c',
    helmet: '#ff2a3c',
    visor: '#c8d1dc',
    carbon: 'gloss',
  },
];

export const DEFAULT_CAR_CONFIG: CarConfig = {
  id: 'player1',
  driverName: 'DRIVER 01',
  number: 7,
  teamName: 'Corsa GP',
  carModel: 'formula_gp',
  liveryPreset: 'rossa',
  primaryColor: '#c8102e',
  secondaryColor: '#121316',
  accentColor: '#f6c90e',
  carbonFinish: 'gloss',
  frontWingStyle: 'balanced',
  rearWingStyle: 'balanced',
  aeroStyle: 'sculpted',
  rimStyle: 'y_spoke',
  rimColor: '#181a1f',
  caliperColor: '#f6c90e',
  tireCompound: 'soft',
  helmetColor: '#c8102e',
  visorColor: '#ffbe0b',
  setup: {
    frontWing: 6,
    rearWing: 6,
    suspension: 6,
    brakeBias: 57,
    diffLock: 65,
    rideHeight: 4,
  },
};

export const DEFAULT_GRAPHICS: GraphicsSettings = {
  quality: 'ultra',
  planarReflection: true,
  ssao: true,
  volumetricLight: true,
  motionBlur: true,
  motionBlurStrength: 0.78,
  bloom: true,
  sss: true,
  colorGrade: true,
  particles: true,
  shadows: true,
  steeringSensitivity: 1.0,
  steeringResponse: 1.0,
  manualGears: false,
};

export function loadSavedCarConfig(): CarConfig {
  try {
    const raw = localStorage.getItem('apex_gp_car_config_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_CAR_CONFIG,
        ...parsed,
        setup: { ...DEFAULT_CAR_CONFIG.setup, ...(parsed.setup || {}) },
      };
    }
  } catch {}
  return { ...DEFAULT_CAR_CONFIG, setup: { ...DEFAULT_CAR_CONFIG.setup } };
}

export function saveCarConfig(cfg: CarConfig): void {
  try {
    localStorage.setItem('apex_gp_car_config_v1', JSON.stringify(cfg));
  } catch {}
}

export function loadGraphicsSettings(): GraphicsSettings {
  try {
    const raw = localStorage.getItem('apex_gp_graphics_v1');
    if (raw) return { ...DEFAULT_GRAPHICS, ...JSON.parse(raw) };
  } catch {}
  return { ...DEFAULT_GRAPHICS };
}

export function saveGraphicsSettings(cfg: GraphicsSettings): void {
  try {
    localStorage.setItem('apex_gp_graphics_v1', JSON.stringify(cfg));
  } catch {}
}

export function createEmptyRecords(): PlayerRecords {
  return {
    bestLaps: {},
    eventMedals: {},
    totalWins: 0,
    championship: { active: false, round: 0, difficulty: 'pro', standings: {} },
  };
}

export function loadPlayerRecords(): PlayerRecords {
  try {
    const raw = localStorage.getItem('apex_gp_records_v1');
    if (raw) {
      const p = JSON.parse(raw);
      return {
        bestLaps: p.bestLaps || {},
        eventMedals: p.eventMedals || {},
        totalWins: Number(p.totalWins || 0),
        championship: p.championship || { active: false, round: 0, difficulty: 'pro', standings: {} },
      };
    }
  } catch {}
  return createEmptyRecords();
}

export function savePlayerRecords(rec: PlayerRecords): void {
  try {
    localStorage.setItem('apex_gp_records_v1', JSON.stringify(rec));
  } catch {}
}
