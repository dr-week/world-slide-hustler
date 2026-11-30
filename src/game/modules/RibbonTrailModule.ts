import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class RibbonTrailModule implements GameModule {
  public name = 'RibbonTrail';
  private line!: THREE.Line;
  private pts: THREE.Vector3[] = [];
  private maxPts = 28;

  public init(ctx: ModuleContext) {
    for (let i = 0; i < this.maxPts; i++) this.pts.push(new THREE.Vector3());
    const geo = new THREE.BufferGeometry().setFromPoints(this.pts);
    const mat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
    this.line = new THREE.Line(geo, mat);
    this.line.frustumCulled = false;
    ctx.scene.add(this.line);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.pts.pop();
    this.pts.unshift(new THREE.Vector3(p.x, p.y + 0.15, p.z + 1.1));
    this.line.geometry.setFromPoints(this.pts);
    (this.line.material as THREE.LineBasicMaterial).color.setHex(
      ctx.sled.speedKmh > 120 ? 0xfacc15 : ctx.biome.particleColor
    );
  }

  public dispose() {
    this.line?.geometry.dispose();
    (this.line?.material as THREE.Material)?.dispose();
  }
}
