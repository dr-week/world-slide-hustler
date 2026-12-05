import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class TownModule implements GameModule {
  public name = 'Town';
  private group = new THREE.Group();

  public init(ctx: ModuleContext) {
    const flat = (color: number, emissive = 0) =>
      new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: emissive ? 0.6 : 0, flatShading: true });

    // Central Pastel Fountain Plaza
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.3, 12), flat(0xfde68a));
    plaza.position.set(0, -0.1, -18);
    this.group.add(plaza);

    const fountain = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 1.2, 8), flat(0xfbcfe8));
    fountain.position.set(0, 0.6, -18);
    this.group.add(fountain);

    // Cozy Sunset Cafe
    const cafe = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 6), flat(0xfff1f2));
    cafe.position.set(-16, 2.5, -22);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.4, 2.5), flat(0xf472b6));
    awning.position.set(-16, 3.4, -18.2);
    this.group.add(cafe, awning);

    // Cherry Blossom Trees & Glowing Streetlamps
    const spots = [[-10, -10], [10, -10], [-14, -30], [14, -28], [8, -20]];
    for (const [x, z] of spots) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 2.6, 6), flat(0x92400e));
      trunk.position.set(x, 1.3, z);
      const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1), flat(0xf9a8d4));
      leaves.position.set(x, 3.5, z);
      this.group.add(trunk, leaves);
    }

    ctx.scene.add(this.group);
  }

  public update(_dt: number, _ctx: ModuleContext) {}

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
  }
}
