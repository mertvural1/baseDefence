import * as THREE from 'three';

export class Base {
  mesh: THREE.Group;
  health = 100;

  constructor() {
    this.mesh = new THREE.Group();
    this.mesh.position.set(0, 0, 0);

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x5b6472,
      metalness: 0.3,
      roughness: 0.8,
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x2d3b4f,
      metalness: 0.85,
      roughness: 0.35,
    });

    const buildingMat = new THREE.MeshStandardMaterial({
      color: 0x3f5a74,
      metalness: 0.8,
      roughness: 0.28,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x8fb6d9,
      metalness: 0.7,
      roughness: 0.2,
    });

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xb9c7d6,
      metalness: 0.95,
      roughness: 0.18,
    });

    const platform = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 8.2), groundMat);
    platform.position.y = 0.22;
    platform.castShadow = true;
    platform.receiveShadow = true;
    this.mesh.add(platform);

    const outerWallNorth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.2, 0.45), wallMat);
    outerWallNorth.position.set(0, 0.8, -3.9);
    outerWallNorth.castShadow = true;
    this.mesh.add(outerWallNorth);

    const outerWallSouth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.2, 0.45), wallMat);
    outerWallSouth.position.set(0, 0.8, 3.9);
    outerWallSouth.castShadow = true;
    this.mesh.add(outerWallSouth);

    const outerWallEast = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.2, 7.2), wallMat);
    outerWallEast.position.set(3.9, 0.8, 0);
    outerWallEast.castShadow = true;
    this.mesh.add(outerWallEast);

    const outerWallWest = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.2, 7.2), wallMat);
    outerWallWest.position.set(-3.9, 0.8, 0);
    outerWallWest.castShadow = true;
    this.mesh.add(outerWallWest);

    const commandCenter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.4, 2.8), buildingMat);
    commandCenter.position.set(0, 1.6, 0);
    commandCenter.castShadow = true;
    commandCenter.receiveShadow = true;
    this.mesh.add(commandCenter);

    const commandRoof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 3.2), accentMat);
    commandRoof.position.set(0, 3.0, 0);
    commandRoof.castShadow = true;
    this.mesh.add(commandRoof);

    const sensor = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.5, 8), metalMat);
    sensor.position.set(0, 3.55, 0);
    sensor.castShadow = true;
    this.mesh.add(sensor);

    const radarDish = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 0.12, 24), accentMat);
    radarDish.rotation.x = Math.PI / 2;
    radarDish.position.set(0, 4.35, 0);
    radarDish.castShadow = true;
    this.mesh.add(radarDish);

    const towerFrontLeft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 1.0), wallMat);
    towerFrontLeft.position.set(-2.2, 1.2, -2.2);
    towerFrontLeft.castShadow = true;
    this.mesh.add(towerFrontLeft);

    const towerFrontRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 1.0), wallMat);
    towerFrontRight.position.set(2.2, 1.2, -2.2);
    towerFrontRight.castShadow = true;
    this.mesh.add(towerFrontRight);

    const towerBackLeft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 1.0), wallMat);
    towerBackLeft.position.set(-2.2, 1.2, 2.2);
    towerBackLeft.castShadow = true;
    this.mesh.add(towerBackLeft);

    const towerBackRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 1.0), wallMat);
    towerBackRight.position.set(2.2, 1.2, 2.2);
    towerBackRight.castShadow = true;
    this.mesh.add(towerBackRight);

    const towerTopFrontLeft = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.65), metalMat);
    towerTopFrontLeft.position.set(-2.2, 2.45, -2.2);
    towerTopFrontLeft.castShadow = true;
    this.mesh.add(towerTopFrontLeft);

    const towerTopFrontRight = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.65), metalMat);
    towerTopFrontRight.position.set(2.2, 2.45, -2.2);
    towerTopFrontRight.castShadow = true;
    this.mesh.add(towerTopFrontRight);

    const towerTopBackLeft = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.65), metalMat);
    towerTopBackLeft.position.set(-2.2, 2.45, 2.2);
    towerTopBackLeft.castShadow = true;
    this.mesh.add(towerTopBackLeft);

    const towerTopBackRight = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.65), metalMat);
    towerTopBackRight.position.set(2.2, 2.45, 2.2);
    towerTopBackRight.castShadow = true;
    this.mesh.add(towerTopBackRight);

    const hangarLeft = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 2.2), buildingMat);
    hangarLeft.position.set(-2.8, 0.9, 0);
    hangarLeft.castShadow = true;
    this.mesh.add(hangarLeft);

    const hangarRight = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 2.2), buildingMat);
    hangarRight.position.set(2.8, 0.9, 0);
    hangarRight.castShadow = true;
    this.mesh.add(hangarRight);

    const entrance = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.4), metalMat);
    entrance.position.set(0, 0.7, -2.95);
    entrance.castShadow = true;
    this.mesh.add(entrance);

    const gateFrame = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 0.25), wallMat);
    gateFrame.position.set(0, 1.2, -2.95);
    gateFrame.castShadow = true;
    this.mesh.add(gateFrame);
  }
}
