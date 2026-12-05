# Remake Audit & Clean Task List

## 1. Current Condition & Gaps
1. **World vs Movement Mismatch**: Player still slides downhill (`SledController` + `ChunkManager`), flying past the Town (`TownModule` / `TownNPCModule`) instead of walking/running inside it.
2. **Unwired New Features**: `DialogueModal.tsx`, `DatingEngine`, `CustomAvatarLoader.ts` (VRM/GLB upload), and `NetworkClient.ts` exist but are not wired end-to-end.
3. **Studio Preview Incomplete**: `CharacterStudioOverlay` only updates 3D gear; Hairstyle & Outfit don't update the 3D avatar yet.
4. **Dead Legacy Code**: ~25 unused runner UI & module files inflate the bundle (`3 MB`).
5. **VR Entry**: `renderer.xr.enabled = true` is set, but needs an **Enter VR** button (`VRButton`).

---

## 2. Remake Task List (In Priority Order)
- [ ] **T1 — Flat Open-World Town & 360° Walk/Run**: Make town ground walkable (`y = 0`) and switch `SledController` to 360° Walk/Run + optional Glide toggle.
- [ ] **T2 — Wire NPCs & `DialogueModal`**: Clicking/approaching *Sora*, *Aria*, or *Kael* opens `DialogueModal` with branching choices & affinity.
- [ ] **T3 — Wire Full `CharacterStudioOverlay`**: Connect Hairstyle, Outfit color/style, and `.vrm` / `.glb` file upload (`CustomAvatarLoader.ts`) to live 3D avatar.
- [ ] **T4 — Add WebXR `VRButton`**: Surface an **Enter VR** button for Quest/VR headsets.
- [ ] **T5 — Prune Dead Legacy Files**: Remove unused runner HUDs/modules to shrink bundle & simplify `src/`.
- [ ] **T6 — Live Multiplayer**: Connect `NetworkClient.ts` to a Colyseus room server.
