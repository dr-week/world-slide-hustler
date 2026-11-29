import { GameModule, ModuleContext } from './GameModule';

export class NearMissModule implements GameModule {
  public name = 'NearMiss';
  private cooldown = 0;

  public init() {}

  public update(dt: number, ctx: ModuleContext) {
    if (this.cooldown > 0) {
      this.cooldown -= dt;
      return;
    }
    if (ctx.sled.speedKmh < 85 || !ctx.sled.isGrounded) return;

    // Trigger close-call bonus on sharp high-speed carves
    const vel = ctx.sled.body.linvel();
    const lateral = Math.abs(vel.x);
    if (lateral > 14 && Math.random() < 0.04) {
      this.cooldown = 3.0;
      ctx.sled.score += 200;
      ctx.sled.boostEnergy = Math.min(100, ctx.sled.boostEnergy + 20);
      ctx.sled.lastTrickText = 'CLOSE CALL! +200';
      ctx.sled.trickTimer = 1.3;
    }
  }

  public dispose() {}
}
