import * as THREE from 'three';
import { Explosion } from '../effects/Explosion';

export class EffectManager {
  scene: THREE.Scene;
  explosions: Explosion[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  spawnExplosion(position: THREE.Vector3, particleCount = 40) {
    const ex = new Explosion(position, this.scene, particleCount);
    this.explosions.push(ex);
  }

  update(dt: number) {
    this.explosions = this.explosions.filter((ex) => {
      ex.update(dt);
      if (ex.life <= 0) {
        ex.dispose(this.scene);
        return false;
      }
      return true;
    });
  }
}
