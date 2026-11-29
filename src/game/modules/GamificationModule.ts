import { GameModule, ModuleContext } from './GameModule';

const BEST_SCORE_KEY = 'wsh_best_score';

export class GamificationModule implements GameModule {
  public name = 'Gamification';
  private combo = 1;
  private comboTimer = 0;
  private lastTrick = '';
  private nextMilestone = 500;
  private bestScore = 0;

  public init() {
    const saved = localStorage.getItem(BEST_SCORE_KEY);
    if (saved) this.bestScore = parseInt(saved, 10) || 0;
  }

  public update(dt: number, ctx: ModuleContext) {
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 1;
    }

    const trick = ctx.sled.lastTrickText;
    if (trick && trick !== this.lastTrick) {
      this.lastTrick = trick;
      this.combo = Math.min(5, this.combo + 1);
      this.comboTimer = 4.0;
      if (this.combo > 1) {
        ctx.sled.score += this.combo * 50;
      }
    } else if (!trick) {
      this.lastTrick = '';
    }

    if (ctx.sled.distance >= this.nextMilestone) {
      ctx.sled.score += 500;
      ctx.sled.lastTrickText = `MILESTONE ${this.nextMilestone}M! +500`;
      ctx.sled.trickTimer = 2.0;
      this.nextMilestone += 500;
    }

    if (ctx.sled.score > this.bestScore) {
      this.bestScore = ctx.sled.score;
      localStorage.setItem(BEST_SCORE_KEY, String(this.bestScore));
    }
  }

  public dispose() {}
}
