import { useState } from 'react';

const PRESETS = [
  { id: 'pastel', label: '🌸 Cozy Pastel', bg: '#f472b6' },
  { id: 'y2k', label: '💎 Y2K Pop', bg: '#22d3ee' },
  { id: 'sunset', label: '🌅 Sunset Chic', bg: '#fb923c' },
];

export function VibePresetBar({ onSelect }: { onSelect?: (id: string) => void }) {
  const [active, setActive] = useState('pastel');

  return (
    <div style={{ position: 'absolute', top: 62, left: 16, zIndex: 20, display: 'flex', gap: 6 }}>
      {PRESETS.map((p) => (
        <button
          key={p.id}
          onClick={() => { setActive(p.id); onSelect?.(p.id); }}
          style={{
            background: active === p.id ? p.bg : 'rgba(15, 23, 42, 0.7)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 999,
            padding: '5px 10px',
            fontSize: 11,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
