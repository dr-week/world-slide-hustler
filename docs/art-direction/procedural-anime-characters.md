# Procedural Stylized Anime Character Art

## 1. Visual Proportions & Silhouettes
- **Chibi / Stylized Proportions**: Slightly larger head-to-body ratio (`1:3.5`) for maximum cuteness and readability from a 3rd-person camera.
- **Clean Hair Silhouettes**: Layered low-poly haircaps + swept bangs + swappable back hair (*Bob Cut*, *Twin Tails*, *Long Wave*, *Wolf Cut*) using `makeToonMaterial`.
- **Inverted-Hull Outlines**: Optional `BackSide` slightly scaled dark-plum (`#3b0764`) silhouette shell for crisp anime lineart.

## 2. Procedural Anime Face (`CanvasTexture`)
- **Zero-KB Expressions**: Paint crisp `128x128` anime eyes (iris gradient + white catchlight sparkle), soft cheek blush, and mouth onto a runtime `CanvasTexture`—allowing instant expression swaps (*smile, wink, blush, surprised*) without loading sprite sheets.

## 3. Modular Outfit & Palette System
- Separate **Top/Jacket**, **Skirt/Pants**, and **Shoes** meshes sharing one root group so `ClosetModal` can tint or swap pieces live.
