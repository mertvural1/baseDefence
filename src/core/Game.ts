import * as THREE from 'three';
import { Renderer } from './Renderer';
import { SceneSetup } from './Scene';
import { CameraSetup } from './Camera';
import { Base } from '../entities/Base';
import { Enemy } from '../entities/Enemy';
import { Turret } from '../entities/Turret';
import { Bullet } from '../entities/Bullet';
import { WaveManager } from '../managers/WaveManager';
import { UIManager } from '../managers/UIManager';
import { EffectManager } from '../managers/EffectManager';
import { AudioManager } from '../managers/AudioManager';
import { ModelLoader } from '../loaders/ModelLoader';
import { InputManager } from '../managers/InputManager';

export class Game {
  renderer: Renderer;
  sceneSetup: SceneSetup;
  camera: CameraSetup;
  base: Base;
  enemies: Enemy[] = [];
  turrets: Turret[] = [];
  bullets: Bullet[] = [];
  waveManager: WaveManager;
  ui: UIManager;
  gold = 200;
  effects: EffectManager;
  audio: AudioManager;
  modelLoader: ModelLoader;
  input: InputManager;
  buildMode = false;
  advancedBuildMode = false;
  paused = false;
  gameOver = false;
  ghost: THREE.Mesh | null = null;
  waveTransitionScheduled = false;

  constructor() {
    this.renderer = new Renderer();
    this.sceneSetup = new SceneSetup();
    this.camera = new CameraSetup(window.innerWidth / window.innerHeight);
    this.sceneSetup.scene.add(this.camera.camera);

    this.base = new Base();
    this.sceneSetup.scene.add(this.base.mesh);

    // seed wave manager and UI
    this.waveManager = new WaveManager(this.sceneSetup.scene, this.base, (e) => this.addEnemy(e));
    this.waveManager.startNextWave();

    this.ui = new UIManager();
    this.ui.setGold(this.gold);
    this.ui.setHealth(this.base.health);
    this.ui.setLevel(this.waveManager.level);
    this.ui.onBuildRequested = () => this.toggleBuildMode();
    this.ui.onAdvancedRequested = () => this.toggleAdvancedBuildMode();
    this.ui.onPauseRequested = () => this.togglePause();
    this.ui.onRestartRequested = () => window.location.reload();

    // input
    this.input = new InputManager(this.camera.camera, this.renderer.canvas, this.sceneSetup.scene);
    this.input.onPointerMove((pos) => this.onPointerMove(pos));
    this.input.onClick((pos) => this.onPointerClick(pos));

    this.effects = new EffectManager(this.sceneSetup.scene);
    this.audio = new AudioManager();
    this.modelLoader = new ModelLoader();

    this.waveManager.onWaveStarted = () => this.audio.playLevelUp();

    // try to load models asynchronously (non-blocking)
    this.modelLoader.load('/models/base.glb').then((g) => {
      if (g) {
        g.scale.setScalar(1.0);
        g.position.copy(this.base.mesh.position);
        this.sceneSetup.scene.remove(this.base.mesh);
        this.sceneSetup.scene.add(g);
        // note: storing as any so we can keep using mesh references
        (this.base as any).mesh = g;
      }
    });

    const turret = new Turret(new THREE.Vector3(8, 0, 6));
    const turret2 = new Turret(new THREE.Vector3(-8, 0, 6));
    this.turrets.push(turret, turret2);
    this.sceneSetup.scene.add(turret.mesh, turret2.mesh);

    window.addEventListener('resize', () => this.onResize());
  }

  start() {
    this.renderer.startLoop((dt) => this.update(dt), this.sceneSetup.scene, this.camera.camera);
  }

  update(delta: number) {
    if (this.gameOver) return;
    if (this.base.health <= 0) {
      this.endGame();
      return;
    }
    if (this.paused) return;
    // turrets
    for (const t of this.turrets) t.update(delta, this.enemies, (pos, target, damage) => this.spawnBullet(pos, target, damage));

    // wave manager spawns enemies over time
    this.waveManager.update(delta, this.enemies.length);

    // enemies
    for (const e of this.enemies) {
      e.update(delta, (pos) => {
        this.effects.spawnExplosion(pos, 4000);
        this.audio.playExplosion();
      });
    }

    // bullets
    for (const b of this.bullets) b.update(delta);

    // remove dead bullets
    this.bullets = this.bullets.filter((b) => {
      if (b.dead) {
        this.sceneSetup.scene.remove(b.mesh);
        return false;
      }
      return true;
    });

    // remove dead enemies, spawn effects and reward gold
    this.enemies = this.enemies.filter((e) => {
      if (e.dead) {
        this.effects.spawnExplosion(e.mesh.position.clone());
        this.audio.playExplosion();
        this.sceneSetup.scene.remove(e.mesh);
        this.addGold(10);
        return false;
      }
      return true;
    });

    // update effects
    this.effects.update(delta);

    // update UI
    this.ui.setGold(this.gold);
    this.ui.setHealth(this.base.health);
    this.ui.setLevel(this.waveManager.level);

    // if wave finished spawning and no enemies remain, start next wave after short delay
    if (!this.waveManager.spawning && this.enemies.length === 0 && !this.waveTransitionScheduled) {
      this.waveTransitionScheduled = true;
      setTimeout(() => {
        this.waveTransitionScheduled = false;
        this.waveManager.startNextWave();
      }, 1200);
    }
  }

  endGame() {
    this.gameOver = true;
    this.paused = true;
    this.ui.setPaused(true);
    this.audio.playGameOver();
    this.ui.showGameOver(this.waveManager.level, this.gold);
  }

  clearGhost() {
    if (this.ghost) {
      this.sceneSetup.scene.remove(this.ghost);
      this.ghost.geometry.dispose();
      (this.ghost.material as THREE.Material).dispose();
      this.ghost = null;
    }
  }

  toggleBuildMode() {
    if (this.gameOver) return;
    this.buildMode = !this.buildMode;
    this.advancedBuildMode = false;
    this.ui.setBuildMode(this.buildMode);
    this.ui.setAdvancedMode(false);
    this.clearGhost();
    if (this.buildMode) {
      const geo = new THREE.CylinderGeometry(0.6, 0.6, 1.2, 12);
      const mat = new THREE.MeshStandardMaterial({ color: 0x88ff88, transparent: true, opacity: 0.5 });
      this.ghost = new THREE.Mesh(geo, mat);
      this.ghost.position.y = 0.6;
      this.sceneSetup.scene.add(this.ghost);
    }
  }

  toggleAdvancedBuildMode() {
    if (this.gameOver) return;
    if (this.gold < 1000) return;
    this.advancedBuildMode = !this.advancedBuildMode;
    this.buildMode = false;
    this.ui.setAdvancedMode(this.advancedBuildMode);
    this.ui.setBuildMode(false);
    this.clearGhost();
    if (this.advancedBuildMode) {
      const geo = new THREE.CylinderGeometry(0.8, 0.8, 1.7, 12);
      const mat = new THREE.MeshStandardMaterial({ color: 0xffb347, transparent: true, opacity: 0.55 });
      this.ghost = new THREE.Mesh(geo, mat);
      this.ghost.position.y = 0.85;
      this.sceneSetup.scene.add(this.ghost);
    }
  }

  togglePause() {
    if (this.gameOver) return;
    this.paused = !this.paused;
    this.ui.setPaused(this.paused);
  }

  onPointerMove(pos: THREE.Vector3 | null) {
    if (this.gameOver) return;
    if (!this.buildMode && !this.advancedBuildMode) return;
    if (!this.ghost) return;
    if (pos) {
      this.ghost.position.set(pos.x, 0.6, pos.z);
    }
  }

  onPointerClick(pos: THREE.Vector3 | null) {
    if (this.gameOver) return;
    if (!pos) return;
    if (this.advancedBuildMode) {
      const cost = 1000;
      if (this.gold < cost) return;
      this.gold -= cost;
      const turret = new Turret(new THREE.Vector3(pos.x, 0, pos.z), true);
      this.turrets.push(turret);
      this.sceneSetup.scene.add(turret.mesh);
      this.toggleAdvancedBuildMode();
      return;
    }
    if (!this.buildMode) return;
    const cost = 100;
    if (this.gold < cost) return;
    this.gold -= cost;
    const turret = new Turret(new THREE.Vector3(pos.x, 0, pos.z));
    this.turrets.push(turret);
    this.sceneSetup.scene.add(turret.mesh);
    this.toggleBuildMode();
  }

  spawnBullet(position: THREE.Vector3, target: Enemy, damage = 10) {
    this.audio.playShoot();
    const b = new Bullet(position, target, damage);
    this.bullets.push(b);
    this.sceneSetup.scene.add(b.mesh);
  }

  addEnemy(e: Enemy) {
    this.enemies.push(e);
    this.sceneSetup.scene.add(e.mesh);
  }

  addGold(amount: number) {
    this.gold += amount;
  }

  attemptBuildTurret() {
    const cost = 100;
    if (this.gold < cost) return;
    this.gold -= cost;
    const pos = new THREE.Vector3((Math.random() - 0.5) * 14, 0, 6);
    const turret = new Turret(pos);
    this.turrets.push(turret);
    this.sceneSetup.scene.add(turret.mesh);
  }

  onResize() {
    this.renderer.onResize();
    this.camera.onResize(window.innerWidth / window.innerHeight);
  }
}
