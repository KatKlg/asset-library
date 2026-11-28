# Browser-Kimi Template Prompt

How to use: copy everything inside the code block below, replace the two
bracketed placeholders at the top, and paste it into Kimi on the website —
once per template. Save the reply's files exactly where the paths say, and
paste the registry entry into `~/.config/agents/assets-library/registry.md`.
The CLI agent can then verify, build, and commit with almost no extra work.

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

## After you get the reply

1. Create the folder `~/.config/agents/assets-library/templates/<TemplateName>/`
   and save each file at the path in its first-line comment.
2. Append the REGISTRY ENTRY block to `registry.md`.
3. Tell the CLI agent: "verify the new template <name> in the asset library"
   — it will build/run it, fix anything small, and commit.
