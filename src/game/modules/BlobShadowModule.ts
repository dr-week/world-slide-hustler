import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class BlobShadowModule implements GameModule {
  public name = 'BlobShadows';
  private shadow!: THREE.Mesh;
  private tex!: THREE.CanvasTexture;

  public init(ctx: ModuleContext) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(32, 32, 4, 32, 32, 30);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.45)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);

    this.tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), mat);
    this.shadow.rotation.x = -Math.PI / 2;
    ctx.scene.add(this.shadow);
  }

  public update(_dt: number, ctx: ModuleContext) {
    if (!this.shadow) return;
    const p = ctx.sled.group.position;
    const gy = ctx.getGroundHeight ? ctx.getGroundHeight(p.x, p.z) : 0;
    const h = Math.max(0, p.y - gy);
    const scale = Math.max(0.45, 1.0 - h * 0.08);
    this.shadow.position.set(p.x, gy + 0.06, p.z);
    this.shadow.scale.set(scale, scale, 1);
  }

  public dispose() {
    this.shadow?.geometry.dispose();
    (this.shadow?.material as THREE.Material)?.dispose();
    this.tex?.dispose();
  }
}
