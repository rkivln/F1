// Photorealistic Automotive Car Paint Clearcoat Flake + Live Raindrop Beads/Streaking Shader
import * as THREE from 'three';
import { GLSL_NOISE } from './noise.glsl';

export interface CarPaintShaderRefs {
  uTime: { value: number };
  uRain: { value: number };
  uWetness: { value: number };
  uSpeed: { value: number };
  uFlakeStrength: { value: number };
}

export function createSharedCarPaintRefs(): CarPaintShaderRefs {
  return {
    uTime: { value: 0 },
    uRain: { value: 0 },
    uWetness: { value: 0 },
    uSpeed: { value: 0 },
    uFlakeStrength: { value: 0.42 },
  };
}

export function applyAutomotivePaintShader(
  material: THREE.MeshPhysicalMaterial,
  refs: CarPaintShaderRefs,
  flakeTint = new THREE.Color('#ffffff'),
  keyTag = 'paint'
): void {
  material.customProgramCacheKey = () => `car_paint_v2_${keyTag}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCpTime = refs.uTime;
    shader.uniforms.uCpRain = refs.uRain;
    shader.uniforms.uCpWetness = refs.uWetness;
    shader.uniforms.uCpSpeed = refs.uSpeed;
    shader.uniforms.uCpFlake = refs.uFlakeStrength;
    shader.uniforms.uCpFlakeTint = { value: flakeTint };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vCpLocalPos;
         varying vec3 vCpWorldPos;
         varying vec3 vCpWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vCpLocalPos = position;
         vec4 cpWp = modelMatrix * vec4(transformed, 1.0);
         vCpWorldPos = cpWp.xyz;
         vCpWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uCpTime;
         uniform float uCpRain;
         uniform float uCpWetness;
         uniform float uCpSpeed;
         uniform float uCpFlake;
         uniform vec3 uCpFlakeTint;
         varying vec3 vCpLocalPos;
         varying vec3 vCpWorldPos;
         varying vec3 vCpWorldNormal;
         ${GLSL_NOISE}`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         // Dynamic wet lacquer glaze makes car bodywork slicker in rain
         float cpWetUp = smoothstep(0.05, 0.9, max(uCpWetness, uCpRain));
         roughnessFactor = mix(roughnessFactor, max(0.035, roughnessFactor * 0.28), cpWetUp * 0.78);`
      )
      .replace(
        '#include <dithering_fragment>',
        `
         vec3 cpV = normalize(cameraPosition - vCpWorldPos);
         vec3 cpN = normalize(vCpWorldNormal);
         float cpNdotV = max(dot(cpN, cpV), 0.0);
         float cpFresnel = pow(1.0 - cpNdotV, 3.8);

         // Micro-metallic pearl flake sparkle (visible on close-up curves in garage & sun!)
         if (uCpFlake > 0.01) {
           vec2 flUv = vCpLocalPos.xz * 260.0 + vCpLocalPos.y * 190.0;
           float h1 = hash12(floor(flUv));
           float h2 = hash12(floor(flUv) + 17.3);
           vec3 flakeN = normalize(cpN + vec3(h1 - 0.5, (h1 + h2 - 1.0) * 0.4, h2 - 0.5) * 0.24);
           float spark = pow(max(dot(flakeN, normalize(cpV + vec3(0.3, 0.7, 0.2))), 0.0), 42.0);
           gl_FragColor.rgb += uCpFlakeTint * spark * uCpFlake * 0.22 * (0.35 + 0.65 * (1.0 - cpFresnel));
         }

         // Crisp pearlescent clearcoat edge sheen framing curved bodywork against dark track
         gl_FragColor.rgb += mix(vec3(0.9, 0.94, 1.0), uCpFlakeTint, 0.35) * cpFresnel * 0.14;

         // Live animated rain droplets & high-speed airflow streaks on upward bodywork
         float cpWetSurface = clamp(max(uCpRain * 1.15, uCpWetness * 0.65), 0.0, 1.0);
         if (cpWetSurface > 0.08 && cpN.y > 0.15) {
           float streakScale = 1.0 + clamp(uCpSpeed / 30.0, 0.0, 4.5);
           vec2 beadUv = vCpLocalPos.xz * vec2(22.0, 22.0 / streakScale) - vec2(0.0, uCpTime * (0.45 + uCpSpeed * 0.08));
           vec2 cell = floor(beadUv);
           vec2 gv = fract(beadUv) - 0.5;
           vec2 rnd = hash22(cell);
           float dropDist = length(gv - (rnd - 0.5) * 0.42);
           float dropMask = smoothstep(0.18, 0.06, dropDist) * step(0.42, rnd.x) * cpWetSurface * smoothstep(0.15, 0.6, cpN.y);
           // Crisp sky-glint highlight on each bead rim
           float beadSpec = smoothstep(0.15, 0.04, length((gv - (rnd - 0.5) * 0.42) - vec2(-0.04, 0.04)));
           gl_FragColor.rgb += vec3(0.82, 0.92, 1.0) * (dropMask * 0.14 + beadSpec * 0.28 * step(0.42, rnd.x) * cpWetSurface);
         }
         #include <dithering_fragment>`
      );
  };
}
