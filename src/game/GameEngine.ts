import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer, RenderPass, BloomEffect, ChromaticAberrationEffect, VignetteEffect, HueSaturationEffect, BrightnessContrastEffect, EffectPass } from 'postprocessing';
import RAPIER from '@dimforge/rapier3d-compat';
import { BiomeConfig, BiomeId, getRandomBiome } from './world/Biomes';
import { ChunkManager } from './world/ChunkManager';
import { CharacterId, createCharacterMesh } from './models/CharacterFactory';
import { createGearMesh, GearType } from './models/GearFactory';
import { createHairMesh } from './models/HairFactory';
import { createPropMesh, PropType } from './models/PropFactory';
import { createVehicleMesh } from './models/VehicleFactory';
import { loadCustomAvatar } from './models/CustomAvatarLoader';
import { loadWorldProps, saveWorldProp } from './world/WorldDeltaStore';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { SledConfig, SledId, SLEDS, createSledMesh } from './models/SledFactory';
import { InputState, SledController, TraversalMode } from './SledController';
import { GameModule } from './modules/GameModule';
import { ParticleTrailModule } from './modules/ParticleTrailModule';
import { CheatCodeModule } from './modules/CheatCodeModule';
import { WeatherModule } from './modules/WeatherModule';
import { SoundSynthModule } from './modules/SoundSynthModule';
import { GamificationModule } from './modules/GamificationModule';
import { AutoSkillModule } from './modules/AutoSkillModule';
import { LofiAudioModule } from './modules/LofiAudioModule';
import { SkyModule } from './modules/SkyModule';
import { AIRivalsModule } from './modules/AIRivalsModule';
import { WaterModule } from './modules/WaterModule';
import { AuraModule } from './modules/AuraModule';
import { NearMissModule } from './modules/NearMissModule';
import { ZeroDayModule } from './modules/ZeroDayModule';
import { MissionModule } from './modules/MissionModule';
import { FlowLineModule } from './modules/FlowLineModule';
import { PetalModule } from './modules/PetalModule';
import { TownModule } from './modules/TownModule';
import { TownNPCModule } from './modules/TownNPCModule';
import { TownInteriorModule } from './modules/TownInteriorModule';
import { GrammarDistrictModule } from './modules/GrammarDistrictModule';
import { TrafficPoolModule } from './modules/TrafficPoolModule';
import { MischiefModule } from './modules/MischiefModule';
import { HustleModule } from './modules/HustleModule';
import { DayNightModule } from './modules/DayNightModule';
import { WebXRModule } from './modules/WebXRModule';
import { BlobShadowModule } from './modules/BlobShadowModule';
import { RemotePlayersModule } from './modules/RemotePlayersModule';
import { AutoQualityModule } from './modules/AutoQualityModule';
import { RibbonTrailModule } from './modules/RibbonTrailModule';
import { StarfieldModule } from './modules/StarfieldModule';
import { SparksModule } from './modules/SparksModule';
import { SonicEventsModule } from './modules/SonicEventsModule';
import { CopsChaseModule } from './modules/CopsChaseModule';

export interface GameStats {
  speedKmh: number;
  distance: number;
  score: number;
  boostEnergy: number;
  trickText: string;
  biomeName: string;
  biomeEmoji: string;
  topSpeed: number;
  firstPerson?: boolean;
  coins?: number;
  missionText?: string;
}

export class GameEngine {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private xrRig = new THREE.Group();
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private world!: RAPIER.World;
  private chunkManager!: ChunkManager;
  private sledController!: SledController;
  private sunLight: THREE.DirectionalLight;

  private biome: BiomeConfig;
  private characterId: CharacterId;
  private sledConfig: SledConfig;

  private input: InputState = { left: false, right: false, jump: false, boost: false };
  private animFrameId = 0;
  private lastTime = 0;
  private isRunning = false;
  private paused = true;
  private topSpeed = 0;
  private levelTimer = 45;
  private skyDropTimer = 0;
  private firstPerson = false;
  private missionModule = new MissionModule();
  private modules: GameModule[] = [
    new ParticleTrailModule(),
    new CheatCodeModule(),
    new WeatherModule(),
    new SoundSynthModule(),
    new GamificationModule(),
    new AutoSkillModule(),
    new LofiAudioModule(),
    new SkyModule(),
    new WaterModule(),
    new AuraModule(),
    new NearMissModule(),
    new ZeroDayModule(),
    this.missionModule,
    new FlowLineModule(),
    new PetalModule(),
    new TownModule(),
    new TownNPCModule(),
    new TownInteriorModule(),
    new GrammarDistrictModule(),
    new TrafficPoolModule(),
    new MischiefModule(),
    new HustleModule(),
    new CopsChaseModule(),
    new DayNightModule(),
    new WebXRModule(),
    new BlobShadowModule(),
    new RemotePlayersModule(),
    new AutoQualityModule(),
    new RibbonTrailModule(),
    new StarfieldModule(),
    new SparksModule(),
    new SonicEventsModule(),
  ];
  private onStats: (stats: GameStats) => void;

  constructor(
    container: HTMLElement,
    biome: BiomeConfig,
    characterId: CharacterId,
    sledConfig: SledConfig,
    onStats: (stats: GameStats) => void
  ) {
    this.container = container;
    this.biome = biome;
    this.characterId = characterId;
    this.sledConfig = sledConfig;
    this.onStats = onStats;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(biome.skyColor);
    this.scene.fog = new THREE.Fog(biome.fogColor, 45, 130);

    this.camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.5,
      145
    );
    this.xrRig.add(this.camera);
    this.scene.add(this.xrRig);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.xr.enabled = true;
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    container.appendChild(this.renderer.domElement);
    if ('xr' in navigator) container.appendChild(VRButton.createButton(this.renderer));
    window.addEventListener('auto-quality', (e: Event) => {
      const low = (e as CustomEvent<boolean>).detail;
      this.renderer.setPixelRatio(low ? 1 : Math.min(window.devicePixelRatio, 2));
      this.renderer.shadowMap.enabled = !low && !this.renderer.xr.isPresenting;
    });

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(
      new EffectPass(
        this.camera,
        new BloomEffect({ intensity: 0.25, luminanceThreshold: 0.88 }),
        new VignetteEffect({ darkness: 0.22, offset: 0.4 })
      )
    );

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(biome.skyColor, biome.groundColorSecondary, 0.75);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight(biome.sunColor, 1.35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.left = -40;
    this.sunLight.shadow.camera.right = 40;
    this.sunLight.shadow.camera.top = 40;
    this.sunLight.shadow.camera.bottom = -40;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  public async init() {
    await RAPIER.init();
    this.world = new RAPIER.World({ x: 0, y: -24, z: 0 });
    this.chunkManager = new ChunkManager(this.scene, this.world, this.biome);
    this.spawnPlayer();
    const ctx = {
      scene: this.scene,
      world: this.world,
      sled: this.sledController,
      biome: this.biome,
      getGroundHeight: (x: number, z: number) => this.chunkManager.getHeight(x, z),
      renderer: this.renderer,
      xrRig: this.xrRig,
      setInput: (p: Partial<InputState>) => this.setTouchInput(p),
    };
    for (const mod of this.modules) mod.init(ctx);
    for (const sp of loadWorldProps()) {
      const m = createPropMesh(sp.type);
      m.position.set(sp.x, sp.y, sp.z);
      m.rotation.y = sp.yaw;
      this.scene.add(m);
    }
    this.isRunning = true;
    (window as unknown as Record<string, unknown>).__GAME_DEBUG__ = {
      getStats: () => ({
        distance: Math.round(this.sledController?.distance ?? 0),
        speedKmh: Math.round(this.sledController?.speedKmh ?? 0),
        score: this.sledController?.score ?? 0,
        biome: this.biome.name,
        isGrounded: this.sledController?.isGrounded ?? false,
      }),
      setInput: (p: Partial<InputState>) => this.setTouchInput(p),
    };
    this.lastTime = performance.now();
    this.renderer.setAnimationLoop(this.loop);
  }

  public setGear(gear: GearType) {
    const charGroup = this.sledController?.group.children[1];
    if (!charGroup) return;
    const prev = charGroup.getObjectByName('__gear__');
    if (prev) charGroup.remove(prev);
    const mesh = createGearMesh(gear);
    if (mesh) {
      mesh.name = '__gear__';
      mesh.position.set(0.45, 0.9, -0.2);
      charGroup.add(mesh);
    }
  }

  public setHairstyle(style: string) {
    const charGroup = this.sledController?.group.children[1];
    if (!charGroup) return;
    const prev = charGroup.getObjectByName('__hair__');
    if (prev) charGroup.remove(prev);
    const hair = createHairMesh(style);
    hair.name = '__hair__';
    hair.position.set(0, 1.4, 0.06);
    charGroup.add(hair);
  }

  public setOutfitTint(hex: number) {
    const charGroup = this.sledController?.group.children[1];
    charGroup?.traverse((o) => {
      if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial) {
        o.material.color.setHex(hex);
      }
    });
  }

  public async loadCustomAvatarFile(file: File) {
    const parent = this.sledController?.group;
    if (!parent) return;
    const url = URL.createObjectURL(file);
    const { scene } = await loadCustomAvatar(url);
    if (parent.children[1]) parent.remove(parent.children[1]);
    parent.add(scene);
  }

  public setPaused(p: boolean) {
    this.paused = p;
  }

  public setTraversalMode(mode: TraversalMode) {
    if (!this.sledController) return;
    this.sledController.traversalMode = mode;
    const prev = this.sledController.group.getObjectByName('__vehicle__');
    if (prev) this.sledController.group.remove(prev);
    const vType = mode === 'car' || mode === 'hoverboard' || mode === 'plane' ? mode : 'none';
    const mesh = createVehicleMesh(vType);
    if (mesh) {
      mesh.name = '__vehicle__';
      this.sledController.group.add(mesh);
    }
  }

  public triggerStuntOrFight() {
    const charGroup = this.sledController?.group.children[1];
    if (!charGroup) return;
    charGroup.rotation.y += Math.PI * 0.5;
    const gear = charGroup.getObjectByName('__gear__');
    if (gear) gear.rotation.x = gear.rotation.x === 0 ? -1.1 : 0;
  }

  public placeProp(type: PropType) {
    if (!this.sledController) return;
    const pos = this.sledController.group.position;
    const yaw = this.sledController.group.rotation.y;
    const prop = createPropMesh(type);
    const x = pos.x - Math.sin(yaw) * 3.2;
    const z = pos.z - Math.cos(yaw) * 3.2;
    const y = this.chunkManager.getHeight(x, z);
    prop.position.set(x, y, z);
    prop.rotation.y = yaw;
    this.scene.add(prop);
    saveWorldProp({ type, x, y, z, yaw });
    window.dispatchEvent(new CustomEvent('prop-placed', { detail: { type, x, y, z, yaw } }));
  }

  private spawnPlayer() {
    this.chunkManager.update(0, 0);
    const startY = this.chunkManager.getHeight(0, 0) + 2.0;
    const playerGroup = new THREE.Group();

    const sledMesh = createSledMesh(this.sledConfig.id);
    if (this.biome.id === 'sakura') sledMesh.visible = false;
    const charMesh = createCharacterMesh(this.characterId);
    charMesh.position.set(0, 0.12, 0.15);

    playerGroup.add(sledMesh);
    playerGroup.add(charMesh);
    this.scene.add(playerGroup);

    this.sledController = new SledController(
      this.world,
      playerGroup,
      this.sledConfig,
      new THREE.Vector3(0, startY, 0)
    );
  }

  public resetRun(biome: BiomeConfig, characterId: CharacterId, sledConfig: SledConfig) {
    this.biome = biome;
    this.characterId = characterId;
    this.sledConfig = sledConfig;
    this.topSpeed = 0;
    this.levelTimer = 45;

    this.scene.background = new THREE.Color(biome.skyColor);
    this.scene.fog = new THREE.FogExp2(biome.fogColor, 0.0065);
    this.sunLight.color.setHex(biome.sunColor);

    if (this.sledController) {
      this.scene.remove(this.sledController.group);
      this.world.removeRigidBody(this.sledController.body);
    }

    this.chunkManager.reset(biome);
    this.spawnPlayer();
  }

  public setTouchInput(partial: Partial<InputState>) {
    Object.assign(this.input, partial);
  }

  private loop = (now: number) => {
    if (!this.isRunning) return;

    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    if (this.world && this.sledController && !this.paused) {
      const pPos = this.sledController.body.translation();
      const groundH = this.chunkManager.getHeight(pPos.x, pPos.z);

      this.sledController.update(dt, this.input, groundH);
      this.world.step();

      const ctx = {
        scene: this.scene,
        world: this.world,
        sled: this.sledController,
        biome: this.biome,
        getGroundHeight: (x: number, z: number) => this.chunkManager.getHeight(x, z),
        renderer: this.renderer,
        xrRig: this.xrRig,
        setInput: (p: Partial<InputState>) => this.setTouchInput(p),
      };
      for (const mod of this.modules) mod.update(dt, ctx);

      this.chunkManager.update(pPos.x, pPos.z);
      const coinsPicked = this.chunkManager.checkCoinPickups(
        new THREE.Vector3(pPos.x, pPos.y, pPos.z)
      );
      if (coinsPicked > 0) {
        this.sledController.score += coinsPicked * 100;
        this.sledController.boostEnergy = Math.min(100, this.sledController.boostEnergy + coinsPicked * 25);
        this.sledController.lastTrickText = `COIN +${coinsPicked * 100}!`;
        this.sledController.trickTimer = 1.2;
      }

      // Check Glowing Booster Ramps
      if (this.chunkManager.checkBoosterRamps(new THREE.Vector3(pPos.x, pPos.y, pPos.z), now * 0.001)) {
        const yaw = this.sledController.group.rotation.y;
        this.sledController.body.applyImpulse(
          { x: -Math.sin(yaw) * 32, y: 20, z: -Math.cos(yaw) * 32 },
          true
        );
        this.sledController.score += 250;
        this.sledController.boostEnergy = 100;
        this.sledController.lastTrickText = 'BOOST RAMP! +250';
        this.sledController.trickTimer = 1.6;
      }

      // Safety floor: never fall infinitely through terrain during normal play
      if (this.skyDropTimer <= 0 && pPos.y < groundH - 12) {
        this.sledController.body.setTranslation({ x: pPos.x, y: groundH + 2.5, z: pPos.z }, true);
        this.sledController.body.setLinvel({ x: 0, y: 0, z: -25 }, true);
      }

      // Level Complete (45s) -> 8s Paragliding / Superman Sky-Drop through clouds
      if (this.skyDropTimer > 0) {
        this.skyDropTimer -= dt;
        this.sledController.body.setLinvel({ x: 0, y: -10, z: -26 }, true);
        const charGroup = this.sledController.group.children[1];
        if (charGroup) charGroup.rotation.x = THREE.MathUtils.lerp(charGroup.rotation.x, -1.1, 6 * dt);
        if (this.skyDropTimer <= 0) {
          if (charGroup) charGroup.rotation.x = 0;
          let next = getRandomBiome();
          if (next.id === this.biome.id) next = getRandomBiome();
          const biomeSledMap: Record<BiomeId, SledId> = {
            sakura: 'cloud',
            alps: 'wooden',
            sahara: 'dune',
            tokyo: 'cyber',
            amazon: 'viking',
            iceland: 'rocket',
            city: 'cyber',
            india: 'cloud',
            moon: 'ufo',
          };
          const morphedSled = SLEDS[biomeSledMap[next.id]];
          this.resetRun(next, this.characterId, morphedSled);
          this.sledController.lastTrickText = `${next.name.toUpperCase()} • ${morphedSled.emoji} ${morphedSled.name.toUpperCase()}!`;
          this.sledController.trickTimer = 2.4;
        }
      } else {
        this.levelTimer -= dt;
        if (this.levelTimer <= 0) {
          this.skyDropTimer = 8.0;
          this.sledController.body.applyImpulse({ x: 0, y: 32, z: -18 }, true);
          this.sledController.lastTrickText = 'PARAGLIDE SKY-DROP!';
          this.sledController.trickTimer = 3.5;
        }
      }

      // Race-Car Fixed Chase Camera OR First-Person Cockpit Camera (flatscreen only)
      if (!this.renderer.xr.isPresenting) {
        const yaw = this.sledController.group.rotation.y;
        const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        const speedRatio = Math.min(1, this.sledController.speedKmh / 160);

        if (this.firstPerson) {
          const fpPos = new THREE.Vector3(pPos.x, pPos.y + 1.55, pPos.z).addScaledVector(forward, 0.4);
          this.camera.position.lerp(fpPos, 0.45);
          this.camera.lookAt(new THREE.Vector3(pPos.x, pPos.y + 0.5, pPos.z).addScaledVector(forward, 16));
        } else {
          const camY = 8.5 - speedRatio * 1.2;
          const targetCamPos = new THREE.Vector3(pPos.x, pPos.y, pPos.z)
            .addScaledVector(forward, -10.5)
            .add(new THREE.Vector3(0, camY, 0));

          this.camera.position.lerp(targetCamPos, 0.14);
          const lookTarget = new THREE.Vector3(pPos.x, pPos.y - 3.5, pPos.z).addScaledVector(forward, 14);
          this.camera.lookAt(lookTarget);
        }

        // Hyper-Speed FOV Warp (62 -> 96 deg)
        const targetFov = Math.min(96, 62 + this.sledController.speedKmh * 0.24);
        this.camera.fov += (targetFov - this.camera.fov) * 0.08;
        this.camera.updateProjectionMatrix();
      } else if (this.renderer.shadowMap.enabled) {
        this.renderer.shadowMap.enabled = false;
      }

      // Move sun with player for crisp shadows
      this.sunLight.position.set(pPos.x + 30, pPos.y + 50, pPos.z + 20);
      this.sunLight.target.position.set(pPos.x, pPos.y, pPos.z - 10);

      if (this.sledController.speedKmh > this.topSpeed) {
        this.topSpeed = this.sledController.speedKmh;
      }

      this.onStats({
        speedKmh: this.sledController.speedKmh,
        distance: this.sledController.distance,
        score: this.sledController.score,
        boostEnergy: this.sledController.boostEnergy,
        trickText: this.sledController.lastTrickText,
        biomeName: this.biome.name,
        biomeEmoji: this.biome.emoji,
        topSpeed: this.topSpeed,
        firstPerson: this.firstPerson,
        coins: this.missionModule.coins,
        missionText: this.missionModule.getCurrentMissionText(ctx),
      });
    }

    if (this.renderer.xr.isPresenting) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.composer.render();
    }
  };

  private handleResize = () => {
    if (!this.container) return;
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.composer.setSize(this.container.clientWidth, this.container.clientHeight);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.input.left = true;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') this.input.right = true;
    if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') this.input.jump = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.input.boost = true;
    if (e.code === 'KeyQ' || e.code === 'KeyE') this.input.spin = true;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') this.input.flip = true;
    if (e.code === 'KeyZ') this.input.roll = true;
    if (e.code === 'KeyC') this.firstPerson = !this.firstPerson;
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.input.left = false;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') this.input.right = false;
    if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') this.input.jump = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.input.boost = false;
    if (e.code === 'KeyQ' || e.code === 'KeyE') this.input.spin = false;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') this.input.flip = false;
    if (e.code === 'KeyZ') this.input.roll = false;
  };

  public destroy() {
    this.isRunning = false;
    this.renderer.setAnimationLoop(null);
    cancelAnimationFrame(this.animFrameId);
    for (const mod of this.modules) mod.dispose();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
