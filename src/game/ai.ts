import type { WeatherState } from '../types';
import type { BuiltTrack } from './tracks';
import type { CarInput, PhysicsState } from './physics';
import { clamp } from '../engine/noise';

export function computeAIInput(
  st: PhysicsState,
  track: BuiltTrack,
  weather: WeatherState,
  skill: number, // 0.82 .. 1.04
  laneOffsetBias: number,
  allCars: PhysicsState[]
): CarInput {
  const segCount = track.samples.length;
  const lookAheadIdx = (st.trackIdx + Math.max(8, Math.floor(st.speedAbs * 0.28))) % segCount;
  const targetSample = track.samples[lookAheadIdx];
  const nearAheadIdx = (st.trackIdx + 16) % segCount;
  const farAheadIdx = (st.trackIdx + 28) % segCount;

  // Dynamic lane avoidance if another car is close ahead
  let avoidOffset = 0;
  for (const other of allCars) {
    if (other === st) continue;
    const dx = other.pos.x - st.pos.x;
    const dz = other.pos.z - st.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 2 && dist < 24) {
      const fwdX = -Math.sin(st.yaw);
      const fwdZ = -Math.cos(st.yaw);
      const ahead = dx * fwdX + dz * fwdZ;
      if (ahead > 2) {
        const rightX = Math.cos(st.yaw);
        const rightZ = -Math.sin(st.yaw);
        const lat = dx * rightX + dz * rightZ;
        if (Math.abs(lat) < 3.6) {
          avoidOffset = lat >= 0 ? -4.2 : 4.2;
        }
      }
    }
  }

  const desiredLat = clamp(
    targetSample.racingLineOffset + laneOffsetBias + avoidOffset,
    -targetSample.halfWidth * 0.72,
    targetSample.halfWidth * 0.72
  );
  const tx = targetSample.pos.x + targetSample.right.x * desiredLat;
  const tz = targetSample.pos.z + targetSample.right.z * desiredLat;

  const toX = tx - st.pos.x;
  const toZ = tz - st.pos.z;
  const desiredYaw = Math.atan2(-toX, -toZ);
  let yawErr = desiredYaw - st.yaw;
  while (yawErr > Math.PI) yawErr -= Math.PI * 2;
  while (yawErr < -Math.PI) yawErr += Math.PI * 2;

  const steer = clamp(yawErr * 2.15, -1, 1);

  // Curvature-based braking speed target
  const maxCurv = Math.max(
    Math.abs(targetSample.curvature),
    Math.abs(track.samples[nearAheadIdx].curvature),
    Math.abs(track.samples[farAheadIdx].curvature) * 0.8
  );
  const wetFactor = 1.0 - weather.wetness * 0.24;
  const cornerSpeed = clamp((98 - maxCurv * 6.8) * skill * wetFactor, 26, 98 * skill * wetFactor);

  let throttle = 0;
  let brake = 0;
  if (st.speedAbs > cornerSpeed + 4) {
    brake = clamp((st.speedAbs - cornerSpeed) / 14, 0.15, 0.95);
    throttle = 0;
  } else if (st.speedAbs > cornerSpeed) {
    throttle = 0.25;
  } else {
    throttle = clamp(0.65 + (cornerSpeed - st.speedAbs) / 18, 0.5, 1.0);
  }

  return {
    throttle,
    brake,
    steer,
    drsToggle: st.drsAvailable && Math.abs(steer) < 0.15 && throttle > 0.8,
    ersHold: st.drsAvailable && st.ersCharge > 0.55 && throttle > 0.9,
  };
}
