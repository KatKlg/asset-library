import json,re,pathlib,datetime,zipfile,hashlib
W=pathlib.Path('/mnt/agents/output/.asset-work');P=W/'package';spec=json.loads((W/'asset-spec.json').read_text());assets=spec['assets']
results={}
for f in (W).glob('test*.log'):
 t=f.read_text(errors='replace')
 if not t.startswith('### Result\n'):continue
 try:rows=json.loads(t.split('### Result\n',1)[1].split('\n### Ran',1)[0])
 except Exception:continue
 for r in rows:
  if r['name'] not in results or f.stat().st_mtime>=results[r['name']][0]:results[r['name']]=(f.stat().st_mtime,r,f.name)
lines=['# CatooWeb registry entries','','Source: `make3d-3d-make-onboarding-game`. Extracted from the recovered deployment source; the preview GLB was not used as the geometry baseline.','','Provenance: the recovered package lacks complete original build metadata, third-party license texts, and attribution. Source/data licensing and redistribution rights are unverified; no CC0, MIT, or other redistribution grant is inferred. Review provenance before redistribution.','','Verification: all 60 final previews were run in Chromium with software WebGPU. Each passed ready/animation checks with no captured page errors, console errors, or failed requests; rendered screenshots were captured and visually reviewed. Static UI previews report one DOM-ready state; animated previews report live frames.','']
for a in assets:
 n=a['name'];cat=a['category'];rel=f'packages/CatooWeb/{cat}/{n}/{n}.js';test=results.get(n,(0,None,None))[1];assert test and test['pass'],(n,test)
 if cat=='ui':typ,kind='JavaScript + CSS module','UI component'
 elif cat=='shaders':typ,kind='WebGPU/TSL JavaScript module','Shader / material system'
 elif cat=='effects':typ,kind='JavaScript module','Animated effect'
 elif n in ('SeededRandom','MeshBuilder','RoadSampler'):typ,kind='JavaScript module','Procedural utility'
 else:typ,kind='WebGPU/TSL JavaScript module','Procedural 3D asset'
 tags=', '.join([cat,'make3d','onboarding-game','standalone','procedural','run-tested'])
 lines += [f'### {n}',f'- **Type:** {typ}',f'- **Kind:** {kind}','- **Domain:** Web','- **Package:** CatooWeb',f'- **Import:** `import {{ create{n} }} from "./{rel}";`',f'- **File:** `{rel}`',f'- **Description:** {a["description"]}',f'- **Parameters:** {a["parameters"]}',f'- **Dependencies:** {a["dependencies"]}','- **Used in:** `make3d-3d-make-onboarding-game` original application.','- **Status:** stable',f'- **Tags:** {tags}','- **Last updated:** 2026-12-02',f'- **Improvement ideas:** {a["improvement"]} Final preview: run-tested ({test["frames"]} reported frame(s)); screenshot `{n}.png` inspected during verification.','']
(P/'registry-entries.md').write_text('\n'.join(lines))
# Structural audit of exactly two files per asset plus the registry.
files=[p for p in P.rglob('*') if p.is_file()];assert len(files)==121,len(files)
assert len(list(P.rglob('*.js')))==60;assert len(list(P.rglob('*.preview.html')))==60
for a in assets:
 n=a['name'];cat=a['category'];d=P/'packages/CatooWeb'/cat/n;js=d/f'{n}.js';html=d/f'{n}.preview.html'
 assert js.exists() and html.exists() and len(list(d.iterdir()))==2
 j=js.read_text();h=html.read_text();wrapper=a['wrapper']
 assert re.search(rf'(?:export )?(?:async )?function create{n}\(params\s*=\s*\{{\}}\)',j) and re.search(rf'export\s*\{{[^}}]*\bcreate{n}\b',j,re.S),n
 assert j.count('/*!')>=wrapper.count('/*!'),n
 assert not re.search(r'^\s*import\s',j,re.M),n
 assert 'fetch("/data/' not in j and "fetch('/data/" not in j,n
 assert h.count('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js')==1,n
 assert h.count('https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/')==1,n
 assert f"import('./{n}.js')" in h and '<link rel="icon" href="data:,">' in h,n
 assert 'window.__assetReady' in h and 'window.__assetError' in h,n
# Registry schema and counts.
r=(P/'registry-entries.md').read_text();assert len(re.findall(r'^### ',r,re.M))==60
for field in ['Type','Kind','Domain','Package','Import','File','Description','Parameters','Dependencies','Used in','Status','Tags','Last updated','Improvement ideas']:assert len(re.findall(rf'^- \*\*{re.escape(field)}:\*\*',r,re.M))==60,field
manifest=[]
for p in sorted(files):manifest.append({'path':p.relative_to(P).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(W/'audit-manifest.json').write_text(json.dumps(manifest,indent=2))
(W/'test-results.json').write_text(json.dumps({n:dict(v[1],log=v[2]) for n,v in results.items() if n in {a['name'] for a in assets}},indent=2))
out=pathlib.Path('/mnt/agents/output/make3d-3d-make-onboarding-game.zip')
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in sorted(files):z.write(p,p.relative_to(P).as_posix())
with zipfile.ZipFile(out) as z:
 assert len(z.namelist())==121;assert all(not x.startswith('/') and '..' not in pathlib.PurePosixPath(x).parts for x in z.namelist());assert z.testzip() is None
print(f'PASS: 60 assets, 120 asset files + registry; archive {out.stat().st_size} bytes; 60 run-tested')
