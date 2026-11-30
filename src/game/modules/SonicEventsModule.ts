import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SonicEventsModule implements GameModule {
  public name = 'SonicEvents';
  private drones: THREE.Mesh[] = [];
  private eventTimer = 18;

  public init(ctx: ModuleContext) {
    const geo = new THREE.OctahedronGeometry(1.5, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.2, flatShading: true });
    for (let i = 0; i < 3; i++) {
      const d = new THREE.Mesh(geo, mat);
      d.position.set((Math.random() - 0.5) * 20, 4, -50 - i * 40);
      ctx.scene.add(d);
      this.drones.push(d);
    }
    window.addEventListener('keydown', this.onKey);
  }

  private shootRequested = false;
  private onKey = (e: KeyboardEvent) => {
    if (e.code === 'KeyF') this.shootRequested = true;
  };

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    for (const d of this.drones) {
      d.rotation.y += 3 * dt;
      if (d.position.z > p.z + 15) {
        d.position.set(p.x + (Math.random() - 0.5) * 22, p.y - 6, p.z - 120 - Math.random() * 40);
      }
      if (this.shootRequested && d.position.z < p.z && p.distanceTo(d.position) < 65) {
        ctx.sled.score += 300;
        ctx.sled.lastTrickText = 'DRONE BLAST! +300';
        ctx.sled.trickTimer = 1.4;
        d.position.set(p.x + (Math.random() - 0.5) * 22, p.y - 8, p.z - 140);
      }
    }
    this.shootRequested = false;

    this.eventTimer -= dt;
    if (this.eventTimer <= 0) {
      this.eventTimer = 20;
      const roll = Math.random();
      if (roll < 0.5) {
        ctx.world.gravity = { x: 0, y: -14, z: 0 };
        ctx.sled.lastTrickText = 'SONIC EVENT: LOW-G!';
      } else {
        ctx.world.gravity = { x: 0, y: -24, z: 0 };
        ctx.sled.boostEnergy = 100;
        ctx.sled.lastTrickText = 'SONIC EVENT: FULL NITRO!';
      }
      ctx.sled.trickTimer = 2.0;
    }
  }

  public dispose() {
    window.removeEventListener('keydown', this.onKey);
    for (const d of this.drones) d.geometry.dispose();
  }
}
