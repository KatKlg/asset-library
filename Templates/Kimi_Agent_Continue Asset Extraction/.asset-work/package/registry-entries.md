# CatooWeb registry entries

Source: `make3d-3d-make-onboarding-game`. Extracted from the recovered deployment source; the preview GLB was not used as the geometry baseline.

Provenance: the recovered package lacks complete original build metadata, third-party license texts, and attribution. Source/data licensing and redistribution rights are unverified; no CC0, MIT, or other redistribution grant is inferred. Review provenance before redistribution.

Verification: all 60 final previews were run in Chromium with software WebGPU. Each passed ready/animation checks with no captured page errors, console errors, or failed requests; rendered screenshots were captured and visually reviewed. Static UI previews report one DOM-ready state; animated previews report live frames.

### RandomToolkit
- **Type:** JavaScript module
- **Kind:** Procedural utility
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createRandomToolkit } from "./packages/CatooWeb/art/RandomToolkit/RandomToolkit.js";`
- **File:** `packages/CatooWeb/art/RandomToolkit/RandomToolkit.js`
- **Description:** Deterministic string hash, integer mix, seeded PRNG, Gaussian sampling, picking, and forks.
- **Parameters:** seed = 1.
- **Dependencies:** None; zero imports.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Forks remain coupled to the PRNG for independent reproducible streams. Final preview: run-tested (76 reported frame(s)); screenshot `SeededRandom.png` inspected during verification.

### MeshBuilder
- **Type:** JavaScript module
- **Kind:** Procedural utility
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createMeshBuilder } from "./packages/CatooWeb/art/MeshBuilder/MeshBuilder.js";`
- **File:** `packages/CatooWeb/art/MeshBuilder/MeshBuilder.js`
- **Description:** Indexed position/normal/color/UV builder with triangles, quads, aging, and geometry finalization.
- **Parameters:** None.
- **Dependencies:** None; standalone runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** The preview uses the original transformed-box append routine as demonstration geometry. Final preview: run-tested (14 reported frame(s)); screenshot `MeshBuilder.png` inspected during verification.

### ProceduralRock
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createProceduralRock } from "./packages/CatooWeb/art/ProceduralRock/ProceduralRock.js";`
- **File:** `packages/CatooWeb/art/ProceduralRock/ProceduralRock.js`
- **Description:** Cut/noised icosahedral rocks with all four original variant recipes.
- **Parameters:** renderer; seed = 1; age = 0.65; kind = rock; transform = identity; recipe = null; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Default stone bake stays coupled; pre-baked materials can be injected. Final preview: run-tested (15 reported frame(s)); screenshot `ProceduralRock.png` inspected during verification.

### StoneChimney
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createStoneChimney } from "./packages/CatooWeb/art/StoneChimney/StoneChimney.js";`
- **File:** `packages/CatooWeb/art/StoneChimney/StoneChimney.js`
- **Description:** Course-built tapered stone chimney with mortar, cap, flue, and roof-hole metadata.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; config = original main-cabin chimney.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Default ridge height and roof opening stay coupled to the original cabin frame. Final preview: run-tested (10 reported frame(s)); screenshot `StoneChimney.png` inspected during verification.

### LogCabinFrame
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createLogCabinFrame } from "./packages/CatooWeb/art/LogCabinFrame/LogCabinFrame.js";`
- **File:** `packages/CatooWeb/art/LogCabinFrame/LogCabinFrame.js`
- **Description:** Round-log frame with openings, corners, door/window joinery, and metadata.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; config = Mz(age).
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Frame metadata remains available to roof, chimney, and lantern placement. Final preview: run-tested (9 reported frame(s)); screenshot `LogCabinFrame.png` inspected during verification.

### SplitShingleRoof
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createSplitShingleRoof } from "./packages/CatooWeb/art/SplitShingleRoof/SplitShingleRoof.js";`
- **File:** `packages/CatooWeb/art/SplitShingleRoof/SplitShingleRoof.js`
- **Description:** Split-shingle main roof with ridge boards, rafter tails, moss bias, and chimney opening.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** The original cabin assembly supplies exact ridge and chimney hole; porch and foundation are outside this boundary. Final preview: run-tested (10 reported frame(s)); screenshot `SplitShingleRoof.png` inspected during verification.

### LogCabin
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createLogCabin } from "./packages/CatooWeb/art/LogCabin/LogCabin.js";`
- **File:** `packages/CatooWeb/art/LogCabin/LogCabin.js`
- **Description:** Complete cabin with frame, chimney, roof, porch, foundation, glass, and metadata.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Naturally coupled cabin parts stay together; application-level scene scale is not imposed. Final preview: run-tested (8 reported frame(s)); screenshot `LogCabin.png` inspected during verification.

### CampGate
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createCampGate } from "./packages/CatooWeb/art/CampGate/CampGate.js";`
- **File:** `packages/CatooWeb/art/CampGate/CampGate.js`
- **Description:** Road-relative camp gate with paired posts and crossbeam.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; heightAt = () => 0.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (16 reported frame(s)); screenshot `CampGate.png` inspected during verification.

### HayPen
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createHayPen } from "./packages/CatooWeb/art/HayPen/HayPen.js";`
- **File:** `packages/CatooWeb/art/HayPen/HayPen.js`
- **Description:** Fenced hay pen with original posts, rails, and hay.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (14 reported frame(s)); screenshot `HayPen.png` inspected during verification.

### Barn
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createBarn } from "./packages/CatooWeb/art/Barn/Barn.js";`
- **File:** `packages/CatooWeb/art/Barn/Barn.js`
- **Description:** Complete barn with frame, openings, roof, stone, and woodwork.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (7 reported frame(s)); screenshot `Barn.png` inspected during verification.

### Granary
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createGranary } from "./packages/CatooWeb/art/Granary/Granary.js";`
- **File:** `packages/CatooWeb/art/Granary/Granary.js`
- **Description:** Raised granary with original posts, walls, roof, and access details.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (7 reported frame(s)); screenshot `Granary.png` inspected during verification.

### VillageHall
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageHall } from "./packages/CatooWeb/art/VillageHall/VillageHall.js";`
- **File:** `packages/CatooWeb/art/VillageHall/VillageHall.js`
- **Description:** Village hall with log frame, openings, heraldic sign, and roof.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (6 reported frame(s)); screenshot `VillageHall.png` inspected during verification.

### Hospital
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createHospital } from "./packages/CatooWeb/art/Hospital/Hospital.js";`
- **File:** `packages/CatooWeb/art/Hospital/Hospital.js`
- **Description:** Hospital with original frame, windows, sign, and roof.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (6 reported frame(s)); screenshot `Hospital.png` inspected during verification.

### Inn
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createInn } from "./packages/CatooWeb/art/Inn/Inn.js";`
- **File:** `packages/CatooWeb/art/Inn/Inn.js`
- **Description:** Two-storey inn with openings, balconies, INN sign, and roof.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (5 reported frame(s)); screenshot `Inn.png` inspected during verification.

### School
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createSchool } from "./packages/CatooWeb/art/School/School.js";`
- **File:** `packages/CatooWeb/art/School/School.js`
- **Description:** School with original openings, details, sign, and roof.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (7 reported frame(s)); screenshot `School.png` inspected during verification.

### Smithy
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createSmithy } from "./packages/CatooWeb/art/Smithy/Smithy.js";`
- **File:** `packages/CatooWeb/art/Smithy/Smithy.js`
- **Description:** Smithy with work area, chimney, forge details, roof, and sign.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (6 reported frame(s)); screenshot `Smithy.png` inspected during verification.

### Watchtower
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createWatchtower } from "./packages/CatooWeb/art/Watchtower/Watchtower.js";`
- **File:** `packages/CatooWeb/art/Watchtower/Watchtower.js`
- **Description:** Watchtower with braces, platform, roof, lantern, and stonework.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (13 reported frame(s)); screenshot `Watchtower.png` inspected during verification.

### TwoStoryCabin
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createTwoStoryCabin } from "./packages/CatooWeb/art/TwoStoryCabin/TwoStoryCabin.js";`
- **File:** `packages/CatooWeb/art/TwoStoryCabin/TwoStoryCabin.js`
- **Description:** Two-storey cabin with openings, porch, chimney, roof, and lantern.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Complete dependent geometry, signs, lantern frames, and metadata remain together. Final preview: run-tested (5 reported frame(s)); screenshot `TwoStoryCabin.png` inspected during verification.

### StableYard
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createStableYard } from "./packages/CatooWeb/art/StableYard/StableYard.js";`
- **File:** `packages/CatooWeb/art/StableYard/StableYard.js`
- **Description:** Stable and fenced yard with terrain-aware placement, roof, trough, fencing, and lantern.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; heightAt = () => 0; placement = Us.stable.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Building and yard share the original placement and terrain sampler. Final preview: run-tested (9 reported frame(s)); screenshot `StableYard.png` inspected during verification.

### CampProps
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createCampProps } from "./packages/CatooWeb/art/CampProps/CampProps.js";`
- **File:** `packages/CatooWeb/art/CampProps/CampProps.js`
- **Description:** Camp woodpile, chopping area, seats, fire ring, lantern glass, exclusions, and fire-position metadata.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; heightAt = () => 0; lanternPos = original cabin value.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Cabin lantern anchor stays coupled by default; terrain placement is injectable. Final preview: run-tested (16 reported frame(s)); screenshot `CampProps.png` inspected during verification.

### Lantern
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createLantern } from "./packages/CatooWeb/art/Lantern/Lantern.js";`
- **File:** `packages/CatooWeb/art/Lantern/Lantern.js`
- **Description:** Original iron lantern frame and emissive night-reactive glass.
- **Parameters:** renderer; seed = 1; age = 0.65; materials = null; position = (0,2,0).
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Frame and glass ship together as in the original assembly. Final preview: run-tested (18 reported frame(s)); screenshot `Lantern.png` inspected during verification.

### VillageSigns
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageSigns } from "./packages/CatooWeb/art/VillageSigns/VillageSigns.js";`
- **File:** `packages/CatooWeb/art/VillageSigns/VillageSigns.js`
- **Description:** Camp/inn lettering, heraldic canvas icons, sign and flag materials, and three-board assembly.
- **Parameters:** renderer; seed = 1; age = 0.65; kind = hall; width = 1.6; height = 0.8; position = (0,1.4,0); yaw = 0; materials = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** All texture generators travel with the assembly; no icon font or external image is needed. Final preview: run-tested (14 reported frame(s)); screenshot `VillageSigns.png` inspected during verification.

### FarMountains
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createFarMountains } from "./packages/CatooWeb/art/FarMountains/FarMountains.js";`
- **File:** `packages/CatooWeb/art/FarMountains/FarMountains.js`
- **Description:** Six-kilometer procedural mountain ring with vertex colors, snow, haze, and normal shader.
- **Parameters:** hazeColor = (0.68,0.72,0.8); winter = false.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Mesh, vertex colors, and atmospheric node material remain coupled. Final preview: run-tested (7 reported frame(s)); screenshot `FarMountains.png` inspected during verification.

### CliffTerrain
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createCliffTerrain } from "./packages/CatooWeb/art/CliffTerrain/CliffTerrain.js";`
- **File:** `packages/CatooWeb/art/CliffTerrain/CliffTerrain.js`
- **Description:** High-resolution cliff heightfield with original triangulation, normals, noise, and shader.
- **Parameters:** renderer.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Geometry, height sampler, and material bake stay coupled; no fetched data is required. Final preview: run-tested (5 reported frame(s)); screenshot `CliffTerrain.png` inspected during verification.

### VillageTerrain
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageTerrain } from "./packages/CatooWeb/art/VillageTerrain/VillageTerrain.js";`
- **File:** `packages/CatooWeb/art/VillageTerrain/VillageTerrain.js`
- **Description:** Original village heightfield with spline sampling, road/lake deformation, splats, and ground shader.
- **Parameters:** renderer.
- **Dependencies:** None; terrain JSON, height data, scene data, splats, and five textures are embedded.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** All source data is embedded to preserve exact algorithms within two files. Final preview: run-tested (5 reported frame(s)); screenshot `VillageTerrain.png` inspected during verification.

### ProceduralForest
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createProceduralForest } from "./packages/CatooWeb/art/ProceduralForest/ProceduralForest.js";`
- **File:** `packages/CatooWeb/art/ProceduralForest/ProceduralForest.js`
- **Description:** Complete species growth, bark/foliage bakes, mesh/card foliage, four LOD bands, impostors, and far forest.
- **Parameters:** renderer; seed = 1; heightAt; sunDir; layout = one hero; hazeColor; winter = false; onProgress.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Species, bakes, LOD, and impostors stay coupled; application layout generation is excluded. Final preview: run-tested (5 reported frame(s)); screenshot `ProceduralForest.png` inspected during verification.

### LowVegetation
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createLowVegetation } from "./packages/CatooWeb/art/LowVegetation/LowVegetation.js";`
- **File:** `packages/CatooWeb/art/LowVegetation/LowVegetation.js`
- **Description:** Bush, sapling, mushroom, flower, fern, moss, and leaf-litter generators with original materials.
- **Parameters:** seed = 1; age = 0.65; kind = fern.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** All variants remain accessible; each geometry uses its correct shared plant material. Final preview: run-tested (14 reported frame(s)); screenshot `LowVegetation.png` inspected during verification.

### VillageGroundCover
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageGroundCover } from "./packages/CatooWeb/art/VillageGroundCover/VillageGroundCover.js";`
- **File:** `packages/CatooWeb/art/VillageGroundCover/VillageGroundCover.js`
- **Description:** GPU-instanced ground grass with embedded field data, wind, shadow sampling, and companion fireflies.
- **Parameters:** renderer; scene; sun; sunDir.
- **Dependencies:** None; grassfield JSON and packed PNG are embedded.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Original DU return remains intact, including the companion Fireflies child. Final preview: run-tested (6 reported frame(s)); screenshot `GroundCover.png` inspected during verification.

### RiggedHorseRider
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Procedural 3D asset
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createRiggedHorseRider } from "./packages/CatooWeb/art/RiggedHorseRider/RiggedHorseRider.js";`
- **File:** `packages/CatooWeb/art/RiggedHorseRider/RiggedHorseRider.js`
- **Description:** Original horse/rider GLBs, gait clips, normalization, seating/rest correction, mixing, and night lights.
- **Parameters:** scene; heightAt; obstacles; position; heading = 0; night = 0.
- **Dependencies:** None; all twelve GLBs are embedded as data URLs; GLTFLoader/runtime included.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Rider seating and gait blending stay coupled; movement, input, collision, camera, and air-wall logic are excluded. Final preview: run-tested (4 reported frame(s)); screenshot `RiggedHorseRider.png` inspected during verification.

### RoadSampler
- **Type:** JavaScript module
- **Kind:** Procedural utility
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createRoadSampler } from "./packages/CatooWeb/art/RoadSampler/RoadSampler.js";`
- **File:** `packages/CatooWeb/art/RoadSampler/RoadSampler.js`
- **Description:** Original road centerline, width, distance, and lake/shore CPU and TSL fields.
- **Parameters:** None.
- **Dependencies:** None; standalone runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** art, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** CPU and TSL shore fields stay together for matching terrain and shader equations. Final preview: run-tested (39 reported frame(s)); screenshot `RoadSampler.png` inspected during verification.

### ProceduralNoise
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createProceduralNoise } from "./packages/CatooWeb/shaders/ProceduralNoise/ProceduralNoise.js";`
- **File:** `packages/CatooWeb/shaders/ProceduralNoise/ProceduralNoise.js`
- **Description:** Original CPU and TSL hash, value-noise, fBm, cellular, tiled, and smoke-noise functions.
- **Parameters:** None.
- **Dependencies:** None; standalone runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** CPU and node implementations remain discoverable in one standalone asset. Final preview: run-tested (76 reported frame(s)); screenshot `ProceduralNoise.png` inspected during verification.

### TextureBaker
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createTextureBaker } from "./packages/CatooWeb/shaders/TextureBaker/TextureBaker.js";`
- **File:** `packages/CatooWeb/shaders/TextureBaker/TextureBaker.js`
- **Description:** Generic original GPU bake into packed albedo/AO and normal/roughness/height textures.
- **Parameters:** renderer; recipe = original hewn wood at age 0.65 and seed 1.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Generic baker is independent; concrete recipes stay with their materials. Final preview: run-tested (18 reported frame(s)); screenshot `TextureBaker.png` inspected during verification.

### WoodMaterials
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createWoodMaterials } from "./packages/CatooWeb/shaders/WoodMaterials/WoodMaterials.js";`
- **File:** `packages/CatooWeb/shaders/WoodMaterials/WoodMaterials.js`
- **Description:** Hewn wood, end grain, split shingle, and plank compute recipes with packed PBR materials.
- **Parameters:** renderer; age = 0.65; seed = 1.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Four coordinated recipes share the original bake seed. Final preview: run-tested (16 reported frame(s)); screenshot `WoodMaterials.png` inspected during verification.

### StoneMortarIronMaterials
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createStoneMortarIronMaterials } from "./packages/CatooWeb/shaders/StoneMortarIronMaterials/StoneMortarIronMaterials.js";`
- **File:** `packages/CatooWeb/shaders/StoneMortarIronMaterials/StoneMortarIronMaterials.js`
- **Description:** Stone, mortar, and iron compute recipes with packed PBR materials.
- **Parameters:** renderer; age = 0.65; seed = 1.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Original +4100 seed offset is retained. Final preview: run-tested (15 reported frame(s)); screenshot `StoneMortarIronMaterials.png` inspected during verification.

### BarkMaterial
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createBarkMaterial } from "./packages/CatooWeb/shaders/BarkMaterial/BarkMaterial.js";`
- **File:** `packages/CatooWeb/shaders/BarkMaterial/BarkMaterial.js`
- **Description:** Species-specific 2048px bark compute bake and physical node material.
- **Parameters:** renderer; species = quaking_aspen; bakeSeed = 20260713.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Bake and material stay coupled; every original l1 species is accepted. Final preview: run-tested (12 reported frame(s)); screenshot `BarkMaterial.png` inspected during verification.

### FoliageImpostor
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createFoliageImpostor } from "./packages/CatooWeb/shaders/FoliageImpostor/FoliageImpostor.js";`
- **File:** `packages/CatooWeb/shaders/FoliageImpostor/FoliageImpostor.js`
- **Description:** Four-tile foliage atlas, octahedral tree impostor bake, and camera-facing impostor material.
- **Parameters:** renderer; species = quaking_aspen; seed = 40; bakeSeed = 20260713; season = 0.92; winter = 0; hazeColor = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Atlas, source geometry, impostor bake, and material remain coupled. Final preview: run-tested (11 reported frame(s)); screenshot `FoliageImpostor.png` inspected during verification.

### GroundNoise
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createGroundNoise } from "./packages/CatooWeb/shaders/GroundNoise/GroundNoise.js";`
- **File:** `packages/CatooWeb/shaders/GroundNoise/GroundNoise.js`
- **Description:** Cached 1024px tiled ground-noise compute texture with cellular and fBm/derivative channels.
- **Parameters:** renderer.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Original cache remains intact for repeated calls. Final preview: run-tested (15 reported frame(s)); screenshot `GroundNoise.png` inspected during verification.

### ShaderPeaks
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createShaderPeaks } from "./packages/CatooWeb/shaders/ShaderPeaks/ShaderPeaks.js";`
- **File:** `packages/CatooWeb/shaders/ShaderPeaks/ShaderPeaks.js`
- **Description:** Ray-marched distant peak sphere with original sun, dusk, night, and haze response.
- **Parameters:** None.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Sky-state update remains with the mesh and its uniforms. Final preview: run-tested (8 reported frame(s)); screenshot `ShaderPeaks.png` inspected during verification.

### Lake
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createLake } from "./packages/CatooWeb/shaders/Lake/Lake.js";`
- **File:** `packages/CatooWeb/shaders/Lake/Lake.js`
- **Description:** Irregular lake geometry, shore-depth attributes, water shader, reflection branch, and visibility helper.
- **Parameters:** reflection = false.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Geometry, both water materials, and visibility helper remain coupled. Final preview: run-tested (14 reported frame(s)); screenshot `Lake.png` inspected during verification.

### ProceduralSky
- **Type:** WebGPU/TSL JavaScript module
- **Kind:** Shader / material system
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createProceduralSky } from "./packages/CatooWeb/shaders/ProceduralSky/ProceduralSky.js";`
- **File:** `packages/CatooWeb/shaders/ProceduralSky/ProceduralSky.js`
- **Description:** Procedural sky, sun/moon/hemisphere lights, fog, shadows, weather, and time controls.
- **Parameters:** scene; time = 16.3; weather = 0; offsets = 0; duskBoost = 0.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** shaders, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Sky shader and coordinated light/fog rig stay together. Final preview: run-tested (5 reported frame(s)); screenshot `ProceduralSky.png` inspected during verification.

### TimeCycle
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createTimeCycle } from "./packages/CatooWeb/effects/TimeCycle/TimeCycle.js";`
- **File:** `packages/CatooWeb/effects/TimeCycle/TimeCycle.js`
- **Description:** Original wrapping 24-hour clock, callbacks, automatic mode, and fifteen-minute day.
- **Parameters:** hour = 16.3; auto = false; cycleMinutes = 15.
- **Dependencies:** None; zero imports.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only duration is configurable; wrapping, emission, and equations are unchanged. Final preview: run-tested (76 reported frame(s)); screenshot `TimeCycle.png` inspected during verification.

### WeatherTransition
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createWeatherTransition } from "./packages/CatooWeb/effects/WeatherTransition/WeatherTransition.js";`
- **File:** `packages/CatooWeb/effects/WeatherTransition/WeatherTransition.js`
- **Description:** Original clamped rain target, exponential interpolation, snap, and callbacks.
- **Parameters:** target = 0; current = 0; responsiveness = 0.5.
- **Dependencies:** None; zero imports.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Responsiveness is configurable; threshold, clamp, snap, and callbacks remain unchanged. Final preview: run-tested (76 reported frame(s)); screenshot `WeatherTransition.png` inspected during verification.

### Rain
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createRain } from "./packages/CatooWeb/effects/Rain/Rain.js";`
- **File:** `packages/CatooWeb/effects/Rain/Rain.js`
- **Description:** Deterministic instanced rain with camera wrapping, wind, night color, and intensity.
- **Parameters:** count = 4500; intensity = 0.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Geometry and node shader remain coupled. Final preview: run-tested (12 reported frame(s)); screenshot `Rain.png` inspected during verification.

### Meteors
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createMeteors } from "./packages/CatooWeb/effects/Meteors/Meteors.js";`
- **File:** `packages/CatooWeb/effects/Meteors/Meteors.js`
- **Description:** Pooled meteors with original gradient texture, spawn, velocity, lifetime, and orientation.
- **Parameters:** random = Math.random; count = 12; enabled = true.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Gradient texture and complete pool stay together. Final preview: run-tested (17 reported frame(s)); screenshot `Meteors.png` inspected during verification.

### CliffBirds
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createCliffBirds } from "./packages/CatooWeb/effects/CliffBirds/CliffBirds.js";`
- **File:** `packages/CatooWeb/effects/CliffBirds/CliffBirds.js`
- **Description:** Deterministic cliff flock with trigger region, paths, orientation, wing shader, and night behavior.
- **Parameters:** count = 22.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Flock state machine stays coupled to geometry and shader. Final preview: run-tested (17 reported frame(s)); screenshot `CliffBirds.png` inspected during verification.

### Campfire
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createCampfire } from "./packages/CatooWeb/effects/Campfire/Campfire.js";`
- **File:** `packages/CatooWeb/effects/Campfire/Campfire.js`
- **Description:** Animated flame planes, flickering light, instanced sparks, and coupled smoke.
- **Parameters:** origin = (0,0,0); intensity = 1.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Flames, sparks, light, and smoke remain coupled. Final preview: run-tested (14 reported frame(s)); screenshot `Campfire.png` inspected during verification.

### Smoke
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createSmoke } from "./packages/CatooWeb/effects/Smoke/Smoke.js";`
- **File:** `packages/CatooWeb/effects/Smoke/Smoke.js`
- **Description:** Forty-two-instance smoke with original noise, wind, rise, fade, scale, and night response.
- **Parameters:** origin = (0,0,0); scale = 0.5; riseHeight = 2.6; opacity = 0.09.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Campfire defaults are used; chimney values remain configurable. Final preview: run-tested (14 reported frame(s)); screenshot `Smoke.png` inspected during verification.

### Fireflies
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createFireflies } from "./packages/CatooWeb/effects/Fireflies/Fireflies.js";`
- **File:** `packages/CatooWeb/effects/Fireflies/Fireflies.js`
- **Description:** Original 240 camera-wrapped fireflies with deterministic seeds, night gating, distance fade, and pulse.
- **Parameters:** renderer; scene; sun; sunDir.
- **Dependencies:** None; coupled source grassfield data is embedded.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Original DU constructor is reused and only the named Fireflies child is retained. Final preview: run-tested (17 reported frame(s)); screenshot `Fireflies.png` inspected during verification.

### QuestMarkers
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createQuestMarkers } from "./packages/CatooWeb/effects/QuestMarkers/QuestMarkers.js";`
- **File:** `packages/CatooWeb/effects/QuestMarkers/QuestMarkers.js`
- **Description:** Target beacon and collectible beams/rings with original gradient, additive materials, and pulse.
- **Parameters:** scene; heightAt; target = (0,0); items = null.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only visual construction and pulsing remain; progression, prompts, notes, collection, and routing are excluded. Final preview: run-tested (16 reported frame(s)); screenshot `QuestMarkers.png` inspected during verification.

### AirWall
- **Type:** JavaScript module
- **Kind:** Animated effect
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createAirWall } from "./packages/CatooWeb/effects/AirWall/AirWall.js";`
- **File:** `packages/CatooWeb/effects/AirWall/AirWall.js`
- **Description:** Original translucent air-wall grid, contact ripple, edge fade, dimensions, and press interpolation.
- **Parameters:** position = (0,0,0); normal = (0,0,1); groundHeight = 0; width = 10; height = 4.2.
- **Dependencies:** None; standalone bundled Three.js/WebGPU/TSL runtime.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** effects, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Visualization is separated from excluded movement and collision; node equations and smoothing remain original. Final preview: run-tested (15 reported frame(s)); screenshot `AirWall.png` inspected during verification.

### QuestBanner
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createQuestBanner } from "./packages/CatooWeb/ui/QuestBanner/QuestBanner.js";`
- **File:** `packages/CatooWeb/ui/QuestBanner/QuestBanner.js`
- **Description:** Original quest banner DOM, objective span, visibility transition, and CSS.
- **Parameters:** container; objective = empty; visible = false.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `QuestBanner.png` inspected during verification.

### VillageInteractionPrompt
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageInteractionPrompt } from "./packages/CatooWeb/ui/VillageInteractionPrompt/VillageInteractionPrompt.js";`
- **File:** `packages/CatooWeb/ui/VillageInteractionPrompt/VillageInteractionPrompt.js`
- **Description:** Original interaction prompt with key cap, transition, and CSS.
- **Parameters:** container; key = E; text = Interact; visible = false.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `InteractionPrompt.png` inspected during verification.

### NoteDialog
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createNoteDialog } from "./packages/CatooWeb/ui/NoteDialog/NoteDialog.js";`
- **File:** `packages/CatooWeb/ui/NoteDialog/NoteDialog.js`
- **Description:** Original modal note panel, typography, primary button, close callback, and CSS.
- **Parameters:** container; title/body/button; onClose.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `NoteDialog.png` inspected during verification.

### BottomControlBar
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createBottomControlBar } from "./packages/CatooWeb/ui/BottomControlBar/BottomControlBar.js";`
- **File:** `packages/CatooWeb/ui/BottomControlBar/BottomControlBar.js`
- **Description:** Original hint, Cycle/Rain/Refl toggles, time slider, clock, and callbacks.
- **Parameters:** container; hour = 16.3.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `BottomControlBar.png` inspected during verification.

### VillageLoadingScreen
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createVillageLoadingScreen } from "./packages/CatooWeb/ui/VillageLoadingScreen/VillageLoadingScreen.js";`
- **File:** `packages/CatooWeb/ui/VillageLoadingScreen/VillageLoadingScreen.js`
- **Description:** Original loading title, status, progress bar, updates, hide transition, and disposal.
- **Parameters:** container; title = Cabin in the Woods; text = Loading….
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `LoadingScreen.png` inspected during verification.

### EntryScreen
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createEntryScreen } from "./packages/CatooWeb/ui/EntryScreen/EntryScreen.js";`
- **File:** `packages/CatooWeb/ui/EntryScreen/EntryScreen.js`
- **Description:** Original entry panel, rule, Step Into the Woods button, callbacks, and transitions.
- **Parameters:** container; visible = true.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `EntryScreen.png` inspected during verification.

### ToastStack
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createToastStack } from "./packages/CatooWeb/ui/ToastStack/ToastStack.js";`
- **File:** `packages/CatooWeb/ui/ToastStack/ToastStack.js`
- **Description:** Original toast stack with keyed throttling, transitions, timed removal, and disposal.
- **Parameters:** container; show() retains original defaults.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `ToastStack.png` inspected during verification.

### FadeOverlay
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createFadeOverlay } from "./packages/CatooWeb/ui/FadeOverlay/FadeOverlay.js";`
- **File:** `packages/CatooWeb/ui/FadeOverlay/FadeOverlay.js`
- **Description:** Original full-screen fade overlay and opacity transition.
- **Parameters:** container; visible = false.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `FadeOverlay.png` inspected during verification.

### WebGPUGate
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createWebGPUGate } from "./packages/CatooWeb/ui/WebGPUGate/WebGPUGate.js";`
- **File:** `packages/CatooWeb/ui/WebGPUGate/WebGPUGate.js`
- **Description:** Original WebGPU capability check, failure reason, and browser guidance.
- **Parameters:** container; reason = original no-WebGPU message.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `WebGPUGate.png` inspected during verification.

### ErrorOverlay
- **Type:** JavaScript + CSS module
- **Kind:** UI component
- **Domain:** Web
- **Package:** CatooWeb
- **Import:** `import { createErrorOverlay } from "./packages/CatooWeb/ui/ErrorOverlay/ErrorOverlay.js";`
- **File:** `packages/CatooWeb/ui/ErrorOverlay/ErrorOverlay.js`
- **Description:** Original error overlay presentation and append-message behavior.
- **Parameters:** container; visible = false.
- **Dependencies:** None; zero imports and inlined original CSS.
- **Used in:** `make3d-3d-make-onboarding-game` original application.
- **Status:** stable
- **Tags:** ui, make3d, onboarding-game, standalone, procedural, run-tested
- **Last updated:** 2026-12-02
- **Improvement ideas:** Only reusable presentation and local component events are included; application routing/global bindings are excluded. Final preview: run-tested (1 reported frame(s)); screenshot `ErrorOverlay.png` inspected during verification.
