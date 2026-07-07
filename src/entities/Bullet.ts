import * as THREE from 'three';
import { Enemy } from './Enemy';

export class Bullet {
  mesh: THREE.Mesh;
  speed = 30;
  damage = 10;
  target: Enemy;
  dead = false;

  constructor(position: THREE.Vector3, target: Enemy, damage = 10) {
    const geo = new THREE.SphereGeometry(0.2, 8, 8);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffff00 });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.castShadow = true;
    this.mesh.position.copy(position);
    this.damage = damage;
    this.target = target;
  }

  update(dt: number) {
    if (this.dead) return;
    if (this.target.dead) {
      this.dead = true;
      return;
    }
    const dir = new THREE.Vector3().subVectors(this.target.mesh.position, this.mesh.position);
    const dist = dir.length();
    if (dist < 0.6) {
      this.target.health -= this.damage;
      if (this.target.health <= 0) this.target.dead = true;
      this.dead = true;
      return;
    }
    dir.normalize();
    this.mesh.position.add(dir.multiplyScalar(this.speed * dt));
  }
}
