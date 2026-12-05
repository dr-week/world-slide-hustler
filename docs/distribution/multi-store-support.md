# Multi-Store Distribution: Google Play, Google Play Games, Steam & itch.io

## 1. Unified Build Core (`vite.config.ts`)
- Set `base: './'` in `vite.config.ts` so `dist/` works identically on **GitHub Pages**, **itch.io HTML5**, **Android WebView/Capacitor**, and **Steam (Electron/Tauri)**.

## 2. Store Targets
| Store | Wrapper / Tooling | Key Requirements |
| :--- | :--- | :--- |
| **itch.io** | `butler push dist user/sunset-plaza:html5` | Relative paths (`base: './'`), `zip` of `dist/` |
| **Google Play (Android)** | **Capacitor** (`@capacitor/android`) or **Bubblewrap (TWA)** | Signed `.aab`, 16:9/9:16 mobile touch, Play Games Services |
| **Google Play Games (PC)** | Same Android `.aab` + Play Games PC SDK | Full keyboard/mouse support + Play Games sign-in |
| **Steam (PC/Mac)** | **Electron** or **Tauri** + `steamworks.js` | Steam AppID, Steam Cloud saves, Achievements |

## 3. Platform Abstraction (`src/game/services/PlatformBridge.ts`)
- Detect runtime (`steam` | `android` | `itch` | `web`) and route achievements, cloud saves (`CloudSaveService.ts`), and store overlays through one clean interface.
