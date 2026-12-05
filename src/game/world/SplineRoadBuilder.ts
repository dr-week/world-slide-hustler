import * as THREE from 'three';
import { getRoadDetailTexture } from './TextureFactory';

export function buildSplineRoad(
  points: [number, number][],
  width: number,
  getHeight: (x: number, z: number) => number,
  segments = 48
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, z]) => new THREE.Vector3(x, getHeight(x, z) + 0.08, z))
  );

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const half = width * 0.5;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = -tan.z;
    const nz = tan.x;
    const len = Math.hypot(nx, nz) || 1;
    const rx = (nx / len) * half;
    const rz = (nz / len) * half;

    const yl = getHeight(p.x - rx, p.z - rz) + 0.09;
    const yr = getHeight(p.x + rx, p.z + rz) + 0.09;
    positions.push(p.x - rx, yl, p.z - rz, p.x + rx, yr, p.z + rz);
    uvs.push(0, t, 1, t);

    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    map: getRoadDetailTexture(),
    roughness: 0.9,
    metalness: 0.05,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}
