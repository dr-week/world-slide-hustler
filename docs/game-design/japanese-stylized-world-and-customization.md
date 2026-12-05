# Japanese Stylized Open-World & Character Customization Plan

## 1. Japanese Stylized Open-World Techniques (Three.js)
- **Cel / Toon Shading (`MeshToonMaterial` + Gradient Map)**: Quantized lighting steps for crisp anime-inspired highlights and soft pastel shadows (inspired by *Zelda: Wind Waker*, *Genshin Impact*, and `Three-js-Anime-Shader`).
- **Clean Silhouettes & Flat Palettes**: Simple, readable building silhouettes (ramen shop, bakery, sento, gachapon corner, torii/cherry-blossom park) with zero noisy micro-textures.
- **Depth Fog & Warm Golden-Hour Lighting**: Soft pastel sky gradient + gentle distance haze so every screenshot looks like an anime movie still.
- **Japanese City Props (Low-Poly)**: Vending machines, paper lanterns, gachapon capsules, bicycles, and AC units (`2k` tris or procedural).

## 2. Character Customization Architecture
- **Option A — Modular Low-Poly Parts (Fastest & Zero Weight)**:
  - Separate swappable meshes on a shared skeleton: **Hair**, **Top/Dress**, **Bottom**, **Shoes**, **Accessories** (beret, glasses, wings, aura).
  - Instant color/material tinting (`Cozy Pastel`, `Y2K Pop`, `Sunset Chic`) with `< 50 KB` memory footprint.
- **Option B — VRM 1.0 + `@pixiv/three-vrm` (Anime Avatar Standard)**:
  - Supports spring-bone hair/skirt physics, blinking, facial expressions (*happy, blush, wink*), and user-uploaded `.vrm` models (like `norio/vrm-game-starter` and `ffunch/vrm-avatar-maker`).

## 3. Recommended Roadmap
1. **Step 1**: Switch town & character materials to `MeshToonMaterial` (cel-shaded anime look) + add Japanese town props (vending machines, gachapon, lanterns).
2. **Step 2**: Build a **Modular Outfit & Hair Customizer** (swap hair, outfit, accessories, and pastel colors in 1 tap).
3. **Step 3**: Add optional **`.vrm` Avatar Support** via `@pixiv/three-vrm` for full anime expressions & spring-bone hair physics.
