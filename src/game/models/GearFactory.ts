import * as THREE from 'three';

export type GearType = 'none' | 'sword' | 'blaster';

export interface AvatarDNA {
  skin: number;
  hairColor: number;
  outfitColor: number;
  gear: GearType;
}

export function createGearMesh(gear: GearType): THREE.Group | null {
  if (gear === 'none') return null;
  const g = new THREE.Group();
  const mat = (c: number, em = 0) =>
    new THREE.MeshStandardMaterial({ color: c, emissive: em, emissiveIntensity: em ? 0.6 : 0, flatShading: true });

  if (gear === 'sword') {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.05, 0.04), mat(0xf472b6, 0xf472b6));
    blade.position.y = 0.55;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.1), mat(0xfacc15));
    guard.position.y = 0.05;
    g.add(blade, guard);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.45), mat(0xf472b6));
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), mat(0x22d3ee, 0x22d3ee));
    tip.position.z = -0.25;
    g.add(body, tip);
  }
  return g;
}
