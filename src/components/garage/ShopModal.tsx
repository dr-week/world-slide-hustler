import { useState } from 'react';

const UPGRADES_KEY = 'wsh_upgrades';

export interface UpgradeState {
  speed: number;
  nitro: number;
  jump: number;
}

export function loadUpgrades(): UpgradeState {
  try {
    return JSON.parse(localStorage.getItem(UPGRADES_KEY) || '{"speed":1,"nitro":1,"jump":1}');
  } catch {
    return { speed: 1, nitro: 1, jump: 1 };
  }
}

export function ShopModal({ coins, onBuy }: { coins: number; onBuy: (cost: number) => void }) {
  const [up, setUp] = useState<UpgradeState>(loadUpgrades);
  const cost = 50;

  const buy = (key: keyof UpgradeState) => {
    if (coins < cost) return;
    const next = { ...up, [key]: up[key] + 1 };
    setUp(next);
    localStorage.setItem(UPGRADES_KEY, JSON.stringify(next));
    onBuy(cost);
  };

  return (
    <div style={{ position: 'absolute', top: 76, left: 16, width: 280, background: 'rgba(15, 23, 42, 0.94)', backdropFilter: 'blur(12px)', borderRadius: 16, border: '1px solid rgba(250, 204, 21, 0.35)', padding: 16, display: 'flex', flexDirection: 'column', gap: 10, zIndex: 20 }}>
      <div style={{ fontSize: 13, fontWeight: 900, color: '#facc15' }}>🪙 UPGRADE SHOP ({coins}🪙)</div>
      {(['speed', 'nitro', 'jump'] as const).map((k) => (
        <button key={k} onClick={() => buy(k)} disabled={coins < cost} style={{ padding: '10px 12px', borderRadius: 10, background: coins >= cost ? 'rgba(250, 204, 21, 0.18)' : 'rgba(255,255,255,0.05)', color: '#fff', fontSize: 13, fontWeight: 700, display: 'flex', justifyContent: 'space-between', opacity: coins >= cost ? 1 : 0.5 }}>
          <span>{k === 'speed' ? '🚀 Top Speed' : k === 'nitro' ? '⚡ Nitro' : '🦘 Jump'} Lv.{up[k]}</span>
          <span style={{ color: '#facc15' }}>{cost}🪙</span>
        </button>
      ))}
    </div>
  );
}
