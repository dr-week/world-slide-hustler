import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class StarfieldModule implements GameModule {
  public name = 'Starfield';
  private stars!: THREE.Points;

  public init(ctx: ModuleContext) {
    const count = 300;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 260;
      pos[i * 3 + 1] = 20 + Math.random() * 100;
      pos[i * 3 + 2] = -20 - Math.random() * 220;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.75, transparent: true, opacity: 0.85 });
    this.stars = new THREE.Points(geo, mat);
    this.stars.frustumCulled = false;
    ctx.scene.add(this.stars);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const night = ctx.biome.id === 'moon' || ctx.biome.id === 'iceland' || ctx.biome.id === 'city';
    this.stars.visible = night;
    if (!night) return;
    const p = ctx.sled.group.position;
    this.stars.position.set(p.x, p.y, p.z);
  }

  public dispose() {
    this.stars?.geometry.dispose();
    (this.stars?.material as THREE.Material)?.dispose();
  }
}
