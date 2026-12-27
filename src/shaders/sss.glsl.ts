// Subsurface Scattering (SSS) injection helper for foliage, tensile grandstand canopies, kerbs & aero shells
import * as THREE from 'three';

export interface SSSOptions {
  color: THREE.ColorRepresentation;
  strength: number;
  power?: number;
  distortion?: number;
  ambient?: number;
  scale?: number;
  sunDirRef: { value: THREE.Vector3 };
  sunColorRef: { value: THREE.Color };
  enabledRef: { value: number };
}

export function applySubsurfaceScattering(material: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial, opts: SSSOptions): void {
  const sssColor = new THREE.Color(opts.color);
  material.customProgramCacheKey = () => `sss_${opts.strength.toFixed(2)}_${opts.power ?? 3.5}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSssColor = { value: sssColor };
    shader.uniforms.uSssStrength = { value: opts.strength };
    shader.uniforms.uSssPower = { value: opts.power ?? 3.2 };
    shader.uniforms.uSssDistortion = { value: opts.distortion ?? 0.25 };
    shader.uniforms.uSssAmbient = { value: opts.ambient ?? 0.14 };
    shader.uniforms.uSssScale = { value: opts.scale ?? 1.0 };
    shader.uniforms.uSssSunDir = opts.sunDirRef;
    shader.uniforms.uSssSunColor = opts.sunColorRef;
    shader.uniforms.uSssEnabled = opts.enabledRef;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vSssWorldPos;
         varying vec3 vSssWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vec4 sssWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           sssWp = instanceMatrix * sssWp;
         #endif
         sssWp = modelMatrix * sssWp;
         vSssWorldPos = sssWp.xyz;
         vec3 sssN = objectNormal;
         #ifdef USE_INSTANCING
           sssN = mat3(instanceMatrix) * sssN;
         #endif
         vSssWorldNormal = normalize(mat3(modelMatrix) * sssN);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uSssColor;
         uniform float uSssStrength;
         uniform float uSssPower;
         uniform float uSssDistortion;
         uniform float uSssAmbient;
         uniform float uSssScale;
         uniform vec3 uSssSunDir;
         uniform vec3 uSssSunColor;
         uniform float uSssEnabled;
         varying vec3 vSssWorldPos;
         varying vec3 vSssWorldNormal;`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        if (uSssEnabled > 0.5) {
          vec3 sssV = normalize(cameraPosition - vSssWorldPos);
          vec3 sssL = normalize(uSssSunDir);
          vec3 sssN = normalize(vSssWorldNormal);
          // Wrapped diffuse + Beer-Lambert backlit translucency approximation
          vec3 transLight = sssL + sssN * uSssDistortion;
          float transDot = pow(clamp(dot(sssV, -transLight), 0.0, 1.0), uSssPower) * uSssScale;
          float wrapDiff = max(0.0, (dot(sssN, sssL) + 0.45) / 1.45);
          float rimThickness = 0.55 + 0.45 * (1.0 - abs(dot(sssN, sssV)));
          vec3 sssGlow = uSssColor * uSssSunColor * (transDot + uSssAmbient * wrapDiff) * uSssStrength * rimThickness;
          gl_FragColor.rgb += sssGlow;
        }
        #include <dithering_fragment>`
      );
  };
}
