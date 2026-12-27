// Core APEX // GP Race Simulation Orchestrator
import * as THREE from 'three';
import {
  AI_DIFFICULTIES,
  CAR_MODELS,
  FIA_POINTS,
  LIVERY_PRESETS,
  type AIDifficulty,
  type CameraMode,
  type CarConfig,
  type GameMode,
  type GraphicsSettings,
  type NetCarState,
  type NetRoomState,
  type RaceMode,
  type StandingEntry,
  type TelemetrySnapshot,
  type TimeOfDay,
  type TrackId,
  type WeatherMode,
  type WeatherState,
} from '../types';
import { DynamicHDRISky } from '../engine/sky';
import { WeatherSystem } from '../engine/weather';
import { PlanarReflection } from '../engine/planarReflection';
import { PostFXPipeline } from '../engine/postfx';
import { ParticleSystem } from '../engine/particles';
import { AudioEngine } from '../engine/audio';
import { buildTrack, type BuiltTrack } from './tracks';
import { buildF1Car, type BuiltF1Car } from './carBuilder';
import { createPhysicsState, stepCarPhysics, type CarInput, type PhysicsState } from './physics';
import { computeAIInput } from './ai';
import { clamp, lerp } from '../engine/noise';
import type { MultiplayerClient } from './multiplayer';

interface RacerEntity {
  id: string;
  config: CarConfig;
  car: BuiltF1Car;
  phys: PhysicsState;
  kind: 'player1' | 'player2' | 'ai' | 'remote';
  aiSkill: number;
  aiLane: number;
  eliminated: boolean;
  elimOrder: number;
  targetRemote?: NetCarState;
  lastRemoteAt?: number;
}

export interface RaceCallbacks {
  onCountdown?: (value: number, label: string) => void;
  onHUD?: (
    p1: TelemetrySnapshot,
    p2: TelemetrySnapshot | null,
    standings: StandingEntry[],
    weather: WeatherState,
    minimap: { points: Array<{ x: number; z: number }>; cars: Array<{ x: number; z: number; color: string; isPlayer: boolean }> }
  ) => void;
  onFinish?: (standings: StandingEntry[]) => void;
}

const AI_NAMES = [
  'VERSTAPPEN', 'LECLERC', 'NORRIS', 'HAMILTON', 'PIASTRI', 'ALONSO',
  'RUSSELL', 'SAINZ', 'ANTONEL', 'TSUNODA', 'ALBON', 'GASLY',
];

export class RaceEngine {
  public scene = new THREE.Scene();
  public camera: THREE.PerspectiveCamera;
  public camera2: THREE.PerspectiveCamera;
  public track: BuiltTrack | null = null;
  public sky: DynamicHDRISky;
  public weather: WeatherSystem;
  public planar: PlanarReflection;
  public particles: ParticleSystem;
  public audio: AudioEngine;

  private renderer: THREE.WebGLRenderer;
  private postfx: PostFXPipeline;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private carHeroLight: THREE.PointLight;
  private racers: RacerEntity[] = [];
  private cameraMode: CameraMode = 'chase';
  private gameMode: GameMode = 'solo';
  private raceMode: RaceMode = 'grand_prix';
  private aiDifficulty: AIDifficulty = 'pro';
  private aiAggression = 0.62;
  private totalLaps = 3;
  private raceClockMs = 0;
  private countdownTimer = 0;
  private countdownStage = 0;
  private racingActive = false;
  private finishReported = false;
  private elimCountdownSec = 26;
  private elimCounter = 0;
  private pitTimerSec = 0;
  private statusBanner = '';
  private statusBannerTimer = 0;
  private keys = new Set<string>();
  private drsQueuedP1 = false;
  private drsQueuedP2 = false;
  private shiftUpQueued = false;
  private shiftDownQueued = false;
  private manualGears = false;
  private hudAccum = 0;
  private screenShake = 0;
  private camPosSmooth = new THREE.Vector3(0, 4, 10);
  private camLookSmooth = new THREE.Vector3();
  private camPosSmooth2 = new THREE.Vector3(0, 4, 10);
  private camLookSmooth2 = new THREE.Vector3();
  private mp: MultiplayerClient;
  private callbacks: RaceCallbacks;
  private boundKeyDown: (e: KeyboardEvent) => void;
  private boundKeyUp: (e: KeyboardEvent) => void;

  constructor(
    renderer: THREE.WebGLRenderer,
    postfx: PostFXPipeline,
    audio: AudioEngine,
    mp: MultiplayerClient,
    callbacks: RaceCallbacks
  ) {
    this.renderer = renderer;
    this.postfx = postfx;
    this.audio = audio;
    this.mp = mp;
    this.callbacks = callbacks;

    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.25, 3200);
    this.camera2 = new THREE.PerspectiveCamera(64, window.innerWidth / (window.innerHeight * 0.5), 0.25, 3200);

    this.sky = new DynamicHDRISky(renderer);
    this.scene.add(this.sky.mesh);

    this.weather = new WeatherSystem('dynamic', 'golden');
    this.planar = new PlanarReflection(512, 512);
    this.particles = new ParticleSystem();
    this.scene.add(this.particles.group);

    this.hemiLight = new THREE.HemisphereLight(0x88b2e8, 0x2c3228, 0.65);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4dd, 2.8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 260;
    const d = 58;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.04;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Subtle short-range hero fill light tracking the player car so wings, livery & tires pop on dark tarmac
    this.carHeroLight = new THREE.PointLight(0xfff4e6, 8, 10.5, 2.0);
    this.scene.add(this.carHeroLight);

    this.scene.fog = new THREE.FogExp2('#9ab2cc', 0.00055);

    this.boundKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys.add(e.code);
      if (e.code === 'KeyF') this.drsQueuedP1 = true;
      if (e.code === 'KeyL') this.drsQueuedP2 = true;
      if (e.code === 'KeyE') this.shiftUpQueued = true;
      if (e.code === 'KeyQ') this.shiftDownQueued = true;
      if (e.code === 'KeyC') this.cycleCamera();
      if (e.code === 'KeyR') this.resetPlayerToTrack();
      if (e.code === 'KeyG') this.manualGears = !this.manualGears;
      if (e.code === 'KeyP') this.triggerPitBox();
    };
    this.boundKeyUp = (e) => {
      this.keys.delete(e.code);
    };
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
  }

  public cycleCamera(): CameraMode {
    const order: CameraMode[] = ['chase', 'tcam', 'cockpit', 'orbit'];
    const next = order[(order.indexOf(this.cameraMode) + 1) % order.length];
    this.cameraMode = next;
    return next;
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
  }

  public getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  public resetPlayerToTrack(): void {
    const p1 = this.racers.find((r) => r.kind === 'player1');
    if (!p1 || !this.track) return;
    const sp = this.track.samples[p1.phys.trackIdx];
    p1.phys.pos.copy(sp.pos);
    p1.phys.vel.set(0, 0, 0);
    p1.phys.yaw = Math.atan2(-sp.tangent.x, -sp.tangent.z);
    p1.phys.yawRate = 0;
  }

  public triggerPitBox(): void {
    if (!this.racingActive || this.pitTimerSec > 0) return;
    const p1 = this.racers.find((r) => r.kind === 'player1');
    if (!p1 || p1.eliminated || p1.phys.finished) return;
    this.pitTimerSec = 1.6;
    p1.phys.tireWear = [1, 1, 1, 1];
    p1.phys.tireTemp = [84, 84, 86, 86];
    p1.phys.brakeHeat = 0;
    p1.phys.ersCharge = Math.min(1, p1.phys.ersCharge + 0.45);
    this.statusBanner = 'BOX BOX — FRESH TIRES & COOLING';
    this.statusBannerTimer = 2.4;
  }

  public startSession(opts: {
    trackId: TrackId;
    weatherMode: WeatherMode;
    timeOfDay: TimeOfDay;
    laps: number;
    aiCount: number;
    gameMode: GameMode;
    raceMode?: RaceMode;
    difficulty?: AIDifficulty;
    playerCar: CarConfig;
    room?: NetRoomState | null;
  }): void {
    this.clearRacers();
    if (this.track) {
      this.scene.remove(this.track.group);
      this.track.dispose();
    }
    this.track = buildTrack(opts.trackId);
    this.scene.add(this.track.group);

    this.gameMode = opts.gameMode;
    this.raceMode = opts.raceMode || opts.room?.raceMode || 'grand_prix';
    this.aiDifficulty = opts.difficulty || opts.room?.difficulty || 'pro';
    const diffSpec = AI_DIFFICULTIES.find((d) => d.id === this.aiDifficulty) || AI_DIFFICULTIES[1];
    this.aiAggression = this.raceMode === 'sprint' ? Math.min(1, diffSpec.aggression + 0.15) : diffSpec.aggression;

    this.totalLaps = this.raceMode === 'sprint' ? Math.min(2, opts.laps) : opts.laps;
    this.weather.setConfig(opts.weatherMode, opts.timeOfDay, true);
    this.raceClockMs = 0;
    this.countdownTimer = 0;
    this.countdownStage = 0;
    this.racingActive = false;
    this.finishReported = false;
    this.elimCountdownSec = 26;
    this.elimCounter = 0;
    this.pitTimerSec = 0;
    this.statusBanner = '';
    this.statusBannerTimer = 0;
    this.track.setStartLights(0, false);

    // Assemble starting grid list
    const gridConfigs: Array<{ id: string; kind: RacerEntity['kind']; config: CarConfig; skill: number; lane: number }> = [];
    gridConfigs.push({
      id: this.mp.myId,
      kind: 'player1',
      config: { ...opts.playerCar, id: this.mp.myId },
      skill: 1.0,
      lane: 0,
    });

    if (opts.gameMode === 'splitscreen') {
      const p2Preset = LIVERY_PRESETS[2];
      gridConfigs.push({
        id: 'player2',
        kind: 'player2',
        config: {
          ...opts.playerCar,
          id: 'player2',
          driverName: 'DRIVER 02',
          number: opts.playerCar.number === 4 ? 14 : 4,
          liveryPreset: p2Preset.id,
          teamName: p2Preset.team,
          primaryColor: p2Preset.primary,
          secondaryColor: p2Preset.secondary,
          accentColor: p2Preset.accent,
          rimColor: p2Preset.rim,
          caliperColor: p2Preset.caliper,
          helmetColor: p2Preset.helmet,
          visorColor: p2Preset.visor,
        },
        skill: 1.0,
        lane: 0,
      });
    }

    if (opts.gameMode === 'multiplayer' && opts.room) {
      for (const rp of opts.room.players) {
        if (rp.id === this.mp.myId) continue;
        gridConfigs.push({
          id: rp.id,
          kind: 'remote',
          config: { ...rp.car, id: rp.id, driverName: rp.name },
          skill: 1.0,
          lane: 0,
        });
      }
    }

    const aiNum =
      this.raceMode === 'time_trial'
        ? 0
        : opts.gameMode === 'multiplayer'
          ? (opts.room?.aiCount ?? opts.aiCount)
          : opts.aiCount;
    for (let i = 0; i < aiNum; i++) {
      const preset = LIVERY_PRESETS[(i + 1) % LIVERY_PRESETS.length];
      const modelPick = CAR_MODELS[i % CAR_MODELS.length].id;
      const skillJitter = (1 - (i / Math.max(1, aiNum)) * diffSpec.skillSpread);
      gridConfigs.push({
        id: `ai_${i}`,
        kind: 'ai',
        config: {
          ...opts.playerCar,
          id: `ai_${i}`,
          carModel: modelPick,
          driverName: AI_NAMES[i % AI_NAMES.length],
          number: [1, 16, 4, 44, 81, 14, 63, 55, 12, 22, 23, 10][i % 12],
          teamName: preset.team,
          liveryPreset: preset.id,
          primaryColor: preset.primary,
          secondaryColor: preset.secondary,
          accentColor: preset.accent,
          rimColor: preset.rim,
          caliperColor: preset.caliper,
          helmetColor: preset.helmet,
          visorColor: preset.visor,
          tireCompound: opts.weatherMode === 'heavy_storm' ? 'wet' : opts.weatherMode === 'light_rain' ? 'inter' : i % 2 === 0 ? 'soft' : 'medium',
        },
        skill: diffSpec.skillBase * (0.97 + skillJitter * 0.06),
        lane: ((i % 3) - 1) * 1.4,
      });
    }

    // Place cars in staggered 2xN official F1 starting grid behind start/finish gantry
    const segCount = this.track.samples.length;
    gridConfigs.forEach((g, idx) => {
      const backSeg = (segCount - 4 - idx * 2) % segCount;
      const sp = this.track!.samples[backSeg];
      const latOff = idx % 2 === 0 ? -2.9 : 2.9;
      const startPos = sp.pos.clone().addScaledVector(sp.right, latOff);
      startPos.y += 0.03;
      const startYaw = Math.atan2(-sp.tangent.x, -sp.tangent.z);
      const car = buildF1Car(g.config, true);
      car.root.position.copy(startPos);
      car.root.rotation.y = startYaw;
      this.scene.add(car.root);
      const pState = createPhysicsState(startPos, startYaw, backSeg, sp.s);
      pState.trackNormal.copy(sp.normal);
      this.racers.push({
        id: g.id,
        config: g.config,
        car,
        phys: pState,
        kind: g.kind,
        aiSkill: g.skill,
        aiLane: g.lane,
        eliminated: false,
        elimOrder: 0,
      });
    });

    const p1 = this.racers[0];
    this.camPosSmooth.copy(p1.phys.pos).add(new THREE.Vector3(0, 4.2, 8.8));
    this.camLookSmooth.copy(p1.phys.pos);
    this.camPosSmooth2.copy(this.camPosSmooth);
    this.camLookSmooth2.copy(this.camLookSmooth);
    this.audio.unlock();
    const bannerMap: Record<RaceMode, string> = {
      grand_prix: 'FORMATION',
      sprint: 'SPRINT SHOOTOUT',
      time_trial: 'TIME TRIAL',
      elimination: 'KNOCKOUT RACE',
      championship: 'CHAMPIONSHIP',
    };
    this.callbacks.onCountdown?.(5, bannerMap[this.raceMode] || 'FORMATION');
  }

  public applyRemoteState(st: NetCarState): void {
    const entity = this.racers.find((r) => r.kind === 'remote' && r.id === st.id);
    if (entity) {
      entity.targetRemote = st;
      entity.lastRemoteAt = performance.now();
    }
  }

  public applySyncedWeather(w: WeatherState): void {
    Object.assign(this.weather.state, w);
  }

  private clearRacers(): void {
    for (const r of this.racers) {
      this.scene.remove(r.car.root);
      r.car.dispose();
    }
    this.racers = [];
  }

  private readPlayer1Input(): CarInput {
    const throttle = this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0;
    const brake = this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0;
    const steerLeft = this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0;
    const steerRight = this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0;
    const drsToggle = this.drsQueuedP1;
    this.drsQueuedP1 = false;
    const shiftUp = this.shiftUpQueued;
    const shiftDown = this.shiftDownQueued;
    this.shiftUpQueued = false;
    this.shiftDownQueued = false;
    return {
      throttle,
      brake,
      steer: steerLeft - steerRight,
      drsToggle,
      ersHold: this.keys.has('ShiftLeft') || this.keys.has('Space'),
      shiftUp,
      shiftDown,
    };
  }

  private readPlayer2Input(): CarInput {
    const throttle = this.keys.has('ArrowUp') ? 1 : 0;
    const brake = this.keys.has('ArrowDown') ? 1 : 0;
    const steerLeft = this.keys.has('ArrowLeft') ? 1 : 0;
    const steerRight = this.keys.has('ArrowRight') ? 1 : 0;
    const drsToggle = this.drsQueuedP2;
    this.drsQueuedP2 = false;
    return {
      throttle,
      brake,
      steer: steerLeft - steerRight,
      drsToggle,
      ersHold: this.keys.has('ShiftRight') || this.keys.has('KeyM'),
    };
  }

  private readPlayer1SplitInput(): CarInput {
    const throttle = this.keys.has('KeyW') ? 1 : 0;
    const brake = this.keys.has('KeyS') ? 1 : 0;
    const steerLeft = this.keys.has('KeyA') ? 1 : 0;
    const steerRight = this.keys.has('KeyD') ? 1 : 0;
    const drsToggle = this.drsQueuedP1;
    this.drsQueuedP1 = false;
    return {
      throttle,
      brake,
      steer: steerLeft - steerRight,
      drsToggle,
      ersHold: this.keys.has('ShiftLeft') || this.keys.has('Space'),
    };
  }

  private handleCollisions(): void {
    for (let i = 0; i < this.racers.length; i++) {
      for (let j = i + 1; j < this.racers.length; j++) {
        const a = this.racers[i].phys;
        const b = this.racers[j].phys;
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const dist = Math.hypot(dx, dz);
        const minDist = 2.65;
        if (dist > 0.01 && dist < minDist) {
          const nx = dx / dist;
          const nz = dz / dist;
          const push = (minDist - dist) * 0.52;
          a.pos.x -= nx * push;
          a.pos.z -= nz * push;
          b.pos.x += nx * push;
          b.pos.z += nz * push;
          const rvx = b.vel.x - a.vel.x;
          const rvz = b.vel.z - a.vel.z;
          const vn = rvx * nx + rvz * nz;
          if (vn < 0) {
            const imp = -vn * 0.65;
            a.vel.x -= nx * imp;
            a.vel.z -= nz * imp;
            b.vel.x += nx * imp;
            b.vel.z += nz * imp;
            a.sparking = true;
            b.sparking = true;
            if (this.racers[i].kind === 'player1' || this.racers[j].kind === 'player1') {
              this.screenShake = Math.min(0.45, this.screenShake + 0.25);
            }
          }
        }
      }
    }
  }

  private computeSlipstream(): void {
    for (const r of this.racers) {
      let best = 0;
      const fwdX = -Math.sin(r.phys.yaw);
      const fwdZ = -Math.cos(r.phys.yaw);
      for (const other of this.racers) {
        if (other === r) continue;
        const dx = other.phys.pos.x - r.phys.pos.x;
        const dz = other.phys.pos.z - r.phys.pos.z;
        const ahead = dx * fwdX + dz * fwdZ;
        if (ahead > 5 && ahead < 42) {
          const rightX = Math.cos(r.phys.yaw);
          const rightZ = -Math.sin(r.phys.yaw);
          const lat = Math.abs(dx * rightX + dz * rightZ);
          if (lat < 3.4) {
            best = Math.max(best, (1 - ahead / 42) * (1 - lat / 3.4));
          }
        }
      }
      r.phys.draftFactor = best;
    }
  }

  private updateCamera(
    cam: THREE.PerspectiveCamera,
    racer: RacerEntity,
    smoothPos: THREE.Vector3,
    smoothLook: THREE.Vector3,
    dt: number,
    elapsed: number,
    aspect: number
  ): void {
    cam.aspect = aspect;
    const p = racer.phys;
    const fwd = new THREE.Vector3(-Math.sin(p.yaw), 0, -Math.cos(p.yaw));
    const right = new THREE.Vector3(Math.cos(p.yaw), 0, -Math.sin(p.yaw));

    // Dynamic FOV sense of speed!
    const speedRatio = clamp(p.speedAbs / 96, 0, 1.1);
    const targetFov = this.cameraMode === 'cockpit' ? 70 + speedRatio * 10 : 60 + speedRatio * 18;
    cam.fov = lerp(cam.fov, targetFov, Math.min(1, dt * 6));
    cam.updateProjectionMatrix();

    let desiredPos = new THREE.Vector3();
    let desiredLook = new THREE.Vector3();
    if (this.cameraMode === 'chase') {
      desiredPos.copy(p.pos).addScaledVector(fwd, -6.9 - speedRatio * 0.85).add(new THREE.Vector3(0, 2.95 + speedRatio * 0.25, 0));
      desiredLook.copy(p.pos).addScaledVector(fwd, 8.8).add(new THREE.Vector3(0, 0.95, 0));
      smoothPos.lerp(desiredPos, Math.min(1, dt * 8.8));
      smoothLook.lerp(desiredLook, Math.min(1, dt * 12.0));
    } else if (this.cameraMode === 'tcam') {
      desiredPos.copy(p.pos).addScaledVector(fwd, -0.35).add(new THREE.Vector3(0, 1.28, 0)).addScaledVector(right, 0.04);
      desiredLook.copy(p.pos).addScaledVector(fwd, 24).add(new THREE.Vector3(0, 0.85, 0));
      smoothPos.copy(desiredPos);
      smoothLook.copy(desiredLook);
    } else if (this.cameraMode === 'cockpit') {
      desiredPos.copy(p.pos).addScaledVector(fwd, -0.1).add(new THREE.Vector3(0, 0.84, 0));
      desiredLook.copy(p.pos).addScaledVector(fwd, 26).add(new THREE.Vector3(0, 0.68, 0));
      smoothPos.copy(desiredPos);
      smoothLook.copy(desiredLook);
    } else {
      const ang = elapsed * 0.45 + p.yaw;
      desiredPos.copy(p.pos).add(new THREE.Vector3(Math.sin(ang) * 9.5, 4.2, Math.cos(ang) * 9.5));
      desiredLook.copy(p.pos).add(new THREE.Vector3(0, 0.8, 0));
      smoothPos.lerp(desiredPos, Math.min(1, dt * 5));
      smoothLook.lerp(desiredLook, Math.min(1, dt * 7));
    }

    cam.position.copy(smoothPos);
    // Keep camera strictly ABOVE the track surface AND inside barriers so nothing ever hides or occludes the car!
    if (this.track) {
      const camTrack = this.track.queryClosest(cam.position.x, cam.position.z, p.trackIdx, p.pos.y);
      if (this.cameraMode === 'chase' || this.cameraMode === 'orbit') {
        const maxCamLat = camTrack.sample.halfWidth + 4.35;
        if (Math.abs(camTrack.lateral) > maxCamLat) {
          const pull = Math.abs(camTrack.lateral) - maxCamLat;
          cam.position.addScaledVector(camTrack.sample.right, -Math.sign(camTrack.lateral) * pull);
        }
      }
      const clampedTrack = this.track.queryClosest(cam.position.x, cam.position.z, camTrack.index, p.pos.y);
      const minCamY = this.cameraMode === 'chase' ? Math.max(clampedTrack.height, p.pos.y) + 1.85 : clampedTrack.height + 0.65;
      if (cam.position.y < minCamY) cam.position.y = minCamY;
      // Keep chase camera comfortably beneath Monaco's Louis II tunnel roof!
      if (this.track.id === 'monaco' && clampedTrack.sample.s >= 0.54 && clampedTrack.sample.s <= 0.66) {
        const maxTunY = clampedTrack.height + 5.1;
        if (cam.position.y > maxTunY) cam.position.y = maxTunY;
      }
    }
    if (this.screenShake > 0.005 && racer.kind === 'player1') {
      cam.position.x += (Math.random() - 0.5) * this.screenShake;
      cam.position.y += (Math.random() - 0.5) * this.screenShake * 0.7;
    }
    cam.lookAt(smoothLook);
  }

  private getStandings(): StandingEntry[] {
    let fastestMs = Infinity;
    let fastestId = '';
    for (const r of this.racers) {
      if (r.phys.bestLapMs > 0 && r.phys.bestLapMs < fastestMs) {
        fastestMs = r.phys.bestLapMs;
        fastestId = r.id;
      }
    }
    const sorted = [...this.racers].sort((a, b) => {
      if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
      if (a.eliminated && b.eliminated) return b.elimOrder - a.elimOrder;
      if (a.phys.finished && b.phys.finished) return a.phys.totalTimeMs - b.phys.totalTimeMs;
      if (a.phys.finished) return -1;
      if (b.phys.finished) return 1;
      return (b.phys.lap + b.phys.s) - (a.phys.lap + a.phys.s);
    });
    const leaderProg = sorted[0] ? sorted[0].phys.lap + sorted[0].phys.s : 1;
    return sorted.map((r, i) => {
      const prog = r.phys.lap + r.phys.s;
      const distGap = (leaderProg - prog) * (this.track?.totalLength ?? 5800);
      const secGap = distGap / Math.max(25, r.phys.speedAbs || 65);
      return {
        id: r.id,
        name: r.config.driverName,
        number: r.config.number,
        color: r.config.primaryColor,
        position: i + 1,
        lap: r.phys.lap,
        progress: prog,
        bestLapMs: r.phys.bestLapMs,
        totalTimeMs: r.phys.totalTimeMs,
        finished: r.phys.finished,
        eliminated: r.eliminated,
        isFastestLap: r.id === fastestId,
        points: FIA_POINTS[i] ?? 0,
        isPlayer: r.kind === 'player1' || r.kind === 'player2',
        isRemote: r.kind === 'remote',
        isAI: r.kind === 'ai',
        gapText: r.eliminated
          ? 'OUT'
          : i === 0
            ? 'LEADER'
            : r.phys.finished
              ? 'FINISHED'
              : `+${Math.max(0.01, secGap).toFixed(2)}s`,
      };
    });
  }

  private makeTelemetry(r: RacerEntity, input: CarInput, standings: StandingEntry[]): TelemetrySnapshot {
    const p = r.phys;
    const entry = standings.find((s) => s.id === r.id);
    const fastest = standings.find((s) => s.isFastestLap)?.bestLapMs ?? 0;
    return {
      speedKmh: Math.round(p.speedAbs * 3.6),
      rpm: Math.round(p.rpm),
      maxRpm: p.maxRpm,
      gear: p.gear,
      throttle: input.throttle,
      brake: input.brake,
      steer: p.steerAngle,
      drsAvailable: p.drsAvailable,
      drsActive: p.drsActive,
      ersCharge: p.ersCharge,
      ersDeploying: p.ersDeploying,
      tireTemp: [...p.tireTemp] as [number, number, number, number],
      tireWear: [...p.tireWear] as [number, number, number, number],
      tireCompound: r.config.tireCompound,
      lap: Math.max(1, p.lap),
      totalLaps: this.totalLaps,
      position: entry?.position ?? 1,
      totalCars: this.racers.length,
      currentLapMs: p.currentLapMs,
      bestLapMs: p.bestLapMs,
      lastLapMs: p.lastLapMs,
      sector: p.sector,
      gapMs: 0,
      wrongWay: p.wrongWay,
      surface: p.surface.toUpperCase(),
      gForceLat: p.gForceLat,
      gForceLon: p.gForceLon,
      raceMode: this.raceMode,
      elimTimerSec: this.raceMode === 'elimination' ? Math.ceil(this.elimCountdownSec) : undefined,
      eliminated: r.eliminated,
      slipstream: p.draftFactor,
      fastestLapMs: fastest,
      pitCooldown: this.pitTimerSec,
      pingMs: this.gameMode === 'multiplayer' ? this.mp.pingMs : undefined,
      statusBanner: this.statusBannerTimer > 0 ? this.statusBanner : undefined,
    };
  }

  public updateAndRender(dt: number, elapsed: number, graphics: GraphicsSettings): void {
    if (!this.track) return;

    // 1. Dynamic Weather & Lightning
    this.weather.update(dt);
    if (this.weather.justStruckLightning) {
      this.audio.playThunder();
    }
    if (this.gameMode === 'multiplayer' && this.mp.isHost) {
      this.mp.sendWeatherSync(this.weather.state);
    }

    // 2. Five-light F1 Race Start Countdown
    if (!this.racingActive) {
      this.countdownTimer += dt;
      const stage = Math.min(5, Math.floor(this.countdownTimer / 0.85));
      if (stage > this.countdownStage && stage <= 5) {
        this.countdownStage = stage;
        this.track.setStartLights(stage, false);
        this.audio.playCountdownBeep(false);
        this.callbacks.onCountdown?.(5 - stage + 1, 'LIGHTS ON');
      }
      if (this.countdownTimer >= 5.1) {
        this.racingActive = true;
        this.track.setStartLights(5, true);
        this.audio.playCountdownBeep(true);
        this.callbacks.onCountdown?.(0, 'LIGHTS OUT!');
        for (const r of this.racers) r.phys.lapStartMs = 0;
      }
    } else {
      this.raceClockMs += dt * 1000;
      if (this.raceClockMs > 2800 && this.raceClockMs < 3200) {
        this.track.setStartLights(0, false);
      }
      if (this.statusBannerTimer > 0) this.statusBannerTimer = Math.max(0, this.statusBannerTimer - dt);
      if (this.pitTimerSec > 0) this.pitTimerSec = Math.max(0, this.pitTimerSec - dt);

      // Elimination Knockout Countdown!
      if (this.raceMode === 'elimination' && !this.finishReported) {
        const alive = this.racers.filter((r) => !r.eliminated);
        if (alive.length > 1) {
          this.elimCountdownSec -= dt;
          if (this.elimCountdownSec <= 0) {
            alive.sort((a, b) => (b.phys.lap + b.phys.s) - (a.phys.lap + a.phys.s));
            const victim = alive[alive.length - 1];
            victim.eliminated = true;
            victim.elimOrder = ++this.elimCounter;
            this.statusBanner = `ELIMINATED: ${victim.config.driverName}`;
            this.statusBannerTimer = 2.6;
            this.elimCountdownSec = 22;
            const remaining = this.racers.filter((r) => !r.eliminated);
            if (victim.kind === 'player1' || remaining.length <= 1) {
              if (remaining.length === 1) {
                remaining[0].phys.finished = true;
                remaining[0].phys.totalTimeMs = this.raceClockMs;
              }
              this.finishReported = true;
              this.callbacks.onFinish?.(this.getStandings());
            }
          }
        }
      }
    }

    // 3. Step Physics, AI, Remote Interpolation & Particles
    const allPhys = this.racers.filter((r) => !r.eliminated).map((r) => r.phys);
    let p1Input: CarInput = { throttle: 0, brake: 0, steer: 0, drsToggle: false, ersHold: false };
    let p2Input: CarInput = { throttle: 0, brake: 0, steer: 0, drsToggle: false, ersHold: false };

    this.computeSlipstream();

    for (const r of this.racers) {
      if (r.kind === 'remote') {
        if (r.targetRemote) {
          const tr = r.targetRemote;
          const ageSec = Math.min(0.14, (performance.now() - (r.lastRemoteAt ?? performance.now())) / 1000);
          const pred = new THREE.Vector3(
            tr.x + tr.vx * ageSec * 0.65,
            tr.y + tr.vy * ageSec * 0.35,
            tr.z + tr.vz * ageSec * 0.65
          );
          r.phys.pos.lerp(pred, Math.min(1, dt * 16));
          const dYaw = Math.atan2(Math.sin(tr.yaw - r.phys.yaw), Math.cos(tr.yaw - r.phys.yaw));
          r.phys.yaw += dYaw * Math.min(1, dt * 16);
          r.phys.pitch = tr.pitch;
          r.phys.roll = tr.roll;
          r.phys.steerAngle = tr.steer;
          r.phys.speedAbs = tr.speed;
          r.phys.wheelSpin -= (tr.speed / 0.36) * dt;
          r.phys.drsActive = tr.drs;
          r.phys.lap = tr.lap;
          r.phys.s = tr.s;
          r.phys.bestLapMs = tr.bestLapMs;
          r.phys.finished = tr.finished;
          r.eliminated = !!tr.eliminated;
          r.phys.totalTimeMs = tr.finishTimeMs;
          r.phys.sparking = tr.sparks;
        }
        r.car.root.position.copy(r.phys.pos);
        r.car.root.rotation.y = r.phys.yaw;
        r.car.updateVisuals({
          steer: r.phys.steerAngle,
          wheelSpin: r.phys.wheelSpin,
          pitch: r.phys.pitch,
          roll: r.phys.roll,
          heave: 0,
          brakeHeat: r.targetRemote?.braking ? 0.9 : 0.05,
          braking: !!r.targetRemote?.braking,
          drsOpen: r.phys.drsActive,
          rpmRatio: (r.targetRemote?.rpm ?? 7000) / 15000,
          rainMode: this.weather.state.rainIntensity > 0.15,
          elapsed,
        });
        continue;
      }

      let inp: CarInput;
      if (r.eliminated) {
        inp = { throttle: 0, brake: 0.9, steer: 0, drsToggle: false, ersHold: false };
      } else if (r.kind === 'player1') {
        inp = this.gameMode === 'splitscreen' ? this.readPlayer1SplitInput() : this.readPlayer1Input();
        if (this.pitTimerSec > 0) inp = { ...inp, throttle: Math.min(inp.throttle, 0.32) };
        p1Input = inp;
      } else if (r.kind === 'player2') {
        inp = this.readPlayer2Input();
        p2Input = inp;
      } else {
        inp = computeAIInput(r.phys, this.track, this.weather.state, r.aiSkill, r.aiLane, allPhys, this.aiAggression);
      }

      const isHuman = r.kind === 'player1' || r.kind === 'player2';
      stepCarPhysics(
        r.phys,
        r.config,
        inp,
        this.track,
        this.weather.state,
        dt,
        this.raceClockMs,
        this.totalLaps,
        this.racingActive,
        r.kind === 'player1' && (this.manualGears || graphics.manualGears),
        isHuman ? (graphics.steeringSensitivity ?? 1.0) : 1.0,
        isHuman ? (graphics.steeringResponse ?? 1.0) : 1.0
      );

      if (r.kind === 'player1' && r.phys.justShifted) {
        this.audio.playShiftPop();
        const back = new THREE.Vector3(Math.sin(r.phys.yaw), 0.1, Math.cos(r.phys.yaw));
        const ex = r.phys.pos.clone().addScaledVector(back, 2.2);
        ex.y += 0.4;
        if (graphics.particles) this.particles.emitBackfire(ex, back);
      }

      // Keep car strictly grounded on interpolated asphalt before aligning orientation
      if (this.track) {
        const ti = this.track.queryClosest(r.phys.pos.x, r.phys.pos.z, r.phys.trackIdx, r.phys.pos.y);
        if (r.phys.pos.y < ti.height + 0.025) r.phys.pos.y = ti.height + 0.025;
        r.phys.trackNormal.copy(ti.sample.normal);
      }
      r.car.root.position.copy(r.phys.pos);
      const up = r.phys.trackNormal.clone().normalize();
      const fwd = new THREE.Vector3(-Math.sin(r.phys.yaw), 0, -Math.cos(r.phys.yaw));
      const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
      const alignedFwd = new THREE.Vector3().crossVectors(up, right).normalize();
      const basis = new THREE.Matrix4().makeBasis(right, up, alignedFwd.clone().negate());
      r.car.root.quaternion.setFromRotationMatrix(basis);
      r.car.updateVisuals({
        steer: r.phys.steerAngle,
        wheelSpin: r.phys.wheelSpin,
        pitch: r.phys.pitch,
        roll: r.phys.roll,
        heave: r.phys.heave,
        brakeHeat: r.phys.brakeHeat,
        braking: inp.brake > 0.15,
        drsOpen: r.phys.drsActive,
        rpmRatio: r.phys.rpm / r.phys.maxRpm,
        rainMode: this.weather.state.rainIntensity > 0.15 || this.weather.state.floodlights > 0.35,
        elapsed,
        rainIntensity: this.weather.state.rainIntensity,
        wetness: this.weather.state.wetness,
        speed: r.phys.speedAbs,
      });

      // Emit rich particles (sparks, tire smoke, gravel dust, wet rooster-tail spray)
      if (graphics.particles) {
        const back = new THREE.Vector3(Math.sin(r.phys.yaw), 0, Math.cos(r.phys.yaw));
        if (r.phys.sparking) {
          const spPos = r.phys.pos.clone().addScaledVector(back, 0.9);
          this.particles.emitSparks(spPos, r.phys.vel, r.kind === 'player1' ? 5 : 2);
        }
        if ((r.phys.lockingUp || r.phys.slipTotal > 0.72) && r.phys.speedAbs > 18) {
          const smPos = r.phys.pos.clone().addScaledVector(back, 1.3);
          this.particles.emitSmoke(smPos, r.phys.slipTotal);
        }
        if (r.phys.onGravel) {
          this.particles.emitGravel(r.phys.pos, r.phys.vel);
        }
        if (this.weather.state.wetness > 0.18 && r.phys.speedAbs > 20) {
          const spPos = r.phys.pos.clone().addScaledVector(back, 2.0);
          this.particles.emitSpray(spPos, r.phys.vel, this.weather.state.wetness);
        }
      }

      if (r.kind === 'player1' && this.gameMode === 'multiplayer') {
        this.mp.sendCarState({
          id: this.mp.myId,
          x: r.phys.pos.x,
          y: r.phys.pos.y,
          z: r.phys.pos.z,
          yaw: r.phys.yaw,
          pitch: r.phys.pitch,
          roll: r.phys.roll,
          vx: r.phys.vel.x,
          vy: r.phys.vel.y,
          vz: r.phys.vel.z,
          steer: r.phys.steerAngle,
          speed: r.phys.speedAbs,
          rpm: r.phys.rpm,
          gear: r.phys.gear,
          braking: inp.brake > 0.15,
          drs: r.phys.drsActive,
          lap: r.phys.lap,
          s: r.phys.s,
          finished: r.phys.finished,
          eliminated: r.eliminated,
          finishTimeMs: r.phys.totalTimeMs,
          bestLapMs: r.phys.bestLapMs,
          sparks: r.phys.sparking,
          t: Date.now(),
        });
      }
    }

    this.handleCollisions();
    this.screenShake = Math.max(0, this.screenShake - dt * 1.4);

    // 4. Update HDRI Sky, Soft Shadow Frustum, Fog, SSS, Floodlights & Volumetric Cones
    const p1 = this.racers[0];
    this.sky.update(this.weather.state, elapsed, this.scene, this.camera.position);
    (this.scene.fog as THREE.FogExp2).color.copy(this.sky.fogColor);
    (this.scene.fog as THREE.FogExp2).density = this.weather.state.fogDensity;

    const elev = this.weather.state.sunElevation;
    const dayFactor = THREE.MathUtils.smoothstep(elev, -0.14, 0.28);
    this.sunLight.castShadow = graphics.shadows;
    this.sunLight.color.copy(this.sky.sunColor);
    this.sunLight.intensity = (0.35 + dayFactor * 2.8) * (1 - this.weather.state.rainIntensity * 0.42) + this.weather.state.lightningFlash * 3.8;
    // Snap shadow target tightly around player car for ultra-crisp soft shadows
    this.sunLight.target.position.copy(p1.phys.pos);
    this.sunLight.position.copy(p1.phys.pos).addScaledVector(this.sky.sunDirection, 95);
    this.sunLight.target.updateMatrixWorld();

    this.hemiLight.color.copy(this.sky.skyColor);
    this.hemiLight.groundColor.copy(this.sky.groundColor);
    this.hemiLight.intensity = 0.42 + dayFactor * 0.58 + this.weather.state.floodlights * 0.42;

    // Position soft car-hero fill just behind and above the player car (never washes out the track or blooms!)
    const p1Back = new THREE.Vector3(Math.sin(p1.phys.yaw), 0, Math.cos(p1.phys.yaw));
    this.carHeroLight.position.copy(p1.phys.pos).addScaledVector(p1Back, 3.8).add(new THREE.Vector3(0, 2.45, 0));
    this.carHeroLight.intensity = 8 + (1 - dayFactor) * 10 + this.weather.state.rainIntensity * 4;

    // 5. Render Primary View (+ optional Split-Screen P2 View!)
    const w = this.renderer.domElement.clientWidth || window.innerWidth;
    const h = this.renderer.domElement.clientHeight || window.innerHeight;
    const p2 = this.racers.find((r) => r.kind === 'player2');

    // Update audio from Player 1
    this.audio.update(
      p1.phys.rpm,
      p1.phys.maxRpm,
      p1Input.throttle,
      p1.phys.speedAbs * 3.6,
      p1.phys.slipTotal,
      this.weather.state.rainIntensity,
      p1.phys.ersDeploying
    );

    const speedNorm = clamp((p1.phys.speedAbs - 22) / 72, 0, 1);

    if (this.gameMode === 'splitscreen' && p2) {
      this.updateCamera(this.camera, p1, this.camPosSmooth, this.camLookSmooth, dt, elapsed, w / (h * 0.5));
      this.particles.update(dt, graphics.particles, this.camera.position, this.weather.state.rainIntensity, this.weather.state.windSpeed, this.weather.state.windAngle);
      this.track.updateVisuals(this.weather.state, this.sky.sunDirection, this.sky.sunColor, this.sky.skyColor, this.sky.groundColor, this.sky.fogColor, elapsed, {
        planarRefl: graphics.planarReflection && this.weather.state.wetness > 0.08,
        ao: graphics.ssao,
        sss: graphics.sss,
        volumetric: graphics.volumetricLight,
        reflMap: this.planar.texture,
        reflMatrix: this.planar.textureMatrix,
      });
      if (graphics.planarReflection && this.weather.state.wetness > 0.08) {
        this.planar.render(this.renderer, this.scene, this.camera, p1.phys.pos.y, [this.track.trackMesh, this.particles.group]);
      }
      this.postfx.render(this.scene, this.camera, graphics, this.sky.sunDirection, this.sky.sunColor, this.weather.state, speedNorm, p1.phys.yawRate, elapsed, { x: 0, y: Math.floor(h / 2), w, h: Math.floor(h / 2) });

      this.updateCamera(this.camera2, p2, this.camPosSmooth2, this.camLookSmooth2, dt, elapsed, w / (h * 0.5));
      const speedNorm2 = clamp((p2.phys.speedAbs - 22) / 72, 0, 1);
      this.postfx.render(this.scene, this.camera2, graphics, this.sky.sunDirection, this.sky.sunColor, this.weather.state, speedNorm2, p2.phys.yawRate, elapsed, { x: 0, y: 0, w, h: Math.floor(h / 2) });
    } else {
      this.updateCamera(this.camera, p1, this.camPosSmooth, this.camLookSmooth, dt, elapsed, w / Math.max(1, h));
      this.particles.update(dt, graphics.particles, this.camera.position, this.weather.state.rainIntensity, this.weather.state.windSpeed, this.weather.state.windAngle);

      const useWetRefl = graphics.planarReflection && this.weather.state.wetness > 0.08;
      if (useWetRefl) {
        this.planar.render(this.renderer, this.scene, this.camera, p1.phys.pos.y, [this.track.trackMesh, this.particles.group]);
      }
      this.track.updateVisuals(this.weather.state, this.sky.sunDirection, this.sky.sunColor, this.sky.skyColor, this.sky.groundColor, this.sky.fogColor, elapsed, {
        planarRefl: useWetRefl,
        ao: graphics.ssao,
        sss: graphics.sss,
        volumetric: graphics.volumetricLight,
        reflMap: this.planar.texture,
        reflMatrix: this.planar.textureMatrix,
      });

      this.postfx.render(this.scene, this.camera, graphics, this.sky.sunDirection, this.sky.sunColor, this.weather.state, speedNorm, p1.phys.yawRate, elapsed);
    }

    // 6. Throttled HUD broadcast (~20 Hz keeps DOM butter smooth!)
    this.hudAccum += dt;
    if (this.hudAccum >= 0.05) {
      this.hudAccum = 0;
      const standings = this.getStandings();
      const t1 = this.makeTelemetry(p1, p1Input, standings);
      const t2 = p2 ? this.makeTelemetry(p2, p2Input, standings) : null;
      this.callbacks.onHUD?.(t1, t2, standings, this.weather.state, {
        points: this.track.minimapPoints,
        cars: this.racers.map((r) => ({
          x: r.phys.pos.x,
          z: r.phys.pos.z,
          color: r.kind === 'player1' ? '#ffffff' : r.config.primaryColor,
          isPlayer: r.kind === 'player1',
        })),
      });

      if (p1.phys.finished && !this.finishReported) {
        this.finishReported = true;
        this.callbacks.onFinish?.(standings);
      }
    }
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    this.clearRacers();
    this.track?.dispose();
    this.sky.dispose();
    this.planar.dispose();
    this.particles.dispose();
  }
}
