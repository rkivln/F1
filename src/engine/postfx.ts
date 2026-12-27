// High-End WebGL2 Post-Processing Pipeline:
// HDR Scene RT (DepthTexture) -> Smooth Continuous Denoised SSAO -> Crepuscular God-Rays
// -> Multi-Pass Bloom -> Velocity/Yaw Motion Blur -> ACES Filmic Color Grade -> FXAA 3.11 Edge Anti-Aliasing
import * as THREE from 'three';
import type { GraphicsSettings, WeatherState } from '../types';

export class PostFXPipeline {
  private renderer: THREE.WebGLRenderer;
  private width = 1280;
  private height = 720;

  public sceneRT: THREE.WebGLRenderTarget;
  private bloomRT1: THREE.WebGLRenderTarget;
  private bloomRT2: THREE.WebGLRenderTarget;
  private gradeRT: THREE.WebGLRenderTarget;

  private quadScene = new THREE.Scene();
  private quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quadMesh: THREE.Mesh;

  private bloomExtractMat: THREE.ShaderMaterial;
  private bloomBlurMat: THREE.ShaderMaterial;
  private gradeMat: THREE.ShaderMaterial;
  private fxaaMat: THREE.ShaderMaterial;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number) {
    this.renderer = renderer;
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);

    const depthTex = new THREE.DepthTexture(this.width, this.height);
    depthTex.type = THREE.UnsignedIntType;
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;

    this.sceneRT = new THREE.WebGLRenderTarget(this.width, this.height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: true,
      depthTexture: depthTex,
    });

    const bw = Math.max(2, Math.floor(this.width / 2));
    const bh = Math.max(2, Math.floor(this.height / 2));
    this.bloomRT1 = new THREE.WebGLRenderTarget(bw, bh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.HalfFloatType,
    });
    this.bloomRT2 = new THREE.WebGLRenderTarget(bw, bh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.HalfFloatType,
    });

    this.gradeRT = new THREE.WebGLRenderTarget(this.width, this.height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
    });

    const vs = /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    this.bloomExtractMat = new THREE.ShaderMaterial({
      vertexShader: vs,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: this.sceneRT.texture },
        uThreshold: { value: 1.08 },
      },
      fragmentShader: /* glsl */ `
        uniform sampler2D tInput;
        uniform float uThreshold;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(tInput, vUv).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float soft = smoothstep(uThreshold - 0.25, uThreshold + 0.55, lum);
          gl_FragColor = vec4(col * soft * 0.85, 1.0);
        }
      `,
    });

    this.bloomBlurMat = new THREE.ShaderMaterial({
      vertexShader: vs,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: null },
        uDir: { value: new THREE.Vector2(1, 0) },
        uTexel: { value: new THREE.Vector2(1 / bw, 1 / bh) },
      },
      fragmentShader: /* glsl */ `
        uniform sampler2D tInput;
        uniform vec2 uDir;
        uniform vec2 uTexel;
        varying vec2 vUv;
        void main() {
          vec2 step = uDir * uTexel * 2.1;
          vec3 sum = texture2D(tInput, vUv).rgb * 0.227027;
          sum += texture2D(tInput, vUv + step * 1.3846).rgb * 0.316216;
          sum += texture2D(tInput, vUv - step * 1.3846).rgb * 0.316216;
          sum += texture2D(tInput, vUv + step * 3.2307).rgb * 0.070270;
          sum += texture2D(tInput, vUv - step * 3.2307).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `,
    });

    this.gradeMat = new THREE.ShaderMaterial({
      vertexShader: vs,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: this.sceneRT.texture },
        tDepth: { value: this.sceneRT.depthTexture },
        tBloom: { value: this.bloomRT1.texture },
        uResolution: { value: new THREE.Vector2(this.width, this.height) },
        uNear: { value: 0.2 },
        uFar: { value: 3000 },
        uSunScreen: { value: new THREE.Vector2(0.5, 0.72) },
        uSunVisible: { value: 0.0 },
        uSunColor: { value: new THREE.Color('#ffd699') },
        uEnableSSAO: { value: 1.0 },
        uEnableVolumetric: { value: 1.0 },
        uEnableBloom: { value: 1.0 },
        uEnableMotionBlur: { value: 1.0 },
        uEnableColorGrade: { value: 1.0 },
        uMotionStrength: { value: 0.0 },
        uYawBlur: { value: 0.0 },
        uRainIntensity: { value: 0.0 },
        uTime: { value: 0.0 },
        uExposure: { value: 1.08 },
        uLift: { value: new THREE.Vector3(0.0, 0.0, 0.0) },
        uGamma: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
        uGain: { value: new THREE.Vector3(1.0, 1.0, 1.0) },
        uSaturation: { value: 1.12 },
        uContrast: { value: 1.08 },
      },
      fragmentShader: /* glsl */ `
        uniform sampler2D tScene;
        uniform sampler2D tDepth;
        uniform sampler2D tBloom;
        uniform vec2 uResolution;
        uniform float uNear;
        uniform float uFar;
        uniform vec2 uSunScreen;
        uniform float uSunVisible;
        uniform vec3 uSunColor;
        uniform float uEnableSSAO;
        uniform float uEnableVolumetric;
        uniform float uEnableBloom;
        uniform float uEnableMotionBlur;
        uniform float uEnableColorGrade;
        uniform float uMotionStrength;
        uniform float uYawBlur;
        uniform float uRainIntensity;
        uniform float uTime;
        uniform float uExposure;
        uniform vec3 uLift;
        uniform vec3 uGamma;
        uniform vec3 uGain;
        uniform float uSaturation;
        uniform float uContrast;
        varying vec2 vUv;

        float linearizeDepth(float d) {
          float z = d * 2.0 - 1.0;
          return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
        }

        // Smooth noise-free Horizon-style Contact AO (zero speckle!)
        float computeCleanSSAO(vec2 uv, float centerZ) {
          if (centerZ > 120.0 || centerZ < 0.25) return 1.0;
          vec2 texel = 1.0 / uResolution;
          float radius = clamp(12.0 / (centerZ * 0.28 + 1.0), 2.0, 11.0);
          float occ = 0.0;
          // Symmetrical 8-direction fixed-angle ring eliminates stochastic speckle completely!
          const int DIRS = 8;
          for (int i = 0; i < DIRS; i++) {
            float ang = float(i) * 0.78539816;
            vec2 dir = vec2(cos(ang), sin(ang)) * texel;
            float sz1 = linearizeDepth(texture2D(tDepth, clamp(uv + dir * radius * 0.55, 0.001, 0.999)).r);
            float sz2 = linearizeDepth(texture2D(tDepth, clamp(uv + dir * radius, 0.001, 0.999)).r);
            float d1 = centerZ - sz1;
            float d2 = centerZ - sz2;
            occ += smoothstep(0.06, 0.55, d1) * (1.0 - smoothstep(0.55, 2.8, d1));
            occ += smoothstep(0.10, 0.85, d2) * (1.0 - smoothstep(0.85, 3.8, d2)) * 0.65;
          }
          float ao = 1.0 - clamp((occ / float(DIRS)) * 0.34, 0.0, 0.42);
          return mix(ao, 1.0, smoothstep(42.0, 115.0, centerZ));
        }

        vec3 acesFilm(vec3 x) {
          float a = 2.51;
          float b = 0.03;
          float c = 2.43;
          float d = 0.59;
          float e = 0.14;
          return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
        }

        void main() {
          vec2 toCenter = vUv - vec2(0.5, 0.46);
          float radialDist = length(toCenter);

          // 1. Velocity-aware Radial + Cornering Motion Blur (focal car stays razor crisp!)
          vec3 col;
          if (uEnableMotionBlur > 0.5 && (uMotionStrength > 0.015 || abs(uYawBlur) > 0.01)) {
            float edgeMask = smoothstep(0.16, 0.62, radialDist);
            vec2 blurVec = toCenter * uMotionStrength * 0.044 * edgeMask + vec2(uYawBlur * 0.016, 0.0) * edgeMask;
            col = vec3(0.0);
            const int TAPS = 9;
            float wSum = 0.0;
            for (int i = 0; i < TAPS; i++) {
              float t = (float(i) / float(TAPS - 1)) - 0.5;
              float w = 1.0 - abs(t) * 1.1;
              vec2 suv = clamp(vUv + blurVec * t, 0.001, 0.999);
              col += texture2D(tScene, suv).rgb * w;
              wSum += w;
            }
            col /= wSum;

            float ca = uMotionStrength * 0.002 * edgeMask;
            if (ca > 0.0002) {
              col.r = mix(col.r, texture2D(tScene, clamp(vUv + toCenter * ca, 0.001, 0.999)).r, 0.55);
              col.b = mix(col.b, texture2D(tScene, clamp(vUv - toCenter * ca, 0.001, 0.999)).b, 0.55);
            }
          } else {
            col = texture2D(tScene, vUv).rgb;
          }

          // 2. Smooth Noise-Free Screen-Space Ambient Occlusion (SSAO)
          if (uEnableSSAO > 0.5) {
            float centerZ = linearizeDepth(texture2D(tDepth, vUv).r);
            col *= computeCleanSSAO(vUv, centerZ);
          }

          // 3. Crepuscular Volumetric God-Ray Shafts
          if (uEnableVolumetric > 0.5 && uSunVisible > 0.01) {
            vec2 delta = (vUv - uSunScreen) * (1.0 / 24.0) * 0.88;
            vec2 suv = vUv;
            float illum = 1.0;
            float rays = 0.0;
            for (int i = 0; i < 24; i++) {
              suv -= delta;
              if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) break;
              float d = texture2D(tDepth, suv).r;
              float skyMask = smoothstep(0.9965, 0.9996, d);
              rays += skyMask * illum;
              illum *= 0.945;
            }
            float distSun = length(vUv - uSunScreen);
            float falloff = exp(-distSun * 1.45);
            col += uSunColor * (rays / 24.0) * uSunVisible * falloff * (0.42 + uRainIntensity * 0.14);
          }

          // 4. HDR Bloom composite
          if (uEnableBloom > 0.5) {
            col += texture2D(tBloom, vUv).rgb * 0.36;
          }

          // 5. ACES Filmic Tone Mapping
          col *= uExposure;
          col = acesFilm(col);

          // 6. Cinema Color Grade (subtle calibrated film grain — silky clean shadows!)
          if (uEnableColorGrade > 0.5) {
            col = max(col + uLift * (1.0 - col), 0.0);
            col = pow(max(col, 0.0001), 1.0 / uGamma) * uGain;
            float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
            col = mix(vec3(luma), col, uSaturation);
            col = (col - 0.5) * uContrast + 0.5;
            col = clamp(col, 0.0, 1.0);

            float vig = 1.0 - smoothstep(0.42, 0.96, radialDist) * (0.22 + uMotionStrength * 0.12);
            col *= vig;

            float grain = (fract(sin(dot(vUv * uResolution + fract(uTime * 11.3) * 70.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.006;
            col = clamp(col + grain, 0.0, 1.0);
          }

          // sRGB encoding + luma in alpha for FXAA pass!
          col = pow(max(col, 0.0), vec3(1.0 / 2.2));
          float outLuma = dot(col, vec3(0.299, 0.587, 0.114));
          gl_FragColor = vec4(col, outLuma);
        }
      `,
    });

    // High-Quality FXAA 3.11 Anti-Aliasing pass for silky smooth F1 wings, halo & fences!
    this.fxaaMat = new THREE.ShaderMaterial({
      vertexShader: vs,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: this.gradeRT.texture },
        uTexel: { value: new THREE.Vector2(1 / this.width, 1 / this.height) },
      },
      fragmentShader: /* glsl */ `
        uniform sampler2D tInput;
        uniform vec2 uTexel;
        varying vec2 vUv;

        void main() {
          vec4 rgbaM = texture2D(tInput, vUv);
          float lumaM = rgbaM.a;
          float lumaN = texture2D(tInput, vUv + vec2(0.0, uTexel.y)).a;
          float lumaS = texture2D(tInput, vUv - vec2(0.0, uTexel.y)).a;
          float lumaE = texture2D(tInput, vUv + vec2(uTexel.x, 0.0)).a;
          float lumaW = texture2D(tInput, vUv - vec2(uTexel.x, 0.0)).a;

          float lumaMin = min(lumaM, min(min(lumaN, lumaS), min(lumaE, lumaW)));
          float lumaMax = max(lumaM, max(max(lumaN, lumaS), max(lumaE, lumaW)));
          float range = lumaMax - lumaMin;

          if (range < max(0.0312, lumaMax * 0.125)) {
            gl_FragColor = vec4(rgbaM.rgb, 1.0);
            return;
          }

          float lumaNW = texture2D(tInput, vUv + vec2(-uTexel.x, uTexel.y)).a;
          float lumaNE = texture2D(tInput, vUv + vec2(uTexel.x, uTexel.y)).a;
          float lumaSW = texture2D(tInput, vUv + vec2(-uTexel.x, -uTexel.y)).a;
          float lumaSE = texture2D(tInput, vUv + vec2(uTexel.x, -uTexel.y)).a;

          vec2 dir;
          dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
          dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));
          float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) * 0.03125, 0.0078125);
          float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
          dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;

          vec3 rgbA = 0.5 * (
            texture2D(tInput, vUv + dir * (1.0/3.0 - 0.5)).rgb +
            texture2D(tInput, vUv + dir * (2.0/3.0 - 0.5)).rgb
          );
          vec3 rgbB = rgbA * 0.5 + 0.25 * (
            texture2D(tInput, vUv + dir * -0.5).rgb +
            texture2D(tInput, vUv + dir * 0.5).rgb
          );
          float lumaB = dot(rgbB, vec3(0.299, 0.587, 0.114));
          vec3 finalCol = (lumaB < lumaMin || lumaB > lumaMax) ? rgbA : rgbB;
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    });

    this.quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.gradeMat);
    this.quadScene.add(this.quadMesh);
  }

  public setSize(width: number, height: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.sceneRT.setSize(w, h);
    this.gradeRT.setSize(w, h);
    const bw = Math.max(2, Math.floor(w / 2));
    const bh = Math.max(2, Math.floor(h / 2));
    this.bloomRT1.setSize(bw, bh);
    this.bloomRT2.setSize(bw, bh);
    this.gradeMat.uniforms.uResolution.value.set(w, h);
    this.bloomBlurMat.uniforms.uTexel.value.set(1 / bw, 1 / bh);
    this.fxaaMat.uniforms.uTexel.value.set(1 / w, 1 / h);
  }

  public render(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    graphics: GraphicsSettings,
    sunDir: THREE.Vector3,
    sunColor: THREE.Color,
    weather: WeatherState | null,
    speedNorm: number,
    yawRate: number,
    elapsed: number,
    viewport?: { x: number; y: number; w: number; h: number }
  ): void {
    const prevTarget = this.renderer.getRenderTarget();

    // 1. Main HDR Scene Render
    this.renderer.setRenderTarget(this.sceneRT);
    this.renderer.clear();
    this.renderer.render(scene, camera);

    // 2. Bloom extract + 2-pass separable Gaussian blur
    if (graphics.bloom) {
      this.quadMesh.material = this.bloomExtractMat;
      this.bloomExtractMat.uniforms.tInput.value = this.sceneRT.texture;
      this.renderer.setRenderTarget(this.bloomRT1);
      this.renderer.render(this.quadScene, this.quadCam);

      this.quadMesh.material = this.bloomBlurMat;
      for (let pass = 0; pass < 2; pass++) {
        this.bloomBlurMat.uniforms.tInput.value = this.bloomRT1.texture;
        this.bloomBlurMat.uniforms.uDir.value.set(1, 0);
        this.renderer.setRenderTarget(this.bloomRT2);
        this.renderer.render(this.quadScene, this.quadCam);

        this.bloomBlurMat.uniforms.tInput.value = this.bloomRT2.texture;
        this.bloomBlurMat.uniforms.uDir.value.set(0, 1);
        this.renderer.setRenderTarget(this.bloomRT1);
        this.renderer.render(this.quadScene, this.quadCam);
      }
    }

    // 3. Project sun for volumetric crepuscular rays
    const sunWorld = camera.position.clone().addScaledVector(sunDir, 1000);
    const sunNdc = sunWorld.project(camera);
    const sunAhead = sunDir.dot(camera.getWorldDirection(new THREE.Vector3()));
    const elev = weather ? weather.sunElevation : 0.35;
    const sunVis =
      sunAhead > 0.1 && elev > -0.05 && weather
        ? THREE.MathUtils.clamp(sunAhead * 1.4, 0, 1) *
          (1 - weather.cloudCover * 0.72) *
          THREE.MathUtils.smoothstep(elev, -0.04, 0.12)
        : 0;

    // 4. SSAO + God-Rays + Bloom + Motion Blur + ACES Color Grade -> gradeRT
    const u = this.gradeMat.uniforms;
    u.uNear.value = camera.near;
    u.uFar.value = camera.far;
    u.uSunScreen.value.set(sunNdc.x * 0.5 + 0.5, sunNdc.y * 0.5 + 0.5);
    u.uSunVisible.value = graphics.volumetricLight ? sunVis : 0;
    u.uSunColor.value.copy(sunColor);
    u.uEnableSSAO.value = graphics.ssao ? 1 : 0;
    u.uEnableVolumetric.value = graphics.volumetricLight ? 1 : 0;
    u.uEnableBloom.value = graphics.bloom ? 1 : 0;
    u.uEnableMotionBlur.value = graphics.motionBlur ? 1 : 0;
    u.uEnableColorGrade.value = graphics.colorGrade ? 1 : 0;
    u.uMotionStrength.value = graphics.motionBlur ? THREE.MathUtils.clamp(speedNorm * graphics.motionBlurStrength, 0, 1.5) : 0;
    u.uYawBlur.value = graphics.motionBlur ? THREE.MathUtils.clamp(yawRate * 0.35 * graphics.motionBlurStrength, -1, 1) : 0;
    u.uRainIntensity.value = weather ? weather.rainIntensity : 0;
    u.uTime.value = elapsed;

    if (!weather) {
      u.uExposure.value = 1.18;
      u.uLift.value.set(-0.004, 0.0, 0.008);
      u.uGamma.value.set(1.02, 1.02, 1.03);
      u.uGain.value.set(1.04, 1.03, 1.05);
      u.uSaturation.value = 1.12;
      u.uContrast.value = 1.1;
    } else if (weather.sunElevation < 0.02) {
      u.uExposure.value = 1.28;
      u.uLift.value.set(-0.006, 0.004, 0.018);
      u.uGamma.value.set(1.02, 1.03, 1.05);
      u.uGain.value.set(1.06, 1.02, 0.98);
      u.uSaturation.value = 1.14;
      u.uContrast.value = 1.11;
    } else if (weather.rainIntensity > 0.25) {
      u.uExposure.value = 1.14;
      u.uLift.value.set(-0.005, 0.0, 0.014);
      u.uGamma.value.set(1.0, 1.01, 1.04);
      u.uGain.value.set(0.98, 1.0, 1.06);
      u.uSaturation.value = 0.96;
      u.uContrast.value = 1.1;
    } else if (weather.sunElevation < 0.26) {
      u.uExposure.value = 1.08;
      u.uLift.value.set(0.01, 0.002, -0.008);
      u.uGamma.value.set(1.04, 1.01, 0.96);
      u.uGain.value.set(1.09, 1.02, 0.93);
      u.uSaturation.value = 1.16;
      u.uContrast.value = 1.09;
    } else {
      u.uExposure.value = 0.98;
      u.uLift.value.set(0.0, 0.0, 0.004);
      u.uGamma.value.set(1.01, 1.01, 1.0);
      u.uGain.value.set(1.02, 1.01, 1.0);
      u.uSaturation.value = 1.1;
      u.uContrast.value = 1.06;
    }

    this.quadMesh.material = this.gradeMat;
    this.renderer.setRenderTarget(this.gradeRT);
    this.renderer.render(this.quadScene, this.quadCam);

    // 5. FXAA 3.11 Anti-Aliased Final Present
    this.quadMesh.material = this.fxaaMat;
    this.fxaaMat.uniforms.tInput.value = this.gradeRT.texture;
    this.renderer.setRenderTarget(prevTarget);
    if (viewport) {
      this.renderer.setScissorTest(true);
      this.renderer.setViewport(viewport.x, viewport.y, viewport.w, viewport.h);
      this.renderer.setScissor(viewport.x, viewport.y, viewport.w, viewport.h);
      this.renderer.render(this.quadScene, this.quadCam);
      this.renderer.setScissorTest(false);
    } else {
      this.renderer.render(this.quadScene, this.quadCam);
    }
  }

  public dispose(): void {
    this.sceneRT.dispose();
    this.bloomRT1.dispose();
    this.bloomRT2.dispose();
    this.gradeRT.dispose();
    this.bloomExtractMat.dispose();
    this.bloomBlurMat.dispose();
    this.gradeMat.dispose();
    this.fxaaMat.dispose();
    this.quadMesh.geometry.dispose();
  }
}
