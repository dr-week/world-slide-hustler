import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { BiomeConfig } from '../world/Biomes';
import { InputState, SledController } from '../SledController';

export interface ModuleContext {
  scene: THREE.Scene;
  world: RAPIER.World;
  sled: SledController;
  biome: BiomeConfig;
  getGroundHeight?: (x: number, z: number) => number;
  renderer?: THREE.WebGLRenderer;
  xrRig?: THREE.Group;
  setInput?: (partial: Partial<InputState>) => void;
}

export interface GameModule {
  name: string;
  init(ctx: ModuleContext): void;
  update(dt: number, ctx: ModuleContext): void;
  dispose(): void;
}
