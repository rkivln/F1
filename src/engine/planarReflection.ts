// Real Mirrored-Camera Planar Reflection Renderer
// Captures the live 3D scene reflected across a horizontal plane (showroom floor or wet track plane)
import * as THREE from 'three';

export class PlanarReflection {
  public renderTarget: THREE.WebGLRenderTarget;
  public textureMatrix: THREE.Matrix4;
  private virtualCamera: THREE.PerspectiveCamera;
  private clipPlane = new THREE.Plane();
  private normal = new THREE.Vector3(0, 1, 0);
  private targetPos = new THREE.Vector3();
  private camPos = new THREE.Vector3();
  private lookAtPos = new THREE.Vector3();
  private rotationMatrix = new THREE.Matrix4();
  private viewDir = new THREE.Vector3();
  private clipVec = new THREE.Vector4();
  private q = new THREE.Vector4();

  constructor(width = 512, height = 512) {
    this.renderTarget = new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: true,
    });
    this.textureMatrix = new THREE.Matrix4();
    this.virtualCamera = new THREE.PerspectiveCamera();
  }

  public get texture(): THREE.Texture {
    return this.renderTarget.texture;
  }

  public setSize(width: number, height: number): void {
    const w = Math.max(128, Math.floor(width));
    const h = Math.max(128, Math.floor(height));
    if (this.renderTarget.width !== w || this.renderTarget.height !== h) {
      this.renderTarget.setSize(w, h);
    }
  }

  public render(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    planeY: number,
    hideObjects: THREE.Object3D[] = []
  ): void {
    const prevVisibility = hideObjects.map((o) => o.visible);
    hideObjects.forEach((o) => {
      o.visible = false;
    });

    this.targetPos.set(0, planeY, 0);
    this.normal.set(0, 1, 0);

    camera.getWorldPosition(this.camPos);
    const view = new THREE.Vector3().subVectors(this.targetPos, this.camPos);
    if (view.dot(this.normal) > 0) {
      hideObjects.forEach((o, i) => {
        o.visible = prevVisibility[i];
      });
      return;
    }

    // Mirror camera position across horizontal plane y = planeY
    view.reflect(this.normal).negate().add(this.targetPos);

    this.rotationMatrix.extractRotation(camera.matrixWorld);
    this.lookAtPos.set(0, 0, -1).applyMatrix4(this.rotationMatrix).add(this.camPos);
    const targetRefl = new THREE.Vector3().subVectors(this.targetPos, this.lookAtPos);
    targetRefl.reflect(this.normal).negate().add(this.targetPos);

    this.virtualCamera.position.copy(view);
    this.virtualCamera.up.set(0, 1, 0).applyMatrix4(this.rotationMatrix).reflect(this.normal);
    this.virtualCamera.lookAt(targetRefl);
    this.virtualCamera.fov = camera.fov;
    this.virtualCamera.aspect = camera.aspect;
    this.virtualCamera.near = camera.near;
    this.virtualCamera.far = camera.far;
    this.virtualCamera.updateMatrixWorld();
    this.virtualCamera.projectionMatrix.copy(camera.projectionMatrix);

    // Build projective UV matrix matching Three.js Reflector math
    this.textureMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0
    );
    this.textureMatrix.multiply(this.virtualCamera.projectionMatrix);
    this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse);

    // Oblique near-plane clipping so geometry below planeY never leaks into reflection
    this.clipPlane.setFromNormalAndCoplanarPoint(this.normal, this.targetPos);
    this.clipPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse);
    this.clipVec.set(
      this.clipPlane.normal.x,
      this.clipPlane.normal.y,
      this.clipPlane.normal.z,
      this.clipPlane.constant + 0.02
    );

    const proj = this.virtualCamera.projectionMatrix;
    this.q.x = (Math.sign(this.clipVec.x) + proj.elements[8]) / proj.elements[0];
    this.q.y = (Math.sign(this.clipVec.y) + proj.elements[9]) / proj.elements[5];
    this.q.z = -1.0;
    this.q.w = (1.0 + proj.elements[10]) / proj.elements[14];
    this.clipVec.multiplyScalar(2.0 / this.clipVec.dot(this.q));
    proj.elements[2] = this.clipVec.x;
    proj.elements[6] = this.clipVec.y;
    proj.elements[10] = this.clipVec.z + 1.0 - 0.003;
    proj.elements[14] = this.clipVec.w;

    const prevRT = renderer.getRenderTarget();
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    const prevXr = renderer.xr.enabled;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;

    renderer.setRenderTarget(this.renderTarget);
    renderer.clear();
    renderer.render(scene, this.virtualCamera);

    renderer.setRenderTarget(prevRT);
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    renderer.xr.enabled = prevXr;

    hideObjects.forEach((o, i) => {
      o.visible = prevVisibility[i];
    });
    void this.viewDir;
  }

  public dispose(): void {
    this.renderTarget.dispose();
  }
}
