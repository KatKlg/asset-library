#!/usr/bin/env python3
"""Generate index.html — a viewer for the Personal Asset Library.

Reads the registry and asset files from ~/.config/agents/assets-library/
and bakes everything into a single self-contained index.html.

Previews:
- If an asset ships a `preview.html` or `preview.png` next to its files
  in the library, that is used.
- Otherwise a built-in approximate HTML/CSS mock is shown for known assets.

Usage:  python3 generate.py
"""

import base64
import html as html_mod
import json
import re
from pathlib import Path

LIBRARY = Path.home() / ".config" / "agents" / "assets-library"
REGISTRY = LIBRARY / "registry.md"
OUT = Path(__file__).parent / "index.html"

# ---------------------------------------------------------------------------
# Registry parsing
# ---------------------------------------------------------------------------

def parse_registry(text: str) -> list[dict]:
    """Parse registry.md into a list of asset dicts."""
    assets = []
    category = None
    current = None

    def flush():
        if current:
            assets.append(current)

    for line in text.splitlines():
        h2 = re.match(r"^##\s+(.+)", line)
        h3 = re.match(r"^###\s+(.+)", line)
        kv = re.match(r"^-\s+\*\*(.+?)\*\*:\s*(.*)", line)

        if h2:
            flush()
            current = None
            category = h2.group(1).strip()
            continue
        if h3 and category:
            flush()
            current = {"name": h3.group(1).strip(), "category": category, "meta": {}}
            continue
        if kv and current is not None:
            current["meta"][kv.group(1).strip()] = kv.group(2).strip()
    flush()
    return assets


def attach_files(asset: dict) -> None:
    """Read the asset's source files into asset['files']."""
    raw = asset["meta"].get("File", "")
    files = []
    for rel in [p.strip().strip("`") for p in raw.split(",") if p.strip()]:
        path = LIBRARY / rel
        if path.is_file():
            try:
                code = path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                code = "(binary file — cannot preview)"
            files.append({
                "path": rel,
                "name": path.name,
                "ext": path.suffix.lstrip("."),
                "code": code,
                "lines": code.count("\n") + 1,
            })
        else:
            files.append({"path": rel, "name": Path(rel).name, "ext": "",
                          "code": "(file not found in library)", "lines": 0})
    asset["files"] = files


GROUP_TITLES = {
    "swiftui": "SwiftUI",
    "cpp": "C++",
    "web": "Web",
    "templates": "Templates",
    "assets": "Media Assets",
    "CatooUI": "CatooUI · SwiftUI",
    "PalDSP": "PalDSP · C++",
}

SUBGROUP_TITLES = {"dsp": "DSP", "css": "CSS", "ui": "UI", "audio": "Audio"}


def locate(paths: list[str], meta: dict, category: str) -> tuple[str, str]:
    """Derive (group, subgroup) for the sidebar tree.

    Group = Domain (UI, Audio, Web, …); subgroup = Kind (Knobs, Meters, …).
    Falls back to package-derived values when the fields are missing.
    """
    first = paths[0] if paths else ""
    parts = first.split("/")

    package = ""
    if parts and parts[0] == "packages" and len(parts) >= 2:
        package = GROUP_TITLES.get(parts[1], parts[1])
    elif len(parts) > 1:
        package = GROUP_TITLES.get(parts[0], parts[0].title())

    domain = meta.get("Domain", "").strip()
    if not domain:
        domain = "Audio" if ("PalDSP" in package or package == "C++") else ("UI" if package else category)
    kind = meta.get("Kind", "").strip() or package or category
    return domain, kind


def attach_preview(asset: dict) -> None:
    """Attach a visual preview.

    Priority: real rendered previews (previews/<Name>.png / .json, produced by
    preview-harness) > per-folder preview.html/preview.png > built-in mock.
    """
    name = asset["name"]
    real_png = LIBRARY / "previews" / f"{name}.png"
    real_json = LIBRARY / "previews" / f"{name}.json"
    if real_png.is_file():
        b64 = base64.b64encode(real_png.read_bytes()).decode()
        asset["preview"] = {"kind": "img", "real": True,
                            "data": f"data:image/png;base64,{b64}"}
        return
    if real_json.is_file():
        asset["preview"] = {"kind": "plot", "real": True,
                            "data": json.loads(real_json.read_text(encoding="utf-8"))}
        return
    # Convention: generated <Name>.preview.html, then preview.html / preview.png.
    if asset["files"]:
        folder = (LIBRARY / asset["files"][0]["path"]).parent
        generated_html = folder / f"{name}.preview.html"
        if generated_html.is_file():
            asset["preview"] = {"kind": "html", "real": True,
                                "html": generated_html.read_text(encoding="utf-8")}
            return
        html_pv = folder / "preview.html"
        png_pv = folder / "preview.png"
        if html_pv.is_file():
            asset["preview"] = {"kind": "html", "real": False,
                                "html": html_pv.read_text(encoding="utf-8")}
            return
        if png_pv.is_file():
            b64 = base64.b64encode(png_pv.read_bytes()).decode()
            asset["preview"] = {"kind": "img", "real": False,
                                "data": f"data:image/png;base64,{b64}"}
            return
    mock = MOCK_PREVIEWS.get(name)
    asset["preview"] = {"kind": "html", "real": False, "html": mock} if mock else None


def normalize(asset: dict) -> dict:
    meta = asset["meta"]
    tags = [t.strip() for t in meta.get("Tags", "").split(",") if t.strip()]
    group, subgroup = locate([f["path"] for f in asset["files"]], meta, asset["category"])
    return {
        "name": asset["name"],
        "category": asset["category"],
        "group": group,
        "subgroup": subgroup,
        "type": meta.get("Type", ""),
        "description": meta.get("Description", ""),
        "status": meta.get("Status", ""),
        "usedIn": meta.get("Used in", ""),
        "updated": meta.get("Last updated", ""),
        "dependencies": meta.get("Dependencies", ""),
        "package": meta.get("Package", ""),
        "import": meta.get("Import", ""),
        "parameters": meta.get("Parameters", ""),
        "improvements": meta.get("Improvement ideas", ""),
        "tags": tags,
        "files": asset["files"],
        "preview": asset["preview"],
    }


def main() -> None:
    if not REGISTRY.is_file():
        raise SystemExit(f"Registry not found: {REGISTRY}")

    assets = []
    for raw in parse_registry(REGISTRY.read_text(encoding="utf-8")):
        attach_files(raw)
        attach_preview(raw)
        assets.append(normalize(raw))

    data_json = json.dumps(assets, ensure_ascii=False)
    # Prevent "</script>" inside asset code/previews from closing the script tag.
    data_json = data_json.replace("</", "<\\/")
    page = TEMPLATE.replace("/*__DATA__*/", data_json)
    OUT.write_text(page, encoding="utf-8")
    print(f"Wrote {OUT} with {len(assets)} assets.")


# ---------------------------------------------------------------------------
# Built-in approximate previews for known assets (dark pane, HTML/CSS mock)
# ---------------------------------------------------------------------------

_P = "linear-gradient(90deg,#ff2d7a,#a855f7,#3b82f6)"
_BODY = (
    "margin:0;height:100vh;display:flex;align-items:center;justify-content:center;"
    "background:#0b0b10;font-family:-apple-system,system-ui,sans-serif;color:#e8e8f0;"
)

MOCK_PREVIEWS: dict[str, str] = {}

MOCK_PREVIEWS["GlassPanel"] = f"""<body style="{_BODY}">
<div style="width:280px;border-radius:18px;padding:16px;position:relative;
  background:rgba(255,255,255,.05);backdrop-filter:blur(12px);
  border:1px solid rgba(255,255,255,.12);
  box-shadow:0 8px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.08);">
  <div style="position:absolute;inset:-1px;border-radius:19px;padding:1px;pointer-events:none;
    background:{_P};-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
    -webkit-mask-composite:xor;mask-composite:exclude;opacity:.6"></div>
  <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
    <div style="width:16px;height:16px;border-radius:50%;background:{_P}"></div>
    <b style="font-size:13px">Limiter</b>
    <div style="margin-left:auto;width:34px;height:18px;border-radius:9px;background:{_P};position:relative">
      <div style="position:absolute;right:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff"></div>
    </div>
  </div>
  <div style="height:8px;border-radius:4px;background:rgba(255,255,255,.08);margin:8px 0"></div>
  <div style="height:8px;border-radius:4px;background:rgba(255,255,255,.08);margin:8px 0;width:75%"></div>
  <div style="height:8px;border-radius:4px;background:rgba(255,255,255,.08);margin:8px 0;width:55%"></div>
</div></body>"""

MOCK_PREVIEWS["NeonMeter"] = f"""<body style="{_BODY}">
<div style="width:300px">
  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
    <span style="color:#9a9ab0">Output Level</span><b>-6.4 dB</b>
  </div>
  <div style="height:14px;border-radius:7px;background:rgba(255,255,255,.06);
    border:1px solid rgba(255,255,255,.12);overflow:hidden">
    <div style="width:64%;height:100%;border-radius:7px;background:{_P};
      box-shadow:0 0 12px rgba(168,85,247,.6)"></div>
  </div>
</div></body>"""

MOCK_PREVIEWS["Knob"] = f"""<body style="{_BODY}">
<div style="position:relative;width:120px;height:120px">
  <div style="width:120px;height:120px;border-radius:50%;
    background:conic-gradient(from 225deg,#ff2d7a,#a855f7,#3b82f6 0 60%,rgba(255,255,255,.07) 60% 75%,transparent 75%);
    -webkit-mask:radial-gradient(circle,transparent 58%,#000 60%);mask:radial-gradient(circle,transparent 58%,#000 60%)">
  </div>
  <div style="position:absolute;left:79px;top:2px;width:10px;height:10px;border-radius:50%;
    background:#fff;box-shadow:0 0 8px rgba(255,255,255,.8)"></div>
</div>
</body>"""

MOCK_PREVIEWS["GradientSlider"] = f"""<body style="{_BODY}">
<div style="width:320px;position:relative;height:14px">
  <div style="position:absolute;inset:0;border-radius:7px;background:rgba(255,255,255,.06);
    border:1px solid rgba(255,255,255,.12)"></div>
  <div style="position:absolute;left:0;top:0;bottom:0;width:45%;border-radius:7px;background:{_P}"></div>
  <div style="position:absolute;left:45%;top:50%;width:18px;height:18px;border-radius:50%;
    background:#fff;transform:translate(-50%,-50%);box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>
</div></body>"""

MOCK_PREVIEWS["NeonButtonStyles"] = f"""<body style="{_BODY};gap:16px">
<div style="padding:10px 26px;border-radius:999px;background:{_P};font-weight:600;font-size:13px;
  box-shadow:0 4px 18px rgba(168,85,247,.4)">Start</div>
<div style="width:42px;height:42px;border-radius:50%;background:{_P};display:flex;
  align-items:center;justify-content:center;font-size:16px;box-shadow:0 4px 18px rgba(255,45,122,.35)">▶</div>
<div style="width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;
  font-size:16px;backdrop-filter:blur(8px)">⚙</div>
</body>"""

MOCK_PREVIEWS["WindowGlassBackground"] = """<body style="margin:0;height:100vh;overflow:hidden;position:relative;background:#0b0b10">
<div style="position:absolute;inset:0;background:rgba(0,0,0,.065)"></div>
<div style="position:absolute;inset:0;background:rgba(255,255,255,.026);mix-blend-mode:screen"></div>
<div style="position:absolute;inset:0;mix-blend-mode:screen;
  background:linear-gradient(135deg,rgba(0,148,255,.10),rgba(209,59,255,.08),rgba(255,41,122,.07))"></div>
<div style="position:absolute;inset:0;filter:blur(36px);mix-blend-mode:screen;
  background:linear-gradient(135deg,rgba(255,255,255,.085),rgba(255,255,255,.018),transparent)"></div>
<div style="position:absolute;top:0;left:0;right:0;height:1px;background:rgba(255,255,255,.05)"></div>
</body>"""

MOCK_PREVIEWS["Biquad"] = f"""<body style="{_BODY};flex-direction:column;gap:12px">
<canvas id="c" width="380" height="180" style="background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.1);border-radius:12px"></canvas>
<div style="display:flex;gap:8px;font-size:12px">
  <button onclick="draw('lp')">Low-pass</button>
  <button onclick="draw('hp')">High-pass</button>
  <button onclick="draw('peak')">Peaking +6dB</button>
</div>
<script>
const c = document.getElementById('c'), x = c.getContext('2d');
const FS = 48000;
function coeffs(kind) {{
  const f0 = 1000, w0 = 2*Math.PI*f0/FS, Q = 0.707, A = Math.pow(10, 6/40);
  const alpha = Math.sin(w0)/(2*Q), c0 = Math.cos(w0);
  let b0,b1,b2,a0,a1,a2;
  if (kind==='lp') {{ b0=(1-c0)/2; b1=1-c0; b2=b0; }}
  else if (kind==='hp') {{ b0=(1+c0)/2; b1=-(1+c0); b2=b0; }}
  else {{ b0=1+alpha*A; b1=-2*c0; b2=1-alpha*A; }}
  a0=1+alpha; a1=-2*c0; a2=1-alpha;
  return [b0/a0,b1/a0,b2/a0,a1/a0,a2/a0];
}}
function draw(kind) {{
  const [b0,b1,b2,a1,a2] = coeffs(kind);
  x.clearRect(0,0,c.width,c.height);
  x.strokeStyle='rgba(255,255,255,.12)'; x.beginPath();
  x.moveTo(0,c.height/2); x.lineTo(c.width,c.height/2); x.stroke();
  const g = x.createLinearGradient(0,0,c.width,0);
  g.addColorStop(0,'#ff2d7a'); g.addColorStop(.5,'#a855f7'); g.addColorStop(1,'#3b82f6');
  x.strokeStyle=g; x.lineWidth=2; x.beginPath();
  for (let i=0;i<c.width;i++) {{
    const f = 20*Math.pow(20000/20, i/c.width), w = 2*Math.PI*f/FS;
    const cw=Math.cos(w), sw=Math.sin(w), c2=Math.cos(2*w), s2=Math.sin(2*w);
    const re=b0+b1*cw+b2*c2, im=-b1*sw-b2*s2;
    const de=1+a1*cw+a2*c2, di=-a1*sw-a2*s2;
    const mag=Math.sqrt((re*re+im*im)/(de*de+di*di));
    const db=20*Math.log10(mag+1e-9);
    const y=c.height/2 - db/24*(c.height/2-8);
    i ? x.lineTo(i,y) : x.moveTo(i,y);
  }}
  x.stroke();
  x.fillStyle='rgba(255,255,255,.45)'; x.font='10px sans-serif';
  x.fillText('+12 dB',6,14); x.fillText('0 dB',6,c.height/2-4); x.fillText('-12 dB',6,c.height-6);
  x.fillText('20Hz',4,c.height-16); x.fillText('1kHz',c.width/2-12,c.height-16); x.fillText('20kHz',c.width-42,c.height-16);
}}
draw('peak');
</script></body>"""


TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Asset Library</title>
<style>
  :root {
    --bg: #0b0b10;
    --panel: rgba(255,255,255,0.045);
    --panel-border: rgba(255,255,255,0.10);
    --text: #e8e8f0;
    --dim: #9a9ab0;
    --pink: #ff2d7a; --purple: #a855f7; --blue: #3b82f6;
    --grad: linear-gradient(90deg, var(--pink), var(--purple), var(--blue));
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg); color: var(--text);
    font: 14px/1.5 -apple-system, "SF Pro Text", system-ui, sans-serif;
    height: 100vh; overflow: hidden; display: flex; flex-direction: column;
  }
  body::before {
    content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background:
      radial-gradient(600px 400px at 15% 0%, rgba(59,130,246,0.10), transparent 60%),
      radial-gradient(700px 500px at 85% 20%, rgba(168,85,247,0.09), transparent 60%),
      radial-gradient(600px 500px at 50% 100%, rgba(255,45,122,0.07), transparent 60%);
  }
  header {
    padding: 18px 24px; display: flex; align-items: center; gap: 16px;
    border-bottom: 1px solid var(--panel-border); position: relative; z-index: 1;
  }
  h1 {
    font-size: 20px; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap;
    background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  #search {
    margin-left: auto; background: var(--panel); border: 1px solid var(--panel-border);
    color: var(--text); border-radius: 999px; padding: 7px 14px; width: 240px;
    font-size: 13px; outline: none;
  }
  #search:focus { border-color: rgba(168,85,247,0.5); }
  main { display: flex; flex: 1; min-height: 0; position: relative; z-index: 1; }

  /* ---- Sidebar tree ---- */
  #sidebar {
    width: 260px; flex-shrink: 0; overflow-y: auto; padding: 16px 12px;
    border-right: 1px solid var(--panel-border);
  }
  .group > .group-label, .sub-label {
    display: flex; align-items: center; gap: 6px; cursor: pointer; user-select: none;
    padding: 5px 8px; border-radius: 8px; font-weight: 600;
  }
  .group > .group-label { font-size: 13px; }
  .group > .group-label:hover, .sub-label:hover { background: rgba(255,255,255,.05); }
  .caret { font-size: 9px; color: var(--dim); transition: transform .15s; width: 10px; }
  .open > .group-label .caret, .sub.open > .sub-label .caret { transform: rotate(90deg); }
  .group-count { margin-left: auto; font-size: 10px; color: var(--dim);
    background: rgba(255,255,255,.06); border-radius: 999px; padding: 1px 7px; font-weight: 500; }
  .group-children { display: none; margin-left: 12px; }
  .group.open > .group-children { display: block; }
  .sub-label { font-size: 12px; color: var(--dim); font-weight: 500; }
  .sub > .items { display: none; margin-left: 10px; }
  .sub.open > .items { display: block; }
  .item {
    padding: 4px 8px; border-radius: 7px; font-size: 12.5px; cursor: pointer;
    color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .item:hover { background: rgba(255,255,255,.06); }
  .item.active { background: rgba(168,85,247,.16); box-shadow: inset 2px 0 0 var(--purple); }
  .item.hidden, .sub.hidden, .group.hidden { display: none; }

  /* ---- Detail ---- */
  #detail { flex: 1; overflow-y: auto; padding: 24px 32px 48px; }
  .placeholder { color: var(--dim); text-align: center; padding-top: 25vh; }
  .d-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 4px; }
  .d-head h2 { font-size: 22px; letter-spacing: -0.01em; }
  .badge {
    font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em;
    padding: 2px 9px; border-radius: 999px;
    background: linear-gradient(90deg, rgba(255,45,122,.18), rgba(59,130,246,.18));
    border: 1px solid rgba(168,85,247,0.35); color: #d8c8ff;
  }
  .badge.status { background: rgba(0,229,176,.12); border-color: rgba(0,229,176,.35); color: #9ff0d8; }
  .d-sub { color: var(--dim); font-size: 12.5px; margin-bottom: 16px; }
  .d-desc { margin-bottom: 18px; max-width: 70ch; }

  .preview-box {
    border: 1px solid var(--panel-border); border-radius: 14px; overflow: hidden;
    margin-bottom: 18px; background: rgba(0,0,0,.35);
  }
  .preview-box .pv-label {
    font-size: 10.5px; text-transform: uppercase; letter-spacing: .07em; color: var(--dim);
    padding: 7px 12px; border-bottom: 1px solid var(--panel-border);
    display: flex; justify-content: space-between;
  }
  .preview-box iframe { width: 100%; height: 240px; border: 0; display: block; }
  .preview-box img { display: block; margin: 0 auto; max-width: 100%; }
  .preview-box canvas { display: block; margin: 0 auto; }
  .pv-real { color: #7ce8c4; }
  .no-preview {
    padding: 36px; text-align: center; color: var(--dim); font-size: 12.5px;
    border: 1px dashed var(--panel-border); border-radius: 14px; margin-bottom: 18px;
  }

  .meta-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px,1fr));
    gap: 10px 24px; margin-bottom: 20px; }
  .meta-grid dt { font-size: 10.5px; text-transform: uppercase; letter-spacing: .07em; color: var(--dim); }
  .meta-grid dd { font-size: 13px; margin-top: 2px; }

  .code-file { border: 1px solid var(--panel-border); border-radius: 12px; margin-bottom: 10px; overflow: hidden; }
  .code-head {
    display: flex; align-items: center; gap: 10px; padding: 9px 14px; cursor: pointer;
    background: rgba(255,255,255,.03); user-select: none;
  }
  .code-head:hover { background: rgba(255,255,255,.06); }
  .code-head .fname { font: 12.5px Menlo, monospace; }
  .code-head .flines { color: var(--dim); font-size: 11px; }
  .code-head .fpath { color: var(--dim); font: 10.5px Menlo, monospace; margin-left: auto; }
  .copy-btn {
    font-size: 11px; padding: 3px 12px; border-radius: 999px; cursor: pointer;
    border: 1px solid transparent; color: white; background: var(--grad); flex-shrink: 0;
  }
  .copy-btn:active { opacity: .8; }
  .code-body { display: none; }
  .code-file.open .code-body { display: block; }
  .code-file.open .caret { transform: rotate(90deg); }
  pre {
    background: rgba(0,0,0,0.45); padding: 14px 16px; overflow: auto; max-height: 55vh;
    font: 12px/1.55 "SF Mono", Menlo, monospace; white-space: pre;
    border-top: 1px solid var(--panel-border);
  }
  .tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 18px; }
  .tag { font-size: 10.5px; color: var(--dim); background: rgba(255,255,255,0.05);
    border-radius: 999px; padding: 1px 8px; }
</style>
</head>
<body>
<header>
  <h1>Asset Library</h1>
  <input id="search" type="search" placeholder="Search name, tag, description…" autofocus>
</header>
<main>
  <nav id="sidebar"></nav>
  <div id="detail"><div class="placeholder">Select an asset from the library tree</div></div>
</main>
<script>
const ASSETS = /*__DATA__*/;
const sidebarEl = document.getElementById('sidebar');
const detailEl = document.getElementById('detail');
const searchEl = document.getElementById('search');
let selected = null;

function esc(s){ const d = document.createElement('div'); d.textContent = s ?? ''; return d.innerHTML; }

// Build group -> subgroup -> assets tree
function buildTree(items) {
  const tree = {};
  for (const a of items) {
    (tree[a.group] ??= {});
    (tree[a.group][a.subgroup || ''] ??= []).push(a);
  }
  return tree;
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const match = a => !q ||
    a.name.toLowerCase().includes(q) ||
    a.description.toLowerCase().includes(q) ||
    a.tags.some(t => t.toLowerCase().includes(q)) ||
    a.type.toLowerCase().includes(q);
  const tree = buildTree(ASSETS);
  let html = '';
  for (const [group, subs] of Object.entries(tree)) {
    const allInGroup = Object.values(subs).flat();
    const visible = allInGroup.filter(match);
    let inner = '';
    for (const [sub, items] of Object.entries(subs)) {
      const vis = items.filter(match);
      if (!vis.length) continue;
      const links = vis.map(a =>
        `<div class="item ${a===selected?'active':''}" data-name="${esc(a.name)}">${esc(a.name)}</div>`).join('');
      inner += sub
        ? `<div class="sub open"><div class="sub-label"><span class="caret">▶</span>${esc(sub)}</div><div class="items">${links}</div></div>`
        : links;
    }
    html += `<div class="group open ${visible.length?'':'hidden'}">
      <div class="group-label"><span class="caret">▶</span>${esc(group)}
      <span class="group-count">${visible.length}</span></div>
      <div class="group-children">${inner}</div></div>`;
  }
  sidebarEl.innerHTML = html;
  sidebarEl.querySelectorAll('.group-label').forEach(el =>
    el.addEventListener('click', () => el.parentElement.classList.toggle('open')));
  sidebarEl.querySelectorAll('.sub-label').forEach(el =>
    el.addEventListener('click', () => el.parentElement.classList.toggle('open')));
  sidebarEl.querySelectorAll('.item').forEach(el =>
    el.addEventListener('click', () => {
      selected = ASSETS.find(a => a.name === el.dataset.name);
      render(); renderDetail();
    }));
}

function renderDetail() {
  if (!selected) return;
  const a = selected;
  const meta = [
    ['Type', a.type], ['Status', a.status], ['Package', a.package], ['Import', a.import],
    ['Used in', a.usedIn],
    ['Dependencies', a.dependencies], ['Last updated', a.updated],
    ['Parameters', a.parameters], ['Improvement ideas', a.improvements],
  ].filter(([,v]) => v);

  const pvLabel = a.preview?.real
    ? '<span class="pv-real">● rendered from the real asset</span>'
    : '<span>approximate mock</span>';
  let previewHtml;
  if (a.preview?.kind === 'html')
    previewHtml = `<div class="preview-box"><div class="pv-label"><span>Preview</span>${pvLabel}</div>
      <iframe sandbox="allow-scripts" srcdoc="${esc(a.preview.html).replace(/"/g,'&quot;')}"></iframe></div>`;
  else if (a.preview?.kind === 'img')
    previewHtml = `<div class="preview-box"><div class="pv-label"><span>Preview</span>${pvLabel}</div>
      <img src="${a.preview.data}"></div>`;
  else if (a.preview?.kind === 'plot')
    previewHtml = `<div class="preview-box"><div class="pv-label"><span>Preview — measured frequency response</span>${pvLabel}</div>
      <canvas id="plot" width="760" height="260"></canvas></div>`;
  else
    previewHtml = `<div class="no-preview">No preview for this asset yet.</div>`;

  const codeBlocks = a.files.map((f, i) => `
    <div class="code-file" data-i="${i}">
      <div class="code-head">
        <span class="caret">▶</span>
        <span class="fname">${esc(f.name)}</span>
        <span class="flines">${f.lines} lines</span>
        <span class="fpath">${esc(f.path)}</span>
        <button class="copy-btn" data-i="${i}">Copy</button>
      </div>
      <div class="code-body"><pre><code>${esc(f.code)}</code></pre></div>
    </div>`).join('');

  detailEl.innerHTML = `
    <div class="d-head"><h2>${esc(a.name)}</h2>
      <span class="badge">${esc(a.category)}</span>
      ${a.status ? `<span class="badge status">${esc(a.status)}</span>` : ''}</div>
    <div class="d-sub">${esc(a.group)}${a.subgroup ? ' › ' + esc(a.subgroup) : ''}</div>
    <p class="d-desc">${esc(a.description)}</p>
    <div class="tags">${a.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    ${previewHtml}
    <dl class="meta-grid">${meta.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <h3 style="font-size:13px;margin-bottom:8px;color:var(--dim);text-transform:uppercase;letter-spacing:.07em">Source</h3>
    ${codeBlocks}`;

  detailEl.querySelectorAll('.code-head').forEach(h =>
    h.addEventListener('click', e => {
      if (e.target.classList.contains('copy-btn')) return;
      h.parentElement.classList.toggle('open');
    }));
  detailEl.querySelectorAll('.copy-btn').forEach(b =>
    b.addEventListener('click', () => {
      navigator.clipboard.writeText(a.files[+b.dataset.i].code).then(() => {
        b.textContent = 'Copied!'; setTimeout(() => b.textContent = 'Copy', 1200);
      });
    }));

  if (a.preview?.kind === 'plot') drawPlot(a.preview.data);
}

// Plot measured frequency-response data (20 Hz–20 kHz log axis, dB vertical).
function drawPlot(data) {
  const c = document.getElementById('plot');
  if (!c) return;
  const x = c.getContext('2d'), W = c.width, H = c.height, pad = 44;
  const pts = data.points, fMin = 20, fMax = 20000, dbMax = 12, dbMin = -12;
  const fx = f => pad + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * (W - pad - 12);
  const fy = db => 12 + (dbMax - db) / (dbMax - dbMin) * (H - 52);
  x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,.08)'; x.fillStyle = 'rgba(255,255,255,.45)';
  x.font = '11px -apple-system, sans-serif'; x.lineWidth = 1;
  for (const f of [50, 100, 200, 500, 1000, 2000, 5000, 10000]) {
    x.beginPath(); x.moveTo(fx(f), 8); x.lineTo(fx(f), H - 36); x.stroke();
    x.fillText(f >= 1000 ? (f / 1000) + 'k' : String(f), fx(f) - 8, H - 22);
  }
  for (const db of [12, 6, 0, -6, -12]) {
    x.beginPath(); x.moveTo(pad, fy(db)); x.lineTo(W - 12, fy(db)); x.stroke();
    x.fillText((db > 0 ? '+' : '') + db, 8, fy(db) + 4);
  }
  x.strokeStyle = 'rgba(255,255,255,.25)';
  x.beginPath(); x.moveTo(pad, fy(0)); x.lineTo(W - 12, fy(0)); x.stroke();
  const g = x.createLinearGradient(pad, 0, W, 0);
  g.addColorStop(0, '#ff2d7a'); g.addColorStop(.5, '#a855f7'); g.addColorStop(1, '#3b82f6');
  x.strokeStyle = g; x.lineWidth = 2.5; x.beginPath();
  pts.forEach(([f, db], i) => {
    const px = fx(f), py = fy(Math.max(dbMin, Math.min(dbMax, db)));
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  });
  x.stroke();
  x.fillStyle = 'rgba(255,255,255,.6)';
  x.fillText(`${data.kind} @ ${data.f0} Hz, ${data.gainDb > 0 ? '+' : ''}${data.gainDb} dB, Q ${data.q} — measured from compiled Biquad @ ${data.sampleRate / 1000} kHz`, pad, H - 6);
}

searchEl.addEventListener('input', render);
// Deep-link: index.html#Knob opens that asset directly.
const fromHash = ASSETS.find(a => a.name === decodeURIComponent(location.hash.slice(1)));
if (fromHash) { selected = fromHash; renderDetail(); }
render();
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
