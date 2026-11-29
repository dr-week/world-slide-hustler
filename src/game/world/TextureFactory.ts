import * as THREE from 'three';

const texCache = new Map<string, THREE.CanvasTexture>();

export function getStylizedTerrainTexture(biomeId: string): THREE.CanvasTexture {
  if (texCache.has(biomeId)) return texCache.get(biomeId)!;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);

  // Subtle stylized low-poly grain / ripples / cyber lines
  for (let i = 0; i < 180; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 128;
    const y = (Math.sin(i * 78.233) * 43758.5453 % 1 + 1) % 1 * 128;
    ctx.fillStyle = biomeId === 'city' ? 'rgba(6,182,212,0.18)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(x, y, biomeId === 'city' ? 14 : 4, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  texCache.set(biomeId, tex);
  return tex;
}
