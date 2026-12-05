# Game Architecture, Packaging & VR Headset Support

## 1. Clean 3-Mode Flow (Zero Clutter)
Never cram character customization inside an in-world dropdown menu. Like *Need for Speed's Car Studio* or *Infinity Nikki's Wardrobe*, the game is structured into **3 clean, dedicated modes**:

1. **Title Screen (`StartMenuOverlay.tsx`)**:
   - **Play Town** (enter the 3D world)
   - **Character Studio** (enter the dedicated full-screen avatar studio)
2. **Dedicated Character Studio (`CharacterStudioOverlay.tsx`)**:
   - Full-screen studio panel for **Hair**, **Outfit**, **Gear** (*Starlight Sword*, *Heart Blaster*), and **VRM/GLB Upload** (`CustomAvatarLoader.ts`).
3. **Open-World Town & Creator Studio**:
   - **95% Pure 3D Viewport**: Top-Left status pill, Top-Right **Lens / Rec / Snap / Menu**, Bottom-Left **MiniMap + Emotes**.
   - **VR Headset Support (WebXR)**: `renderer.xr.enabled = true` for Meta Quest & WebXR-compatible headsets.

## 2. Folder Packaging Structure
- `src/components/hud/` — Minimal HUD, `StartMenuOverlay`, `MenuDrawer`, `MiniMapHUD`
- `src/components/social/` — `CharacterStudioOverlay`, `PhotoModeHUD` (Lenses + Rec + Snap), `EmoteWheelHUD`, `DialogueModal`
- `src/game/world/` — `TownModule`, `BuildingTextures`, `ToonMaterials`, `Biomes`
- `src/game/models/` — `CharacterFactory`, `GearFactory` (`AvatarDNA`), `AnimeFaceTexture`, `CustomAvatarLoader` (`@pixiv/three-vrm`)
- `src/game/narrative/` & `src/game/network/` — `DatingEngine` (`inkjs`), `NetworkClient` (`colyseus.js`)
