import { GameModule, ModuleContext } from './GameModule';

const COINS_KEY = 'wsh_gold_coins';

export interface MissionDef {
  label: string;
  target: number;
  reward: number;
  type: 'distance' | 'speed' | 'tricks';
}

const MISSIONS: MissionDef[] = [
  { label: 'Slide 300m', target: 300, reward: 50, type: 'distance' },
  { label: 'Hit 120 km/h', target: 120, reward: 75, type: 'speed' },
  { label: 'Land 3 Tricks', target: 3, reward: 100, type: 'tricks' },
  { label: 'Slide 1000m', target: 1000, reward: 150, type: 'distance' },
];

export class MissionModule implements GameModule {
  public name = 'Missions';
  public coins = 0;
  public missionIdx = 0;
  private tricksCount = 0;
  private lastTrick = '';

  private onReward = (e: Event) => this.addCoins((e as CustomEvent<number>).detail);

  public init() {
    this.coins = parseInt(localStorage.getItem(COINS_KEY) || '0', 10) || 0;
    window.addEventListener('hustle-reward', this.onReward);
  }

  public getCurrentMissionText(ctx: ModuleContext): string {
    const m = MISSIONS[this.missionIdx % MISSIONS.length];
    const val = m.type === 'distance' ? ctx.sled.distance : m.type === 'speed' ? ctx.sled.speedKmh : this.tricksCount;
    return `${m.label} (${Math.min(val, m.target)}/${m.target}) • +${m.reward}🪙`;
  }

  public update(_dt: number, ctx: ModuleContext) {
    const trick = ctx.sled.lastTrickText;
    if (trick && trick !== this.lastTrick) {
      this.lastTrick = trick;
      if (trick.includes('COIN')) this.addCoins(10);
      else this.tricksCount++;
    } else if (!trick) {
      this.lastTrick = '';
    }

    const m = MISSIONS[this.missionIdx % MISSIONS.length];
    const val = m.type === 'distance' ? ctx.sled.distance : m.type === 'speed' ? ctx.sled.speedKmh : this.tricksCount;
    if (val >= m.target) {
      this.addCoins(m.reward);
      ctx.sled.lastTrickText = `MISSION DONE! +${m.reward}🪙`;
      ctx.sled.trickTimer = 2.0;
      this.missionIdx++;
      this.tricksCount = 0;
    }
  }

  private addCoins(amount: number) {
    this.coins += amount;
    localStorage.setItem(COINS_KEY, String(this.coins));
  }

  public dispose() {
    window.removeEventListener('hustle-reward', this.onReward);
  }
}
