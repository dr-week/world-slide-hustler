import * as THREE from 'three';
import { GameModule, ModuleContext } from './GameModule';
import { createCharacterMesh } from '../models/CharacterFactory';
import { MeshNetwork, PeerPose } from '../network/MeshNetwork';

export class RemotePlayersModule implements GameModule {
  public name = 'RemotePlayers';
  private mesh = new MeshNetwork();
  private peers = new Map<string, { group: THREE.Group; target: PeerPose }>();
  private scene!: THREE.Scene;
  private sendTimer = 0;

  public init(ctx: ModuleContext) {
    this.scene = ctx.scene;
    const room = new URLSearchParams(window.location.search).get('room') || 'sunset-plaza-public';
    this.mesh.connect(
      room,
      (id, pose) => {
        let entry = this.peers.get(id);
        if (!entry) {
          const group = createCharacterMesh('astronaut');
          this.scene.add(group);
          entry = { group, target: pose };
          this.peers.set(id, entry);
        }
        entry.target = pose;
      },
      (id) => {
        const entry = this.peers.get(id);
        if (entry) {
          this.scene.remove(entry.group);
          this.peers.delete(id);
        }
      }
    );
  }

  public update(dt: number, ctx: ModuleContext) {
    this.sendTimer += dt;
    if (this.sendTimer >= 0.066) {
      this.sendTimer = 0;
      const p = ctx.sled.group.position;
      this.mesh.broadcastPose({ x: p.x, y: p.y, z: p.z, yaw: ctx.sled.group.rotation.y });
    }
    for (const { group, target } of this.peers.values()) {
      group.position.lerp(new THREE.Vector3(target.x, target.y, target.z), Math.min(1, 12 * dt));
      group.rotation.y = target.yaw;
    }
  }

  public dispose() {
    this.mesh.disconnect();
    for (const { group } of this.peers.values()) this.scene.remove(group);
    this.peers.clear();
  }
}
