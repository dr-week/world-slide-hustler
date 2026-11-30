import * as THREE from 'three';

export type SledId = 'wooden' | 'rocket' | 'cyber' | 'dune' | 'viking' | 'cloud' | 'ufo';

export interface SledConfig {
  id: SledId;
  name: string;
  emoji: string;
  speedMultiplier: number;
  turnSpeed: number;
  jumpForce: number;
  boostPower: number;
  accentColor: string;
}

export const SLEDS: Record<SledId, SledConfig> = {
  wooden: {
    id: 'wooden',
    name: 'Classic Wooden Sled',
    emoji: '🛷',
    speedMultiplier: 1.0,
    turnSpeed: 1.05,
    jumpForce: 1.0,
    boostPower: 1.0,
    accentColor: '#b45309',
  },
  rocket: {
    id: 'rocket',
    name: 'Rocket Toboggan',
    emoji: '🚀',
    speedMultiplier: 1.15,
    turnSpeed: 0.9,
    jumpForce: 1.05,
    boostPower: 1.35,
    accentColor: '#ef4444',
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Hover-Board',
    emoji: '⚡',
    speedMultiplier: 1.1,
    turnSpeed: 1.25,
    jumpForce: 1.2,
    boostPower: 1.15,
    accentColor: '#06b6d4',
  },
  dune: {
    id: 'dune',
    name: 'Golden Dune Board',
    emoji: '🏄',
    speedMultiplier: 1.08,
    turnSpeed: 1.18,
    jumpForce: 1.12,
    boostPower: 1.1,
    accentColor: '#eab308',
  },
  viking: {
    id: 'viking',
    name: 'Viking Long-Sled',
    emoji: '⛵',
    speedMultiplier: 1.12,
    turnSpeed: 0.95,
    jumpForce: 1.0,
    boostPower: 1.2,
    accentColor: '#78350f',
  },
  cloud: {
    id: 'cloud',
    name: 'Flying Nimbus',
    emoji: '☁️',
    speedMultiplier: 1.14,
    turnSpeed: 1.22,
    jumpForce: 1.35,
    boostPower: 1.25,
    accentColor: '#facc15',
  },
  ufo: {
    id: 'ufo',
    name: 'UFO Saucer',
    emoji: '🛸',
    speedMultiplier: 1.18,
    turnSpeed: 1.3,
    jumpForce: 1.25,
    boostPower: 1.3,
    accentColor: '#22d3ee',
  },
};

export const SLED_LIST = Object.values(SLEDS);

export function getRandomSled(): SledConfig {
  return SLED_LIST[Math.floor(Math.random() * SLED_LIST.length)];
}

function flatMat(color: number, emissive = 0x000000): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive,
    flatShading: true,
    roughness: 0.5,
    metalness: 0.2,
  });
}

export function createSledMesh(id: SledId): THREE.Group {
  const group = new THREE.Group();

  if (id === 'wooden') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 2.2), flatMat(0x92400e));
    deck.position.y = 0.14;
    deck.castShadow = true;
    group.add(deck);

    const runnerL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 2.4), flatMat(0x94a3b8));
    runnerL.position.set(-0.45, 0.05, 0);
    group.add(runnerL);
    const runnerR = runnerL.clone();
    runnerR.position.x = 0.45;
    group.add(runnerR);
  } else if (id === 'rocket') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.28, 2.2), flatMat(0xdc2626));
    body.position.y = 0.2;
    body.castShadow = true;
    group.add(body);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 6), flatMat(0xf97316));
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, 0.24, -1.45);
    nose.castShadow = true;
    group.add(nose);

    const finL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.7), flatMat(0xdc2626));
    finL.position.set(-0.62, 0.3, 0.8);
    finL.rotation.z = 0.45;
    group.add(finL);
    const finR = finL.clone();
    finR.position.x = 0.62;
    finR.rotation.z = -0.45;
    group.add(finR);

    const thrusterL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.7, 6), flatMat(0x475569));
    thrusterL.rotation.x = Math.PI / 2;
    thrusterL.position.set(-0.35, 0.25, 1.15);
    group.add(thrusterL);

    const thrusterR = thrusterL.clone();
    thrusterR.position.x = 0.35;
    group.add(thrusterR);
  } else if (id === 'cyber') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 2.3), flatMat(0x0f172a));
    board.position.y = 0.16;
    board.castShadow = true;
    group.add(board);

    const glow = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.05, 2.35), flatMat(0x06b6d4, 0x0891b2));
    glow.position.y = 0.12;
    group.add(glow);
  } else if (id === 'dune') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.1, 2.35), flatMat(0xfacc15));
    board.position.y = 0.12;
    board.castShadow = true;
    group.add(board);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 2.36), flatMat(0x9a3412));
    stripe.position.y = 0.13;
    group.add(stripe);
  } else if (id === 'viking') {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 2.5), flatMat(0x78350f));
    hull.position.y = 0.14;
    hull.castShadow = true;
    group.add(hull);

    const prow = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.7, 5), flatMat(0x92400e));
    prow.position.set(0, 0.45, -1.25);
    prow.rotation.x = -0.35;
    group.add(prow);
  } else if (id === 'cloud') {
    const cloudMat = flatMat(0xfef08a, 0xca8a04);
    for (let i = -1; i <= 1; i++) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 - Math.abs(i) * 0.1, 0), cloudMat);
      puff.position.set(i * 0.35, 0.18, i * 0.25);
      puff.castShadow = true;
      group.add(puff);
    }
  } else if (id === 'ufo') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.22, 10), flatMat(0x475569));
    disc.position.y = 0.16;
    disc.castShadow = true;
    group.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.08, 6, 12), flatMat(0x22d3ee, 0x06b6d4));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.16;
    group.add(ring);
  }

  // Attach glowing rocket flame exhaust cones to all sleds for Nitro Boost
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 1.5,
    flatShading: true,
    transparent: true,
    opacity: 0.9,
  });
  const flameL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.85, 6), flameMat);
  flameL.rotation.x = Math.PI / 2;
  flameL.position.set(-0.35, 0.24, 1.55);
  flameL.visible = false;
  group.add(flameL);

  const flameR = flameL.clone();
  flameR.position.x = 0.35;
  group.add(flameR);

  group.userData.flames = [flameL, flameR];

  return group;
}
