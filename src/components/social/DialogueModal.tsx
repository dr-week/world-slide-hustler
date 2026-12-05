import { useState } from 'react';
import { Heart, MessageCircle, X } from 'lucide-react';
import { INITIAL_NPCS } from '../../game/narrative/DatingEngine';

export function DialogueModal({ npcId, onClose }: { npcId: string | null; onClose: () => void }) {
  const [affinityBoost, setAffinityBoost] = useState(0);
  const [reply, setReply] = useState<string | null>(null);
  const npc = INITIAL_NPCS.find((n) => n.id === npcId);
  if (!npc) return null;

  const choose = (pts: number, text: string) => {
    setAffinityBoost((a) => a + pts);
    setReply(text);
  };

  return (
    <div style={{ position: 'absolute', bottom: 84, left: '50%', transform: 'translateX(-50%)', width: 'min(92vw, 380px)', background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(12px)', borderRadius: 18, border: '1px solid rgba(244,114,182,0.4)', padding: 16, zIndex: 45, color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 900, fontSize: 15 }}>
          <MessageCircle size={16} color="#f472b6" /> {npc.name}
          <span style={{ color: '#f472b6', fontSize: 12, display: 'flex', alignItems: 'center', gap: 3 }}>
            <Heart size={12} fill="#f472b6" /> {npc.affinity + affinityBoost}
          </span>
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><X size={16} /></button>
      </div>
      <div style={{ fontSize: 13, color: '#e2e8f0', marginBottom: 12 }}>
        {reply ?? `Hey! I'm ${npc.name} (${npc.role}). ${npc.secretHint}`}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => choose(5, 'Aww, you always know what to say!')} style={{ flex: 1, padding: '8px', borderRadius: 10, border: 'none', background: '#ec4899', color: '#fff', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>Compliment</button>
        <button onClick={() => choose(8, 'Yes! Let us take a Polaroid at sunset!')} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>Ask to Hangout</button>
      </div>
    </div>
  );
}
