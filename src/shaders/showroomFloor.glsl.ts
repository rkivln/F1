// Mirror-polished Garage Showroom Floor Shader with real Planar Reflection & roughness blur
import * as THREE from 'three';
import { GLSL_NOISE } from './noise.glsl';

export function createShowroomFloorMaterial(
  reflectionMap: THREE.Texture,
  reflectionMatrix: THREE.Matrix4,
  roughnessMap: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uReflectionMap: { value: reflectionMap },
      uReflectionMatrix: { value: reflectionMatrix },
      uRoughnessMap: { value: roughnessMap },
      uUsePlanar: { value: 1 },
      uAccent: { value: new THREE.Color('#ff2e4c') },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform mat4 uReflectionMatrix;
      varying vec3 vWorldPos;
      varying vec4 vReflCoord;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vReflCoord = uReflectionMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uReflectionMap;
      uniform sampler2D uRoughnessMap;
      uniform float uUsePlanar;
      uniform vec3 uAccent;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec4 vReflCoord;
      ${GLSL_NOISE}

      void main() {
        float dist = length(vWorldPos.xz);
        vec2 uv = vWorldPos.xz * 0.25;
        float texR = texture2D(uRoughnessMap, uv).r;
        float n = fbm2(vWorldPos.xz * 0.14);

        // Polished obsidian epoxy concrete with subtle studio panel seams
        vec3 base = mix(vec3(0.025, 0.028, 0.036), vec3(0.055, 0.06, 0.072), n);
        vec2 grid = abs(fract(vWorldPos.xz * 0.35 - 0.5) - 0.5) / 0.012;
        float seam = 1.0 - min(min(grid.x, grid.y), 1.0);
        base *= (1.0 - seam * 0.55);

        // Illuminated turntable ring accents
        float ring1 = smoothstep(0.06, 0.015, abs(dist - 3.65));
        float ring2 = smoothstep(0.03, 0.008, abs(dist - 4.15));
        float sweep = 0.6 + 0.4 * sin(atan(vWorldPos.z, vWorldPos.x) * 2.0 - uTime * 1.1);
        vec3 ringGlow = uAccent * (ring1 * 0.95 * sweep + ring2 * 0.28);

        // Center studio spotlight pool
        float pool = exp(-dist * dist * 0.028);
        base += vec3(0.06, 0.068, 0.088) * pool;

        // Soft contact AO near center under car chassis
        float contactAO = smoothstep(0.8, 3.2, length(vWorldPos.xz * vec2(0.8, 0.35)));
        base *= (0.45 + 0.55 * contactAO);

        vec3 color = base + ringGlow;

        if (uUsePlanar > 0.5) {
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = 0.28 + 0.64 * pow(1.0 - max(V.y, 0.0), 3.2);
          vec2 projUv = vReflCoord.xy / max(vReflCoord.w, 0.0001);
          float b = (0.0018 + texR * 0.0022) * (1.0 + smoothstep(4.0, 14.0, dist) * 0.7);
          vec3 refl = (
            texture2D(uReflectionMap, clamp(projUv, 0.002, 0.998)).rgb * 0.38 +
            texture2D(uReflectionMap, clamp(projUv + vec2(b, 0.0), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(-b, 0.0), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(0.0, b), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(0.0, -b), 0.002, 0.998)).rgb * 0.155
          );
          // Fade reflection gracefully far away into studio void
          float fade = smoothstep(26.0, 6.0, dist);
          color = mix(color, refl * 0.92, fresnel * fade * 0.78);
        }

        // Outer void fade
        float edgeFade = smoothstep(30.0, 9.0, dist);
        color = mix(vec3(0.012, 0.014, 0.02), color, edgeFade);
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}
