import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';

export class ModelLoader {
  loader = new GLTFLoader();

  async load(url: string): Promise<THREE.Group | null> {
    try {
      const res = await this.loader.loadAsync(url);
      return res.scene;
    } catch (e) {
      console.warn('Model load failed', url, e);
      return null;
    }
  }
}
