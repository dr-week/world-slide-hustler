import { useRef } from 'react';
import { InputState } from '../../game/SledController';

interface TouchControlsHUDProps {
  onInput: (partial: Partial<InputState>) => void;
}

export function TouchControlsHUD({ onInput }: TouchControlsHUDProps) {
  const startYRef = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startYRef.current = e.clientY;
    const isLeft = e.clientX < window.innerWidth / 2;
    onInput({ left: isLeft, right: !isLeft });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    if (dy < -36) {
      onInput({ boost: true });
    } else if (dy > 36) {
      onInput({ flip: true });
    }
  };

  const handlePointerUp = () => {
    startYRef.current = null;
    onInput({ left: false, right: false, boost: false, flip: false });
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        position: 'absolute',
        inset: 0,
        touchAction: 'none',
        zIndex: 1,
      }}
    />
  );
}
