import { useState } from 'react';
import { Play, Shirt, UserPlus, Sparkles, ArrowRight } from 'lucide-react';

interface StartMenuOverlayProps {
  onPlay: (name: string, tint: number) => void;
  onOpenStudio: () => void;
}

const VIBES = [
  { label: 'Pastel', hex: 0xf472b6 },
  { label: 'Lavender', hex: 0xa78bfa },
  { label: 'Mint', hex: 0x38bdf8 },
];

export function StartMenuOverlay({ onPlay, onOpenStudio }: StartMenuOverlayProps) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState(() => localStorage.getItem('creator_name') || 'Aria');
  const [tint, setTint] = useState(VIBES[0].hex);

  const enter = () => {
    localStorage.setItem('creator_name', name.trim() || 'Aria');
    onPlay(name.trim() || 'Aria', tint);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', padding: '0 8vw', background: 'linear-gradient(90deg, rgba(15,23,42,0.86) 0%, rgba(15,23,42,0.45) 55%, rgba(244,114,182,0.12) 100%)', color: '#fff' }}>
      <div style={{ width: 'min(340px, 88vw)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f9a8d4', fontSize: 12, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>
          <Sparkles size={14} /> Open-World Social Town
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.05, letterSpacing: -1 }}>
          SUNSET<br />PLAZA
        </div>

        {!creating ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            <button onClick={enter} style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 14, padding: '14px 20px', fontSize: 16, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 10px 25px rgba(236,72,153,0.35)' }}>
              <span>Enter World</span>
              <Play size={18} fill="#fff" />
            </button>
            <button onClick={() => { enter(); onOpenStudio(); }} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '12px 18px', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Character Studio</span>
              <Shirt size={16} color="#f472b6" />
            </button>
            <button onClick={() => setCreating(true)} style={{ background: 'transparent', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 14, padding: '11px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>New Character</span>
              <UserPlus size={15} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 14, fontWeight: 700 }} />
            <div style={{ display: 'flex', gap: 8 }}>
              {VIBES.map((v) => (
                <button key={v.label} onClick={() => setTint(v.hex)} style={{ flex: 1, padding: '9px 0', borderRadius: 10, border: tint === v.hex ? '2px solid #fff' : 'none', background: `#${v.hex.toString(16).padStart(6, '0')}`, color: '#0f172a', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>{v.label}</button>
              ))}
            </div>
            <button onClick={enter} style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 14, padding: '13px', fontWeight: 900, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              Start <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
