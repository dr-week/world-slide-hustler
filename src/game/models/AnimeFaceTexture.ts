import * as THREE from 'three';

let cachedFace: THREE.CanvasTexture | null = null;

export function getAnimeFaceTexture(): THREE.CanvasTexture {
  if (cachedFace) return cachedFace;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  // Soft cheek blush
  ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
  ctx.beginPath();
  ctx.ellipse(26, 78, 12, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(102, 78, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stylized anime eyes + catchlights
  for (const ex of [38, 90]) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.ellipse(ex, 58, 10, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#8b5cf6';
    ctx.beginPath();
    ctx.ellipse(ex, 61, 7, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 3, 52, 3.5, 0, Math.PI * 2);
    ctx.arc(ex + 3, 64, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cute smile
  ctx.strokeStyle = '#9f1239';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(64, 84, 8, 0.2, Math.PI - 0.2);
  ctx.stroke();

  cachedFace = new THREE.CanvasTexture(c);
  cachedFace.colorSpace = THREE.SRGBColorSpace;
  return cachedFace;
}
