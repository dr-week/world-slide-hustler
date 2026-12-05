import { GameModule, ModuleContext } from './GameModule';

export class MischiefModule implements GameModule {
  public name = 'Mischief';
  private stars = 0;
  private cooldown = 0;
  private lastTrick = '';
  private onBump = () => this.escalate();

  public init() {
    window.addEventListener('traffic-bump', this.onBump);
  }

  private escalate() {
    this.stars = Math.min(3, this.stars + 1);
    this.cooldown = 16;
    window.dispatchEvent(new CustomEvent('mischief-stars', { detail: this.stars }));
  }

  public update(dt: number, ctx: ModuleContext) {
    const trick = ctx.sled.lastTrickText;
    if (trick && trick !== this.lastTrick) {
      this.lastTrick = trick;
      if (trick.includes('FLIP') || trick.includes('360')) this.escalate();
    } else if (!trick) {
      this.lastTrick = '';
    }

    if (this.stars > 0) {
      this.cooldown -= dt;
      if (this.cooldown <= 0) {
        this.stars = Math.max(0, this.stars - 1);
        this.cooldown = this.stars > 0 ? 10 : 0;
        window.dispatchEvent(new CustomEvent('mischief-stars', { detail: this.stars }));
      }
    }
  }

  public dispose() {
    window.removeEventListener('traffic-bump', this.onBump);
  }
}
