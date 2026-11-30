import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class FlowLineModule implements GameModule {
  public name = 'FlowLine';
  private dots: THREE.Mesh[] = [];
  private timer = 0;

  public init(ctx: ModuleContext) {
    const geo = new THREE.BoxGeometry(1.4, 0.14, 3.5);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.4,
      flatShading: true,
    });
    for (let i = 0; i < 16; i++) {
      const d = new THREE.Mesh(geo, mat);
      ctx.scene.add(d);
      this.dots.push(d);
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    for (let i = 0; i < this.dots.length; i++) {
      const z = p.z - 8 - i * 8;
      const x = Math.sin(z * 0.035) * 14;
      const y = (ctx.getGroundHeight ? ctx.getGroundHeight(x, z) : p.y) + 0.12;
      this.dots[i].position.set(x, y, z);
    }

    // Award Flow Score when following the glowing line
    const targetX = Math.sin(p.z * 0.035) * 14;
    if (ctx.sled.isGrounded && Math.abs(p.x - targetX) < 3.2) {
      this.timer += dt;
      if (this.timer > 0.6) {
        this.timer = 0;
        ctx.sled.score += 25;
        ctx.sled.boostEnergy = Math.min(100, ctx.sled.boostEnergy + 5);
        if (!ctx.sled.lastTrickText) {
          ctx.sled.lastTrickText = 'FLOW LINE! +25';
          ctx.sled.trickTimer = 0.6;
        }
      }
    }
  }

  public dispose() {
    for (const d of this.dots) d.geometry.dispose();
  }
}
