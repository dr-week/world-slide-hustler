import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';

export class SkyModule implements GameModule {
  public name = 'Sky';
  private sunMesh!: THREE.Mesh;
  private clouds: THREE.Mesh[] = [];
  private targetSky = new THREE.Color();
  private targetFog = new THREE.Color();

  public init(ctx: ModuleContext) {
    this.sunMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(12, 1),
      new THREE.MeshBasicMaterial({ color: ctx.biome.sunColor })
    );
    ctx.scene.add(this.sunMesh);

    const cloudGeo = new THREE.DodecahedronGeometry(4.5, 0);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });
    for (let i = 0; i < 12; i++) {
      const c = new THREE.Mesh(cloudGeo, cloudMat);
      c.scale.set(1.8 + Math.random(), 0.65, 1.2);
      c.position.set((Math.random() - 0.5) * 140, 26 + Math.random() * 18, -30 - Math.random() * 140);
      ctx.scene.add(c);
      this.clouds.push(c);
    }
  }

  public update(dt: number, ctx: ModuleContext) {
    const p = ctx.sled.group.position;
    const t = performance.now() * 0.001;

    // Beat-synced pulse on 2.4s Lo-Fi chord cycle
    const beatPhase = (t % 2.4) / 2.4;
    const pulse = 1 + Math.pow(1 - beatPhase, 3) * 0.14;
    this.sunMesh.scale.setScalar(pulse);
    this.sunMesh.position.set(p.x + 40, p.y + 65, p.z - 180);
    (this.sunMesh.material as THREE.MeshBasicMaterial).color.setHex(ctx.biome.sunColor);

    // Seamless sky & fog color lerp
    this.targetSky.setHex(ctx.biome.skyColor);
    this.targetFog.setHex(ctx.biome.fogColor);
    if (ctx.scene.background instanceof THREE.Color) {
      ctx.scene.background.lerp(this.targetSky, Math.min(1, 2.5 * dt));
    }
    if (ctx.scene.fog) {
      ctx.scene.fog.color.lerp(this.targetFog, Math.min(1, 2.5 * dt));
    }

    // Drifting low-poly clouds
    for (const c of this.clouds) {
      c.position.x += 2.5 * dt;
      if (c.position.z > p.z + 20) {
        c.position.z = p.z - 140 - Math.random() * 40;
        c.position.x = p.x + (Math.random() - 0.5) * 140;
        c.position.y = p.y + 24 + Math.random() * 18;
      }
    }
  }

  public dispose() {
    this.sunMesh?.geometry.dispose();
    (this.sunMesh?.material as THREE.Material)?.dispose();
    for (const c of this.clouds) c.geometry.dispose();
  }
}
