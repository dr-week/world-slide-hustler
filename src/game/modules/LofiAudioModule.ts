import { GameModule } from './GameModule';

const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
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

  private playChord(freqs: number[]) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 850;
    filter.connect(this.ctx.destination);

    const now = this.ctx.currentTime;
    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 2.3);
    }
  }

  public update(dt: number) {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.playChord(CHORDS[this.step % CHORDS.length]);
      this.step++;
      this.timer = 2.4;
    }
  }

  public dispose() {
    window.removeEventListener('keydown', this.unlock);
    window.removeEventListener('pointerdown', this.unlock);
    this.ctx?.close();
  }
}
