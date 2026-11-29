import { BIOME_LIST, BiomeConfig } from '../../game/world/Biomes';
import { CHARACTER_LIST, CharacterConfig } from '../../game/models/CharacterFactory';
import { SLED_LIST, SledConfig } from '../../game/models/SledFactory';

interface GarageModalProps {
  biome: BiomeConfig;
  character: CharacterConfig;
  sled: SledConfig;
  onSelect: (b: BiomeConfig, c: CharacterConfig, s: SledConfig) => void;
}

export function GarageModal({ biome, character, sled, onSelect }: GarageModalProps) {
  return (
    <div style={{ position: 'absolute', top: 76, right: 16, width: 340, maxHeight: '78vh', overflowY: 'auto', background: 'rgba(15, 23, 42, 0.94)', backdropFilter: 'blur(12px)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.2)', padding: 16, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 20 }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>EARTH BIOME</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {BIOME_LIST.map((b) => (
            <button key={b.id} onClick={() => onSelect(b, character, sled)} style={{ padding: '8px 10px', borderRadius: 10, background: biome.id === b.id ? '#0284c7' : 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 12, fontWeight: 700, textAlign: 'left' }}>
              {b.emoji} {b.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>FAMOUS CHARACTER</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {CHARACTER_LIST.map((c) => (
            <button key={c.id} onClick={() => onSelect(biome, c, sled)} style={{ padding: '8px 10px', borderRadius: 10, background: character.id === c.id ? '#7c3aed' : 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 12, fontWeight: 700, textAlign: 'left' }}>
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>SLED</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {SLED_LIST.map((s) => (
            <button key={s.id} onClick={() => onSelect(biome, character, s)} style={{ padding: '8px 10px', borderRadius: 10, background: sled.id === s.id ? '#ea580c' : 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 12, fontWeight: 700, textAlign: 'left' }}>
              {s.emoji} {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
