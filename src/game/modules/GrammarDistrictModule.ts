import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { buildSplineRoad } from '../world/SplineRoadBuilder';
import { makeCuteMatCapMaterial, makeToonMaterial } from '../world/ToonMaterials';
import { makeFacadeTexture } from '../world/BuildingTextures';

interface GrammarSpec { x: number; z: number; stories: number; bg: string; trim: string; accent: number; }

const COASTAL_ROUTE: [number, number][] = [
  [0, -44], [-18, -56], [-38, -74], [-42, -104], [-22, -134], [12, -158],
];

const STALL_GRAMMAR: GrammarSpec[] = [
  { x: -34, z: -60, stories: 2, bg: '#fff1f2', trim: '#f472b6', accent: 0xf472b6 },
  { x: -48, z: -84, stories: 3, bg: '#f3e8ff', trim: '#a855f7', accent: 0xa855f7 },
  { x: -32, z: -116, stories: 2, bg: '#fef3c7', trim: '#f59e0b', accent: 0xfbbf24 },
  { x: -12, z: -144, stories: 1, bg: '#dcfce7', trim: '#10b981', accent: 0x34d399 },
];

export class GrammarDistrictModule implements GameModule {
  public name = 'GrammarDistrict';
  private group = new THREE.Group();

  public init(ctx: ModuleContext) {
    const getH = ctx.getGroundHeight ?? (() => 0);
    // Procedural terrain-conforming winding road ribbon
    this.group.add(buildSplineRoad(COASTAL_ROUTE, 6.4, getH, 44));

    // Shape-grammar kiosks & pastel townhouses along coastal spline
    const roofGeo = new THREE.ConeGeometry(4.4, 2.2, 4);
    for (const s of STALL_GRAMMAR) {
      const y = getH(s.x, s.z);
      const h = s.stories * 3.2;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(6, h, 5.2),
        makeToonMaterial(0xffffff, 0, makeFacadeTexture(s.bg, s.trim, '#fef08a'))
      );
      body.position.set(s.x, y + h * 0.5, s.z);
      const roof = new THREE.Mesh(roofGeo, makeCuteMatCapMaterial(s.accent));
      roof.position.set(s.x, y + h + 1.1, s.z);
      roof.rotation.y = Math.PI / 4;
      this.group.add(body, roof);
    }

    // Wooden boardwalk overlook deck at Pier Point (-42, -96)
    const deckY = getH(-42, -96) + 0.25;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(16, 0.3, 10), makeToonMaterial(0xd97706));
    deck.position.set(-42, deckY, -96);
    this.group.add(deck);
    ctx.scene.add(this.group);
  }

  public update() {}

  public dispose() {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
  }
}
