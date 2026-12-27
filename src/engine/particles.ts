// High-Density GPU Particle Systems:
// Titanium Plank Sparks, Tire Smoke, Rooster-Tail Wet Spray, Gravel Dust, Exhaust Backfire, 3D Rain Streaks
import * as THREE from 'three';

interface ParticlePool {
  max: number;
  cursor: number;
  pos: Float32Array;
  vel: Float32Array;
  life: Float32Array;
  maxLife: Float32Array;
  size: Float32Array;
  col: Float32Array;
  geo: THREE.BufferGeometry;
  points: THREE.Points;
  gravity: number;
  drag: number;
  grow: number;
}

function makeSoftCircleTexture(inner: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

export class ParticleSystem {
  public group = new THREE.Group();
  private sparks: ParticlePool;
  private smoke: ParticlePool;
  private spray: ParticlePool;
  private rainLines: THREE.LineSegments;
  private rainPos: Float32Array;
  private rainVel: Float32Array;
  private rainCount = 1800;

  constructor() {
    this.sparks = this.createPool(900, 14, makeSoftCircleTexture('rgba(255,245,190,1)', 'rgba(255,140,30,0.85)'), true, -19.5, 0.96, -0.35);
    this.smoke = this.createPool(700, 18, makeSoftCircleTexture('rgba(235,238,242,0.75)', 'rgba(180,188,198,0.28)'), false, 1.4, 0.92, 2.2);
    this.spray = this.createPool(1100, 16, makeSoftCircleTexture('rgba(220,235,250,0.68)', 'rgba(165,190,215,0.2)'), false, -5.2, 0.9, 2.8);

    this.group.add(this.sparks.points, this.smoke.points, this.spray.points);

    // 3D slanted rain streaks volume locked around camera
    this.rainPos = new Float32Array(this.rainCount * 6);
    this.rainVel = new Float32Array(this.rainCount);
    for (let i = 0; i < this.rainCount; i++) {
      const rx = (Math.random() - 0.5) * 85;
      const ry = Math.random() * 34;
      const rz = (Math.random() - 0.5) * 85;
      this.rainPos[i * 6] = rx;
      this.rainPos[i * 6 + 1] = ry;
      this.rainPos[i * 6 + 2] = rz;
      this.rainPos[i * 6 + 3] = rx;
      this.rainPos[i * 6 + 4] = ry - 1.4;
      this.rainPos[i * 6 + 5] = rz;
      this.rainVel[i] = 28 + Math.random() * 14;
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    const rMat = new THREE.LineBasicMaterial({
      color: 0xcfe2ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.rainLines = new THREE.LineSegments(rGeo, rMat);
    this.rainLines.frustumCulled = false;
    this.group.add(this.rainLines);
  }

  private createPool(
    max: number,
    baseSize: number,
    map: THREE.Texture,
    additive: boolean,
    gravity: number,
    drag: number,
    grow: number
  ): ParticlePool {
    const pos = new Float32Array(max * 3);
    const vel = new Float32Array(max * 3);
    const life = new Float32Array(max);
    const maxLife = new Float32Array(max);
    const size = new Float32Array(max);
    const col = new Float32Array(max * 3);

    for (let i = 0; i < max; i++) {
      pos[i * 3 + 1] = -9999;
      life[i] = 0;
      maxLife[i] = 1;
      size[i] = baseSize;
      col[i * 3] = 1;
      col[i * 3 + 1] = 1;
      col[i * 3 + 2] = 1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uMap: { value: map },
        uScale: { value: 420 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        varying vec3 vColor;
        uniform float uScale;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 1.0), 1.0, 96.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          if (tex.a < 0.02) discard;
          gl_FragColor = vec4(vColor * tex.rgb, tex.a);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;

    return { max, cursor: 0, pos, vel, life, maxLife, size, col, geo, points, gravity, drag, grow };
  }

  private emit(
    pool: ParticlePool,
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    lifeSec: number,
    sizeVal: number,
    r: number,
    g: number,
    b: number
  ): void {
    const i = pool.cursor;
    pool.cursor = (pool.cursor + 1) % pool.max;
    pool.pos[i * 3] = x;
    pool.pos[i * 3 + 1] = y;
    pool.pos[i * 3 + 2] = z;
    pool.vel[i * 3] = vx;
    pool.vel[i * 3 + 1] = vy;
    pool.vel[i * 3 + 2] = vz;
    pool.life[i] = lifeSec;
    pool.maxLife[i] = lifeSec;
    pool.size[i] = sizeVal;
    pool.col[i * 3] = r;
    pool.col[i * 3 + 1] = g;
    pool.col[i * 3 + 2] = b;
  }

  public emitSparks(pos: THREE.Vector3, carVel: THREE.Vector3, count: number): void {
    for (let i = 0; i < count; i++) {
      const spread = 5.5;
      this.emit(
        this.sparks,
        pos.x + (Math.random() - 0.5) * 0.5,
        pos.y + 0.08,
        pos.z + (Math.random() - 0.5) * 0.5,
        carVel.x * 0.45 + (Math.random() - 0.5) * spread,
        1.8 + Math.random() * 4.4,
        carVel.z * 0.45 + (Math.random() - 0.5) * spread,
        0.18 + Math.random() * 0.34,
        0.22 + Math.random() * 0.24,
        1.4 + Math.random() * 0.5,
        0.85 + Math.random() * 0.35,
        0.2 + Math.random() * 0.15
      );
    }
  }

  public emitBackfire(pos: THREE.Vector3, backDir: THREE.Vector3): void {
    for (let i = 0; i < 6; i++) {
      this.emit(
        this.sparks,
        pos.x,
        pos.y,
        pos.z,
        backDir.x * (6 + Math.random() * 8) + (Math.random() - 0.5) * 1.6,
        backDir.y * 2 + Math.random() * 1.2,
        backDir.z * (6 + Math.random() * 8) + (Math.random() - 0.5) * 1.6,
        0.09 + Math.random() * 0.07,
        0.38,
        1.4,
        0.65,
        0.18
      );
    }
  }

  public emitSmoke(pos: THREE.Vector3, intensity: number, tint = 0.88): void {
    const n = Math.min(4, Math.ceil(intensity * 2.5));
    for (let i = 0; i < n; i++) {
      this.emit(
        this.smoke,
        pos.x + (Math.random() - 0.5) * 0.4,
        pos.y + 0.12,
        pos.z + (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 1.8,
        0.8 + Math.random() * 1.2,
        (Math.random() - 0.5) * 1.8,
        0.55 + Math.random() * 0.55,
        0.75 + Math.random() * 0.55,
        tint,
        tint,
        tint + 0.03
      );
    }
  }

  public emitGravel(pos: THREE.Vector3, carVel: THREE.Vector3): void {
    this.emit(
      this.smoke,
      pos.x + (Math.random() - 0.5) * 0.5,
      pos.y + 0.15,
      pos.z + (Math.random() - 0.5) * 0.5,
      carVel.x * 0.25 + (Math.random() - 0.5) * 3,
      1.6 + Math.random() * 2.5,
      carVel.z * 0.25 + (Math.random() - 0.5) * 3,
      0.5 + Math.random() * 0.45,
      0.95 + Math.random() * 0.65,
      0.74,
      0.64,
      0.48
    );
  }

  public emitSpray(pos: THREE.Vector3, carVel: THREE.Vector3, wetness: number): void {
    const count = wetness > 0.55 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      this.emit(
        this.spray,
        pos.x + (Math.random() - 0.5) * 0.65,
        pos.y + 0.22 + Math.random() * 0.18,
        pos.z + (Math.random() - 0.5) * 0.65,
        carVel.x * 0.35 + (Math.random() - 0.5) * 2.4,
        1.8 + Math.random() * 3.8 * wetness,
        carVel.z * 0.35 + (Math.random() - 0.5) * 2.4,
        0.38 + Math.random() * 0.32,
        0.95 + wetness * 0.85,
        0.78,
        0.84,
        0.92
      );
    }
  }

  private stepPool(pool: ParticlePool, dt: number): void {
    const damp = Math.pow(pool.drag, dt * 60);
    for (let i = 0; i < pool.max; i++) {
      if (pool.life[i] <= 0) continue;
      pool.life[i] -= dt;
      if (pool.life[i] <= 0) {
        pool.pos[i * 3 + 1] = -9999;
        continue;
      }
      pool.vel[i * 3] *= damp;
      pool.vel[i * 3 + 1] = pool.vel[i * 3 + 1] * damp + pool.gravity * dt;
      pool.vel[i * 3 + 2] *= damp;
      pool.pos[i * 3] += pool.vel[i * 3] * dt;
      pool.pos[i * 3 + 1] += pool.vel[i * 3 + 1] * dt;
      pool.pos[i * 3 + 2] += pool.vel[i * 3 + 2] * dt;
      pool.size[i] = Math.max(0.05, pool.size[i] + pool.grow * dt);
      // Fade color intensity softly toward zero as particle expires
      const f = Math.max(0, pool.life[i] / pool.maxLife[i]);
      if (pool === this.sparks) {
        pool.col[i * 3] = Math.min(2.0, 1.8 * f);
        pool.col[i * 3 + 1] = Math.min(1.4, 1.05 * f * f);
        pool.col[i * 3 + 2] = 0.25 * f * f;
      } else {
        const s = 0.9 + (1 - f) * 0.1;
        pool.col[i * 3] *= 1 - dt * 1.1;
        pool.col[i * 3 + 1] *= 1 - dt * 1.1;
        pool.col[i * 3 + 2] *= 1 - dt * 1.1;
        void s;
      }
    }
    (pool.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (pool.geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    (pool.geo.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
  }

  public update(
    dt: number,
    enabled: boolean,
    cameraPos: THREE.Vector3,
    rainIntensity: number,
    windSpeed: number,
    windAngle: number
  ): void {
    this.group.visible = enabled;
    if (!enabled) return;

    this.stepPool(this.sparks, dt);
    this.stepPool(this.smoke, dt);
    this.stepPool(this.spray, dt);

    const rMat = this.rainLines.material as THREE.LineBasicMaterial;
    rMat.opacity = Math.min(0.55, rainIntensity * 0.58);
    this.rainLines.visible = rainIntensity > 0.03;

    if (this.rainLines.visible) {
      const wx = Math.cos(windAngle) * windSpeed * 0.45;
      const wz = Math.sin(windAngle) * windSpeed * 0.45;
      const activeCount = Math.floor(this.rainCount * Math.min(1, rainIntensity * 1.15));
      for (let i = 0; i < this.rainCount; i++) {
        const bi = i * 6;
        if (i >= activeCount) {
          this.rainPos[bi + 1] = -9999;
          this.rainPos[bi + 4] = -9999;
          continue;
        }
        let x = this.rainPos[bi] + wx * dt;
        let y = this.rainPos[bi + 1] - this.rainVel[i] * dt;
        let z = this.rainPos[bi + 2] + wz * dt;

        if (y < cameraPos.y - 6 || Math.abs(x - cameraPos.x) > 45 || Math.abs(z - cameraPos.z) > 45) {
          x = cameraPos.x + (Math.random() - 0.5) * 84;
          y = cameraPos.y + 18 + Math.random() * 20;
          z = cameraPos.z + (Math.random() - 0.5) * 84;
        }
        const streakLen = 1.15 + rainIntensity * 1.25;
        this.rainPos[bi] = x;
        this.rainPos[bi + 1] = y;
        this.rainPos[bi + 2] = z;
        this.rainPos[bi + 3] = x - wx * 0.045;
        this.rainPos[bi + 4] = y - streakLen;
        this.rainPos[bi + 5] = z - wz * 0.045;
      }
      (this.rainLines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  public dispose(): void {
    this.sparks.geo.dispose();
    this.smoke.geo.dispose();
    this.spray.geo.dispose();
    this.rainLines.geometry.dispose();
  }
}
