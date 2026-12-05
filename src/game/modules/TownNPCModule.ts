import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { createCharacterMesh } from '../models/CharacterFactory';

const SPOTS = [
  { id: 'sora', charId: 'astronaut', x: -12, z: -17 },
  { id: 'aria', charId: 'ninja', x: 12, z: -17 },
  { id: 'kael', charId: 'cyber', x: 0, z: -32 },
] as const;

export class TownNPCModule implements GameModule {
  public name = 'TownNPCs';
  private group = new THREE.Group();
  private rings: THREE.Mesh[] = [];

  public init(ctx: ModuleContext) {
    for (const s of SPOTS) {
      const npc = createCharacterMesh(s.charId);
      const y = ctx.getGroundHeight ? ctx.getGroundHeight(s.x, s.z) : 0;
      npc.position.set(s.x, y, s.z);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.15, 16),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(s.x, y + 0.15, s.z);
      this.rings.push(ring);
      this.group.add(npc, ring);
    }
    ctx.scene.add(this.group);
  }

  public update(_dt: number, _ctx: ModuleContext) {
    const pulse = 1 + Math.sin(performance.now() * 0.005) * 0.12;
    for (const r of this.rings) r.scale.set(pulse, pulse, 1);
  }

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
  }
}
