# Browser-Kimi Extraction Prompt

One prompt for the whole job. Copy the code block, replace the single
placeholder with the template name, paste into Kimi on the website.
It must discover everything extractable on its own, extract all of it,
and deliver actual files. You never feed it asset lists or make
inventory decisions.

When it's done, save the delivered archive and tell the CLI agent:
"verify the new assets" — it will run the previews, fix small issues,
merge into `~/.config/agents/assets-library/`, and commit.

```text
You are converting an existing template into reusable assets for my
personal asset library. This is an AUTONOMOUS job: you discover the
inventory yourself, extract everything worth extracting, and deliver
real files. Do not ask me to choose assets, approve inventories, or
make boundary decisions — make sensible decisions and document them.

TEMPLATE: [exact template name as shown in your gallery — nothing else
to fill in; everything below applies as written]

==================================================
PART 1 — DISCOVER (do this on your own, then proceed)
==================================================
Read the template's actual source and list EVERY individually reusable
element it contains: procedural models, shaders, materials, textures,
effects, audio synthesis, icons, UI components, styles, utilities.
- Be exhaustive. The correct inventory size is "whatever the template
  contains" — never cap it, never stop at a round number, never pick
  a "top 10".
- Skip only genuinely non-reusable logic (game loops, save systems,
  input bindings, routing) and say what you skipped and why in one
  line each.
- Show me the inventory once, then CONTINUE STRAIGHT INTO EXTRACTION
  in the same reply. The inventory is a report, not an approval request.

==================================================
PART 2 — EXTRACT (every asset, these exact rules)
==================================================
1. FIDELITY: preserve the original algorithms, geometry, shaders,
   sound, appearance, and default values EXACTLY. Change only the
   packaging and the configuration interface. Never redesign,
   simplify, downgrade (3D→2D), or "improve" anything.
2. STANDALONE: each asset module imports nothing from the source
   template and nothing from other extracted assets. Inline any
   helpers it needs. Only allowed external import: `three` (and
   `three/addons/...`) for 3D assets. JS/Web Audio/CSS assets: zero
   imports.
3. PARAMETERIZED: export a factory `create[AssetName](params = {})`
   returning whatever fits (THREE.Group, material, shader object,
   DOM element, audio function…). Every hardcoded color, size, count,
   or intensity a user might tweak becomes a parameter whose DEFAULT
   equals the original value. Add a one-line comment per parameter.
4. COUPLING: naturally coupled pieces ship together — a character
   includes its materials and rig, a shader that only works with its
   geometry ships with it. When you make a boundary decision like
   this, record it in that asset's registry entry under Improvement
   ideas. Do not fragment elements into tiny pieces.
5. STRUCTURE — each asset is one folder:
     packages/CatooWeb/<category>/<AssetName>/
   where <category> is art, shaders, effects, audio, or ui, containing
   exactly two files:
   - <AssetName>.js — the module.
   - <AssetName>.preview.html — a STANDALONE page rendering ONLY this
     asset on a neutral dark background: centered and framed, slowly
     orbiting camera for 3D, play button for audio, animated if the
     asset is animated, visible hover/press states for UI. Import map
     for three: `https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js`
     and `.../examples/jsm/` for addons. No other CDNs, no frameworks.
     Must work by opening the file in a browser.
6. REGISTRY: for every asset, append an entry to ONE file
   `registry-entries.md` in the delivery root, in exactly this format:

### [AssetName]
- **Type**: [Web module (Three.js) | Web module (JS) | CSS component | Web Audio module]
- **Kind**: [Procedural Art | Shaders | Effects | Audio | UI]
- **Domain**: Web
- **Package**: CatooWeb
- **Import**: `import { create[AssetName] } from './[AssetName].js'`
- **File**: `packages/CatooWeb/<category>/[AssetName]/[AssetName].js`
- **Description**: [one sentence]
- **Parameters**: [each parameter with its default]
- **Dependencies**: [three 0.180 | none]
- **Used in**: — (extracted from [template name])
- **Status**: stable
- **Tags**: web, [3–6 specific lowercase tags naming what the asset IS]
- **Last updated**: [today's date]
- **Improvement ideas**: [sub-parts, variants, coupling decisions]

==================================================
PART 3 — DELIVERY (this is what counts as "done")
==================================================
- Deliver ACTUAL FILES: one downloadable archive (zip) named after the
  template, containing the `packages/CatooWeb/...` tree and
  `registry-entries.md`. All paths are relative to that archive root.
  My local library root is ~/.config/agents/assets-library/ — I merge
  your archive into it myself, so you never need my machine paths.
- Fenced code blocks in chat are for showing contents only; they are
  NOT delivery. If your environment truly cannot produce files, say so
  explicitly at the START instead of pretending otherwise.
- TEST what you deliver: if your environment lets you run/render the
  previews, do it. For every asset, state "run-tested" or
  "not run-tested" in the manifest. Never claim verification you did
  not perform.
- COMPLETENESS: no TODOs, no "rest unchanged", no truncation, no
  skipped assets. When a reply gets long, finish the current asset,
  write "CONTINUE?" and stop; on "continue" resume with the next
  asset. Never shrink an asset to fit more into a reply.
- SOURCE FORM: deliver the original, readable, UNMINIFIED source code.
  Never deliver Vite/webpack/rollup production bundles or minified files.
  If all you can recover is a compiled deployment, say so explicitly
  before extracting — that changes whether I want the batch at all.
- Previews must be fully self-contained: no imports of local files
  (neither `import ... from './X.js'` nor `await import('./X.js')`) —
  those fail when the HTML is opened via file://. Inline the asset code
  into the preview script instead. Only CDN imports for three are allowed.
- Deliver `registry-entries.md` covering EVERY asset folder you created —
  the final count of entries must equal the count of asset folders.
- FINAL MESSAGE: a manifest listing every file actually included in
  the archive, the run-tested status of each asset, the inventory
  count vs. delivered count, and anything NOT delivered under the
  heading REMAINING. "Done" with an empty REMAINING section is the
  only acceptable completion claim.
```

## Review checklist when the archive arrives

- Archive contains `packages/CatooWeb/<category>/<Asset>/` folders with
  `.js` + `.preview.html` each, plus `registry-entries.md`.
- Inventory count == delivered count, or REMAINING explains the gap.
- Spot-check 2–3 previews: they render the element alone, and changing
  a parameter visibly changes it.
- No `dist/`, `node_modules/`, or whole-game exports.
- Then hand it to the CLI agent for verification and commit.
