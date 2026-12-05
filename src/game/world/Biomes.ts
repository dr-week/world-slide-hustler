export type BiomeId = 'sakura' | 'alps' | 'sahara' | 'tokyo' | 'amazon' | 'iceland' | 'city' | 'india' | 'moon';

export interface BiomeConfig {
  id: BiomeId;
  name: string;
  country: string;
  emoji: string;
  skyColor: number;
  fogColor: number;
  sunColor: number;
  groundColorPrimary: number;
  groundColorSecondary: number;
  groundColorAccent: number;
  friction: number;
  slopeSteepness: number;
  obstacleColorA: number;
  obstacleColorB: number;
  particleColor: number;
}

export const BIOMES: Record<BiomeId, BiomeConfig> = {
  sakura: {
    id: 'sakura',
    name: 'Sunset Plaza',
    country: 'Sakura Town',
    emoji: '🌸',
    skyColor: 0xfbcfe8,
    fogColor: 0xfce7f3,
    sunColor: 0xfff1f2,
    groundColorPrimary: 0xbbf7d0,
    groundColorSecondary: 0x86efac,
    groundColorAccent: 0xf9a8d4,
    friction: 0.04,
    slopeSteepness: 0,
    obstacleColorA: 0xf472b6,
    obstacleColorB: 0xa78bfa,
    particleColor: 0xf9a8d4,
  },
  alps: {
    id: 'alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    emoji: '🏔️',
    skyColor: 0x87ceeb,
    fogColor: 0xcce8ff,
    sunColor: 0xfff5e4,
    groundColorPrimary: 0xf4f9ff,
    groundColorSecondary: 0xdbe9f6,
    groundColorAccent: 0x8fb8de,
    friction: 0.03,
    slopeSteepness: 0.24,
    obstacleColorA: 0x1b4d3e,
    obstacleColorB: 0x5c4033,
    particleColor: 0xffffff,
  },
  sahara: {
    id: 'sahara',
    name: 'Sahara Dunes',
    country: 'Morocco / Egypt',
    emoji: '🏜️',
    skyColor: 0xffb347,
    fogColor: 0xffd194,
    sunColor: 0xffe082,
    groundColorPrimary: 0xf4a460,
    groundColorSecondary: 0xe68a3e,
    groundColorAccent: 0xd2691e,
    friction: 0.045,
    slopeSteepness: 0.22,
    obstacleColorA: 0x2e8b57,
    obstacleColorB: 0xc2b280,
    particleColor: 0xf4d03f,
  },
  tokyo: {
    id: 'tokyo',
    name: 'Mt. Fuji & Sakura',
    country: 'Japan',
    emoji: '🗻',
    skyColor: 0xffc1cc,
    fogColor: 0xffe4e8,
    sunColor: 0xfff0f5,
    groundColorPrimary: 0xfff5f7,
    groundColorSecondary: 0xffb7c5,
    groundColorAccent: 0x6b7b8c,
    friction: 0.032,
    slopeSteepness: 0.25,
    obstacleColorA: 0xff69b4,
    obstacleColorB: 0xd9381e,
    particleColor: 0xffb7c5,
  },
  amazon: {
    id: 'amazon',
    name: 'Amazon & Rio',
    country: 'Brazil',
    emoji: '🌴',
    skyColor: 0x4fc3f7,
    fogColor: 0xb2ebf2,
    sunColor: 0xfffde7,
    groundColorPrimary: 0x4caf50,
    groundColorSecondary: 0x388e3c,
    groundColorAccent: 0x8bc34a,
    friction: 0.04,
    slopeSteepness: 0.23,
    obstacleColorA: 0x1b5e20,
    obstacleColorB: 0x795548,
    particleColor: 0xaed581,
  },
  iceland: {
    id: 'iceland',
    name: 'Icelandic Glacier',
    country: 'Iceland',
    emoji: '🧊',
    skyColor: 0x0f2027,
    fogColor: 0x203a43,
    sunColor: 0x80deea,
    groundColorPrimary: 0x80deea,
    groundColorSecondary: 0x4dd0e1,
    groundColorAccent: 0x263238,
    friction: 0.018,
    slopeSteepness: 0.26,
    obstacleColorA: 0x37474f,
    obstacleColorB: 0xb2ebf2,
    particleColor: 0xe0f7fa,
  },
  city: {
    id: 'city',
    name: 'Cyber City',
    country: 'Neon Metropolis',
    emoji: '🌆',
    skyColor: 0x1e1b4b,
    fogColor: 0x312e81,
    sunColor: 0xf472b6,
    groundColorPrimary: 0x1e293b,
    groundColorSecondary: 0x0f172a,
    groundColorAccent: 0x06b6d4,
    friction: 0.02,
    slopeSteepness: 0.25,
    obstacleColorA: 0xec4899,
    obstacleColorB: 0x334155,
    particleColor: 0x22d3ee,
  },
  india: {
    id: 'india',
    name: 'Himalayas & Jaipur',
    country: 'India',
    emoji: '🇮🇳',
    skyColor: 0xffedd5,
    fogColor: 0xfed7aa,
    sunColor: 0xf97316,
    groundColorPrimary: 0xfef3c7,
    groundColorSecondary: 0xfde68a,
    groundColorAccent: 0x10b981,
    friction: 0.03,
    slopeSteepness: 0.24,
    obstacleColorA: 0x15803d,
    obstacleColorB: 0xea580c,
    particleColor: 0xfbbf24,
  },
  moon: {
    id: 'moon',
    name: 'Lunar Craters',
    country: 'The Moon',
    emoji: '🌙',
    skyColor: 0x020617,
    fogColor: 0x0f172a,
    sunColor: 0xe2e8f0,
    groundColorPrimary: 0x94a3b8,
    groundColorSecondary: 0x64748b,
    groundColorAccent: 0x38bdf8,
    friction: 0.015,
    slopeSteepness: 0.22,
    obstacleColorA: 0x475569,
    obstacleColorB: 0xcbd5e1,
    particleColor: 0xe2e8f0,
  },
};

export const BIOME_LIST: BiomeConfig[] = Object.values(BIOMES);

export function getRandomBiome(): BiomeConfig {
  return BIOME_LIST[Math.floor(Math.random() * BIOME_LIST.length)];
}
