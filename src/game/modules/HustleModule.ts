import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { addClubRep, ClubId } from '../rules/MetaReputationStore';

interface Spot { label: string; x: number; z: number; club: ClubId; reward: number; }

const PICKUP = { x: 6, z: -12 };
const DESTINATIONS: Spot[] = [
  { label: 'Sakura Cafe', x: -16, z: -21, club: 'cafe', reward: 80 },
  { label: 'Velvet Boutique', x: 16, z: -21, club: 'runway', reward: 90 },
  { label: 'Pier Overlook', x: -42, z: -96, club: 'drift', reward: 150 },
  { label: 'Town Hall Steps', x: 0, z: -36, club: 'cafe', reward: 75 },
];

export class HustleModule implements GameModule {
  public name = 'Hustles';
  private ring!: THREE.Mesh;
  private beacon!: THREE.Mesh;
  private activeSpot: Spot | null = null;
  private timeLeft = 0;

  public init(ctx: ModuleContext) {
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.5, 20),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide })
    );
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.set(PICKUP.x, 0.16, PICKUP.z);

    this.beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 16, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    this.beacon.visible = false;
    ctx.scene.add(this.ring, this.beacon);
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.ring.rotation.z += dt * 1.4;

    if (!this.activeSpot) {
      if (Math.hypot(p.x - PICKUP.x, p.z - PICKUP.z) < 2.4) {
        const s = DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)];
        this.activeSpot = s;
        this.timeLeft = s.club === 'drift' ? 35 : 22;
        const gy = ctx.getGroundHeight ? ctx.getGroundHeight(s.x, s.z) : 0;
        this.beacon.position.set(s.x, gy + 8, s.z);
        this.beacon.visible = true;
        this.emitState(p);
      }
      return;
    }

    this.timeLeft -= dt;
    const dist = Math.hypot(p.x - this.activeSpot.x, p.z - this.activeSpot.z);
    if (dist < 3.2) {
      addClubRep(this.activeSpot.club, 25);
      window.dispatchEvent(new CustomEvent('hustle-reward', { detail: this.activeSpot.reward }));
      ctx.sled.lastTrickText = `DELIVERED! +${this.activeSpot.reward} COINS`;
      ctx.sled.trickTimer = 2.0;
      this.clearRun();
    } else if (this.timeLeft <= 0) {
      this.clearRun();
    } else {
      this.emitState(p);
    }
  }

  private clearRun() {
    this.activeSpot = null;
    this.beacon.visible = false;
    window.dispatchEvent(new CustomEvent('hustle-state', { detail: null }));
  }

  private emitState(p: THREE.Vector3) {
    if (!this.activeSpot) return;
    const dist = Math.round(Math.hypot(p.x - this.activeSpot.x, p.z - this.activeSpot.z));
    window.dispatchEvent(new CustomEvent('hustle-state', { detail: { label: this.activeSpot.label, timeLeft: Math.ceil(this.timeLeft), dist } }));
  }

  public dispose() {
    this.ring?.geometry.dispose();
    this.beacon?.geometry.dispose();
  }
}
