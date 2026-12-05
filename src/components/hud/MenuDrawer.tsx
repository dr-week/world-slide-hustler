import { useState } from 'react';
import { Heart, MapPin, Shirt, Sparkles, X, Shuffle, RotateCcw } from 'lucide-react';
import { INITIAL_NPCS } from '../../game/narrative/DatingEngine';
import { GearType } from '../../game/models/GearFactory';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onRandomize: () => void;
  onReset: () => void;
  onSelectGear?: (gear: GearType) => void;
}

type Tab = 'crushes' | 'closet' | 'map';
const HAIRS = ['Bob Cut', 'Twin Tails', 'Long Wave'];
const OUTFITS = ['Pastel Hoodie', 'Pleated Skirt', 'Kimono Pop'];
const GEARS: { id: GearType; label: string }[] = [
  { id: 'none', label: 'No Gear' },
  { id: 'sword', label: 'Starlight Sword' },
  { id: 'blaster', label: 'Heart Blaster' },
];

export function MenuDrawer({ open, onClose, onRandomize, onReset, onSelectGear }: MenuDrawerProps) {
  const [tab, setTab] = useState<Tab>('crushes');
  const [hair, setHair] = useState(HAIRS[0]);
  const [outfit, setOutfit] = useState(OUTFITS[0]);
  const [gear, setGear] = useState<GearType>('none');
  if (!open) return null;

  return (
    <div style={{ position: 'absolute', top: 68, right: 16, width: 264, background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(14px)', borderRadius: 18, border: '1px solid rgba(255,255,255,0.18)', padding: 14, zIndex: 40, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 900, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={15} color="#f472b6" /> Plaza Menu
        </span>
        <button onClick={onClose} style={{ background: 'transparent', color: '#94a3b8', border: 'none', cursor: 'pointer' }}><X size={16} /></button>
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {([['crushes', Heart], ['closet', Shirt], ['map', MapPin]] as const).map(([id, Icon]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: '6px 0', borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 11, cursor: 'pointer', background: tab === id ? '#ec4899' : 'rgba(255,255,255,0.08)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, textTransform: 'capitalize' }}>
            <Icon size={12} /> {id}
          </button>
        ))}
      </div>
      {tab === 'crushes' && INITIAL_NPCS.map((n) => (
        <div key={n.id} style={{ padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', marginBottom: 6, fontSize: 12 }}>
          <div style={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between' }}>{n.name} <span style={{ color: '#f472b6' }}>{n.affinity}</span></div>
          <div style={{ color: '#cbd5e1', fontSize: 11 }}>{n.role}</div>
        </div>
      ))}
      {tab === 'closet' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {HAIRS.map((h) => <button key={h} onClick={() => setHair(h)} style={{ padding: '4px 8px', borderRadius: 8, border: 'none', fontSize: 11, cursor: 'pointer', background: hair === h ? '#ec4899' : 'rgba(255,255,255,0.1)', color: '#fff' }}>{h}</button>)}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {OUTFITS.map((o) => <button key={o} onClick={() => setOutfit(o)} style={{ padding: '4px 8px', borderRadius: 8, border: 'none', fontSize: 11, cursor: 'pointer', background: outfit === o ? '#8b5cf6' : 'rgba(255,255,255,0.1)', color: '#fff' }}>{o}</button>)}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {GEARS.map((g) => <button key={g.id} onClick={() => { setGear(g.id); onSelectGear?.(g.id); }} style={{ padding: '4px 8px', borderRadius: 8, border: 'none', fontSize: 11, cursor: 'pointer', background: gear === g.id ? '#22d3ee' : 'rgba(255,255,255,0.1)', color: gear === g.id ? '#0f172a' : '#fff', fontWeight: 700 }}>{g.label}</button>)}
          </div>
        </div>
      )}
      {tab === 'map' && (
        <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.6 }}>
          <div>Sunset Cafe — Sora</div>
          <div>Fashion Boutique — Aria</div>
          <div>Town Hall — Kael</div>
        </div>
      )}
      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
        <button onClick={onRandomize} style={{ flex: 1, padding: '8px', borderRadius: 10, border: 'none', background: '#8b5cf6', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><Shuffle size={12} /> Vibe</button>
        <button onClick={onReset} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><RotateCcw size={12} /> Reset</button>
      </div>
    </div>
  );
}
