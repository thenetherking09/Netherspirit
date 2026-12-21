# Netherworld Castle — Environment Art Pipeline

## Direction

The castle's spatial environments are authored 3D scenes, not rooms assembled from runtime primitives. Three.js / React Three Fiber remains the browser renderer and interaction layer. Blender (or an equivalent DCC tool) is the environment-authoring layer. The React application, Supabase authorization, room routing, resident guides, and movement preferences remain independent.

## Production order

1. Grand Hall vertical slice — one complete production-quality environment. Do not mass-produce floors before it passes review.
2. Basement Chamber of Souls.
3. Second Floor Gallery Concourse, then the ten gallery corridors as distinct exhibits within one coherent wing.
4. Third Floor Imperial Sanctum.
5. Remaining noble chambers and supporting rooms, using modular kits without making every room identical.

## Asset delivery

- Runtime format: GLB (glTF 2.0 binary); Y-up; meters; consistent real-world scale.
- Apply transforms; use meaningful mesh and material names.
- Separate major modules where useful for streaming, culling, and interaction.
- Keep collision geometry simple and separate from visual meshes.
- Use PBR base-color, normal, roughness, and metallic maps where useful.
- Prefer baked AO/static lighting for expensive indirect detail; retain dynamic lights for torches and important interactive sources.
- Compress textures and geometry where supported; provide reduced mobile variants where needed.
- Do not use ripped game assets or assets without clear licenses. Record author/source, license, attribution, and modifications.

## Visual acceptance gate

Review the Grand Hall in the actual browser at desktop and mobile sizes for convincing scale and depth; detailed stone, aged timber, iron, bronze and stained glass; coherent Gothic vaults, piers, ribs, tracery and door surrounds; restrained cinematic lighting; stable frame rate; accessible movement; and no visible primitive placeholders in the approved production view.

## Runtime integration

`lib/world/environment-assets.ts` is the canonical asset registry. Switch a scene from the legacy renderer only after its GLB exists and passes review. Missing assets must produce a clear intentional fallback, never a false claim that the room uses the new art direction.

## Current state

The asset registry is established. The repository does not yet contain approved castle environment GLBs. `Scene3D.tsx` remains the temporary primitive-based renderer until the Grand Hall asset is delivered.
