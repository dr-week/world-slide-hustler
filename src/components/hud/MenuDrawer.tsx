import { useState } from 'react';
import { INITIAL_NPCS } from '../../game/narrative/DatingEngine';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onRandomize: () => void;
  onReset: () => void;
}

type Tab = 'crushes' | 'map' | 'stories';

export function MenuDrawer({ open, onClose, onRandomize, onReset }: MenuDrawerProps) {
  const [tab, setTab] = useState<Tab>('crushes');
  if (!open) return null;

  return (
    <div style={{ position: 'absolute', top: 68, right: 16, width: 260, background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(14px)', borderRadius: 18, border: '1px solid rgba(255,255,255,0.18)', padding: 14, zIndex: 35, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 900, fontSize: 14 }}>✨ Plaza Menu</span>
        <button onClick={onClose} style={{ background: 'transparent', color: '#94a3b8', border: 'none', fontWeight: 800, cursor: 'pointer' }}>✕</button>
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {(['crushes', 'map', 'stories'] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '6px 0', borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 11, cursor: 'pointer', background: tab === t ? '#ec4899' : 'rgba(255,255,255,0.08)', color: '#fff', textTransform: 'capitalize' }}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'crushes' && INITIAL_NPCS.map((n) => (
        <div key={n.id} style={{ padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', marginBottom: 6, fontSize: 12 }}>
          <div style={{ fontWeight: 800 }}>{n.name} <span style={{ color: '#f472b6' }}>♥ {n.affinity}</span></div>
          <div style={{ color: '#cbd5e1', fontSize: 11 }}>{n.role} • {n.secretHint}</div>
        </div>
      ))}
      {tab === 'map' && (
        <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.5 }}>
          <div>🌅 <b>Sunset Promenade</b> — 12 players</div>
          <div>☕ <b>Rooftop Cafe</b> — Sora is here</div>
          <div>🌧️ <b>Rainy Pier</b> — Secret event</div>
        </div>
      )}
      {tab === 'stories' && (
        <div style={{ fontSize: 12, color: '#cbd5e1' }}>📸 Snap a Polaroid to post to the 24h Plaza Story!</div>
      )}
      <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
        <button onClick={onRandomize} style={{ flex: 1, padding: '8px', borderRadius: 10, border: 'none', background: '#8b5cf6', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer' }}>✨ Randomize</button>
        <button onClick={onReset} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer' }}>↻ Reset</button>
      </div>
    </div>
  );
}
