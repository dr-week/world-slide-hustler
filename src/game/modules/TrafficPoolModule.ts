import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { makeCuteMatCapMaterial, makeToonMaterial } from '../world/ToonMaterials';

interface Agent { group: THREE.Group; cx: number; cz: number; rx: number; rz: number; phase: number; speed: number; isCar: boolean; }

const CAR_COLORS = [0xf472b6, 0x38bdf8, 0xfacc15, 0xa78bfa, 0x34d399, 0xfb923c];

export class TrafficPoolModule implements GameModule {
  public name = 'TrafficPool';
  private root = new THREE.Group();
  private agents: Agent[] = [];
  private bumpCooldown = 3.0;

  public init(ctx: ModuleContext) {
    const carGeo = new THREE.BoxGeometry(1.4, 0.55, 2.5);
    const cabGeo = new THREE.BoxGeometry(1.1, 0.42, 1.1);
    const pedGeo = new THREE.CapsuleGeometry(0.24, 0.45, 4, 6);

    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(carGeo, makeCuteMatCapMaterial(CAR_COLORS[i]));
      body.position.y = 0.35;
      const cab = new THREE.Mesh(cabGeo, makeToonMaterial(0xffffff));
      cab.position.set(0, 0.78, 0.1);
      g.add(body, cab);
      this.root.add(g);
      this.agents.push({ group: g, cx: 0, cz: -18, rx: i % 2 === 0 ? 18 : 26, rz: i % 2 === 0 ? 22 : 14, phase: i * 1.05, speed: 0.32, isCar: true });
    }

    for (let i = 0; i < 10; i++) {
      const g = new THREE.Group();
      const ped = new THREE.Mesh(pedGeo, makeToonMaterial(CAR_COLORS[i % CAR_COLORS.length]));
      ped.position.y = 0.55;
      g.add(ped);
      this.root.add(g);
      this.agents.push({ group: g, cx: (i % 2 === 0 ? -12 : 12), cz: -18, rx: 6, rz: 16, phase: i * 0.62, speed: 0.22, isCar: false });
    }
    ctx.scene.add(this.root);
  }

  public update(dt: number, ctx: ModuleContext) {
    this.bumpCooldown = Math.max(0, this.bumpCooldown - dt);
    const p = ctx.sled.group.position;
    for (const a of this.agents) {
      const distPlayer = Math.hypot(p.x - a.group.position.x, p.z - a.group.position.z);
      if (a.isCar && distPlayer < 4.2 && this.bumpCooldown <= 0) {
        this.bumpCooldown = 1.2;
        const dx = p.x - a.group.position.x;
        const dz = p.z - a.group.position.z;
        const n = Math.hypot(dx, dz) || 1;
        ctx.sled.body.applyImpulse({ x: (dx / n) * 14, y: 8, z: (dz / n) * 14 }, true);
        window.dispatchEvent(new CustomEvent('traffic-bump'));
      }
      if (!a.isCar || distPlayer > 5.0) a.phase += a.speed * dt;
      const nx = a.cx + Math.cos(a.phase) * a.rx;
      const nz = a.cz + Math.sin(a.phase) * a.rz;
      const gy = ctx.getGroundHeight ? ctx.getGroundHeight(nx, nz) : 0;
      a.group.rotation.y = Math.atan2(nx - a.group.position.x, nz - a.group.position.z);
      a.group.position.set(nx, gy + (a.isCar ? 0.08 : 0.05), nz);
    }
  }

  public dispose() {
    this.root.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  }
}
