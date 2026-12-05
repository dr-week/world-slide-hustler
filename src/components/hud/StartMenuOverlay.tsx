import { Play, Sparkles, Shirt } from 'lucide-react';

interface StartMenuOverlayProps {
  onPlay: () => void;
  onOpenStudio: () => void;
}

export function StartMenuOverlay({ onPlay, onOpenStudio }: StartMenuOverlayProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(8px)', color: '#fff', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 28, fontWeight: 900, letterSpacing: -0.5 }}>
        <Sparkles size={26} color="#f472b6" /> Sunset Plaza
      </div>
      <div style={{ fontSize: 13, color: '#e2e8f0' }}>Open-World Creator Studio &amp; Social Town</div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button onClick={onPlay} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 26px', fontSize: 15, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Play size={16} fill="#fff" /> Play
        </button>
        <button onClick={() => { onPlay(); onOpenStudio(); }} style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '12px 18px', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shirt size={15} color="#f472b6" /> Character Studio
        </button>
      </div>
    </div>
  );
}
