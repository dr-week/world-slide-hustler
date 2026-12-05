import { useEffect, useRef, useState } from 'react';
import { Settings, Coins, MessageCircle, Users } from 'lucide-react';
import { GameEngine, GameStats } from './game/GameEngine';
import { BiomeConfig, BIOMES, getRandomBiome } from './game/world/Biomes';
import { CharacterConfig, getRandomCharacter } from './game/models/CharacterFactory';
import { SledConfig, getRandomSled } from './game/models/SledFactory';
import { ColorGradeHUD } from './components/hud/ColorGradeHUD';
import { TouchControlsHUD } from './components/hud/TouchControlsHUD';
import { PhotoModeHUD } from './components/social/PhotoModeHUD';
import { EmoteWheelHUD } from './components/social/EmoteWheelHUD';
import { MiniMapHUD } from './components/hud/MiniMapHUD';
import { MenuDrawer } from './components/hud/MenuDrawer';
import { StartMenuOverlay } from './components/hud/StartMenuOverlay';
import { CharacterStudioOverlay } from './components/social/CharacterStudioOverlay';
import { DialogueModal } from './components/social/DialogueModal';
import { TraversalPill } from './components/hud/TraversalPill';
import { WorldStateBadge } from './components/hud/WorldStateBadge';
import { MischiefBadge } from './components/hud/MischiefBadge';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  const [started, setStarted] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [activeNpc, setActiveNpc] = useState<string | null>(null);
  const [nearbyNpc, setNearbyNpc] = useState<string | null>(null);
  const [peerCount, setPeerCount] = useState(0);
  const [biome, setBiome] = useState<BiomeConfig>(() => BIOMES.sakura);
  const [character, setCharacter] = useState<CharacterConfig>(() => getRandomCharacter());
  const [sled, setSled] = useState<SledConfig>(() => getRandomSled());
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState<GameStats>({ speedKmh: 0, distance: 0, score: 0, boostEnergy: 100, biomeName: biome.name, biomeEmoji: biome.emoji, trickText: '', topSpeed: 0, coins: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const engine = new GameEngine(containerRef.current, biome, character.id, sled, setStats);
    engineRef.current = engine;
    engine.init().catch(console.error);
    const onNearby = (e: Event) => setNearbyNpc((e as CustomEvent<string | null>).detail);
    const onPeers = (e: Event) => setPeerCount((e as CustomEvent<number>).detail);
    window.addEventListener('npc-nearby', onNearby);
    window.addEventListener('mesh-peers', onPeers);
    return () => { window.removeEventListener('npc-nearby', onNearby); window.removeEventListener('mesh-peers', onPeers); engine.destroy(); };
  }, []);

  useEffect(() => {
    engineRef.current?.setPaused(!started || studioOpen);
  }, [started, studioOpen]);

  const applySelection = (b: BiomeConfig, c: CharacterConfig, s: SledConfig) => {
    setBiome(b);
    setCharacter(c);
    setSled(s);
    engineRef.current?.resetRun(b, c.id, s);
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <ColorGradeHUD biomeName={stats.biomeName} />

      {started && !studioOpen && (
        <>
          <div style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(15, 23, 42, 0.72)', backdropFilter: 'blur(8px)', padding: '8px 14px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.15)', fontSize: 13, fontWeight: 900, pointerEvents: 'none', display: 'flex', alignItems: 'center', gap: 10, color: '#fff' }}>
            <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Users size={14} /> {peerCount + 1}
            </span>
            <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Coins size={14} /> {stats.coins ?? 0}
            </span>
          </div>
          <PhotoModeHUD />
          <WorldStateBadge />
          <MischiefBadge />
          <button onClick={() => setMenuOpen((v) => !v)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', color: '#fff', padding: 12, borderRadius: 99, border: '1px solid rgba(255,255,255,0.2)', display: 'flex', zIndex: 30, cursor: 'pointer' }}>
            <Settings size={18} />
          </button>
          <TouchControlsHUD onInput={(p) => engineRef.current?.setTouchInput(p)} />
          <EmoteWheelHUD />
          <MiniMapHUD />
          <TraversalPill onChange={(m) => engineRef.current?.setTraversalMode(m)} onAction={() => engineRef.current?.triggerStuntOrFight()} />
          {nearbyNpc && !activeNpc && (
            <button onClick={() => setActiveNpc(nearbyNpc)} style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 35, background: '#ec4899', color: '#fff', border: 'none', borderRadius: 999, padding: '10px 18px', fontSize: 13, fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 8px 20px rgba(236,72,153,0.4)' }}>
              <MessageCircle size={15} /> Chat with {nearbyNpc.toUpperCase()}
            </button>
          )}
        </>
      )}
      {!started && <StartMenuOverlay onPlay={(_n, tint) => { engineRef.current?.setOutfitTint(tint); setStarted(true); }} onOpenStudio={() => setStudioOpen(true)} />}
      <CharacterStudioOverlay
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        onSelectGear={(g) => engineRef.current?.setGear(g)}
        onSelectHair={(h) => engineRef.current?.setHairstyle(h)}
        onSelectTint={(c) => engineRef.current?.setOutfitTint(c)}
        onUploadAvatar={(f) => engineRef.current?.loadCustomAvatarFile(f)}
      />
      <DialogueModal npcId={activeNpc} onClose={() => setActiveNpc(null)} />
      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onRandomize={() => applySelection(getRandomBiome(), getRandomCharacter(), getRandomSled())}
        onReset={() => engineRef.current?.resetRun(biome, character.id, sled)}
        onOpenStudio={() => setStudioOpen(true)}
        onTalkNpc={(id) => setActiveNpc(id)}
        onPlaceProp={(type) => engineRef.current?.placeProp(type)}
      />
    </div>
  );
}
