import { joinRoom, Room } from 'trystero';
import { PropType } from '../models/PropFactory';

export interface PeerPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface PeerProp {
  type: PropType;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export class MeshNetwork {
  private room: Room | null = null;
  private sendPoseFn: ((p: PeerPose) => void) | null = null;
  private sendPropFn: ((p: PeerProp) => void) | null = null;

  public connect(
    roomId: string,
    onPose: (peerId: string, pose: PeerPose) => void,
    onProp: (prop: PeerProp) => void,
    onLeave: (peerId: string) => void
  ) {
    this.disconnect();
    const room = joinRoom({ appId: 'sunset-plaza-mesh-v1' }, roomId);
    const poseAct = room.makeAction<PeerPose>('pose');
    const propAct = room.makeAction<PeerProp>('prop');
    poseAct.onMessage((pose, ctx) => onPose(ctx.peerId, pose));
    propAct.onMessage((prop) => onProp(prop));
    room.onPeerLeave(({ peerId }) => onLeave(peerId));
    this.sendPoseFn = (p) => { void poseAct.send(p); };
    this.sendPropFn = (p) => { void propAct.send(p); };
    this.room = room;
  }

  public broadcastPose(pose: PeerPose) { this.sendPoseFn?.(pose); }
  public broadcastProp(prop: PeerProp) { this.sendPropFn?.(prop); }

  public disconnect() {
    this.room?.leave();
    this.room = null;
    this.sendPoseFn = null;
    this.sendPropFn = null;
  }
}
