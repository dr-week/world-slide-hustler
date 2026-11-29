import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { SledConfig } from './models/SledFactory';

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  boost: boolean;
}

export class SledController {
  public body: RAPIER.RigidBody;
  public group: THREE.Group;
  public boostEnergy = 100;
  public airtime = 0;
  public isGrounded = false;
  public speedKmh = 0;
  public distance = 0;
  public score = 0;
  public lastTrickText = '';
  public trickTimer = 0;

  private sledConfig: SledConfig;
  private startZ = 0;
  private world: RAPIER.World;
  private jumpCooldown = 0;
  private yaw = 0;
  private visualBank = 0;

  constructor(
    world: RAPIER.World,
    group: THREE.Group,
    sledConfig: SledConfig,
    spawnPos: THREE.Vector3
  ) {
    this.world = world;
    this.group = group;
    this.sledConfig = sledConfig;
    this.startZ = spawnPos.z;

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(spawnPos.x, spawnPos.y, spawnPos.z)
      .setLinearDamping(0.06)
      .lockRotations() // Prevents physics flicking/spinning
      .setCcdEnabled(true);

    this.body = this.world.createRigidBody(bodyDesc);

    const colliderDesc = RAPIER.ColliderDesc.cuboid(0.6, 0.35, 1.15)
      .setFriction(0.015)
      .setRestitution(0.05)
      .setDensity(1.5);

    this.world.createCollider(colliderDesc, this.body);
  }

  public update(dt: number, input: InputState, groundHeightAtPlayer: number) {
    const pos = this.body.translation();
    const vel = this.body.linvel();

    // Smooth snowboard-style carving (clamped to ±42° so you always face downhill)
    const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const maxYaw = 0.72;
    this.yaw += steerInput * 1.65 * this.sledConfig.turnSpeed * dt;
    if (steerInput === 0) {
      // Gently self-center downhill
      this.yaw *= Math.max(0, 1 - 1.5 * dt);
    }
    this.yaw = Math.max(-maxYaw, Math.min(maxYaw, this.yaw));

    const targetBank = steerInput * 0.28;
    this.visualBank += (targetBank - this.visualBank) * Math.min(1, 10 * dt);

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));

    // Grounded check
    const heightAboveGround = pos.y - groundHeightAtPlayer;
    const wasGrounded = this.isGrounded;
    this.isGrounded = heightAboveGround < 1.35 && Math.abs(vel.y) < 14;

    if (!this.isGrounded) {
      this.airtime += dt;
    } else {
      if (!wasGrounded && this.airtime > 0.65) {
        const pts = Math.round(this.airtime * 150);
        this.score += pts;
        this.boostEnergy = Math.min(100, this.boostEnergy + 20);
        this.lastTrickText = `AIRTIME +${pts}!`;
        this.trickTimer = 1.6;
      }
      this.airtime = 0;
    }

    if (this.trickTimer > 0) {
      this.trickTimer -= dt;
      if (this.trickTimer <= 0) this.lastTrickText = '';
    }

    if (this.jumpCooldown > 0) this.jumpCooldown -= dt;

    // Smooth downhill drive
    const driveForce = (this.isGrounded ? 28 : 8) * this.sledConfig.speedMultiplier * dt;
    this.body.applyImpulse(
      { x: forward.x * driveForce, y: 0, z: forward.z * driveForce },
      true
    );

    // Jump
    if (input.jump && this.isGrounded && this.jumpCooldown <= 0) {
      this.body.applyImpulse({ x: 0, y: 15 * this.sledConfig.jumpForce, z: 0 }, true);
      this.jumpCooldown = 0.45;
    }

    // Nitro Boost
    if (input.boost && this.boostEnergy > 1) {
      this.boostEnergy = Math.max(0, this.boostEnergy - 38 * dt);
      const boostForce = 48 * this.sledConfig.boostPower * dt;
      this.body.applyImpulse(
        { x: forward.x * boostForce, y: 0, z: forward.z * boostForce },
        true
      );
    } else {
      this.boostEnergy = Math.min(100, this.boostEnergy + 6 * dt);
    }

    // Sync Three.js mesh with smooth yaw & snowboard carve bank
    this.group.position.set(pos.x, pos.y, pos.z);
    this.group.rotation.set(0, this.yaw, this.visualBank);

    // Drift Physics: lateral slip check
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const lateralSpeed = vel.x * right.x + vel.z * right.z;
    if (this.isGrounded && Math.abs(lateralSpeed) > 6.5 && Math.abs(steerInput) > 0) {
      this.score += Math.round(18 * dt);
      this.boostEnergy = Math.min(100, this.boostEnergy + 12 * dt);
      if (!this.lastTrickText) {
        this.lastTrickText = 'DRIFTING!';
        this.trickTimer = 0.4;
      }
    }

    // Animate Character Limbs (Arms, Legs, Torso)
    const charGroup = this.group.children[1];
    const limbs = charGroup?.userData?.limbs;
    if (limbs) {
      const { armL, armR, legL, legR, torso } = limbs;
      if (!this.isGrounded) {
        // Jump / Airtime pose: arms up, legs tucked
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -1.3, 10 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 1.3, 10 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0.45, 10 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0.45, 10 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.05, 10 * dt);
      } else if (input.boost) {
        // Nitro Boost aerodynamic tuck
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -0.2, 12 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 0.2, 12 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0, 12 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0, 12 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.45, 12 * dt);
      } else {
        // Carving / Drifting balance pose
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -0.35 - steerInput * 0.45, 10 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 0.35 - steerInput * 0.45, 10 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, steerInput * 0.15, 10 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, -steerInput * 0.15, 10 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.18, 10 * dt);
      }
    }

    // Stats
    const speedMs = Math.hypot(vel.x, vel.y, vel.z);
    this.speedKmh = Math.round(speedMs * 3.6);
    this.distance = Math.max(this.distance, Math.round(this.startZ - pos.z));
    this.score = Math.max(this.score, this.distance);
  }
}
