import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export type WeatherKind = 'sakura' | 'rain' | 'clear';

interface Phase { label: string; sky: number; fog: number; weather: WeatherKind; }

const PHASES: Phase[] = [
  { label: 'Golden Hour', sky: 0xfbcfe8, fog: 0xfce7f3, weather: 'sakura' },
  { label: 'Neon Night', sky: 0x0f172a, fog: 0x1e1b4b, weather: 'clear' },
  { label: 'Rainy Pier', sky: 0x475569, fog: 0x64748b, weather: 'rain' },
  { label: 'Morning Glow', sky: 0xbae6fd, fog: 0xe0f2fe, weather: 'sakura' },
];

export class DayNightModule implements GameModule {
  public name = 'DayNight';
  private index = 0;
  private timer = 0;
  private curSky = new THREE.Color(PHASES[0].sky);
  private curFog = new THREE.Color(PHASES[0].fog);
  private targetSky = new THREE.Color(PHASES[0].sky);
  private targetFog = new THREE.Color(PHASES[0].fog);
  private onCycle = () => this.advancePhase();

  public init() {
    window.addEventListener('cycle-time', this.onCycle);
    this.emitPhase();
  }

  private advancePhase() {
    this.index = (this.index + 1) % PHASES.length;
    this.timer = 0;
    const p = PHASES[this.index];
    this.targetSky.setHex(p.sky);
    this.targetFog.setHex(p.fog);
    this.emitPhase();
  }

  private emitPhase() {
    const p = PHASES[this.index];
    window.dispatchEvent(new CustomEvent('weather-mode', { detail: p.weather }));
    window.dispatchEvent(new CustomEvent('time-phase', { detail: { label: p.label, weather: p.weather } }));
  }

  public update(dt: number, ctx: ModuleContext) {
    if (ctx.biome.id !== 'sakura') return;
    this.timer += dt;
    if (this.timer > 42) this.advancePhase();
    this.curSky.lerp(this.targetSky, Math.min(1, dt * 1.6));
    this.curFog.lerp(this.targetFog, Math.min(1, dt * 1.6));
    if (ctx.scene.background instanceof THREE.Color) ctx.scene.background.copy(this.curSky);
    if (ctx.scene.fog instanceof THREE.Fog) ctx.scene.fog.color.copy(this.curFog);
  }

  public dispose() {
    window.removeEventListener('cycle-time', this.onCycle);
  }
}
