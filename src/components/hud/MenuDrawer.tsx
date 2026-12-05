import { useState } from 'react';
import { Heart, MapPin, Shirt, Sparkles, X, Shuffle, RotateCcw, Share2, Box } from 'lucide-react';
import { INITIAL_NPCS } from '../../game/narrative/DatingEngine';
import { PropType } from '../../game/models/PropFactory';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onRandomize: () => void;
  onReset: () => void;
  onOpenStudio: () => void;
  onTalkNpc: (id: string) => void;
  onPlaceProp: (type: PropType) => void;
}

type Tab = 'crushes' | 'props' | 'map';
const PROPS: { id: PropType; label: string }[] = [
  { id: 'ring-light', label: 'Studio Ring Light' },
  { id: 'heart-arch', label: 'Neon Heart Arch' },
  { id: 'bench', label: 'Pastel Bench' },
  { id: 'sakura-tree', label: 'Sakura Tree' },
];

export function MenuDrawer({ open, onClose, onRandomize, onReset, onOpenStudio, onTalkNpc, onPlaceProp }: MenuDrawerProps) {
  const [tab, setTab] = useState<Tab>('crushes');
  const [copied, setCopied] = useState(false);
  if (!open) return null;

  const copyInvite = () => {
    const url = new URL(window.location.href);
    if (!url.searchParams.get('room')) url.searchParams.set('room', 'sunset-vip');
    void navigator.clipboard?.writeText(url.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ position: 'absolute', top: 68, right: 16, width: 260, background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(14px)', borderRadius: 18, border: '1px solid rgba(255,255,255,0.18)', padding: 14, zIndex: 40, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 900, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={15} color="#f472b6" /> Plaza Menu
        </span>
        <button onClick={onClose} style={{ background: 'transparent', color: '#94a3b8', border: 'none', cursor: 'pointer' }}><X size={16} /></button>
      </div>
      <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
        {([['crushes', Heart], ['props', Box], ['map', MapPin]] as const).map(([id, Icon]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: '6px 0', borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 11, cursor: 'pointer', background: tab === id ? '#ec4899' : 'rgba(255,255,255,0.08)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, textTransform: 'capitalize' }}>
            <Icon size={12} /> {id}
          </button>
        ))}
      </div>
      {tab === 'crushes' && INITIAL_NPCS.map((n) => (
        <button key={n.id} onClick={() => { onClose(); onTalkNpc(n.id); }} style={{ width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer', padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', marginBottom: 6, fontSize: 12, color: '#fff' }}>
          <div style={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between' }}>{n.name} <span style={{ color: '#f472b6' }}>{n.affinity}</span></div>
          <div style={{ color: '#cbd5e1', fontSize: 11 }}>{n.role}</div>
        </button>
      ))}
      {tab === 'props' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 6 }}>
          {PROPS.map((p) => (
            <button key={p.id} onClick={() => onPlaceProp(p.id)} style={{ padding: '8px 6px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>{p.label}</button>
          ))}
        </div>
      )}
      {tab === 'map' && (
        <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.6, marginBottom: 8 }}>
          <div>Sunset Cafe — Sora</div><div>Fashion Boutique — Aria</div><div>Town Hall — Kael</div>
        </div>
      )}
      <button onClick={copyInvite} style={{ width: '100%', padding: '8px', borderRadius: 10, border: '1px solid rgba(56,189,248,0.4)', background: 'rgba(56,189,248,0.14)', color: '#38bdf8', fontWeight: 800, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 6 }}>
        <Share2 size={13} /> {copied ? 'Invite Link Copied!' : 'Copy Friend Invite'}
      </button>
      <button onClick={() => { onClose(); onOpenStudio(); }} style={{ width: '100%', padding: '9px', borderRadius: 10, border: 'none', background: '#ec4899', color: '#fff', fontWeight: 800, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 6 }}>
        <Shirt size={14} /> Open Character Studio
      </button>
      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
        <button onClick={onRandomize} style={{ flex: 1, padding: '8px', borderRadius: 10, border: 'none', background: '#8b5cf6', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><Shuffle size={12} /> Vibe</button>
        <button onClick={onReset} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 800, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><RotateCcw size={12} /> Reset</button>
      </div>
    </div>
  );
}
