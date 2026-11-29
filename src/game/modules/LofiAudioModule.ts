import { GameModule, ModuleContext } from './GameModule';

const REMIXES = [
  [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ],
  [
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
    [146.83, 185.0, 220.0, 261.63],  // D7
  ],
];

export class LofiAudioModule implements GameModule {
  public name = 'LofiAudio';
  private ctx: AudioContext | null = null;
  private timer = 0;
  private step = 0;

  public init() {
    window.addEventListener('keydown', this.unlock, { once: true });
    window.addEventListener('pointerdown', this.unlock, { once: true });
  }

  private unlock = () => {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  };

  private playBeat(freqs: number[], speedKmh: number) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = speedKmh > 110 ? 1300 : 850;
    filter.connect(this.ctx.destination);

    const now = this.ctx.currentTime;
    // Soft Lo-Fi Kick
    const kick = this.ctx.createOscillator();
    const kGain = this.ctx.createGain();
    kick.frequency.setValueAtTime(110, now);
    kick.frequency.exponentialRampToValueAtTime(40, now + 0.14);
    kGain.gain.setValueAtTime(0.12, now);
    kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    kick.connect(kGain);
    kGain.connect(this.ctx.destination);
    kick.start(now);
    kick.stop(now + 0.18);

    // Warm Lo-Fi Chord Pad
    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 2.1);
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    this.timer -= dt;
    if (this.timer <= 0) {
      const remixIdx = Math.floor(this.step / 4) % REMIXES.length;
      const chord = REMIXES[remixIdx][this.step % 4];
      this.playBeat(chord, ctx.sled.speedKmh);
      this.step++;
      this.timer = ctx.sled.speedKmh > 110 ? 1.8 : 2.4;
    }
  }

  public dispose() {
    window.removeEventListener('keydown', this.unlock);
    window.removeEventListener('pointerdown', this.unlock);
    this.ctx?.close();
  }
}
