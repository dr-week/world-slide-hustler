import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SkidmarksModule implements GameModule {
  public name = 'Skidmarks';
  private mesh!: THREE.InstancedMesh;
  private count = 80;
  private cursor = 0;
  private dummy = new THREE.Object3D();

  public init(ctx: ModuleContext) {
    const geo = new THREE.PlaneGeometry(0.9, 1.8);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, this.count);
    this.mesh.frustumCulled = false;
    ctx.scene.add(this.mesh);
  }

  public update(_dt: number, ctx: ModuleContext) {
    if (!ctx.sled.isGrounded || ctx.sled.speedKmh < 20) return;
    const p = ctx.sled.group.position;
    this.dummy.position.set(p.x, p.y - 0.12, p.z + 0.8);
    this.dummy.rotation.set(-ctx.biome.slopeSteepness, ctx.sled.group.rotation.y, 0);
    this.dummy.updateMatrix();
    this.mesh.setMatrixAt(this.cursor % this.count, this.dummy.matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.cursor++;
  }

  public dispose() {
    this.mesh?.geometry.dispose();
    (this.mesh?.material as THREE.Material)?.dispose();
  }
}
