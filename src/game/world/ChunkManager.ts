import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { createNoise2D } from 'simplex-noise';
import { BiomeConfig } from './Biomes';

export const CHUNK_SIZE = 64;
export const CHUNK_SEGMENTS = 24; // 24x24 grid per chunk

interface ChunkData {
  key: string;
  cx: number;
  cz: number;
  mesh: THREE.Mesh;
  obstacles: THREE.Group;
  colliders: RAPIER.Collider[];
  rigidBodies: RAPIER.RigidBody[];
  coins: { mesh: THREE.Mesh; worldPos: THREE.Vector3; collected: boolean }[];
}

export class ChunkManager {
  private scene: THREE.Scene;
  private world: RAPIER.World;
  private biome: BiomeConfig;
  private noise2D = createNoise2D();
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
    this.noise2D = createNoise2D();
  }

  /**
   * Continuous procedural height function:
   * - Downhill slope along -Z (as player slides forward toward -Z)
   * - Rolling hills, banked valleys, and jumpable dunes
   */
  public getHeight(wx: number, wz: number): number {
    const slope = wz * this.biome.slopeSteepness; // wz is negative as you go forward, so height decreases!
    const largeHills = this.noise2D(wx * 0.008, wz * 0.008) * 14.0;
    const mediumWaves = this.noise2D(wx * 0.025 + 100, wz * 0.025 + 100) * 4.5;
    const microBumps = this.noise2D(wx * 0.08 + 200, wz * 0.08 + 200) * 0.6;

    // Gentle valley walls on far left/right to keep player in the action, while still infinite
    const valley = Math.pow(Math.abs(wx) * 0.006, 2) * 1.5;

    return slope + largeHills + mediumWaves + microBumps + valley;
  }

  public update(playerX: number, playerZ: number) {
    const currentCX = Math.round(playerX / CHUNK_SIZE);
    const currentCZ = Math.round(playerZ / CHUNK_SIZE);

    const activeKeys = new Set<string>();

    // Stream a 3x4 grid biased ahead (-Z direction)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -3; dz <= 1; dz++) {
        const cx = currentCX + dx;
        const cz = currentCZ + dz;
        const key = `${cx},${cz}`;
        activeKeys.add(key);

        if (!this.chunks.has(key)) {
          this.createChunk(cx, cz, key);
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

  private createChunk(cx: number, cz: number, key: string) {
    const worldX = cx * CHUNK_SIZE;
    const worldZ = cz * CHUNK_SIZE;

    const geo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, CHUNK_SEGMENTS, CHUNK_SEGMENTS);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const cPrimary = new THREE.Color(this.biome.groundColorPrimary);
    const cSecondary = new THREE.Color(this.biome.groundColorSecondary);
    const cAccent = new THREE.Color(this.biome.groundColorAccent);

    const n = CHUNK_SEGMENTS;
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

    // Don't spawn obstacles right on the starting spawn chunk (0, 0)
    if (!(cx === 0 && cz === 0)) {
      const seed = Math.abs(Math.sin(cx * 12.9898 + cz * 78.233) * 43758.5453);
      const obstacleCount = 7;

      for (let i = 0; i < obstacleCount; i++) {
        const r1 = ((seed * (i + 1) * 1.37) % 1);
        const r2 = ((seed * (i + 2) * 2.71) % 1);
        const ox = worldX + (r1 - 0.5) * (CHUNK_SIZE - 8);
        const oz = worldZ + (r2 - 0.5) * (CHUNK_SIZE - 8);
        const oy = this.getHeight(ox, oz);

        if (i % 3 === 0) {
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
          // Spawn Biome Obstacle (Tree / Rock / Pillar)
          const obsGroup = this.createObstacleMesh(i % 2 === 0);
          obsGroup.position.set(ox, oy, oz);
          obstacles.add(obsGroup);

          const obsBody = this.world.createRigidBody(
            RAPIER.RigidBodyDesc.fixed().setTranslation(ox, oy + 1.5, oz)
          );
          const obsCol = this.world.createCollider(
            RAPIER.ColliderDesc.cylinder(1.5, 0.85).setRestitution(0.4),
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
    });
  }

  private createObstacleMesh(isTree: boolean): THREE.Group {
    const g = new THREE.Group();
    if (isTree) {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.5, 1.6, 5),
        new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorB, flatShading: true })
      );
      trunk.position.y = 0.8;
      trunk.castShadow = true;
      g.add(trunk);

      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(1.6, 3.8, 6),
        new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorA, flatShading: true })
      );
      foliage.position.y = 3.2;
      foliage.castShadow = true;
      g.add(foliage);
    } else {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.35, 0),
        new THREE.MeshStandardMaterial({ color: this.biome.obstacleColorB, flatShading: true })
      );
      rock.position.y = 0.9;
      rock.scale.set(1.2, 0.9, 1.1);
      rock.castShadow = true;
      g.add(rock);
    }
    return g;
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
