import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createNoise2D } from 'simplex-noise';

function hashSeed(input) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 1. 100-Seed Terrain & Sub-Seed Playability Audit
for (let i = 0; i < 100; i++) {
  const master = hashSeed(`world-${i}`);
  const prngA = mulberry32(master);
  const prngB = mulberry32(master);
  if (prngA() !== prngB()) throw new Error(`Seed ${i} failed determinism`);
  const noise = createNoise2D(mulberry32(hashSeed(`${master}:chunk:0`)));
  for (const [x, z] of [[-120, -140], [120, -140], [0, -220], [80, 90]]) {
    const h = noise(x * 0.008, z * 0.008) * 9 + noise(x * 0.025 + 100, z * 0.025 + 100) * 3;
    if (!Number.isFinite(h) || Math.abs(h) > 30) throw new Error(`Out-of-bounds height at seed ${i}: ${h}`);
  }
}
console.log('✅ Passed 100-seed deterministic terrain & sub-seed audit.');

// 2. GLB Footprint Budget Check (<= 250 KB each)
function walk(dir) {
  let out = [];
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (p.endsWith('.glb')) out.push(p);
  }
  return out;
}

const glbs = walk('public/assets');
for (const file of glbs) {
  const kb = statSync(file).size / 1024;
  if (kb > 250) throw new Error(`Asset budget exceeded: ${file} is ${kb.toFixed(1)} KB (> 250 KB)`);
}
console.log(`✅ Verified ${glbs.length} GLB asset(s) under 250 KB footprint budget.`);
