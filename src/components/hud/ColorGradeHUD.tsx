interface ColorGradeHUDProps {
  biomeName: string;
}

const TINTS: Record<string, string> = {
  'Sahara Dunes': 'rgba(245, 158, 11, 0.08)',
  'Icelandic Glacier': 'rgba(6, 182, 212, 0.1)',
  'Cyber City': 'rgba(236, 72, 153, 0.1)',
  'Mt. Fuji & Sakura': 'rgba(244, 114, 182, 0.08)',
};

export function ColorGradeHUD({ biomeName }: ColorGradeHUDProps) {
  const tint = TINTS[biomeName] ?? 'rgba(56, 189, 248, 0.04)';
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: `radial-gradient(circle at 50% 50%, ${tint} 40%, rgba(15, 23, 42, 0.35) 100%)`,
        mixBlendMode: 'screen',
      }}
    />
  );
}
