import { useEffect, useState } from 'react';
import { MapPin, Sun, Moon, CloudRain } from 'lucide-react';

export function WorldStateBadge() {
  const [zone, setZone] = useState('Sunset Plaza');
  const [phase, setPhase] = useState({ label: 'Golden Hour', weather: 'sakura' });

  useEffect(() => {
    const onZone = (e: Event) => setZone((e as CustomEvent<string>).detail);
    const onPhase = (e: Event) => setPhase((e as CustomEvent<{ label: string; weather: string }>).detail);
    window.addEventListener('zone-change', onZone);
    window.addEventListener('time-phase', onPhase);
    return () => {
      window.removeEventListener('zone-change', onZone);
      window.removeEventListener('time-phase', onPhase);
    };
  }, []);

  const Icon = phase.weather === 'rain' ? CloudRain : phase.label === 'Neon Night' ? Moon : Sun;

  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('cycle-time'))}
      title="Tap to cycle Time & Weather"
      style={{
        position: 'absolute', top: 56, left: 16, zIndex: 25,
        background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)',
        padding: '6px 12px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.15)',
        fontSize: 11, fontWeight: 800, color: '#f8fafc', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 8,
      }}
    >
      <span style={{ color: '#f472b6', display: 'flex', alignItems: 'center', gap: 3 }}>
        <MapPin size={12} /> {zone}
      </span>
      <span style={{ opacity: 0.4 }}>|</span>
      <span style={{ color: '#fde047', display: 'flex', alignItems: 'center', gap: 3 }}>
        <Icon size={12} /> {phase.label}
      </span>
    </button>
  );
}
