import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./draco/');

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);
const cache = new Map<string, THREE.Object3D | null>();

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
      if (size.y > 0) root.scale.multiplyScalar(targetHeight / size.y);
    }

    cache.set(url, root);
    return SkeletonUtils.clone(root);
  } catch {
    cache.set(url, null);
    return null;
  }
}
