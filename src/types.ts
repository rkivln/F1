export type TrackId = 'monza' | 'spa' | 'suzuka';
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
export type AppScreen = 'menu' | 'garage' | 'lobby' | 'racing' | 'results';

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
  isPlayer: boolean;
  isRemote: boolean;
  isAI: boolean;
  gapText: string;
}

export interface NetCarState {
  id: string;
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
  car: CarConfig;
}

export interface NetRoomState {
  code: string;
  trackId: TrackId;
  weatherMode: WeatherMode;
  timeOfDay: TimeOfDay;
  laps: number;
  aiCount: number;
  phase: 'lobby' | 'countdown' | 'racing' | 'finished';
  players: NetPlayerInfo[];
}

export interface TrackMeta {
  id: TrackId;
  name: string;
  country: string;
  lengthKm: number;
  turns: number;
  record: string;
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
    description: 'Figure-8 icon — rhythmic Esses, overpass crossover, 130R, Casio Triangle.',
    accent: '#f59e0b',
    defaultTime: 'dusk',
    defaultWeather: 'overcast',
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
];

export const DEFAULT_CAR_CONFIG: CarConfig = {
  id: 'player1',
  driverName: 'DRIVER 01',
  number: 7,
  teamName: 'Corsa GP',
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
