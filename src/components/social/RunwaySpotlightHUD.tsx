import { useState } from 'react';

export function RunwaySpotlightHUD() {
  const [hearts, setHearts] = useState(12);
  const [posing, setPosing] = useState(false);

  const strikePose = () => {
    setPosing(true);
    setHearts((h) => h + 3);
    setTimeout(() => setPosing(false), 1800);
  };

  return (
    <div style={{ position: 'absolute', bottom: 20, right: 16, zIndex: 20, display: 'flex', gap: 6, alignItems: 'center' }}>
      <button
        onClick={strikePose}
        style={{
          background: posing ? '#f472b6' : 'rgba(15, 23, 42, 0.78)',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: 999,
          padding: '8px 14px',
          fontSize: 12,
          fontWeight: 800,
          cursor: 'pointer',
        }}
      >
        {posing ? '✨ Slaying!' : '💃 Runway Pose'}
      </button>
      <div style={{ background: 'rgba(15, 23, 42, 0.78)', color: '#f472b6', borderRadius: 999, padding: '8px 12px', fontSize: 12, fontWeight: 900, border: '1px solid rgba(255,255,255,0.18)' }}>
        ❤️ {hearts}
      </div>
    </div>
  );
}
