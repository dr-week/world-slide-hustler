import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SkyRingsModule implements GameModule {
  public name = 'SkyRings';
  private rings: THREE.Mesh[] = [];

  public init(ctx: ModuleContext) {
    const geo = new THREE.TorusGeometry(3.2, 0.32, 6, 16);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.3,
      flatShading: true,
    });
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(geo, mat);
      r.position.set((Math.random() - 0.5) * 18, 10, -45 - i * 45);
      ctx.scene.add(r);
      this.rings.push(r);
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    for (const r of this.rings) {
      r.rotation.z += 1.8 * dt;
      if (r.position.distanceToSquared(p) < 18) {
        ctx.sled.score += 500;
        ctx.sled.boostEnergy = 100;
        ctx.sled.lastTrickText = 'RING BOOST! +500';
        ctx.sled.trickTimer = 1.6;
        ctx.sled.body.applyImpulse({ x: 0, y: 8, z: -28 }, true);
        r.position.set(p.x + (Math.random() - 0.5) * 24, p.y - 12, p.z - 140 - Math.random() * 40);
      } else if (r.position.z > p.z + 15) {
        r.position.set(p.x + (Math.random() - 0.5) * 24, p.y - 12, p.z - 140 - Math.random() * 40);
      }
    }
  }

  public dispose() {
    for (const r of this.rings) r.geometry.dispose();
  }
}
