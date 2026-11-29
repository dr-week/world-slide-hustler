import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class WaterModule implements GameModule {
  public name = 'Water';
  private mesh!: THREE.Mesh;

  public init(ctx: ModuleContext) {
    const geo = new THREE.PlaneGeometry(240, 260, 8, 8);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.62,
      flatShading: true,
      roughness: 0.15,
      metalness: 0.3,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    ctx.scene.add(this.mesh);
  }

  public update(_dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    this.mesh.position.set(p.x, p.y - 3.2, p.z - 60);
    this.mesh.rotation.x = -ctx.biome.slopeSteepness;
  }

  public dispose() {
    this.mesh?.geometry.dispose();
    (this.mesh?.material as THREE.Material)?.dispose();
  }
}
