export const WORLD_RULES = {
  townBounds: { minX: -60, maxX: 60, minZ: -90, maxZ: 40 },
  road: { width: 8, sidewalkWidth: 11, centerZ: -18 },
  culling: { cameraFar: 145, fogNear: 45, fogFar: 130, chunkGridRadius: 1 },
  districts: {
    plaza: { x: 0, z: -18, radius: 11 },
    cafe: { x: -16, z: -26, npc: 'sora' },
    boutique: { x: 16, z: -26, npc: 'aria' },
    townHall: { x: 0, z: -42, npc: 'kael' },
    flowerShop: { x: 15, z: -8 },
  },
} as const;
