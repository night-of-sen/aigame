# Poly Oval v3

Static oval racer. The OpenGame 3D racing downloads were fetched and checked. They are not shipped here.

## What was downloaded from OpenGame

`nexu-io/opengame` (Apache-2.0) catalog `templates/game-downloads.json` points at `https://releases.open-design.ai/open-game/games/objects/<sha256>.zip`. These bundles were downloaded and SHA-256 checked:

- `apex-drift-3d`, `daily-drift-3d`, `drift-king-rush`, `tank-drift-ace`, `battle-cars-arena`, `dual-lane-racer`, `word-card-sort` — Cocos Creator published builds (`application.js` / `assets/main/index.js`). No source oval, and no license file inside the zip for the packed art. Not vendored.
- `vice-beach-motor-club` — one static HTML page (Three.js inlined) for a coastal circuit with a garage, not this oval.
- In-repo static templates `neon-drift` and `tidebreaker` are readable HTML. Neon Drift is a 2D endless highway.

This page keeps the oval rules and ports the presentation those static templates use: a nitro meter, drift sparks, boost flames, speed lines, a screen flash, and a shockwave. See `OPENGAME-APACHE-LICENSE.txt`. Three.js is the same bundle already used by Poly Oval v2 (`engine.js`, MIT, three.js authors).

Image and music generation were not run. Those OpenGame steps need a provider key: `OPENDESIGN_API_KEY`, `FAL_KEY`, `ATLASCLOUD_API_KEY`, or `WAVESPEED_API_KEY`.

## Kenney (CC0)

- Racing Kit 2.0 — race cars, grandstand, trees, lights, barriers, flags. https://kenney.nl/assets/racing-kit
- Particle Pack — flame, smoke, spark, star, dust, twirl, flare. https://kenney.nl/assets/particle-pack
- UI Pack — round buttons and the finish panel. https://kenney.nl/assets/ui-pack
- UI Pack RPG Expansion — panel frame. https://kenney.nl/assets/ui-pack-rpg-expansion

License copies: `KENNEY-RACING-LICENSE.txt`, `KENNEY-PARTICLE-LICENSE.txt`, `KENNEY-UI-LICENSE.txt`.
