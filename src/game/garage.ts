// Interactive 3D Showroom Garage with Real Planar Reflections, Volumetric Spotlights, Dust Motes & HDRI Studio IBL
import * as THREE from 'three';
import type { CarConfig, GraphicsSettings } from '../types';
import { buildF1Car, type BuiltF1Car } from './carBuilder';
import { PlanarReflection } from '../engine/planarReflection';
import { getTextureLibrary } from '../engine/textures';
import { createShowroomFloorMaterial } from '../shaders/showroomFloor.glsl';
import { createVolumetricConeMaterial } from '../shaders/volumetric.glsl';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export class GarageScene {
  public scene = new THREE.Scene();
  public camera: THREE.PerspectiveCamera;
  public sunDir = new THREE.Vector3(0.4, 0.8, 0.4).normalize();
  public sunColor = new THREE.Color('#fff2dc');

  private car: BuiltF1Car | null = null;
  private floorMesh: THREE.Mesh;
  private floorMat: THREE.ShaderMaterial;
  private planar: PlanarReflection;
  private volumetricMats: THREE.ShaderMaterial[] = [];
  private dustPoints: THREE.Points;
  private envRT: THREE.WebGLRenderTarget;
  private orbitYaw = 0.62;
  private orbitPitch = 0.22;
  private orbitDist = 7.4;
  private targetYaw = 0.62;
  private targetPitch = 0.22;
  private targetDist = 7.4;
  private isDragging = false;
  private lastX = 0;
  private lastY = 0;
  private autoRotate = true;
  private rimLight: THREE.SpotLight;

  constructor(renderer: THREE.WebGLRenderer, aspect: number) {
    this.scene.background = new THREE.Color('#090b10');
    this.scene.fog = new THREE.FogExp2('#090b10', 0.036);

    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.15, 100);
    this.planar = new PlanarReflection(640, 360);

    // Mirror-polished studio epoxy floor with real planar reflections
    const textures = getTextureLibrary();
    this.floorMat = createShowroomFloorMaterial(
      this.planar.texture,
      this.planar.textureMatrix,
      textures.showroomRoughness
    );
    this.floorMesh = new THREE.Mesh(new THREE.CircleGeometry(34, 64), this.floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.receiveShadow = true;
    this.scene.add(this.floorMesh);

    // Architectural F1 Technology Center Light-Tunnel Cyclorama & Overhead Softbox Strips!
    const archMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.62, metalness: 0.42 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0c131d, roughness: 0.08, metalness: 0.85, clearcoat: 1.0, transparent: true, opacity: 0.45 });
    const softboxMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f8ff, emissiveIntensity: 3.4 });

    // Overhead longitudinal LED softbox bank (paints long razor-sharp studio specular streaks across curved F1 bodywork!)
    for (const sx of [-2.4, 0, 2.4]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 9.8), softboxMat);
      strip.position.set(sx, 4.35, 0);
      this.scene.add(strip);
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 10.1), archMat);
      housing.position.set(sx, 4.44, 0);
      this.scene.add(housing);
    }

    // Sweeping architectural steel tunnel arches framing the car
    for (const az of [-6.2, -3.1, 0, 3.1, 6.2]) {
      const archCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-9.2, 0, az),
        new THREE.Vector3(-8.4, 3.6, az),
        new THREE.Vector3(-4.2, 5.1, az),
        new THREE.Vector3(0, 5.3, az),
        new THREE.Vector3(4.2, 5.1, az),
        new THREE.Vector3(8.4, 3.6, az),
        new THREE.Vector3(9.2, 0, az),
      ]);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 28, 0.14, 10, false), archMat);
      this.scene.add(rib);
    }

    // Curved reflective backdrop louvers & glass bay walls
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6.8, 1.35), archMat);
      fin.position.set(Math.sin(a) * 14.5, 3.4, Math.cos(a) * 14.5);
      fin.rotation.y = a;
      this.scene.add(fin);
      if (i % 2 === 0) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.06, 5.6, 4.2), glassMat);
        pane.position.set(Math.sin(a) * 12.2, 2.8, Math.cos(a) * 12.2);
        pane.rotation.y = a;
        this.scene.add(pane);
      }
    }

    // Accent halo strip ring embedded around overhead bay
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.055, 12, 72), softboxMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 4.68;
    this.scene.add(ring);

    // Studio key, fill & colored rim spotlights
    const hemi = new THREE.HemisphereLight(0xaec6f0, 0x101218, 0.52);
    this.scene.add(hemi);

    const key = new THREE.SpotLight(0xfff6e8, 120, 32, Math.PI * 0.28, 0.65, 1.3);
    key.position.set(5.5, 7.5, 5.2);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    this.rimLight = new THREE.SpotLight(0xff2e4c, 85, 28, Math.PI * 0.3, 0.7, 1.4);
    this.rimLight.position.set(-6.5, 4.2, -5.8);
    this.scene.add(this.rimLight);

    const fill = new THREE.PointLight(0x88b8ff, 18, 22);
    fill.position.set(-5.0, 2.6, 5.0);
    this.scene.add(fill);

    // Overhead volumetric spotlight cones (dramatic cinema haze!)
    const coneSpecs = [
      { pos: [0, 5.2, 0], color: '#e2efff', intensity: 0.14, r: 4.2, h: 5.5, rx: 0, rz: 0 },
      { pos: [4.2, 5.0, 3.8], color: '#fff2d6', intensity: 0.12, r: 2.8, h: 5.8, rx: -0.35, rz: 0.35 },
      { pos: [-4.6, 4.6, -4.2], color: '#ff3b5c', intensity: 0.11, r: 2.6, h: 5.4, rx: 0.35, rz: -0.35 },
    ];
    for (const c of coneSpecs) {
      const mat = createVolumetricConeMaterial(c.color, c.intensity);
      this.volumetricMats.push(mat);
      const geo = new THREE.ConeGeometry(c.r, c.h, 24, 1, true);
      geo.translate(0, -c.h / 2, 0);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(c.pos[0], c.pos[1], c.pos[2]);
      m.rotation.set(c.rx, 0, c.rz);
      this.scene.add(m);
    }

    // Floating dust motes illuminated inside the garage volumetric shafts
    const dustCount = 260;
    const dPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 0.8 + Math.random() * 7.5;
      dPos[i * 3] = Math.cos(ang) * rad;
      dPos[i * 3 + 1] = 0.35 + Math.random() * 4.5;
      dPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    const dMat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.04,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(dGeo, dMat);
    this.scene.add(this.dustPoints);
  }

  public setCar(cfg: CarConfig): void {
    if (this.car) {
      this.scene.remove(this.car.root);
      this.car.dispose();
    }
    this.car = buildF1Car(cfg, true);
    this.car.root.position.set(0, 0, 0);
    this.scene.add(this.car.root);
    this.floorMat.uniforms.uAccent.value.set(cfg.accentColor);
    this.rimLight.color.set(cfg.accentColor);
  }

  public attachPointerControls(el: HTMLElement): () => void {
    const down = (e: PointerEvent) => {
      if (e.target !== el && (e.target as HTMLElement)?.closest?.('.ui-interactive')) return;
      this.isDragging = true;
      this.autoRotate = false;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
    };
    const move = (e: PointerEvent) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.targetYaw -= dx * 0.008;
      this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dy * 0.005, 0.06, 0.92);
    };
    const up = () => {
      this.isDragging = false;
    };
    const wheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement)?.closest?.('.ui-interactive')) return;
      this.targetDist = THREE.MathUtils.clamp(this.targetDist + e.deltaY * 0.004, 4.1, 10.5);
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    el.addEventListener('wheel', wheel, { passive: true });
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('wheel', wheel);
    };
  }

  public setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  public setFraming(menuMode: boolean): void {
    this.autoRotate = true;
    this.targetDist = menuMode ? 7.8 : 6.2;
    this.targetPitch = menuMode ? 0.22 : 0.24;
  }

  public updateAndRender(
    renderer: THREE.WebGLRenderer,
    dt: number,
    elapsed: number,
    graphics: GraphicsSettings,
    postRender: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void
  ): void {
    if (this.autoRotate) {
      this.targetYaw += dt * 0.22;
    }
    this.orbitYaw += (this.targetYaw - this.orbitYaw) * Math.min(1, dt * 6);
    this.orbitPitch += (this.targetPitch - this.orbitPitch) * Math.min(1, dt * 6);
    this.orbitDist += (this.targetDist - this.orbitDist) * Math.min(1, dt * 6);

    const cx = Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDist;
    const cy = 0.55 + Math.sin(this.orbitPitch) * this.orbitDist;
    const cz = Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(0, 0.52, -0.1);

    if (this.car) {
      this.car.updateVisuals({
        steer: Math.sin(elapsed * 0.55) * 0.14,
        wheelSpin: 0,
        pitch: 0,
        roll: 0,
        heave: 0,
        brakeHeat: 0.15 + 0.1 * Math.sin(elapsed * 1.4),
        braking: false,
        drsOpen: Math.sin(elapsed * 0.7) > 0.35,
        rpmRatio: 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(elapsed * 2.1)),
        rainMode: false,
        elapsed,
      });
    }

    this.dustPoints.rotation.y = elapsed * 0.03;
    this.floorMat.uniforms.uTime.value = elapsed;
    this.floorMat.uniforms.uUsePlanar.value = graphics.planarReflection ? 1 : 0;

    for (const vm of this.volumetricMats) {
      vm.uniforms.uTime.value = elapsed;
      vm.uniforms.uEnabled.value = graphics.volumetricLight ? 1 : 0;
    }

    if (graphics.planarReflection) {
      this.planar.render(renderer, this.scene, this.camera, 0.0, [this.floorMesh]);
    }
    postRender(this.scene, this.camera);
  }

  public dispose(): void {
    this.car?.dispose();
    this.planar.dispose();
    this.envRT.dispose();
    this.floorMat.dispose();
    this.floorMesh.geometry.dispose();
    for (const vm of this.volumetricMats) vm.dispose();
  }
}
