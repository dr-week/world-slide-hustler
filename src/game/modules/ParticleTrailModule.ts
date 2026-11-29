import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class ParticleTrailModule implements GameModule {
  public name = 'ParticleTrail';
  private points!: THREE.Points;
  private positions!: Float32Array;
  private velocities!: Float32Array;
  private count = 120;
  private cursor = 0;

  public init(ctx: ModuleContext) {
    this.positions = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    const mat = new THREE.PointsMaterial({
      color: ctx.biome.particleColor,
      size: 0.35,
      transparent: true,
      opacity: 0.85,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    ctx.scene.add(this.points);
  }

  public update(dt: number, ctx: ModuleContext) {
    (this.points.material as THREE.PointsMaterial).color.setHex(ctx.biome.particleColor);

    const pos = ctx.sled.group.position;
    if (ctx.sled.isGrounded && ctx.sled.speedKmh > 15) {
      for (let i = 0; i < 3; i++) {
        const idx = (this.cursor % this.count) * 3;
        this.positions[idx] = pos.x + (Math.random() - 0.5) * 0.9;
        this.positions[idx + 1] = pos.y + 0.15;
        this.positions[idx + 2] = pos.z + 1.1;

        this.velocities[idx] = (Math.random() - 0.5) * 3;
        this.velocities[idx + 1] = 1.5 + Math.random() * 2.5;
        this.velocities[idx + 2] = 2 + Math.random() * 3;
        this.cursor++;
      }
    }

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      this.positions[idx] += this.velocities[idx] * dt;
      this.positions[idx + 1] += this.velocities[idx + 1] * dt;
      this.positions[idx + 2] += this.velocities[idx + 2] * dt;
      this.velocities[idx + 1] -= 9.8 * dt;
    }

    this.points.geometry.attributes.position.needsUpdate = true;
  }

  public dispose() {
    this.points?.geometry.dispose();
    (this.points?.material as THREE.Material)?.dispose();
  }
}
