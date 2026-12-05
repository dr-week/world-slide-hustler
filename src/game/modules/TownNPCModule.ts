import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { createCharacterMesh, CharacterId } from '../models/CharacterFactory';

interface NPCSchedule {
  id: string;
  charId: CharacterId;
  route: [number, number][];
}

const SCHEDULES: NPCSchedule[] = [
  { id: 'sora', charId: 'astronaut', route: [[-12, -17], [-13, -24], [-6, -15]] },
  { id: 'aria', charId: 'ninja', route: [[12, -17], [13, -24], [6, -15]] },
  { id: 'kael', charId: 'cyber', route: [[0, -32], [-8, -28], [8, -28]] },
];

export class TownNPCModule implements GameModule {
  public name = 'TownNPCs';
  private group = new THREE.Group();
  private npcs: { id: string; mesh: THREE.Object3D; ring: THREE.Mesh; route: [number, number][]; wp: number }[] = [];
  private lastNearby: string | null = null;

  public init(ctx: ModuleContext) {
    for (const s of SCHEDULES) {
      const [sx, sz] = s.route[0];
      const mesh = createCharacterMesh(s.charId);
      const y = ctx.getGroundHeight ? ctx.getGroundHeight(sx, sz) : 0;
      mesh.position.set(sx, y, sz);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.15, 16),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(sx, y + 0.15, sz);
      this.npcs.push({ id: s.id, mesh, ring, route: s.route, wp: 1 });
      this.group.add(mesh, ring);
    }
    ctx.scene.add(this.group);
  }

  public update(dt: number, ctx: ModuleContext) {
    const pulse = 1 + Math.sin(performance.now() * 0.005) * 0.12;
    const p = ctx.sled.group.position;
    let found: string | null = null;

    for (const n of this.npcs) {
      const [tx, tz] = n.route[n.wp];
      const dx = tx - n.mesh.position.x;
      const dz = tz - n.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.4) {
        n.wp = (n.wp + 1) % n.route.length;
      } else {
        const step = Math.min(dist, 1.8 * dt);
        n.mesh.position.x += (dx / dist) * step;
        n.mesh.position.z += (dz / dist) * step;
        n.mesh.rotation.y = Math.atan2(dx, dz);
      }
      const gy = ctx.getGroundHeight ? ctx.getGroundHeight(n.mesh.position.x, n.mesh.position.z) : 0;
      n.mesh.position.y = gy;
      n.ring.position.set(n.mesh.position.x, gy + 0.15, n.mesh.position.z);
      n.ring.scale.set(pulse, pulse, 1);
      if (!found && Math.hypot(p.x - n.mesh.position.x, p.z - n.mesh.position.z) < 4.5) found = n.id;
    }

    if (found !== this.lastNearby) {
      this.lastNearby = found;
      window.dispatchEvent(new CustomEvent('npc-nearby', { detail: found }));
    }
  }

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); }
    });
  }
}
