import * as THREE from 'three';

export class Explosion {
  points: THREE.Points;
  life = 2.2;

  constructor(position: THREE.Vector3, scene: THREE.Scene, count = 40) {
    const geo = new THREE.BufferGeometry();
    const particleCount = count;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = position.x;
      positions[i * 3 + 1] = position.y;
      positions[i * 3 + 2] = position.z;
      velocities[i * 3 + 0] = (Math.random() - 0.5) * 16;
      velocities[i * 3 + 1] = Math.random() * 14;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const mat = new THREE.PointsMaterial({ size: 0.6, color: 0xff2222, transparent: true, opacity: 0.95 });
    this.points = new THREE.Points(geo, mat);
    scene.add(this.points);
  }

  update(dt: number) {
    this.life -= dt;
    const posAttr = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    const velAttr = this.points.geometry.getAttribute('velocity') as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      posAttr.array[i * 3 + 0] += velAttr.array[i * 3 + 0] * dt;
      posAttr.array[i * 3 + 1] += velAttr.array[i * 3 + 1] * dt - 3 * dt * dt;
      posAttr.array[i * 3 + 2] += velAttr.array[i * 3 + 2] * dt;
      velAttr.array[i * 3 + 1] -= 8.5 * dt * 0.5;
    }
    posAttr.needsUpdate = true;
  }

  dispose(scene: THREE.Scene) {
    scene.remove(this.points);
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
  }
}
