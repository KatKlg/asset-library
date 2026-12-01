# Browser-Kimi Template Prompts

The library is organized **by element, not by source app**. A game template
is raw material: the shrine, the ink shader, and the rain effect each become
their own searchable, individually previewable asset. Three prompts for
three jobs:

- **Prompt A** — Kimi web *invents* a new starter template.
- **Prompt B** — *raw export* of an existing gallery template into
  `sources/` (a reference archive, NOT a browsable library asset).
- **Prompt C** — *the main one*: extract ONE named element (e.g. the
  shrine) from an exported source into a standalone, parameterized,
  individually previewable library asset.

For any prompt: copy the code block, fill in the bracketed placeholders,
paste into Kimi on the website. Save files at the paths in their first-line
comments. Registry entries (A and C) go into
`~/.config/agents/assets-library/registry.md`. Then ask the CLI agent to
verify and commit.

Typical flow for a gallery game: **B once** (get the original source onto
disk), then **C repeatedly**, one asset at a time — shrine, ink shader,
mountains, rain, audio — each with its own registry entry and preview.

---

## Prompt A — Generate a new template from scratch

```text
You are generating a starter template for my personal asset library.
I will paste the files you produce straight into the library, so follow
the output format and rules EXACTLY.

TEMPLATE I WANT: [template name, e.g. "macOS Menu Bar App"]
WHAT IT SHOULD DO: [1–3 sentences describing the starting point, e.g.
"a SwiftUI macOS app that lives only in the menu bar, with a popover
window containing a settings form and a glassmorphism style"]

CONTEXT — my library layout (on my machine):
~/.config/agents/assets-library/
├── registry.md            # catalog, markdown entries
├── packages/              # referenceable code packages
│   ├── CatooUI/           # SwiftPM package, macOS 14+, SwiftUI components
│   └── PalDSP/            # CMake C++ audio DSP library
└── templates/             # starter templates — YOUR OUTPUT GOES HERE

RULES FOR THE CODE
1. Complete and runnable as-is. No TODOs, no "add your code here",
   no pseudocode, no omitted sections.
2. Zero third-party dependencies, unless the template's whole point
   requires one (if so, name it explicitly and justify it).
3. Everything customizable lives in ONE obvious place: a `Config.swift`
   / `config.js` / clearly marked CONFIG section at the top of the main
   file — colors, sizes, durations, strings, feature flags.
4. No hardcoded personal names, machine paths, bundle IDs containing
   real identities, or API keys. Use neutral placeholders like
   "com.example.template" ONLY where the platform requires an identifier.
5. Small, clear files with one responsibility each — not one giant file.
   Brief comments only where a technique is non-obvious.
6. Platform specifics:
   - SwiftUI/macOS: include a SwiftPM `Package.swift` (swift-tools 5.9,
     macOS 14 minimum) so it builds with `swift build` and runs with
     `swift run`. No Xcode project files.
   - Web: plain HTML/CSS/JS with ES modules, no build step, no npm;
     must run by opening index.html or a trivial static server.
7. Include a short `README.md` inside the template: what it is, how to
   run it, and the 3–5 most likely things to customize first.

OUTPUT FORMAT (strict)
- One file per fenced code block. The FIRST line inside each block is a
  comment with the exact relative path, e.g.:
    // templates/MenuBarApp/Package.swift
    <!-- templates/WebLanding/index.html -->
- After all file blocks, output ONE final block titled REGISTRY ENTRY
  in exactly this markdown format (it gets appended to registry.md):

### [TemplateName]
- **Type**: Template
- **Kind**: [App | Menu Bar App | Website | CLI | Library | Other]
- **Domain**: [UI | Audio | Web | Other]
- **Package**: templates
- **Import**: N/A — copy as a project starting point
- **File**: `templates/[TemplateName]/` (folder)
- **Description**: [one sentence]
- **Parameters**: [what the Config section exposes]
- **Dependencies**: [e.g. SwiftUI only / none]
- **Used in**: —
- **Status**: stable
- **Tags**: template, scaffold, [3–6 more relevant lowercase tags]
- **Last updated**: [today's date]
- **Improvement ideas**: [1–2 realistic future extensions]

- No extra prose, no explanations outside the code blocks. If something
  is ambiguous, make a sensible choice and state it in one line inside
  the README, not in the chat.
```

---

## Prompt B — Raw export of a gallery template (reference archive)

Use this ONCE per template to get the original source onto disk. The
result is stored in `sources/` and is NOT a browsable library asset —
individual assets get extracted from it afterwards (Prompt C, or the
CLI agent locally). No registry entry needed for the archive itself.

```text
This is an EXPORT job, not a design job. You already have the template
"[exact template name as shown in the gallery]" in your gallery. I want
its ORIGINAL source files, complete and unmodified, as a local reference
archive. Individual assets will be extracted from it later, so fidelity
matters more than presentation.

FIDELITY RULES (these override everything else)
1. Export the template AS IT IS. Never recreate, redesign, simplify,
   "improve", or clean it up. A faithful copy is the only goal.
2. NEVER downgrade the technology: a 3D scene stays 3D (Three.js/WebGL
   with its original shaders and geometry), a React app stays a React
   app, a shader stays GLSL. Do not substitute a 2D version, a static
   mockup, or an approximation of any effect.
3. Keep ALL original dependencies and the build setup exactly as the
   template ships them (e.g. React, Three.js, Vite, lucide-react,
   package.json, lockfile). "Zero dependencies" is NOT a goal here —
   the dependencies are part of the source.
4. Keep the original file structure. Do not merge or split files,
   extract configs, or move values around.
5. Include every asset the template needs: shaders, procedural-art
   modules, audio synthesis, fonts, icons, licenses, styles, and the
   original UI shell.
6. If you cannot access the original source of this template, SAY SO
   and stop. Do not improvise a replacement and present it as the
   original.

COMPLETENESS
- No TODOs, no "rest unchanged", no "// ...same as above", no
  truncation. Every file must be complete.
- If the reply gets long, split it across messages: finish the current
  file, then write "CONTINUE?" and wait for me to say "continue".
  Never summarize remaining files to save space.

OUTPUT FORMAT (strict)
- One file per fenced code block. The FIRST line inside each block is a
  comment with the exact relative path, using a PascalCase folder named
  after the template, e.g.:
    // sources/BronzeRainPilgrim/package.json
    // sources/BronzeRainPilgrim/src/game/engine.js
- Do NOT include build output folders (dist/, .next/, node_modules/) —
  source only.
- Include a README.md: exact run commands + runtime versions, and an
  ASSET MAP: a list of every individually reusable element in this
  template (models, shaders, effects, audio, UI components), each with
  its file + symbol names and one sentence on what it does. This map
  drives the later per-asset extraction, so be thorough and specific.
- No registry entry, no extra prose outside the code blocks.
```

---

## Prompt C — Extract ONE element as a standalone library asset

Use this repeatedly, one asset at a time, after a Prompt B export (or
directly against a gallery template if you don't need the full source).
Example assets: the shrine procedural model, the ink-wash shader, the
rain effect, the synthesized bell sound, a HUD component.

```text
You are extracting ONE reusable asset from an existing template into my
personal asset library. The library is organized BY ELEMENT, not by app:
someone searching "shrine" must find a standalone shrine module with its
own preview, never a whole game.

SOURCE TEMPLATE: [name, e.g. "Bronze Rain Pilgrim"]
ASSET TO EXTRACT: [exactly one element, e.g. "the shrine procedural model"]
SOURCE LOCATION: [file + symbol, from the README's asset map, e.g.
"src/game/world.js — createShrine() and its helpers"]

EXTRACTION RULES
1. Preserve the original algorithm/geometry/shader code faithfully.
   This is an extraction, not a redesign — no simplified stand-ins.
2. Make it STANDALONE: the module must not import anything from the
   source template. Inline any helpers it needs. The only allowed
   import is `three` (and `three/addons/...`) for 3D assets; pure
   JS/Web Audio/CSS assets should have zero imports.
3. Make it PARAMETERIZED like a UI component: export a factory
   `create[AssetName](params = {})` (e.g. returning a THREE.Group,
   a material, a shader object, or an audio function). Every hardcoded
   color, size, count, or intensity a user might want to tweak becomes
   a parameter whose DEFAULT equals the original value.
4. The asset gets its own folder:
   `packages/CatooWeb/<category>/[AssetName]/` where <category> is one
   of: art, shaders, effects, audio, ui.
   containing exactly:
   - `[AssetName].js` — the module, with brief comments on each param.
   - `[AssetName].preview.html` — a STANDALONE preview page that renders
     ONLY this asset on a neutral dark background (centered, framed,
     slowly orbiting camera for 3D; an interactive trigger for audio;
     animated if the asset is animated). Use an import map for `three`
     (`https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js`
     and `.../examples/jsm/` for addons). No other CDNs, no frameworks.
     The preview must work by just opening the file in a browser.
5. Keep it small: if the element has natural sub-parts (e.g. shrine =
   base + roof + lanterns), extract the whole element as one asset and
   list the sub-parts as future candidates in the registry entry's
   improvement ideas. One asset per reply.

OUTPUT FORMAT (strict)
- One file per fenced code block, first line a comment with the exact
  relative path, e.g.:
    // packages/CatooWeb/art/ProceduralShrine/ProceduralShrine.js
    <!-- packages/CatooWeb/art/ProceduralShrine/ProceduralShrine.preview.html -->
- After the file blocks, output ONE final block titled REGISTRY ENTRY
  in exactly this markdown format (appended to registry.md):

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
- **Used in**: — (extracted from [source template name])
- **Status**: stable
- **Tags**: web, [3–6 specific lowercase tags, e.g. threejs, procedural, shrine, architecture, 3d]
- **Last updated**: [today's date]
- **Improvement ideas**: [sub-parts or variants worth extracting later]

- No extra prose outside the code blocks.
```

---

## After you get the reply

1. Save files under `~/.config/agents/assets-library/` at the exact paths
   given (`sources/…` for B, `packages/CatooWeb/…` for C, `templates/…`
   for A). Use a staging folder first if you want to review.
2. Append REGISTRY ENTRY blocks (A, C) to `registry.md`.
3. Tell the CLI agent: "verify the new asset <name> in the asset library"
   — it will run it, check the preview renders, and commit.

### Review checklist

- **C assets especially**: does the preview show ONLY that element,
  with no dependency on the rest of the game? Are the parameters real
  (change a color/size and the preview changes)?
- Are the signature techniques intact (GLSL shaders, procedural
  geometry, audio synthesis) — faithful to the original?
- No `dist/`, `node_modules/`, or other build output committed.
- Registry entry present, with specific searchable tags (a shrine is
  tagged `shrine`, not just `game`).
