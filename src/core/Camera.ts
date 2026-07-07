import * as THREE from 'three';

export class CameraSetup {
  camera: THREE.PerspectiveCamera;
  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
    this.camera.position.set(0, 30, 40);
    this.camera.lookAt(0, 0, 0);
  }
  onResize(aspect: number) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
