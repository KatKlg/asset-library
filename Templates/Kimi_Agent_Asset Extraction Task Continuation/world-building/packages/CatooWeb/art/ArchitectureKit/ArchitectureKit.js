/**
 * ArchitectureKit — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/ArchitectureKit.js
import * as THREE3 from "three";

// output/app/world/villa/lib.js
import * as THREE from "three";
var geoCache = /* @__PURE__ */ new Map();
function boxGeo(w, h, d, tile = 1) {
  const key = `b${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}_${tile}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const g = new THREE.BoxGeometry(w, h, d);
  if (tile > 0) {
    const uv = g.attributes.uv;
    const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) {
      const [du, dv] = dims[f];
      for (let i = 0; i < 4; i++) {
        const k = f * 4 + i;
        uv.setXY(k, uv.getX(k) * du / tile, uv.getY(k) * dv / tile);
      }
    }
    uv.needsUpdate = true;
  }
  geoCache.set(key, g);
  return g;
}
function box(w, h, d, mat, x = 0, y = 0, z = 0, tile = 1) {
  const m = new THREE.Mesh(boxGeo(w, h, d, tile), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function slab(x0, x1, y0, y1, z0, z1, mat, tile = 1) {
  return box(x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, tile);
}
function wallGroup({ length, height, thickness, openings = [], mat, tile = 1, y0 = 0 }) {
  const g = new THREE.Group();
  const xs = /* @__PURE__ */ new Set([0, length]);
  openings.forEach((o) => {
    xs.add(Math.max(0, o.x0));
    xs.add(Math.min(length, o.x1));
  });
  const X = [...xs].sort((a, b) => a - b);
  for (let i = 0; i < X.length - 1; i++) {
    const a = X[i], b = X[i + 1];
    if (b - a < 1e-4) continue;
    const mid = (a + b) / 2;
    const os = openings.filter((o) => o.x0 <= mid && o.x1 >= mid).sort((p, q) => p.y0 - q.y0);
    let yc = 0;
    for (const o of os) {
      if (o.y0 > yc + 1e-4) g.add(slab(a, b, y0 + yc, y0 + o.y0, -thickness / 2, thickness / 2, mat, tile));
      yc = Math.max(yc, o.y1);
    }
    if (height > yc + 1e-4) g.add(slab(a, b, y0 + yc, y0 + height, -thickness / 2, thickness / 2, mat, tile));
  }
  return g;
}
function placeWall(opts) {
  const g = wallGroup(opts);
  if (opts.axis === "z") {
    g.rotation.y = -Math.PI / 2;
    g.position.set(opts.at, opts.base || 0, opts.from);
  } else {
    g.position.set(opts.from, opts.base || 0, opts.at);
  }
  return g;
}
function frame(w, h, sec, d, mat, tile = 0.5) {
  const g = new THREE.Group();
  g.add(box(w, sec, d, mat, 0, -h / 2 + sec / 2, 0, tile));
  g.add(box(w, sec, d, mat, 0, h / 2 - sec / 2, 0, tile));
  g.add(box(sec, h - sec * 2, d, mat, -w / 2 + sec / 2, 0, 0, tile));
  g.add(box(sec, h - sec * 2, d, mat, w / 2 - sec / 2, 0, 0, tile));
  return g;
}
function glazing({
  w,
  h,
  sec = 0.06,
  depth = 0.09,
  panels = 1,
  transom = null,
  frameMat,
  glassMat,
  tile = 0.4,
  horizontalBars = 0
}) {
  const g = new THREE.Group();
  const f = frame(w, h, sec, depth, frameMat, tile);
  g.add(f);
  const iw = w - sec * 2, ih = h - sec * 2;
  for (let i = 1; i < panels; i++) {
    const x = -iw / 2 + iw / panels * i;
    g.add(box(sec * 0.85, ih, depth * 0.92, frameMat, x, 0, 0, tile));
  }
  if (transom !== null) {
    g.add(box(iw, sec * 0.8, depth * 0.92, frameMat, 0, -h / 2 + transom, 0, tile));
  }
  for (let i = 0; i < horizontalBars; i++) {
    const y = -ih / 2 + ih / (horizontalBars + 1) * (i + 1);
    g.add(box(iw, sec * 0.5, depth * 0.5, frameMat, 0, y, 0, tile));
  }
  const glass = new THREE.Mesh(boxGeo(iw, ih, 0.014, 0), glassMat);
  glass.renderOrder = 3;
  g.add(glass);
  g.userData.glass = glass;
  return g;
}
function railing({ length, height = 1.06, mat, glassMat, style = "glass", postEvery = 1.6 }) {
  const g = new THREE.Group();
  const top = box(length, 0.045, 0.05, mat, length / 2, height, 0, 0.4);
  g.add(top);
  if (style === "glass") {
    const n = Math.max(1, Math.round(length / postEvery));
    for (let i = 0; i <= n; i++) {
      g.add(box(0.05, height, 0.05, mat, length / n * i, height / 2, 0, 0.4));
    }
    const panel = new THREE.Mesh(boxGeo(length - 0.08, height - 0.14, 0.012, 0), glassMat);
    panel.position.set(length / 2, height / 2 - 0.02, 0);
    panel.renderOrder = 3;
    g.add(panel);
  } else {
    g.add(box(length, 0.03, 0.03, mat, length / 2, 0.06, 0, 0.4));
    const n = Math.max(2, Math.round(length / 0.12));
    const geo = boxGeo(0.018, height - 0.06, 0.018, 0.3);
    const inst = new THREE.InstancedMesh(geo, mat, n + 1);
    const m = new THREE.Matrix4();
    for (let i = 0; i <= n; i++) {
      m.makeTranslation(length / n * i, height / 2, 0);
      inst.setMatrixAt(i, m);
    }
    inst.castShadow = inst.receiveShadow = true;
    g.add(inst);
  }
  return g;
}
function stair({ steps, rise, run, width, mat, open = true, dir = -1, treadMat }) {
  const g = new THREE.Group();
  const tm = treadMat || mat;
  for (let i = 0; i < steps; i++) {
    const t = box(width, 0.06, run + 0.03, tm, 0, rise * (i + 1) - 0.03, dir * (run * i + run / 2), 0.6);
    g.add(t);
    if (!open) g.add(box(width, rise - 0.06, 0.04, mat, 0, rise * i + (rise - 0.06) / 2, dir * (run * i) + dir * 0.02, 0.6));
  }
  return g;
}
function softBox(w, h, d, r, mat, seg = 3) {
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position;
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const c = new THREE.Vector3(
      THREE.MathUtils.clamp(v.x, -hw, hw),
      THREE.MathUtils.clamp(v.y, -hh, hh),
      THREE.MathUtils.clamp(v.z, -hd, hd)
    );
    const d2 = v.clone().sub(c);
    if (d2.length() > 1e-6) v.copy(c).add(d2.normalize().multiplyScalar(r));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 16) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function extrude(points, depth, mat, bevel = 0) {
  const s = new THREE.Shape(points.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, steps: 1 });
  g.center();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  return m;
}

// output/app/world/villa/roof.js
import * as THREE2 from "three";
var V = (x, y, z) => new THREE2.Vector3(x, y, z);
function face(out, pts, tile, flip) {
  const n = new THREE2.Vector3().subVectors(pts[1], pts[0]).cross(new THREE2.Vector3().subVectors(pts[2], pts[0])).normalize();
  if (flip) n.negate();
  const up = Math.abs(n.y) > 0.999 ? V(1, 0, 0) : V(0, 1, 0);
  const vAxis = new THREE2.Vector3().crossVectors(n, up).normalize();
  const uAxis = new THREE2.Vector3().crossVectors(vAxis, n).normalize();
  const base = out.pos.length / 3;
  for (const p of pts) {
    out.pos.push(p.x, p.y, p.z);
    out.nrm.push(n.x, n.y, n.z);
    out.uv.push(p.dot(uAxis) / tile, p.dot(vAxis) / tile);
  }
  for (let i = 1; i < pts.length - 1; i++) {
    if (flip) out.idx.push(base, base + i + 1, base + i);
    else out.idx.push(base, base + i, base + i + 1);
  }
}
function mesh(out, mat) {
  const g = new THREE2.BufferGeometry();
  g.setAttribute("position", new THREE2.Float32BufferAttribute(out.pos, 3));
  g.setAttribute("normal", new THREE2.Float32BufferAttribute(out.nrm, 3));
  g.setAttribute("uv", new THREE2.Float32BufferAttribute(out.uv, 2));
  g.setIndex(out.idx);
  const m = new THREE2.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
var bag = () => ({ pos: [], nrm: [], uv: [], idx: [] });
function hipRoof({
  x0,
  x1,
  z0,
  z1,
  eaveY,
  pitch = 0.35,
  thickness = 0.34,
  matTop,
  matSoffit,
  matFascia,
  matRidge,
  tileTop = 0.42,
  tileSoffit = 0.3
}) {
  const g = new THREE2.Group();
  g.name = "hip-roof";
  const d = z1 - z0, zc = (z0 + z1) / 2, xc = (x0 + x1) / 2;
  const rise = d / 2 * Math.tan(pitch);
  const top = eaveY + thickness + rise;
  const eave = eaveY + thickness;
  const ra = Math.min(x0 + d / 2, xc), rb = Math.max(x1 - d / 2, xc);
  const eNW = V(x0, eave, z0), eNE = V(x1, eave, z0);
  const eSE = V(x1, eave, z1), eSW = V(x0, eave, z1);
  const rA = V(ra, top, zc), rB = V(rb, top, zc);
  const planes = [
    [eNE, eNW, rA, rB],
    // 北坡
    [eSW, eSE, rB, rA],
    // 南坡
    [eNW, eSW, rA],
    // 西戗
    [eSE, eNE, rB]
    // 东戗
  ];
  const t = bag();
  for (const p of planes) face(t, p, tileTop, false);
  g.add(mesh(t, matTop));
  const s = bag();
  const drop = (p) => p.map((q) => V(q.x, q.y - thickness, q.z));
  for (const p of planes) face(s, drop(p), tileSoffit, true);
  g.add(mesh(s, matSoffit));
  const f = bag();
  const band = [[eNW, eNE], [eNE, eSE], [eSE, eSW], [eSW, eNW]];
  for (const [a, b] of band) {
    face(f, [
      V(a.x, a.y - thickness, a.z),
      V(b.x, b.y - thickness, b.z),
      V(b.x, b.y, b.z),
      V(a.x, a.y, a.z)
    ], 0.5, false);
  }
  g.add(mesh(f, matFascia));
  if (rb - ra > 0.05) {
    const cap = new THREE2.Mesh(new THREE2.BoxGeometry(rb - ra + 0.5, 0.1, 0.34), matRidge || matFascia);
    cap.position.set((ra + rb) / 2, top + 0.05, zc);
    cap.castShadow = true;
    g.add(cap);
  }
  return g;
}

// .tmp/extract/entries/ArchitectureKit.js
function createArchitectureKit(params = {}) {
  const materials = params.materials ?? {};
  return { boxGeo, box, slab, wallGroup, placeWall, frame, glazing, railing, stair, softBox, cyl, extrude, hipRoof };
}
export {
  createArchitectureKit
};
