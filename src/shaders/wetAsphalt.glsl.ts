// Custom WebGL2 Wet Asphalt Shader with Procedural Noise, Rubber Racing Line,
// Roughness Map, AO, Puddle Distribution, Raindrop Ripples, Drying Line & Real Planar Reflections
import * as THREE from 'three';
import { GLSL_NOISE } from './noise.glsl';

export interface WetAsphaltUniforms {
  uAlbedoMap: { value: THREE.Texture };
  uNormalMap: { value: THREE.Texture };
  uRoughnessMap: { value: THREE.Texture };
  uAoMap: { value: THREE.Texture };
  uReflectionMap: { value: THREE.Texture };
  uReflectionMatrix: { value: THREE.Matrix4 };
  uUsePlanarReflection: { value: number };
  uPlanarStrength: { value: number };
  uWetness: { value: number };
  uRainIntensity: { value: number };
  uDryLine: { value: number };
  uTime: { value: number };
  uSunDir: { value: THREE.Vector3 };
  uSunColor: { value: THREE.Color };
  uSkyColor: { value: THREE.Color };
  uGroundColor: { value: THREE.Color };
  uFogColor: { value: THREE.Color };
  uFogDensity: { value: number };
  uFloodlights: { value: number };
  uAoEnabled: { value: number };
}

export function createWetAsphaltMaterial(uniforms: WetAsphaltUniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: uniforms as unknown as Record<string, THREE.IUniform>,
    vertexShader: /* glsl */ `
      attribute float aTrackEdge;
      attribute float aRubber;
      attribute float aBakedAO;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vReflCoord;
      varying float vEdge;
      varying float vRubber;
      varying float vBakedAO;
      varying float vFogDist;
      uniform mat4 uReflectionMatrix;

      void main() {
        vUv = uv;
        vEdge = aTrackEdge;
        vRubber = aRubber;
        vBakedAO = aBakedAO;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vReflCoord = uReflectionMatrix * wp;
        vec4 mv = viewMatrix * wp;
        vFogDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAlbedoMap;
      uniform sampler2D uNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform sampler2D uAoMap;
      uniform sampler2D uReflectionMap;
      uniform float uUsePlanarReflection;
      uniform float uPlanarStrength;
      uniform float uWetness;
      uniform float uRainIntensity;
      uniform float uDryLine;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uGroundColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uFloodlights;
      uniform float uAoEnabled;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vReflCoord;
      varying float vEdge;
      varying float vRubber;
      varying float vBakedAO;
      varying float vFogDist;

      ${GLSL_NOISE}

      void main() {
        // Multi-scale procedural UV tiling for zero visible repetition
        vec2 uvDetail = vWorldPos.xz * 0.16;
        vec2 uvMacro = vWorldPos.xz * 0.022;
        vec3 baseTex = texture2D(uAlbedoMap, uvDetail).rgb;
        float texRough = texture2D(uRoughnessMap, uvDetail).r;
        float texAO = texture2D(uAoMap, uvDetail).r;
        vec3 nMap = texture2D(uNormalMap, uvDetail).rgb * 2.0 - 1.0;

        // Procedural FBM macro variation & rubberized racing line
        float macroNoise = fbm2(uvMacro * 1.4);
        float microNoise = vnoise(vWorldPos.xz * 1.7);
        float crackLine = 1.0 - smoothstep(0.0, 0.018, abs(fbm2(vWorldPos.xz * 0.13) - 0.51));
        crackLine *= smoothstep(0.45, 0.72, macroNoise);

        // Darken asphalt along rubberized racing line and aggregate joints
        vec3 albedo = baseTex * (0.86 + macroNoise * 0.24);
        albedo = mix(albedo, albedo * vec3(0.52, 0.52, 0.56), vRubber * 0.65);
        albedo = mix(albedo, albedo * 0.55, crackLine * 0.4);

        // Subtle painted white track boundary lines along outer edges
        float lineOuter = smoothstep(0.895, 0.91, abs(vEdge)) * (1.0 - smoothstep(0.955, 0.97, abs(vEdge)));
        float paintWear = 0.76 + 0.24 * vnoise(vWorldPos.xz * 0.65);
        albedo = mix(albedo, vec3(0.88, 0.89, 0.86) * paintWear, lineOuter * 0.92);

        // Puddle mask from procedural noise (collects off-line and in macro depressions)
        float puddleNoise = fbm2(vWorldPos.xz * 0.055 + vec2(3.4, 7.1));
        float offLineBias = smoothstep(0.2, 0.95, abs(vEdge)) * 0.22;
        float dryLineCut = vRubber * uDryLine * 0.58;
        float localWet = clamp(uWetness * (1.12 - dryLineCut * 0.7) + (puddleNoise - 0.45) * 0.68 * uWetness + offLineBias * uWetness, 0.0, 1.0);
        float puddle = smoothstep(0.46, 0.76, localWet) * smoothstep(0.08, 0.3, uWetness);

        // Rich wet darkening of porous asphalt
        albedo *= mix(1.0, 0.42, clamp(localWet * 0.85, 0.0, 1.0));

        // Perturbed surface normal + animated raindrop concentric ripples inside puddles
        vec3 N = normalize(vWorldNormal + vec3(nMap.x * 0.24, 0.0, nMap.y * 0.24) * (1.0 - puddle * 0.9));
        if (uRainIntensity > 0.02 && localWet > 0.15) {
          vec2 rip = rainRipple(vWorldPos.xz, uTime, 1.35) + rainRipple(vWorldPos.xz + vec2(4.7, 2.3), uTime * 1.15, 2.15);
          float ripAmp = uRainIntensity * (0.12 + 0.42 * puddle);
          N = normalize(N + vec3(rip.x * ripAmp, 0.0, rip.y * ripAmp));
        }

        // Dynamic roughness map: coarse aggregate -> polished rubber -> mirror puddle (0.03)
        float rough = mix(texRough * 0.96, 0.34, vRubber * 0.55);
        rough = mix(rough, 0.16, localWet * 0.7);
        rough = mix(rough, 0.03, puddle);
        rough = mix(rough, 0.45, lineOuter * (1.0 - localWet * 0.65));

        // Ambient Occlusion combining texture AO + track edge/gantry/underpass baked AO
        float ao = mix(1.0, mix(0.65, 1.0, texAO) * vBakedAO, uAoEnabled);

        // Direct PBR GGX lighting from sun/moon key light
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);
        float NdotL = max(dot(N, L), 0.0);
        float NdotV = max(dot(N, V), 0.001);
        float NdotH = max(dot(N, H), 0.0);
        float VdotH = max(dot(V, H), 0.0);

        float a = rough * rough;
        float a2 = max(a * a, 0.0005);
        float denom = (NdotH * NdotH * (a2 - 1.0) + 1.0);
        float D = a2 / (3.14159265 * denom * denom + 1e-5);
        float k = (rough + 1.0) * (rough + 1.0) / 8.0;
        float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
        float F0 = mix(0.04, 0.06, puddle);
        float F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
        vec3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 0.001) * uSunColor * NdotL;

        // Hemisphere ambient IBL approximation
        vec3 hemi = mix(uGroundColor, uSkyColor, N.y * 0.5 + 0.5);
        vec3 ambient = albedo * hemi * (0.56 + 0.14 * (1.0 - microNoise)) * ao;

        // Night / storm floodlight soft pool sheen
        float floodSheen = uFloodlights * (0.14 + 0.18 * (0.5 + 0.5 * sin(vWorldPos.x * 0.05) * cos(vWorldPos.z * 0.05)));
        vec3 color = ambient + albedo * uSunColor * NdotL * 0.9 * ao + spec * (1.0 + puddle * 0.8) + albedo * vec3(1.0, 0.96, 0.88) * floodSheen * ao;

        // Real planar reflection blend (Fresnel Schlick * wetness/puddle + subtle specular track grazing!)
        float fresnelView = pow(1.0 - NdotV, 4.0);
        float reflWeight = uUsePlanarReflection * uPlanarStrength * mix(
          fresnelView * 0.1 + vRubber * 0.05 * fresnelView,
          0.18 + 0.56 * fresnelView,
          clamp(puddle * 0.85 + localWet * 0.4, 0.0, 1.0)
        );
        if (reflWeight > 0.005) {
          vec2 projUv = vReflCoord.xy / max(vReflCoord.w, 0.0001);
          // Normal ripple distortion for realistic wet mirror surface
          vec2 distUv = projUv + N.xz * (0.012 + 0.025 * (1.0 - puddle) + uRainIntensity * 0.008);
          distUv = clamp(distUv, vec2(0.002), vec2(0.998));
          // Slight roughness blur taps
          float b = rough * 0.006;
          vec3 reflCol = (
            texture2D(uReflectionMap, distUv).rgb * 0.4 +
            texture2D(uReflectionMap, clamp(distUv + vec2(b, b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(-b, b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(b, -b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(-b, -b), 0.002, 0.998)).rgb * 0.15
          );
          color = mix(color, reflCol * (0.95 + uFloodlights * 0.18), clamp(reflWeight, 0.0, 0.88));
        }

        // Exponential squared atmospheric fog
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDist * vFogDist);
        color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}
