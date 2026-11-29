# Premade CC0 Low-Poly `.glb` Models

Drop any CC0 `.glb` models from **Kenney.nl** (`https://kenney.nl/assets`) or **Quaternius** (`https://quaternius.com/`) here:

- `public/models/characters/<id>.glb` (e.g., `santa.glb`, `ninja.glb`, `astronaut.glb`, `saiyan.glb`)
- `public/models/props/<name>.glb` (e.g., `pine.glb`, `palm.glb`, `rock.glb`, `house.glb`)

`src/game/models/AssetLoader.ts` loads and caches them automatically with `GLTFLoader` + `SkeletonUtils.clone`.
