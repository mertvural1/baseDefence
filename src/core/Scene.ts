import * as THREE from 'three';

export class SceneSetup {
  scene: THREE.Scene;

  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87ceeb);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0);
    hemi.position.set(0, 50, 0);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(5, 10, 7.5);
    dir.castShadow = true;
    this.scene.add(dir);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x228b22 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.name = 'ground';
    this.scene.add(ground);

    this.addTreesAndRocks();
  }

  private addTreesAndRocks() {
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4f2f, roughness: 0.9 });
    const treeLeafMat = new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.8 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f6b63, roughness: 1.0 });

    const positions = [
      [-18, 0, -18], [-14, 0, 20], [18, 0, -14], [20, 0, 18],
      [-25, 0, 8], [12, 0, -24], [24, 0, -2], [-10, 0, 24],
      [-32, 0, -28], [30, 0, 26], [34, 0, -32], [-28, 0, 32],
      [26, 0, 12], [-22, 0, -34], [16, 0, 34], [-36, 0, 16],
      [-48, 0, -48], [48, 0, -48], [-48, 0, 48], [48, 0, 48],
      [-42, 0, -56], [56, 0, -42], [-56, 0, 42], [42, 0, 56]
    ];

    positions.forEach(([x, y, z]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.8, 8), treeTrunkMat);
      trunk.position.set(x, 0.9, z);
      trunk.castShadow = true;
      this.scene.add(trunk);

      const leaves = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.1, 1.4, 8), treeLeafMat);
      leaves.position.set(x, 2.0, z);
      leaves.castShadow = true;
      this.scene.add(leaves);
    });

    const rocks = [
      [-12, 0.4, -8], [10, 0.4, 7], [15, 0.4, -12], [-8, 0.4, 14],
      [22, 0.4, 16], [-20, 0.4, -22], [28, 0.4, -18], [-24, 0.4, 22],
      [18, 0.4, 24], [-30, 0.4, -10], [12, 0.4, -30], [-16, 0.4, 28],
      [-44, 0.4, -44], [44, 0.4, -44], [-44, 0.4, 44], [44, 0.4, 44],
      [-52, 0.4, -36], [36, 0.4, -52], [-36, 0.4, 52], [52, 0.4, 36]
    ];

    rocks.forEach(([x, y, z]) => {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), rockMat);
      rock.position.set(x, y, z);
      rock.castShadow = true;
      this.scene.add(rock);
    });
  }
}
