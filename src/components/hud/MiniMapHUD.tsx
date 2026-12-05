const PINS = [
  { icon: '☕', x: 24, y: 42 },
  { icon: '👗', x: 76, y: 42 },
  { icon: '🏛️', x: 50, y: 18 },
  { icon: '🌸', x: 74, y: 74 },
];

export function MiniMapHUD() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 70,
        left: 16,
        width: 86,
        height: 86,
        borderRadius: '50%',
        background: 'rgba(15, 23, 42, 0.78)',
        backdropFilter: 'blur(8px)',
        border: '2px solid rgba(244, 114, 182, 0.7)',
        zIndex: 20,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: '48% 0', height: 2, background: 'rgba(255,255,255,0.12)' }} />
      <div style={{ position: 'absolute', inset: '0 48%', width: 2, background: 'rgba(255,255,255,0.12)' }} />
      {PINS.map((p) => (
        <span key={p.icon} style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%,-50%)', fontSize: 11 }}>
          {p.icon}
        </span>
      ))}
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 8, height: 8, borderRadius: '50%', background: '#f472b6', border: '1.5px solid #fff', transform: 'translate(-50%,-50%)' }} />
    </div>
  );
}
