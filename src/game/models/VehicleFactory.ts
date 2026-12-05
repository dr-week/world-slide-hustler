import * as THREE from 'three';
import { makeToonMaterial } from '../world/ToonMaterials';

export type VehicleType = 'none' | 'car' | 'hoverboard' | 'plane';

export function createVehicleMesh(type: VehicleType): THREE.Group | null {
  if (type === 'none') return null;
  const g = new THREE.Group();

  if (type === 'car') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 3.0), makeToonMaterial(0xf472b6));
    body.position.y = 0.4;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.3), makeToonMaterial(0xfbcfe8));
    cabin.position.set(0, 0.85, 0.2);
    g.add(body, cabin);
  } else if (type === 'hoverboard') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 2.2), makeToonMaterial(0x22d3ee, 0x06b6d4));
    board.position.y = 0.2;
    g.add(board);
  } else if (type === 'plane') {
    const fuse = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 2.8), makeToonMaterial(0xa78bfa));
    fuse.position.y = 0.6;
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.1, 0.9), makeToonMaterial(0xfde047));
    wing.position.y = 0.65;
    g.add(fuse, wing);
  }
  return g;
}
