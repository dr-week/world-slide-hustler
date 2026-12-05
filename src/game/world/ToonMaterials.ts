import * as THREE from 'three';

let gradientMap: THREE.DataTexture | null = null;
let matcapTex: THREE.CanvasTexture | null = null;

function getToonGradient(): THREE.DataTexture {
  if (gradientMap) return gradientMap;
  const data = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
  gradientMap = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.needsUpdate = true;
  return gradientMap;
}

function getCuteMatCapTexture(): THREE.CanvasTexture {
  if (matcapTex) return matcapTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(44, 38, 6, 64, 64, 64);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.35, '#fce7f3');
  grad.addColorStop(0.85, '#cbd5e1');
  grad.addColorStop(1, '#94a3b8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  matcapTex = new THREE.CanvasTexture(canvas);
  return matcapTex;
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

export function makeCuteMatCapMaterial(color: number): THREE.MeshMatcapMaterial {
  return new THREE.MeshMatcapMaterial({
    color,
    matcap: getCuteMatCapTexture(),
  });
}
