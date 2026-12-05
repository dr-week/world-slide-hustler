import * as THREE from 'three';

export function makeFacadeTexture(wall: string, trim: string, windowGlow: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  // Base wall + subtle horizontal siding
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(0,0,0,0.04)';
  for (let y = 0; y < 256; y += 16) ctx.fillRect(0, y, 256, 2);

  // Top trim & bottom stone base
  ctx.fillStyle = trim;
  ctx.fillRect(0, 0, 256, 22);
  ctx.fillStyle = 'rgba(15,23,42,0.14)';
  ctx.fillRect(0, 228, 256, 28);

  // Glowing stylized windows (top row + side)
  for (const [wx, wy, ww, wh] of [[28, 44, 52, 56], [176, 44, 52, 56], [28, 134, 52, 64], [176, 134, 52, 64]]) {
    ctx.fillStyle = trim;
    ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
    ctx.fillStyle = windowGlow;
    ctx.fillRect(wx, wy, ww, wh);
  }

  // Center double door
  ctx.fillStyle = trim;
  ctx.fillRect(98, 144, 60, 112);
  ctx.fillStyle = windowGlow;
  ctx.fillRect(106, 154, 20, 48);
  ctx.fillRect(130, 154, 20, 48);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
