import { useState } from 'react';
import { ArrowLeft, Shirt, Sparkles, Sword, Upload } from 'lucide-react';
import { GearType } from '../../game/models/GearFactory';

interface CharacterStudioProps {
  open: boolean;
  onClose: () => void;
  onSelectGear: (gear: GearType) => void;
  onSelectHair: (hair: string) => void;
  onSelectTint: (hex: number) => void;
  onUploadAvatar: (file: File) => void;
}

const HAIRS = ['Bob Cut', 'Twin Tails', 'Long Wave', 'Wolf Cut'];
const OUTFITS = [
  { label: 'Pastel Pink', hex: 0xf472b6 },
  { label: 'Lavender', hex: 0xa78bfa },
  { label: 'Sky Mint', hex: 0x38bdf8 },
  { label: 'Sunset Peach', hex: 0xfb923c },
];
const GEARS: { id: GearType; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'sword', label: 'Starlight Sword' },
  { id: 'blaster', label: 'Heart Blaster' },
];

export function CharacterStudioOverlay({ open, onClose, onSelectGear, onSelectHair, onSelectTint, onUploadAvatar }: CharacterStudioProps) {
  const [hair, setHair] = useState(HAIRS[0]);
  const [outfit, setOutfit] = useState(OUTFITS[0].label);
  const [gear, setGear] = useState<GearType>('none');
  if (!open) return null;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 55, display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', pointerEvents: 'none' }}>
      <div style={{ width: 'min(340px, 86vw)', background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(16px)', padding: 20, color: '#fff', display: 'flex', flexDirection: 'column', gap: 14, pointerEvents: 'auto', borderRight: '1px solid rgba(244,114,182,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="#f472b6" /> Character Studio
          </span>
          <button onClick={onClose} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={14} /> Done
          </button>
        </div>

        <div>
          <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}><Sparkles size={12} /> Hairstyle</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {HAIRS.map((h) => <button key={h} onClick={() => { setHair(h); onSelectHair(h); }} style={{ padding: '6px 10px', borderRadius: 10, border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer', background: hair === h ? '#ec4899' : 'rgba(255,255,255,0.1)', color: '#fff' }}>{h}</button>)}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}><Shirt size={12} /> Outfit Palette</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {OUTFITS.map((o) => <button key={o.label} onClick={() => { setOutfit(o.label); onSelectTint(o.hex); }} style={{ padding: '6px 10px', borderRadius: 10, border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer', background: outfit === o.label ? '#8b5cf6' : 'rgba(255,255,255,0.1)', color: '#fff' }}>{o.label}</button>)}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, color: '#cbd5e1', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}><Sword size={12} /> Swag &amp; Gear</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {GEARS.map((g) => <button key={g.id} onClick={() => { setGear(g.id); onSelectGear(g.id); }} style={{ padding: '6px 10px', borderRadius: 10, border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer', background: gear === g.id ? '#22d3ee' : 'rgba(255,255,255,0.1)', color: gear === g.id ? '#0f172a' : '#fff' }}>{g.label}</button>)}
          </div>
        </div>

        <label style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.08)', border: '1px dashed rgba(255,255,255,0.25)', borderRadius: 12, padding: 12, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer' }}>
          <Upload size={14} color="#f472b6" /> Import .VRM / .GLB Avatar
          <input type="file" accept=".vrm,.glb" onChange={(e) => { const f = e.target.files?.[0]; if (f) onUploadAvatar(f); }} style={{ display: 'none' }} />
        </label>
      </div>
    </div>
  );
}
