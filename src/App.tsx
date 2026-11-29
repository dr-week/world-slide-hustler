import { useEffect, useRef, useState } from 'react';
import { Shuffle, RotateCcw, Zap, Compass, Trophy, Gauge } from 'lucide-react';
import { GameEngine, GameStats } from './game/GameEngine';
import { BIOME_LIST, BiomeConfig, getRandomBiome } from './game/world/Biomes';
import { CHARACTER_LIST, CharacterConfig, getRandomCharacter } from './game/models/CharacterFactory';
import { SLED_LIST, SledConfig, getRandomSled } from './game/models/SledFactory';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  const [biome, setBiome] = useState<BiomeConfig>(() => getRandomBiome());
  const [character, setCharacter] = useState<CharacterConfig>(() => getRandomCharacter());
  const [sled, setSled] = useState<SledConfig>(() => getRandomSled());
  const [showGarage, setShowGarage] = useState(false);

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
    const engine = new GameEngine(
      containerRef.current,
      biome,
      character.id,
      sled,
      (newStats) => setStats(newStats)
    );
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

  const handleRandomizeAll = () => {
    const b = getRandomBiome();
    const c = getRandomCharacter();
    const s = getRandomSled();
    applySelection(b, c, s);
  };

  const handleRestart = () => {
    engineRef.current?.resetRun(biome, character.id, sled);
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* 3D Canvas Container */}
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          right: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          pointerEvents: 'none',
        }}
      >
        {/* Left: Biome & Score */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(8px)',
              padding: '10px 16px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Compass size={20} color="#38bdf8" />
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7, letterSpacing: 1 }}>
                Location
              </div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>
                {stats.biomeEmoji} {stats.biomeName}
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(8px)',
              padding: '10px 16px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7 }}>Distance</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#38bdf8' }}>{stats.distance}m</div>
            </div>
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.7 }}>Score</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#facc15', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Trophy size={16} /> {stats.score}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
          <button
            onClick={handleRandomizeAll}
            style={{
              background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
              color: '#fff',
              padding: '10px 16px',
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 14px rgba(236, 72, 153, 0.4)',
            }}
          >
            <Shuffle size={16} /> Randomize World
          </button>

          <button
            onClick={() => setShowGarage((v) => !v)}
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              color: '#fff',
              padding: '10px 16px',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {character.emoji} {character.name} • {sled.emoji}
          </button>

          <button
            onClick={handleRestart}
            title="Restart Run"
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              color: '#fff',
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Trick / Coin Popup */}
      {stats.trickText && (
        <div
          style={{
            position: 'absolute',
            top: '24%',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 32,
            fontWeight: 900,
            color: '#facc15',
            textShadow: '0 4px 16px rgba(0,0,0,0.6)',
            pointerEvents: 'none',
          }}
        >
          {stats.trickText}
        </div>
      )}

      {/* Bottom HUD: Speedometer & Boost */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            padding: '10px 16px',
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.12)',
            fontSize: 13,
            opacity: 0.9,
          }}
        >
          <b>A / D</b> or <b>◀ / ▶</b> Steer &nbsp;•&nbsp; <b>SPACE</b> Jump &nbsp;•&nbsp; <b>SHIFT</b> Nitro Boost
        </div>

        <div
          style={{
            background: 'rgba(15, 23, 42, 0.78)',
            backdropFilter: 'blur(8px)',
            padding: '12px 18px',
            borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.15)',
            minWidth: 210,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700 }}>
              <Gauge size={16} color="#38bdf8" /> SPEED
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: '#fff' }}>
              {stats.speedKmh} <span style={{ fontSize: 12, opacity: 0.7 }}>km/h</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Zap size={14} color="#facc15" />
            <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 99, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${stats.boostEnergy}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #facc15, #f97316)',
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Garage / Selector Modal */}
      {showGarage && (
        <div
          style={{
            position: 'absolute',
            top: 76,
            right: 16,
            width: 340,
            maxHeight: '78vh',
            overflowY: 'auto',
            background: 'rgba(15, 23, 42, 0.94)',
            backdropFilter: 'blur(12px)',
            borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.2)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            zIndex: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>EARTH BIOME</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {BIOME_LIST.map((b) => (
                <button
                  key={b.id}
                  onClick={() => applySelection(b, character, sled)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: biome.id === b.id ? '#0284c7' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    textAlign: 'left',
                  }}
                >
                  {b.emoji} {b.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>FAMOUS CHARACTER</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {CHARACTER_LIST.map((c) => (
                <button
                  key={c.id}
                  onClick={() => applySelection(biome, c, sled)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: character.id === c.id ? '#7c3aed' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    textAlign: 'left',
                  }}
                >
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>SLED</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {SLED_LIST.map((s) => (
                <button
                  key={s.id}
                  onClick={() => applySelection(biome, character, s)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: sled.id === s.id ? '#ea580c' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    textAlign: 'left',
                  }}
                >
                  {s.emoji} {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
