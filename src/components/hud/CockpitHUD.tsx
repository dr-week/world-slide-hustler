interface CockpitHUDProps {
  active: boolean;
  speedKmh: number;
}

export function CockpitHUD({ active, speedKmh }: CockpitHUDProps) {
  if (!active) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        border: '18px solid rgba(15, 23, 42, 0.72)',
        borderRadius: 42,
        boxShadow: 'inset 0 0 80px rgba(6, 182, 212, 0.25)',
      }}
    >
      <div style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', fontSize: 11, fontWeight: 800, color: '#22d3ee', letterSpacing: 2 }}>
        COCKPIT VISOR • {speedKmh} KM/H • [C] EXIT
      </div>
    </div>
  );
}
