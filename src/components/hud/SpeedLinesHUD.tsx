interface SpeedLinesHUDProps {
  speedKmh: number;
}

export function SpeedLinesHUD({ speedKmh }: SpeedLinesHUDProps) {
  const intensity = Math.max(0, Math.min(0.65, (speedKmh - 90) / 110));
  if (intensity <= 0.02) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: intensity,
        background:
          'repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,0.16) 0deg 1deg, transparent 1deg 8deg)',
        maskImage: 'radial-gradient(circle at 50% 50%, transparent 45%, black 85%)',
        WebkitMaskImage: 'radial-gradient(circle at 50% 50%, transparent 45%, black 85%)',
        transition: 'opacity 0.15s linear',
      }}
    />
  );
}
