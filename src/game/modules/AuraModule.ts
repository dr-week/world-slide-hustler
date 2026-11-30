import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class AuraModule implements GameModule {
  public name = 'Aura';
  private wasActive = false;

  public init(_ctx: ModuleContext) {}

  public update(_dt: number, ctx: ModuleContext) {
    const active = ctx.sled.speedKmh > 110;
    if (!active && !this.wasActive) return;

    const t = performance.now() * 0.004;
    const breath = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t));

    ctx.sled.group.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mat = obj.material;
      if (!(mat instanceof THREE.MeshStandardMaterial)) return;
      if (active) {
        mat.emissive.setHex(0xfacc15);
        mat.emissiveIntensity = breath;
      } else {
        mat.emissiveIntensity = 0;
      }
    });

    this.wasActive = active;
  }

  public dispose() {}
}
