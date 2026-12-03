# Poly Oval v2 credits

This page is a side-by-side trial of the oval racer. It does not replace `/arcade/poly-oval/`.

## Why this is not an OpenGame template

Both candidate templates were reviewed. Neither one is a static three.js oval that can be served as a single page.

- [nexu-io/opengame](https://github.com/nexu-io/opengame) (Apache-2.0) is an agent studio. Its published 3D racing entries (`apex-drift-3d`, `daily-drift-3d`, `battle-cars-arena`, and the rest) are a cover plus `game.json`; the playable bytes are external zip blobs, not a three.js page in the repo. The two racing entries that are static HTML, [Neon Drift](https://github.com/nexu-io/opengame/tree/main/templates/games/neon-drift) and [Drift Dash](https://github.com/nexu-io/opengame/tree/main/templates/games/drift-dash), are Canvas 2D (an endless highway and a portrait circuit). They do not use three.js and they are not an oval chase race.
- [leigest519/OpenGame](https://github.com/leigest519/OpenGame) (Apache-2.0) is an agent framework. Its scaffold is a Phaser + Vite project with a debug loop aimed at a code model. It is not a static page and it has no three.js racing template.

No OpenGame source is vendored here, so this folder does not carry that project's LICENSE or NOTICE. The racer is plain three.js, reusing the module already shipped with `/arcade/poly-oval/three.module.js`.

## Assets

Every third-party file in `assets/` is CC0. Nothing is CC BY or NC.

| File | Source | License |
| --- | --- | --- |
| `raceCarRed.glb`, `raceCarWhite.glb`, `raceCarOrange.glb`, `raceCarGreen.glb`, `grandStand.glb`, `treeLarge.glb`, `treeSmall.glb`, `barrierRed.glb`, `barrierWhite.glb`, `flagCheckers.glb`, `overhead.glb`, `tent.glb` | [Kenney Racing Kit](https://kenney.nl/assets/racing-kit) (CC0). Retrieved from the classified mirror [lateralus426/kenney_assets-classified `3d/racing/`](https://github.com/lateralus426/kenney_assets-classified/tree/main/3d/racing), which redistributes Kenney's CC0 glTF files. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `asphalt.jpg` | [Poly Haven `asphalt_02` 1K diffuse](https://polyhaven.com/a/asphalt_02), resized to 512×512 JPEG. Original URL: `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_diff_1k.jpg` | [CC0 1.0](https://polyhaven.com/license) |
| `grass.jpg` | [Poly Haven `leafy_grass` 1K diffuse](https://polyhaven.com/a/leafy_grass), resized to 512×512 JPEG. Original URL: `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/leafy_grass/leafy_grass_diff_1k.jpg` | [CC0 1.0](https://polyhaven.com/license) |
| `gravel.jpg` | [Poly Haven `grass_path_2` 1K diffuse](https://polyhaven.com/a/grass_path_2), resized to 512×512 JPEG and used as the dirt shoulder. Original URL: `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/grass_path_2/grass_path_2_diff_1k.jpg` | [CC0 1.0](https://polyhaven.com/license) |
| `sky.jpg` | [Poly Haven HDRI `kloofendal_48d_partly_cloudy_puresky` 1K](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), converted from the HDR to a 1024×512 JPEG. Original URL: `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_48d_partly_cloudy_puresky_1k.hdr` | [CC0 1.0](https://polyhaven.com/license) |

The white edge lines and yellow dashes are drawn in the page as a transparent road-marking overlay. Engine hum, bump, and lap chime are synthesized with WebAudio in the page. No sound library is bundled.
