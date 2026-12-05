import { useState } from 'react';

const EMOTES = ['👋', '💖', '💃', '✨', '😊'];

export function EmoteWheelHUD() {
  const [active, setActive] = useState<string | null>(null);

  const trigger = (emoji: string) => {
    setActive(emoji);
    setTimeout(() => setActive((cur) => (cur === emoji ? null : cur)), 1600);
  };

  return (
    <>
      {active && (
        <div
          style={{
            position: 'absolute',
            top: '36%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: 48,
            pointerEvents: 'none',
            zIndex: 25,
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.45))',
          }}
        >
          {active}
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 16,
          zIndex: 20,
          display: 'flex',
          gap: 6,
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(10px)',
          padding: '6px 10px',
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.18)',
        }}
      >
        {EMOTES.map((e) => (
          <button
            key={e}
            onClick={() => trigger(e)}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: 18,
              cursor: 'pointer',
              padding: '2px 4px',
            }}
          >
            {e}
          </button>
        ))}
      </div>
    </>
  );
}
