import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const loader = new GLTFLoader();
const cache = new Map<string, THREE.Object3D | null>();

/**
 * Loads a premade .glb model from /models/... with in-memory caching.
 * Returns null if the file does not exist so callers can fall back to procedural meshes.
 */
export async function loadPremadeModel(
  url: string,
  targetHeight?: number
): Promise<THREE.Object3D | null> {
  if (cache.has(url)) {
    const cached = cache.get(url);
    return cached ? SkeletonUtils.clone(cached) : null;
  }

  try {
    const gltf = await loader.loadAsync(url);
    const root = gltf.scene;

    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    if (targetHeight) {
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      box.getSize(size);
      if (size.y > 0) {
        const scale = targetHeight / size.y;
        root.scale.multiplyScalar(scale);
      }
    }

    cache.set(url, root);
    return SkeletonUtils.clone(root);
  } catch {
    cache.set(url, null);
    return null;
  }
}
