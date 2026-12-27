// Dynamic HDRI Atmospheric Sky Dome (Rayleigh + Mie + Volumetric FBM Clouds + Stars + Live PMREM IBL)
import * as THREE from 'three';
import { GLSL_NOISE } from '../shaders/noise.glsl';
import type { WeatherState } from '../types';

export class DynamicHDRISky {
  public mesh: THREE.Mesh;
  public material: THREE.ShaderMaterial;
  public sunDirection = new THREE.Vector3(0.4, 0.5, -0.7).normalize();
  public sunColor = new THREE.Color('#fff2d6');
  public skyColor = new THREE.Color('#7aaee8');
  public groundColor = new THREE.Color('#2a3028');
  public fogColor = new THREE.Color('#9ab2cc');

  private pmrem: THREE.PMREMGenerator;
  private envScene: THREE.Scene;
  private envDome: THREE.Mesh;
  private currentEnvRT: THREE.WebGLRenderTarget | null = null;
  private lastBakeElev = -999;
  private lastBakeCloud = -999;
  private lastBakeTime = -999;

  constructor(renderer: THREE.WebGLRenderer) {
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    this.material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uSunDir: { value: this.sunDirection.clone() },
        uCloudCover: { value: 0.25 },
        uRain: { value: 0.0 },
        uTime: { value: 0.0 },
        uLightning: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uSunDir;
        uniform float uCloudCover;
        uniform float uRain;
        uniform float uTime;
        uniform float uLightning;
        varying vec3 vWorldDir;
        ${GLSL_NOISE}

        void main() {
          vec3 dir = normalize(vWorldDir);
          vec3 sun = normalize(uSunDir);
          float elev = sun.y;
          float dayFactor = smoothstep(-0.14, 0.28, elev);
          float sunsetFactor = exp(-pow((elev - 0.06) * 5.2, 2.0)) * smoothstep(-0.18, 0.02, elev);

          // Atmospheric Rayleigh gradient (zenith -> horizon)
          float y = max(dir.y, 0.0);
          vec3 zenithDay = mix(vec3(0.11, 0.28, 0.68), vec3(0.16, 0.2, 0.26), uCloudCover * 0.78);
          vec3 horizonDay = mix(vec3(0.62, 0.76, 0.94), vec3(0.36, 0.41, 0.48), uCloudCover * 0.85);
          vec3 zenithNight = vec3(0.012, 0.018, 0.042);
          vec3 horizonNight = vec3(0.032, 0.042, 0.075);

          vec3 zenith = mix(zenithNight, zenithDay, dayFactor);
          vec3 horizon = mix(horizonNight, horizonDay, dayFactor);

          // Golden hour / dusk warm scattering band
          vec3 sunsetCol = vec3(1.18, 0.42, 0.14);
          float horizonBand = pow(1.0 - y, 3.6);
          horizon = mix(horizon, horizon * 0.6 + sunsetCol * 0.82, sunsetFactor * (1.0 - uCloudCover * 0.55));

          vec3 sky = mix(horizon, zenith, pow(y, 0.52));

          // Mie forward solar scattering halo + crisp HDR solar disc
          float sunDot = max(dot(dir, sun), 0.0);
          float mieHalo = pow(sunDot, 12.0) * 0.42 * (1.0 - uCloudCover * 0.7) * smoothstep(-0.08, 0.06, elev);
          float mieTight = pow(sunDot, 120.0) * 1.45 * (1.0 - uCloudCover * 0.85) * smoothstep(-0.04, 0.04, elev);
          float sunDisc = smoothstep(0.9988, 0.9996, sunDot) * 12.0 * (1.0 - uCloudCover * 0.92) * smoothstep(-0.02, 0.02, elev);
          vec3 sunTint = mix(vec3(1.0, 0.46, 0.18), vec3(1.0, 0.96, 0.86), smoothstep(0.02, 0.32, elev));
          sky += sunTint * (mieHalo + mieTight + sunDisc) * (0.45 + 0.55 * dayFactor);

          // Twinkling starfield at night when sky is clear
          float nightMask = smoothstep(0.08, -0.1, elev) * (1.0 - uCloudCover * 0.85) * smoothstep(0.05, 0.35, dir.y);
          if (nightMask > 0.01) {
            vec2 suv = dir.xz / (dir.y + 0.25) * 110.0;
            float star = pow(hash12(floor(suv)), 24.0);
            float twinkle = 0.75 + 0.25 * sin(uTime * 2.5 + hash12(floor(suv) + 4.1) * 20.0);
            sky += vec3(0.8, 0.88, 1.0) * star * twinkle * nightMask * 2.2;
          }

          // Volumetric FBM Cloud Deck
          if (dir.y > 0.015) {
            vec2 cuv = dir.xz / (dir.y + 0.18) * 1.35 + vec2(uTime * 0.012, uTime * 0.006);
            float c1 = fbm2(cuv);
            float c2 = fbm2(cuv * 2.3 - vec2(uTime * 0.02, 0.0));
            float coverage = mix(0.68, 0.24, uCloudCover);
            float density = smoothstep(coverage, coverage + 0.38, c1 * 0.72 + c2 * 0.28);
            density *= smoothstep(0.015, 0.22, dir.y);

            vec3 cloudDark = mix(vec3(0.03, 0.04, 0.07), vec3(0.22, 0.25, 0.32), dayFactor);
            cloudDark = mix(cloudDark, vec3(0.08, 0.1, 0.14), uRain * 0.7);
            vec3 cloudLit = mix(vec3(0.14, 0.16, 0.24), vec3(1.12, 1.08, 1.02), dayFactor);
            cloudLit = mix(cloudLit, vec3(1.35, 0.64, 0.34), sunsetFactor * 0.85);
            // Silver-lining forward scattering near sun
            float silver = pow(sunDot, 5.0) * (1.0 - density * 0.65) * 0.9 * dayFactor;
            vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.18, 0.85, c2)) + sunTint * silver * 0.45;
            sky = mix(sky, cloudCol, density * (0.55 + uCloudCover * 0.42));
          }

          // Ground hemisphere bounce below horizon for clean HDRI reflections
          if (dir.y < 0.0) {
            vec3 groundBounce = mix(vec3(0.015, 0.018, 0.024), vec3(0.12, 0.14, 0.11), dayFactor);
            sky = mix(horizon * 0.65, groundBounce, smoothstep(0.0, -0.35, dir.y));
          }

          // Storm lightning flash illumination
          sky += vec3(0.75, 0.86, 1.15) * uLightning * (0.35 + 0.65 * max(dir.y, 0.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    const geo = new THREE.SphereGeometry(2200, 48, 28);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;

    this.envScene = new THREE.Scene();
    this.envDome = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 20), this.material);
    this.envScene.add(this.envDome);
  }

  public update(weather: WeatherState, elapsed: number, scene: THREE.Scene, cameraPos?: THREE.Vector3): void {
    const elev = weather.sunElevation;
    const azim = weather.sunAzimuth;
    this.sunDirection.set(
      Math.cos(elev) * Math.sin(azim),
      Math.sin(elev),
      Math.cos(elev) * Math.cos(azim)
    ).normalize();

    this.material.uniforms.uSunDir.value.copy(this.sunDirection);
    this.material.uniforms.uCloudCover.value = weather.cloudCover;
    this.material.uniforms.uRain.value = weather.rainIntensity;
    this.material.uniforms.uTime.value = elapsed;
    this.material.uniforms.uLightning.value = weather.lightningFlash;

    if (cameraPos) {
      this.mesh.position.copy(cameraPos);
    }

    // Derived coherent colors for directional key, hemisphere IBL, fog, SSS
    const dayFactor = THREE.MathUtils.smoothstep(elev, -0.14, 0.28);
    const sunset = Math.exp(-Math.pow((elev - 0.06) * 5.2, 2)) * THREE.MathUtils.smoothstep(elev, -0.18, 0.02);

    this.sunColor.setRGB(
      THREE.MathUtils.lerp(0.28, 1.0, dayFactor),
      THREE.MathUtils.lerp(0.36, 0.94, dayFactor),
      THREE.MathUtils.lerp(0.62, 0.86, dayFactor)
    );
    if (sunset > 0.01) {
      this.sunColor.lerp(new THREE.Color('#ff8e47'), sunset * 0.78);
    }
    if (weather.rainIntensity > 0.05) {
      this.sunColor.lerp(new THREE.Color('#9fb3c9'), weather.rainIntensity * 0.55);
    }
    if (weather.lightningFlash > 0.01) {
      this.sunColor.lerp(new THREE.Color('#dceeff'), Math.min(1, weather.lightningFlash * 0.85));
    }

    this.skyColor.set('#7fb2eb').lerp(new THREE.Color('#5a6b7f'), weather.cloudCover * 0.78);
    this.skyColor.lerp(new THREE.Color('#131b31'), 1 - dayFactor);
    if (sunset > 0.01) this.skyColor.lerp(new THREE.Color('#d47b5c'), sunset * 0.45);

    this.groundColor.set('#353c30').lerp(new THREE.Color('#0c1018'), 1 - dayFactor);

    this.fogColor.copy(this.skyColor).lerp(new THREE.Color('#c8d5e3'), 0.28 * dayFactor * (1 - weather.rainIntensity * 0.5));
    if (sunset > 0.01) this.fogColor.lerp(new THREE.Color('#d9885b'), sunset * 0.45);
    if (weather.rainIntensity > 0.05) this.fogColor.lerp(new THREE.Color('#6b7785'), weather.rainIntensity * 0.5);
    if (weather.lightningFlash > 0.02) this.fogColor.lerp(new THREE.Color('#c7dcf5'), weather.lightningFlash * 0.6);

    // Re-bake HDRI PMREM environment cubemap smoothly when sky meaningfully shifts
    const needsBake =
      !this.currentEnvRT ||
      Math.abs(elev - this.lastBakeElev) > 0.04 ||
      Math.abs(weather.cloudCover - this.lastBakeCloud) > 0.08 ||
      elapsed - this.lastBakeTime > 6.5;

    if (needsBake) {
      const nextRT = this.pmrem.fromScene(this.envScene, 0.02, 0.1, 200);
      if (this.currentEnvRT) this.currentEnvRT.dispose();
      this.currentEnvRT = nextRT;
      scene.environment = nextRT.texture;
      this.lastBakeElev = elev;
      this.lastBakeCloud = weather.cloudCover;
      this.lastBakeTime = elapsed;
    }
  }

  public dispose(): void {
    if (this.currentEnvRT) this.currentEnvRT.dispose();
    this.pmrem.dispose();
    this.mesh.geometry.dispose();
    this.envDome.geometry.dispose();
    this.material.dispose();
  }
}
