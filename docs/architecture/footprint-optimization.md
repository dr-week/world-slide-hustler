# Small-Footprint Optimization Guide (Three.js + Vite + Web/Android/Steam)

## 1. Procedural & Generative Assets (0 KB on Disk)
- **Runtime Facades & Faces**: `BuildingTextures.ts` (`256×256`) and `AnimeFaceTexture.ts` (`128×128`) generate crisp stylized textures in memory via `THREE.CanvasTexture`.
- **Cel-Shaded Toon Materials**: `ToonMaterials.ts` uses a 3-pixel `DataTexture` gradient map—zero normal/roughness/AO bitmaps needed.
- **Procedural WebAudio**: `LofiAudioModule.ts` & `SoundSynthModule.ts` synthesize cozy music and UI SFX at runtime (`0 KB` audio files).

## 2. Smart Compression & Code Splitting
- **Draco + KTX2/WebP**: `scripts/assets/optimize-glb.mjs` runs `@gltf-transform/cli` (`--compress draco`) on any `.glb` imports.
- **Vite Vendor Chunking (`vite.config.ts`)**: Splits `three`, `rapier`, `trystero`, and `supabase` into cacheable chunks so mobile browsers only re-download tiny app updates.

## 3. Modular Reuse & Deduplication
- **Palette Swaps**: `CharacterStudioOverlay.tsx` + `setOutfitTint()` reuse one base rig across all colorways.
- **Modular Kits**: `TownModule.ts`, `PropFactory.ts`, `HairFactory.ts`, and `VehicleFactory.ts` compose scenes from shared low-poly primitives.
