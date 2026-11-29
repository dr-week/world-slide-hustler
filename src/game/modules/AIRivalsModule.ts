import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { createCharacterMesh, getRandomCharacter } from '../models/CharacterFactory';
import { createSledMesh, getRandomSled } from '../models/SledFactory';

interface Rival {
  group: THREE.Group;
  offsetX: number;
  offsetZ: number;
  phase: number;
}

export class AIRivalsModule implements GameModule {
  public name = 'AIRivals';
  private rivals: Rival[] = [];

  public init(ctx: ModuleContext) {
    for (let i = 0; i < 2; i++) {
      const g = new THREE.Group();
      const sled = createSledMesh(getRandomSled().id);
      const char = createCharacterMesh(getRandomCharacter().id);
      char.position.set(0, 0.12, 0.15);
      g.add(sled, char);
      ctx.scene.add(g);
      this.rivals.push({
        group: g,
        offsetX: i === 0 ? -7 : 7,
        offsetZ: -12 - i * 10,
        phase: i * 2.1,
      });
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    const t = performance.now() * 0.001;
    for (const r of this.rivals) {
      const weave = Math.sin(t * 1.4 + r.phase) * 4.5;
      const targetX = p.x + r.offsetX + weave;
      const targetZ = p.z + r.offsetZ;
      r.group.position.x = THREE.MathUtils.lerp(r.group.position.x, targetX, 2.5 * dt);
      r.group.position.z = targetZ;
      r.group.position.y = THREE.MathUtils.lerp(r.group.position.y, p.y + 0.2, 5 * dt);
      r.group.rotation.z = Math.cos(t * 1.4 + r.phase) * 0.18;
    }
  }

  public dispose() {
    for (const r of this.rivals) r.group.parent?.remove(r.group);
    this.rivals = [];
  }
}
