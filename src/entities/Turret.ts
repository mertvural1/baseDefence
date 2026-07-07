import * as THREE from 'three';
import { Enemy } from './Enemy';
import { Bullet } from './Bullet';

export class Turret {
  mesh: THREE.Group;
  range = 18;
  fireRate = 0.8; // seconds
  cooldown = 0;
  bulletDamage = 10;
  tier = 1;

  constructor(position: THREE.Vector3, advanced = false) {
    this.tier = advanced ? 2 : 1;
    this.range = advanced ? 22 : 18;
    this.fireRate = advanced ? 0.45 : 0.8;
    this.bulletDamage = advanced ? 9999 : 10;

    this.mesh = new THREE.Group();
    const scale = advanced ? 1.35 : 1;

    const baseMat = new THREE.MeshStandardMaterial({
      color: advanced ? 0xffb347 : 0x7a8698,
      metalness: 0.8,
      roughness: 0.25,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9 * scale, 0.85 * scale, 0.7 * scale, 16), baseMat);
    base.position.y = 0.35 * scale;
    base.castShadow = true;
    base.receiveShadow = true;
    this.mesh.add(base);

    const platform = new THREE.Mesh(new THREE.CylinderGeometry(0.6 * scale, 0.6 * scale, 0.22 * scale, 12), baseMat);
    platform.position.y = 0.75 * scale;
    platform.castShadow = true;
    this.mesh.add(platform);

    const housingMat = new THREE.MeshStandardMaterial({
      color: advanced ? 0xff6b3d : 0x3e4b5b,
      metalness: 0.7,
      roughness: 0.3,
    });
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.8 * scale, 0.5 * scale, 0.6 * scale), housingMat);
    housing.position.y = 1.15 * scale;
    housing.castShadow = true;
    housing.receiveShadow = true;
    this.mesh.add(housing);

    const turretHead = new THREE.Mesh(new THREE.BoxGeometry(0.5 * scale, 0.35 * scale, 0.9 * scale), housingMat);
    turretHead.position.set(0, 1.3 * scale, 0.05 * scale);
    turretHead.castShadow = true;
    this.mesh.add(turretHead);

    const barrelMat = new THREE.MeshStandardMaterial({
      color: advanced ? 0xffd166 : 0x2b2d31,
      metalness: 0.9,
      roughness: 0.15,
    });
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.16 * scale, 0.16 * scale, 1.0 * scale), barrelMat);
    barrel.position.set(0, 1.3 * scale, 0.7 * scale);
    barrel.castShadow = true;
    this.mesh.add(barrel);

    const barrelSupport = new THREE.Mesh(new THREE.BoxGeometry(0.24 * scale, 0.18 * scale, 0.22 * scale), barrelMat);
    barrelSupport.position.set(0, 1.22 * scale, 0.4 * scale);
    barrelSupport.castShadow = true;
    this.mesh.add(barrelSupport);

    const detailMat = new THREE.MeshStandardMaterial({
      color: advanced ? 0x8f4b00 : 0x1a1d22,
      emissive: advanced ? 0x3b1800 : 0x000000,
      emissiveIntensity: 0.15,
    });
    const detail = new THREE.Mesh(new THREE.BoxGeometry(0.18 * scale, 0.18 * scale, 0.25 * scale), detailMat);
    detail.position.set(0, 1.1 * scale, 0.2 * scale);
    detail.castShadow = true;
    this.mesh.add(detail);

    const supportLegs = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * scale, 0.04 * scale, 0.9 * scale, 8), new THREE.MeshStandardMaterial({ color: 0x444b57, metalness: 0.7, roughness: 0.4 }));
    supportLegs.rotation.z = Math.PI / 2;
    supportLegs.position.set(0, 0.45 * scale, 0);
    supportLegs.castShadow = true;
    this.mesh.add(supportLegs);

    this.mesh.position.copy(position);
    this.mesh.position.y += 0.6 * scale;
    this.mesh.castShadow = true;
  }

  findTarget(enemies: Enemy[]): Enemy | null {
    let closest: Enemy | null = null;
    let bestDist = Infinity;
    for (const e of enemies) {
      if (e.dead) continue;
      const d = e.mesh.position.distanceTo(this.mesh.position);
      if (d < bestDist && d <= this.range) {
        bestDist = d;
        closest = e;
      }
    }
    return closest;
  }

  update(dt: number, enemies: Enemy[], spawnBullet: (pos: THREE.Vector3, target: Enemy) => void) {
    this.cooldown -= dt;
    const target = this.findTarget(enemies);
    if (target) this.mesh.lookAt(target.mesh.position);
    if (target && this.cooldown <= 0) {
      const barrelPos = new THREE.Vector3().copy(this.mesh.position).add(new THREE.Vector3(0, 0.7, 0));
      spawnBullet(barrelPos, target, this.bulletDamage);
      this.cooldown = this.fireRate;
    }
  }
}
