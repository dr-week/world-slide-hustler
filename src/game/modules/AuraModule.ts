import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class AuraModule implements GameModule {
  public name = 'Aura';
  private aura!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    const geo = new THREE.CylinderGeometry(1.1, 0.7, 2.4, 8, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    this.aura = new THREE.Mesh(geo, mat);
    this.aura.visible = false;
    ctx.scene.add(this.aura);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const active = ctx.sled.speedKmh > 110;
    this.aura.visible = active;
    if (!active) return;

    const p = ctx.sled.group.position;
    const t = performance.now() * 0.01;
    this.aura.position.set(p.x, p.y + 1.2, p.z);
    this.aura.rotation.y = t;
    const s = 0.95 + Math.sin(t * 2) * 0.15;
    this.aura.scale.set(s, 1 + Math.cos(t * 2) * 0.1, s);
  }

  public dispose() {
    this.aura?.geometry.dispose();
    (this.aura?.material as THREE.Material)?.dispose();
  }
}
