import type { WeatherState } from '../types';
import type { BuiltTrack } from './tracks';
import type { CarInput, PhysicsState } from './physics';
import { clamp } from '../engine/noise';

export function computeAIInput(
  st: PhysicsState,
  track: BuiltTrack,
  weather: WeatherState,
  skill: number, // 0.78 .. 1.09
  laneOffsetBias: number,
  allCars: PhysicsState[],
  aggression = 0.7
): CarInput {
  const segCount = track.samples.length;
  const segLen = track.totalLength / segCount;
  const lookAheadSegs = Math.max(8, Math.floor(st.speedAbs * 0.26));
  const lookAheadIdx = (st.trackIdx + lookAheadSegs) % segCount;
  const targetSample = track.samples[lookAheadIdx];

  // 1. Competitive Wheel-to-Wheel Awareness: Slipstream Overtaking, Side-by-Side Room & Defensive Inside Line
  let avoidOffset = 0;
  let slipstreamAhead = false;
  let sideBySideBlock = false;
  const fwdX = -Math.sin(st.yaw);
  const fwdZ = -Math.cos(st.yaw);
  const rightX = Math.cos(st.yaw);
  const rightZ = -Math.sin(st.yaw);

  let closestAheadDist = 999;
  for (const other of allCars) {
    if (other === st) continue;
    const dx = other.pos.x - st.pos.x;
    const dz = other.pos.z - st.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 48) continue;

    const ahead = dx * fwdX + dz * fwdZ;
    const lat = dx * rightX + dz * rightZ;

    // Leave wheel-to-wheel room when alongside another driver
    if (Math.abs(ahead) < 5.2 && Math.abs(lat) < 3.4) {
      sideBySideBlock = true;
      avoidOffset += (lat >= 0 ? -2.9 : 2.9);
    }

    // Check overtaking corridor ahead
    if (ahead > 2.2 && ahead < closestAheadDist && Math.abs(lat) < 3.8) {
      closestAheadDist = ahead;
      if (ahead < 34) slipstreamAhead = true;
      if (ahead < 26 && (st.speedAbs >= other.speedAbs - 4 || aggression > 0.55)) {
        // Pick the side with more asphalt room toward the inside/open track
        const curSample = track.samples[st.trackIdx];
        const curRelX = st.pos.x - curSample.pos.x;
        const curRelZ = st.pos.z - curSample.pos.z;
        const myLat = curRelX * curSample.right.x + curRelZ * curSample.right.z;
        const openLeft = myLat + curSample.halfWidth;
        const openRight = curSample.halfWidth - myLat;
        const passDir = openRight > openLeft ? 1 : -1;
        avoidOffset = passDir * clamp(3.6 + aggression * 1.4, 3.4, 5.2);
      }
    }

    // Subtle defensive inside cover when a rival is lunging close behind on a straight
    if (ahead < -2.5 && ahead > -16 && Math.abs(lat) < 4.5 && aggression > 0.65 && Math.abs(targetSample.curvature) < 2.0) {
      avoidOffset += Math.sign(targetSample.curvature || 1) * 1.1;
    }
  }

  const desiredLat = clamp(
    targetSample.racingLineOffset + laneOffsetBias * (sideBySideBlock ? 0.25 : 0.75) + avoidOffset,
    -targetSample.halfWidth * 0.82,
    targetSample.halfWidth * 0.82
  );
  const tx = targetSample.pos.x + targetSample.right.x * desiredLat;
  const tz = targetSample.pos.z + targetSample.right.z * desiredLat;

  const toX = tx - st.pos.x;
  const toZ = tz - st.pos.z;
  const desiredYaw = Math.atan2(-toX, -toZ);
  let yawErr = desiredYaw - st.yaw;
  while (yawErr > Math.PI) yawErr -= Math.PI * 2;
  while (yawErr < -Math.PI) yawErr += Math.PI * 2;

  const steer = clamp(yawErr * (2.25 + aggression * 0.2), -1, 1);

  // 2. Multi-Horizon Physics-Based Braking Profile (scans 6..52 segments ahead for hairpins & fast chicanes)
  const wetFactor = 1.0 - weather.wetness * 0.22;
  const maxBrakingG = (3.4 + skill * 0.9) * 9.81 * wetFactor;
  let requiredSpeed = 104 * skill * wetFactor;

  const scanMax = Math.min(54, Math.max(18, Math.floor((st.speedAbs * st.speedAbs) / (2 * maxBrakingG * segLen)) + 10));
  for (let off = 4; off <= scanMax; off += 2) {
    const spAhead = track.samples[(st.trackIdx + off) % segCount];
    const curv = Math.abs(spAhead.curvature);
    if (curv < 1.2) continue;
    const apexSpd = clamp((98 - curv * 6.3) * skill * wetFactor, 24, 98 * skill * wetFactor);
    const distM = off * segLen;
    // Kinematical braking envelope: v_entry = sqrt(v_apex^2 + 2 * a_brake * dist)
    const entrySpd = Math.sqrt(apexSpd * apexSpd + 2 * maxBrakingG * Math.max(0, distM - 5));
    if (entrySpd < requiredSpeed) requiredSpeed = entrySpd;
  }

  let throttle = 0;
  let brake = 0;
  if (st.speedAbs > requiredSpeed + 2.5) {
    brake = clamp((st.speedAbs - requiredSpeed) / 10, 0.2, 0.98);
    throttle = 0;
  } else if (st.speedAbs > requiredSpeed - 0.6) {
    throttle = clamp(0.45 + aggression * 0.25, 0.35, 0.78);
  } else {
    throttle = clamp(0.75 + (requiredSpeed - st.speedAbs) / 12, 0.65, 1.0);
  }

  const useErs =
    st.ersCharge > 0.12 &&
    throttle > 0.85 &&
    Math.abs(steer) < 0.22 &&
    (slipstreamAhead || st.drsAvailable || (st.speedAbs > 26 && st.speedAbs < 72 && aggression > 0.55));

  return {
    throttle,
    brake,
    steer,
    drsToggle: st.drsAvailable && Math.abs(steer) < 0.18 && throttle > 0.78,
    ersHold: useErs,
  };
}
