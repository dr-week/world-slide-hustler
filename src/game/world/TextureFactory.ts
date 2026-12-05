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

  // Micro-detail grain + stylized cracks/ribbons
  for (let i = 0; i < 320; i++) {
    const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 128;
    const y = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1 * 128;
    ctx.fillStyle = biomeId === 'city' ? 'rgba(6,182,212,0.2)' : i % 3 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, biomeId === 'city' ? 14 : 3, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 10);
  texCache.set(biomeId, tex);
  return tex;
}

export function getRoadDetailTexture(): THREE.CanvasTexture {
  if (texCache.has('__road__')) return texCache.get('__road__')!;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#334155';
  g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#f8fafc';
  g.fillRect(2, 0, 3, 128);
  g.fillRect(59, 0, 3, 128);
  g.fillStyle = '#fde047';
  g.fillRect(30, 14, 4, 42);
  g.fillRect(30, 78, 4, 42);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  texCache.set('__road__', tex);
  return tex;
}
