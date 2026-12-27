// Deterministic CPU procedural noise library: Value, Gradient/Perlin, FBM, Ridged, Worley
export class ProceduralNoise {
  private perm: Uint8Array;

  constructor(seed = 1337) {
    this.perm = new Uint8Array(512);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    let s = seed >>> 0;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = p[i];
      p[i] = p[j];
      p[j] = tmp;
    }
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
  }

  private static fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private static lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  private static grad2(hash: number, x: number, y: number): number {
    switch (hash & 7) {
      case 0: return x + y;
      case 1: return -x + y;
      case 2: return x - y;
      case 3: return -x - y;
      case 4: return x;
      case 5: return -x;
      case 6: return y;
      default: return -y;
    }
  }

  perlin2(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = ProceduralNoise.fade(xf);
    const v = ProceduralNoise.fade(yf);

    const aa = this.perm[this.perm[X] + Y];
    const ab = this.perm[this.perm[X] + Y + 1];
    const ba = this.perm[this.perm[X + 1] + Y];
    const bb = this.perm[this.perm[X + 1] + Y + 1];

    const x1 = ProceduralNoise.lerp(
      ProceduralNoise.grad2(aa, xf, yf),
      ProceduralNoise.grad2(ba, xf - 1, yf),
      u
    );
    const x2 = ProceduralNoise.lerp(
      ProceduralNoise.grad2(ab, xf, yf - 1),
      ProceduralNoise.grad2(bb, xf - 1, yf - 1),
      u
    );
    return ProceduralNoise.lerp(x1, x2, v) * 0.7071; // [-1, 1] approx
  }

  tileablePerlin2(x: number, y: number, periodX: number, periodY: number): number {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const xf = x - ix;
    const yf = y - iy;
    const u = ProceduralNoise.fade(xf);
    const v = ProceduralNoise.fade(yf);

    const wrap = (n: number, p: number) => ((n % p) + p) % p;
    const x0 = wrap(ix, periodX) & 255;
    const x1 = wrap(ix + 1, periodX) & 255;
    const y0 = wrap(iy, periodY) & 255;
    const y1 = wrap(iy + 1, periodY) & 255;

    const aa = this.perm[this.perm[x0] + y0];
    const ab = this.perm[this.perm[x0] + y1];
    const ba = this.perm[this.perm[x1] + y0];
    const bb = this.perm[this.perm[x1] + y1];

    const n1 = ProceduralNoise.lerp(
      ProceduralNoise.grad2(aa, xf, yf),
      ProceduralNoise.grad2(ba, xf - 1, yf),
      u
    );
    const n2 = ProceduralNoise.lerp(
      ProceduralNoise.grad2(ab, xf, yf - 1),
      ProceduralNoise.grad2(bb, xf - 1, yf - 1),
      u
    );
    return ProceduralNoise.lerp(n1, n2, v) * 0.7071;
  }

  fbm2(x: number, y: number, octaves = 5, lacunarity = 2.0, gain = 0.5): number {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * this.perlin2(x * freq, y * freq);
      norm += amp;
      freq *= lacunarity;
      amp *= gain;
    }
    return sum / norm; // [-1, 1]
  }

  tileableFbm2(u: number, v: number, basePeriod = 4, octaves = 5): number {
    let sum = 0;
    let amp = 0.5;
    let freq = basePeriod;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * this.tileablePerlin2(u * freq, v * freq, freq, freq);
      norm += amp;
      freq *= 2;
      amp *= 0.5;
    }
    return (sum / norm) * 0.5 + 0.5; // [0, 1]
  }

  tileableWorley2(u: number, v: number, cells = 8): number {
    const px = u * cells;
    const py = v * cells;
    const ix = Math.floor(px);
    const iy = Math.floor(py);
    let minD = 999;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const cx = ((ix + dx) % cells + cells) % cells;
        const cy = ((iy + dy) % cells + cells) % cells;
        const h1 = this.perm[(this.perm[cx & 255] + (cy & 255)) & 255] / 255;
        const h2 = this.perm[(this.perm[(cx + 37) & 255] + ((cy + 91) & 255)) & 255] / 255;
        const fx = ix + dx + 0.1 + h1 * 0.8;
        const fy = iy + dy + 0.1 + h2 * 0.8;
        const d = Math.hypot(px - fx, py - fy);
        if (d < minD) minD = d;
      }
    }
    return Math.min(1, minD);
  }

  hash2(x: number, y: number): number {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}
