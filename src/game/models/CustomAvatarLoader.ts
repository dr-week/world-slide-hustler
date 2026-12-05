import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { VRMLoaderPlugin, VRM } from '@pixiv/three-vrm';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./draco/');

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);
loader.register((parser) => new VRMLoaderPlugin(parser));

export async function loadCustomAvatar(url: string): Promise<{ scene: THREE.Group; vrm?: VRM }> {
  const gltf = await loader.loadAsync(url);
  const vrm = gltf.userData.vrm as VRM | undefined;
  const root = vrm ? vrm.scene : gltf.scene;

  const box = new THREE.Box3().setFromObject(root);
  const height = Math.max(0.1, box.max.y - box.min.y);
  const scale = 1.85 / height;
  root.scale.setScalar(scale);
  root.rotation.y = Math.PI;

  return { scene: root, vrm };
}
