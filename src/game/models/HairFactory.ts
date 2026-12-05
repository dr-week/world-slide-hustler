import * as THREE from 'three';
import { makeToonMaterial } from '../world/ToonMaterials';

export function createHairMesh(style: string, color = 0xf472b6): THREE.Group {
  const g = new THREE.Group();
  const mat = makeToonMaterial(color);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.2, 0.56), mat);
  cap.position.y = 0.24;
  g.add(cap);

  if (style === 'Twin Tails') {
    for (const sx of [-0.36, 0.36]) {
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 6), mat);
      tail.position.set(sx, -0.05, 0.12);
      tail.rotation.z = sx > 0 ? -0.25 : 0.25;
      g.add(tail);
    }
  } else if (style === 'Long Wave') {
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.18), mat);
    back.position.set(0, -0.15, 0.24);
    g.add(back);
  } else if (style === 'Wolf Cut') {
    for (const sx of [-0.26, 0.26]) {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 5), mat);
      tuft.position.set(sx, 0.1, 0.22);
      g.add(tuft);
    }
  } else {
    const bob = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.32, 0.22), mat);
    bob.position.set(0, 0.04, 0.2);
    g.add(bob);
  }
  return g;
}
