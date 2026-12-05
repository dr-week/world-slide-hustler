import { useEffect, useRef, useState } from 'react';
import { Settings, Shuffle, RotateCcw, Shirt } from 'lucide-react';
import { GameEngine, GameStats } from './game/GameEngine';
import { BiomeConfig, getRandomBiome } from './game/world/Biomes';
import { CharacterConfig, getRandomCharacter } from './game/models/CharacterFactory';
import { SledConfig, getRandomSled } from './game/models/SledFactory';
import { SpeedLinesHUD } from './components/hud/SpeedLinesHUD';
import { ColorGradeHUD } from './components/hud/ColorGradeHUD';
import { CinematicHUD } from './components/hud/CinematicHUD';
import { CockpitHUD } from './components/hud/CockpitHUD';
import { TouchControlsHUD } from './components/hud/TouchControlsHUD';
import { PhotoModeHUD } from './components/social/PhotoModeHUD';
import { EmoteWheelHUD } from './components/social/EmoteWheelHUD';
import { VibePresetBar } from './components/social/VibePresetBar';
import { RunwaySpotlightHUD } from './components/social/RunwaySpotlightHUD';
import { MiniMapHUD } from './components/hud/MiniMapHUD';
import { MenuDrawer } from './components/hud/MenuDrawer';
import { OnboardingPill } from './components/hud/OnboardingPill';
import { StartMenuOverlay } from './components/hud/StartMenuOverlay';
import { ClosetModal } from './components/social/ClosetModal';
import { GarageModal } from './components/garage/GarageModal';
import { ShopModal } from './components/garage/ShopModal';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  const [started, setStarted] = useState(false);
  const [closetOpen, setClosetOpen] = useState(false);
  const [biome, setBiome] = useState<BiomeConfig>(() => getRandomBiome());
  const [character, setCharacter] = useState<CharacterConfig>(() => getRandomCharacter());
  const [sled, setSled] = useState<SledConfig>(() => getRandomSled());
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState<'garage' | 'shop'>('garage');

  const [stats, setStats] = useState<GameStats>({
    speedKmh: 0, distance: 0, score: 0, boostEnergy: 100,
    trickText: '', biomeName: biome.name, biomeEmoji: biome.emoji, topSpeed: 0,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const engine = new GameEngine(containerRef.current, biome, character.id, sled, setStats);
    engineRef.current = engine;
    engine.init();
    return () => { engine.destroy(); engineRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applySelection = (b: BiomeConfig, c: CharacterConfig, s: SledConfig) => {
    setBiome(b); setCharacter(c); setSled(s);
    engineRef.current?.resetRun(b, c.id, s);
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <ColorGradeHUD biomeName={stats.biomeName} />
      <CockpitHUD active={!!stats.firstPerson} speedKmh={stats.speedKmh} />
      <SpeedLinesHUD speedKmh={stats.speedKmh} />

      {/* Minimal Top-Left Distance Indicator */}
      <div style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(8px)', padding: '8px 16px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.15)', fontSize: 16, fontWeight: 900, pointerEvents: 'none' }}>
        {stats.distance}m &nbsp;•&nbsp; <span style={{ color: '#facc15' }}>🪙 {stats.coins ?? 0}</span>
      </div>

      <PhotoModeHUD />

      {/* Single Top-Right Settings Button */}
      <button onClick={() => setMenuOpen((v) => !v)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', color: '#fff', padding: 12, borderRadius: 99, border: '1px solid rgba(255,255,255,0.2)', display: 'flex', zIndex: 30 }}>
        <Settings size={20} />
      </button>

      {stats.trickText && (
        <div style={{ position: 'absolute', top: '22%', left: '50%', transform: 'translateX(-50%)', fontSize: 30, fontWeight: 900, color: '#facc15', textShadow: '0 4px 16px rgba(0,0,0,0.6)', pointerEvents: 'none' }}>
          {stats.trickText}
        </div>
      )}

      <TouchControlsHUD onInput={(p) => engineRef.current?.setTouchInput(p)} />
      <EmoteWheelHUD />
      <VibePresetBar />
      <RunwaySpotlightHUD />
      <MiniMapHUD />
      <button onClick={() => setClosetOpen((v) => !v)} style={{ position: 'absolute', top: 16, left: 170, zIndex: 25, background: 'rgba(15, 23, 42, 0.78)', color: '#f472b6', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 999, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>
        <Shirt size={14} /> Closet
      </button>
      <ClosetModal open={closetOpen} onClose={() => setClosetOpen(false)} />
      {!started && <StartMenuOverlay onPlay={() => setStarted(true)} onOpenMenu={() => setMenuOpen(true)} />}
      <OnboardingPill />
      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onRandomize={() => applySelection(getRandomBiome(), getRandomCharacter(), getRandomSled())}
        onReset={() => engineRef.current?.resetRun(biome, character.id, sled)}
      />

      {menuOpen && (
        <div style={{ position: 'absolute', top: 68, right: 16, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 25, alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => applySelection(getRandomBiome(), getRandomCharacter(), getRandomSled())} style={{ background: '#8b5cf6', color: '#fff', padding: '8px 14px', borderRadius: 10, fontWeight: 800, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Shuffle size={14} /> Randomize
            </button>
            <button onClick={() => engineRef.current?.resetRun(biome, character.id, sled)} style={{ background: '#0f172a', color: '#fff', padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)' }}>
              <RotateCcw size={14} />
            </button>
            <button onClick={() => setTab(tab === 'garage' ? 'shop' : 'garage')} style={{ background: '#eab308', color: '#0f172a', padding: '8px 14px', borderRadius: 10, fontWeight: 800, fontSize: 12 }}>
              {tab === 'garage' ? '🪙 Shop' : '🛷 Garage'}
            </button>
          </div>
          {tab === 'garage' ? (
            <GarageModal biome={biome} character={character} sled={sled} onSelect={applySelection} />
          ) : (
            <ShopModal coins={stats.coins ?? 0} onBuy={(cost) => {
              const cur = parseInt(localStorage.getItem('wsh_gold_coins') || '0', 10) || 0;
              localStorage.setItem('wsh_gold_coins', String(Math.max(0, cur - cost)));
            }} />
          )}
        </div>
      )}
    </div>
  );
}
