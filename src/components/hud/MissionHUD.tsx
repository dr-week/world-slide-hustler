interface MissionHUDProps {
  coins: number;
  missionText: string;
}

export function MissionHUD({ coins, missionText }: MissionHUDProps) {
  return (
    <div style={{ position: 'absolute', top: 68, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 10, alignItems: 'center', pointerEvents: 'none' }}>
      <div style={{ background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(250, 204, 21, 0.4)', fontSize: 13, fontWeight: 800, color: '#facc15' }}>
        🪙 {coins}
      </div>
      {missionText && (
        <div style={{ background: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.16)', fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>
          🎯 {missionText}
        </div>
      )}
    </div>
  );
}
