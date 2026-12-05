import { GameModule, ModuleContext } from './GameModule';

export class AutoQualityModule implements GameModule {
  public name = 'AutoQuality';
  private frames = 0;
  private elapsed = 0;
  private lowMode = false;

  public init(_ctx: ModuleContext) {}

  public update(dt: number, _ctx: ModuleContext) {
    this.frames++;
    this.elapsed += dt;
    if (this.elapsed < 2.0) return;

    const fps = this.frames / this.elapsed;
    this.frames = 0;
    this.elapsed = 0;

    if (fps < 42 && !this.lowMode) {
      this.lowMode = true;
      window.dispatchEvent(new CustomEvent('auto-quality', { detail: true }));
    } else if (fps > 56 && this.lowMode) {
      this.lowMode = false;
      window.dispatchEvent(new CustomEvent('auto-quality', { detail: false }));
    }
  }

  public dispose() {}
}
