import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class ZeroDayModule implements GameModule {
  public name = 'ZeroDay';
  private grid!: THREE.GridHelper;

  public init(ctx: ModuleContext) {
    this.grid = new THREE.GridHelper(160, 32, 0xec4899, 0x06b6d4);
    this.grid.visible = false;
    ctx.scene.add(this.grid);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const isCity = ctx.biome.id === 'city';
    this.grid.visible = isCity;
    if (!isCity) return;

    const p = ctx.sled.group.position;
    this.grid.position.set(p.x, p.y - 0.6, p.z - 40);
    this.grid.rotation.x = -ctx.biome.slopeSteepness;
  }

  public dispose() {
    this.grid?.geometry.dispose();
  }
}
