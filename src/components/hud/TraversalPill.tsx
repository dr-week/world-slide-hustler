import { useState } from 'react';
import { Footprints, Zap, Car, Waves, Plane, Sword } from 'lucide-react';
import { TraversalMode } from '../../game/SledController';

const MODES: { id: TraversalMode; label: string; Icon: typeof Footprints }[] = [
  { id: 'walk', label: 'Walk', Icon: Footprints },
  { id: 'run', label: 'Run', Icon: Zap },
  { id: 'car', label: 'Car', Icon: Car },
  { id: 'hoverboard', label: 'Board', Icon: Waves },
  { id: 'plane', label: 'Plane', Icon: Plane },
];

export function TraversalPill({ onChange, onAction }: { onChange: (m: TraversalMode) => void; onAction: () => void }) {
  const [active, setActive] = useState<TraversalMode>('walk');

  return (
    <div style={{ position: 'absolute', bottom: 20, right: 16, zIndex: 20, display: 'flex', gap: 4, background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(10px)', padding: '5px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.18)' }}>
      {MODES.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => { setActive(id); onChange(id); }}
          style={{ background: active === id ? '#ec4899' : 'transparent', color: '#fff', border: 'none', borderRadius: 999, padding: '6px 8px', fontSize: 11, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}
        >
          <Icon size={13} /> {label}
        </button>
      ))}
      <button
        onClick={onAction}
        style={{ background: '#8b5cf6', color: '#fff', border: 'none', borderRadius: 999, padding: '6px 10px', fontSize: 11, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}
      >
        <Sword size={13} /> Action
      </button>
    </div>
  );
}
