import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { makeFacadeTexture } from '../world/BuildingTextures';
import { makeToonMaterial } from '../world/ToonMaterials';

export class TownModule implements GameModule {
  public name = 'Town';
  private group = new THREE.Group();
  private lanterns: THREE.Mesh[] = [];
  private canopies: THREE.Mesh[] = [];
  private fountainRing!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    const flat = (color: number, emissive = 0, map?: THREE.Texture) => makeToonMaterial(color, emissive, map);
    const box = (w: number, h: number, d: number, c: number, x: number, y: number, z: number, em = 0, map?: THREE.Texture) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), flat(c, em, map));
      m.position.set(x, y, z);
      this.group.add(m);
    };

    // Central Pastel Fountain Plaza + Dynamic Water Ring
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.3, 12), flat(0xfde68a));
    plaza.position.set(0, -0.1, -18);
    const fountain = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 1.2, 8), flat(0xfbcfe8));
    fountain.position.set(0, 0.6, -18);
    this.fountainRing = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.1, 16), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
    this.fountainRing.rotation.x = -Math.PI / 2;
    this.fountainRing.position.set(0, 1.25, -18);
    this.group.add(plaza, fountain, this.fountainRing);

    // Cafe, Boutique, Town Hall & Flower Shop with detailed facades
    box(8, 5, 6, 0xffffff, -16, 2.5, -22, 0, makeFacadeTexture('#fff1f2', '#f472b6', '#fef08a'));
    box(8.6, 0.4, 2.5, 0xf472b6, -16, 3.4, -18.2);
    box(8, 5.5, 6, 0xffffff, 16, 2.75, -22, 0, makeFacadeTexture('#f3e8ff', '#a855f7', '#fde047'));
    box(8.6, 0.4, 2.5, 0xa855f7, 16, 3.6, -18.2);
    box(11, 7, 7, 0xffffff, 0, 3.5, -38, 0, makeFacadeTexture('#fef3c7', '#d97706', '#fef08a'));
    box(3, 2.5, 3, 0xfacc15, 0, 8.2, -38, 0xfde047);
    box(6, 4, 5, 0xffffff, 15, 2, -6, 0, makeFacadeTexture('#dcfce7', '#10b981', '#fef08a'));

    // Swaying Cherry Blossom Trees & Bobbing Festival Lanterns
    for (const [x, z] of [[-10, -10], [10, -10], [-14, -30], [14, -28], [8, -20]]) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 2.6, 6), flat(0x92400e));
      trunk.position.set(x, 1.3, z);
      const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1), flat(0xf9a8d4));
      leaves.position.set(x, 3.5, z);
      this.canopies.push(leaves);
      this.group.add(trunk, leaves);
    }
    for (const [x, z] of [[-6, -15], [6, -15], [-6, -24], [6, -24]]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), flat(0xfef08a, 0xfacc15));
      lantern.position.set(x, 6.2, z);
      this.lanterns.push(lantern);
      this.group.add(lantern);
    }
    ctx.scene.add(this.group);
  }

  public update(_dt: number, _ctx: ModuleContext) {
    const t = performance.now() * 0.002;
    this.lanterns.forEach((l, i) => { l.position.y = 6.2 + Math.sin(t + i) * 0.25; });
    this.canopies.forEach((c, i) => { c.rotation.z = Math.sin(t * 0.6 + i) * 0.05; });
    const s = 1 + Math.sin(t * 1.5) * 0.08;
    if (this.fountainRing) this.fountainRing.scale.set(s, s, 1);
  }

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); }
    });
  }
}
