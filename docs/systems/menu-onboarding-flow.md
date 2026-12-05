# Game Menu, Onboarding & Character Generation Flow

## 1. How Great Game Menus Are Structured
- **Never drop players straight into active gameplay** before they choose or customize their identity.
- **Pause the Simulation**: Physics and world timers stay paused (`engine.setPaused(true)`) while in the **Title Menu**, **New Player Onboarding**, or **Character Studio**.

## 2. Step-by-Step Entry Flow
1. **Title Screen (`StartMenuOverlay.tsx`)**:
   - **Enter Plaza** (or **Continue** if saved in `localStorage`)
   - **New Character / Onboarding** (Display Name + Starter Vibe Preset + Quick Controls)
   - **Character Studio** (Full-screen Hair, Outfit Palette, Swag/Gear, `.vrm/.glb` import)
   - **Sound Toggle** (Mute / Unmute)
2. **New Player Onboarding (Saved Locally)**:
   - Step 1: Enter your **Creator Name**
   - Step 2: Pick a **Starter Vibe** (*Pastel Pink*, *Lavender*, *Sky Mint*)
   - Step 3: Enter **Sunset Plaza**
3. **In-Game Pause (`MenuDrawer.tsx`)**:
   - Opens Crushes, Town Map, Character Studio, and Return to Title.
