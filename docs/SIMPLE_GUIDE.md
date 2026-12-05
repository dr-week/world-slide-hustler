# Sunset Plaza — Simple Game & Metaverse Guide

## 1. Simple 3-Screen UX Navigation
No nested menus or clutter—just **3 clean screens**:
1. **Title Screen**: **Play** (enter town) or **Character Studio** (customize avatar).
2. **Character Studio**: Full-screen studio for **Hair**, **Outfit**, **Swag/Gear**, and **`.vrm` / `.glb` Upload**.
3. **Open-World Town (95% Pure 3D)**:
   - **Top-Left**: Distance & Coins
   - **Top-Right**: **Lens** · **Rec** (Video) · **Snap** (Polaroid) · **Menu**
   - **Bottom-Left**: **MiniMap** & **Emotes**

## 2. Simplified Core Mechanics
- **Explore**: Touch Left/Right to steer around town (Cafe, Boutique, Town Hall, Flower Shop).
- **Socialize & Date**: Meet *Sora*, *Aria*, and *Kael* in town to build affinity.
- **Create & Flex**: Film 1-tap clips or Polaroids with cute lenses—no real-life webcam needed.

## 3. Metaverse & VR-First Support
- **WebXR Ready**: `renderer.xr.enabled = true` in `GameEngine.ts` for Meta Quest & WebXR browsers.
- **VRM Interoperability**: `@pixiv/three-vrm` (`CustomAvatarLoader.ts`) lets players bring `.vrm` avatars from anywhere in the metaverse.

## 4. Top Open-Source Software & GitHub Repos to Use
- **Metaverse / Social VR Worlds**: [`unavi`](https://github.com/m3-org/awesome-metaverse) (WebXR + VRM + glTF), [`miduo100/3d-virtual-world`](https://github.com/miduo100/3d-virtual-world) (Three.js + WebSocket sync + auto-GLB compression), [`matrix-org/thirdroom`](https://github.com/matrix-org/thirdroom) (Three.js + Rapier), [`Hyperfy`](https://github.com/msub2/awesome-webxr) (WebXR virtual worlds).
- **WebXR Helpers**: [`w3reality/threelet`](https://github.com/w3reality/threelet) (Three.js + XR controller loop), [`@react-three/xr`](https://github.com/Pico-Developer/awesome-webxr-development), **Immersive Web Emulator** (test Quest VR right in Chrome).
- **Open-Source 3D & Avatar Tools**: **Blender** (modeling/GLB), **VRoid Studio** (anime VRM avatars), **Open Source Avatars** (300+ CC0 VRMs), **Colyseus** (multiplayer rooms), **InkJS** (branching romance).
