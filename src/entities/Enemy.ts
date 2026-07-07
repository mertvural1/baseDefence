import * as THREE from 'three';
import { Base } from './Base';

export class Enemy {
  mesh: THREE.Group;
  speed = 6;
  health = 20;
  dead = false;
  target: Base;

  constructor(position: THREE.Vector3, target: Base, difficulty = 1, speedBonus = 0) {
    this.speed = 5 + difficulty * 0.8 + speedBonus;
    this.health = 16 + difficulty * 6;
    // Create a visually appealing robot-like enemy using 3D geometry
    this.mesh = new THREE.Group();
    this.mesh.position.copy(position);

    // Main body - central cylinder
    const bodyGeo = new THREE.CylinderGeometry(0.8, 1, 1.5, 8);
    const bodyMat = new THREE.MeshStandardMaterial({ 
      color: 0xff3333, 
      metalness: 0.6,
      roughness: 0.4
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.75;
    this.mesh.add(body);

    // Head - sphere on top
    const headGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const headMat = new THREE.MeshStandardMaterial({ 
      color: 0xff4444,
      metalness: 0.7,
      roughness: 0.3
    });
    const head = new THREE.Mesh(headGeo, headMat);
    head.castShadow = true;
    head.receiveShadow = true;
    head.position.y = 2.2;
    this.mesh.add(head);

    // Left eye
    const eyeGeo = new THREE.SphereGeometry(0.15, 8, 8);
    const eyeMat = new THREE.MeshStandardMaterial({ 
      color: 0xffff00,
      emissive: 0xffff00,
      metalness: 0.8
    });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.2, 2.4, 0.55);
    leftEye.castShadow = true;
    this.mesh.add(leftEye);

    // Right eye
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.2, 2.4, 0.55);
    rightEye.castShadow = true;
    this.mesh.add(rightEye);

    // Top armor plates
    const plateMat = new THREE.MeshStandardMaterial({ 
      color: 0xcc2222,
      metalness: 0.8,
      roughness: 0.5
    });
    
    const plateLGeo = new THREE.BoxGeometry(0.4, 0.2, 1.2);
    const plateL = new THREE.Mesh(plateLGeo, plateMat);
    plateL.position.set(-0.7, 1.8, 0);
    plateL.castShadow = true;
    this.mesh.add(plateL);

    const plateRGeo = new THREE.BoxGeometry(0.4, 0.2, 1.2);
    const plateR = new THREE.Mesh(plateRGeo, plateMat);
    plateR.position.set(0.7, 1.8, 0);
    plateR.castShadow = true;
    this.mesh.add(plateR);

    // Left leg
    const legGeo = new THREE.CylinderGeometry(0.25, 0.25, 1, 8);
    const legMat = new THREE.MeshStandardMaterial({ 
      color: 0x331111,
      metalness: 0.5,
      roughness: 0.6
    });
    const leftLeg = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(-0.5, 0.25, 0);
    leftLeg.castShadow = true;
    this.mesh.add(leftLeg);

    // Right leg
    const rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(0.5, 0.25, 0);
    rightLeg.castShadow = true;
    this.mesh.add(rightLeg);

    // Left arm with claw
    const armGeo = new THREE.CylinderGeometry(0.2, 0.15, 0.8, 6);
    const armMat = new THREE.MeshStandardMaterial({ 
      color: 0x222222,
      metalness: 0.7,
      roughness: 0.4
    });
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-1.2, 1.5, 0);
    leftArm.rotation.z = 0.4;
    leftArm.castShadow = true;
    this.mesh.add(leftArm);

    // Right arm with claw
    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(1.2, 1.5, 0);
    rightArm.rotation.z = -0.4;
    rightArm.castShadow = true;
    this.mesh.add(rightArm);

    // Central weapon/chest plate
    const weaponGeo = new THREE.BoxGeometry(0.8, 0.6, 0.3);
    const weaponMat = new THREE.MeshStandardMaterial({ 
      color: 0x1111ff,
      metalness: 0.9,
      emissive: 0x0000ff,
      roughness: 0.2
    });
    const weapon = new THREE.Mesh(weaponGeo, weaponMat);
    weapon.position.set(0, 1, 0.85);
    weapon.castShadow = true;
    this.mesh.add(weapon);

    this.mesh.castShadow = true;
    this.mesh.scale.setScalar(0.9 + difficulty * 0.08);
    this.mesh.lookAt(target.mesh.position.clone().setY(this.mesh.position.y));
    this.target = target;
  }

  update(dt: number, onBaseReached?: (position: THREE.Vector3) => void) {
    if (this.dead) return;
    const dir = new THREE.Vector3().subVectors(this.target.mesh.position, this.mesh.position);
    const dist = dir.length();
    if (dist < 1.2) {
      this.target.health -= 10;
      this.dead = true;
      if (onBaseReached) onBaseReached(this.mesh.position.clone());
      return;
    }
    dir.normalize();
    this.mesh.position.add(dir.multiplyScalar(this.speed * dt));
    // face movement direction
    const lookPos = this.mesh.position.clone().add(dir);
    this.mesh.lookAt(lookPos.setY(this.mesh.position.y));
  }
}
