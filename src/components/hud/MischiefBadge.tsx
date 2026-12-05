import { useEffect, useState } from 'react';
import { Star, Package, Timer } from 'lucide-react';

interface HustleState { label: string; timeLeft: number; dist: number; }

export function MischiefBadge() {
  const [stars, setStars] = useState(0);
  const [hustle, setHustle] = useState<HustleState | null>(null);

  useEffect(() => {
    const onStars = (e: Event) => setStars((e as CustomEvent<number>).detail);
    const onHustle = (e: Event) => setHustle((e as CustomEvent<HustleState | null>).detail);
    window.addEventListener('mischief-stars', onStars);
    window.addEventListener('hustle-state', onHustle);
    return () => {
      window.removeEventListener('mischief-stars', onStars);
      window.removeEventListener('hustle-state', onHustle);
    };
  }, []);

  if (stars === 0 && !hustle) return null;

  return (
    <div style={{ position: 'absolute', top: 92, left: 16, zIndex: 25, display: 'flex', flexDirection: 'column', gap: 6, pointerEvents: 'none' }}>
      {stars > 0 && (
        <div style={{ background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(8px)', padding: '5px 10px', borderRadius: 99, border: '1px solid rgba(250,204,21,0.4)', display: 'flex', alignItems: 'center', gap: 4 }}>
          {[1, 2, 3].map((n) => (
            <Star key={n} size={13} fill={n <= stars ? '#facc15' : 'none'} color={n <= stars ? '#facc15' : '#64748b'} />
          ))}
        </div>
      )}
      {hustle && (
        <div style={{ background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: 99, border: '1px solid rgba(34,211,238,0.4)', color: '#ecfeff', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#22d3ee', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Package size={12} /> {hustle.label} ({hustle.dist}m)
          </span>
          <span style={{ color: '#fde047', display: 'flex', alignItems: 'center', gap: 3 }}>
            <Timer size={12} /> {hustle.timeLeft}s
          </span>
        </div>
      )}
    </div>
  );
}
