import * as THREE from 'three';
import { getAnimeFaceTexture } from './AnimeFaceTexture';

export type CharacterId = 'santa' | 'einstein' | 'ninja' | 'astronaut' | 'viking' | 'cyber';

export interface CharacterConfig {
  id: CharacterId;
  name: string;
  title: string;
  emoji: string;
  accentColor: string;
}

export const CHARACTERS: Record<CharacterId, CharacterConfig> = {
  santa: { id: 'santa', name: 'Santa', title: 'North Pole Legend', emoji: '🎅', accentColor: '#ef4444' },
  einstein: { id: 'einstein', name: 'Einstein', title: 'Relativity Rider', emoji: '🧠', accentColor: '#e2e8f0' },
  ninja: { id: 'ninja', name: 'Shadow Ninja', title: 'Silent Carver', emoji: '🥷', accentColor: '#1e293b' },
  astronaut: { id: 'astronaut', name: 'Astro', title: 'Zero-G Drifter', emoji: '👨‍🚀', accentColor: '#f59e0b' },
  viking: { id: 'viking', name: 'Ragnar', title: 'Fjord Crusher', emoji: '🛡️', accentColor: '#b45309' },
  cyber: { id: 'cyber', name: 'Cyber Kid', title: 'Neon Hustler', emoji: '🕶️', accentColor: '#06b6d4' },
};

export const CHARACTER_LIST = Object.values(CHARACTERS);

export function getRandomCharacter(): CharacterConfig {
  return CHARACTER_LIST[Math.floor(Math.random() * CHARACTER_LIST.length)];
}

function flatMat(color: number, emissive = 0x000000): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive,
    flatShading: true,
    roughness: 0.65,
    metalness: 0.1,
  });
}

export function createCharacterMesh(id: CharacterId): THREE.Group {
  const group = new THREE.Group();

  const skinColor = 0xffcc99;
  let torsoColor = 0xef4444;
  let legColor = 0x334155;

  if (id === 'einstein') {
    torsoColor = 0xf1f5f9;
    legColor = 0x475569;
  } else if (id === 'ninja') {
    torsoColor = 0x111827;
    legColor = 0x0f172a;
  } else if (id === 'astronaut') {
    torsoColor = 0xf8fafc;
    legColor = 0xe2e8f0;
  } else if (id === 'viking') {
    torsoColor = 0x78350f;
    legColor = 0x451a03;
  } else if (id === 'cyber') {
    torsoColor = 0x0f172a;
    legColor = 0x1e1b4b;
  }

  // Torso (leaning slightly forward in sledding pose)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.75, 0.45), flatMat(torsoColor));
  torso.position.set(0, 0.72, 0);
  torso.rotation.x = -0.18;
  torso.castShadow = true;
  group.add(torso);

  // Articulated Left & Right Arms
  const armL = new THREE.Group();
  armL.position.set(-0.42, 1.0, 0);
  const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 0.2), flatMat(torsoColor));
  armLMesh.position.set(0, -0.25, -0.1);
  armLMesh.rotation.x = -0.35;
  armLMesh.castShadow = true;
  armL.add(armLMesh);
  group.add(armL);

  const armR = new THREE.Group();
  armR.position.set(0.42, 1.0, 0);
  const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 0.2), flatMat(torsoColor));
  armRMesh.position.set(0, -0.25, -0.1);
  armRMesh.rotation.x = -0.35;
  armRMesh.castShadow = true;
  armR.add(armRMesh);
  group.add(armR);

  // Articulated Left & Right Legs
  const legL = new THREE.Group();
  legL.position.set(-0.18, 0.35, -0.05);
  const legLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.62), flatMat(legColor));
  legLMesh.position.set(0, -0.05, -0.25);
  legLMesh.castShadow = true;
  legL.add(legLMesh);
  group.add(legL);

  const legR = new THREE.Group();
  legR.position.set(0.18, 0.35, -0.05);
  const legRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.62), flatMat(legColor));
  legRMesh.position.set(0, -0.05, -0.25);
  legRMesh.castShadow = true;
  legR.add(legRMesh);
  group.add(legR);

  group.userData.limbs = { armL, armR, legL, legR, torso };

  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.52), flatMat(id === 'ninja' ? 0x111827 : skinColor));
  head.position.set(0, 1.38, 0.06);
  head.castShadow = true;
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.46),
    new THREE.MeshBasicMaterial({ map: getAnimeFaceTexture(), transparent: true })
  );
  face.position.set(0, 0, -0.265);
  face.rotation.y = Math.PI;
  head.add(face);
  group.add(head);

  // Character-specific accessories
  if (id === 'santa') {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 5), flatMat(0xffffff));
    beard.position.set(0, 1.15, -0.2);
    beard.rotation.x = Math.PI;
    group.add(beard);

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 6), flatMat(0xdc2626));
    hat.position.set(0, 1.85, 0.1);
    hat.rotation.x = 0.25;
    group.add(hat);

    const pom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 0), flatMat(0xffffff));
    pom.position.set(0, 2.1, 0.22);
    group.add(pom);
  } else if (id === 'einstein') {
    // Wild white hair
    const hairL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), flatMat(0xf8fafc));
    hairL.position.set(-0.28, 1.48, 0.08);
    group.add(hairL);
    const hairR = hairL.clone();
    hairR.position.x = 0.28;
    group.add(hairR);
    const hairTop = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 0), flatMat(0xf8fafc));
    hairTop.position.set(0, 1.65, 0.1);
    group.add(hairTop);
    // Mustache
    const stache = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.1), flatMat(0xffffff));
    stache.position.set(0, 1.26, -0.24);
    group.add(stache);
  } else if (id === 'ninja') {
    // Red headband
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.56), flatMat(0xdc2626));
    band.position.set(0, 1.5, 0.06);
    group.add(band);
    // Katana on back
    const katana = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.2, 0.08), flatMat(0x94a3b8));
    katana.position.set(0.15, 0.95, 0.3);
    katana.rotation.z = 0.45;
    group.add(katana);
  } else if (id === 'astronaut') {
    // Helmet & Gold Visor
    const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.64, 0.66), flatMat(0xffffff));
    helmet.position.set(0, 1.4, 0.06);
    group.add(helmet);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 0.1), flatMat(0xf59e0b, 0x78350f));
    visor.position.set(0, 1.42, -0.26);
    group.add(visor);
    // Jetpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.25), flatMat(0xcbd5e1));
    pack.position.set(0, 0.78, 0.32);
    group.add(pack);
  } else if (id === 'viking') {
    // Horned Helmet
    const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.3, 6), flatMat(0x64748b));
    helm.position.set(0, 1.65, 0.06);
    group.add(helm);
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 5), flatMat(0xfef3c7));
    hornL.position.set(-0.35, 1.75, 0.06);
    hornL.rotation.z = 0.7;
    group.add(hornL);
    const hornR = hornL.clone();
    hornR.position.x = 0.35;
    hornR.rotation.z = -0.7;
    group.add(hornR);
    // Beard
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.38, 5), flatMat(0xd97706));
    beard.position.set(0, 1.15, -0.2);
    beard.rotation.x = Math.PI;
    group.add(beard);
  } else if (id === 'cyber') {
    // Neon Visor
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.14), flatMat(0x06b6d4, 0x0891b2));
    visor.position.set(0, 1.42, -0.22);
    group.add(visor);
    // Neon Mohawk
    const mohawk = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.5), flatMat(0xec4899, 0xbe185d));
    mohawk.position.set(0, 1.75, 0.08);
    group.add(mohawk);
  } else if (id === 'saiyan') {
    // Spiky Golden Super Saiyan Hair
    const hairMat = flatMat(0xfacc15, 0xca8a04);
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 4), hairMat);
      spike.position.set(i * 0.12, 1.78 - Math.abs(i) * 0.05, 0.08);
      spike.rotation.z = -i * 0.28;
      group.add(spike);
    }
  } else if (id === 'anime_sword') {
    // Spiky dark hair + Katana on back
    const hair = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), flatMat(0x7f1d1d));
    hair.position.set(0, 1.62, 0.08);
    group.add(hair);
    const katana = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.35, 0.08), flatMat(0xe2e8f0));
    katana.position.set(-0.18, 0.95, 0.3);
    katana.rotation.z = -0.45;
    group.add(katana);
  }

  return group;
}
