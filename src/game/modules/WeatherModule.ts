import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class WeatherModule implements GameModule {
  public name = 'Weather';
  private points!: THREE.Points;
  private positions!: Float32Array;
  private count = 250;

  public init(ctx: ModuleContext) {
    this.positions = new Float32Array(this.count * 3);
    for (let i = 0; i < this.count; i++) {
      this.positions[i * 3] = (Math.random() - 0.5) * 60;
      this.positions[i * 3 + 1] = Math.random() * 30;
      this.positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    const mat = new THREE.PointsMaterial({
      color: ctx.biome.particleColor,
      size: 0.4,
      transparent: true,
      opacity: 0.75,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    ctx.scene.add(this.points);
  }

  public update(dt: number, ctx: ModuleContext) {
    (this.points.material as THREE.PointsMaterial).color.setHex(ctx.biome.particleColor);
    const p = ctx.sled.group.position;

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      this.positions[idx + 1] -= 9 * dt;
      this.positions[idx] += Math.sin(performance.now() * 0.001 + i) * 1.5 * dt;

      if (this.positions[idx + 1] < p.y - 4) {
        this.positions[idx] = p.x + (Math.random() - 0.5) * 60;
        this.positions[idx + 1] = p.y + 18 + Math.random() * 14;
        this.positions[idx + 2] = p.z - 15 + (Math.random() - 0.5) * 60;
      }
    }

    this.points.geometry.attributes.position.needsUpdate = true;
  }

  public dispose() {
    this.points?.geometry.dispose();
    (this.points?.material as THREE.Material)?.dispose();
  }
}
