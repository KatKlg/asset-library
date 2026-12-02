# world-building — asset registry

Source: the complete `world-building` website template. Inventory: 25 reusable assets; delivered: 25 assets / 50 asset files. Registry date: 2026-12-02.

The source vendors Three.js r185; previews intentionally use the requested Three.js 0.180.0 package from jsDelivr. Original WebGPU modules retain the official `three/webgpu` and `three/tsl` package entry points because their compute and node-shader APIs do not exist in `three.module.js`. These are official entry points of the same Three.js package, not third-party libraries. No other runtime dependencies or CDNs are used.

Preview overrides, where used to keep a small representative scene readable, do not change factory defaults. Test status: 9 assets run-tested; 16 assets not run-tested because Chromium lost the WebGPU device even on a minimal Three.js control page. Geometry-only villa/ash/wind previews use WebGLRenderer; their source modules still retain the original official Three.js entry points. All other previews remain WebGPU.

## 1. FurnishedVilla

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/FurnishedVilla/`
- **Import:** `import { createFurnishedVilla } from './FurnishedVilla.js'`
- **File:** `packages/CatooWeb/art/FurnishedVilla/FurnishedVilla.js`
- **Description:** Complete procedural two-storey villa with architecture, furniture, materials, interior lights, and day-night controls. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** site={x:0,y:0,z:0,rot:π/2}; scale=1; shadowRange=150; atmosphere=null. Each factory signature is `createFurnishedVilla(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** villa, architecture, furniture, interior, procedural, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 2. VillaFurniture

- **Type:** Three.js
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/VillaFurniture/`
- **Import:** `import { createVillaFurniture } from './VillaFurniture.js'`
- **File:** `packages/CatooWeb/art/VillaFurniture/VillaFurniture.js`
- **Description:** Full room-by-room furniture collection with seating, beds, cabinetry, bathroom fixtures, lamps, plants, and artwork. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** materials=original buildMaterials(); store={lights:[],emissives:[]}; scale=1. Each factory signature is `createVillaFurniture(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three; preview uses matching three/addons/controls/OrbitControls.js.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** furniture, interior, props, villa, procedural, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 3. ArchitectureKit

- **Type:** Three.js
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/ArchitectureKit/`
- **Import:** `import { createArchitectureKit } from './ArchitectureKit.js'`
- **File:** `packages/CatooWeb/art/ArchitectureKit/ArchitectureKit.js`
- **Description:** Reusable architectural builders for textured boxes, true wall openings, frames, glazing, railings, stairs, extrusions, and hip roofs. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** materials={}; builder defaults preserved: railing.height=1.06, railing.postEvery=1.6, railing.style=glass; hipRoof.pitch=0.35, thickness=0.34; softBox.seg=3; cyl.seg=16. Each factory signature is `createArchitectureKit(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three; preview uses matching three/addons/controls/OrbitControls.js.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** architecture, stairs, windows, railing, roof, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 4. VillaTextureSuite

- **Type:** Three.js
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/VillaTextureSuite/`
- **Import:** `import { createVillaTextureSuite } from './VillaTextureSuite.js'`
- **File:** `packages/CatooWeb/art/VillaTextureSuite/VillaTextureSuite.js`
- **Description:** Procedural canvas texture suite covering concrete, timber, stone, plaster, grass, gravel, fabric, marble, artwork, and sky. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** kind='timber'; options={} (original generator defaults); seed=1 for artwork; sunY=0.6; hazeColor='#cfe0ee'. Each factory signature is `createVillaTextureSuite(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three; preview uses matching three/addons/controls/OrbitControls.js.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** textures, canvas, wood, stone, fabric, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 5. AshTree

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/AshTree/`
- **Import:** `import { createAshTree } from './AshTree.js'`
- **File:** `packages/CatooWeb/art/AshTree/AshTree.js`
- **Description:** Seeded recursive ash-tree generator producing merged wood and leaf-card geometry with wind and bark attributes. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** preset=ashMedium (all original species-table values); height=16. Each factory signature is `createAshTree(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/addons/utils/BufferGeometryUtils.js; preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** tree, ash, geometry, seeded, vegetation, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 6. ChibiCharacter

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/ChibiCharacter/`
- **Import:** `import { createChibiCharacter } from './ChibiCharacter.js'`
- **File:** `packages/CatooWeb/art/ChibiCharacter/ChibiCharacter.js`
- **Description:** Seeded chibi character with procedural face atlas, clay materials, skinned body, skeleton, animation clips, and cheer action. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** seed=8460; height=3.1; dna=makeDna(seed); environment=undefined. Each factory signature is `createChibiCharacter(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** character, chibi, rigged, animated, procedural, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 7. WorldHud

- **Type:** DOM / CSS
- **Kind:** UI component
- **Domain:** Procedural world-building / ui
- **Package:** `packages/CatooWeb/ui/WorldHud/`
- **Import:** `import { createWorldHud } from './WorldHud.js'`
- **File:** `packages/CatooWeb/ui/WorldHud/WorldHud.js`
- **Description:** Lightweight fixed-position world title, status readout, and animated interaction prompt. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** title='世界'; subtitle='海洋 · 陆地 · 昼夜天空'; status='启动中…'; prompt=''; showPrompt=false. Each factory signature is `createWorldHud(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** Zero imports; no runtime dependencies.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** hud, overlay, status, controls, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 8. SceneHubCards

- **Type:** DOM / CSS
- **Kind:** UI component
- **Domain:** Procedural world-building / ui
- **Package:** `packages/CatooWeb/ui/SceneHubCards/`
- **Import:** `import { createSceneHubCards } from './SceneHubCards.js'`
- **File:** `packages/CatooWeb/ui/SceneHubCards/SceneHubCards.js`
- **Description:** Responsive dark scene-index cards with the original monospace styling, hover treatment, complete source copy, and disabled forthcoming card. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** title='世界构建 —— 场景'; cards=original four scene-card links plus one forthcoming card. Each factory signature is `createSceneHubCards(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** Zero imports; no runtime dependencies.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** cards, navigation, responsive, hub, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 9. LoadingOverlay

- **Type:** DOM / CSS
- **Kind:** UI component
- **Domain:** Procedural world-building / ui
- **Package:** `packages/CatooWeb/ui/LoadingOverlay/`
- **Import:** `import { createLoadingOverlay } from './LoadingOverlay.js'`
- **File:** `packages/CatooWeb/ui/LoadingOverlay/LoadingOverlay.js`
- **Description:** Original full-screen boot/progress overlay with compositor-only sweep, completion fade, and error presentation. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** title='世界'; stage='正在启动…'; progress=0; error=''. Each factory signature is `createLoadingOverlay(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** Zero imports; no runtime dependencies.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** loading, progress, overlay, animated, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 10. GradientSky

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / shaders
- **Package:** `packages/CatooWeb/shaders/GradientSky/`
- **Import:** `import { createGradientSky } from './GradientSky.js'`
- **File:** `packages/CatooWeb/shaders/GradientSky/GradientSky.js`
- **Description:** Analytic summer sky with zenith/horizon gradient, ground haze, and three-lobe sun response. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** elevation=29; azimuth=215; internal original colors zenith=[0.16,0.34,0.62], horizon=[0.68,0.77,0.85], groundHaze=[0.52,0.58,0.55], sunTint=[1,0.94,0.82]. Each factory signature is `createGradientSky(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** sky, gradient, sun, atmosphere, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 11. GrassWind

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Simulation controller + procedural texture
- **Domain:** Procedural world-building / effects
- **Package:** `packages/CatooWeb/effects/GrassWind/`
- **Import:** `import { createGrassWind } from './GrassWind.js'`
- **File:** `packages/CatooWeb/effects/GrassWind/GrassWind.js`
- **Description:** Shared wind director and seamless four-channel gust texture used by grass and vegetation. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config=original grass config wind values (strength=0.32,speed=0.18,uvScale=0.0135,lull=0.09,gustCoverage=0.6,eddyStrength=0.9,detailedRadius=30,transitionWidth=5,swayAmount=0.055,curveP1=0.003,curveP2=0.85,baseBending=2.5,bendDrop=1.3,bendControlPoint=0.4); size=128; director=new WindDirector(config); gustTexture=makeGustTexture(size). Each factory signature is `createGrassWind(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** run-tested
- **Tags:** wind, gusts, noise, animation, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser preview run-tested in Chromium with WebGL/DOM, hover/press exercised for UI, and visible output inspected.  undefined

## 12. GrassTerrain

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/GrassTerrain/`
- **Import:** `import { createGrassTerrain } from './GrassTerrain.js'`
- **File:** `packages/CatooWeb/art/GrassTerrain/GrassTerrain.js`
- **Description:** Seeded periodic grass heightfield with density/shadow channels and an atmospheric displaced ground mesh. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config=original terrain settings (worldScale=400,heightMax=9,tileSize=130,bladesPerSide=1024) plus original lighting; sky=original GradientSky equivalent. Each factory signature is `createGrassTerrain(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** terrain, heightfield, ground, seeded, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 13. PalmStand

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/PalmStand/`
- **Import:** `import { createPalmStand } from './PalmStand.js'`
- **File:** `packages/CatooWeb/art/PalmStand/PalmStand.js`
- **Description:** Merged procedural coconut palms with bent trunks, pinnate fronds, coconuts, wind sway, flutter, and atmospheric shading. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** palms=[one palm {x:0,h:0,z:0,scale:1,rot:0,lean:0.08,leanDir:0}]; rig=original uniform defaults; windDirector=original WindDirector; atmosphere=neutral compatible adapter; shadow=null; worldScale=2200; source trunkHeight=7, fronds=18, stations=24. Each factory signature is `createPalmStand(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** palm, tree, wind, merged-geometry, vegetation, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 14. AshGrove

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/AshGrove/`
- **Import:** `import { createAshGrove } from './AshGrove.js'`
- **File:** `packages/CatooWeb/art/AshGrove/AshGrove.js`
- **Description:** Instanced multi-variant ash woodland with textured crowns, bark shading, synchronized wind, and crown-anchored drifting leaves. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** trees=three source-compatible default placements; rig=original uniform defaults; windDirector=original WindDirector; atmosphere=neutral compatible adapter; shadow=null; worldScale=2200; leavesPerTree=300; includeLeaves=true; original source variant count=5. Each factory signature is `createAshGrove(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** forest, ash, instanced, leaves, wind, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 15. FlowerMeadow

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/FlowerMeadow/`
- **Import:** `import { createFlowerMeadow } from './FlowerMeadow.js'`
- **File:** `packages/CatooWeb/art/FlowerMeadow/FlowerMeadow.js`
- **Description:** Eight-species instanced flower meadow with petal atlas, seeded patch distribution, wind bending, and contact response. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config={patches:34,perPatch:300,radius:11}; terrain=flat compatible sampler (height=6,density=0.9,shore=100); rig=original uniform defaults; windDirector=original WindDirector; atmosphere=neutral adapter; shadow=null; worldScale=2200; eight original species. Each factory signature is `createFlowerMeadow(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** flowers, meadow, instanced, petals, wind, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 16. SeagullFlock

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/SeagullFlock/`
- **Import:** `import { createSeagullFlock } from './SeagullFlock.js'`
- **File:** `packages/CatooWeb/art/SeagullFlock/SeagullFlock.js`
- **Description:** Merged animated herring-gull flock with shoreline-biased orbit groups, wing deformation, and atmospheric shading. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** terrain=compatible coastal sampler; rig=original uniform defaults; atmosphere=neutral adapter; shadow=null; land=original world land config; opening={eye:{x:0,y:0},dir:{x:1,y:0}}; config={count:52,groups:9}; source gull wingspan=1.24. Each factory signature is `createSeagullFlock(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** seagulls, birds, flock, animated, merged-geometry, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 17. SandMaterial

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural texture + TSL material graph
- **Domain:** Procedural world-building / shaders
- **Package:** `packages/CatooWeb/shaders/SandMaterial/`
- **Import:** `import { createSandMaterial } from './SandMaterial.js'`
- **File:** `packages/CatooWeb/shaders/SandMaterial/SandMaterial.js`
- **Description:** Perlin sand texture with baked analytic derivatives and the original beach albedo, normal, roughness, and facet nodes. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** detailTexture=original 512² generated texture; anisotropy=16; relief octaves=[8,16,32,64,128]; patch octaves=[2,4,8,16]. Each factory signature is `createSandMaterial(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** sand, perlin, material, derivatives, beach, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 18. ShorelineModel

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / shaders
- **Package:** `packages/CatooWeb/shaders/ShorelineModel/`
- **Import:** `import { createShorelineModel } from './ShorelineModel.js'`
- **File:** `packages/CatooWeb/shaders/ShorelineModel/ShorelineModel.js`
- **Description:** Shared still-water-depth swash model providing skewed wave phase, wetness, water lip, fray, and trailing foam. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** detailTexture=original 512² sand detail; time=0; KD=3.1; KT=1.30; DECAY=1.45; foam phase lag=0.85π. Each factory signature is `createShorelineModel(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** shoreline, swash, foam, waves, shader, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 19. HydraulicErosion

- **Type:** Three.js / WebGPU / TSL
- **Kind:** GPU simulation
- **Domain:** Procedural world-building / effects
- **Package:** `packages/CatooWeb/effects/HydraulicErosion/`
- **Import:** `import { createHydraulicErosion } from './HydraulicErosion.js'`
- **File:** `packages/CatooWeb/effects/HydraulicErosion/HydraulicErosion.js`
- **Description:** GPU pipeline-model hydraulic and thermal erosion with flux, water, sediment advection, deposition, and geometric solar shadows. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** res=1024; texel=2200/1024; iters=130; dt=0.03; rain=0.012; evaporation=0.02; capacity=0.6; dissolve=0.3; deposit=0.5; gravity=9.81; thermalRate=0.15; maxVelocity=6; maxErode=0.06; maxDeposit=0.1; shadowSteps=56; shadowGrowth=1.075; shadowStart=2.5. Each factory signature is `createHydraulicErosion(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** erosion, hydraulic, compute, terrain, simulation, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 20. AtmosphereSky

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural sky + atmosphere LUT
- **Domain:** Procedural world-building / shaders
- **Package:** `packages/CatooWeb/shaders/AtmosphereSky/`
- **Import:** `import { createAtmosphereSky } from './AtmosphereSky.js'`
- **File:** `packages/CatooWeb/shaders/AtmosphereSky/AtmosphereSky.js`
- **Description:** Physical Rayleigh/Mie day-night atmosphere with directional LUT, Sun, geometric Moon, stars, Milky Way, clouds, aurora, and water response. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config=complete original sky config; hour=16.9; time.autoPlay=true; time.speed=0.035; sun.maxElevation=62; sun.discRadius=0.9; moon.offsetHours=11; moon.maxElevation=54; moon.angularRadius=1.3; moon.brightness=1; moon.tint=[1,0.87,0.62]; atmosphere.turbidity=2.2; rayleigh=1.15; mieCoefficient=0.0032; mieDirectionalG=0.8; exposure=0.62; sky.intensity=28; sky.haze=1; stars.density=0.984; stars.brightness=1.5; aurora={intensity:1,speed:0.65,seed:19.6,colorBase:#59ff03,colorHigh:#00aaff}; clouds={coverage:0.38,scale:1,speed:1,opacity:0.9}; water.ripple=0.04. Each factory signature is `createAtmosphereSky(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** atmosphere, rayleigh, day-night, stars, aurora, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 21. Aurora

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / effects
- **Package:** `packages/CatooWeb/effects/Aurora/`
- **Import:** `import { createAurora } from './Aurora.js'`
- **File:** `packages/CatooWeb/effects/Aurora/Aurora.js`
- **Description:** Volume-marched aurora curtains baked into a directional LUT for sky and reflection sampling. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config={steps:48,speed:0.65,seed:19.6,intensity:1,colorBase:'#59ff03',colorHigh:'#00aaff'}; level=0; LUT=512×160; source radiance factor=0.05. Each factory signature is `createAurora(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** aurora, volumetric, lut, night, compute, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 22. CalmSea

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / shaders
- **Package:** `packages/CatooWeb/shaders/CalmSea/`
- **Import:** `import { createCalmSea } from './CalmSea.js'`
- **File:** `packages/CatooWeb/shaders/CalmSea/CalmSea.js`
- **Description:** Large analytic mirror sea with distance-damped ripple normals, Fresnel sky reflection, and horizon fading. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** config=original sky config; atmosphere=original atmosphere; hour=16.9; ripple=0.045; planeSize=24000; bodyColor=[0.005,0.010,0.014]. Each factory signature is `createCalmSea(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** water, sea, reflection, fresnel, ripples, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 23. SpectralOcean

- **Type:** Three.js / WebGPU / TSL
- **Kind:** GPU simulation + rendered surface
- **Domain:** Procedural world-building / effects
- **Package:** `packages/CatooWeb/effects/SpectralOcean/`
- **Import:** `import { createSpectralOcean } from './SpectralOcean.js'`
- **File:** `packages/CatooWeb/effects/SpectralOcean/SpectralOcean.js`
- **Description:** Three-cascade JONSWAP/TMA spectral ocean with Stockham IFFT, Jacobian whitecaps, persistent breakers, depth color, caustics, and sky/Moon reflections. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** renderer=required initialized WebGPURenderer; config=complete original ocean config; validate=true; atmosphere=original shared sky; options={}; shoreTexture=undefined; shoreScale=2200; breakers=true when a shore is supplied; sim.size=256; lengthScales=[1000,80,7]; boundaryFactor=6; timeScale=1; waves.g=9.81; depth=500; lambda=1.3; local windSpeed=9/direction=45/fetch=100000; swell windSpeed=14/direction=70/fetch=800000; foam.threshold=0.4/scale=2.5/decay=0.4/life=6/drift=3.2/reach=90; shading.deepColor=0x0a2432/scatterColor=0x2f7d6d/foamColor=0xe9efe6/seabed=0x8a7d64/detail=0.1/sssStrength=0.55/absorb=[0.42,0.085,0.033]/caustics=0.9. Each factory signature is `createSpectralOcean(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** ocean, fft, jonswap, waves, foam, webgpu, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 24. GpuGrass

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / effects
- **Package:** `packages/CatooWeb/effects/GpuGrass/`
- **Import:** `import { createGpuGrass } from './GpuGrass.js'`
- **File:** `packages/CatooWeb/effects/GpuGrass/GpuGrass.js`
- **Description:** GPU-driven million-blade meadow with two compute passes, indirect three-level LOD, culling, thinning, gusts, trampling, and recovery. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** renderer=required initialized WebGPURenderer; config=complete original grass config; sky=original GradientSky; terrain=original GrassTerrain; ground=original matching mesh; windDirector=original GrassWind; gustSize=128; bladesPerSide=1024; count=1048576; tileSize=130; LOD segments=[8,4,2]; bladeHeight=1.75; bladeWidth=0.15; lod.radii=[15,35]; thinning.fullRadius=16/falloffRadius=75/farDensity=0.1/projMin=0.0025/projFull=0.014/hysteresis=0.11; blade.minScale=0.52/maxScale=1.30; trample.radius=0.65/crushedScale=0.15/downRate=50/growthRate=1.2/bendStrength=0.8; all original color and lighting values retained. Each factory signature is `createGpuGrass(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** grass, gpu, indirect-draw, lod, trampling, wind, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

## 25. IslandTerrain

- **Type:** Three.js / WebGPU / TSL
- **Kind:** Procedural scene asset
- **Domain:** Procedural world-building / art
- **Package:** `packages/CatooWeb/art/IslandTerrain/`
- **Import:** `import { createIslandTerrain } from './IslandTerrain.js'`
- **File:** `packages/CatooWeb/art/IslandTerrain/IslandTerrain.js`
- **Description:** Complete eroded island with warped coastline, ridged mountains, deposition, biome blending, beach shading, and solar shadows. Source algorithms, geometry, shaders, textures, animation, appearance, and defaults are retained; packaging supplies only standalone defaults and lifecycle adapters.
- **Parameters:** renderer=required initialized WebGPURenderer; config=original world config; grassConfig=original grass config; skyConfig=original sky config; atmosphere=original atmosphere; onProgress=undefined; terrain resolution=1024; erosion iterations=130; land.worldScale=2200; heightSpan=340; seaFloor=-22; meshSpan=2000; sandTop=3.3; treeLine=190; mesh segments=768; trees.count=160/spacing=6.5/inlandFraction=0.14; grove.count=430/spacing=7.5/leavesPerTree=300; homestead.scale=2.10/plot=[12.5,-9.5,13.5]/shoreRange=[95,300]/shadowRange=150. Each factory signature is `createIslandTerrain(params = {})`; `params.config` / category config objects expose source-tweakable nested constants with source defaults.
- **Dependencies:** three/webgpu; three/tsl (official Three.js 0.180.0 package entry points); preview uses matching OrbitControls.
- **Used in:** `undefined` in the original `world-building` template.
- **Status:** not run-tested
- **Tags:** island, terrain, erosion, biomes, beach, webgpu, world-building, standalone, source-preserving
- **Last updated:** 2026-12-02
- **Improvement ideas:** Browser initialization attempted; not run-tested because the sandbox WebGPU device was lost on a minimal Three.js control page as well as this preview. No successful GPU simulation/render is claimed.  undefined

# Deliberately excluded application logic

- `world/main.js`, `world/index.html`, standalone demo entry points, and `src/mount.jsx`: application composition, render-loop ownership, and framework mounting rather than reusable assets.
- `world/viewpoint.js` and `world/indoors.js`: player input, camera-mode state, collision, and door gameplay tightly coupled to the application session.
- Save/configuration sealing and per-page GUI wiring: application state/control plumbing rather than visual or sonic assets.
- Vendored Three.js, OrbitControls, and lil-gui: third-party dependencies, not template-authored reusable assets.
- Audio: the template contains no audio synthesis or audio files, so there are no audio assets to extract.
