import { useEffect, useState } from 'react';

const TIPS = [
  'Tip: Press SPACE + ◀ / ▶ for a 360° Spin!',
  'Tip: Hold SHIFT for Rocket Boost!',
  'Tip: Press S in mid-air for a Backflip!',
  'Tip: Type TURBO, MOON, or RAINBOW for cheats!',
];

export function SmartHintHUD({ trickText }: { trickText: string }) {
  const [idleSec, setIdleSec] = useState(0);
  const [tipIdx, setTipIdx] = useState(0);

  useEffect(() => {
    if (trickText) {
      setIdleSec(0);
      return;
    }
    const id = setInterval(() => {
      setIdleSec((s) => {
        if (s + 1 >= 8 && (s + 1) % 8 === 0) setTipIdx((i) => (i + 1) % TIPS.length);
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [trickText]);

  if (idleSec < 8) return null;

  return (
    <div style={{ position: 'absolute', top: 84, left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', padding: '8px 16px', borderRadius: 99, border: '1px solid rgba(56, 189, 248, 0.4)', fontSize: 13, fontWeight: 700, color: '#38bdf8', pointerEvents: 'none' }}>
      {TIPS[tipIdx]}
    </div>
  );
}
