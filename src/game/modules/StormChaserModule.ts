import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class StormChaserModule implements GameModule {
  public name = 'StormChaser';
  private sphere!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    this.sphere = new THREE.Mesh(
      new THREE.DodecahedronGeometry(9, 1),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        flatShading: true,
        transparent: true,
        opacity: 0.85,
      })
    );
    ctx.scene.add(this.sphere);
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.sphere.position.x = THREE.MathUtils.lerp(this.sphere.position.x, p.x, 1.5 * dt);
    this.sphere.position.y = THREE.MathUtils.lerp(this.sphere.position.y, p.y + 4, 3 * dt);
    this.sphere.position.z = p.z + 32;
    this.sphere.rotation.x -= 2.2 * dt;
  }

  public dispose() {
    this.sphere?.geometry.dispose();
    (this.sphere?.material as THREE.Material)?.dispose();
  }
}
