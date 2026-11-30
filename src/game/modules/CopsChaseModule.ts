import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class CopsChaseModule implements GameModule {
  public name = 'CopsChase';
  private cops: { group: THREE.Group; siren: THREE.Mesh; offsetX: number }[] = [];

  public init(ctx: ModuleContext) {
    for (let i = 0; i < 2; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.5, 2.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true })
      );
      body.position.y = 0.35;
      const siren = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.25, 0.35),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.5 })
      );
      siren.position.set(0, 0.72, 0);
      g.add(body, siren);
      ctx.scene.add(g);
      this.cops.push({ group: g, siren, offsetX: i === 0 ? -5.5 : 5.5 });
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    const t = performance.now() * 0.012;
    const isRed = Math.sin(t) > 0;
    for (const c of this.cops) {
      c.group.position.x = THREE.MathUtils.lerp(c.group.position.x, p.x + c.offsetX, 2.2 * dt);
      c.group.position.y = THREE.MathUtils.lerp(c.group.position.y, p.y + 0.15, 5 * dt);
      c.group.position.z = p.z + 16;
      const mat = c.siren.material as THREE.MeshStandardMaterial;
      mat.color.setHex(isRed ? 0xef4444 : 0x3b82f6);
      mat.emissive.setHex(isRed ? 0xef4444 : 0x3b82f6);
    }
  }

  public dispose() {
    for (const c of this.cops) c.group.parent?.remove(c.group);
    this.cops = [];
  }
}
