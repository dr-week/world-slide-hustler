import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { makeToonMaterial } from '../world/ToonMaterials';

interface Portal {
  x: number; z: number; tx: number; tz: number; color: number; label: string;
}

const PORTALS: Portal[] = [
  { x: -16, z: -20.5, tx: -16, tz: -68, color: 0xf472b6, label: 'Sakura Cafe' },
  { x: -16, z: -63.5, tx: -16, tz: -17, color: 0x38bdf8, label: 'Sunset Plaza' },
  { x: 16, z: -20.5, tx: 16, tz: -68, color: 0xa855f7, label: 'Velvet Boutique' },
  { x: 16, z: -63.5, tx: 16, tz: -17, color: 0x38bdf8, label: 'Sunset Plaza' },
];

export class TownInteriorModule implements GameModule {
  public name = 'TownInteriors';
  private group = new THREE.Group();
  private pads: THREE.Mesh[] = [];
  private cooldownUntil = 0;

  public init(ctx: ModuleContext) {
    const box = (w: number, h: number, d: number, c: number, x: number, y: number, z: number, em = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), makeToonMaterial(c, em));
      m.position.set(x, y, z);
      this.group.add(m);
    };
    // Open-air Sakura Cafe Vignette (x: -16, z: -70) & Velvet Boutique Stage (x: 16, z: -70)
    box(14, 0.2, 14, 0xfff1f2, -16, 0.1, -70);
    box(14, 4.5, 0.5, 0xfbcfe8, -16, 2.25, -77);
    box(5, 1.1, 1.4, 0x92400e, -16, 0.65, -74); // Espresso counter
    box(1.4, 0.8, 1.4, 0xf472b6, -20, 0.4, -71);
    box(1.4, 0.8, 1.4, 0xf472b6, -12, 0.4, -71);

    box(14, 0.2, 14, 0xf3e8ff, 16, 0.1, -70);
    box(14, 4.5, 0.5, 0xd8b4fe, 16, 2.25, -77);
    box(4, 0.4, 6, 0xa855f7, 16, 0.25, -72, 0x7e22ce); // Neon runway podium
    box(3, 3.2, 0.2, 0xbae6fd, 16, 1.9, -76.5, 0x38bdf8); // Fitting mirror

    for (const p of PORTALS) {
      const y = ctx.getGroundHeight ? ctx.getGroundHeight(p.x, p.z) : 0;
      const pad = new THREE.Mesh(
        new THREE.RingGeometry(1.1, 1.55, 20),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(p.x, y + 0.16, p.z);
      this.pads.push(pad);
      this.group.add(pad);
    }
    ctx.scene.add(this.group);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const now = performance.now();
    const s = 1 + Math.sin(now * 0.005) * 0.1;
    for (const pad of this.pads) pad.scale.set(s, s, 1);
    if (now < this.cooldownUntil) return;
    const pos = ctx.sled.group.position;
    for (const p of PORTALS) {
      if (Math.hypot(pos.x - p.x, pos.z - p.z) < 1.9) {
        const ty = ctx.getGroundHeight ? ctx.getGroundHeight(p.tx, p.tz) : 0;
        ctx.sled.body.setTranslation({ x: p.tx, y: ty + 1.2, z: p.tz }, true);
        ctx.sled.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        this.cooldownUntil = now + 1800;
        window.dispatchEvent(new CustomEvent('zone-change', { detail: p.label }));
        break;
      }
    }
  }

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); }
    });
  }
}
