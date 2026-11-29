import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class AutoSkillModule implements GameModule {
  public name = 'AutoSkills';
  private autoTrickTriggered = false;

  public init() {}

  public update(dt: number, ctx: ModuleContext) {
    if (!ctx.sled.isGrounded && ctx.sled.airtime > 0.85 && !this.autoTrickTriggered) {
      this.autoTrickTriggered = true;
      ctx.sled.score += 150;
      ctx.sled.boostEnergy = Math.min(100, ctx.sled.boostEnergy + 15);
      if (!ctx.sled.lastTrickText) {
        ctx.sled.lastTrickText = 'AUTO STYLE! +150';
        ctx.sled.trickTimer = 1.2;
      }
    } else if (ctx.sled.isGrounded) {
      this.autoTrickTriggered = false;
    }

    // Smooth auto-stabilize at extreme speeds
    const vel = ctx.sled.body.linvel();
    if (ctx.sled.speedKmh > 140) {
      ctx.sled.body.setLinvel(
        { x: THREE.MathUtils.lerp(vel.x, vel.x * 0.98, 2 * dt), y: vel.y, z: vel.z },
        true
      );
    }
  }

  public dispose() {}
}
