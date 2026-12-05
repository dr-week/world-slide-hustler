export function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getWorldSeed(): number {
  if (typeof window === 'undefined') return hashSeed('sunset-plaza');
  const param = new URLSearchParams(window.location.search).get('seed');
  const raw = param || localStorage.getItem('world_seed') || 'sunset-plaza';
  if (param) localStorage.setItem('world_seed', param);
  return hashSeed(raw);
}

export function deriveSubSeed(base: number, ns: string, x = 0, y = 0): number {
  return hashSeed(`${base}:${ns}:${x}:${y}`);
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickSeeded<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length) % items.length];
}
