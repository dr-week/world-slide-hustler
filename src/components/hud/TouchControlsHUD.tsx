import { InputState } from '../../game/SledController';

interface TouchControlsHUDProps {
  onInput: (partial: Partial<InputState>) => void;
}

const btnStyle: React.CSSProperties = {
  background: 'rgba(15, 23, 42, 0.55)',
  backdropFilter: 'blur(6px)',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: 14,
  padding: '12px 18px',
  fontWeight: 800,
  fontSize: 15,
  touchAction: 'none',
};

export function TouchControlsHUD({ onInput }: TouchControlsHUDProps) {
  return (
    <div style={{ position: 'absolute', bottom: 110, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', pointerEvents: 'none' }}>
      <div style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
        <button style={btnStyle} onPointerDown={() => onInput({ left: true })} onPointerUp={() => onInput({ left: false })} onPointerLeave={() => onInput({ left: false })}>◀</button>
        <button style={btnStyle} onPointerDown={() => onInput({ right: true })} onPointerUp={() => onInput({ right: false })} onPointerLeave={() => onInput({ right: false })}>▶</button>
      </div>
      <div style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
        <button style={btnStyle} onPointerDown={() => onInput({ flip: true })} onPointerUp={() => onInput({ flip: false })} onPointerLeave={() => onInput({ flip: false })}>FLIP</button>
        <button style={btnStyle} onPointerDown={() => onInput({ jump: true })} onPointerUp={() => onInput({ jump: false })}>JUMP</button>
        <button style={{ ...btnStyle, background: 'rgba(234, 88, 12, 0.7)' }} onPointerDown={() => onInput({ boost: true })} onPointerUp={() => onInput({ boost: false })}>🚀</button>
      </div>
    </div>
  );
}
