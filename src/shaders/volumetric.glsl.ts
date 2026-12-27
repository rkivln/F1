// Volumetric Light Cone shader (floodlights, garage spotlights, car headlights/rain shafts)
import * as THREE from 'three';
import { GLSL_NOISE } from './noise.glsl';

export function createVolumetricConeMaterial(color: THREE.ColorRepresentation, intensity = 0.35): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: intensity },
      uTime: { value: 0 },
      uEnabled: { value: 1 },
      uFogBoost: { value: 1 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      uniform float uEnabled;
      uniform float uFogBoost;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      ${GLSL_NOISE}
      void main() {
        if (uEnabled < 0.5 || uIntensity <= 0.001) discard;
        vec3 V = normalize(cameraPosition - vWorldPos);
        // Soft edge fade using view-normal Fresnel so cone never looks hard-edged
        float edge = pow(abs(dot(normalize(vNormalW), V)), 2.85);
        // Fade from apex (top = 1.0) down toward floor (bottom = 0.0)
        float along = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.12, 1.0 - vUv.y);
        float tip = smoothstep(1.0, 0.72, vUv.y);
        // Procedural scrolling dust / mist wisps inside beam
        float mist = fbm3(vec2(vWorldPos.x * 0.08 + uTime * 0.14, vWorldPos.y * 0.09 - uTime * 0.07 + vWorldPos.z * 0.05));
        float density = 0.58 + 0.65 * mist;
        float alpha = edge * pow(vUv.y, 1.15) * (0.45 + 0.55 * (1.0 - tip * 0.6)) * along * density * uIntensity * uFogBoost;
        gl_FragColor = vec4(uColor * (1.1 + mist * 0.4), clamp(alpha, 0.0, 0.85));
      }
    `,
  });
}
