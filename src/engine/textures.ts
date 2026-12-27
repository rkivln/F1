import * as THREE from 'three';
import { ProceduralNoise, clamp } from './noise';

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  aoMap: THREE.CanvasTexture;
}

export interface TextureLibrary {
  asphalt: PBRTextureSet;
  carbon: PBRTextureSet;
  forgedCarbon: PBRTextureSet;
  grass: PBRTextureSet;
  gravel: PBRTextureSet;
  kerbRedWhite: THREE.CanvasTexture;
  barrierTecpro: THREE.CanvasTexture;
  armcoNormal: THREE.CanvasTexture;
  catchFence: THREE.CanvasTexture;
  leafCluster: THREE.CanvasTexture;
  crowdBleachers: THREE.CanvasTexture;
  tireTreadNormal: THREE.CanvasTexture;
  concrete: PBRTextureSet;
  showroomRoughness: THREE.CanvasTexture;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalizeTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1, srgb = false): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Convert scalar heightfield Float32Array into tangent-space normal map canvas
function heightToNormalCanvas(height: Float32Array, size: number, strength = 2.8): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(size);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const at = (x: number, y: number) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);
      const idx = (y * size + x) * 4;
      d[idx] = clamp(Math.round((nx * inv * 0.5 + 0.5) * 255), 0, 255);
      d[idx + 1] = clamp(Math.round((ny * inv * 0.5 + 0.5) * 255), 0, 255);
      d[idx + 2] = clamp(Math.round((nz * inv * 0.5 + 0.5) * 255), 0, 255);
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function generateAsphalt(size = 512): PBRTextureSet {
  const noise = new ProceduralNoise(2026);
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const iAlb = ctxAlb.createImageData(size, size);
  const iRgh = ctxRgh.createImageData(size, size);
  const iAo = ctxAo.createImageData(size, size);
  const h = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const fbm = noise.tileableFbm2(u, v, 4, 4);
      const agg = noise.tileableWorley2(u, v, 36);
      const fine = noise.hash2(x * 1.13, y * 1.71);
      const grit = 1.0 - agg;
      const height = fbm * 0.35 + grit * 0.42 + fine * 0.23;
      h[y * size + x] = height;

      // Rich charcoal-granite tarmac with bright quartz aggregate flecks
      const sparkle = fine > 0.962 ? 42 : 0;
      const lum = clamp(Math.round(52 + fbm * 24 + grit * 26 + fine * 14 + sparkle), 30, 172);
      const warm = fine > 0.85 ? 3 : 0;
      const idx = (y * size + x) * 4;
      iAlb.data[idx] = clamp(lum + warm, 0, 255);
      iAlb.data[idx + 1] = lum;
      iAlb.data[idx + 2] = clamp(lum + 3, 0, 255);
      iAlb.data[idx + 3] = 255;

      // Roughness map: polished aggregate peaks (lower roughness), pitted matrix (higher)
      const rVal = clamp(Math.round((0.88 - grit * 0.24 - (sparkle > 0 ? 0.2 : 0) + (fbm - 0.5) * 0.16) * 255), 80, 245);
      iRgh.data[idx] = rVal;
      iRgh.data[idx + 1] = rVal;
      iRgh.data[idx + 2] = rVal;
      iRgh.data[idx + 3] = 255;

      // AO map: dark micro-crevices between asphalt aggregate
      const aoVal = clamp(Math.round((0.68 + height * 0.36) * 255), 115, 255);
      iAo.data[idx] = aoVal;
      iAo.data[idx + 1] = aoVal;
      iAo.data[idx + 2] = aoVal;
      iAo.data[idx + 3] = 255;
    }
  }

  ctxAlb.putImageData(iAlb, 0, 0);
  ctxRgh.putImageData(iRgh, 0, 0);
  ctxAo.putImageData(iAo, 0, 0);
  const cNrm = heightToNormalCanvas(h, size, 3.6);

  return {
    map: finalizeTexture(cAlb, 1, 1, true),
    normalMap: finalizeTexture(cNrm, 1, 1, false),
    roughnessMap: finalizeTexture(cRgh, 1, 1, false),
    aoMap: finalizeTexture(cAo, 1, 1, false),
  };
}

function generateCarbonWeave(size = 256): PBRTextureSet {
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const iAlb = ctxAlb.createImageData(size, size);
  const iRgh = ctxRgh.createImageData(size, size);
  const iAo = ctxAo.createImageData(size, size);
  const h = new Float32Array(size * size);

  const cell = 16; // 2x2 twill weave
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / cell);
      const gy = Math.floor(y / cell);
      const lx = (x % cell) / cell;
      const ly = (y % cell) / cell;
      const isWarp = ((gx + gy) % 4) < 2;
      const dome = isWarp
        ? Math.sin(lx * Math.PI) * (0.8 + 0.2 * Math.sin(ly * Math.PI))
        : Math.sin(ly * Math.PI) * (0.8 + 0.2 * Math.sin(lx * Math.PI));
      const strandNoise = isWarp ? Math.sin(ly * Math.PI * 6) * 0.08 : Math.sin(lx * Math.PI * 6) * 0.08;
      const height = clamp(dome + strandNoise, 0, 1);
      h[y * size + x] = height;

      const shade = isWarp ? 26 + height * 46 : 16 + height * 28;
      const idx = (y * size + x) * 4;
      iAlb.data[idx] = shade;
      iAlb.data[idx + 1] = shade + 1;
      iAlb.data[idx + 2] = shade + 4;
      iAlb.data[idx + 3] = 255;

      const rVal = clamp(Math.round((isWarp ? 0.24 : 0.42) * 255 + (1 - height) * 45), 40, 200);
      iRgh.data[idx] = rVal;
      iRgh.data[idx + 1] = rVal;
      iRgh.data[idx + 2] = rVal;
      iRgh.data[idx + 3] = 255;

      const aoVal = clamp(Math.round((0.55 + height * 0.45) * 255), 110, 255);
      iAo.data[idx] = aoVal;
      iAo.data[idx + 1] = aoVal;
      iAo.data[idx + 2] = aoVal;
      iAo.data[idx + 3] = 255;
    }
  }
  ctxAlb.putImageData(iAlb, 0, 0);
  ctxRgh.putImageData(iRgh, 0, 0);
  ctxAo.putImageData(iAo, 0, 0);
  return {
    map: finalizeTexture(cAlb, 4, 4, true),
    normalMap: finalizeTexture(heightToNormalCanvas(h, size, 2.4), 4, 4, false),
    roughnessMap: finalizeTexture(cRgh, 4, 4, false),
    aoMap: finalizeTexture(cAo, 4, 4, false),
  };
}

function generateForgedCarbon(size = 256): PBRTextureSet {
  const noise = new ProceduralNoise(777);
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const h = new Float32Array(size * size);

  ctxAlb.fillStyle = '#14161a';
  ctxAlb.fillRect(0, 0, size, size);
  ctxRgh.fillStyle = '#484848';
  ctxRgh.fillRect(0, 0, size, size);
  ctxAo.fillStyle = '#d0d0d0';
  ctxAo.fillRect(0, 0, size, size);

  // Scatter sharp chopped carbon tow flakes
  for (let i = 0; i < 420; i++) {
    const cx = noise.hash2(i, 1.2) * size;
    const cy = noise.hash2(i, 3.7) * size;
    const w = 10 + noise.hash2(i, 5.1) * 26;
    const ht = 5 + noise.hash2(i, 7.9) * 14;
    const ang = noise.hash2(i, 9.4) * Math.PI * 2;
    const tone = Math.round(14 + noise.hash2(i, 11.3) * 58);
    const rgh = Math.round(32 + noise.hash2(i, 13.7) * 120);
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (Math.abs(cx + ox - size / 2) > size * 0.72 || Math.abs(cy + oy - size / 2) > size * 0.72) continue;
        ctxAlb.save();
        ctxAlb.translate(cx + ox, cy + oy);
        ctxAlb.rotate(ang);
        ctxAlb.fillStyle = `rgb(${tone},${tone + 2},${tone + 6})`;
        ctxAlb.fillRect(-w / 2, -ht / 2, w, ht);
        ctxAlb.restore();

        ctxRgh.save();
        ctxRgh.translate(cx + ox, cy + oy);
        ctxRgh.rotate(ang);
        ctxRgh.fillStyle = `rgb(${rgh},${rgh},${rgh})`;
        ctxRgh.fillRect(-w / 2, -ht / 2, w, ht);
        ctxRgh.restore();
      }
    }
  }
  const albData = ctxAlb.getImageData(0, 0, size, size).data;
  for (let i = 0; i < size * size; i++) {
    h[i] = albData[i * 4] / 255;
  }
  return {
    map: finalizeTexture(cAlb, 3, 3, true),
    normalMap: finalizeTexture(heightToNormalCanvas(h, size, 1.8), 3, 3, false),
    roughnessMap: finalizeTexture(cRgh, 3, 3, false),
    aoMap: finalizeTexture(cAo, 3, 3, false),
  };
}

function generateGrass(size = 512): PBRTextureSet {
  const noise = new ProceduralNoise(4242);
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const iAlb = ctxAlb.createImageData(size, size);
  const iRgh = ctxRgh.createImageData(size, size);
  const iAo = ctxAo.createImageData(size, size);
  const h = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const macro = noise.tileableFbm2(u, v, 4, 4);
      const blades = noise.tileableFbm2(u * 2, v * 2, 16, 2);
      const fine = noise.hash2(x * 0.7, y * 1.9);
      const idx = (y * size + x) * 4;
      h[y * size + x] = macro * 0.4 + blades * 0.4 + fine * 0.2;

      const r = clamp(Math.round(34 + macro * 34 + fine * 14), 18, 96);
      const g = clamp(Math.round(68 + macro * 48 + blades * 26 + fine * 12), 40, 145);
      const b = clamp(Math.round(24 + macro * 20 + fine * 8), 14, 62);
      iAlb.data[idx] = r;
      iAlb.data[idx + 1] = g;
      iAlb.data[idx + 2] = b;
      iAlb.data[idx + 3] = 255;

      const rv = clamp(Math.round((0.76 + (1 - blades) * 0.2) * 255), 160, 250);
      iRgh.data[idx] = rv;
      iRgh.data[idx + 1] = rv;
      iRgh.data[idx + 2] = rv;
      iRgh.data[idx + 3] = 255;

      const ao = clamp(Math.round((0.62 + blades * 0.38) * 255), 115, 255);
      iAo.data[idx] = ao;
      iAo.data[idx + 1] = ao;
      iAo.data[idx + 2] = ao;
      iAo.data[idx + 3] = 255;
    }
  }
  ctxAlb.putImageData(iAlb, 0, 0);
  ctxRgh.putImageData(iRgh, 0, 0);
  ctxAo.putImageData(iAo, 0, 0);
  return {
    map: finalizeTexture(cAlb, 42, 42, true),
    normalMap: finalizeTexture(heightToNormalCanvas(h, size, 2.2), 42, 42, false),
    roughnessMap: finalizeTexture(cRgh, 42, 42, false),
    aoMap: finalizeTexture(cAo, 42, 42, false),
  };
}

function generateGravel(size = 256): PBRTextureSet {
  const noise = new ProceduralNoise(9001);
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const iAlb = ctxAlb.createImageData(size, size);
  const iRgh = ctxRgh.createImageData(size, size);
  const iAo = ctxAo.createImageData(size, size);
  const h = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const stones = 1 - noise.tileableWorley2(u, v, 24);
      const sand = noise.tileableFbm2(u, v, 6, 3);
      const fine = noise.hash2(x, y);
      h[y * size + x] = stones * 0.65 + sand * 0.25 + fine * 0.1;

      const idx = (y * size + x) * 4;
      const base = 115 + sand * 46 + stones * 38 + (fine - 0.5) * 26;
      iAlb.data[idx] = clamp(Math.round(base * 1.05), 0, 255);
      iAlb.data[idx + 1] = clamp(Math.round(base * 0.96), 0, 255);
      iAlb.data[idx + 2] = clamp(Math.round(base * 0.8), 0, 255);
      iAlb.data[idx + 3] = 255;

      const rv = clamp(Math.round((0.8 + (1 - stones) * 0.18) * 255), 180, 255);
      iRgh.data[idx] = rv;
      iRgh.data[idx + 1] = rv;
      iRgh.data[idx + 2] = rv;
      iRgh.data[idx + 3] = 255;

      const ao = clamp(Math.round((0.52 + stones * 0.48) * 255), 100, 255);
      iAo.data[idx] = ao;
      iAo.data[idx + 1] = ao;
      iAo.data[idx + 2] = ao;
      iAo.data[idx + 3] = 255;
    }
  }
  ctxAlb.putImageData(iAlb, 0, 0);
  ctxRgh.putImageData(iRgh, 0, 0);
  ctxAo.putImageData(iAo, 0, 0);
  return {
    map: finalizeTexture(cAlb, 1, 1, true),
    normalMap: finalizeTexture(heightToNormalCanvas(h, size, 3.8), 1, 1, false),
    roughnessMap: finalizeTexture(cRgh, 1, 1, false),
    aoMap: finalizeTexture(cAo, 1, 1, false),
  };
}

function generateConcrete(size = 256): PBRTextureSet {
  const noise = new ProceduralNoise(555);
  const [cAlb, ctxAlb] = makeCanvas(size);
  const [cRgh, ctxRgh] = makeCanvas(size);
  const [cAo, ctxAo] = makeCanvas(size);
  const iAlb = ctxAlb.createImageData(size, size);
  const iRgh = ctxRgh.createImageData(size, size);
  const iAo = ctxAo.createImageData(size, size);
  const h = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const fbm = noise.tileableFbm2(x / size, y / size, 4, 4);
      const fine = noise.hash2(x, y);
      const seam = x % 64 < 2 || y % 128 < 2 ? 0.5 : 1.0;
      h[y * size + x] = (fbm * 0.6 + fine * 0.4) * seam;
      const lum = clamp(Math.round((130 + fbm * 42 + fine * 14) * (0.65 + 0.35 * seam)), 45, 220);
      const idx = (y * size + x) * 4;
      iAlb.data[idx] = lum;
      iAlb.data[idx + 1] = lum;
      iAlb.data[idx + 2] = clamp(lum + 3, 0, 255);
      iAlb.data[idx + 3] = 255;

      const rv = clamp(Math.round((0.72 + fbm * 0.22) * 255), 140, 250);
      iRgh.data[idx] = rv;
      iRgh.data[idx + 1] = rv;
      iRgh.data[idx + 2] = rv;
      iRgh.data[idx + 3] = 255;

      const ao = clamp(Math.round(seam * 240 + 15), 100, 255);
      iAo.data[idx] = ao;
      iAo.data[idx + 1] = ao;
      iAo.data[idx + 2] = ao;
      iAo.data[idx + 3] = 255;
    }
  }
  ctxAlb.putImageData(iAlb, 0, 0);
  ctxRgh.putImageData(iRgh, 0, 0);
  ctxAo.putImageData(iAo, 0, 0);
  return {
    map: finalizeTexture(cAlb, 1, 1, true),
    normalMap: finalizeTexture(heightToNormalCanvas(h, size, 2.1), 1, 1, false),
    roughnessMap: finalizeTexture(cRgh, 1, 1, false),
    aoMap: finalizeTexture(cAo, 1, 1, false),
  };
}

function generateKerbTexture(): THREE.CanvasTexture {
  const noise = new ProceduralNoise(321);
  const [c, ctx] = makeCanvas(256);
  for (let y = 0; y < 256; y++) {
    const isRed = Math.floor(y / 64) % 2 === 0;
    for (let x = 0; x < 256; x++) {
      const wear = 0.72 + 0.28 * noise.fbm2(x * 0.05, y * 0.05, 3);
      const ridge = Math.sin((y % 16) / 16 * Math.PI) * 16;
      const scuff = x > 30 && x < 160 ? noise.fbm2(x * 0.1, y * 0.04, 2) * 0.25 : 0;
      const r = isRed ? clamp(Math.round((215 + ridge) * wear - scuff * 85), 40, 255) : clamp(Math.round((228 + ridge) * wear - scuff * 90), 50, 255);
      const g = isRed ? clamp(Math.round((30 + ridge * 0.4) * wear), 10, 120) : clamp(Math.round((230 + ridge) * wear - scuff * 90), 50, 255);
      const b = isRed ? clamp(Math.round((34 + ridge * 0.4) * wear), 10, 120) : clamp(Math.round((224 + ridge) * wear - scuff * 90), 50, 255);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return finalizeTexture(c, 1, 1, true);
}

function generateBarrierTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512);
  ctx.fillStyle = '#e6e8ec';
  ctx.fillRect(0, 0, 512, 512);
  // High-contrast motorsport barrier blocks with subtle sponsors styling
  const bands = ['#dc2626', '#f8fafc', '#18181b', '#f8fafc'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = bands[i];
    ctx.fillRect(i * 128, 0, 128, 512);
  }
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 468, 512, 44);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, 0, 512, 32);
  ctx.fillRect(0, 240, 512, 24);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('APEX', 64, 200);
  ctx.fillText('GP', 320, 200);
  return finalizeTexture(c, 1, 1, true);
}

function generateShowroomRoughness(): THREE.CanvasTexture {
  const noise = new ProceduralNoise(1111);
  const [c, ctx] = makeCanvas(256);
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const fbm = noise.tileableFbm2(x / 256, y / 256, 4, 4);
      const val = clamp(Math.round((0.08 + fbm * 0.24) * 255), 10, 120);
      const idx = (y * 256 + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finalizeTexture(c, 1, 1, false);
}

function generateArmcoNormal(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    // Classic double-corrugated W-beam steel guardrail wave profile
    const wave = Math.sin((y / 256) * Math.PI * 4) * 0.72 + Math.sin((y / 256) * Math.PI * 8) * 0.2;
    const ny = clamp(Math.round((wave * 0.5 + 0.5) * 255), 0, 255);
    for (let x = 0; x < 256; x++) {
      const bolt = (x % 64 > 29 && x % 64 < 35 && (y % 64 > 29 && y % 64 < 35)) ? 210 : 128;
      const idx = (y * 256 + x) * 4;
      img.data[idx] = bolt;
      img.data[idx + 1] = ny;
      img.data[idx + 2] = 240;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finalizeTexture(c, 1, 1, false);
}

function generateCatchFence(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(205,214,224,0.82)';
  ctx.lineWidth = 2.4;
  const step = 16;
  for (let i = -256; i < 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 256);
    ctx.lineTo(i + 256, 0);
    ctx.stroke();
  }
  // Horizontal tension cables
  ctx.strokeStyle = 'rgba(180,190,202,0.9)';
  ctx.lineWidth = 4;
  for (const ry of [32, 96, 160, 224]) {
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(256, ry);
    ctx.stroke();
  }
  return finalizeTexture(c, 1, 1, true);
}

function generateLeafCluster(): THREE.CanvasTexture {
  const noise = new ProceduralNoise(808);
  const [c, ctx] = makeCanvas(512);
  ctx.clearRect(0, 0, 512, 512);
  // Subtle twig skeleton
  ctx.strokeStyle = '#382a1e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(256, 490);
  ctx.quadraticCurveTo(240, 310, 260, 110);
  ctx.stroke();
  for (let b = 0; b < 6; b++) {
    const side = b % 2 === 0 ? -1 : 1;
    const by = 410 - b * 54;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(252, by);
    ctx.quadraticCurveTo(252 + side * 65, by - 35, 252 + side * 130, by - 70);
    ctx.stroke();
  }
  // Paint 190 realistic overlapping serrated deciduous leaves with highlights & shadow depth
  for (let i = 0; i < 190; i++) {
    const ang = noise.hash2(i, 1.3) * Math.PI * 2;
    const rad = Math.sqrt(noise.hash2(i, 3.7)) * 205;
    const x = 256 + Math.cos(ang) * rad * 0.96;
    const y = 248 + Math.sin(ang) * rad * 0.88;
    const lw = 24 + noise.hash2(i, 5.9) * 26;
    const lh = lw * (0.44 + noise.hash2(i, 7.1) * 0.24);
    const rot = ang + (noise.hash2(i, 9.2) - 0.5) * 1.4;
    const shade = noise.hash2(i, 11.4);
    const r = Math.round(28 + shade * 48);
    const g = Math.round(72 + shade * 82);
    const b = Math.round(22 + shade * 28);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.moveTo(-lw * 0.5, 0);
    ctx.quadraticCurveTo(0, -lh, lw * 0.5, 0);
    ctx.quadraticCurveTo(0, lh, -lw * 0.5, 0);
    ctx.fill();
    // Leaf midrib highlight
    ctx.strokeStyle = `rgba(${r + 36},${g + 38},${b + 20},0.48)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-lw * 0.4, 0);
    ctx.lineTo(lw * 0.42, 0);
    ctx.stroke();
    ctx.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function generateCrowdBleachers(): THREE.CanvasTexture {
  const noise = new ProceduralNoise(3030);
  const [c, ctx] = makeCanvas(512);
  ctx.fillStyle = '#181d26';
  ctx.fillRect(0, 0, 512, 512);
  const colors = ['#dc2626', '#f8fafc', '#1e40af', '#f59e0b', '#0f766e', '#111827', '#e5e7eb', '#ff7a00'];
  for (let row = 0; row < 28; row++) {
    const ry = row * 18;
    // Concrete step ledge
    ctx.fillStyle = 'rgba(0,0,0,0.52)';
    ctx.fillRect(0, ry + 14, 512, 4);
    for (let col = 0; col < 64; col++) {
      const h = noise.hash2(col * 3.1, row * 7.7);
      if (h < 0.14) continue; // occasional empty seat
      const cx = col * 8 + 4;
      // Torso / team merch jersey
      ctx.fillStyle = colors[Math.floor(noise.hash2(col, row) * colors.length)];
      ctx.fillRect(cx - 2.6, ry + 6, 5.2, 8);
      // Head
      ctx.fillStyle = h > 0.6 ? '#e2c0a3' : h > 0.35 ? '#b88b68' : '#7c553b';
      ctx.beginPath();
      ctx.arc(cx, ry + 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(c, 3, 1, true);
}

function generateTireTreadNormal(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      // Subtle molded rubber micro-grain + circumferential drainage groove channels
      const groove = (Math.abs(x - 64) < 6 || Math.abs(x - 128) < 7 || Math.abs(x - 192) < 6) ? -0.65 : 0;
      const chevron = Math.sin((x * 0.14 + (x < 128 ? y : -y) * 0.18)) * 0.28;
      const hVal = clamp(Math.round(((groove + chevron) * 0.5 + 0.5) * 255), 0, 255);
      const idx = (y * 256 + x) * 4;
      img.data[idx] = clamp(128 + Math.round(chevron * 55), 0, 255);
      img.data[idx + 1] = hVal;
      img.data[idx + 2] = 240;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finalizeTexture(c, 1, 6, false);
}

let cachedLibrary: TextureLibrary | null = null;

export function getTextureLibrary(): TextureLibrary {
  if (cachedLibrary) return cachedLibrary;
  cachedLibrary = {
    asphalt: generateAsphalt(512),
    carbon: generateCarbonWeave(256),
    forgedCarbon: generateForgedCarbon(256),
    grass: generateGrass(512),
    gravel: generateGravel(256),
    kerbRedWhite: generateKerbTexture(),
    barrierTecpro: generateBarrierTexture(),
    armcoNormal: generateArmcoNormal(),
    catchFence: generateCatchFence(),
    leafCluster: generateLeafCluster(),
    crowdBleachers: generateCrowdBleachers(),
    tireTreadNormal: generateTireTreadNormal(),
    concrete: generateConcrete(256),
    showroomRoughness: generateShowroomRoughness(),
  };
  return cachedLibrary;
}
