import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { createNoise2D } from 'simplex-noise';
import { BiomeConfig } from './Biomes';
import { getStylizedTerrainTexture } from './TextureFactory';
import { getWorldSeed, mulberry32 } from './SeededWorld';

export const CHUNK_SIZE = 96;
export const CHUNK_SEGMENTS = 16; // 16x16 grid per chunk for ultra-fast streaming

interface ChunkData {
  key: string;
  cx: number;
  cz: number;
  mesh: THREE.Mesh;
  obstacles: THREE.Group;
  colliders: RAPIER.Collider[];
  rigidBodies: RAPIER.RigidBody[];
  coins: { mesh: THREE.Mesh; worldPos: THREE.Vector3; collected: boolean }[];
  ramps: { mesh: THREE.Group; glowMat: THREE.MeshStandardMaterial; worldPos: THREE.Vector3; triggered: boolean }[];
}

export class ChunkManager {
  private scene: THREE.Scene;
  private world: RAPIER.World;
  private biome: BiomeConfig;
  private worldSeed = getWorldSeed();
  private noise2D = createNoise2D(mulberry32(this.worldSeed));
  private chunks = new Map<string, ChunkData>();

  constructor(scene: THREE.Scene, world: RAPIER.World, biome: BiomeConfig) {
    this.scene = scene;
    this.world = world;
    this.biome = biome;
  }

  public setBiome(biome: BiomeConfig) {
    this.biome = biome;
  }

  public reset(biome: BiomeConfig) {
    for (const chunk of this.chunks.values()) {
      this.removeChunk(chunk);
    }
    this.chunks.clear();
    this.biome = biome;
    this.worldSeed = getWorldSeed();
    this.noise2D = createNoise2D(mulberry32(this.worldSeed));
  }

  /**
   * Continuous procedural height function:
   * - Downhill slope along -Z (as player slides forward toward -Z)
   * - Rolling hills, banked valleys, and jumpable dunes
   */
  public getHeight(wx: number, wz: number): number {
    if (wz > -90 && wz < 40 && Math.abs(wx) < 60) return 0;
    const slope = wz * (this.biome.slopeSteepness + 0.1); // Always strong downhill along -Z
    const largeHills = this.noise2D(wx * 0.008, wz * 0.008) * 9.0;
    const mediumWaves = this.noise2D(wx * 0.025 + 100, wz * 0.025 + 100) * 3.0;

    // Wide, gentle valley centered on the Flow Line
    const lineX = Math.sin(wz * 0.035) * 14;
    const distFromLine = wx - lineX;
    const halfPipe = Math.pow(distFromLine * 0.025, 2) * 2.65;

    return slope + largeHills + mediumWaves + halfPipe;
  }

  public update(playerX: number, playerZ: number) {
    const currentCX = Math.round(playerX / CHUNK_SIZE);
    const currentCZ = Math.round(playerZ / CHUNK_SIZE);

    const activeKeys = new Set<string>();

    // Stream 3x3 chunks around player for 360° town & low GPU load
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const cx = currentCX + dx;
        const cz = currentCZ + dz;
        const key = `${cx},${cz}`;
        activeKeys.add(key);

        if (!this.chunks.has(key)) {
          const segs = Math.abs(dz) <= 1 ? 20 : 8;
          this.createChunk(cx, cz, key, segs);
        }
      }
    }

    // Unload chunks that are far behind
    for (const [key, chunk] of this.chunks.entries()) {
      if (!activeKeys.has(key)) {
        this.removeChunk(chunk);
        this.chunks.delete(key);
      }
    }
  }

  public checkCoinPickups(playerPos: THREE.Vector3): number {
    let picked = 0;
    for (const chunk of this.chunks.values()) {
      for (const coin of chunk.coins) {
        if (!coin.collected) {
          coin.mesh.rotation.y += 0.06;
          if (coin.worldPos.distanceToSquared(playerPos) < 6.5) {
            coin.collected = true;
            coin.mesh.visible = false;
            picked++;
          }
        }
      }
    }
    return picked;
  }

  public checkBoosterRamps(playerPos: THREE.Vector3, timeSec: number): boolean {
    let launched = false;
    const pulse = 1.0 + Math.sin(timeSec * 8) * 0.6;
    for (const chunk of this.chunks.values()) {
      for (const ramp of chunk.ramps) {
        ramp.glowMat.emissiveIntensity = pulse;
        if (!ramp.triggered && ramp.worldPos.distanceToSquared(playerPos) < 12.0) {
          ramp.triggered = true;
          launched = true;
        }
      }
    }
    return launched;
  }

  private createChunk(cx: number, cz: number, key: string, segs = CHUNK_SEGMENTS) {
    const worldX = cx * CHUNK_SIZE;
    const worldZ = cz * CHUNK_SIZE;

    const geo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const cPrimary = new THREE.Color(this.biome.groundColorPrimary);
    const cSecondary = new THREE.Color(this.biome.groundColorSecondary);
    const cAccent = new THREE.Color(this.biome.groundColorAccent);

    const n = segs;
    const heights = new Float32Array((n + 1) * (n + 1));

    for (let row = 0; row <= n; row++) {
      for (let col = 0; col <= n; col++) {
        const idx = row * (n + 1) + col;
        const lx = posAttr.getX(idx);
        const lz = posAttr.getZ(idx);
        const wx = worldX + lx;
        const wz = worldZ + lz;

        const h = this.getHeight(wx, wz);
        posAttr.setY(idx, h);

        // Rapier heightfield is column-major: heights[col * (nrows + 1) + row]
        heights[col * (n + 1) + row] = h;

        // Vertex color blending based on noise
        const nVal = (this.noise2D(wx * 0.04, wz * 0.04) + 1) * 0.5;
        const colColor = nVal > 0.72 ? cAccent : nVal > 0.35 ? cPrimary : cSecondary;
        colors[idx * 3] = colColor.r;
        colors[idx * 3 + 1] = colColor.g;
        colors[idx * 3 + 2] = colColor.b;
      }
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: getStylizedTerrainTexture(this.biome.id),
      flatShading: true,
      roughness: 0.85,
      metalness: 0.05,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(worldX, 0, worldZ);
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    // Rapier Heightfield Collider
    const hfBodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(worldX, 0, worldZ);
    const hfBody = this.world.createRigidBody(hfBodyDesc);
    const hfColliderDesc = RAPIER.ColliderDesc.heightfield(
      n,
      n,
      heights,
      { x: CHUNK_SIZE, y: 1.0, z: CHUNK_SIZE }
    ).setFriction(this.biome.friction).setRestitution(0.05);
    const hfCollider = this.world.createCollider(hfColliderDesc, hfBody);

    const colliders: RAPIER.Collider[] = [hfCollider];
    const rigidBodies: RAPIER.RigidBody[] = [hfBody];
    const obstacles = new THREE.Group();
    const coins: { mesh: THREE.Mesh; worldPos: THREE.Vector3; collected: boolean }[] = [];
    const ramps: { mesh: THREE.Group; glowMat: THREE.MeshStandardMaterial; worldPos: THREE.Vector3; triggered: boolean }[] = [];

    // Don't spawn obstacles right on the starting spawn chunk (0, 0)
    if (!(cx === 0 && cz === 0)) {
      const seed = Math.abs(Math.sin(cx * 12.9898 + cz * 78.233 + (this.worldSeed % 1000)) * 43758.5453);
      const obstacleCount = 7;

      for (let i = 0; i < obstacleCount; i++) {
        const r1 = ((seed * (i + 1) * 1.37) % 1);
        const r2 = ((seed * (i + 2) * 2.71) % 1);
        const ox = worldX + (r1 - 0.5) * (CHUNK_SIZE - 8);
        const oz = worldZ + (r2 - 0.5) * (CHUNK_SIZE - 8);
        const oy = this.getHeight(ox, oz);

        if (i === 0) {
          // Spawn Glowing Booster Ramp
          const rampGroup = new THREE.Group();
          const rampBase = new THREE.Mesh(
            new THREE.BoxGeometry(3.6, 0.45, 5.2),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true })
          );
          rampBase.rotation.x = 0.25;
          rampBase.castShadow = true;
          rampGroup.add(rampBase);

          const glowMat = new THREE.MeshStandardMaterial({
            color: 0x22d3ee,
            emissive: 0x06b6d4,
            emissiveIntensity: 1.4,
            flatShading: true,
          });
          const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 4.8), glowMat);
          neonStrip.position.y = 0.25;
          neonStrip.rotation.x = 0.25;
          rampGroup.add(neonStrip);

          rampGroup.position.set(ox, oy + 0.35, oz);
          obstacles.add(rampGroup);
          ramps.push({
            mesh: rampGroup,
            glowMat,
            worldPos: new THREE.Vector3(ox, oy + 0.5, oz),
            triggered: false,
          });
        } else if (i % 3 === 0) {
          // Spawn Boost Coin
          const coinMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.85, 0),
            new THREE.MeshStandardMaterial({
              color: 0xfacc15,
              emissive: 0xca8a04,
              flatShading: true,
            })
          );
          coinMesh.position.set(ox, oy + 1.4, oz);
          coinMesh.castShadow = true;
          obstacles.add(coinMesh);
          coins.push({
            mesh: coinMesh,
            worldPos: new THREE.Vector3(ox, oy + 1.4, oz),
            collected: false,
          });
        } else {
          // Spawn Biome Obstacle (Tree / Rock / House / Skyscraper)
          const obsGroup = this.createObstacleMesh(i % 3, this.biome.id === 'city');
          obsGroup.position.set(ox, oy, oz);
          obstacles.add(obsGroup);

          const obsBody = this.world.createRigidBody(
            RAPIER.RigidBodyDesc.fixed().setTranslation(ox, oy + 1.8, oz)
          );
          const obsCol = this.world.createCollider(
            RAPIER.ColliderDesc.cylinder(1.8, 1.05).setRestitution(0.4),
            obsBody
          );
          rigidBodies.push(obsBody);
          colliders.push(obsCol);
        }
      }
    }

    this.scene.add(obstacles);

    this.chunks.set(key, {
      key,
      cx,
      cz,
      mesh,
      obstacles,
      colliders,
      rigidBodies,
      coins,
      ramps,
    });
  }

  private static sharedGeos = {
    houseBox: new THREE.BoxGeometry(2.6, 2.8, 2.6),
    roofCone: new THREE.ConeGeometry(2.1, 1.8, 4),
    trunk: new THREE.CylinderGeometry(0.35, 0.5, 1.6, 5),
    foliage: new THREE.ConeGeometry(1.7, 2.6, 6),
    cap: new THREE.ConeGeometry(1.15, 1.8, 6),
    rock: new THREE.DodecahedronGeometry(1.35, 0),
    impostor: new THREE.PlaneGeometry(3.4, 4.8),
  };

  private createObstacleMesh(variant: number, isCity: boolean): THREE.Object3D {
    const g = new THREE.Group();
    const shared = ChunkManager.sharedGeos;
    if (isCity || variant === 2) {
      const h = isCity ? 6 + variant * 3 : 2.8;
      const geo = isCity ? new THREE.BoxGeometry(2.6, h, 2.6) : shared.houseBox;
      const building = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorB, flatShading: true }));
      building.position.y = h / 2;
      building.castShadow = true;
      g.add(building);

      if (isCity) {
        const neonRoof = new THREE.Mesh(
          new THREE.BoxGeometry(2.7, 0.35, 2.7),
          new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorA, emissive: this.biome.obstacleColorA, emissiveIntensity: 0.9, flatShading: true })
        );
        neonRoof.position.y = h + 0.15;
        g.add(neonRoof);
      } else {
        const roof = new THREE.Mesh(shared.roofCone, new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorA, flatShading: true }));
        roof.position.y = h + 0.9;
        roof.rotation.y = Math.PI / 4;
        roof.castShadow = true;
        g.add(roof);
      }
    } else if (variant === 0) {
      const trunk = new THREE.Mesh(shared.trunk, new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorB, flatShading: true }));
      trunk.position.y = 0.8;
      const foliage1 = new THREE.Mesh(shared.foliage, new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorA, flatShading: true }));
      foliage1.position.y = 2.6;
      const snowCap = new THREE.Mesh(shared.cap, new THREE.MeshStandardMaterial({ color: 0xf8fafc, flatShading: true }));
      snowCap.position.y = 4.1;
      g.add(trunk, foliage1, snowCap);
    } else {
      const rock = new THREE.Mesh(shared.rock, new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorB, flatShading: true }));
      rock.position.y = 0.9;
      rock.scale.set(1.2, 0.9, 1.1);
      g.add(rock);
    }

    const lod = new THREE.LOD();
    lod.addLevel(g, 0);
    const card = new THREE.Mesh(shared.impostor, new THREE.MeshBasicMaterial({ color: this.biome.obstacleColorA, side: THREE.DoubleSide }));
    card.position.y = 2.4;
    lod.addLevel(card, 68);
    return lod;
  }

  private removeChunk(chunk: ChunkData) {
    this.scene.remove(chunk.mesh);
    chunk.mesh.geometry.dispose();
    (chunk.mesh.material as THREE.Material).dispose();

    this.scene.remove(chunk.obstacles);
    for (const rb of chunk.rigidBodies) {
      this.world.removeRigidBody(rb);
    }
  }
}
