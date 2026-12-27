import type { TimeOfDay, WeatherMode, WeatherState } from '../types';
import { clamp, lerp } from './noise';

export class WeatherSystem {
  public state: WeatherState;
  private mode: WeatherMode = 'clear';
  private timeOfDay: TimeOfDay = 'golden';
  private lightningCooldown = 6;
  public justStruckLightning = false;

  constructor(mode: WeatherMode = 'clear', timeOfDay: TimeOfDay = 'golden') {
    this.mode = mode;
    this.timeOfDay = timeOfDay;
    this.state = {
      mode,
      rainIntensity: 0,
      wetness: 0,
      cloudCover: 0.22,
      fogDensity: 0.00055,
      windSpeed: 3.2,
      windAngle: 0.6,
      sunElevation: 0.34,
      sunAzimuth: 1.15,
      lightningFlash: 0,
      floodlights: 0,
      trackTemp: 34,
      airTemp: 24,
      phaseLabel: 'DRY',
      cycleTime: 0,
    };
    this.applyImmediate(mode, timeOfDay);
  }

  private targetSunForTime(tod: TimeOfDay): { elev: number; azim: number } {
    switch (tod) {
      case 'dawn': return { elev: 0.14, azim: 0.62 };
      case 'noon': return { elev: 0.96, azim: 1.95 };
      case 'golden': return { elev: 0.23, azim: 2.38 };
      case 'dusk': return { elev: 0.04, azim: 2.68 };
      case 'night': return { elev: -0.22, azim: 2.9 };
    }
  }

  public setConfig(mode: WeatherMode, timeOfDay: TimeOfDay, immediate = false): void {
    this.mode = mode;
    this.timeOfDay = timeOfDay;
    this.state.mode = mode;
    if (immediate) this.applyImmediate(mode, timeOfDay);
  }

  public applyImmediate(mode: WeatherMode, timeOfDay: TimeOfDay): void {
    const sun = this.targetSunForTime(timeOfDay);
    this.state.sunElevation = sun.elev;
    this.state.sunAzimuth = sun.azim;
    this.state.cycleTime = 0;

    if (mode === 'clear') {
      this.state.rainIntensity = 0;
      this.state.wetness = 0;
      this.state.cloudCover = 0.2;
      this.state.fogDensity = 0.00045;
      this.state.windSpeed = 3.0;
      this.state.phaseLabel = 'DRY';
    } else if (mode === 'overcast') {
      this.state.rainIntensity = 0;
      this.state.wetness = 0.08;
      this.state.cloudCover = 0.78;
      this.state.fogDensity = 0.0012;
      this.state.windSpeed = 6.0;
      this.state.phaseLabel = 'OVERCAST';
    } else if (mode === 'light_rain') {
      this.state.rainIntensity = 0.42;
      this.state.wetness = 0.58;
      this.state.cloudCover = 0.88;
      this.state.fogDensity = 0.0021;
      this.state.windSpeed = 8.5;
      this.state.phaseLabel = 'DRIZZLE';
    } else if (mode === 'heavy_storm') {
      this.state.rainIntensity = 1.0;
      this.state.wetness = 1.0;
      this.state.cloudCover = 1.0;
      this.state.fogDensity = 0.0034;
      this.state.windSpeed = 16.0;
      this.state.phaseLabel = 'STORM';
    } else {
      // Dynamic starts bright and builds into dramatic changeable weather
      this.state.rainIntensity = 0;
      this.state.wetness = 0.05;
      this.state.cloudCover = 0.36;
      this.state.fogDensity = 0.00075;
      this.state.windSpeed = 5.0;
      this.state.phaseLabel = 'CHANGEABLE';
    }

    this.state.floodlights = clamp(
      (0.18 - this.state.sunElevation) * 4.5 + this.state.rainIntensity * 0.65,
      0,
      1
    );
  }

  public update(dt: number): void {
    this.justStruckLightning = false;
    this.state.cycleTime += dt;
    const sun = this.targetSunForTime(this.timeOfDay);

    let targetRain = 0;
    let targetCloud = 0.2;
    let targetFog = 0.00045;
    let targetWind = 3.0;

    if (this.mode === 'clear') {
      targetRain = 0;
      targetCloud = 0.2;
      targetFog = 0.00045;
      targetWind = 3.2;
      this.state.phaseLabel = 'DRY';
    } else if (this.mode === 'overcast') {
      targetRain = 0;
      targetCloud = 0.78;
      targetFog = 0.0012;
      targetWind = 6.0;
      this.state.phaseLabel = 'OVERCAST';
    } else if (this.mode === 'light_rain') {
      targetRain = 0.44;
      targetCloud = 0.88;
      targetFog = 0.0021;
      targetWind = 8.5;
      this.state.phaseLabel = 'DRIZZLE';
    } else if (this.mode === 'heavy_storm') {
      targetRain = 1.0;
      targetCloud = 1.0;
      targetFog = 0.0033;
      targetWind = 16.5;
      this.state.phaseLabel = 'STORM';
    } else {
      // Dynamic ~110s full weather cycle: Dry -> Gathering Clouds -> Light Rain -> Heavy Storm -> Clearing/Drying
      const p = (this.state.cycleTime % 110) / 110;
      if (p < 0.22) {
        targetRain = 0;
        targetCloud = lerp(0.32, 0.72, p / 0.22);
        targetFog = lerp(0.0007, 0.0014, p / 0.22);
        targetWind = lerp(4, 7, p / 0.22);
        this.state.phaseLabel = this.state.wetness > 0.16 ? 'DRYING' : 'DRY';
      } else if (p < 0.44) {
        const t = (p - 0.22) / 0.22;
        targetRain = lerp(0, 0.52, t);
        targetCloud = lerp(0.72, 0.94, t);
        targetFog = lerp(0.0014, 0.0024, t);
        targetWind = lerp(7, 11, t);
        this.state.phaseLabel = 'DRIZZLE';
      } else if (p < 0.72) {
        const t = Math.sin(((p - 0.44) / 0.28) * Math.PI);
        targetRain = lerp(0.55, 1.0, t);
        targetCloud = 1.0;
        targetFog = lerp(0.0024, 0.0035, t);
        targetWind = lerp(11, 17, t);
        this.state.phaseLabel = targetRain > 0.72 ? 'STORM' : 'HEAVY RAIN';
      } else {
        const t = (p - 0.72) / 0.28;
        targetRain = lerp(0.5, 0, Math.min(1, t * 1.4));
        targetCloud = lerp(0.95, 0.34, t);
        targetFog = lerp(0.0022, 0.0007, t);
        targetWind = lerp(10, 4, t);
        this.state.phaseLabel = this.state.wetness > 0.15 ? 'DRYING' : 'CLEARING';
      }
      // Subtle living sun drift during dynamic mode
      this.state.sunAzimuth = sun.azim + Math.sin(this.state.cycleTime * 0.008) * 0.25;
    }

    const r = Math.min(1, dt * 0.45);
    this.state.rainIntensity = lerp(this.state.rainIntensity, targetRain, r);
    this.state.cloudCover = lerp(this.state.cloudCover, targetCloud, r * 0.7);
    this.state.fogDensity = lerp(this.state.fogDensity, targetFog, r * 0.7);
    this.state.windSpeed = lerp(this.state.windSpeed, targetWind, r * 0.6);
    this.state.sunElevation = lerp(this.state.sunElevation, sun.elev, Math.min(1, dt * 1.6));
    if (this.mode !== 'dynamic') {
      this.state.sunAzimuth = lerp(this.state.sunAzimuth, sun.azim, Math.min(1, dt * 1.6));
    }

    // Track wetness builds fast under rain and evaporates realistically slowly afterward
    if (this.state.rainIntensity > 0.05) {
      this.state.wetness = clamp(this.state.wetness + this.state.rainIntensity * dt * 0.09, 0, 1);
    } else {
      const evap = this.state.sunElevation > 0.2 ? 0.025 : 0.009;
      this.state.wetness = clamp(this.state.wetness - evap * dt, 0, 1);
    }

    // Temperatures respond to sun elevation & rain
    const baseAir = 15 + clamp(this.state.sunElevation * 18, 0, 14) - this.state.rainIntensity * 7;
    this.state.airTemp = lerp(this.state.airTemp, baseAir, dt * 0.25);
    const baseTrack = this.state.airTemp + (1 - this.state.cloudCover) * 16 - this.state.wetness * 10;
    this.state.trackTemp = lerp(this.state.trackTemp, baseTrack, dt * 0.2);

    // Floodlights automatically illuminate at dusk/night or heavy storm
    const targetFlood = clamp(
      (0.18 - this.state.sunElevation) * 4.5 + this.state.rainIntensity * 0.72,
      0,
      1
    );
    this.state.floodlights = lerp(this.state.floodlights, targetFlood, Math.min(1, dt * 1.8));

    // Storm lightning flashes + trigger callback for thunder audio
    this.state.lightningFlash = Math.max(0, this.state.lightningFlash - dt * 4.2);
    if (this.state.rainIntensity > 0.68) {
      this.lightningCooldown -= dt;
      if (this.lightningCooldown <= 0) {
        this.state.lightningFlash = 0.9 + Math.random() * 0.45;
        this.justStruckLightning = true;
        this.lightningCooldown = 5.5 + Math.random() * 11;
      }
    }
  }
}
