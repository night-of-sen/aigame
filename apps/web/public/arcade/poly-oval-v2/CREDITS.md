# Poly Oval v2 credits

Side-by-side trial of the oval racer. `/arcade/poly-oval/` is unchanged. This page does not add a catalog record.

## Why this is not an OpenGame template

Neither candidate is a static three.js oval.

- [nexu-io/opengame](https://github.com/nexu-io/opengame) (Apache-2.0) publishes 3D racing entries as a cover plus `game.json` and an external zip. The static racing pages in that repo (Neon Drift, Drift Dash) are Canvas 2D.
- [leigest519/OpenGame](https://github.com/leigest519/OpenGame) (Apache-2.0) is a Phaser + Vite agent framework, not a static page.

No OpenGame source is included, so this folder does not carry that project's LICENSE or NOTICE. The page is plain three.js (r170) bundled in `engine.js`.

## Cars

Four unbranded CC0 vehicles from the [3DAssets.dev Car Park and Road Vehicle Fleet](https://3dassets.dev/packs/car-park-and-road-vehicle-fleet). License: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). No manufacturer badges. Animations were stripped and the meshes were meshopt-compressed. The contributor reports the fleet was generated with an AI model; the published license is still CC0.

| File | Model | Source |
| --- | --- | --- |
| `sports.glb` | Mid-engine sports car (player) | https://cdn.3dassets.dev/assets/32495/v1/model.glb |
| `hot.glb` | Hot hatch | https://cdn.3dassets.dev/assets/32494/v1/model.glb |
| `coupe.glb` | Grand touring coupe | https://cdn.3dassets.dev/assets/32488/v1/model.glb |
| `saloon.glb` | Sports saloon | https://cdn.3dassets.dev/assets/32514/v1/model.glb |

Paint is recolored in the page (red, blue, white, amber) and rendered with a clearcoat physical material. Glass uses `KHR_materials_transmission`. Headlights and brake lights use the model's emissive lamp materials.

## Environment

| File | Source | License |
| --- | --- | --- |
| `asphalt.jpg` | [Poly Haven `asphalt_02` 1K diffuse](https://polyhaven.com/a/asphalt_02), saved as 1024 JPEG. `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_diff_1k.jpg` | [CC0](https://polyhaven.com/license) |
| `grass.jpg` | [Poly Haven `leafy_grass` 1K diffuse](https://polyhaven.com/a/leafy_grass), saved as 1024 JPEG. `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/leafy_grass/leafy_grass_diff_1k.jpg` | [CC0](https://polyhaven.com/license) |
| `gravel.jpg` | [Poly Haven `grass_path_2` 1K diffuse](https://polyhaven.com/a/grass_path_2), 512 JPEG, used as runoff. `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/grass_path_2/grass_path_2_diff_1k.jpg` | [CC0](https://polyhaven.com/license) |
| `sky.hdr` | [Poly Haven HDRI `kloofendal_48d_partly_cloudy_puresky` 1K](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky). `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_48d_partly_cloudy_puresky_1k.hdr` | [CC0](https://polyhaven.com/license) |

Kerbs, catch-fence mesh, crowd seats, tree cards, and sponsor boards (NOVA FUEL, LUMEN, NORTHLINE, VIVID, APEX OIL, CIRCUIT, PIT LANE) are drawn in the page. Those names are fictional. Tyre stacks are generated geometry. Engine, skid, nitro, crowd bed, and countdown beeps are synthesized with WebAudio. No sound library is bundled.
