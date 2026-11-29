import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SkyModule implements GameModule {
  public name = 'Sky';
  private sunMesh!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    this.sunMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(12, 1),
      new THREE.MeshBasicMaterial({ color: ctx.biome.sunColor })
    );
    ctx.scene.add(this.sunMesh);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.sunMesh.position.set(p.x + 40, p.y + 65, p.z - 180);
    (this.sunMesh.material as THREE.MeshBasicMaterial).color.setHex(ctx.biome.sunColor);
  }

  public dispose() {
    this.sunMesh?.geometry.dispose();
    (this.sunMesh?.material as THREE.Material)?.dispose();
  }
}
