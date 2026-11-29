import { GameModule, ModuleContext } from './GameModule';

export class SoundSynthModule implements GameModule {
  public name = 'SoundSynth';
  private audioCtx: AudioContext | null = null;
  private lastTrick = '';

  public init() {
    window.addEventListener('keydown', this.unlock, { once: true });
    window.addEventListener('pointerdown', this.unlock, { once: true });
  }

  private unlock = () => {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.audioCtx = new AudioCtx();
    }
  };

  private playChime(freq: number, duration = 0.14) {
    if (!this.audioCtx || this.audioCtx.state !== 'running') return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const trick = ctx.sled.lastTrickText;
    if (trick && trick !== this.lastTrick) {
      this.lastTrick = trick;
      if (trick.includes('COIN')) this.playChime(660, 0.12);
      else if (trick.includes('RAMP')) this.playChime(440, 0.25);
      else if (trick.includes('CHEAT')) this.playChime(880, 0.3);
      else this.playChime(520, 0.18);
    } else if (!trick) {
      this.lastTrick = '';
    }
  }

  public dispose() {
    window.removeEventListener('keydown', this.unlock);
    window.removeEventListener('pointerdown', this.unlock);
    this.audioCtx?.close();
  }
}
