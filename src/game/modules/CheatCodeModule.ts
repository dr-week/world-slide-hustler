import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class CheatCodeModule implements GameModule {
  public name = 'CheatCodes';
  private buffer = '';
  private turboActive = false;
  private rainbowActive = false;
  private ctxRef: ModuleContext | null = null;

  public init(ctx: ModuleContext) {
    this.ctxRef = ctx;
    window.addEventListener('keydown', this.onKey);
  }

  private onKey = (e: KeyboardEvent) => {
    if (e.key.length !== 1) return;
    this.buffer = (this.buffer + e.key.toUpperCase()).slice(-10);

    if (!this.ctxRef) return;
    if (this.buffer.endsWith('MOON')) {
      this.ctxRef.world.gravity = { x: 0, y: -9.5, z: 0 };
      this.ctxRef.sled.lastTrickText = 'CHEAT: MOON GRAVITY!';
      this.ctxRef.sled.trickTimer = 2.0;
    } else if (this.buffer.endsWith('TURBO')) {
      this.turboActive = !this.turboActive;
      this.ctxRef.sled.lastTrickText = this.turboActive ? 'CHEAT: INFINITE TURBO!' : 'TURBO OFF';
      this.ctxRef.sled.trickTimer = 2.0;
    } else if (this.buffer.endsWith('RAINBOW')) {
      this.rainbowActive = !this.rainbowActive;
      this.ctxRef.sled.lastTrickText = this.rainbowActive ? 'CHEAT: RAINBOW SKY!' : 'RAINBOW OFF';
      this.ctxRef.sled.trickTimer = 2.0;
    }
  };

  public update(dt: number, ctx: ModuleContext) {
    this.ctxRef = ctx;
    if (this.turboActive) {
      ctx.sled.boostEnergy = 100;
    }
    if (this.rainbowActive) {
      const hue = (performance.now() * 0.0002) % 1;
      const col = new THREE.Color().setHSL(hue, 0.75, 0.55);
      ctx.scene.background = col;
      if (ctx.scene.fog) ctx.scene.fog.color.copy(col);
    }
  }

  public dispose() {
    window.removeEventListener('keydown', this.onKey);
  }
}
