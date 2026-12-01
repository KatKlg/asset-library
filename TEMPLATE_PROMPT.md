# Browser-Kimi Template Prompts

Two different jobs, two different prompts. Pick the right one:

- **Prompt A** — you want Kimi web to *invent* a new starter template.
- **Prompt B** — you found an existing template in Kimi's gallery and want
  the *original files exported*. (Use this for the gallery game/web/3D
  templates. Prompt A's "minimal, zero-dependency" rules make the model
  redesign those instead of exporting them.)

For either prompt: copy the code block, fill in the bracketed placeholders,
paste into Kimi on the website. Save files at the paths in their first-line
comments, append the registry entry to
`~/.config/agents/assets-library/registry.md`, then ask the CLI agent to
verify and commit.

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

## Prompt B — Extract an existing Kimi gallery template (fidelity mode)

```text
This is an EXPORT job, not a design job. You already have the template
"[exact template name as shown in the gallery]" in your gallery. I want
its ORIGINAL source files, complete and unmodified, so I can run and
reuse it locally in my personal asset library.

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
   the dependencies are part of the asset.
4. Keep the original file structure and file sizes. Do not merge files,
   split files, extract configs, or move values around. Customization
   points go in the README as documentation, not as code changes.
5. Include every asset the template needs: shaders, procedural-art
   modules, audio synthesis, fonts, icons, licenses, styles, and the
   original UI shell.
6. If you cannot access the original source of this template, SAY SO
   and stop. Do not improvise a replacement and present it as the
   original.

COMPLETENESS
- No TODOs, no "rest unchanged", no "// ...same as above", no
  truncation. Every file must be complete and runnable as-is.
- If the reply gets long, split it across messages: finish the current
  file, then write "CONTINUE?" and wait for me to say "continue".
  Never summarize remaining files to save space.

OUTPUT FORMAT (strict)
- One file per fenced code block. The FIRST line inside each block is a
  comment with the exact relative path, using a PascalCase folder named
  after the template, e.g.:
    // templates/BronzeRainPilgrim/package.json
    // templates/BronzeRainPilgrim/src/game/engine.js
- Do NOT include build output folders (dist/, .next/, node_modules/) —
  source only.
- Include a README.md listing: how to run (exact commands and required
  runtime versions), what each source file contains, and the top 5
  customization points (file + symbol names, not code changes).
- After all file blocks, output ONE final block titled REGISTRY ENTRY
  in exactly this markdown format (it gets appended to registry.md):

### [TemplateName]
- **Type**: Template
- **Kind**: [Game | App | Website | 3D Scene | Animation | Other]
- **Domain**: [Web | UI | Audio | Other]
- **Package**: templates
- **Import**: N/A — copy as a project starting point
- **File**: `templates/[TemplateName]/` (folder)
- **Description**: [one sentence describing the ORIGINAL template]
- **Parameters**: [customization points documented in the README]
- **Dependencies**: [full real list, e.g. React 19, Three.js, Vite 7]
- **Used in**: —
- **Status**: stable
- **Tags**: template, scaffold, [3–6 tags: e.g. threejs, shaders, 3d, game, glsl, procedural]
- **Last updated**: [today's date]
- **Improvement ideas**: [1–2 realistic future extensions]

- No extra prose outside the code blocks.
```

---

## After you get the reply

1. Save files under `~/.config/agents/assets-library/templates/<TemplateName>/`
   (or a staging folder first, if you want to review before committing).
2. Append the REGISTRY ENTRY block to `registry.md`.
3. Tell the CLI agent: "verify the new template <name> in the asset library"
   — it will install/build/run it, fix anything small, and commit.

### Review checklist (especially for Prompt B exports)

- Does it actually run? (`npm install && npm run dev`, or `swift run`)
- Are the signature assets present and real (GLSL shaders, 3D geometry,
  audio code) — not placeholders or simplified stand-ins?
- No `dist/`, `node_modules/`, or other build output committed.
- Folder renamed from something like `app 5` to the template's real
  PascalCase name; registry entry present.
