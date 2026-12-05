import { Client, Room } from 'colyseus.js';

export interface PlayerSyncState {
  id: string;
  x: number;
  y: number;
  z: number;
  emote: string;
  outfitId: string;
}

export class NetworkClient {
  private client: Client;
  private room: Room | null = null;

  constructor(endpoint = 'wss://localhost:2567') {
    this.client = new Client(endpoint);
  }

  public async joinPlaza(roomName = 'sunset_plaza', outfitId = 'default'): Promise<boolean> {
    try {
      this.room = await this.client.joinOrCreate(roomName, { outfitId });
      return true;
    } catch {
      return false;
    }
  }

  public sendMove(x: number, y: number, z: number, emote = '') {
    this.room?.send('move', { x, y, z, emote });
  }

  public disconnect() {
    this.room?.leave();
    this.room = null;
  }
}
