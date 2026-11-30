import { useEffect, useRef, useState } from 'react';
import { GameEngine, GameStats } from './game/GameEngine';
import { BiomeConfig, getRandomBiome } from './game/world/Biomes';
import { CharacterConfig, getRandomCharacter } from './game/models/CharacterFactory';
import { SledConfig, getRandomSled } from './game/models/SledFactory';
import { TopHUD } from './components/hud/TopHUD';
import { SpeedometerHUD } from './components/hud/SpeedometerHUD';
import { SpeedLinesHUD } from './components/hud/SpeedLinesHUD';
import { ColorGradeHUD } from './components/hud/ColorGradeHUD';
import { SmartHintHUD } from './components/hud/SmartHintHUD';
import { WorldMapHUD } from './components/hud/WorldMapHUD';
import { MissionHUD } from './components/hud/MissionHUD';
import { CockpitHUD } from './components/hud/CockpitHUD';
import { CinematicHUD } from './components/hud/CinematicHUD';
import { TouchControlsHUD } from './components/hud/TouchControlsHUD';
import { GarageModal } from './components/garage/GarageModal';
import { ShopModal } from './components/garage/ShopModal';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  const [biome, setBiome] = useState<BiomeConfig>(() => getRandomBiome());
  const [character, setCharacter] = useState<CharacterConfig>(() => getRandomCharacter());
  const [sled, setSled] = useState<SledConfig>(() => getRandomSled());
  const [showGarage, setShowGarage] = useState(false);
  const [showShop, setShowShop] = useState(false);

  const [stats, setStats] = useState<GameStats>({
    speedKmh: 0,
    distance: 0,
    score: 0,
    boostEnergy: 100,
    trickText: '',
    biomeName: biome.name,
    biomeEmoji: biome.emoji,
    topSpeed: 0,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const engine = new GameEngine(containerRef.current, biome, character.id, sled, setStats);
    engineRef.current = engine;
    engine.init();
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      <CinematicHUD speedKmh={stats.speedKmh} />
      <CockpitHUD active={!!stats.firstPerson} speedKmh={stats.speedKmh} />
      <SpeedLinesHUD speedKmh={stats.speedKmh} />
      <WorldMapHUD biomeName={stats.biomeName} biomeEmoji={stats.biomeEmoji} distance={stats.distance} />
      <MissionHUD coins={stats.coins ?? 0} missionText={stats.missionText ?? ''} />
      <SmartHintHUD trickText={stats.trickText} />

      <TopHUD
        stats={stats}
        character={character}
        sled={sled}
        onRandomize={() => applySelection(getRandomBiome(), getRandomCharacter(), getRandomSled())}
        onToggleGarage={() => setShowGarage((v) => !v)}
        onToggleShop={() => setShowShop((v) => !v)}
        onRestart={() => engineRef.current?.resetRun(biome, character.id, sled)}
      />

      {stats.trickText && (
        <div style={{ position: 'absolute', top: '24%', left: '50%', transform: 'translateX(-50%)', fontSize: 32, fontWeight: 900, color: '#facc15', textShadow: '0 4px 16px rgba(0,0,0,0.6)', pointerEvents: 'none' }}>
          {stats.trickText}
        </div>
      )}

      <SpeedometerHUD speedKmh={stats.speedKmh} boostEnergy={stats.boostEnergy} />
      <TouchControlsHUD onInput={(p) => engineRef.current?.setTouchInput(p)} />

      {showGarage && (
        <GarageModal biome={biome} character={character} sled={sled} onSelect={applySelection} />
      )}
      {showShop && (
        <ShopModal
          coins={stats.coins ?? 0}
          onBuy={(cost) => {
            const cur = parseInt(localStorage.getItem('wsh_gold_coins') || '0', 10) || 0;
            localStorage.setItem('wsh_gold_coins', String(Math.max(0, cur - cost)));
          }}
        />
      )}
    </div>
  );
}
