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
      .setLinearDamping(0.08)
      .setAngularDamping(1.8)
      .setCcdEnabled(true);

    this.body = this.world.createRigidBody(bodyDesc);

    const colliderDesc = RAPIER.ColliderDesc.cuboid(0.6, 0.35, 1.15)
      .setFriction(0.02)
      .setRestitution(0.15)
      .setDensity(1.5);

    this.world.createCollider(colliderDesc, this.body);
  }

  public update(dt: number, input: InputState, groundHeightAtPlayer: number) {
    const pos = this.body.translation();
    const vel = this.body.linvel();
    const rot = this.body.rotation();

    const quat = new THREE.Quaternion(rot.x, rot.y, rot.z, rot.w);
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(quat);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(quat);

    // Grounded check
    const heightAboveGround = pos.y - groundHeightAtPlayer;
    const wasGrounded = this.isGrounded;
    this.isGrounded = heightAboveGround < 1.35 && Math.abs(vel.y) < 12;

    if (!this.isGrounded) {
      this.airtime += dt;
    } else {
      if (!wasGrounded && this.airtime > 0.75) {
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

    // Steering / Carving
    const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    if (steerInput !== 0) {
      const torqueY = steerInput * 18 * this.sledConfig.turnSpeed * dt;
      this.body.applyTorqueImpulse({ x: 0, y: torqueY, z: 0 }, true);

      // Visual bank/lean
      if (this.isGrounded) {
        const sideForce = right.clone().multiplyScalar(-steerInput * 28 * dt);
        this.body.applyImpulse({ x: sideForce.x, y: 0, z: sideForce.z }, true);
      }
    }

    // Forward downhill drive
    const driveForce = (this.isGrounded ? 26 : 6) * this.sledConfig.speedMultiplier * dt;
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

    // Keep sled upright-ish (self-righting torque so it feels fun & arcade)
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(quat);
    const worldUp = new THREE.Vector3(0, 1, 0);
    const corrAxis = new THREE.Vector3().crossVectors(up, worldUp);
    this.body.applyTorqueImpulse(
      { x: corrAxis.x * 16 * dt, y: 0, z: corrAxis.z * 16 * dt },
      true
    );

    // Sync Three.js mesh
    this.group.position.set(pos.x, pos.y, pos.z);
    this.group.quaternion.copy(quat);

    // Stats
    const speedMs = Math.hypot(vel.x, vel.y, vel.z);
    this.speedKmh = Math.round(speedMs * 3.6);
    this.distance = Math.max(this.distance, Math.round(this.startZ - pos.z));
    this.score = Math.max(this.score, this.distance);
  }
}
