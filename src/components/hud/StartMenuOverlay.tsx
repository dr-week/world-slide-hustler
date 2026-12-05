import { useState } from 'react';
import { Play, Sparkles, Shirt, UserPlus, ArrowRight } from 'lucide-react';

interface StartMenuOverlayProps {
  onPlay: (name: string, tint: number) => void;
  onOpenStudio: () => void;
}

const VIBES = [
  { label: 'Pastel Pink', hex: 0xf472b6 },
  { label: 'Lavender', hex: 0xa78bfa },
  { label: 'Sky Mint', hex: 0x38bdf8 },
];

export function StartMenuOverlay({ onPlay, onOpenStudio }: StartMenuOverlayProps) {
  const saved = localStorage.getItem('creator_name') || '';
  const [step, setStep] = useState<'title' | 'onboard'>('title');
  const [name, setName] = useState(saved || 'Aria');
  const [tint, setTint] = useState(VIBES[0].hex);

  const finish = () => {
    localStorage.setItem('creator_name', name.trim() || 'Creator');
    onPlay(name.trim() || 'Creator', tint);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(15, 23, 42, 0.55)', backdropFilter: 'blur(10px)', color: '#fff', gap: 14, padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 30, fontWeight: 900 }}>
        <Sparkles size={26} color="#f472b6" /> Sunset Plaza
      </div>
      {step === 'title' ? (
        <>
          <div style={{ fontSize: 13, color: '#e2e8f0' }}>Open-World Creator Studio &amp; Social Town</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 6 }}>
            {saved && (
              <button onClick={finish} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 24px', fontSize: 14, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Play size={15} fill="#fff" /> Continue ({saved})
              </button>
            )}
            <button onClick={() => setStep('onboard')} style={{ background: saved ? 'rgba(255,255,255,0.14)' : '#ec4899', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '12px 22px', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <UserPlus size={15} /> New Character
            </button>
            <button onClick={() => { finish(); onOpenStudio(); }} style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '12px 18px', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Shirt size={15} color="#f472b6" /> Character Studio
            </button>
          </div>
        </>
      ) : (
        <div style={{ width: 'min(320px, 90vw)', background: 'rgba(15,23,42,0.85)', borderRadius: 18, padding: 18, border: '1px solid rgba(244,114,182,0.35)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontWeight: 800, fontSize: 14 }}>Create Your Avatar</div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Creator Name" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 13, fontWeight: 700 }} />
          <div style={{ display: 'flex', gap: 6 }}>
            {VIBES.map((v) => (
              <button key={v.label} onClick={() => setTint(v.hex)} style={{ flex: 1, padding: '8px 4px', borderRadius: 10, border: tint === v.hex ? '2px solid #fff' : 'none', background: `#${v.hex.toString(16).padStart(6, '0')}`, color: '#0f172a', fontWeight: 800, fontSize: 11, cursor: 'pointer' }}>{v.label}</button>
            ))}
          </div>
          <div style={{ fontSize: 11, color: '#cbd5e1' }}>Walk around town, chat with Crushes &amp; snap Polaroids!</div>
          <button onClick={finish} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 999, padding: '10px', fontWeight: 900, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            Enter Sunset Plaza <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
