import * as THREE from 'three';
import { makeToonMaterial } from '../world/ToonMaterials';

export type PropType = 'ring-light' | 'heart-arch' | 'bench' | 'sakura-tree';

export function createPropMesh(type: PropType): THREE.Group {
  const g = new THREE.Group();

  if (type === 'ring-light') {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.2, 6), makeToonMaterial(0x334155));
    pole.position.y = 1.1;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 20), makeToonMaterial(0xffffff, 0xfef08a));
    ring.position.y = 2.4;
    g.add(pole, ring);
  } else if (type === 'heart-arch') {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.14, 8, 24, Math.PI), makeToonMaterial(0xf472b6, 0xec4899));
    arch.position.y = 0.2;
    g.add(arch);
  } else if (type === 'bench') {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.7), makeToonMaterial(0xfbcfe8));
    seat.position.y = 0.5;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 0.14), makeToonMaterial(0xf472b6));
    back.position.set(0, 0.85, 0.28);
    g.add(seat, back);
  } else {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 2.4, 6), makeToonMaterial(0x92400e));
    trunk.position.y = 1.2;
    const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9), makeToonMaterial(0xf9a8d4));
    leaves.position.y = 3.2;
    g.add(trunk, leaves);
  }
  return g;
}
