import * as THREE from 'three';

export class Renderer {
  renderer: THREE.WebGLRenderer;
  canvas: HTMLCanvasElement;

  constructor() {
    this.canvas = document.createElement('canvas');
    document.body.appendChild(this.canvas);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
  }

  startLoop(updateFn: (dt: number) => void, scene: THREE.Scene, camera: THREE.Camera) {
    const clock = new THREE.Clock();
    const loop = () => {
      const dt = clock.getDelta();
      updateFn(dt);
      this.renderer.render(scene, camera);
      requestAnimationFrame(loop);
    };
    loop();
  }

  onResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
