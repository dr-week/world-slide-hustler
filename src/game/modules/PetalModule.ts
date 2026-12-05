import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class PetalModule implements GameModule {
  public name = 'Petals';
  private points!: THREE.Points;

  public init(ctx: ModuleContext) {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 14 + 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xf9a8d4, size: 0.35, transparent: true, opacity: 0.85 });
    this.points = new THREE.Points(geo, mat);
    ctx.scene.add(this.points);
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.points.position.set(p.x, p.y, p.z);
    this.points.rotation.y += dt * 0.15;
  }

  public dispose() {
    this.points?.geometry.dispose();
    (this.points?.material as THREE.Material)?.dispose();
  }
}
