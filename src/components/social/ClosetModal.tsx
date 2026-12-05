import { useState } from 'react';
import { Shirt, Sparkles, Palette, X } from 'lucide-react';

const HAIRS = ['Bob Cut', 'Twin Tails', 'Long Wave', 'Wolf Cut'];
const OUTFITS = ['Pastel Hoodie', 'Pleated Skirt', 'Y2K Jacket', 'Kimono Pop'];
const COLORS = ['#f472b6', '#a78bfa', '#38bdf8', '#fb923c', '#34d399'];

export function ClosetModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hair, setHair] = useState(HAIRS[0]);
  const [outfit, setOutfit] = useState(OUTFITS[0]);
  const [color, setColor] = useState(COLORS[0]);

  if (!open) return null;

  return (
    <div style={{ position: 'absolute', top: 68, left: 16, width: 260, background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(14px)', borderRadius: 18, border: '1px solid rgba(244,114,182,0.35)', padding: 14, zIndex: 35, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 900, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shirt size={15} color="#f472b6" /> Closet
        </span>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><X size={16} /></button>
      </div>
      <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}><Sparkles size={12} /> Hair</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
        {HAIRS.map((h) => (
          <button key={h} onClick={() => setHair(h)} style={{ padding: '4px 8px', borderRadius: 8, border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer', background: hair === h ? color : 'rgba(255,255,255,0.1)', color: '#fff' }}>{h}</button>
        ))}
      </div>
      <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}><Shirt size={12} /> Outfit</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
        {OUTFITS.map((o) => (
          <button key={o} onClick={() => setOutfit(o)} style={{ padding: '4px 8px', borderRadius: 8, border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer', background: outfit === o ? color : 'rgba(255,255,255,0.1)', color: '#fff' }}>{o}</button>
        ))}
      </div>
      <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}><Palette size={12} /> Palette</div>
      <div style={{ display: 'flex', gap: 8 }}>
        {COLORS.map((c) => (
          <button key={c} onClick={() => setColor(c)} style={{ width: 22, height: 22, borderRadius: '50%', background: c, border: color === c ? '2px solid #fff' : 'none', cursor: 'pointer' }} />
        ))}
      </div>
    </div>
  );
}
