import * as THREE from 'three';

let gradientMap: THREE.DataTexture | null = null;

function getToonGradient(): THREE.DataTexture {
  if (gradientMap) return gradientMap;
  const data = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
  gradientMap = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.needsUpdate = true;
  return gradientMap;
}

export function makeToonMaterial(color: number, emissive = 0, map?: THREE.Texture): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({
    color,
    map,
    emissive,
    emissiveIntensity: emissive ? 0.5 : 0,
    gradientMap: getToonGradient(),
  });
}
