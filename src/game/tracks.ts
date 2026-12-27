import * as THREE from 'three';
import type { TrackId, WeatherState } from '../types';
import { getTextureLibrary } from '../engine/textures';
import { ProceduralNoise, clamp } from '../engine/noise';
import { createWetAsphaltMaterial, type WetAsphaltUniforms } from '../shaders/wetAsphalt.glsl';
import { applySubsurfaceScattering } from '../shaders/sss.glsl';
import { createVolumetricConeMaterial } from '../shaders/volumetric.glsl';

export interface TrackSample {
  s: number;           // [0, 1) normalized arc length
  dist: number;        // meters from start
  pos: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  normal: THREE.Vector3;
  halfWidth: number;
  curvature: number;   // signed curvature
  racingLineOffset: number; // -halfWidth..halfWidth optimal AI/rubber offset
  hasKerbL: boolean;
  hasKerbR: boolean;
  drsZone: boolean;
  bank: number;
}

export interface ClosestTrackInfo {
  sample: TrackSample;
  index: number;
  lateral: number;     // signed distance from centerline (+ right, - left)
  surface: 'asphalt' | 'kerb' | 'gravel' | 'grass';
  height: number;
  distSq: number;
}

export interface BuiltTrack {
  id: TrackId;
  group: THREE.Group;
  trackMesh: THREE.Mesh;
  samples: TrackSample[];
  totalLength: number;
  minimapPoints: Array<{ x: number; z: number }>;
  startLights: THREE.MeshStandardMaterial[];
  wetUniforms: WetAsphaltUniforms;
  volumetricMats: THREE.ShaderMaterial[];
  floodlightBulbs: THREE.MeshStandardMaterial[];
  sunDirRef: { value: THREE.Vector3 };
  sunColorRef: { value: THREE.Color };
  sssEnabledRef: { value: number };
  queryClosest: (x: number, z: number, hintIdx?: number, yHint?: number) => ClosestTrackInfo;
  setStartLights: (litCount: number, green: boolean) => void;
  updateVisuals: (
    weather: WeatherState,
    sunDir: THREE.Vector3,
    sunColor: THREE.Color,
    skyColor: THREE.Color,
    groundColor: THREE.Color,
    fogColor: THREE.Color,
    elapsed: number,
    opts: {
      planarRefl: boolean;
      ao: boolean;
      sss: boolean;
      volumetric: boolean;
      reflMap: THREE.Texture;
      reflMatrix: THREE.Matrix4;
    }
  ) => void;
  dispose: () => void;
}

function getControlPoints(id: TrackId): { points: THREE.Vector3[]; width: number; treeDensity: number; drs: Array<[number, number]> } {
  if (id === 'monza') {
    // Autodromo Nazionale Monza — iconic temple of speed
    return {
      width: 15.5,
      treeDensity: 460,
      drs: [[0.03, 0.17], [0.56, 0.72]],
      points: [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -280),
        new THREE.Vector3(0, 0, -490),
        new THREE.Vector3(24, 0, -525),   // Rettifilo chicane
        new THREE.Vector3(58, 0, -518),
        new THREE.Vector3(120, 0.5, -565), // Curva Grande
        new THREE.Vector3(215, 1.5, -575),
        new THREE.Vector3(285, 2.0, -505), // Roggia chicane
        new THREE.Vector3(310, 2.0, -460),
        new THREE.Vector3(375, 2.5, -455), // Lesmo 1
        new THREE.Vector3(410, 3.0, -370),
        new THREE.Vector3(395, 2.5, -265), // Lesmo 2
        new THREE.Vector3(450, 1.8, -165), // Serraglio
        new THREE.Vector3(475, 1.0, -20),
        new THREE.Vector3(435, 0.4, 95),   // Ascari
        new THREE.Vector3(385, 0.2, 130),
        new THREE.Vector3(365, 0, 240),    // Back straight
        new THREE.Vector3(315, 0, 375),
        new THREE.Vector3(205, 0, 420),    // Parabolica
        new THREE.Vector3(75, 0, 375),
        new THREE.Vector3(15, 0, 235),
      ],
    };
  }
  if (id === 'spa') {
    // Spa-Francorchamps — Ardennes elevation surge (Eau Rouge/Raidillon!)
    return {
      width: 15.0,
      treeDensity: 650,
      drs: [[0.14, 0.3], [0.81, 0.94]],
      points: [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, -1, -170),
        new THREE.Vector3(42, -5, -245),     // La Source hairpin exit
        new THREE.Vector3(115, -14, -225),   // Downhill run to Eau Rouge
        new THREE.Vector3(195, -22, -265),   // Eau Rouge dip
        new THREE.Vector3(245, -2, -335),    // Raidillon steep climb!
        new THREE.Vector3(260, 18, -445),    // Crest into Kemmel straight
        new THREE.Vector3(245, 22, -620),
        new THREE.Vector3(235, 20, -760),    // Les Combes
        new THREE.Vector3(315, 16, -790),
        new THREE.Vector3(365, 10, -700),    // Malmedy
        new THREE.Vector3(345, 4, -565),     // Rivage
        new THREE.Vector3(435, 1, -505),
        new THREE.Vector3(485, -3, -385),    // Pouhon sweeping left
        new THREE.Vector3(435, -5, -265),
        new THREE.Vector3(465, -2, -135),    // Campus / Stavelot
        new THREE.Vector3(420, 2, -25),
        new THREE.Vector3(315, 4, 80),       // Blanchimont flat-out
        new THREE.Vector3(165, 3, 145),
        new THREE.Vector3(55, 1, 135),       // Bus Stop chicane
        new THREE.Vector3(12, 0.5, 95),
      ],
    };
  }
  // Suzuka — Iconic Figure-8 with real overpass crossover bridge!
  return {
    width: 14.6,
    treeDensity: 560,
    drs: [[0.01, 0.14], [0.82, 0.94]],
    points: [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -230),
      new THREE.Vector3(65, 0, -330),      // Turn 1-2
      new THREE.Vector3(145, 1.5, -295),   // Esses
      new THREE.Vector3(195, 3.0, -360),
      new THREE.Vector3(270, 5.0, -325),
      new THREE.Vector3(335, 7.0, -395),   // Dunlop
      new THREE.Vector3(415, 9.0, -370),   // Degner 1
      new THREE.Vector3(420, 8.5, -250),   // Degner 2
      new THREE.Vector3(350, 5.5, -185),   // Underpass approach
      new THREE.Vector3(240, 0.5, -145),   // Passes UNDER bridge!
      new THREE.Vector3(140, 0.0, -85),
      new THREE.Vector3(105, 0.5, 25),     // Hairpin
      new THREE.Vector3(175, 2.0, 95),
      new THREE.Vector3(295, 5.0, 65),     // Spoon approach
      new THREE.Vector3(410, 9.5, 115),    // Spoon curve
      new THREE.Vector3(430, 12.5, 20),
      new THREE.Vector3(325, 14.5, -60),
      new THREE.Vector3(240, 13.5, -145),  // OVERPASS BRIDGE (+13m above lower track!)
      new THREE.Vector3(145, 9.0, -205),   // 130R ultra-fast sweeper
      new THREE.Vector3(75, 3.5, -100),
      new THREE.Vector3(48, 1.2, 65),      // Casio Triangle
      new THREE.Vector3(20, 0.5, 145),
    ],
  };
}

export function buildTrack(id: TrackId): BuiltTrack {
  const cfg = getControlPoints(id);
  const textures = getTextureLibrary();
  const noise = new ProceduralNoise(id === 'monza' ? 101 : id === 'spa' ? 202 : 303);
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const curve = new THREE.CatmullRomCurve3(cfg.points, true, 'catmullrom', 0.45);
  const segCount = 640;
  const totalLength = curve.getLength();
  const samples: TrackSample[] = [];
  const minimapPoints: Array<{ x: number; z: number }> = [];

  for (let i = 0; i < segCount; i++) {
    const s = i / segCount;
    const pos = curve.getPointAt(s);
    const tangent = curve.getTangentAt(s).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 1, 0)).normalize();
    const normal = new THREE.Vector3().crossVectors(right, tangent).normalize();
    const prevT = curve.getTangentAt((s - 1 / segCount + 1) % 1).normalize();
    const dT = tangent.clone().sub(prevT);
    const curvature = dT.dot(right) * segCount; // signed approx
    const drsZone = cfg.drs.some(([a, b]) => s >= a && s <= b);
    const hasKerbL = curvature > 2.2;
    const hasKerbR = curvature < -2.2;
    const bank = clamp(curvature * 0.008, -0.06, 0.06);
    const racingLineOffset = clamp(-curvature * 0.55, -cfg.width * 0.32, cfg.width * 0.32);

    samples.push({
      s,
      dist: s * totalLength,
      pos,
      tangent,
      right,
      normal,
      halfWidth: cfg.width * 0.5,
      curvature,
      racingLineOffset,
      hasKerbL,
      hasKerbR,
      drsZone,
      bank,
    });
    if (i % 4 === 0) minimapPoints.push({ x: pos.x, z: pos.z });
  }

  // Shared reactive shader refs for SSS foliage / canopies
  const sunDirRef = { value: new THREE.Vector3(0.4, 0.5, -0.7).normalize() };
  const sunColorRef = { value: new THREE.Color('#fff2d6') };
  const sssEnabledRef = { value: 1 };

  // 1. Custom Wet Asphalt Track Ribbon Mesh (procedural PBR + planar reflection + ripples + AO + rubber line)
  const trackVerts: number[] = [];
  const trackNormals: number[] = [];
  const trackUvs: number[] = [];
  const trackEdge: number[] = [];
  const trackRubber: number[] = [];
  const trackAO: number[] = [];
  const trackIndices: number[] = [];
  const cols = 10;

  for (let i = 0; i <= segCount; i++) {
    const sp = samples[i % segCount];
    const bankTilt = sp.bank;
    const up = new THREE.Vector3(0, 1, 0);
    for (let c = 0; c <= cols; c++) {
      const t = c / cols; // 0..1 left->right
      const edgeNorm = t * 2 - 1; // -1..1
      const lat = edgeNorm * sp.halfWidth;
      const bankY = Math.sin(bankTilt) * lat;
      const wp = sp.pos.clone().addScaledVector(sp.right, lat).addScaledVector(up, bankY);
      trackVerts.push(wp.x, wp.y, wp.z);
      const nrm = sp.normal.clone().addScaledVector(sp.right, -Math.sin(bankTilt)).normalize();
      trackNormals.push(nrm.x, nrm.y, nrm.z);
      trackUvs.push(t, (i / segCount) * 80);
      trackEdge.push(edgeNorm);
      // Rubberized racing line Gaussian around optimal offset
      const dLine = Math.abs(lat - sp.racingLineOffset) / (sp.halfWidth * 0.45);
      trackRubber.push(Math.exp(-dLine * dLine * 1.4));
      // Baked AO darker at track edges near kerbs/barriers and inside corners
      trackAO.push(0.76 + 0.24 * (1 - Math.pow(Math.abs(edgeNorm), 3)));
    }
  }
  const stride = cols + 1;
  for (let i = 0; i < segCount; i++) {
    for (let c = 0; c < cols; c++) {
      const a = i * stride + c;
      const b = a + 1;
      const d = (i + 1) * stride + c;
      const e = d + 1;
      // Counter-clockwise winding viewed from +Y so track surface faces UP
      trackIndices.push(a, b, d, b, e, d);
    }
  }
  const trackGeo = new THREE.BufferGeometry();
  trackGeo.setAttribute('position', new THREE.Float32BufferAttribute(trackVerts, 3));
  trackGeo.setAttribute('normal', new THREE.Float32BufferAttribute(trackNormals, 3));
  trackGeo.setAttribute('uv', new THREE.Float32BufferAttribute(trackUvs, 2));
  trackGeo.setAttribute('aTrackEdge', new THREE.Float32BufferAttribute(trackEdge, 1));
  trackGeo.setAttribute('aRubber', new THREE.Float32BufferAttribute(trackRubber, 1));
  trackGeo.setAttribute('aBakedAO', new THREE.Float32BufferAttribute(trackAO, 1));
  trackGeo.setIndex(trackIndices);

  const wetUniforms: WetAsphaltUniforms = {
    uAlbedoMap: { value: textures.asphalt.map },
    uNormalMap: { value: textures.asphalt.normalMap },
    uRoughnessMap: { value: textures.asphalt.roughnessMap },
    uAoMap: { value: textures.asphalt.aoMap },
    uReflectionMap: { value: textures.asphalt.map },
    uReflectionMatrix: { value: new THREE.Matrix4() },
    uUsePlanarReflection: { value: 1 },
    uPlanarStrength: { value: 0.92 },
    uWetness: { value: 0 },
    uRainIntensity: { value: 0 },
    uDryLine: { value: 0.65 },
    uTime: { value: 0 },
    uSunDir: { value: sunDirRef.value.clone() },
    uSunColor: { value: sunColorRef.value.clone() },
    uSkyColor: { value: new THREE.Color('#7fb2eb') },
    uGroundColor: { value: new THREE.Color('#353c30') },
    uFogColor: { value: new THREE.Color('#9ab2cc') },
    uFogDensity: { value: 0.0005 },
    uFloodlights: { value: 0 },
    uAoEnabled: { value: 1 },
  };
  const trackMat = createWetAsphaltMaterial(wetUniforms);
  const trackMesh = new THREE.Mesh(trackGeo, trackMat);
  trackMesh.receiveShadow = true;
  group.add(trackMesh);
  disposables.push(trackGeo, trackMat);

  // Helper to build edge ribbons (runoff grass/gravel, kerbs, barriers)
  const buildRibbon = (
    offsetInner: number,
    offsetOuter: number,
    yOffInner: number,
    yOffOuter: number,
    mat: THREE.Material,
    uvVScale: number,
    filter?: (sp: TrackSample) => boolean,
    sideSign = 1
  ) => {
    const verts: number[] = [];
    const norms: number[] = [];
    const uvs: number[] = [];
    const idxs: number[] = [];
    let vCount = 0;
    for (let i = 0; i < segCount; i++) {
      const sp0 = samples[i];
      const sp1 = samples[(i + 1) % segCount];
      if (filter && !filter(sp0)) continue;
      const p0i = sp0.pos.clone().addScaledVector(sp0.right, sideSign * offsetInner);
      p0i.y += yOffInner;
      const p0o = sp0.pos.clone().addScaledVector(sp0.right, sideSign * offsetOuter);
      p0o.y += yOffOuter;
      const p1i = sp1.pos.clone().addScaledVector(sp1.right, sideSign * offsetInner);
      p1i.y += yOffInner;
      const p1o = sp1.pos.clone().addScaledVector(sp1.right, sideSign * offsetOuter);
      p1o.y += yOffOuter;
      verts.push(p0i.x, p0i.y, p0i.z, p0o.x, p0o.y, p0o.z, p1i.x, p1i.y, p1i.z, p1o.x, p1o.y, p1o.z);
      for (let k = 0; k < 4; k++) norms.push(0, 1, 0);
      const v0 = (i / segCount) * uvVScale;
      const v1 = ((i + 1) / segCount) * uvVScale;
      uvs.push(0, v0, 1, v0, 0, v1, 1, v1);
      if (sideSign > 0) {
        idxs.push(vCount, vCount + 1, vCount + 2, vCount + 1, vCount + 3, vCount + 2);
      } else {
        idxs.push(vCount, vCount + 2, vCount + 1, vCount + 1, vCount + 2, vCount + 3);
      }
      vCount += 4;
    }
    if (vCount === 0) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(norms, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(idxs);
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    group.add(m);
    disposables.push(g);
  };

  // 2. Painted Apex Kerbs (red & white weathered concrete)
  const kerbMat = new THREE.MeshStandardMaterial({
    map: textures.kerbRedWhite,
    roughness: 0.62,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  applySubsurfaceScattering(kerbMat, {
    color: '#ff6666',
    strength: 0.14,
    sunDirRef,
    sunColorRef,
    enabledRef: sssEnabledRef,
  });
  disposables.push(kerbMat);
  const hw = cfg.width * 0.5;
  buildRibbon(hw - 0.15, hw + 1.45, 0.05, 0.08, kerbMat, 220, (s) => s.hasKerbL, -1);
  buildRibbon(hw - 0.15, hw + 1.45, 0.05, 0.08, kerbMat, 220, (s) => s.hasKerbR, 1);

  // Painted FIA run-off asphalt strips (outside white line, authentic Monza/Spa/Suzuka motorsport contrast!)
  const runoffMat = new THREE.MeshStandardMaterial({
    color: id === 'monza' ? 0x154d37 : id === 'spa' ? 0x1d405f : 0x3b424c,
    normalMap: textures.asphalt.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.72,
    side: THREE.DoubleSide,
  });
  disposables.push(runoffMat);
  buildRibbon(hw + 0.05, hw + 2.4, 0.0, -0.02, runoffMat, 140, undefined, -1);
  buildRibbon(hw + 0.05, hw + 2.4, 0.0, -0.02, runoffMat, 140, undefined, 1);

  // 3. Gravel runoff traps & shoulder aprons
  const gravelMat = new THREE.MeshStandardMaterial({
    map: textures.gravel.map,
    normalMap: textures.gravel.normalMap,
    roughnessMap: textures.gravel.roughnessMap,
    aoMap: textures.gravel.aoMap,
    roughness: 0.94,
    side: THREE.DoubleSide,
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    map: textures.concrete.map,
    normalMap: textures.concrete.normalMap,
    roughnessMap: textures.concrete.roughnessMap,
    aoMap: textures.concrete.aoMap,
    roughness: 0.78,
  });
  disposables.push(gravelMat, concreteMat);

  buildRibbon(hw + 2.35, hw + 6.0, -0.02, -0.1, gravelMat, 140, undefined, -1);
  buildRibbon(hw + 2.35, hw + 6.0, -0.02, -0.1, gravelMat, 140, undefined, 1);

  // 4. Outer Track Safety Barriers: Corrugated Armco Guardrails + Tecpro Walls + Catch Fencing!
  const barrierMat = new THREE.MeshStandardMaterial({
    map: textures.barrierTecpro,
    normalMap: textures.armcoNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.42,
    metalness: 0.48,
    side: THREE.DoubleSide,
  });
  const fenceMat = new THREE.MeshStandardMaterial({
    map: textures.catchFence,
    transparent: true,
    alphaTest: 0.25,
    roughness: 0.48,
    metalness: 0.72,
    side: THREE.DoubleSide,
  });
  disposables.push(barrierMat, fenceMat);
  for (const sideSign of [-1, 1]) {
    const bVerts: number[] = [];
    const bUvs: number[] = [];
    const bIdxs: number[] = [];
    const fVerts: number[] = [];
    const fUvs: number[] = [];
    const fIdxs: number[] = [];
    for (let i = 0; i <= segCount; i++) {
      const sp = samples[i % segCount];
      const base = sp.pos.clone().addScaledVector(sp.right, sideSign * (hw + 6.0));
      bVerts.push(base.x, base.y - 0.15, base.z, base.x, base.y + 1.15, base.z);
      const u = (i / segCount) * 140;
      bUvs.push(u, 0, u, 1);

      fVerts.push(base.x, base.y + 1.15, base.z, base.x, base.y + 3.45, base.z);
      const fu = (i / segCount) * 280;
      fUvs.push(fu, 0, fu, 1);
    }
    for (let i = 0; i < segCount; i++) {
      const a = i * 2;
      bIdxs.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      fIdxs.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(bVerts, 3));
    bg.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
    bg.setIndex(bIdxs);
    bg.computeVertexNormals();
    const bm = new THREE.Mesh(bg, barrierMat);
    bm.castShadow = true;
    bm.receiveShadow = true;
    group.add(bm);

    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(fVerts, 3));
    fg.setAttribute('uv', new THREE.Float32BufferAttribute(fUvs, 2));
    fg.setIndex(fIdxs);
    fg.computeVertexNormals();
    const fm = new THREE.Mesh(fg, fenceMat);
    group.add(fm);
    disposables.push(bg, fg);
  }

  // Painted white FIA Starting Grid Boxes along the main straight!
  const gridMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65, polygonOffset: true, polygonOffsetFactor: -2 });
  const gridGeo = new THREE.PlaneGeometry(2.5, 0.22);
  const gridSideGeo = new THREE.PlaneGeometry(0.22, 3.6);
  for (let g = 0; g < 8; g++) {
    const sp = samples[(segCount - 4 - g * 2) % segCount];
    const lat = g % 2 === 0 ? -2.9 : 2.9;
    const p = sp.pos.clone().addScaledVector(sp.right, lat);
    const box = new THREE.Group();
    box.position.set(p.x, p.y + 0.045, p.z);
    box.lookAt(p.x + sp.tangent.x, p.y + 0.045, p.z + sp.tangent.z);
    const front = new THREE.Mesh(gridGeo, gridMat);
    front.rotation.x = -Math.PI / 2;
    front.position.z = 2.6;
    const left = new THREE.Mesh(gridSideGeo, gridMat);
    left.rotation.x = -Math.PI / 2;
    left.position.set(-1.14, 0, 0.9);
    const right = new THREE.Mesh(gridSideGeo, gridMat);
    right.rotation.x = -Math.PI / 2;
    right.position.set(1.14, 0, 0.9);
    box.add(front, left, right);
    group.add(box);
  }
  disposables.push(gridMat, gridGeo, gridSideGeo);

  // Trackside Catch-Fence Posts + DRS Green Zone Markers
  const postGeo = new THREE.CylinderGeometry(0.075, 0.095, 3.7, 6);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45, metalness: 0.8 });
  const postCount = Math.floor(segCount / 4) * 2;
  const posts = new THREE.InstancedMesh(postGeo, postMat, postCount);
  const pDummy = new THREE.Object3D();
  let pIdx = 0;
  for (let i = 0; i < segCount; i += 4) {
    const sp = samples[i];
    for (const sideSign of [-1, 1]) {
      if (pIdx >= postCount) break;
      const base = sp.pos.clone().addScaledVector(sp.right, sideSign * (hw + 6.12));
      pDummy.position.set(base.x, base.y + 1.85, base.z);
      pDummy.rotation.set(0, 0, sideSign * -0.06);
      pDummy.scale.set(1, 1, 1);
      pDummy.updateMatrix();
      posts.setMatrixAt(pIdx++, pDummy.matrix);
    }
  }
  posts.count = pIdx;
  posts.instanceMatrix.needsUpdate = true;
  group.add(posts);
  disposables.push(postGeo, postMat);

  // Braking Distance Boards (150m / 100m / 50m) & Green DRS Zone Signs
  const makeSignTex = (txt: string, bg: string, fg: string) => {
    const sc = document.createElement('canvas');
    sc.width = 256;
    sc.height = 128;
    const sx = sc.getContext('2d')!;
    sx.fillStyle = bg;
    sx.fillRect(0, 0, 256, 128);
    sx.strokeStyle = fg;
    sx.lineWidth = 8;
    sx.strokeRect(6, 6, 244, 116);
    sx.fillStyle = fg;
    sx.font = 'bold 74px monospace';
    sx.textAlign = 'center';
    sx.fillText(txt, 128, 92);
    const t = new THREE.CanvasTexture(sc);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const drsSignTex = makeSignTex('DRS', '#065f46', '#6ee7b7');
  const drsSignMat = new THREE.MeshStandardMaterial({ map: drsSignTex, roughness: 0.4, emissive: 0x059669, emissiveIntensity: 0.35 });
  const brk100Tex = makeSignTex('100', '#111827', '#f8fafc');
  const brk50Tex = makeSignTex('50', '#991b1b', '#f8fafc');
  const brk100Mat = new THREE.MeshStandardMaterial({ map: brk100Tex, roughness: 0.42 });
  const brk50Mat = new THREE.MeshStandardMaterial({ map: brk50Tex, roughness: 0.42 });
  const signGeo = new THREE.BoxGeometry(2.6, 1.3, 0.14);
  const brkGeo = new THREE.BoxGeometry(1.75, 1.05, 0.12);
  for (let i = 1; i < segCount; i++) {
    if (samples[i].drsZone && !samples[i - 1].drsZone) {
      const sp = samples[i];
      const sg = new THREE.Mesh(signGeo, drsSignMat);
      const pos = sp.pos.clone().addScaledVector(sp.right, -(hw + 6.9));
      sg.position.set(pos.x, pos.y + 2.2, pos.z);
      sg.lookAt(pos.x + sp.tangent.x, pos.y + 2.2, pos.z + sp.tangent.z);
      group.add(sg);
    }
    // Braking zone countdown boards before sharp hairpins/chicanes
    if (i % 14 === 0 && Math.abs(samples[(i + 12) % segCount].curvature) > 4.2 && Math.abs(samples[i].curvature) < 2.2) {
      const side = samples[(i + 12) % segCount].curvature > 0 ? 1 : -1;
      for (const [off, mat] of [[6, brk50Mat], [12, brk100Mat]] as Array<[number, THREE.MeshStandardMaterial]>) {
        const spb = samples[(i - off + segCount) % segCount];
        const b = new THREE.Mesh(brkGeo, mat);
        const bp = spb.pos.clone().addScaledVector(spb.right, side * (hw + 6.5));
        b.position.set(bp.x, bp.y + 1.55, bp.z);
        b.lookAt(spb.pos.x - spb.tangent.x * 18, bp.y + 1.55, spb.pos.z - spb.tangent.z * 18);
        group.add(b);
      }
    }
  }
  disposables.push(drsSignTex, drsSignMat, brk100Tex, brk50Tex, brk100Mat, brk50Mat, signGeo, brkGeo);

  // 5. Rolling Procedural Terrain Ground Plane (stays safely below lowest track point so bridge/dips never clip!)
  let minTrackY = 0;
  for (const s of samples) minTrackY = Math.min(minTrackY, s.pos.y);
  const getTerrainHeight = (x: number, z: number) => {
    const dCenter = Math.hypot(x - 200, z + 200);
    const hillMask = THREE.MathUtils.smoothstep(dCenter, 620, 1180);
    const h = noise.fbm2(x * 0.0022, z * 0.0022, 4) * 115 * hillMask;
    return minTrackY - 1.4 + Math.max(0, h);
  };
  const terrainSize = 2600;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, 96, 96);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < tPos.count; i++) {
    tPos.setY(i, getTerrainHeight(tPos.getX(i), tPos.getZ(i)));
  }
  terrainGeo.computeVertexNormals();
  const grassMat = new THREE.MeshStandardMaterial({
    map: textures.grass.map,
    normalMap: textures.grass.normalMap,
    roughnessMap: textures.grass.roughnessMap,
    aoMap: textures.grass.aoMap,
    roughness: 0.9,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, grassMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);
  disposables.push(terrainGeo, grassMat);

  // 6. Start/Finish Line Checkered Strip + Gantry Bridge + 5 Real Race Countdown Lights!
  const startLineCanvas = document.createElement('canvas');
  startLineCanvas.width = 256;
  startLineCanvas.height = 64;
  const sCtx = startLineCanvas.getContext('2d')!;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 16; c++) {
      sCtx.fillStyle = (r + c) % 2 === 0 ? '#f8fafc' : '#111827';
      sCtx.fillRect(c * 16, r * 16, 16, 16);
    }
  }
  const checkerTex = new THREE.CanvasTexture(startLineCanvas);
  checkerTex.colorSpace = THREE.SRGBColorSpace;
  const checkerMat = new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.5 });
  const s0 = samples[0];
  const checkerWrap = new THREE.Group();
  checkerWrap.position.set(s0.pos.x, s0.pos.y + 0.04, s0.pos.z);
  checkerWrap.lookAt(s0.pos.x + s0.tangent.x, s0.pos.y + 0.04, s0.pos.z + s0.tangent.z);
  const checkerMesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.width, 2.8), checkerMat);
  checkerMesh.rotation.x = -Math.PI / 2;
  checkerWrap.add(checkerMesh);
  group.add(checkerWrap);
  disposables.push(checkerTex, checkerMat);

  // Gantry Truss & Countdown Lights
  const gantry = new THREE.Group();
  gantry.position.copy(s0.pos);
  gantry.lookAt(s0.pos.clone().add(s0.tangent));
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e242e, roughness: 0.42, metalness: 0.78 });
  const gSpan = cfg.width + 6.4;
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 9.2, 1.1), darkMetal);
    leg.position.set(side * (gSpan * 0.5), 4.6, 0);
    leg.castShadow = true;
    gantry.add(leg);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(gSpan + 1.2, 1.65, 1.8), darkMetal);
  beam.position.set(0, 8.6, 0);
  beam.castShadow = true;
  gantry.add(beam);

  // Glowing APEX GP gantry banner
  const banCanvas = document.createElement('canvas');
  banCanvas.width = 1024;
  banCanvas.height = 160;
  const bCtx = banCanvas.getContext('2d')!;
  bCtx.fillStyle = '#0c0f15';
  bCtx.fillRect(0, 0, 1024, 160);
  bCtx.fillStyle = '#ef4444';
  bCtx.fillRect(0, 0, 1024, 14);
  bCtx.fillRect(0, 146, 1024, 14);
  bCtx.fillStyle = '#f8fafc';
  bCtx.font = 'italic 900 78px sans-serif';
  bCtx.textAlign = 'center';
  bCtx.fillText(`APEX // GP  •  ${id.toUpperCase()}`, 512, 106);
  const banTex = new THREE.CanvasTexture(banCanvas);
  banTex.colorSpace = THREE.SRGBColorSpace;
  const banMat = new THREE.MeshStandardMaterial({ map: banTex, emissiveMap: banTex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.35 });
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(gSpan - 1.2, 1.45), banMat);
  banner.position.set(0, 8.6, 0.92);
  gantry.add(banner);
  const bannerBack = banner.clone();
  bannerBack.position.z = -0.92;
  bannerBack.rotation.y = Math.PI;
  gantry.add(bannerBack);

  // 5 Official F1 Countdown Light Pods
  const startLights: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 5; i++) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.25, 0.55), darkMetal);
    pod.position.set(-2.6 + i * 1.3, 7.2, 0);
    gantry.add(pod);
    const lMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff1111, emissiveIntensity: 0, roughness: 0.15 });
    startLights.push(lMat);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.32, 16), lMat);
    lens.position.set(0, 0, -0.29);
    lens.rotation.y = Math.PI;
    pod.add(lens);
    const lensF = new THREE.Mesh(new THREE.CircleGeometry(0.32, 16), lMat);
    lensF.position.set(0, 0, 0.29);
    pod.add(lensF);
  }
  group.add(gantry);
  disposables.push(darkMetal, banTex, banMat);

  // 7. Architectural GP Grandstands: Space-Frame Arches, VIP Glass Paddock Boxes, Crowd Bleachers & Wave Tensile SSS Canopy!
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f7fb,
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  applySubsurfaceScattering(canopyMat, {
    color: '#ffe8c8',
    strength: 0.78,
    power: 2.2,
    ambient: 0.25,
    sunDirRef,
    sunColorRef,
    enabledRef: sssEnabledRef,
  });
  const crowdMat = new THREE.MeshStandardMaterial({
    map: textures.crowdBleachers,
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  const vipGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1d2e,
    roughness: 0.06,
    metalness: 0.82,
    clearcoat: 1.0,
    envMapIntensity: 1.9,
  });
  const trussMat = new THREE.MeshStandardMaterial({
    color: 0xc8d0da,
    roughness: 0.32,
    metalness: 0.85,
  });
  disposables.push(canopyMat, crowdMat, vipGlassMat, trussMat);

  // Sculpted hyperbolic wave roof geometry (local +Z faces toward the track, opening upward!)
  const waveRoofGeo = new THREE.PlaneGeometry(48, 14.5, 24, 8);
  waveRoofGeo.rotateX(-Math.PI / 2);
  const wPos = waveRoofGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < wPos.count; i++) {
    const lx = wPos.getX(i);
    const lz = wPos.getZ(i);
    const arch = Math.cos((lx / 24) * Math.PI * 0.5) * 1.1;
    const wave = Math.sin((lx / 48) * Math.PI * 6) * 0.55;
    wPos.setY(i, arch + wave + lz * 0.12);
  }
  waveRoofGeo.computeVertexNormals();
  disposables.push(waveRoofGeo);

  const bowlGeo = new THREE.PlaneGeometry(47, 11.2);
  disposables.push(bowlGeo);

  const standIndices = [8, 22, 580, 310, 445];
  for (let idx = 0; idx < standIndices.length; idx++) {
    const sp = samples[standIndices[idx] % segCount];
    const side = idx % 2 === 0 ? 1 : -1;
    const st = new THREE.Group();
    const pos = sp.pos.clone().addScaledVector(sp.right, side * (hw + 20.5));
    st.position.copy(pos);
    // Point local +Z directly toward the track centerline regardless of left/right side!
    st.lookAt(sp.pos.x, pos.y, sp.pos.z);

    // Concrete base fascia facing track
    const baseWall = new THREE.Mesh(new THREE.BoxGeometry(48, 2.6, 2.2), concreteMat);
    baseWall.position.set(0, 1.3, 4.5);
    baseWall.castShadow = true;
    baseWall.receiveShadow = true;
    st.add(baseWall);

    // Sloped crowd seating bowl angled cleanly toward track (+Z)
    const bowlMesh = new THREE.Mesh(bowlGeo, crowdMat);
    bowlMesh.position.set(0, 5.2, -0.4);
    bowlMesh.rotation.x = -0.82;
    bowlMesh.receiveShadow = true;
    st.add(bowlMesh);

    // VIP Paddock Club reflective glass hospitality suites behind/above bleachers (-Z)
    const vip = new THREE.Mesh(new THREE.BoxGeometry(46, 3.2, 4.2), vipGlassMat);
    vip.position.set(0, 9.2, -5.2);
    st.add(vip);

    // Curved steel cantilever space-frame arch ribs
    for (let r = -20; r <= 20; r += 8) {
      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(r, 0, -7.6),
        new THREE.Vector3(r, 11.4, -7.2),
        new THREE.Vector3(r, 12.6, -1.0),
        new THREE.Vector3(r, 13.0, 6.5),
      ]);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.24, 6, false), trussMat);
      rib.castShadow = true;
      st.add(rib);
    }

    // Sweeping wave tensile SSS roof canopy
    const roof = new THREE.Mesh(waveRoofGeo, canopyMat);
    roof.position.set(0, 11.7, -0.4);
    roof.castShadow = true;
    st.add(roof);
    group.add(st);
  }

  // 8. Trackside Floodlight Towers + Volumetric Light Cones (glow magically at dusk/night/storm!)
  const volumetricMats: THREE.ShaderMaterial[] = [];
  const floodlightBulbs: THREE.MeshStandardMaterial[] = [];
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff3d4,
    emissiveIntensity: 0,
    roughness: 0.2,
  });
  floodlightBulbs.push(bulbMat);
  const coneMatShared = createVolumetricConeMaterial('#fff2cc', 0.26);
  volumetricMats.push(coneMatShared);

  const poleGeo = new THREE.CylinderGeometry(0.22, 0.34, 19, 8);
  const headGeo = new THREE.BoxGeometry(4.2, 1.4, 0.6);
  const coneGeo = new THREE.ConeGeometry(11.5, 25, 20, 1, true);
  coneGeo.translate(0, -12.5, 0);
  disposables.push(poleGeo, headGeo, coneGeo, bulbMat, coneMatShared);

  for (let i = 0; i < segCount; i += 24) {
    const sp = samples[i];
    const side = (i / 24) % 2 === 0 ? 1 : -1;
    const base = sp.pos.clone().addScaledVector(sp.right, side * (hw + 9.2));
    const tower = new THREE.Group();
    tower.position.copy(base);

    const pole = new THREE.Mesh(poleGeo, darkMetal);
    pole.position.y = 9.5;
    pole.castShadow = true;
    tower.add(pole);

    const head = new THREE.Mesh(headGeo, bulbMat);
    head.position.set(-side * 0.8, 18.8, 0);
    head.lookAt(sp.pos.x, sp.pos.y + 1, sp.pos.z);
    tower.add(head);

    const cone = new THREE.Mesh(coneGeo, coneMatShared);
    cone.position.set(-side * 1.1, 18.5, 0);
    cone.rotation.z = side * -0.45;
    tower.add(cone);

    group.add(tower);
  }

  // 9. Suzuka Overpass Support Piers
  if (id === 'suzuka') {
    const pierGeo = new THREE.BoxGeometry(3.2, 15, 2.2);
    for (const sIdx of [490, 515]) {
      const sp = samples[sIdx % segCount];
      for (const side of [-1, 1]) {
        const pier = new THREE.Mesh(pierGeo, concreteMat);
        pier.position.set(
          sp.pos.x + sp.right.x * side * (hw + 2.5),
          sp.pos.y - 7.5,
          sp.pos.z + sp.right.z * side * (hw + 2.5)
        );
        pier.castShadow = true;
        pier.receiveShadow = true;
        group.add(pier);
      }
    }
    disposables.push(pierGeo);
  }

  // 10. REALISTIC BOTANICAL TREES: Tapering Trunks + Crossed Alpha-Cutout Painted Leaf Cluster Canopies w/ SSS!
  const treeCount = cfg.treeDensity;
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.44, 5.8, 8);
  trunkGeo.translate(0, 2.9, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.94 });

  // Build organic crossed botanical frond cluster geometry (zero lollipop spheres!)
  const buildFoliageClusterGeo = () => {
    const planes: Array<{ rx: number; ry: number; rz: number; y: number; s: number }> = [
      { rx: 0.12, ry: 0.0,  rz: 0.08, y: 7.4, s: 7.2 },
      { rx: -0.1, ry: 1.05, rz: -0.08, y: 7.8, s: 6.8 },
      { rx: 0.15, ry: 2.1,  rz: 0.1,  y: 7.2, s: 6.9 },
      { rx: 0.55, ry: 0.4,  rz: 0.0,  y: 9.1, s: 5.6 },
      { rx: -0.52, ry: 1.9, rz: 0.05, y: 8.8, s: 5.4 },
      { rx: 0.35, ry: 3.1,  rz: -0.2, y: 6.1, s: 5.8 },
    ];
    const verts: number[] = [];
    const norms: number[] = [];
    const uvs: number[] = [];
    const idxs: number[] = [];
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const v = new THREE.Vector3();
    let vOff = 0;
    for (const pl of planes) {
      e.set(pl.rx, pl.ry, pl.rz);
      q.setFromEuler(e);
      const hs = pl.s * 0.5;
      const corners = [
        [-hs, -hs * 0.85, 0, 0, 0],
        [hs,  -hs * 0.85, 0, 1, 0],
        [hs,   hs * 0.85, 0, 1, 1],
        [-hs,  hs * 0.85, 0, 0, 1],
      ];
      for (const [cx, cy, cz, cu, cv] of corners) {
        v.set(cx, cy, cz).applyQuaternion(q);
        verts.push(v.x, v.y + pl.y, v.z);
        // Outward spherical canopy normals give lush soft sunlight shading!
        const n = new THREE.Vector3(v.x, v.y + 1.8, v.z).normalize();
        norms.push(n.x, n.y, n.z);
        uvs.push(cu, cv);
      }
      idxs.push(vOff, vOff + 1, vOff + 2, vOff, vOff + 2, vOff + 3);
      vOff += 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(norms, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(idxs);
    return g;
  };
  const crownGeo = buildFoliageClusterGeo();
  const crownMat = new THREE.MeshStandardMaterial({
    map: textures.leafCluster,
    alphaTest: 0.36,
    roughness: 0.72,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  applySubsurfaceScattering(crownMat, {
    color: id === 'suzuka' ? '#b8da5a' : '#80da4c',
    strength: 0.72,
    power: 2.6,
    ambient: 0.24,
    sunDirRef,
    sunColorRef,
    enabledRef: sssEnabledRef,
  });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
  trunks.castShadow = true;
  crowns.castShadow = true;
  crowns.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const cTmp = new THREE.Color();

  let placed = 0;
  let attempts = 0;
  while (placed < treeCount && attempts < treeCount * 8) {
    attempts++;
    const sp = samples[Math.floor(noise.hash2(attempts, 1.7) * segCount)];
    const side = noise.hash2(attempts, 4.3) > 0.5 ? 1 : -1;
    const distOff = hw + 18 + Math.pow(noise.hash2(attempts, 7.9), 1.4) * 140;
    const x = sp.pos.x + sp.right.x * side * distOff;
    const z = sp.pos.z + sp.right.z * side * distOff;

    let clear = true;
    for (let k = 0; k < segCount; k += 6) {
      const other = samples[k];
      const dx = x - other.pos.x;
      const dz = z - other.pos.z;
      if (dx * dx + dz * dz < (hw + 14) * (hw + 14)) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;

    const sc = 0.8 + noise.hash2(attempts, 11.1) * 1.15;
    // Plant trees flush on actual rolling terrain elevation (no floating/sunken trees at Spa!)
    const groundY = getTerrainHeight(x, z);
    dummy.position.set(x, groundY - 0.15, z);
    dummy.rotation.set(0, noise.hash2(attempts, 13.4) * Math.PI * 2, 0);
    dummy.scale.set(sc, sc * (0.9 + noise.hash2(attempts, 17.2) * 0.45), sc);
    dummy.updateMatrix();
    trunks.setMatrixAt(placed, dummy.matrix);
    crowns.setMatrixAt(placed, dummy.matrix);

    const hShift = noise.hash2(attempts, 19.7);
    if (id === 'suzuka' && hShift > 0.72) {
      cTmp.setHSL(0.08 + hShift * 0.04, 0.74, 0.56);
    } else {
      cTmp.setHSL(0.28 + hShift * 0.06, 0.25, 0.78 + hShift * 0.22);
    }
    crowns.setColorAt(placed, cTmp);
    placed++;
  }
  trunks.count = placed;
  crowns.count = placed;
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
  group.add(trunks, crowns);
  disposables.push(trunkGeo, trunkMat, crownGeo, crownMat);

  // Fast closest-point query with local window hint (plus Y-check for Suzuka Figure-8 overpass!)
  const queryClosest = (x: number, z: number, hintIdx = -1, yHint?: number): ClosestTrackInfo => {
    let bestIdx = 0;
    let bestScore = Infinity;

    const evalIdx = (i: number) => {
      const idx = ((i % segCount) + segCount) % segCount;
      const sp = samples[idx];
      const dx = x - sp.pos.x;
      const dz = z - sp.pos.z;
      let score = dx * dx + dz * dz;
      if (yHint !== undefined) {
        const dy = Math.abs(yHint - sp.pos.y);
        if (dy > 4.5) score += dy * dy * 18; // Strongly prefer matching deck on Suzuka overpass!
      }
      if (score < bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    };

    if (hintIdx >= 0) {
      for (let off = -18; off <= 18; off++) evalIdx(hintIdx + off);
      if (bestScore > 900) {
        for (let i = 0; i < segCount; i += 2) evalIdx(i);
      }
    } else {
      for (let i = 0; i < segCount; i += 2) evalIdx(i);
      for (let off = -3; off <= 3; off++) evalIdx(bestIdx + off);
    }

    const sp = samples[bestIdx];
    // Continuous segment interpolation along [bestIdx-1 .. bestIdx .. bestIdx+1] so track height NEVER jumps or sinks on steep slopes!
    const prevIdx = (bestIdx - 1 + segCount) % segCount;
    const nextIdx = (bestIdx + 1) % segCount;
    const relX = x - sp.pos.x;
    const relZ = z - sp.pos.z;
    const along = relX * sp.tangent.x + relZ * sp.tangent.z;
    const adj = along >= 0 ? samples[nextIdx] : samples[prevIdx];
    const segVecX = adj.pos.x - sp.pos.x;
    const segVecZ = adj.pos.z - sp.pos.z;
    const segLenSq = Math.max(0.001, segVecX * segVecX + segVecZ * segVecZ);
    const tSeg = clamp((relX * segVecX + relZ * segVecZ) / segLenSq, 0, 1);

    const interpPos = new THREE.Vector3().lerpVectors(sp.pos, adj.pos, tSeg);
    const interpRight = new THREE.Vector3().lerpVectors(sp.right, adj.right, tSeg).normalize();
    const interpTangent = new THREE.Vector3().lerpVectors(sp.tangent, adj.tangent, tSeg).normalize();
    const interpNormal = new THREE.Vector3().lerpVectors(sp.normal, adj.normal, tSeg).normalize();
    const interpBank = sp.bank + (adj.bank - sp.bank) * tSeg;
    const interpS = along >= 0
      ? (sp.s + (((adj.s - sp.s) + 1) % 1) * tSeg) % 1
      : (adj.s + (((sp.s - adj.s) + 1) % 1) * (1 - tSeg)) % 1;

    const iRelX = x - interpPos.x;
    const iRelZ = z - interpPos.z;
    const lateral = iRelX * interpRight.x + iRelZ * interpRight.z;
    const absLat = Math.abs(lateral);
    const onKerb =
      absLat >= sp.halfWidth - 0.15 &&
      absLat <= sp.halfWidth + 1.55 &&
      ((lateral < 0 && sp.hasKerbL) || (lateral > 0 && sp.hasKerbR));

    let surface: ClosestTrackInfo['surface'] = 'asphalt';
    if (onKerb) surface = 'kerb';
    else if (absLat > sp.halfWidth + 4.5) surface = 'grass';
    else if (absLat > sp.halfWidth + 0.15) surface = 'gravel';

    return {
      sample: {
        ...sp,
        s: interpS,
        pos: interpPos,
        right: interpRight,
        tangent: interpTangent,
        normal: interpNormal,
        bank: interpBank,
      },
      index: bestIdx,
      lateral,
      surface,
      height: interpPos.y + Math.sin(interpBank) * lateral,
      distSq: iRelX * iRelX + iRelZ * iRelZ,
    };
  };

  return {
    id,
    group,
    trackMesh,
    samples,
    totalLength,
    minimapPoints,
    startLights,
    wetUniforms,
    volumetricMats,
    floodlightBulbs,
    sunDirRef,
    sunColorRef,
    sssEnabledRef,
    queryClosest,
    setStartLights: (litCount: number, green: boolean) => {
      for (let i = 0; i < 5; i++) {
        if (green) {
          startLights[i].emissive.setHex(0x22c55e);
          startLights[i].emissiveIntensity = 3.2;
        } else {
          startLights[i].emissive.setHex(0xff1111);
          startLights[i].emissiveIntensity = i < litCount ? 3.5 : 0.05;
        }
      }
    },
    updateVisuals: (weather, sunDir, sunColor, skyColor, groundColor, fogColor, elapsed, opts) => {
      sunDirRef.value.copy(sunDir);
      sunColorRef.value.copy(sunColor);
      sssEnabledRef.value = opts.sss ? 1 : 0;

      wetUniforms.uSunDir.value.copy(sunDir);
      wetUniforms.uSunColor.value.copy(sunColor);
      wetUniforms.uSkyColor.value.copy(skyColor);
      wetUniforms.uGroundColor.value.copy(groundColor);
      wetUniforms.uFogColor.value.copy(fogColor);
      wetUniforms.uFogDensity.value = weather.fogDensity;
      wetUniforms.uWetness.value = weather.wetness;
      wetUniforms.uRainIntensity.value = weather.rainIntensity;
      wetUniforms.uTime.value = elapsed;
      wetUniforms.uFloodlights.value = weather.floodlights;
      wetUniforms.uAoEnabled.value = opts.ao ? 1 : 0;
      wetUniforms.uUsePlanarReflection.value = opts.planarRefl ? 1 : 0;
      wetUniforms.uReflectionMap.value = opts.reflMap;
      wetUniforms.uReflectionMatrix.value.copy(opts.reflMatrix);

      for (const bm of floodlightBulbs) {
        bm.emissiveIntensity = weather.floodlights * 3.8;
      }
      for (const vm of volumetricMats) {
        vm.uniforms.uTime.value = elapsed;
        vm.uniforms.uEnabled.value = opts.volumetric ? 1 : 0;
        vm.uniforms.uIntensity.value = weather.floodlights * (0.22 + weather.rainIntensity * 0.16);
        vm.uniforms.uFogBoost.value = 1 + weather.fogDensity * 180;
      }
    },
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}
