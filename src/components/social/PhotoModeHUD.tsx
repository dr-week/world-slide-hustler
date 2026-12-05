import { useState } from 'react';
import { Camera, Sparkles, Sun, Flower2, Gem } from 'lucide-react';

interface PhotoModeHUDProps {
  onToast?: (msg: string) => void;
}

const LENSES = [
  { id: 'none', label: 'Natural', Icon: Sparkles, overlay: 'none' },
  { id: 'golden', label: 'Golden', Icon: Sun, overlay: 'linear-gradient(135deg, rgba(251,146,60,0.22), rgba(244,114,182,0.18))' },
  { id: 'pastel', label: 'Pastel', Icon: Flower2, overlay: 'linear-gradient(135deg, rgba(244,114,182,0.2), rgba(167,139,250,0.2))' },
  { id: 'y2k', label: 'Y2K', Icon: Gem, overlay: 'linear-gradient(135deg, rgba(34,211,238,0.18), rgba(232,121,249,0.2))' },
] as const;

export function PhotoModeHUD({ onToast }: PhotoModeHUDProps) {
  const [capturing, setCapturing] = useState(false);
  const [lensIdx, setLensIdx] = useState(0);
  const lens = LENSES[lensIdx];
  const LensIcon = lens.Icon;

  const capturePolaroid = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    setCapturing(true);
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `world-slide-${lens.id}-${Date.now()}.png`;
    a.click();
    onToast?.(`${lens.label} Polaroid saved!`);
    setTimeout(() => setCapturing(false), 400);
  };

  return (
    <>
      {lens.overlay !== 'none' && (
        <div style={{ position: 'absolute', inset: 0, background: lens.overlay, pointerEvents: 'none', zIndex: 2 }} />
      )}
      <div style={{ position: 'absolute', top: 16, right: 70, zIndex: 20, display: 'flex', gap: 6 }}>
        <button
          onClick={() => setLensIdx((i) => (i + 1) % LENSES.length)}
          style={{ background: 'rgba(15, 23, 42, 0.78)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '8px 12px', fontWeight: 800, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
        >
          <LensIcon size={14} /> {lens.label}
        </button>
        <button
          onClick={capturePolaroid}
          disabled={capturing}
          style={{ background: 'rgba(236, 72, 153, 0.85)', color: '#fff', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 999, padding: '8px 14px', fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Camera size={15} /> {capturing ? 'Saving...' : 'Polaroid'}
        </button>
      </div>
    </>
  );
}
