import { GameModule, ModuleContext } from './GameModule';

export class WebXRModule implements GameModule {
  public name = 'WebXR';
  private snapYaw = 0;
  private snapCooldown = 0;
  private wasPresenting = false;

  public init() {}

  public update(dt: number, ctx: ModuleContext) {
    const xr = ctx.renderer?.xr;
    const presenting = Boolean(xr?.isPresenting);
    if (presenting !== this.wasPresenting) {
      this.wasPresenting = presenting;
      window.dispatchEvent(new CustomEvent('xr-presenting', { detail: presenting }));
      if (!presenting && ctx.xrRig) {
        ctx.xrRig.position.set(0, 0, 0);
        ctx.xrRig.rotation.set(0, 0, 0);
      }
    }
    if (!presenting || !ctx.xrRig || !xr) return;

    this.snapCooldown = Math.max(0, this.snapCooldown - dt);
    const session = xr.getSession();
    let moveX = 0;
    let forward = 0;
    let jump = false;

    if (session) {
      for (const src of session.inputSources) {
        const gp = src.gamepad;
        if (!gp || gp.axes.length < 4) continue;
        if (src.handedness === 'left') {
          moveX = gp.axes[2];
          forward = -gp.axes[3];
        } else if (src.handedness === 'right') {
          if (this.snapCooldown <= 0 && Math.abs(gp.axes[2]) > 0.65) {
            this.snapYaw -= Math.sign(gp.axes[2]) * (Math.PI / 6); // 30 deg comfort snap turn
            this.snapCooldown = 0.28;
          }
          if (gp.buttons[0]?.pressed || gp.buttons[4]?.pressed) jump = true;
        }
      }
    }

    ctx.setInput?.({
      left: moveX < -0.25,
      right: moveX > 0.25,
      jump: forward > 0.25 || jump,
      boost: forward > 0.75,
    });

    const p = ctx.sled.group.position;
    ctx.xrRig.position.set(p.x, p.y - 0.15, p.z);
    ctx.xrRig.rotation.y = this.snapYaw;
  }

  public dispose() {}
}
