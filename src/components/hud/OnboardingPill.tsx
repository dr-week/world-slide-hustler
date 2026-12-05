import { useState } from 'react';

const STEPS = [
  '1/3 Touch Left / Right to steer & carve',
  '2/3 Swipe Up for Nitro • Swipe Down to Flip',
  '3/3 Tap 📸 Polaroid to snap & share!',
];

export function OnboardingPill() {
  const [step, setStep] = useState(0);
  if (step >= STEPS.length) return null;

  return (
    <button
      onClick={() => setStep((s) => s + 1)}
      style={{
        position: 'absolute',
        bottom: 22,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 20,
        background: 'rgba(15, 23, 42, 0.78)',
        backdropFilter: 'blur(8px)',
        color: '#f8fafc',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: 999,
        padding: '8px 16px',
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
      }}
    >
      {STEPS[step]} &nbsp;•&nbsp; <span style={{ color: '#f472b6' }}>Next</span>
    </button>
  );
}
