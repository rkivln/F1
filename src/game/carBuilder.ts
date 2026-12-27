// Photorealistic Procedural 2026-Spec Formula 1 Car Builder
// Uses continuous parametric Catmull-Rom lofted surfaces, cambered airfoil sweeps,
// LatheGeometry rounded-shoulder tires, TubeGeometry Halo/wishbones/swan-necks,
// 1024px livery graphics with panel seams & cooling louvers, and Metallic Flake + Rain Bead Clearcoat shader!
import * as THREE from 'three';
import type { CarConfig, TireCompound } from '../types';
import { getTextureLibrary } from '../engine/textures';
import { applyAutomotivePaintShader, createSharedCarPaintRefs, type CarPaintShaderRefs } from '../shaders/carPaint.glsl';

export interface BuiltF1Car {
  root: THREE.Group;
  chassis: THREE.Group;
  wheels: THREE.Object3D[];
  frontSteerPivots: THREE.Object3D[];
  brakeDiscMats: THREE.MeshStandardMaterial[];
  drsFlap: THREE.Object3D;
  rainLightMat: THREE.MeshStandardMaterial;
  shiftLedMats: THREE.MeshStandardMaterial[];
  headlightCone: THREE.Mesh;
  paintRefs: CarPaintShaderRefs;
  exhaustPos: THREE.Vector3;
  plankPos: THREE.Vector3;
  updateVisuals: (params: {
    steer: number;
    wheelSpin: number;
    pitch: number;
    roll: number;
    heave: number;
    brakeHeat: number;
    braking: boolean;
    drsOpen: boolean;
    rpmRatio: number;
    rainMode: boolean;
    elapsed: number;
    rainIntensity?: number;
    wetness?: number;
    speed?: number;
  }) => void;
  dispose: () => void;
}

const COMPOUND_COLORS: Record<TireCompound, string> = {
  soft: '#ff2b3a',
  medium: '#facc15',
  hard: '#f1f5f9',
  inter: '#22c55e',
  wet: '#3b82f6',
};

interface SuperEllipseStation {
  z: number;
  cy: number;
  rx: number;
  ryTop: number;
  ryBot: number;
  expTop?: number;
  expBot?: number;
  cx?: number;
  skewX?: number;
}

// Loft smooth superellipse cross-sections along Z with Catmull-Rom longitudinal interpolation
function buildLoftedHull(
  stations: SuperEllipseStation[],
  zSubdivs = 42,
  radialSegs = 28,
  capEnds = true
): THREE.BufferGeometry {
  const numPts = stations.length;
  const evalVal = (arr: number[], tNorm: number) => {
    const f = tNorm * (numPts - 1);
    const i = Math.min(numPts - 2, Math.max(0, Math.floor(f)));
    const lt = f - i;
    const p0 = arr[Math.max(0, i - 1)];
    const p1 = arr[i];
    const p2 = arr[i + 1];
    const p3 = arr[Math.min(numPts - 1, i + 2)];
    const lt2 = lt * lt;
    const lt3 = lt2 * lt;
    return 0.5 * (
      2 * p1 +
      (-p0 + p2) * lt +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * lt2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * lt3
    );
  };

  const zs = stations.map((s) => s.z);
  const cys = stations.map((s) => s.cy);
  const cxs = stations.map((s) => s.cx ?? 0);
  const rxs = stations.map((s) => s.rx);
  const ryTs = stations.map((s) => s.ryTop);
  const ryBs = stations.map((s) => s.ryBot);
  const eTs = stations.map((s) => s.expTop ?? 1.0);
  const eBs = stations.map((s) => s.expBot ?? 1.0);

  const zMin = Math.min(...zs);
  const zMax = Math.max(...zs);
  const zSpan = Math.max(0.01, zMax - zMin);

  const verts: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let zi = 0; zi <= zSubdivs; zi++) {
    const t = zi / zSubdivs;
    const z = evalVal(zs, t);
    const cy = evalVal(cys, t);
    const cx = evalVal(cxs, t);
    const rx = Math.max(0.008, evalVal(rxs, t));
    const ryT = Math.max(0.008, evalVal(ryTs, t));
    const ryB = Math.max(0.008, evalVal(ryBs, t));
    const eT = Math.max(0.35, Math.min(2.6, evalVal(eTs, t)));
    const eB = Math.max(0.35, Math.min(2.6, evalVal(eBs, t)));

    const u = (z - zMin) / zSpan;
    for (let ri = 0; ri <= radialSegs; ri++) {
      const phi = (ri / radialSegs) * Math.PI * 2;
      const ca = Math.cos(phi);
      const sa = Math.sin(phi);
      const e = sa >= 0 ? eT : eB;
      const x = cx + Math.sign(ca) * Math.pow(Math.abs(ca), e) * rx;
      const y = cy + Math.sign(sa) * Math.pow(Math.abs(sa), e) * (sa >= 0 ? ryT : ryB);
      verts.push(x, y, z);
      // Clean side-projected UV so livery graphics wrap organically along the hull
      uvs.push(u, sa * 0.5 + 0.5);
    }
  }

  const stride = radialSegs + 1;
  for (let zi = 0; zi < zSubdivs; zi++) {
    for (let ri = 0; ri < radialSegs; ri++) {
      const a = zi * stride + ri;
      const b = a + 1;
      const c = (zi + 1) * stride + ri;
      const d = c + 1;
      // Cross product (b-a) x (c-a) faces strictly OUTWARD along surface normal
      indices.push(a, b, c, b, d, c);
    }
  }

  if (capEnds) {
    // Front cap (-Z outward)
    const fCenterIdx = verts.length / 3;
    const f = stations[0];
    verts.push(f.cx ?? 0, f.cy, f.z);
    uvs.push(0, 0.5);
    for (let ri = 0; ri < radialSegs; ri++) {
      indices.push(fCenterIdx, ri + 1, ri);
    }
    // Rear cap (+Z outward)
    const rCenterIdx = verts.length / 3;
    const r = stations[numPts - 1];
    const baseR = zSubdivs * stride;
    verts.push(r.cx ?? 0, r.cy, r.z);
    uvs.push(1, 0.5);
    for (let ri = 0; ri < radialSegs; ri++) {
      indices.push(rCenterIdx, baseR + ri, baseR + ri + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Generate curved, twisted, cambered multi-element wing airfoil swept across X
function buildSweptAirfoil(
  span: number,
  chord: number,
  thickness: number,
  camber: number,
  sweepZ: number,
  gullY: number,
  twist: number,
  segX = 24
): THREE.BufferGeometry {
  // Closed NACA-like airfoil profile points
  const profPts = 14;
  const profile: Array<[number, number]> = [];
  for (let i = 0; i <= profPts; i++) {
    const t = i / profPts; // 0 (LE) -> 1 (TE) upper
    const x = t - 0.5;
    const yt = 5 * thickness * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
    const yc = camber * Math.sin(t * Math.PI);
    profile.push([x * chord, yc + yt]);
  }
  for (let i = profPts - 1; i >= 1; i--) {
    const t = i / profPts;
    const x = t - 0.5;
    const yt = 5 * thickness * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
    const yc = camber * Math.sin(t * Math.PI);
    profile.push([x * chord, yc - yt * 0.72]);
  }

  const pLen = profile.length;
  const verts: number[] = [];
  const uvs: number[] = [];
  const idxs: number[] = [];

  for (let xi = 0; xi <= segX; xi++) {
    const u = xi / segX;
    const nx = u * 2 - 1; // -1..1
    const absNx = Math.abs(nx);
    const px = nx * (span * 0.5);
    const pzOff = Math.pow(absNx, 1.8) * sweepZ;
    const pyOff = Math.sin(absNx * Math.PI * 0.85) * gullY;
    const localChordScale = 1 - absNx * 0.14;
    const locTwist = twist * (0.65 + 0.35 * absNx);
    const ct = Math.cos(locTwist);
    const st = Math.sin(locTwist);

    for (let pi = 0; pi <= pLen; pi++) {
      const [lc, ly] = profile[pi % pLen];
      const sc = lc * localChordScale;
      const sy = ly * localChordScale;
      const rz = sc * ct - sy * st;
      const ry = sc * st + sy * ct;
      verts.push(px, pyOff + ry, pzOff + rz);
      uvs.push(u, pi / pLen);
    }
  }

  const stride = pLen + 1;
  for (let xi = 0; xi < segX; xi++) {
    for (let pi = 0; pi < pLen; pi++) {
      const a = xi * stride + pi;
      const b = a + 1;
      const c = (xi + 1) * stride + pi;
      const d = c + 1;
      idxs.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idxs);
  geo.computeVertexNormals();
  return geo;
}

// High-Resolution 1024x1024 Automotive Livery Texture with carbon edge fade, cooling louvers, panel seams & rivets!
function createLiveryTexture(cfg: CarConfig): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  // Rich metallic base gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1024);
  bg.addColorStop(0, cfg.primaryColor);
  bg.addColorStop(0.62, cfg.primaryColor);
  bg.addColorStop(1, cfg.secondaryColor);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle exposed carbon lower floor fade (modern weight-saving F1 aero livery!)
  const carbonFade = ctx.createLinearGradient(0, 0, 0, 320);
  carbonFade.addColorStop(0, 'rgba(12,14,18,0.95)');
  carbonFade.addColorStop(0.7, 'rgba(16,18,22,0.82)');
  carbonFade.addColorStop(1, 'rgba(16,18,22,0)');
  ctx.fillStyle = carbonFade;
  ctx.fillRect(0, 740, 1024, 284);

  // Dramatic swooping aerodynamic livery ribbon
  ctx.fillStyle = cfg.secondaryColor;
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.bezierCurveTo(260, 420, 580, 680, 1024, 260);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.closePath();
  ctx.fill();

  // Sharp dual pinstripe accents
  ctx.strokeStyle = cfg.accentColor;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(0, 535);
  ctx.bezierCurveTo(260, 395, 580, 655, 1024, 235);
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.beginPath();
  ctx.moveTo(0, 505);
  ctx.bezierCurveTo(260, 365, 580, 625, 1024, 205);
  ctx.stroke();

  // Molded carbon cooling louver gills along sidepod shoulder
  ctx.fillStyle = 'rgba(5,6,8,0.85)';
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.translate(490 + i * 32, 340);
    ctx.rotate(-0.38);
    ctx.fillRect(0, 0, 12, 86);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(12, 0, 3, 86);
    ctx.fillStyle = 'rgba(5,6,8,0.85)';
    ctx.restore();
  }

  // Realistic body panel seams & micro Dzuz fasteners
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(310, 0); ctx.lineTo(310, 1024);
  ctx.moveTo(640, 0); ctx.lineTo(640, 1024);
  ctx.moveTo(0, 290); ctx.lineTo(1024, 290);
  ctx.stroke();

  ctx.fillStyle = 'rgba(220,225,235,0.48)';
  for (let y = 120; y < 900; y += 90) {
    ctx.beginPath();
    ctx.arc(322, y, 2.5, 0, Math.PI * 2);
    ctx.arc(628, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // High-contrast racing decals & sponsor-style typography
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = 'italic 900 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText((cfg.teamName || 'APEX').toUpperCase().slice(0, 9), 500, 520);

  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '700 24px monospace';
  ctx.fillText('V6 TURBO HYBRID  •  AERO LABS', 500, 560);

  // Driver Racing Number on Nose & Engine Cover
  ctx.fillStyle = cfg.accentColor;
  ctx.font = 'italic 900 132px sans-serif';
  ctx.fillText(String(cfg.number ?? 7), 205, 320);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 900 120px sans-serif';
  ctx.fillText(String(cfg.number ?? 7), 780, 240);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createTireSidewallTexture(compound: TireCompound): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, 512, 512);

  // Molded rubber concentric sheen
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(256, 256, 232, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(256, 256, 178, 0, Math.PI * 2); ctx.stroke();

  // Official curved Pirelli-style compound stripe
  const stripe = COMPOUND_COLORS[compound];
  ctx.strokeStyle = stripe;
  ctx.lineWidth = 18;
  ctx.setLineDash([150, 52]);
  ctx.beginPath();
  ctx.arc(256, 256, 206, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crisp molded sidewall lettering arcs
  ctx.fillStyle = stripe;
  ctx.font = 'italic 800 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('P ZERO', 256, 56);
  ctx.fillText('F1 18"', 256, 474);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createBrakeDiscTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#2d3036';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#16181c';
  ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.arc(128, 128, 52 + i * 4.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#0c0d10';
  for (let a = 0; a < 24; a++) {
    const ang = (a / 24) * Math.PI * 2;
    for (const rad of [74, 92, 108]) {
      ctx.beginPath();
      ctx.arc(128 + Math.cos(ang + rad * 0.01) * rad, 128 + Math.sin(ang + rad * 0.01) * rad, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 512);
  ctx.save();
  ctx.translate(128, 256);
  ctx.scale(0.84, 1.72);
  const g = ctx.createRadialGradient(0, 0, 12, 0, 0, 132);
  g.addColorStop(0, 'rgba(0,0,0,0.88)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.52)');
  g.addColorStop(0.82, 'rgba(0,0,0,0.14)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 132, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

const sharedContactShadow = createContactShadowTexture();
const sharedBrakeDiscTex = createBrakeDiscTexture();

export function buildF1Car(cfg: CarConfig, castShadow = true): BuiltF1Car {
  const textures = getTextureLibrary();
  const disposables: Array<{ dispose: () => void }> = [];
  const paintRefs = createSharedCarPaintRefs();

  const root = new THREE.Group();
  const chassis = new THREE.Group();
  root.add(chassis);

  // Per-model chassis silhouette multipliers so every car archetype looks unmistakably distinct!
  const carModel = cfg.carModel || 'formula_gp';
  const modelPodMul = carModel === 'speed_rocket' ? 0.74 : carModel === 'aero_prototype' ? 1.18 : carModel === 'classic_v10' ? 0.92 : 1.0;
  const modelWingMul = carModel === 'speed_rocket' ? 0.88 : carModel === 'aero_prototype' ? 1.14 : carModel === 'classic_v10' ? 1.04 : 1.0;
  const modelNoseStretch = carModel === 'speed_rocket' ? 1.07 : carModel === 'classic_v10' ? 0.92 : 1.0;
  const modelFinBoost = carModel === 'aero_prototype' ? 1.55 : carModel === 'speed_rocket' ? 0.82 : carModel === 'classic_v10' ? 0.45 : 1.0;
  const modelTrackMul = carModel === 'aero_prototype' ? 1.05 : carModel === 'classic_v10' ? 1.04 : carModel === 'speed_rocket' ? 0.97 : 1.0;
  if (carModel === 'classic_v10') {
    chassis.scale.set(1.03, 1.04, 0.93);
  } else if (carModel === 'speed_rocket') {
    chassis.scale.set(0.95, 0.96, 1.05);
  } else if (carModel === 'aero_prototype') {
    chassis.scale.set(1.06, 1.0, 1.02);
  }

  const liveryTex = createLiveryTexture(cfg);
  disposables.push(liveryTex);

  const finishParams = {
    gloss:  { rough: 0.14, clearcoat: 1.0,  ccRough: 0.04, metal: 0.42, flake: 0.55 },
    satin:  { rough: 0.34, clearcoat: 0.48, ccRough: 0.24, metal: 0.32, flake: 0.32 },
    matte:  { rough: 0.62, clearcoat: 0.06, ccRough: 0.52, metal: 0.22, flake: 0.14 },
    forged: { rough: 0.2,  clearcoat: 0.92, ccRough: 0.08, metal: 0.36, flake: 0.72 },
  }[cfg.carbonFinish];
  paintRefs.uFlakeStrength.value = finishParams.flake;

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: liveryTex,
    roughness: finishParams.rough,
    metalness: finishParams.metal,
    clearcoat: finishParams.clearcoat,
    clearcoatRoughness: finishParams.ccRough,
    envMapIntensity: 1.78,
  });
  applyAutomotivePaintShader(bodyMat, paintRefs, new THREE.Color(cfg.accentColor).lerp(new THREE.Color('#ffffff'), 0.65), `body_${cfg.carbonFinish}`);

  const secondaryMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cfg.secondaryColor),
    roughness: finishParams.rough + 0.05,
    metalness: finishParams.metal,
    clearcoat: finishParams.clearcoat * 0.9,
    clearcoatRoughness: finishParams.ccRough,
    envMapIntensity: 1.65,
  });
  applyAutomotivePaintShader(secondaryMat, paintRefs, new THREE.Color('#cbd5e1'), `sec_${cfg.carbonFinish}`);

  const accentMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cfg.accentColor),
    roughness: 0.16,
    metalness: 0.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.78,
  });

  const carbonSet = cfg.carbonFinish === 'forged' ? textures.forgedCarbon : textures.carbon;
  const carbonMat = new THREE.MeshPhysicalMaterial({
    map: carbonSet.map,
    normalMap: carbonSet.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: carbonSet.roughnessMap,
    aoMap: carbonSet.aoMap,
    aoMapIntensity: 0.68,
    roughness: cfg.carbonFinish === 'matte' ? 0.58 : 0.3,
    metalness: 0.34,
    clearcoat: cfg.carbonFinish === 'matte' ? 0.12 : 0.85,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.65,
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7e0,
    roughness: 0.22,
    metalness: 0.94,
    envMapIntensity: 1.75,
  });

  const tireTreadMat = new THREE.MeshStandardMaterial({
    color: 0x16171a,
    normalMap: textures.tireTreadNormal,
    normalScale: new THREE.Vector2(cfg.tireCompound === 'wet' || cfg.tireCompound === 'inter' ? 1.15 : 0.16, 1.0),
    roughness: cfg.tireCompound === 'wet' || cfg.tireCompound === 'inter' ? 0.58 : 0.74,
    metalness: 0.08,
  });

  const sidewallTex = createTireSidewallTexture(cfg.tireCompound);
  disposables.push(sidewallTex);
  const tireSideMat = new THREE.MeshStandardMaterial({
    map: sidewallTex,
    roughness: 0.64,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });

  const rimMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cfg.rimColor),
    roughness: 0.2,
    metalness: 0.92,
    clearcoat: 0.65,
    envMapIntensity: 1.75,
  });

  const caliperMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cfg.caliperColor),
    roughness: 0.22,
    metalness: 0.68,
  });

  const helmetMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cfg.helmetColor),
    roughness: 0.12,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.9,
  });

  const visorMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cfg.visorColor),
    roughness: 0.03,
    metalness: 0.96,
    clearcoat: 1.0,
    clearcoatRoughness: 0.01,
    envMapIntensity: 2.2,
  });

  const rainLightMat = new THREE.MeshStandardMaterial({
    color: 0xff1111,
    emissive: 0xff0000,
    emissiveIntensity: 0.85,
    roughness: 0.1,
  });

  const addMesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material | THREE.Material[],
    parent: THREE.Object3D = chassis,
    px = 0,
    py = 0,
    pz = 0,
    rx = 0,
    ry = 0,
    rz = 0
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(px, py, pz);
    m.rotation.set(rx, ry, rz);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    disposables.push(geo);
    return m;
  };

  // 1. Soft Grounded Contact Shadow
  const shadowGeo = new THREE.PlaneGeometry(2.65, 5.95);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: sharedContactShadow,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const shadowDecal = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDecal.rotation.x = -Math.PI / 2;
  shadowDecal.position.y = 0.02;
  root.add(shadowDecal);
  disposables.push(shadowGeo, shadowMat);

  // 2. Sculpted Carbon Venturi Floor (tucked cleanly BEHIND front wheels so nothing protrudes past tires!)
  const floorShape = new THREE.Shape();
  floorShape.moveTo(-0.32, -0.95);
  floorShape.quadraticCurveTo(-0.62, -0.82, -0.88, -0.58);
  floorShape.lineTo(-0.92, 0.92);
  floorShape.quadraticCurveTo(-0.88, 1.32, -0.56, 1.65);
  floorShape.lineTo(-0.48, 2.02);
  floorShape.lineTo(0.48, 2.02);
  floorShape.lineTo(0.56, 1.65);
  floorShape.quadraticCurveTo(0.88, 1.32, 0.92, 0.92);
  floorShape.lineTo(0.88, -0.58);
  floorShape.quadraticCurveTo(0.62, -0.82, 0.32, -0.95);
  floorShape.closePath();
  const floorGeo = new THREE.ExtrudeGeometry(floorShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.014, bevelSegments: 3 });
  floorGeo.rotateX(Math.PI / 2);
  addMesh(floorGeo, carbonMat, chassis, 0, 0.125, 0.0);

  // Floor curled edge wings & diffuser strakes
  for (const s of [-1, 1]) {
    const edgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.89, 0.12, -0.5),
      new THREE.Vector3(s * 0.93, 0.15, 0.2),
      new THREE.Vector3(s * 0.9,  0.17, 0.86),
      new THREE.Vector3(s * 0.72, 0.12, 1.28),
    ]);
    addMesh(new THREE.TubeGeometry(edgeCurve, 18, 0.022, 8, false), accentMat);
  }
  // Rear diffuser arched tunnels & curved strakes
  const diffHull = buildLoftedHull([
    { z: 1.45, cy: 0.14, rx: 0.56, ryTop: 0.08, ryBot: 0.04, expTop: 0.85, expBot: 1.6 },
    { z: 1.78, cy: 0.21, rx: 0.58, ryTop: 0.15, ryBot: 0.06, expTop: 0.75, expBot: 1.6 },
    { z: 2.12, cy: 0.28, rx: 0.56, ryTop: 0.19, ryBot: 0.08, expTop: 0.7, expBot: 1.6 },
  ], 12, 16);
  addMesh(diffHull, carbonMat);
  for (const ox of [-0.42, -0.21, 0, 0.21, 0.42]) {
    const strake = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ox, 0.1, 1.45),
      new THREE.Vector3(ox, 0.17, 1.8),
      new THREE.Vector3(ox, 0.27, 2.12),
    ]);
    addMesh(new THREE.TubeGeometry(strake, 8, 0.015, 6, false), carbonMat);
  }

  // 3. CONTINUOUS LOFTED MONOCOQUE, NOSE CONE, AIRBOX & COKE-BOTTLE ENGINE COVER!
  const hullStations: SuperEllipseStation[] = [
    { z: -2.62, cy: 0.19, rx: 0.08, ryTop: 0.045, ryBot: 0.032, expTop: 0.9, expBot: 1.1 },  // Rounded nose tip
    { z: -2.28, cy: 0.25, rx: 0.15, ryTop: 0.075, ryBot: 0.06,  expTop: 0.85, expBot: 1.05 }, // Front wing mount
    { z: -1.68, cy: 0.36, rx: 0.22, ryTop: 0.11,  ryBot: 0.12,  expTop: 0.8,  expBot: 1.0 },  // Front suspension bulkhead
    { z: -1.05, cy: 0.41, rx: 0.3,  ryTop: 0.17,  ryBot: 0.2,   expTop: 0.78, expBot: 0.95 }, // Nose-to-tub crest
    { z: -0.58, cy: 0.42, rx: 0.34, ryTop: 0.21,  ryBot: 0.26,  expTop: 0.75, expBot: 0.9 },  // Cockpit forward lip
    { z: -0.15, cy: 0.42, rx: 0.36, ryTop: 0.2,   ryBot: 0.28,  expTop: 0.75, expBot: 0.9 },  // Cockpit mid
    { z: 0.18,  cy: 0.49, rx: 0.34, ryTop: 0.41,  ryBot: 0.31,  expTop: 0.65, expBot: 0.95 }, // Roll hoop airbox surge!
    { z: 0.68,  cy: 0.46, rx: 0.31, ryTop: 0.37,  ryBot: 0.3,   expTop: 0.62, expBot: 1.0 },  // Engine cover peak
    { z: 1.24,  cy: 0.39, rx: 0.24, ryTop: 0.28,  ryBot: 0.24,  expTop: 0.6,  expBot: 1.1 },  // Coke-bottle pinch!
    { z: 1.72,  cy: 0.36, rx: 0.17, ryTop: 0.2,   ryBot: 0.16,  expTop: 0.75, expBot: 1.1 },  // Gearbox shroud
    { z: 2.1,   cy: 0.35, rx: 0.12, ryTop: 0.11,  ryBot: 0.09,  expTop: 0.9,  expBot: 1.0 },  // Exhaust exit housing
  ];
  addMesh(buildLoftedHull(hullStations, 46, 32, true), bodyMat);

  // Sculpted dorsal shark fin (smooth Bezier extrusion)
  const finShape = new THREE.Shape();
  const finLen = (cfg.aeroStyle === 'shark' ? 1.62 : 1.25) * (carModel === 'aero_prototype' ? 1.14 : 1.0);
  const finH = (cfg.aeroStyle === 'shark' ? 0.34 : 0.25) * modelFinBoost;
  finShape.moveTo(0, 0.28);
  finShape.quadraticCurveTo(finLen * 0.45, 0.32 + finH * 0.5, finLen, 0.2 + finH * 0.65);
  finShape.lineTo(finLen * 0.92, -0.02);
  finShape.lineTo(0, -0.06);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.018, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2 });
  // Map local +X -> +Z so shark fin runs rearward along engine cover
  finGeo.rotateY(-Math.PI / 2);
  addMesh(finGeo, secondaryMat, chassis, 0.009, 0.6, 0.22);

  // Archetype-specific hero aero hardware!
  if (carModel === 'aero_prototype') {
    // Aggressive twin sidepod vortex fences + overhead delta vane
    for (const s of [-1, 1]) {
      const vf = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.78, 0.58, -0.45),
        new THREE.Vector3(s * 0.92, 0.56, 0.25),
        new THREE.Vector3(s * 0.72, 0.44, 0.95),
      ]);
      addMesh(new THREE.TubeGeometry(vf, 14, 0.02, 6, false), accentMat);
      addMesh(buildSweptAirfoil(0.28, 0.22, 0.1, 0.06, 0.06, 0.02, 0.26, 6), accentMat, chassis, s * 0.96, 0.35, -0.62, 0, s * 0.2, s * 0.35);
    }
    addMesh(buildSweptAirfoil(1.38, 0.11, 0.16, 0.04, 0.08, 0.04, 0.16, 12), accentMat, chassis, 0, 1.09, 1.25);
  } else if (carModel === 'speed_rocket') {
    // Low-drag streamlined nose pitot splitter + rear aero tail fairing
    addMesh(new THREE.CylinderGeometry(0.012, 0.028, 0.52 * modelNoseStretch, 8), titaniumMat, chassis, 0, 0.2, -2.74, Math.PI / 2, 0, 0);
    for (const s of [-1, 1]) {
      addMesh(buildSweptAirfoil(0.22, 0.48, 0.08, 0.01, 0.08, 0.0, 0.02, 6), accentMat, chassis, s * 0.42, 0.3, 1.55);
    }
  } else if (carModel === 'classic_v10') {
    // Tall retro airbox chimney + twin side cooling horns (iconic mid-2000s V10 silhouette!)
    addMesh(new THREE.CylinderGeometry(0.11, 0.145, 0.28, 16), bodyMat, chassis, 0, 0.97, 0.06);
    for (const s of [-1, 1]) {
      const horn = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.28, 0.58, 0.18),
        new THREE.Vector3(s * 0.4, 0.72, 0.48),
        new THREE.Vector3(s * 0.32, 0.62, 0.85),
      ]);
      addMesh(new THREE.TubeGeometry(horn, 10, 0.028, 8, false), accentMat);
      // Twin chrome retro exhaust chimneys peeking out of sidepod deck
      addMesh(new THREE.CylinderGeometry(0.036, 0.044, 0.24, 12), titaniumMat, chassis, s * 0.46, 0.52, 0.78, 0.55, 0, s * -0.18);
    }
  }

  // Recessed Airbox Intake Scoop + T-Cam Wings
  addMesh(new THREE.CylinderGeometry(0.115, 0.135, 0.22, 20), carbonMat, chassis, 0, 0.85, 0.14, Math.PI / 2, 0, 0);
  addMesh(new THREE.CylinderGeometry(0.088, 0.088, 0.16, 18), new THREE.MeshBasicMaterial({ color: 0x050608 }), chassis, 0, 0.85, 0.08, Math.PI / 2, 0, 0);
  const tcamBar = buildSweptAirfoil(0.36, 0.09, 0.24, 0.02, 0.0, 0.0, 0, 8);
  addMesh(tcamBar, accentMat, chassis, 0, 1.03, 0.08);
  addMesh(new THREE.CylinderGeometry(0.018, 0.026, 0.13, 10), carbonMat, chassis, 0, 0.97, 0.08);

  // 4. CONTINUOUS LOFTED COANDA DOWNWASH SIDEPODS (Left & Right!)
  const podScale = (cfg.aeroStyle === 'slim' ? 0.84 : cfg.aeroStyle === 'shark' ? 1.12 : 1.0) * modelPodMul;
  for (const s of [-1, 1]) {
    const podStations: SuperEllipseStation[] = [
      { z: -0.78, cx: s * 0.6,  cy: 0.43, rx: 0.25 * podScale, ryTop: 0.15, ryBot: 0.09, expTop: 0.72, expBot: 1.1 }, // Sculpted high-undercut inlet
      { z: -0.5,  cx: s * 0.67, cy: 0.41, rx: 0.31 * podScale, ryTop: 0.18, ryBot: 0.18, expTop: 0.7,  expBot: 1.05 }, // Shoulder flare
      { z: 0.02,  cx: s * 0.69, cy: 0.37, rx: 0.32 * podScale, ryTop: 0.2,  ryBot: 0.22, expTop: 0.68, expBot: 1.15 }, // Peak sidepod width
      { z: 0.58,  cx: s * 0.6,  cy: 0.31, rx: 0.28 * podScale, ryTop: 0.16, ryBot: 0.18, expTop: 0.78, expBot: 1.2 }, // Downwash ramp
      { z: 1.16,  cx: s * 0.42, cy: 0.24, rx: 0.19 * podScale, ryTop: 0.12, ryBot: 0.12, expTop: 0.9,  expBot: 1.1 }, // Taper into rear floor
      { z: 1.56,  cx: s * 0.24, cy: 0.22, rx: 0.09 * podScale, ryTop: 0.08, ryBot: 0.07, expTop: 1.0,  expBot: 1.0 }, // Rear vent exit
    ];
    addMesh(buildLoftedHull(podStations, 28, 22, true), bodyMat);

    // Dark recessed radiator scoop cavity lip
    const ductGeo = new THREE.TorusGeometry(0.145 * podScale, 0.025, 10, 20);
    const ductMesh = addMesh(ductGeo, carbonMat, chassis, s * 0.6, 0.43, -0.78, 0.15, s * 0.12, 0);
    ductMesh.scale.set(1.42, 0.72, 1.0);
    const darkCavity = addMesh(new THREE.CircleGeometry(0.138 * podScale, 18), new THREE.MeshBasicMaterial({ color: 0x050608 }), chassis, s * 0.6, 0.43, -0.77, 0.15, s * 0.12 + Math.PI, 0);
    darkCavity.scale.set(1.38, 0.68, 1.0);

    // Curved aero wing mirror & twin carbon stays
    const mirrorPod = buildLoftedHull([
      { z: -0.68, cx: s * 0.59, cy: 0.63, rx: 0.075, ryTop: 0.032, ryBot: 0.028 },
      { z: -0.56, cx: s * 0.59, cy: 0.63, rx: 0.088, ryTop: 0.036, ryBot: 0.032 },
      { z: -0.49, cx: s * 0.59, cy: 0.63, rx: 0.05,  ryTop: 0.025, ryBot: 0.022 },
    ], 8, 14);
    addMesh(mirrorPod, secondaryMat);
    const stay = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.34, 0.58, -0.58),
      new THREE.Vector3(s * 0.47, 0.61, -0.58),
      new THREE.Vector3(s * 0.56, 0.62, -0.58),
    ]);
    addMesh(new THREE.TubeGeometry(stay, 8, 0.012, 6, false), carbonMat);
  }

  // 5. Exhaust Tailpipe, Wastegate & Rear Rain Light Housing
  addMesh(new THREE.CylinderGeometry(0.058, 0.068, 0.32, 18), titaniumMat, chassis, 0, 0.36, 2.08, Math.PI / 2, 0, 0);
  addMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 16), new THREE.MeshBasicMaterial({ color: 0x050506 }), chassis, 0, 0.36, 2.21, Math.PI / 2, 0, 0);
  addMesh(new THREE.BoxGeometry(0.085, 0.18, 0.08), rainLightMat, chassis, 0, 0.34, 2.18);

  // 6. Sculpted Cockpit Collar, Driver Helmet, Curved Visor, Steering Wheel & Titanium Halo Spline!
  const collar = new THREE.TorusGeometry(0.24, 0.045, 12, 24);
  const cMesh = addMesh(collar, carbonMat, chassis, 0, 0.615, -0.22, Math.PI / 2 + 0.06, 0, 0);
  cMesh.scale.set(0.95, 1.55, 0.72);
  // Cockpit dark interior well positioned flush inside collar (hides loft top inside cockpit opening!)
  const well = addMesh(new THREE.CylinderGeometry(0.215, 0.195, 0.08, 22), new THREE.MeshBasicMaterial({ color: 0x050608 }), chassis, 0, 0.605, -0.22, 0.06, 0, 0);
  well.scale.set(0.92, 1, 1.48);
  // Driver racing helmet + curved reflective visor facing strictly forward (-Z!)
  const helmetGeo = new THREE.SphereGeometry(0.155, 24, 18);
  helmetGeo.scale(0.94, 0.96, 1.12);
  addMesh(helmetGeo, helmetMat, chassis, 0, 0.725, -0.17);
  const visorGeo = new THREE.SphereGeometry(0.16, 20, 14, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.3, Math.PI * 0.24);
  // Three.js phi=0 is +X; rotating +PI/2 around Y maps +X -> -Z (forward!)
  visorGeo.rotateY(Math.PI / 2);
  visorGeo.scale(0.95, 0.96, 1.13);
  addMesh(visorGeo, visorMat, chassis, 0, 0.725, -0.17);

  // Continuous curved Titanium Halo (TubeGeometry spline — silky organic safety hoop!)
  const haloArchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.27, 0.64, -0.02),
    new THREE.Vector3(-0.27, 0.74, -0.25),
    new THREE.Vector3(-0.19, 0.76, -0.49),
    new THREE.Vector3(0.0,   0.77, -0.57),
    new THREE.Vector3(0.19,  0.76, -0.49),
    new THREE.Vector3(0.27,  0.74, -0.25),
    new THREE.Vector3(0.27,  0.64, -0.02),
  ]);
  addMesh(new THREE.TubeGeometry(haloArchCurve, 32, 0.027, 12, false), secondaryMat);
  const haloPillarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.56, -0.78),
    new THREE.Vector3(0, 0.67, -0.66),
    new THREE.Vector3(0, 0.77, -0.57),
  ]);
  addMesh(new THREE.TubeGeometry(haloPillarCurve, 12, 0.026, 10, false), secondaryMat);

  // Steering wheel w/ glowing shift LEDs
  addMesh(new THREE.BoxGeometry(0.24, 0.12, 0.028), carbonMat, chassis, 0, 0.62, -0.62, -0.28, 0, 0);
  const shiftLedMats: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 5; i++) {
    const ledCol = i < 2 ? 0x22c55e : i < 4 ? 0xef4444 : 0x3b82f6;
    const mat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: ledCol, emissiveIntensity: 0, roughness: 0.2 });
    shiftLedMats.push(mat);
    addMesh(new THREE.BoxGeometry(0.03, 0.013, 0.012), mat, chassis, -0.068 + i * 0.034, 0.672, -0.635);
  }

  // 7. SWEPT MULTI-ELEMENT GULLWING FRONT WING (4 Cambered Airfoils + Sculpted Curved Endplates!)
  const fwSpan = (cfg.frontWingStyle === 'high' ? 2.04 : cfg.frontWingStyle === 'low' ? 1.9 : 1.98) * modelWingMul;
  const fwChord = cfg.frontWingStyle === 'high' ? 0.23 : cfg.frontWingStyle === 'low' ? 0.16 : 0.2;
  const fwTwist = cfg.frontWingStyle === 'high' ? 0.26 : cfg.frontWingStyle === 'low' ? 0.09 : 0.17;
  // Mainplane + 3 cascading flaps with graceful rearward sweep & gullwing center drop
  addMesh(buildSweptAirfoil(fwSpan, fwChord * 1.1, 0.14, 0.06, 0.24, 0.045, fwTwist * 0.4), carbonMat, chassis, 0, 0.125, -2.6);
  addMesh(buildSweptAirfoil(fwSpan * 0.99, fwChord * 0.78, 0.12, 0.07, 0.24, 0.055, fwTwist * 0.75), bodyMat, chassis, 0, 0.165, -2.47);
  addMesh(buildSweptAirfoil(fwSpan * 0.96, fwChord * 0.66, 0.11, 0.08, 0.22, 0.06, fwTwist), bodyMat, chassis, 0, 0.215, -2.35);
  addMesh(buildSweptAirfoil(fwSpan * 0.92, fwChord * 0.52, 0.1, 0.08, 0.2, 0.062, fwTwist * 1.25), accentMat, chassis, 0, 0.265, -2.25);

  // Curved front wing endplates with outward aero washout diveplane
  for (const s of [-1, 1]) {
    const epShape = new THREE.Shape();
    epShape.moveTo(-0.32, 0);
    epShape.lineTo(0.28, 0.02);
    epShape.quadraticCurveTo(0.32, 0.24, 0.14, 0.34);
    epShape.quadraticCurveTo(-0.18, 0.32, -0.32, 0.09);
    epShape.closePath();
    const epGeo = new THREE.ExtrudeGeometry(epShape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2 });
    // Rotate -PI/2 around Y so local +X maps to +Z (tall endplate edge at rear, swept low edge forward!)
    epGeo.rotateY(-Math.PI / 2);
    addMesh(epGeo, bodyMat, chassis, s * (fwSpan * 0.49), 0.125, -2.36, 0, s * -0.06, s * -0.14);
    // Curved diveplane blade
    addMesh(buildSweptAirfoil(0.14, 0.24, 0.1, 0.04, 0.05, 0.01, 0.18, 6), accentMat, chassis, s * (fwSpan * 0.52), 0.22, -2.3, 0, 0, s * 0.12);
  }

  // 8. SCULPTED SWAN-NECK REAR WING + CAMBERED AIRFOIL + ANIMATED DRS FLAP!
  const rwSpan = (cfg.rearWingStyle === 'high' ? 1.06 : cfg.rearWingStyle === 'low' ? 0.96 : 1.01) * modelWingMul;
  const rwDepth = (cfg.rearWingStyle === 'high' ? 0.32 : cfg.rearWingStyle === 'low' ? 0.21 : 0.26) * (carModel === 'speed_rocket' ? 0.78 : carModel === 'aero_prototype' ? 1.18 : 1.0);
  const rwPitch = (cfg.rearWingStyle === 'high' ? 0.28 : cfg.rearWingStyle === 'low' ? 0.1 : 0.19) * (carModel === 'speed_rocket' ? 0.58 : carModel === 'aero_prototype' ? 1.2 : 1.0);

  // Curved swan-neck pylons arching over the rear mainplane
  for (const s of [-1, 1]) {
    const pylonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.11, 0.36, 1.88),
      new THREE.Vector3(s * 0.11, 0.72, 1.92),
      new THREE.Vector3(s * 0.11, 0.91, 2.0),
      new THREE.Vector3(s * 0.11, 0.87, 2.11),
    ]);
    addMesh(new THREE.TubeGeometry(pylonCurve, 16, 0.02, 8, false), carbonMat);

    // Sculpted curved rear wing endplates (teardrop rounded cutout!)
    const rep = new THREE.Shape();
    rep.moveTo(-0.24, 0);
    rep.quadraticCurveTo(-0.28, 0.54, -0.1, 0.66);
    rep.lineTo(0.24, 0.66);
    rep.quadraticCurveTo(0.28, 0.24, 0.12, 0.02);
    rep.closePath();
    const repGeo = new THREE.ExtrudeGeometry(rep, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
    // Rotate -PI/2 around Y so local +X maps to +Z (rounded trailing edge rear, cutout facing forward)
    repGeo.rotateY(-Math.PI / 2);
    addMesh(repGeo, bodyMat, chassis, s * (rwSpan * 0.5) + 0.011, 0.39, 2.08);
  }
  // Twin beam wings
  addMesh(buildSweptAirfoil(rwSpan * 0.82, 0.17, 0.14, 0.07, 0.04, 0.02, 0.2, 14), carbonMat, chassis, 0, 0.48, 2.06);
  // Curved mainplane
  addMesh(buildSweptAirfoil(rwSpan, rwDepth, 0.16, 0.11, 0.06, -0.028, rwPitch, 18), carbonMat, chassis, 0, 0.81, 2.05);
  // Animated DRS top flap
  const drsFlap = new THREE.Group();
  drsFlap.position.set(0, 0.95, 2.2);
  chassis.add(drsFlap);
  addMesh(buildSweptAirfoil(rwSpan * 0.97, rwDepth * 0.72, 0.14, 0.09, 0.05, -0.01, rwPitch + 0.24, 16), bodyMat, drsFlap, 0, 0, -0.06);
  addMesh(buildSweptAirfoil(rwSpan * 0.97, 0.06, 0.12, 0.02, 0.04, -0.01, rwPitch + 0.24, 12), accentMat, drsFlap, 0, 0.025, 0.04);

  // 9. STREAMLINED WISHBONES + LATHED ROUNDED-SHOULDER PIRELLI TIRES + FORGED RIMS + DRILLED ROTORS!
  const zWScale = carModel === 'classic_v10' ? 0.93 : carModel === 'speed_rocket' ? 1.04 : 1.0;
  const wheelDefs = [
    { x: -0.92 * modelTrackMul, z: -1.72 * zWScale, radius: 0.365, width: 0.32, isFront: true },
    { x: 0.92 * modelTrackMul,  z: -1.72 * zWScale, radius: 0.365, width: 0.32, isFront: true },
    { x: -0.96 * modelTrackMul, z: 1.54 * zWScale,  radius: 0.37,  width: 0.42, isFront: false },
    { x: 0.96 * modelTrackMul,  z: 1.54 * zWScale,  radius: 0.37,  width: 0.42, isFront: false },
  ];

  const wheels: THREE.Object3D[] = [];
  const frontSteerPivots: THREE.Object3D[] = [];
  const brakeDiscMats: THREE.MeshStandardMaterial[] = [];

  for (const w of wheelDefs) {
    const side = Math.sign(w.x);
    const hubInX = side * (Math.abs(w.x) - w.width * 0.44);
    const chInX = side * (w.isFront ? 0.22 : 0.18);

    // Aerodynamic streamlined carbon wishbones & diagonal pushrod (never scale off-origin mesh!)
    const mkLink = (p1: THREE.Vector3, p2: THREE.Vector3, rad = 0.019) => {
      const curve = new THREE.LineCurve3(p1, p2);
      const geo = new THREE.TubeGeometry(curve, 2, rad, 8, false);
      // Flatten vertically in airfoil-like oval around curve centerline
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        posAttr.setY(i, mid.y + (posAttr.getY(i) - mid.y) * 0.62);
      }
      geo.computeVertexNormals();
      addMesh(geo, carbonMat);
    };
    mkLink(new THREE.Vector3(chInX, 0.47, w.z - 0.16), new THREE.Vector3(hubInX, 0.47, w.z - 0.02), 0.02);
    mkLink(new THREE.Vector3(chInX, 0.45, w.z + 0.16), new THREE.Vector3(hubInX, 0.47, w.z + 0.02), 0.02);
    mkLink(new THREE.Vector3(chInX, 0.24, w.z - 0.12), new THREE.Vector3(hubInX, 0.24, w.z), 0.019);
    mkLink(new THREE.Vector3(chInX, 0.24, w.z + 0.14), new THREE.Vector3(hubInX, 0.24, w.z), 0.019);
    mkLink(new THREE.Vector3(chInX, 0.49, w.z + 0.04), new THREE.Vector3(hubInX, 0.28, w.z + 0.02), 0.015);

    const steerPivot = new THREE.Group();
    steerPivot.position.set(w.x, w.radius, w.z);
    root.add(steerPivot);
    if (w.isFront) frontSteerPivots.push(steerPivot);

    // Sculpted carbon aero wheel brow / wake deflector (front wheels only!)
    if (w.isFront) {
      const browCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-side * 0.22, 0.24, -0.26),
        new THREE.Vector3(-side * 0.08, 0.41, -0.02),
        new THREE.Vector3(-side * 0.12, 0.36, 0.28),
      ]);
      addMesh(new THREE.TubeGeometry(browCurve, 12, 0.022, 8, false), carbonMat, steerPivot);
    }

    // Drilled Carbon-Ceramic Brake Rotor & Brembo Caliper
    const brakeMat = new THREE.MeshStandardMaterial({
      map: sharedBrakeDiscTex,
      emissive: 0xff4500,
      emissiveIntensity: 0,
      roughness: 0.38,
      metalness: 0.78,
    });
    brakeDiscMats.push(brakeMat);
    addMesh(new THREE.CylinderGeometry(0.185, 0.185, 0.048, 24), brakeMat, steerPivot, -side * 0.08, 0, 0, 0, 0, Math.PI / 2);
    const calGeo = new THREE.TorusGeometry(0.175, 0.042, 8, 12, Math.PI * 0.55);
    addMesh(calGeo, caliperMat, steerPivot, -side * 0.05, 0, 0, 0, Math.PI / 2, 0.3);

    // Spinning Wheel Group
    const spinGroup = new THREE.Group();
    steerPivot.add(spinGroup);
    wheels.push(spinGroup);

    // TRUE LATHED F1 TIRE PROFILE (rounded curved shoulders + sidewall bulge + recessed bead rim seat!)
    const hw = w.width * 0.5;
    const rOut = w.radius;
    const rRim = 0.232;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(rRim, -hw * 0.86),
      new THREE.Vector2(rRim + 0.032, -hw * 0.96),
      new THREE.Vector2(rRim + 0.072, -hw * 1.02), // sidewall bulge
      new THREE.Vector2(rOut - 0.032, -hw * 0.97), // shoulder curve
      new THREE.Vector2(rOut, -hw * 0.76),
      new THREE.Vector2(rOut, hw * 0.76),
      new THREE.Vector2(rOut - 0.032, hw * 0.97),
      new THREE.Vector2(rRim + 0.072, hw * 1.02),
      new THREE.Vector2(rRim + 0.032, hw * 0.96),
      new THREE.Vector2(rRim, hw * 0.86),
    ];
    const tireGeo = new THREE.LatheGeometry(pts, 44);
    tireGeo.rotateZ(Math.PI / 2);
    tireGeo.computeVertexNormals();
    addMesh(tireGeo, tireTreadMat, spinGroup);

    // Contoured outer & inner Pirelli sidewall rings hugging the curved bulge (zero clipping!)
    const buildContouredSidewall = (xSign: number) => {
      const swPts = [
        new THREE.Vector2(rRim + 0.002, xSign * (hw * 0.875)),
        new THREE.Vector2(rRim + 0.032, xSign * (hw * 0.97)),
        new THREE.Vector2(rRim + 0.072, xSign * (hw * 1.032)),
        new THREE.Vector2(rOut - 0.032, xSign * (hw * 0.98)),
      ];
      const swGeo = new THREE.LatheGeometry(swPts, 44);
      swGeo.rotateZ(Math.PI / 2);
      // Planar radial UVs so "P ZERO" + colored compound ring map crisply onto curved sidewall
      const pos = swGeo.attributes.position as THREE.BufferAttribute;
      const uv = swGeo.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const py = pos.getY(i);
        const pz = pos.getZ(i);
        uv.setXY(i, 0.5 + (pz / rOut) * 0.48, 0.5 + (py / rOut) * 0.48);
      }
      swGeo.computeVertexNormals();
      return swGeo;
    };
    addMesh(buildContouredSidewall(1), tireSideMat, spinGroup);
    addMesh(buildContouredSidewall(-1), tireSideMat, spinGroup);

    // Flush concave forged rim barrel & lip
    const rimX = side * (hw * 0.84);
    addMesh(new THREE.TorusGeometry(rRim, 0.017, 12, 36), rimMat, spinGroup, rimX + side * 0.01, 0, 0, 0, Math.PI / 2, 0);
    addMesh(new THREE.CylinderGeometry(rRim * 0.94, rRim * 0.88, 0.08, 32, 1, true), rimMat, spinGroup, rimX - side * 0.025, 0, 0, 0, 0, Math.PI / 2);

    // Customizable spoke geometry
    if (cfg.rimStyle === 'aero_disc') {
      const cap = new THREE.CylinderGeometry(rRim * 0.88, rRim * 0.92, 0.045, 28);
      addMesh(cap, carbonMat, spinGroup, rimX + side * 0.01, 0, 0, 0, 0, Math.PI / 2);
    } else if (cfg.rimStyle === 'five_spoke') {
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        addMesh(new THREE.BoxGeometry(0.032, rRim * 1.72, 0.038), rimMat, spinGroup, rimX - side * 0.005, 0, 0, ang, 0, 0);
      }
    } else if (cfg.rimStyle === 'y_spoke') {
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        addMesh(new THREE.BoxGeometry(0.028, rRim * 0.92, 0.022), rimMat, spinGroup, rimX - side * 0.004, Math.cos(ang + 0.14) * rRim * 0.44, Math.sin(ang + 0.14) * rRim * 0.44, ang + 0.25, 0, 0);
        addMesh(new THREE.BoxGeometry(0.028, rRim * 0.92, 0.022), rimMat, spinGroup, rimX - side * 0.004, Math.cos(ang - 0.14) * rRim * 0.44, Math.sin(ang - 0.14) * rRim * 0.44, ang - 0.25, 0, 0);
      }
    } else {
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * Math.PI * 2;
        addMesh(new THREE.BoxGeometry(0.024, rRim * 1.74, 0.016), titaniumMat, spinGroup, rimX - side * 0.005, 0, 0, ang, 0, 0);
      }
    }
    // Anodized center-lock nut
    addMesh(new THREE.CylinderGeometry(0.048, 0.062, 0.08, 12), accentMat, spinGroup, rimX + side * 0.022, 0, 0, 0, 0, Math.PI / 2);
  }

  // Forward atmospheric beam (disabled in daylight/drizzle to avoid grey cone occlusion)
  const coneGeo = new THREE.ConeGeometry(2.4, 14, 18, 1, true);
  coneGeo.translate(0, -7, 0);
  coneGeo.rotateX(Math.PI / 2);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const headlightCone = new THREE.Mesh(coneGeo, coneMat);
  headlightCone.position.set(0, 0.32, -2.55);
  headlightCone.visible = false;
  chassis.add(headlightCone);
  disposables.push(coneGeo, coneMat);

  return {
    root,
    chassis,
    wheels,
    frontSteerPivots,
    brakeDiscMats,
    drsFlap,
    rainLightMat,
    shiftLedMats,
    headlightCone,
    paintRefs,
    exhaustPos: new THREE.Vector3(0, 0.38, 2.2),
    plankPos: new THREE.Vector3(0, 0.08, 0.6),
    updateVisuals: (p) => {
      chassis.rotation.x = p.pitch;
      chassis.rotation.z = p.roll;
      chassis.position.y = p.heave;
      paintRefs.uTime.value = p.elapsed;
      paintRefs.uRain.value = p.rainIntensity ?? (p.rainMode ? 0.75 : 0);
      paintRefs.uWetness.value = p.wetness ?? (p.rainMode ? 0.8 : 0);
      paintRefs.uSpeed.value = p.speed ?? 0;

      for (const pivot of frontSteerPivots) pivot.rotation.y = p.steer;
      for (const wh of wheels) wh.rotation.x = p.wheelSpin;
      const targetDrs = p.drsOpen ? -0.62 : 0;
      drsFlap.rotation.x += (targetDrs - drsFlap.rotation.x) * 0.25;

      const glow = Math.min(2.8, p.brakeHeat * 2.5);
      for (const bm of brakeDiscMats) bm.emissiveIntensity = glow;

      const blink = p.rainMode || p.braking ? (Math.sin(p.elapsed * 22) > -0.2 ? 3.4 : 0.45) : 0.65;
      rainLightMat.emissiveIntensity = p.braking ? 3.8 : blink;

      for (let i = 0; i < shiftLedMats.length; i++) {
        const thresh = 0.62 + i * 0.085;
        shiftLedMats[i].emissiveIntensity = p.rpmRatio >= thresh ? 3.2 : 0.08;
      }
      // Only show forward light haze minimally in true dark/night conditions; keep off in daylight/drizzle
      headlightCone.visible = false;
      coneMat.opacity = 0;
    },
    dispose: () => {
      for (const d of disposables) d.dispose();
      bodyMat.dispose();
      secondaryMat.dispose();
      accentMat.dispose();
      carbonMat.dispose();
      titaniumMat.dispose();
      tireTreadMat.dispose();
      tireSideMat.dispose();
      rimMat.dispose();
      caliperMat.dispose();
      helmetMat.dispose();
      visorMat.dispose();
      rainLightMat.dispose();
    },
  };
}
