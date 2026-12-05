import { useState } from 'react';
import { Play, Shirt, UserPlus, Sparkles, ArrowRight, Settings, ArrowLeft, Volume2, VolumeX, LogIn } from 'lucide-react';
import { signInWithGoogle } from '../../game/services/CloudSaveService';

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
  const [view, setView] = useState<'main' | 'create' | 'settings'>('main');
  const [name, setName] = useState(() => localStorage.getItem('creator_name') || 'Aria');
  const [tint, setTint] = useState(VIBES[0].hex);
  const [muted, setMuted] = useState(false);

  const enter = () => {
    localStorage.setItem('creator_name', name.trim() || 'Aria');
    onPlay(name.trim() || 'Aria', tint);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', padding: '0 8vw', background: 'linear-gradient(90deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.45) 55%, rgba(244,114,182,0.12) 100%)', color: '#fff' }}>
      <div style={{ width: 'min(340px, 88vw)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f9a8d4', fontSize: 12, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>
          <Sparkles size={14} /> Open-World Social Town
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.05, letterSpacing: -1 }}>SUNSET<br />PLAZA</div>

        {view === 'main' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            <button onClick={enter} style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 14, padding: '14px 20px', fontSize: 16, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 10px 25px rgba(236,72,153,0.35)' }}>
              <span>Enter World</span><Play size={18} fill="#fff" />
            </button>
            <button onClick={() => { enter(); onOpenStudio(); }} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '12px 18px', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Character Studio</span><Shirt size={16} color="#f472b6" />
            </button>
            <button onClick={() => setView('create')} style={{ background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 14, padding: '11px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>New Character</span><UserPlus size={15} />
            </button>
            <button onClick={() => setView('settings')} style={{ background: 'transparent', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '10px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Settings</span><Settings size={15} />
            </button>
            <button onClick={() => signInWithGoogle()} style={{ background: 'rgba(255,255,255,0.92)', color: '#0f172a', border: 'none', borderRadius: 14, padding: '10px 18px', fontSize: 13, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Sign in with Google</span><LogIn size={15} />
            </button>
          </div>
        )}

        {view === 'create' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 14, fontWeight: 700 }} />
            <div style={{ display: 'flex', gap: 8 }}>
              {VIBES.map((v) => <button key={v.label} onClick={() => setTint(v.hex)} style={{ flex: 1, padding: '9px 0', borderRadius: 10, border: tint === v.hex ? '2px solid #fff' : 'none', background: `#${v.hex.toString(16).padStart(6, '0')}`, color: '#0f172a', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>{v.label}</button>)}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setView('main')} style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', cursor: 'pointer' }}><ArrowLeft size={16} /></button>
              <button onClick={enter} style={{ flex: 1, background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 12, padding: '12px', fontWeight: 900, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>Start <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {view === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            <button onClick={() => setMuted((m) => !m)} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 12, padding: '12px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Audio</span>{muted ? <VolumeX size={16} /> : <Volume2 size={16} color="#f472b6" />}
            </button>
            <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.5, background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 12 }}>
              Touch Left / Right to steer • Swipe Up to Run • Menu to chat with Crushes
            </div>
            <button onClick={() => setView('main')} style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: 'none', borderRadius: 12, padding: '11px', fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <ArrowLeft size={15} /> Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
