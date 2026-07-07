import * as THREE from 'three';
import { Enemy } from '../entities/Enemy';
import { Base } from '../entities/Base';

export interface WaveConfig {
  count: number;
  interval: number; // seconds between spawns
  difficulty: number;
}

export class WaveManager {
  scene: THREE.Scene;
  base: Base;
  gameAddEnemy: (enemy: Enemy) => void;
  onWaveStarted: ((wave: number) => void) | null = null;

  wave = 0;
  level = 1;
  waves: WaveConfig[] = [];

  spawning = false;
  spawnTimer = 0;
  spawned = 0;
  currentWaveConfig: WaveConfig | null = null;

  constructor(scene: THREE.Scene, base: Base, addEnemy: (e: Enemy) => void) {
    this.scene = scene;
    this.base = base;
    this.gameAddEnemy = addEnemy;
    this.waves = [];
  }

  buildWaveConfig(level: number): WaveConfig {
    const difficulty = 1;
    const waveCount = level <= 2 ? 10 + (level - 1) * 5 : level * 10;
    return {
      count: waveCount,
      interval: 0.9,
      difficulty,
    };
  }

  startNextWave() {
    this.wave += 1;
    this.level = this.wave;
    this.currentWaveConfig = this.buildWaveConfig(this.level);
    this.spawned = 0;
    this.spawnTimer = 0;
    this.spawning = true;
    if (this.onWaveStarted) this.onWaveStarted(this.wave);
  }

  update(dt: number, activeEnemiesCount: number) {
    if (!this.spawning) return;
    if (!this.currentWaveConfig) return;
    if (this.spawned >= this.currentWaveConfig.count) {
      // finished spawning
      if (activeEnemiesCount === 0) {
        this.spawning = false;
      }
      return;
    }
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      // spawn enemy at random edge
      const pos = this.randomSpawnPosition();
      const difficulty = this.currentWaveConfig?.difficulty ?? 1;
      const speedBonus = Math.floor(this.level / 5) * 0.25;
      const enemy = new Enemy(pos, this.base, difficulty, speedBonus);
      this.gameAddEnemy(enemy);
      this.spawned += 1;
      this.spawnTimer = this.currentWaveConfig.interval;
    }
  }

  randomSpawnPosition(): THREE.Vector3 {
    const side = Math.floor(Math.random() * 4);
    const range = 40;
    switch (side) {
      case 0:
        return new THREE.Vector3((Math.random() - 0.5) * range, 1, -range);
      case 1:
        return new THREE.Vector3(range, 1, (Math.random() - 0.5) * range);
      case 2:
        return new THREE.Vector3((Math.random() - 0.5) * range, 1, range);
      default:
        return new THREE.Vector3(-range, 1, (Math.random() - 0.5) * range);
    }
  }
}
