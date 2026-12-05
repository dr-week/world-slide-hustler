# Environment & Physics Rules (Predictable World)

## 1. Environment Rules (`src/game/rules/WorldRules.ts`)
- **Walkable Town Bounds**: `X ∈ [-60, 60]`, `Z ∈ [-90, 40]` at `y = 0`.
- **Road Grid**: `8m` asphalt cross-boulevards + `11m` sidewalks centered at `(0, -18)`.
- **Culling Budget**: Camera Far `145m`, Fog `[45m, 130m]`, `3×3` active chunks (`chunkGridRadius: 1`).

## 2. Physics Rules (`src/game/rules/PhysicsRules.ts`)
- **Movement**: `walkSpeed = 12`, `runSpeed = 22`, `turnRate = 2.6 rad/s`, `idleStopDamping = 10`.
- **Jump & Gravity**: `jumpImpulse = 7.35`, `jumpCooldown = 0.45s`, `groundSnapTolerance = 1.0m`.
