# Sunset Plaza — Step-Wise Execution Plan

## Phase A — Completed Foundations
- [x] **Step 1 — Open-World Town & Roads**: `TownModule.ts` + `BuildingTextures.ts` + `ToonMaterials.ts` (Cross-boulevards, crosswalks, Cafe, Boutique, Town Hall, Flower Shop, swaying trees, bobbing lanterns).
- [x] **Step 2 — 360° Walk/Run & Far-Away Culling**: `SledController.ts` + `ChunkManager.ts` + `WorldRules.ts` + `PhysicsRules.ts` (flat walkable town, `145m` camera far-plane, `3×3` chunks).
- [x] **Step 3 — Menu, Onboarding & Character Studio**: `StartMenuOverlay.tsx` (Continue / New Character / Studio) + `CharacterStudioOverlay.tsx` (Outfit Palette, Gear, `.vrm/.glb` upload) + paused simulation in menus.
- [x] **Step 4 — Creator Studio & VR Ready**: `PhotoModeHUD.tsx` (Lenses, 1-tap Video Rec, Polaroid Snap), `EmoteWheelHUD.tsx`, `DialogueModal.tsx`, and WebXR `VRButton`.

---

## Phase B — Remaining Step-Wise Execution
- [ ] **Step 5 — Prune Legacy Runner Files**: Remove ~25 unused downhill-runner HUDs & modules (`GarageModal`, `ShopModal`, `StormChaserModule`, `SkyRingsModule`, etc.) to shrink bundle size (`< 1 MB`).
- [ ] **Step 6 — True Character Generation (Hair & Outfit Mesh Swaps)**: Connect `Hairstyle` (*Bob Cut*, *Twin Tails*, *Long Wave*, *Wolf Cut*) in `CharacterStudioOverlay` to live 3D hair meshes.
- [ ] **Step 7 — Proximity NPC Interaction**: Walk up to *Sora*, *Aria*, or *Kael* in town to show a crisp `"Tap to Chat"` prompt that opens `DialogueModal` + `DatingEngine` (`inkjs`).
- [ ] **Step 8 — Live Colyseus Multiplayer**: Host `sunset_plaza` room server and connect `NetworkClient.ts` for real-time synced avatars & emotes.
