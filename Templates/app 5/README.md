# Bronze Rain Pilgrim — Original 3D Asset Template

The complete original Three.js action-adventure scene: ink-wash post-processing and procedural wash shaders, bell pilgrim and guardian models, parametric mountains, foundry architecture, rain, mist, foliage, combat effects, synthesized audio, and the original interface. All files under `src/game/` are preserved as-is; only the localization wrapper was removed from the shell.

## Run

Use Node.js 22.16 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For production, run `npm run build`, then `npm run preview`.

## Included assets

- `src/game/art.js`: seeded randomness, paper/bark/pine textures, material palette, geometry batching, pilgrim and guardian rigs, pine trees, lanterns, curved temple roofs, and gate.
- `src/game/world.js`: terrain height field, procedural karst mountain meshes, ink-wash material injection, paving, ruins, shrine, foundry, relic, boss arena, clouds, rain-ready atmosphere, and animated leaves.
- `src/game/engine.js`: Three.js renderer, ink post-processing shader, camera, input, combat rigs, telegraphs, particles, shrine saves, boss phases, and read-only browser diagnostics.
- `src/game/audio.js`: Web Audio wind buffer and synthesized staff, dodge, spell, healing, and bell sounds.
- `src/App.jsx`, `src/styles.css`, `src/polish.css`: original HUD, map, journal, mastery, equipment, settings, endings, and responsive touch interface.

## Customize first

1. `palette` and `makeMaterials()` in `src/game/art.js` for bronze, patina, ink, cloth, stone, and foliage.
2. `InkShader` in `src/game/engine.js` for grain, desaturation, tint, and vignette; `washMaterial()` in `world.js` for procedural surface strokes.
3. `mountainGeometry()`, `groundGeometry()`, and the `specs` mountain list in `world.js` for silhouettes and terrain.
4. `createHero()` and `createEnemy()` in `art.js` for editable articulated geometry; animation pivots are retained after batching.
5. `spawnEnemy()` calls and player/camera constants in `engine.js` for encounter placement and framing.

## Dependencies and assets

Three.js is essential because the template's purpose is a real-time 3D scene. React, React DOM, and Lucide React drive the original interface; Vite builds it. No models or image downloads are needed: visual assets are generated in code. Bundled fonts and their licenses remain under `public/fonts/`; third-party software licenses remain under `public/licenses/`.
