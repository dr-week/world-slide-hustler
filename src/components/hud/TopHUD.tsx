import { Shuffle, RotateCcw, Compass, Trophy } from 'lucide-react';
import { GameStats } from '../../game/GameEngine';
import { CharacterConfig } from '../../game/models/CharacterFactory';
import { SledConfig } from '../../game/models/SledFactory';

interface TopHUDProps {
  stats: GameStats;
  character: CharacterConfig;
  sled: SledConfig;
  onRandomize: () => void;
  onToggleGarage: () => void;
  onToggleShop: () => void;
  onRestart: () => void;
}

export function TopHUD({ stats, character, sled, onRandomize, onToggleGarage, onToggleShop, onRestart }: TopHUDProps) {
  return (
    <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pointerEvents: 'none' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)', padding: '10px 16px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Compass size={20} color="#38bdf8" />
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7, letterSpacing: 1 }}>Location</div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>{stats.biomeEmoji} {stats.biomeName}</div>
          </div>
        </div>
        <div style={{ background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)', padding: '10px 16px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7 }}>Distance</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#38bdf8' }}>{stats.distance}m</div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7 }}>Score</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Trophy size={16} /> {stats.score}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
        <button onClick={onToggleShop} style={{ background: 'rgba(250, 204, 21, 0.2)', color: '#facc15', padding: '10px 14px', borderRadius: 12, fontWeight: 800, fontSize: 14, border: '1px solid rgba(250, 204, 21, 0.4)' }}>
          🪙 Shop
        </button>
        <button onClick={onRandomize} style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', padding: '10px 16px', borderRadius: 12, fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 14px rgba(236, 72, 153, 0.4)' }}>
          <Shuffle size={16} /> Randomize World
        </button>
        <button onClick={onToggleGarage} style={{ background: 'rgba(15, 23, 42, 0.85)', color: '#fff', padding: '10px 16px', borderRadius: 12, fontWeight: 700, fontSize: 14, border: '1px solid rgba(255,255,255,0.2)' }}>
          {character.emoji} {character.name} • {sled.emoji}
        </button>
        <button onClick={onRestart} title="Restart Run" style={{ background: 'rgba(15, 23, 42, 0.85)', color: '#fff', padding: '10px 12px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center' }}>
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}
