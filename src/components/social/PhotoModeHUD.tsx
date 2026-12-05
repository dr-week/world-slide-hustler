import { useState } from 'react';

interface PhotoModeHUDProps {
  onToast?: (msg: string) => void;
}

export function PhotoModeHUD({ onToast }: PhotoModeHUDProps) {
  const [capturing, setCapturing] = useState(false);

  const capturePolaroid = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    setCapturing(true);
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `world-slide-polaroid-${Date.now()}.png`;
    a.click();
    onToast?.('📸 Polaroid saved! Ready for TikTok / IG / Snap');
    setTimeout(() => setCapturing(false), 400);
  };

  return (
    <button
      onClick={capturePolaroid}
      disabled={capturing}
      style={{
        position: 'absolute',
        top: 16,
        right: 70,
        zIndex: 20,
        background: 'rgba(236, 72, 153, 0.85)',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.35)',
        borderRadius: 999,
        padding: '8px 14px',
        fontWeight: 800,
        fontSize: 13,
        cursor: 'pointer',
      }}
    >
      {capturing ? '✨ Saving...' : '📸 Polaroid'}
    </button>
  );
}
