import { useState } from 'react';
import { Hand, Heart, Music, Sparkles, Smile } from 'lucide-react';

const EMOTES = [
  { id: 'wave', Icon: Hand, color: '#fde047' },
  { id: 'heart', Icon: Heart, color: '#f472b6' },
  { id: 'dance', Icon: Music, color: '#a78bfa' },
  { id: 'sparkle', Icon: Sparkles, color: '#38bdf8' },
  { id: 'smile', Icon: Smile, color: '#fb923c' },
];

export function EmoteWheelHUD() {
  const [active, setActive] = useState<(typeof EMOTES)[number] | null>(null);

  const trigger = (emote: (typeof EMOTES)[number]) => {
    setActive(emote);
    setTimeout(() => setActive((cur) => (cur?.id === emote.id ? null : cur)), 1600);
  };

  const ActiveIcon = active?.Icon;

  return (
    <>
      {ActiveIcon && active && (
        <div style={{ position: 'absolute', top: '36%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 25, filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.45))' }}>
          <ActiveIcon size={52} color={active.color} />
        </div>
      )}
      <div style={{ position: 'absolute', bottom: 20, left: 16, zIndex: 20, display: 'flex', gap: 8, background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(10px)', padding: '8px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.18)' }}>
        {EMOTES.map((e) => {
          const Icon = e.Icon;
          return (
            <button key={e.id} onClick={() => trigger(e)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', padding: 2 }}>
              <Icon size={18} color={e.color} />
            </button>
          );
        })}
      </div>
    </>
  );
}
