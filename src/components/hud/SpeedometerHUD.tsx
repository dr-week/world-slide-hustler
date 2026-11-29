import { Zap } from 'lucide-react';

interface SpeedometerHUDProps {
  speedKmh: number;
  boostEnergy: number;
}

export function SpeedometerHUD({ speedKmh, boostEnergy }: SpeedometerHUDProps) {
  return (
    <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', pointerEvents: 'none' }}>
      <div style={{ background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', padding: '10px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', fontSize: 13, opacity: 0.9 }}>
        <b>A / D</b> Steer &nbsp;•&nbsp; <b>SPACE</b> Jump &nbsp;•&nbsp; <b>Q / E</b> 360° Spin &nbsp;•&nbsp; <b>S</b> Backflip &nbsp;•&nbsp; <b>SHIFT</b> Rockets
      </div>

      <div style={{ background: 'rgba(15, 23, 42, 0.82)', backdropFilter: 'blur(10px)', padding: '14px 20px', borderRadius: 18, border: '1px solid rgba(255,255,255,0.18)', minWidth: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative', width: 150, height: 82 }}>
          <svg viewBox="0 0 120 70" style={{ width: '100%', height: '100%' }}>
            <path d="M 12 62 A 48 48 0 0 1 108 62" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" strokeLinecap="round" />
            <path d="M 12 62 A 48 48 0 0 1 108 62" fill="none" stroke="url(#speedGrad)" strokeWidth="10" strokeLinecap="round" strokeDasharray="151" strokeDashoffset={151 - Math.min(151, (speedKmh / 180) * 151)} style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
            <defs>
              <linearGradient id="speedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="60%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
          </svg>
          <div style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1, color: '#fff' }}>{speedKmh}</div>
            <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.7, letterSpacing: 1 }}>KM/H</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
          <Zap size={14} color="#facc15" />
          <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${boostEnergy}%`, height: '100%', background: 'linear-gradient(90deg, #facc15, #f97316)', transition: 'width 0.1s linear' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
