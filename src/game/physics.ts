import * as THREE from 'three';
import { CAR_MODELS, type CarConfig, type TireCompound, type WeatherState } from '../types';
import type { BuiltTrack, ClosestTrackInfo } from './tracks';
import { clamp, lerp } from '../engine/noise';

export interface CarInput {
  throttle: number;    // 0..1
  brake: number;       // 0..1
  steer: number;       // -1 (left) .. 1 (right)
  drsToggle: boolean;
  ersHold: boolean;
  shiftUp?: boolean;
  shiftDown?: boolean;
}

export interface PhysicsState {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  yaw: number;          // radians, 0 faces -Z
  yawRate: number;
  pitch: number;
  roll: number;
  heave: number;
  trackNormal: THREE.Vector3;
  steerAngle: number;
  wheelSpin: number;
  speed: number;        // m/s signed forward
  speedAbs: number;     // m/s
  rpm: number;
  maxRpm: number;
  gear: number;         // -1..8
  shiftTimer: number;
  justShifted: boolean;
  drsActive: boolean;
  drsAvailable: boolean;
  ersCharge: number;    // 0..1
  ersDeploying: boolean;
  brakeHeat: number;    // 0..1.2
  tireTemp: [number, number, number, number];
  tireWear: [number, number, number, number];
  slipTotal: number;
  lockingUp: boolean;
  sparking: boolean;
  onGravel: boolean;
  gForceLat: number;
  gForceLon: number;
  trackIdx: number;
  s: number;
  lastS: number;
  lap: number;
  sector: number;
  lapStartMs: number;
  currentLapMs: number;
  bestLapMs: number;
  lastLapMs: number;
  totalTimeMs: number;
  finished: boolean;
  wrongWay: boolean;
  surface: ClosestTrackInfo['surface'];
  draftFactor: number;
}

const COMPOUND_STATS: Record<TireCompound, { grip: number; wearRate: number; wetGrip: number; optTemp: number }> = {
  soft:   { grip: 1.24, wearRate: 0.0046, wetGrip: 0.56, optTemp: 96 },
  medium: { grip: 1.16, wearRate: 0.0028, wetGrip: 0.58, optTemp: 92 },
  hard:   { grip: 1.09, wearRate: 0.0017, wetGrip: 0.54, optTemp: 98 },
  inter:  { grip: 0.96, wearRate: 0.0032, wetGrip: 0.98, optTemp: 76 },
  wet:    { grip: 0.88, wearRate: 0.0038, wetGrip: 1.12, optTemp: 62 },
};

// Realistic 8-speed F1 gear ratios (final drive baked in)
const GEAR_SPEEDS = [0, 34, 48, 60, 72, 83, 92, 99, 108]; // max m/s approx (388 km/h ceiling with DRS)

export function createPhysicsState(startPos: THREE.Vector3, startYaw: number, trackIdx: number, s: number): PhysicsState {
  return {
    pos: startPos.clone(),
    vel: new THREE.Vector3(),
    yaw: startYaw,
    yawRate: 0,
    pitch: 0,
    roll: 0,
    heave: 0,
    trackNormal: new THREE.Vector3(0, 1, 0),
    steerAngle: 0,
    wheelSpin: 0,
    speed: 0,
    speedAbs: 0,
    rpm: 4800,
    maxRpm: 15000,
    gear: 1,
    shiftTimer: 0,
    justShifted: false,
    drsActive: false,
    drsAvailable: false,
    ersCharge: 1.0,
    ersDeploying: false,
    brakeHeat: 0,
    tireTemp: [84, 84, 86, 86],
    tireWear: [1, 1, 1, 1],
    slipTotal: 0,
    lockingUp: false,
    sparking: false,
    onGravel: false,
    gForceLat: 0,
    gForceLon: 0,
    trackIdx,
    s,
    lastS: s,
    lap: s > 0.5 ? 0 : 1,
    sector: 0,
    lapStartMs: 0,
    currentLapMs: 0,
    bestLapMs: 0,
    lastLapMs: 0,
    totalTimeMs: 0,
    finished: false,
    wrongWay: false,
    surface: 'asphalt',
    draftFactor: 0,
  };
}

// Pacejka-inspired Magic Formula curve returning normalized grip [0..1.05]
function pacejka(slip: number, stiffness = 9.0, shape = 1.45): number {
  const B = stiffness;
  const C = shape;
  const D = 1.0;
  const E = -0.35;
  const bx = B * slip;
  return D * Math.sin(C * Math.atan(bx - E * (bx - Math.atan(bx))));
}

export function stepCarPhysics(
  st: PhysicsState,
  cfg: CarConfig,
  input: CarInput,
  track: BuiltTrack,
  weather: WeatherState,
  dt: number,
  raceClockMs: number,
  totalLaps: number,
  canMove: boolean,
  manualGears = false,
  steeringSensitivity = 1.0,
  steeringResponse = 1.0
): void {
  const SUBSTEPS = 4;
  const h = Math.min(0.05, dt) / SUBSTEPS;
  st.justShifted = false;
  st.sparking = false;
  st.lockingUp = false;
  st.onGravel = false;

  const comp = COMPOUND_STATS[cfg.tireCompound];
  const modelMeta = CAR_MODELS.find((m) => m.id === (cfg.carModel || 'formula_gp')) || CAR_MODELS[0];
  const mass = modelMeta.massKg;
  const g = 9.81;

  // Player aerodynamic & chassis setup scaling + car archetype performance profile
  const fw = cfg.setup.frontWing / 11; // 0..1
  const rw = cfg.setup.rearWing / 11;
  const rideLow = (11 - cfg.setup.rideHeight) / 10; // 1 = slammed low
  const aeroDownforceCoeff = (1.65 + (fw * 0.9 + rw * 1.1) + rideLow * 0.45) * 0.85 * modelMeta.downforceMult;
  const baseDragCoeff = (0.72 + (fw * 0.14 + rw * 0.24)) * modelMeta.dragMult;

  const info = track.queryClosest(st.pos.x, st.pos.z, st.trackIdx, st.pos.y);
  st.trackIdx = info.index;
  st.surface = info.surface;
  st.drsAvailable = info.sample.drsZone && weather.rainIntensity < 0.35 && canMove;
  if (!st.drsAvailable) st.drsActive = false;
  else if (input.drsToggle) st.drsActive = true;
  if (input.brake > 0.22) st.drsActive = false;

  // Forward & Right vectors in XZ plane (0 yaw faces -Z)
  for (let step = 0; step < SUBSTEPS; step++) {
    const fwdX = -Math.sin(st.yaw);
    const fwdZ = -Math.cos(st.yaw);
    const rightX = Math.cos(st.yaw);
    const rightZ = -Math.sin(st.yaw);

    const vFwd = st.vel.x * fwdX + st.vel.z * fwdZ;
    const vLat = st.vel.x * rightX + st.vel.z * rightZ;
    st.speed = vFwd;
    st.speedAbs = Math.hypot(st.vel.x, st.vel.z);

    // Steering angle speed-sensitive response (authentic F1 high-speed stability + user sensitivity)
    const speedSteerScale = clamp(1.0 - (st.speedAbs / 105) * 0.62, 0.36, 1.0);
    const targetSteer = clamp(input.steer * 0.52 * speedSteerScale * steeringSensitivity, -0.78, 0.78);
    st.steerAngle = lerp(st.steerAngle, targetSteer, Math.min(1, h * 15 * steeringResponse));

    if (!canMove) {
      st.vel.multiplyScalar(0.88);
      st.rpm = lerp(st.rpm, 4800 + input.throttle * 7800, Math.min(1, h * 10));
      continue;
    }

    // Track surface grip & dynamic wet/drying-line model
    const dLine = Math.abs(info.lateral - info.sample.racingLineOffset) / (info.sample.halfWidth * 0.48);
    const onRubberLine = Math.exp(-dLine * dLine * 1.3);
    const localWet = clamp(weather.wetness * (1.0 - onRubberLine * 0.32 * (1 - weather.rainIntensity * 0.6)), 0, 1);

    let surfGrip = lerp(comp.grip, comp.wetGrip, localWet * 0.92) * modelMeta.gripMult;
    let rollingDrag = 0.015;
    if (info.surface === 'kerb') {
      surfGrip *= 0.9;
      rollingDrag = 0.025;
    } else if (info.surface === 'gravel') {
      surfGrip *= 0.54;
      rollingDrag = 0.24;
      st.onGravel = st.speedAbs > 8;
    } else if (info.surface === 'grass') {
      surfGrip *= 0.6;
      rollingDrag = 0.14;
    }

    // Tire wear & temperature grip curve
    const avgWear = (st.tireWear[0] + st.tireWear[1] + st.tireWear[2] + st.tireWear[3]) * 0.25;
    const avgTemp = (st.tireTemp[0] + st.tireTemp[1] + st.tireTemp[2] + st.tireTemp[3]) * 0.25;
    const tempWindow = 1 - clamp(Math.abs(avgTemp - comp.optTemp) / 75, 0, 0.22);
    surfGrip *= (0.74 + 0.26 * avgWear) * tempWindow;

    // Speed-squared aerodynamic downforce & drag (+ DRS + slipstream tow!)
    const dynPressure = 0.5 * 1.225 * st.speedAbs * st.speedAbs;
    const downforce = dynPressure * aeroDownforceCoeff * (st.drsActive ? 0.78 : 1.0);
    const effDrag = baseDragCoeff * (st.drsActive ? 0.74 : 1.0) * (1 - st.draftFactor * 0.18);
    const aeroDrag = dynPressure * effDrag;

    // Total vertical load (mass + aero downforce)
    const normalLoad = mass * g + downforce;
    const maxTireForce = normalLoad * surfGrip * 1.48;

    // ERS Deploy & Harvest
    st.ersDeploying = input.ersHold && st.ersCharge > 0.02 && input.throttle > 0.2;
    if (st.ersDeploying) st.ersCharge = Math.max(0, st.ersCharge - h * 0.16);
    if (input.brake > 0.15 && st.speedAbs > 10) {
      st.ersCharge = Math.min(1, st.ersCharge + h * 0.085 * input.brake);
    }

    // Sequential 8-speed gearbox + shift logic
    st.shiftTimer = Math.max(0, st.shiftTimer - h);
    const gearMax = GEAR_SPEEDS[Math.max(1, st.gear)] || 34;
    if (!manualGears) {
      if (st.speed >= -2 && st.gear < 8 && vFwd > gearMax * 0.91 && st.shiftTimer <= 0) {
        st.gear++;
        st.shiftTimer = 0.055;
        st.justShifted = true;
      } else if (st.gear > 1 && vFwd < (GEAR_SPEEDS[st.gear - 1] || 30) * 0.74 && st.shiftTimer <= 0) {
        st.gear--;
        st.shiftTimer = 0.045;
        st.justShifted = true;
      }
      if (input.brake > 0.2 && vFwd < 1.5 && input.throttle < 0.05) {
        st.gear = -1;
      } else if (input.throttle > 0.1 && st.gear <= 0 && vFwd > -2) {
        st.gear = 1;
      }
    } else {
      if (input.shiftUp && st.gear < 8) { st.gear++; st.justShifted = true; st.shiftTimer = 0.055; }
      if (input.shiftDown && st.gear > -1) { st.gear--; st.justShifted = true; st.shiftTimer = 0.05; }
    }

    const gearRatioSpan = Math.max(10, GEAR_SPEEDS[Math.max(1, st.gear)] - (st.gear > 1 ? GEAR_SPEEDS[st.gear - 1] * 0.55 : 0));
    const rpmFrac = st.gear > 0 ? clamp((Math.max(0, vFwd) - (st.gear > 1 ? GEAR_SPEEDS[st.gear - 1] * 0.45 : 0)) / gearRatioSpan, 0.24, 1.02) : 0.45;
    st.rpm = lerp(st.rpm, 4200 + rpmFrac * 10600, Math.min(1, h * 18));

    // Powertrain drive force (1000 hp ICE + MGU-K hybrid burst + car model power multiplier!)
    const powerW = (760000 * modelMeta.powerMult + (st.ersDeploying ? 165000 : 0) + (st.drsActive ? 15000 : 0)) * (st.shiftTimer > 0 ? 0.2 : 1.0);
    let fLon = 0;
    if (st.gear === -1) {
      fLon = -input.brake * 12000;
      if (vFwd < -18) fLon = 0;
    } else {
      const wheelTorqueForce = Math.min(18500, powerW / Math.max(11, Math.abs(vFwd) + 5));
      fLon += input.throttle * wheelTorqueForce;
      // High-performance carbon-ceramic brakes (stronger at speed with aero downforce!)
      const brakeForce = input.brake * Math.min(normalLoad * 1.42, 42000);
      if (vFwd > 0.2) fLon -= brakeForce;
      else if (vFwd < -0.2) fLon += brakeForce;
      if (input.brake > 0.85 && localWet > 0.4 && vFwd > 25) {
        st.lockingUp = true;
      }
      if (input.brake > 0.78 && st.speedAbs > 32 && downforce < 4500) {
        st.lockingUp = true;
      }
    }

    // Slope gravity along track elevation!
    const slopeSin = info.sample.tangent.y;
    const slopeForce = -mass * g * slopeSin * 0.75;
    fLon += slopeForce;

    // Aero drag & rolling resistance
    const signV = Math.sign(vFwd);
    fLon -= signV * (aeroDrag + mass * g * rollingDrag);

    // Clamp longitudinal force to tire grip circle
    fLon = clamp(fLon, -maxTireForce * 0.96, maxTireForce * 0.92);

    // Lateral cornering force (Pacejka slip-angle + setup aero balance)
    const slipAngle = Math.atan2(vLat, Math.abs(vFwd) + 2.8);
    const latBase = -pacejka(slipAngle, 8.8 + (fw - rw) * 1.4, 1.45) * maxTireForce * (0.94 + (cfg.setup.diffLock / 100) * 0.08);

    // Ackermann + downforce-enhanced yaw authority
    const turnRateFactor = st.speedAbs > 1.5 ? clamp(vFwd / 12, -1, 1) * (1.0 + Math.min(0.65, downforce / 16000)) : 0;
    const desiredYawRate = st.steerAngle * 4.15 * turnRateFactor * (0.85 + fw * 0.26);
    st.yawRate = lerp(st.yawRate, desiredYawRate, Math.min(1, h * (11 + (cfg.setup.suspension * 0.6))));

    // Apply lateral damping so cars grip tightly without ice-skating
    const fLat = clamp(latBase - vLat * mass * 2.2, -maxTireForce * 1.15, maxTireForce * 1.15);

    const aLon = fLon / mass;
    const aLat = fLat / mass;
    st.gForceLon = lerp(st.gForceLon, aLon / g, Math.min(1, h * 12));
    st.gForceLat = lerp(st.gForceLat, (aLat + st.yawRate * vFwd) / g, Math.min(1, h * 12));

    // Integrate velocity & heading in world space
    const newVFwd = vFwd + aLon * h;
    const newVLat = (vLat + aLat * h) * Math.pow(0.92, h * 60);
    st.vel.x = newVFwd * fwdX + newVLat * rightX;
    st.vel.z = newVFwd * fwdZ + newVLat * rightZ;

    st.yaw += st.yawRate * h;
    st.pos.x += st.vel.x * h;
    st.pos.z += st.vel.z * h;

    // Re-query continuous interpolated track surface INSIDE substep so car NEVER lags or dives beneath steep hills/banks!
    const stepInfo = step === 0 ? info : track.queryClosest(st.pos.x, st.pos.z, st.trackIdx, st.pos.y);
    st.trackIdx = stepInfo.index;
    const kerbBump = stepInfo.surface === 'kerb' ? Math.sin(st.pos.x * 3.1 + st.pos.z * 3.1) * 0.025 : 0;
    const targetY = stepInfo.height + 0.025 + Math.max(0, kerbBump);
    // Snap upward immediately if ever below asphalt; smooth lightly downward for realistic suspension feel
    if (st.pos.y < targetY) st.pos.y = targetY;
    else st.pos.y = lerp(st.pos.y, targetY, Math.min(1, h * 36));
    st.trackNormal.lerp(stepInfo.sample.normal, Math.min(1, h * 18)).normalize();

    // Track safety barrier collision with restitution & spark burst!
    const barrierDist = stepInfo.sample.halfWidth + 4.9;
    if (Math.abs(stepInfo.lateral) > barrierDist) {
      const side = Math.sign(stepInfo.lateral);
      const excess = Math.abs(stepInfo.lateral) - barrierDist;
      st.pos.x -= stepInfo.sample.right.x * side * excess;
      st.pos.z -= stepInfo.sample.right.z * side * excess;
      const vn = st.vel.x * stepInfo.sample.right.x + st.vel.z * stepInfo.sample.right.z;
      if (vn * side > 0) {
        st.vel.x -= stepInfo.sample.right.x * vn * 1.32;
        st.vel.z -= stepInfo.sample.right.z * vn * 1.32;
        st.vel.multiplyScalar(0.84);
        st.sparking = true;
      }
    }

    // Visual chassis weight transfer (pitch under braking/accel, roll in corners, aero squat)
    const stiff = 0.65 + (cfg.setup.suspension / 10) * 0.65;
    const targetPitch = clamp(-st.gForceLon * 0.016 / stiff, -0.045, 0.045);
    const targetRoll = clamp(st.gForceLat * 0.018 / stiff, -0.055, 0.055);
    const aeroSquat = -clamp(downforce / 24000, 0, 0.024) * (0.45 + rideLow * 0.55);
    st.pitch = lerp(st.pitch, targetPitch, Math.min(1, h * 11));
    st.roll = lerp(st.roll, targetRoll, Math.min(1, h * 11));
    st.heave = lerp(st.heave, aeroSquat + (info.surface === 'kerb' ? kerbBump * 0.9 : 0), Math.min(1, h * 16));
    st.wheelSpin -= (vFwd / 0.36) * h;

    // Titanium plank sparks on low ride height + high speed or compression
    if (st.speedAbs > 58 && (rideLow > 0.45 || info.surface === 'kerb')) {
      if (Math.random() < (rideLow * 0.32 + (info.surface === 'kerb' ? 0.25 : 0))) {
        st.sparking = true;
      }
    }

    // Tire wear, temperature & brake glow heating
    st.slipTotal = clamp(Math.abs(slipAngle) * 2.2 + (st.lockingUp ? 0.7 : 0), 0, 1.5);
    const energy = st.slipTotal * st.speedAbs * 0.012;
    for (let wi = 0; wi < 4; wi++) {
      st.tireWear[wi] = Math.max(0.18, st.tireWear[wi] - comp.wearRate * (0.45 + energy) * h);
      const targetT = clamp(42 + weather.trackTemp * 0.55 + energy * 45 + (input.brake * 28), 32, 138);
      st.tireTemp[wi] = lerp(st.tireTemp[wi], targetT, h * 0.22);
    }
    st.brakeHeat = clamp(st.brakeHeat + (input.brake * (st.speedAbs / 55) * 2.6 - 0.55) * h, 0, 1.2);
  }

  // Wrong-way detection
  const headingDot =
    -Math.sin(st.yaw) * info.sample.tangent.x + -Math.cos(st.yaw) * info.sample.tangent.z;
  st.wrongWay = st.speedAbs > 6 && headingDot < -0.35;

  // Lap & Sector progression tracking (monotonic grid lap=0 -> lap=1 across start line)
  st.lastS = st.s;
  st.s = info.sample.s;
  st.sector = st.s < 0.333 ? 0 : st.s < 0.666 ? 1 : 2;
  if (canMove && !st.finished) {
    st.currentLapMs = st.lap === 0 ? Math.max(0, raceClockMs) : Math.max(0, raceClockMs - st.lapStartMs);
    if (st.lastS > 0.85 && st.s < 0.15) {
      if (st.lap === 0) {
        st.lap = 1;
        st.lapStartMs = raceClockMs;
      } else if (st.currentLapMs > 15000) {
        st.lastLapMs = st.currentLapMs;
        if (st.bestLapMs === 0 || st.lastLapMs < st.bestLapMs) {
          st.bestLapMs = st.lastLapMs;
        }
        st.lapStartMs = raceClockMs;
        if (st.lap >= totalLaps) {
          st.finished = true;
          st.totalTimeMs = raceClockMs;
        } else {
          st.lap++;
        }
      }
    }
  }
}
