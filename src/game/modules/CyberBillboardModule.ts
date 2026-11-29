import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class CyberBillboardModule implements GameModule {
  public name = 'CyberBillboard';
  private canvas!: HTMLCanvasElement;
  private c2d!: CanvasRenderingContext2D;
  private tex!: THREE.CanvasTexture;
  private mesh!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 256;
    this.canvas.height = 128;
    this.c2d = this.canvas.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(this.canvas);

    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 7),
      new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, opacity: 0.9 })
    );
    ctx.scene.add(this.mesh);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const isCity = ctx.biome.id === 'city';
    this.mesh.visible = isCity;
    if (!isCity) return;

    const p = ctx.sled.group.position;
    this.mesh.position.set(p.x, p.y + 12, p.z - 55);

    const t = performance.now() * 0.004;
    this.c2d.fillStyle = '#0f172a';
    this.c2d.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 16; i++) {
      const h = 20 + Math.abs(Math.sin(t + i * 0.6)) * 75;
      this.c2d.fillStyle = i % 2 === 0 ? '#ec4899' : '#22d3ee';
      this.c2d.fillRect(i * 16 + 2, 128 - h, 12, h);
    }
    this.tex.needsUpdate = true;
  }

  public dispose() {
    this.tex?.dispose();
    this.mesh?.geometry.dispose();
    (this.mesh?.material as THREE.Material)?.dispose();
  }
}
