import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { SledConfig } from './models/SledFactory';

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  boost: boolean;
  spin?: boolean;
  flip?: boolean;
  roll?: boolean;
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
  private trickSpin = 0;
  private trickFlip = 0;
  private flipRemaining = 0;
  private trickRoll = 0;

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

    // Free Snowboarding Carving Left & Right (no line restriction)
    const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const maxYaw = 0.55;
    const targetYaw = steerInput * maxYaw;
    this.yaw += (targetYaw - this.yaw) * Math.min(1, 9 * dt);

    const targetBank = steerInput * 0.35;
    this.visualBank += (targetBank - this.visualBank) * Math.min(1, 10 * dt);

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    if (steerInput !== 0) {
      this.body.applyImpulse({ x: -steerInput * 34 * this.sledConfig.turnSpeed * dt, y: 0, z: 0 }, true);
    }

    // Elastic dead-zone Flow Line return: 100% free within ±12m, gentle elastic return beyond 12m
    const lineX = Math.sin(pos.z * 0.035) * 14;
    const dist = pos.x - lineX;
    if (Math.abs(dist) > 12 && steerInput === 0) {
      const excess = dist - Math.sign(dist) * 12;
      const elasticPull = THREE.MathUtils.clamp(-excess * 0.45, -6, 6);
      this.body.applyImpulse({ x: elasticPull * dt, y: 0, z: 0 }, true);
    }

    // Continuous Ground-Snap Safety Net (prevents ever falling through terrain)
    if (pos.y < groundHeightAtPlayer - 1.0) {
      this.body.setTranslation({ x: pos.x, y: groundHeightAtPlayer + 0.8, z: pos.z }, true);
      if (vel.y < 0) {
        this.body.setLinvel({ x: vel.x, y: 0, z: vel.z }, true);
      }
    }

    // Grounded check
    const heightAboveGround = pos.y - groundHeightAtPlayer;
    const wasGrounded = this.isGrounded;
    this.isGrounded = heightAboveGround < 1.35 && Math.abs(vel.y) < 14;

    if (!this.isGrounded) {
      this.airtime += dt;
      if (input.flip && this.flipRemaining <= 0) {
        this.flipRemaining = Math.PI * 2;
      }
      if (this.flipRemaining > 0) {
        const step = Math.min(this.flipRemaining, 8.5 * dt);
        this.trickFlip += step;
        this.flipRemaining -= step;
      }
      if (input.roll) this.trickRoll += 8.0 * dt;
    } else {
      this.flipRemaining = 0;
      if (!wasGrounded) {
        let trickPts = 0;
        let label = '';
        if (this.trickSpin >= 4.5) {
          trickPts += 300;
          label = '360 SPIN! +300';
        }
        if (this.trickFlip >= 4.5) {
          trickPts += 400;
          label = label ? 'DOUBLE STUNT! +700' : 'BACKFLIP! +400';
        }
        if (this.trickRoll >= 4.5) {
          trickPts += 350;
          label = label ? 'TRIPLE STUNT! +1050' : 'BARREL ROLL! +350';
        }
        if (trickPts === 0 && this.airtime > 0.65) {
          trickPts = Math.round(this.airtime * 150);
          label = `AIRTIME +${trickPts}!`;
        }
        if (trickPts > 0) {
          this.score += trickPts;
          this.boostEnergy = Math.min(100, this.boostEnergy + 25);
          this.lastTrickText = label;
          this.trickTimer = 1.6;
        }
      }
      this.airtime = 0;
      this.trickSpin *= Math.max(0, 1 - 12 * dt);
      this.trickFlip *= Math.max(0, 1 - 12 * dt);
      this.trickRoll *= Math.max(0, 1 - 12 * dt);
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

    // Jump (-30% height)
    if (input.jump && this.isGrounded && this.jumpCooldown <= 0) {
      this.body.applyImpulse({ x: 0, y: 7.35 * this.sledConfig.jumpForce, z: 0 }, true);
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

    // Sync Three.js mesh with smooth yaw, slope pitch, carve bank & mid-air tricks
    const slopePitch = this.isGrounded ? -0.22 : 0;
    this.group.position.set(pos.x, pos.y, pos.z);
    this.group.rotation.set(slopePitch + this.trickFlip, this.yaw + this.trickSpin, this.visualBank + this.trickRoll);

    // Animate Rocket Exhaust Flames
    const sledGroup = this.group.children[0];
    const flames: THREE.Mesh[] | undefined = sledGroup?.userData?.flames;
    if (flames) {
      const boosting = input.boost && this.boostEnergy > 1;
      for (const flame of flames) {
        flame.visible = boosting;
        if (boosting) {
          const flicker = 0.85 + Math.random() * 0.55;
          flame.scale.set(1, flicker, 1);
        }
      }
    }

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

    // Character Spring-Damper Physics (reacts to landing impacts, bumps, & G-forces)
    const charGroup = this.group.children[1];
    const limbs = charGroup?.userData?.limbs;
    if (charGroup && limbs) {
      const { armL, armR, legL, legR, torso } = limbs;

      // Landing impact compression
      if (this.isGrounded && !wasGrounded) {
        charGroup.userData.springVelY = -Math.min(8, Math.abs(vel.y) * 0.35);
      }
      const springY = charGroup.userData.springY ?? 0;
      let springVelY = charGroup.userData.springVelY ?? 0;
      springVelY += (-springY * 140 - springVelY * 14) * dt;
      const nextSpringY = THREE.MathUtils.clamp(springY + springVelY * dt, -0.25, 0.2);
      charGroup.userData.springY = nextSpringY;
      charGroup.userData.springVelY = springVelY;
      charGroup.position.y = 0.12 + nextSpringY;

      // Inertia & G-force lean
      const gLeanZ = THREE.MathUtils.clamp(-lateralSpeed * 0.025, -0.35, 0.35);
      charGroup.rotation.z = THREE.MathUtils.lerp(charGroup.rotation.z, gLeanZ, 10 * dt);

      if (!this.isGrounded) {
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -1.35, 10 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 1.35, 10 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0.45, 10 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0.45, 10 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.05, 10 * dt);
      } else if (input.boost) {
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -0.2, 12 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 0.2, 12 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0, 12 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0, 12 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.45 + nextSpringY * 0.8, 12 * dt);
      } else {
        armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, -0.35 - steerInput * 0.45 + nextSpringY * 1.2, 10 * dt);
        armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, 0.35 - steerInput * 0.45 - nextSpringY * 1.2, 10 * dt);
        legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, steerInput * 0.15, 10 * dt);
        legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, -steerInput * 0.15, 10 * dt);
        torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, -0.18 + nextSpringY * 0.9, 10 * dt);
      }
    }

    // Stats
    const speedMs = Math.hypot(vel.x, vel.y, vel.z);
    this.speedKmh = Math.round(speedMs * 3.6);
    this.distance = Math.max(this.distance, Math.round(this.startZ - pos.z));
    this.score = Math.max(this.score, this.distance);
  }
}
