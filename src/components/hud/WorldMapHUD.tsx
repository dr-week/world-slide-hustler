interface WorldMapHUDProps {
  biomeName: string;
  biomeEmoji: string;
  distance: number;
}

export function WorldMapHUD({ biomeName, biomeEmoji, distance }: WorldMapHUDProps) {
  const progress = ((distance % 400) / 400) * 100;
  return (
    <div style={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(8px)', padding: '8px 18px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.16)', minWidth: 230, pointerEvents: 'none', textAlign: 'center' }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.5, marginBottom: 4 }}>
        🌍 {biomeEmoji} {biomeName} • {Math.round(progress)}%
      </div>
      <div style={{ height: 5, background: 'rgba(255,255,255,0.15)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #38bdf8, #a855f7)', transition: 'width 0.15s linear' }} />
      </div>
    </div>
  );
}
