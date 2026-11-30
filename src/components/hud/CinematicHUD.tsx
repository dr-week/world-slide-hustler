export function CinematicHUD({ speedKmh }: { speedKmh: number }) {
  const barH = speedKmh > 140 ? '5vh' : '0vh';
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.06,
          background: 'repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: barH, background: '#000', transition: 'height 0.3s ease' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: barH, background: '#000', transition: 'height 0.3s ease' }} />
    </div>
  );
}
