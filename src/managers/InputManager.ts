import * as THREE from 'three';

export class InputManager {
  camera: THREE.Camera;
  canvas: HTMLCanvasElement;
  scene: THREE.Scene;
  raycaster = new THREE.Raycaster();

  constructor(camera: THREE.Camera, canvas: HTMLCanvasElement, scene: THREE.Scene) {
    this.camera = camera;
    this.canvas = canvas;
    this.scene = scene;
  }

  getMouseNDC(clientX: number, clientY: number) {
    const rect = this.canvas.getBoundingClientRect();
    return new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  getGroundIntersection(clientX: number, clientY: number): THREE.Vector3 | null {
    const ndc = this.getMouseNDC(clientX, clientY);
    this.raycaster.setFromCamera(ndc, this.camera as THREE.PerspectiveCamera);
    const objs = this.scene.children.filter((c) => c.name === 'ground');
    const intersects = this.raycaster.intersectObjects(objs, true);
    if (intersects.length > 0) return intersects[0].point;
    return null;
  }

  onPointerMove(fn: (pos: THREE.Vector3 | null, ev: PointerEvent) => void) {
    this.canvas.addEventListener('pointermove', (ev) => {
      const p = this.getGroundIntersection(ev.clientX, ev.clientY);
      fn(p, ev);
    });
  }

  onClick(fn: (pos: THREE.Vector3 | null, ev: PointerEvent) => void) {
    this.canvas.addEventListener('pointerdown', (ev) => {
      const p = this.getGroundIntersection(ev.clientX, ev.clientY);
      fn(p, ev);
    });
  }
}
