import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SparksModule implements GameModule {
  public name = 'Sparks';
  private points!: THREE.Points;
  private pos = new Float32Array(60 * 3);
  private vel = new Float32Array(60 * 3);
  private idx = 0;

  public init(ctx: ModuleContext) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xfacc15, size: 0.28, transparent: true, opacity: 0.9 });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    ctx.scene.add(this.points);
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    if (ctx.sled.speedKmh > 105) {
      const i = (this.idx % 60) * 3;
      this.pos[i] = p.x + (Math.random() - 0.5) * 0.8;
      this.pos[i + 1] = p.y + 0.2;
      this.pos[i + 2] = p.z + 1.3;
      this.vel[i] = (Math.random() - 0.5) * 5;
      this.vel[i + 1] = 2 + Math.random() * 4;
      this.vel[i + 2] = 4 + Math.random() * 5;
      this.idx++;
    }
    for (let i = 0; i < 180; i += 3) {
      this.pos[i] += this.vel[i] * dt;
      this.pos[i + 1] += this.vel[i + 1] * dt;
      this.pos[i + 2] += this.vel[i + 2] * dt;
      this.vel[i + 1] -= 12 * dt;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }

  public dispose() {
    this.points?.geometry.dispose();
    (this.points?.material as THREE.Material)?.dispose();
  }
}
