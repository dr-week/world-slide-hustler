import { joinRoom, Room } from 'trystero';

export interface PeerPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export class MeshNetwork {
  private room: Room | null = null;
  private sendPoseAction: ((pose: PeerPose) => void) | null = null;

  public connect(
    roomId: string,
    onPose: (peerId: string, pose: PeerPose) => void,
    onLeave: (peerId: string) => void
  ) {
    this.disconnect();
    const room = joinRoom({ appId: 'sunset-plaza-mesh-v1' }, roomId);
    const poseAction = room.makeAction<PeerPose>('pose');
    poseAction.onMessage((pose, ctx) => onPose(ctx.peerId, pose));
    room.onPeerLeave(({ peerId }) => onLeave(peerId));
    this.sendPoseAction = (p) => { void poseAction.send(p); };
    this.room = room;
  }

  public broadcastPose(pose: PeerPose) {
    this.sendPoseAction?.(pose);
  }

  public disconnect() {
    this.room?.leave();
    this.room = null;
    this.sendPoseAction = null;
  }
}
