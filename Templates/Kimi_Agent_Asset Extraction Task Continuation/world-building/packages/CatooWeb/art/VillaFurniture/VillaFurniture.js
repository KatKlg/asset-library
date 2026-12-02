/**
 * VillaFurniture — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/VillaFurniture.js
import * as THREE5 from "three";

// output/app/world/villa/furniture.js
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

// output/app/world/villa/textures.js
import * as THREE2 from "three";
var cache = /* @__PURE__ */ new Map();
function cv(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c;
}
function hash(x, y, s) {
  let h = x * 374761393 + y * 668265263 + s * 1442695040;
  h = (h ^ h >> 13) * 1274126177;
  return ((h ^ h >> 16) >>> 0) / 4294967295;
}
function smooth(t) {
  return t * t * (3 - 2 * t);
}
function vnoise(x, y, per, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const m = (v) => (v % per + per) % per;
  const x0 = m(xi), x1 = m(xi + 1), y0 = m(yi), y1 = m(yi + 1);
  const a = hash(x0, y0, s), b = hash(x1, y0, s);
  const c = hash(x0, y1, s), d = hash(x1, y1, s);
  return (a + (b - a) * xf) * (1 - yf) + (c + (d - c) * xf) * yf;
}
function fbm(x, y, oct, per, s, gain = 0.5) {
  let v = 0, a = 0.5, f = 1, norm = 0;
  for (let i = 0; i < oct; i++) {
    v += a * vnoise(x * f, y * f, per * f, s + i * 17);
    norm += a;
    a *= gain;
    f *= 2;
  }
  return v / norm;
}
function normalFromHeight(h, size, strength) {
  const c = cv(size), ctx = c.getContext("2d");
  const img = ctx.createImageData(size, size);
  const at = (x, y) => h[(y + size) % size * size + (x + size) % size];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      let nx = -dx, ny = -dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      img.data[i] = (nx / l * 0.5 + 0.5) * 255;
      img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
      img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}
function tex(canvas, repeat = 1, srgb = false) {
  const t = new THREE2.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE2.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE2.SRGBColorSpace;
  return t;
}
function lerpRGB(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function concrete(opts = {}) {
  const key = "conc" + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const S = 512, boards = opts.boards ?? 12, tint = opts.tint ?? [188, 185, 178];
  const c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  const bh = S / boards;
  for (let y = 0; y < S; y++) {
    const bi = Math.floor(y / bh);
    const inBoard = y % bh / bh;
    const bt = hash(bi, 3, 11) * 0.05 - 0.025;
    for (let x = 0; x < S; x++) {
      let n = fbm(x / 40, y / 40, 5, 13, 7) - 0.5;
      n += (fbm(x / 6, y / 6, 3, 85, 21) - 0.5) * 0.45;
      const grain = fbm(x / 120, y / 4.5, 3, 4, 31 + bi * 5) - 0.5;
      let seam = 0;
      const e = Math.min(inBoard, 1 - inBoard);
      if (e < 0.028) seam = -(1 - e / 0.028);
      let v = 0.8 + n * 0.17 + bt + grain * 0.05 + seam * 0.14;
      const tx = Math.floor(x / (S / 3)), ty = bi;
      if (hash(tx, ty, 91) > 0.93) {
        const cxp = (tx + 0.5) * (S / 3), cyp = (ty + 0.5) * bh;
        const d = Math.hypot(x - cxp, y - cyp);
        if (d < 6) v -= (1 - d / 6) * 0.16;
      }
      v = Math.max(0.05, Math.min(1.1, v));
      h[y * S + x] = v * 0.5 + seam * 0.9 + grain * 0.5;
      const col = lerpRGB([tint[0] * 0.42, tint[1] * 0.42, tint[2] * 0.44], tint, v);
      const i = (y * S + x) * 4;
      img.data[i] = col[0];
      img.data[i + 1] = col[1];
      img.data[i + 2] = col[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rc = cv(S), rx = rc.getContext("2d");
  const rimg = rx.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = 210 + (h[i] - 0.5) * 40;
    rimg.data[i * 4] = rimg.data[i * 4 + 1] = rimg.data[i * 4 + 2] = v;
    rimg.data[i * 4 + 3] = 255;
  }
  rx.putImageData(rimg, 0, 0);
  const out = { map: tex(c, opts.repeat ?? 1, true), normalMap: tex(normalFromHeight(h, S, 0.9), opts.repeat ?? 1), roughnessMap: tex(rc, opts.repeat ?? 1) };
  cache.set(key, out);
  return out;
}
function timber(opts = {}) {
  const key = "tim" + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const S = 512;
  const planks = opts.planks ?? 6;
  const light = opts.light ?? [186, 138, 88];
  const dark = opts.dark ?? [104, 68, 38];
  const gap = opts.gap ?? 0.02;
  const c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  const pw = S / planks;
  for (let x = 0; x < S; x++) {
    const pi = Math.floor(x / pw);
    const inP = x % pw / pw;
    const tone = hash(pi, 5, 43) * 0.3 - 0.15;
    const off = hash(pi, 9, 77) * 400;
    const scale = 0.75 + hash(pi, 13, 55) * 0.6;
    for (let y = 0; y < S; y++) {
      const g1 = fbm(x * 3.2 / 90, (y + off) / 420, 4, 12, 61 + pi);
      const rings = Math.abs(Math.sin((g1 * 4.2 + (y + off) / 62) * scale * Math.PI));
      let v = 0.42 + rings * 0.44 + tone;
      v += (fbm(x / 2.2, (y + off) / 18, 2, 200, 5) - 0.5) * 0.14;
      const kx = (pi + 0.5) * pw, ky = hash(pi, 21, 3) * S;
      const kd = Math.hypot(x - kx, (y - ky) * 0.55);
      if (hash(pi, 31, 8) > 0.62 && kd < 13) v -= (1 - kd / 13) * 0.45;
      let height = v;
      const e = Math.min(inP, 1 - inP);
      if (e < gap) {
        v *= 0.3 + e / gap * 0.5;
        height -= 1.1 * (1 - e / gap);
      }
      v = Math.max(0.03, Math.min(1, v));
      h[y * S + x] = height;
      const col = lerpRGB(dark, light, v);
      const i = (y * S + x) * 4;
      img.data[i] = col[0];
      img.data[i + 1] = col[1];
      img.data[i + 2] = col[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rc = cv(S), rx = rc.getContext("2d");
  const rimg = rx.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = (opts.rough ?? 150) + (0.5 - h[i]) * 70;
    rimg.data[i * 4] = rimg.data[i * 4 + 1] = rimg.data[i * 4 + 2] = Math.max(20, Math.min(250, v));
    rimg.data[i * 4 + 3] = 255;
  }
  rx.putImageData(rimg, 0, 0);
  const rep = opts.repeat ?? 1;
  const out = { map: tex(c, rep, true), normalMap: tex(normalFromHeight(h, S, opts.nstrength ?? 1.1), rep), roughnessMap: tex(rc, rep) };
  cache.set(key, out);
  return out;
}
function stone(opts = {}) {
  const key = "stn" + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const S = 512, rows = opts.rows ?? 4;
  const base = opts.base ?? [196, 182, 160];
  const c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  const rh = S / rows;
  const rowSeeds = [];
  for (let r = 0; r < rows; r++) rowSeeds.push({ off: hash(r, 1, 5) * S, n: 2 + Math.floor(hash(r, 2, 9) * 2) });
  for (let y = 0; y < S; y++) {
    const r = Math.floor(y / rh), inR = y % rh / rh;
    const rs = rowSeeds[r];
    const bw = S / rs.n;
    for (let x = 0; x < S; x++) {
      const bi = Math.floor((x + rs.off) % S / bw);
      const inB = (x + rs.off) % S % bw / bw;
      const bt = hash(bi, r, 27) * 0.16 - 0.08;
      const stri = fbm(x / 70, y / 6, 4, 8, 3 + r * 3);
      let v = 0.72 + bt + (stri - 0.5) * 0.24 + (fbm(x / 26, y / 26, 4, 19, 12) - 0.5) * 0.16;
      v += (fbm(x / 3, y / 3, 2, 170, 12) - 0.5) * 0.07;
      let height = (stri - 0.5) * 0.7 + (fbm(x / 12, y / 12, 4, 42, 19) - 0.5) * 0.5;
      if (fbm(x / 5, y / 5, 2, 100, 77) > 0.72) {
        height -= 0.5;
        v -= 0.05;
      }
      const eB = Math.min(inB, 1 - inB), eR = Math.min(inR, 1 - inR);
      const joint = Math.min(eB * bw, eR * rh);
      if (joint < 2) {
        v *= 0.8;
        height -= 1.1;
      }
      v = Math.max(0.05, Math.min(1.15, v));
      h[y * S + x] = height;
      const warm = hash(bi, r, 61) * 0.1 - 0.03;
      const col = lerpRGB([base[0] * 0.62, base[1] * 0.58, base[2] * 0.54], [base[0] * (1.06 + warm), base[1] * (1.03 + warm * 0.7), base[2] * (0.97 + warm * 0.4)], v);
      const i = (y * S + x) * 4;
      img.data[i] = Math.min(255, col[0]);
      img.data[i + 1] = Math.min(255, col[1]);
      img.data[i + 2] = Math.min(255, col[2]);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rep = opts.repeat ?? 1;
  const out = { map: tex(c, rep, true), normalMap: tex(normalFromHeight(h, S, 1.5), rep) };
  cache.set(key, out);
  return out;
}
function plaster(opts = {}) {
  const key = "pl" + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const S = 512, tint = opts.tint ?? [238, 234, 226];
  const c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const s = fbm(x / 60, y / 42, 4, 9, 4);
    let v = 0.86 + (s - 0.5) * (opts.mottle ?? 0.1) + (fbm(x / 2.4, y / 2.4, 2, 200, 66) - 0.5) * 0.05;
    h[y * S + x] = s * 0.7 + (fbm(x / 4, y / 4, 2, 120, 8) - 0.5) * 0.3;
    const col = [tint[0] * v, tint[1] * v, tint[2] * v];
    const i = (y * S + x) * 4;
    img.data[i] = col[0];
    img.data[i + 1] = col[1];
    img.data[i + 2] = col[2];
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const rep = opts.repeat ?? 1;
  const out = { map: tex(c, rep, true), normalMap: tex(normalFromHeight(h, S, 0.55), rep) };
  cache.set(key, out);
  return out;
}
function grass(opts = {}) {
  if (cache.has("grass")) return cache.get("grass");
  const S = 512, c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const big = fbm(x / 70, y / 70, 4, 7, 2);
    const bands = Math.sin(x / 46) * 0.5 + 0.5;
    const fine = fbm(x / 2, y / 2, 3, 250, 44);
    const clump = fbm(x / 11, y / 11, 3, 46, 17);
    let g = 0.32 + big * 0.32 + bands * 0.045 + clump * 0.22;
    const dry = Math.max(0, fbm(x / 40, y / 40, 3, 13, 91) - 0.62) * 1.6;
    let col = lerpRGB([42, 62, 34], [92, 122, 56], g);
    col = lerpRGB(col, [132, 130, 82], dry);
    col = col.map((v) => v * (0.72 + fine * 0.5));
    h[y * S + x] = fine * 0.8 + clump * 0.4;
    const i = (y * S + x) * 4;
    img.data[i] = col[0];
    img.data[i + 1] = col[1];
    img.data[i + 2] = col[2];
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const out = { map: tex(c, 22, true), normalMap: tex(normalFromHeight(h, S, 0.9), 22) };
  cache.set("grass", out);
  return out;
}
function gravel(opts = {}) {
  if (cache.has("grav")) return cache.get("grav");
  const S = 512, c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  const pts = [];
  let sd = 12345;
  const rr = () => (sd = sd * 1103515245 + 12345 & 2147483647) / 2147483647;
  for (let i = 0; i < 1100; i++) pts.push([rr() * S, rr() * S, 3 + rr() * 6, rr()]);
  const gcell = 64, grid = /* @__PURE__ */ new Map();
  const gk = (a, b) => a + "," + b;
  pts.forEach((p, i) => {
    const a = Math.floor(p[0] / gcell), b = Math.floor(p[1] / gcell);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const k = gk((a + dx + 8) % 8, (b + dy + 8) % 8);
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(i);
    }
  });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const cand = grid.get(gk(Math.floor(x / gcell), Math.floor(y / gcell))) || [];
    let best = 1e9, tone = 0.5;
    for (const i of cand) {
      const p = pts[i];
      let dx = Math.abs(x - p[0]), dy = Math.abs(y - p[1]);
      dx = Math.min(dx, S - dx);
      dy = Math.min(dy, S - dy);
      const d = Math.hypot(dx, dy) / p[2];
      if (d < best) {
        best = d;
        tone = p[3];
      }
    }
    const inside = best < 1 ? Math.sqrt(1 - best * best) : 0;
    let v = 0.34 + inside * 0.45 + tone * 0.22 + (fbm(x / 2, y / 2, 2, 250, 5) - 0.5) * 0.14;
    h[y * S + x] = inside;
    const col = lerpRGB([84, 80, 74], [196, 190, 178], Math.min(1, v));
    const i2 = (y * S + x) * 4;
    img.data[i2] = col[0];
    img.data[i2 + 1] = col[1];
    img.data[i2 + 2] = col[2];
    img.data[i2 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const out = { map: tex(c, 16, true), normalMap: tex(normalFromHeight(h, S, 2.2), 16) };
  cache.set("grav", out);
  return out;
}
function fabric(opts = {}) {
  const key = "fab" + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const S = 256, tint = opts.tint ?? [150, 143, 130];
  const c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const weave = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? 0.975 : 1.02;
    const n = fbm(x / 3, y / 3, 2, 90, 6);
    const v = weave * (0.94 + n * 0.12);
    h[y * S + x] = weave + n * 0.3;
    const i = (y * S + x) * 4;
    img.data[i] = tint[0] * v;
    img.data[i + 1] = tint[1] * v;
    img.data[i + 2] = tint[2] * v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const rep = opts.repeat ?? 4;
  const out = { map: tex(c, rep, true), normalMap: tex(normalFromHeight(h, S, 0.8), rep) };
  cache.set(key, out);
  return out;
}
function marble(opts = {}) {
  if (cache.has("marb")) return cache.get("marb");
  const S = 512, c = cv(S), ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const w = fbm(x / 120, y / 120, 5, 5, 9);
    let v = Math.sin((x / 90 + w * 3.4) * Math.PI * 2) * 0.5 + 0.5;
    v = Math.pow(v, 4);
    const vein = Math.pow(Math.abs(Math.sin((y / 200 + w * 4) * Math.PI * 3)), 22);
    let g = 236 - v * 46 - vein * 60;
    const col = [g, g * 0.995, g * 0.975];
    const i = (y * S + x) * 4;
    img.data[i] = col[0];
    img.data[i + 1] = col[1];
    img.data[i + 2] = col[2];
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const out = { map: tex(c, 1, true) };
  cache.set("marb", out);
  return out;
}
function artwork(seed = 1) {
  const key = "art" + seed;
  if (cache.has(key)) return cache.get(key);
  const S = 256, c = cv(S), ctx = c.getContext("2d");
  const bg = 226 + hash(seed, 1, 3) * 22;
  ctx.fillStyle = `rgb(${bg},${bg - 3},${bg - 9})`;
  ctx.fillRect(0, 0, S, S);
  const pal = [[188, 158, 120], [96, 106, 112], [172, 96, 66], [64, 74, 86], [206, 190, 160], [122, 132, 104]];
  const n = 2 + Math.floor(hash(seed, 2, 7) * 4);
  for (let i = 0; i < n; i++) {
    const col = pal[Math.floor(hash(seed, i + 3, 11) * pal.length)];
    ctx.globalAlpha = 0.24 + hash(seed, i + 9, 13) * 0.5;
    ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
    const x = hash(seed, i + 21, 17) * S, y = hash(seed, i + 31, 19) * S;
    const w = 30 + hash(seed, i + 41, 23) * S * 0.6, h = 30 + hash(seed, i + 51, 29) * S * 0.7;
    if (hash(seed, i + 61, 31) > 0.5) {
      ctx.fillRect(x - w / 2, y - h / 2, w, h);
    } else {
      ctx.beginPath();
      ctx.ellipse(x, y, w / 2, h / 2, hash(seed, i, 3) * 3, 0, 7);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  const t = tex(c, 1, true);
  const out = { map: t };
  cache.set(key, out);
  return out;
}

// output/app/world/villa/furniture.js
var G = 0.03;
var U = 3.69;
function grp(x, y, z, ry = 0) {
  const g = new THREE3.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  return g;
}
function sofa(M, w = 2.6, d = 0.95, arms = true) {
  const g = new THREE3.Group();
  g.add(box(w, 0.09, d, M.blackPaint, 0, 0.13, 0, 0.4));
  const seat = softBox(w - 0.16, 0.24, d - 0.12, 0.07, M.sofa);
  seat.position.set(0, 0.34, 0.03);
  g.add(seat);
  const back = softBox(w - 0.16, 0.52, 0.2, 0.07, M.sofa);
  back.position.set(0, 0.62, -d / 2 + 0.13);
  g.add(back);
  if (arms) {
    [-1, 1].forEach((s) => {
      const a = softBox(0.16, 0.34, d - 0.1, 0.06, M.sofa);
      a.position.set(s * (w / 2 - 0.08), 0.48, 0.02);
      g.add(a);
    });
  }
  const n = Math.max(2, Math.round(w / 0.85));
  for (let i = 0; i < n; i++) {
    const c = softBox(0.44, 0.42, 0.14, 0.06, M.cushion);
    c.position.set(-w / 2 + w / n * (i + 0.5), 0.66, -d / 2 + 0.26);
    c.rotation.x = -0.16;
    g.add(c);
  }
  [-1, 1].forEach((s) => {
    const p = softBox(0.36, 0.36, 0.13, 0.06, M.rug);
    p.position.set(s * (w / 2 - 0.42), 0.55, -d / 2 + 0.34);
    p.rotation.set(-0.35, s * 0.2, s * 0.1);
    g.add(p);
  });
  return g;
}
function armchair(M) {
  const g = new THREE3.Group();
  const seat = softBox(0.66, 0.16, 0.62, 0.05, M.cushion);
  seat.position.y = 0.4;
  g.add(seat);
  const back = softBox(0.66, 0.5, 0.1, 0.05, M.cushion);
  back.position.set(0, 0.68, -0.27);
  back.rotation.x = -0.14;
  g.add(back);
  [-1, 1].forEach((s) => {
    const a = box(0.06, 0.2, 0.56, M.walnut, s * 0.33, 0.5, 0, 0.4);
    g.add(a);
  });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
    const l = cyl(0.018, 0.022, 0.35, M.walnut, a * 0.27, 0.18, b * 0.24, 8);
    l.rotation.set(b * 0.06, 0, -a * 0.06);
    g.add(l);
  });
  return g;
}
function chair(M, tall = 0.86) {
  const g = new THREE3.Group();
  g.add(box(0.44, 0.045, 0.44, M.walnut, 0, 0.44, 0, 0.4));
  const b = box(0.42, tall - 0.5, 0.04, M.walnut, 0, 0.44 + (tall - 0.5) / 2, -0.2, 0.4);
  b.rotation.x = -0.08;
  g.add(b);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) => {
    g.add(cyl(0.016, 0.018, 0.44, M.steelBlack, a * 0.19, 0.22, c * 0.19, 6));
  });
  return g;
}
function stool(M) {
  const g = new THREE3.Group();
  g.add(box(0.36, 0.04, 0.34, M.walnut, 0, 0.66, 0, 0.3));
  g.add(box(0.34, 0.3, 0.035, M.walnut, 0, 0.84, -0.15, 0.3));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) => g.add(cyl(0.013, 0.015, 0.66, M.steelBlack, a * 0.15, 0.33, c * 0.14, 6)));
  return g;
}
function table(M, w, d, h = 0.75, top = null) {
  const g = new THREE3.Group();
  g.add(box(w, 0.045, d, top || M.walnut, 0, h, 0, 1.2));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.06, h - 0.05, 0.06, M.steelBlack, a * (w / 2 - 0.14), (h - 0.05) / 2, b * (d / 2 - 0.12), 0.4)));
  return g;
}
function bed(M, w = 1.8, l = 2.05) {
  const g = new THREE3.Group();
  g.add(box(w + 0.1, 0.22, l + 0.06, M.walnut, 0, 0.2, 0, 1));
  g.add(box(w + 0.14, 0.62, 0.09, M.cushion, 0, 0.62, -l / 2 - 0.03, 0.5));
  const mat = softBox(w, 0.24, l, 0.05, M.bed);
  mat.position.y = 0.43;
  g.add(mat);
  const duvet = softBox(w + 0.07, 0.16, l * 0.68, 0.06, M.bed);
  duvet.position.set(0, 0.53, l * 0.14);
  g.add(duvet);
  const fold = softBox(w + 0.08, 0.07, 0.26, 0.04, M.bed);
  fold.position.set(0, 0.615, l * 0.14 - l * 0.34 + 0.05);
  g.add(fold);
  const np = Math.round(w / 0.75);
  for (let i = 0; i < np; i++) {
    const p = softBox(0.64, 0.17, 0.34, 0.07, M.bed);
    p.position.set(-w / 2 + w / np * (i + 0.5), 0.635, -l / 2 + 0.3);
    p.rotation.x = 0.26;
    g.add(p);
  }
  const throwb = softBox(w * 0.86, 0.05, 0.5, 0.025, M.rug);
  throwb.position.set(0, 0.545, l / 2 - 0.14);
  throwb.rotation.y = 0.015;
  g.add(throwb);
  const drape = softBox(w * 0.86, 0.3, 0.05, 0.025, M.rug);
  drape.position.set(0, 0.4, l / 2 + 0.1);
  g.add(drape);
  return g;
}
function cabinetRun(M, len, h, d, doors = true, handles = true) {
  const g = new THREE3.Group();
  g.add(box(len, h - 0.06, d, M.walnut, 0, (h - 0.06) / 2 + 0.06, 0, 1.1));
  g.add(box(len - 0.06, 0.06, d - 0.06, M.blackPaint, 0, 0.03, 0, 0.4));
  if (doors) {
    const n = Math.max(1, Math.round(len / 0.6));
    for (let i = 0; i < n; i++) {
      const x = -len / 2 + len / n * (i + 0.5);
      g.add(box(len / n - 0.012, h - 0.09, 0.02, M.walnut, x, (h - 0.06) / 2 + 0.06, d / 2 + 0.01, 1.1));
      if (handles) g.add(box(len / n - 0.2, 0.012, 0.02, M.steelBlack, x, h - 0.13, d / 2 + 0.03, 0.2));
    }
  }
  return g;
}
function shelfUnit(M, w, h, d, shelves = 4) {
  const g = new THREE3.Group();
  g.add(box(0.035, h, d, M.walnut, -w / 2, h / 2, 0, 0.9));
  g.add(box(0.035, h, d, M.walnut, w / 2, h / 2, 0, 0.9));
  for (let i = 0; i <= shelves; i++)
    g.add(box(w, 0.032, d, M.walnut, 0, h / shelves * i, 0, 0.9));
  for (let i = 0; i <= shelves - 1; i++) {
    let x = -w / 2 + 0.08;
    while (x < w / 2 - 0.2) {
      const bw = 0.03 + Math.random() * 0.09, bh = 0.17 + Math.random() * 0.08;
      const c = new THREE3.Color().setHSL(0.05 + Math.random() * 0.12, 0.16 + Math.random() * 0.3, 0.28 + Math.random() * 0.45);
      const m = new THREE3.MeshStandardMaterial({ color: c, roughness: 0.85 });
      const b = box(bw, bh, d * 0.68, m, x + bw / 2, h / shelves * i + bh / 2 + 0.02, 0, 0);
      if (Math.random() > 0.85) {
        b.rotation.z = 0.16;
        b.position.y -= 0.01;
      }
      g.add(b);
      x += bw + 6e-3 + Math.random() * 0.07;
    }
  }
  return g;
}
function plant(M, h = 1.3, pot = 0.26) {
  const g = new THREE3.Group();
  g.add(cyl(pot, pot * 0.82, pot * 1.5, M.terracotta, 0, pot * 0.75, 0, 16));
  g.add(cyl(pot * 0.9, pot * 0.9, 0.05, M.plasterDark, 0, pot * 1.46, 0, 14));
  const n = 9 + Math.floor(Math.random() * 4);
  const leafGeo = new THREE3.SphereGeometry(0.125, 7, 5);
  leafGeo.scale(1, 0.16, 1.55);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + Math.random() * 0.6;
    const r = 0.03 + Math.random() * 0.07;
    const len = h * (0.42 + Math.random() * 0.58);
    const tilt = 0.18 + Math.random() * 0.3;
    const dir = new THREE3.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt));
    const base = new THREE3.Vector3(Math.cos(a) * r, pot * 1.5, Math.sin(a) * r);
    const st = cyl(7e-3, 0.011, len, M.greenery, 0, 0, 0, 5);
    st.position.copy(base).add(dir.clone().multiplyScalar(len / 2));
    st.quaternion.setFromUnitVectors(new THREE3.Vector3(0, 1, 0), dir);
    g.add(st);
    const tip = base.clone().add(dir.clone().multiplyScalar(len));
    const nl = 1 + (Math.random() > 0.55 ? 1 : 0);
    for (let j = 0; j < nl; j++) {
      const sc = (0.72 + Math.random() * 0.5) * Math.min(1.35, h);
      const leaf = new THREE3.Mesh(leafGeo, Math.random() > 0.45 ? M.foliage : M.foliage2);
      leaf.scale.setScalar(sc);
      const out = new THREE3.Vector3(Math.cos(a + (j - 0.5) * 0.9), 0.25, Math.sin(a + (j - 0.5) * 0.9)).normalize();
      leaf.position.copy(tip).add(out.clone().multiplyScalar(0.14 * sc)).add(new THREE3.Vector3(0, -0.02, 0));
      leaf.quaternion.setFromUnitVectors(new THREE3.Vector3(0, 0, 1), out);
      leaf.rotateOnAxis(new THREE3.Vector3(0, 0, 1), Math.random() * 3);
      leaf.rotateOnAxis(new THREE3.Vector3(1, 0, 0), -0.25 - Math.random() * 0.3);
      leaf.castShadow = true;
      g.add(leaf);
    }
  }
  return g;
}
function rugMesh(M, w, d) {
  const m = box(w, 0.014, d, M.rug, 0, 7e-3, 0, 1.4);
  m.castShadow = false;
  return m;
}
function lampFloor(M, store) {
  const g = new THREE3.Group();
  g.add(cyl(0.14, 0.16, 0.025, M.steelBlack, 0, 0.012, 0, 14));
  g.add(cyl(0.012, 0.012, 1.5, M.steelBlack, 0, 0.75, 0, 8));
  const sh = new THREE3.Mesh(new THREE3.CylinderGeometry(0.15, 0.19, 0.26, 18, 1, true), M.lampShade);
  sh.position.y = 1.56;
  g.add(sh);
  const b = new THREE3.Mesh(new THREE3.SphereGeometry(0.055, 10, 8), M.lampWarm);
  b.position.y = 1.5;
  g.add(b);
  store.emissives.push(sh, b);
  return g;
}
function tableLamp(M, store, s = 1) {
  const g = new THREE3.Group();
  g.add(cyl(0.05, 0.07, 0.02, M.brass, 0, 0.01, 0, 12));
  g.add(cyl(0.014, 0.014, 0.26 * s, M.brass, 0, 0.14 * s, 0, 8));
  const sh = new THREE3.Mesh(new THREE3.CylinderGeometry(0.1 * s, 0.13 * s, 0.17 * s, 16, 1, true), M.lampShade);
  sh.position.y = 0.34 * s;
  g.add(sh);
  const b = new THREE3.Mesh(new THREE3.SphereGeometry(0.04, 8, 6), M.lampWarm);
  b.position.y = 0.32 * s;
  g.add(b);
  store.emissives.push(sh, b);
  return g;
}
var artSeed = 0;
function art(M, w, h) {
  const g = new THREE3.Group();
  g.add(box(w, h, 0.035, M.blackPaint, 0, 0, 0, 0.6));
  const m = new THREE3.MeshStandardMaterial({ map: artwork(++artSeed).map, roughness: 0.92 });
  g.add(box(w - 0.09, h - 0.09, 0.012, m, 0, 0, 0.026, 0));
  return g;
}
function bowl(M, r = 0.14) {
  const g = new THREE3.Mesh(new THREE3.SphereGeometry(r, 14, 8, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48), M.whitePaint);
  g.position.y = r * 0.5;
  g.castShadow = true;
  return g;
}
function vanity(M, w = 1.6) {
  const g = new THREE3.Group();
  g.add(box(w, 0.5, 0.5, M.walnut, 0, 0.62, 0, 1));
  g.add(box(w + 0.04, 0.045, 0.54, M.marble, 0, 0.89, 0, 1));
  g.add(box(w - 0.1, 0.012, 0.02, M.steelBlack, 0, 0.62, 0.26, 0.2));
  const basin = new THREE3.Mesh(new THREE3.CylinderGeometry(0.19, 0.16, 0.11, 20), M.whitePaint);
  basin.position.set(0, 0.965, 0);
  basin.castShadow = true;
  g.add(basin);
  const tap = cyl(0.011, 0.011, 0.26, M.alu, 0, 1.04, -0.19, 8);
  g.add(tap);
  g.add(box(0.02, 0.012, 0.13, M.alu, 0, 1.16, -0.13, 0.2));
  return g;
}
function wc(M) {
  const g = new THREE3.Group();
  g.add(box(0.36, 1, 0.22, M.marble, 0, 0.5, -0.11, 0.8));
  const p = softBox(0.36, 0.36, 0.56, 0.1, M.whitePaint);
  p.position.set(0, 0.42, 0.2);
  g.add(p);
  g.add(box(0.36, 0.05, 0.5, M.whitePaint, 0, 0.42, 0.22, 0));
  return g;
}
function tub(M) {
  const g = new THREE3.Group();
  const outer = softBox(0.82, 0.56, 1.75, 0.16, M.whitePaint);
  outer.position.y = 0.3;
  g.add(outer);
  const inner = softBox(0.66, 0.4, 1.58, 0.12, M.plasterDark);
  inner.position.y = 0.44;
  g.add(inner);
  const water = box(0.64, 0.02, 1.56, M.water, 0, 0.5, 0, 0);
  g.add(water);
  g.add(cyl(0.012, 0.012, 0.5, M.alu, 0, 0.55, -0.95, 8));
  return g;
}
function shower(M, w, d) {
  const g = new THREE3.Group();
  g.add(box(w, 0.03, d, M.stonePaving, 0, 0.015, 0, 0.9));
  const pane = new THREE3.Mesh(boxGeo(w, 2.1, 0.012, 0), M.glassBalustrade);
  pane.position.set(0, 1.05, d / 2);
  pane.renderOrder = 3;
  g.add(pane);
  g.add(box(w, 0.04, 0.04, M.steelBlack, 0, 2.1, d / 2, 0.4));
  const head = box(0.22, 0.02, 0.22, M.alu, 0, 2.12, -d / 2 + 0.35, 0.2);
  g.add(head);
  g.add(cyl(0.01, 0.01, 0.3, M.alu, 0, 2.12, -d / 2 + 0.2, 6).rotateZ(0));
  return g;
}
function buildFurniture(M, store) {
  const F = new THREE3.Group();
  F.name = "furnishings";
  const up = new THREE3.Group();
  up.name = "furnishings-upper";
  F.add(up);
  const liv = grp(0, G, 0);
  const sf = sofa(M, 2.9, 1);
  sf.position.set(-5.4, 0, -3.3);
  liv.add(sf);
  const sf2 = sofa(M, 2, 0.95, false);
  sf2.position.set(-7.5, 0, -1.5);
  sf2.rotation.y = Math.PI / 2;
  liv.add(sf2);
  liv.add(rugMesh(M, 3.9, 3.2).translateX(-5.5).translateZ(-1.4));
  const ct = table(M, 1.3, 0.66, 0.36);
  ct.position.set(-5.3, 0, -1.35);
  liv.add(ct);
  liv.add(bowl(M, 0.13).translateX(-5.5).translateY(0.4).translateZ(-1.35));
  const bk = box(0.24, 0.05, 0.3, M.paper, -4.95, 0.395, -1.4, 0);
  bk.rotation.y = 0.4;
  liv.add(bk);
  const ac1 = armchair(M);
  ac1.position.set(-4.3, 0, -0.4);
  ac1.rotation.y = Math.PI + 0.5;
  liv.add(ac1);
  const ac2 = armchair(M);
  ac2.position.set(-6.6, 0, 0.1);
  ac2.rotation.y = Math.PI - 0.4;
  liv.add(ac2);
  liv.add(lampFloor(M, store).translateX(-8.1).translateZ(-3.9));
  const sh1 = shelfUnit(M, 1.7, 2.1, 0.32, 5);
  sh1.position.set(-2.05, 0, 1.6);
  sh1.rotation.y = -Math.PI / 2;
  liv.add(sh1);
  const sb = cabinetRun(M, 2.2, 0.55, 0.42);
  sb.position.set(-5, 0, 4.2);
  liv.add(sb);
  liv.add(plant(M, 1.5, 0.3).translateX(-8.25).translateZ(4.35));
  liv.add(plant(M, 0.9, 0.2).translateX(-2.1).translateZ(4.2));
  const a1 = art(M, 1.5, 1.05, 0.07);
  a1.position.set(-8.6, 1.75, -3);
  a1.rotation.y = Math.PI / 2;
  liv.add(a1);
  F.add(liv);
  const hall = grp(0, G, 0);
  const cons = cabinetRun(M, 1.5, 0.72, 0.36, true, true);
  cons.position.set(2.28, 0, -1.4);
  cons.rotation.y = -Math.PI / 2;
  hall.add(cons);
  hall.add(tableLamp(M, store).translateX(2.28).translateY(0.72).translateZ(-1.9));
  const a2 = art(M, 0.9, 1.3, 0.55);
  a2.position.set(2.32, 1.75, -1.2);
  a2.rotation.y = -Math.PI / 2;
  hall.add(a2);
  hall.add(plant(M, 1.1, 0.24).translateX(1.9).translateZ(-4.1));
  const bnc = bench(M, 1.3);
  bnc.position.set(-0.6, 0, -4.28);
  hall.add(bnc);
  F.add(hall);
  const k = grp(0, G, 0);
  const tall = cabinetRun(M, 2.6, 2.35, 0.62);
  tall.position.set(4.2, 0, -4.35);
  k.add(tall);
  const base = cabinetRun(M, 2.4, 0.9, 0.62);
  base.position.set(7.3, 0, -4.35);
  k.add(base);
  k.add(box(2.5, 0.04, 0.66, M.marble, 7.3, 0.92, -4.35, 1.2));
  k.add(box(2.5, 0.5, 0.03, M.marble, 7.3, 1.2, -4.65, 1.2));
  const upper = cabinetRun(M, 2.4, 0.72, 0.36);
  upper.position.set(7.3, 1.55, -4.5);
  k.add(upper);
  const isl = grp(5.9, 0, 1.7);
  isl.add(box(3, 0.86, 1.05, M.walnut, 0, 0.47, 0, 1.1));
  isl.add(box(3.16, 0.055, 1.18, M.marble, 0, 0.92, 0, 1.4));
  isl.add(box(0.44, 0.012, 0.34, M.steelDark, -0.7, 0.945, 0, 0.3));
  isl.add(box(0.34, 8e-3, 0.28, M.alu, 0.6, 0.947, -0.05, 0.3));
  isl.add(cyl(0.014, 0.014, 0.34, M.alu, 0.6, 1.1, -0.3, 8));
  isl.add(bowl(M, 0.12).translateX(0.05).translateY(0.95));
  k.add(isl);
  for (let i = 0; i < 3; i++) {
    const s = stool(M);
    s.position.set(5 + i * 0.9, 0, 2.55);
    s.rotation.y = Math.PI;
    k.add(s);
  }
  const dt = table(M, 2.3, 1, 0.75);
  dt.position.set(6.5, 0, 3.9);
  k.add(dt);
  for (let i = 0; i < 3; i++) {
    const c1 = chair(M);
    c1.position.set(5.7 + i * 0.8, 0, 3.3);
    c1.rotation.y = Math.PI;
    k.add(c1);
    const c2 = chair(M);
    c2.position.set(5.7 + i * 0.8, 0, 4.5);
    k.add(c2);
  }
  k.add(bowl(M, 0.16).translateX(6.5).translateY(0.78).translateZ(3.9));
  k.add(plant(M, 1.2, 0.26).translateX(8.2).translateZ(4.2));
  const ka = art(M, 0.7, 0.95);
  ka.position.set(8.78, 1.7, 1.4);
  ka.rotation.y = -Math.PI / 2;
  k.add(ka);
  F.add(k);
  const pr = grp(0, G, 0);
  const v0 = vanity(M, 1);
  v0.position.set(3.55, 0, 2.95);
  pr.add(v0);
  const mir = box(0.9, 1, 0.02, M.mirror, 3.55, 1.65, 2.74, 0);
  pr.add(mir);
  const w0 = wc(M);
  w0.position.set(4.25, 0, 4.45);
  w0.rotation.y = Math.PI;
  pr.add(w0);
  F.add(pr);
  const ms = grp(0, U, 0);
  const bd = bed(M, 1.9, 2.1);
  bd.position.set(5.2, 0, 2.55);
  ms.add(bd);
  ms.add(rugMesh(M, 3.6, 3).translateX(5.2).translateZ(3.4));
  [3.85, 6.55].forEach((x) => {
    const ns = box(0.5, 0.42, 0.42, M.walnut, x, 0.21, 1.6, 0.8);
    ms.add(ns);
    ms.add(tableLamp(M, store, 0.85).translateX(x).translateY(0.42).translateZ(1.6));
  });
  const bnch = bench(M, 1.5);
  bnch.position.set(5.2, 0, 4.95);
  ms.add(bnch);
  const wr = cabinetRun(M, 3.4, 2.4, 0.6);
  wr.position.set(3.6, 0, 2.05);
  wr.rotation.y = Math.PI / 2;
  wr.position.set(2.1, 0, 3.6);
  ms.add(wr);
  const ac3 = armchair(M);
  ac3.position.set(7.9, 0, 5.7);
  ac3.rotation.y = -2.3;
  ms.add(ac3);
  ms.add(plant(M, 1.3, 0.26).translateX(8.2).translateZ(2));
  const a3 = art(M, 1.6, 0.9, 0.1);
  a3.position.set(5.2, 1.55, 1.2);
  ms.add(a3);
  up.add(ms);
  const es = grp(0, U, 0);
  const tb = tub(M);
  tb.position.set(7.9, 0, -3);
  es.add(tb);
  const v1 = vanity(M, 1.9);
  v1.position.set(4.4, 0, 0.55);
  v1.rotation.y = Math.PI;
  es.add(v1);
  es.add(box(1.7, 1.1, 0.02, M.mirror, 4.4, 1.65, 0.79, 0));
  const sw = shower(M, 1.5, 1.5);
  sw.position.set(2.7, 0, -4);
  es.add(sw);
  const w1 = wc(M);
  w1.position.set(2.15, 0, -1.55);
  w1.rotation.y = Math.PI / 2;
  es.add(w1);
  es.add(plant(M, 0.8, 0.18).translateX(8.2).translateZ(-0.4));
  up.add(es);
  const b2 = grp(0, U, 0);
  const bd2 = bed(M, 1.6, 2);
  bd2.position.set(-3.9, 0, 3.9);
  b2.add(bd2);
  b2.add(rugMesh(M, 3, 2.4).translateX(-3.9).translateZ(4.6));
  b2.add(box(0.44, 0.4, 0.4, M.walnut, -2.8, 0.2, 3.05, 0.8));
  b2.add(tableLamp(M, store, 0.8).translateX(-2.8).translateY(0.4).translateZ(3.05));
  const wr2 = cabinetRun(M, 2.2, 2.2, 0.58);
  wr2.position.set(-1.4, 0, 5.4);
  wr2.rotation.y = -Math.PI / 2;
  b2.add(wr2);
  const ac4 = armchair(M);
  ac4.position.set(-5, 0, 6.1);
  ac4.rotation.y = 0.5;
  b2.add(ac4);
  const dsk = table(M, 1.2, 0.55, 0.73);
  dsk.position.set(-5, 0, 2.95);
  b2.add(dsk);
  const cu2 = curtainPanel(M, 1.15, 2.42);
  cu2.position.set(-5.15, 1.24, 6.58);
  b2.add(cu2);
  b2.add(box(4.3, 0.05, 0.05, M.steelBlack, -3.6, 2.5, 6.6, 0.4));
  up.add(b2);
  const b3 = grp(0, U, 0);
  const bd3 = bed(M, 1.4, 2);
  bd3.position.set(-4.4, 0, 1.2);
  bd3.rotation.y = Math.PI;
  up.add(bd3.translateY(U));
  b3.add(rugMesh(M, 2.4, 2).translateX(-4.4).translateZ(0.4));
  const dsk2 = table(M, 1.4, 0.6, 0.73);
  dsk2.position.set(-3.6, 0, -1.05);
  b3.add(dsk2);
  const c3 = chair(M);
  c3.position.set(-3.6, 0, -0.35);
  c3.rotation.y = Math.PI;
  b3.add(c3);
  b3.add(shelfUnit(M, 1, 1.2, 0.28, 3).translateX(-1.7).translateZ(-0.6));
  b3.add(tableLamp(M, store, 0.8).translateX(-3.1).translateY(0.75).translateZ(-1.15));
  up.add(b3);
  const b4 = grp(0, U, 0);
  const v2 = vanity(M, 1.2);
  v2.position.set(-4.9, 0, -2.75);
  v2.rotation.y = Math.PI;
  b4.add(v2);
  b4.add(box(1, 1, 0.02, M.mirror, -4.9, 1.6, -2.51, 0));
  const sw2 = shower(M, 1.3, 1.3);
  sw2.position.set(-1.85, 0, -4.1);
  b4.add(sw2);
  const w2 = wc(M);
  w2.position.set(-2.2, 0, -3);
  w2.rotation.y = -Math.PI / 2;
  b4.add(w2);
  up.add(b4);
  const ld = grp(0, U, 0);
  const ac5 = armchair(M);
  ac5.position.set(0.9, 0, 5.9);
  ac5.rotation.y = -0.7;
  ld.add(ac5);
  ld.add(shelfUnit(M, 1.5, 1.5, 0.28, 4).translateX(0.4).translateZ(4.75).rotateY(Math.PI));
  ld.add(plant(M, 1.15, 0.22).translateX(1.3).translateZ(4.9));
  up.add(ld);
  const rt = grp(0, 3.71, 0);
  for (let i = 0; i < 2; i++) {
    const lg = lounger(M);
    lg.position.set(-7.4, 0, -2.4 + i * 2);
    lg.rotation.y = -Math.PI / 2 + 0.06;
    rt.add(lg);
  }
  rt.add(box(0.5, 0.36, 0.5, M.deck, -8.2, 0.18, -1.4, 0.5));
  rt.add(planterBox(M, 2.4, 0.5));
  const pbx = planterBox(M, 2, 0.45);
  pbx.position.set(-7.4, 0, 3.5);
  rt.add(pbx);
  store.roofTerraceFurniture = rt;
  F.add(rt);
  const tr = grp(0, 0, 0);
  const odt = table(M, 2.6, 1.1, 0.75, M.deck);
  odt.position.set(4.6, 0, 6.5);
  tr.add(odt);
  for (let i = 0; i < 3; i++) {
    const c1 = chair(M);
    c1.position.set(3.85 + i * 0.78, 0, 5.85);
    c1.rotation.y = Math.PI;
    tr.add(c1);
    const c2 = chair(M);
    c2.position.set(3.85 + i * 0.78, 0, 7.15);
    tr.add(c2);
  }
  const os = sofa(M, 2.4, 0.95, false);
  os.position.set(-5.6, 0, 6.35);
  tr.add(os);
  const os2 = sofa(M, 1.7, 0.9, false);
  os2.position.set(-7.9, 0, 7.8);
  os2.rotation.y = Math.PI / 2;
  tr.add(os2);
  const oct = table(M, 1.1, 0.7, 0.34, M.stonePaving);
  oct.position.set(-5.7, 0, 8);
  tr.add(oct);
  tr.add(bowl(M, 0.14).translateX(-5.7).translateY(0.38).translateZ(8));
  for (let i = 0; i < 2; i++) {
    const lg = lounger(M);
    lg.position.set(-4.9 + i * 1.7, 0, 10.2);
    lg.rotation.y = Math.PI;
    tr.add(lg);
  }
  const pl1 = planterBox(M, 3, 0.55);
  pl1.position.set(1, 0, 10.6);
  tr.add(pl1);
  const pl2 = planterBox(M, 2.2, 0.55);
  pl2.position.set(8, 0, 8.4);
  pl2.rotation.y = Math.PI / 2;
  tr.add(pl2);
  tr.add(plant(M, 1.3, 0.3).translateX(2.3).translateZ(5.8));
  F.add(tr);
  store.upperFurniture = up;
  return F;
}
function bench(M, w) {
  const g = new THREE3.Group();
  const c = softBox(w, 0.13, 0.42, 0.05, M.cushion);
  c.position.y = 0.42;
  g.add(c);
  [-1, 1].forEach((s) => {
    g.add(box(0.045, 0.36, 0.38, M.walnut, s * (w / 2 - 0.06), 0.18, 0, 0.4));
  });
  g.add(box(w - 0.2, 0.035, 0.05, M.walnut, 0, 0.12, 0, 0.4));
  return g;
}
function curtainPanel(M, w, h, folds = 7) {
  const g = new THREE3.PlaneGeometry(w, h, folds * 4, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, Math.sin(x / w * Math.PI * 2 * folds) * 0.045);
  }
  g.computeVertexNormals();
  const m = new THREE3.Mesh(g, M.curtain);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function lounger(M) {
  const g = new THREE3.Group();
  g.add(box(0.66, 0.1, 1.95, M.deck, 0, 0.3, 0, 0.9));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.05, 0.26, 0.05, M.deck, a * 0.28, 0.14, b * 0.85, 0.4)));
  const cush = softBox(0.62, 0.1, 1.3, 0.04, M.bed);
  cush.position.set(0, 0.4, 0.3);
  g.add(cush);
  const bk = softBox(0.62, 0.09, 0.72, 0.04, M.bed);
  bk.position.set(0, 0.56, -0.62);
  bk.rotation.x = -0.55;
  g.add(bk);
  return g;
}
function planterBox(M, len, h) {
  const g = new THREE3.Group();
  g.add(box(len, h, 0.55, M.concreteDark, 0, h / 2, 0, 1.2));
  g.add(box(len - 0.12, 0.08, 0.44, M.plasterDark, 0, h - 0.02, 0, 0.6));
  const n = Math.round(len / 0.34);
  for (let i = 0; i < n; i++) {
    const s = new THREE3.Mesh(new THREE3.IcosahedronGeometry(0.2 + Math.random() * 0.11, 0), Math.random() > 0.5 ? M.foliage : M.foliageDark);
    s.position.set(-len / 2 + len / n * (i + 0.5) + (Math.random() - 0.5) * 0.1, h + 0.12 + Math.random() * 0.1, (Math.random() - 0.5) * 0.22);
    s.scale.y = 0.8;
    s.castShadow = true;
    g.add(s);
    if (Math.random() > 0.5) {
      const gr = new THREE3.Mesh(new THREE3.ConeGeometry(0.05, 0.55, 4), M.foliage2);
      gr.position.copy(s.position).add(new THREE3.Vector3(0.1, 0.22, 0.05));
      gr.rotation.z = (Math.random() - 0.5) * 0.5;
      g.add(gr);
    }
  }
  return g;
}

// output/app/world/villa/materials.js
import * as THREE4 from "three";
function set(o, rep) {
  const out = {};
  for (const k in o) {
    const t = o[k].clone();
    t.needsUpdate = true;
    t.repeat.set(rep, rep);
    out[k] = t;
  }
  return out;
}
function buildMaterials() {
  const M = {};
  const cA = concrete({ boards: 12, tint: [214, 208, 195] });
  M.concrete = new THREE4.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.92, metalness: 0, color: 16777215 });
  M.concreteSoffit = new THREE4.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.94, color: 15921388 });
  const cB = concrete({ boards: 6, tint: [206, 199, 184] });
  M.concretePaving = new THREE4.MeshStandardMaterial({ ...set(cB, 1), roughness: 0.88, color: 15789024 });
  M.concreteDark = new THREE4.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.9, color: 8222313 });
  const p = plaster({ tint: [240, 236, 228] });
  M.plaster = new THREE4.MeshStandardMaterial({ ...set(p, 1), roughness: 0.96 });
  M.ceiling = new THREE4.MeshStandardMaterial({ ...set(p, 1), roughness: 0.98, color: 16184559 });
  const p2 = plaster({ tint: [96, 92, 86], mottle: 0.16 });
  M.plasterDark = new THREE4.MeshStandardMaterial({ ...set(p2, 1), roughness: 0.9 });
  const clad = timber({ planks: 14, light: [186, 158, 122], dark: [140, 112, 82], gap: 0.035, rough: 165 });
  M.cladding = new THREE4.MeshStandardMaterial({ ...set(clad, 1), roughness: 0.78 });
  const cd = timber({ planks: 4, light: [232, 226, 212], dark: [206, 199, 185], gap: 0.03, rough: 210, nstrength: 0.55 });
  M.claddingDark = new THREE4.MeshStandardMaterial({ ...set(cd, 1), roughness: 0.93 });
  const bat = timber({ planks: 1, light: [162, 148, 130], dark: [116, 104, 90], gap: 0, rough: 150, nstrength: 0.4 });
  M.batten = new THREE4.MeshStandardMaterial({ ...set(bat, 1), roughness: 0.78 });
  const rb = timber({ planks: 16, light: [96, 100, 92], dark: [58, 62, 58], gap: 0.05, rough: 195, nstrength: 0.8 });
  M.roofBoard = new THREE4.MeshStandardMaterial({ ...set(rb, 1), roughness: 0.9 });
  const fa = timber({ planks: 2, light: [74, 66, 56], dark: [46, 40, 34], gap: 0.02, rough: 190, nstrength: 0.6 });
  M.fascia = new THREE4.MeshStandardMaterial({ ...set(fa, 1), roughness: 0.85 });
  const pt = timber({ planks: 2, light: [118, 92, 68], dark: [76, 58, 42], gap: 0.012, rough: 140, nstrength: 0.5 });
  M.postTimber = new THREE4.MeshStandardMaterial({ ...set(pt, 1), roughness: 0.7 });
  const floor = timber({ planks: 5, light: [198, 164, 122], dark: [158, 120, 80], gap: 0.014, rough: 96, nstrength: 0.5 });
  M.oakFloor = new THREE4.MeshStandardMaterial({ ...set(floor, 1), roughness: 0.66, metalness: 0 });
  const deck = timber({ planks: 7, light: [158, 132, 104], dark: [110, 88, 66], gap: 0.05, rough: 185 });
  M.deck = new THREE4.MeshStandardMaterial({ ...set(deck, 1), roughness: 0.82 });
  const wal = timber({ planks: 3, light: [136, 94, 60], dark: [92, 58, 34], gap: 0.01, rough: 110, nstrength: 0.45 });
  M.walnut = new THREE4.MeshStandardMaterial({ ...set(wal, 1), roughness: 0.45 });
  const st = stone({ rows: 4, base: [200, 186, 162] });
  M.stone = new THREE4.MeshStandardMaterial({ ...set(st, 1), roughness: 0.86 });
  M.stone.map.repeat.set(0.62, 0.62);
  M.stone.normalMap.repeat.set(0.62, 0.62);
  const st2 = stone({ rows: 2, base: [196, 190, 176] });
  M.stonePaving = new THREE4.MeshStandardMaterial({ ...set(st2, 1), roughness: 0.8 });
  M.marble = new THREE4.MeshStandardMaterial({ ...set(marble(), 1), roughness: 0.24, metalness: 0.02 });
  const gr = grass();
  M.grass = new THREE4.MeshStandardMaterial({ map: gr.map.clone(), normalMap: gr.normalMap.clone(), roughness: 0.95 });
  M.grass.map.repeat.set(26, 26);
  M.grass.normalMap.repeat.set(26, 26);
  const gv = gravel();
  M.gravel = new THREE4.MeshStandardMaterial({ map: gv.map.clone(), normalMap: gv.normalMap.clone(), roughness: 0.95 });
  M.gravel.map.repeat.set(9, 9);
  M.gravel.normalMap.repeat.set(9, 9);
  M.steelDark = new THREE4.MeshStandardMaterial({ color: 3813672, roughness: 0.46, metalness: 0.8 });
  M.steelBlack = new THREE4.MeshStandardMaterial({ color: 2301464, roughness: 0.52, metalness: 0.68 });
  M.brass = new THREE4.MeshStandardMaterial({ color: 11569742, roughness: 0.32, metalness: 0.95 });
  M.alu = new THREE4.MeshStandardMaterial({ color: 9343638, roughness: 0.3, metalness: 0.9 });
  M.glass = new THREE4.MeshPhysicalMaterial({
    color: 14214888,
    metalness: 0,
    roughness: 0.02,
    transparent: true,
    opacity: 0.3,
    envMapIntensity: 2.2,
    side: THREE4.DoubleSide,
    depthWrite: false,
    clearcoat: 1,
    clearcoatRoughness: 0.04
  });
  M.glassBalustrade = new THREE4.MeshPhysicalMaterial({
    color: 13624038,
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.22,
    side: THREE4.DoubleSide,
    depthWrite: false,
    envMapIntensity: 1.4
  });
  M.mirror = new THREE4.MeshStandardMaterial({ color: 12568780, roughness: 0.05, metalness: 1 });
  M.sofa = new THREE4.MeshStandardMaterial({ ...set(fabric({ tint: [150, 143, 130], repeat: 1 }), 0.12), roughness: 0.95 });
  M.cushion = new THREE4.MeshStandardMaterial({ ...set(fabric({ tint: [136, 114, 92], repeat: 1 }), 0.09), roughness: 0.95 });
  M.rug = new THREE4.MeshStandardMaterial({ ...set(fabric({ tint: [150, 140, 124], repeat: 1 }), 0.16), roughness: 1 });
  M.bed = new THREE4.MeshStandardMaterial({ ...set(fabric({ tint: [228, 224, 216], repeat: 1 }), 0.12), roughness: 0.96 });
  M.curtain = new THREE4.MeshStandardMaterial({
    ...set(fabric({ tint: [232, 226, 214], repeat: 1 }), 0.6),
    roughness: 1,
    transparent: true,
    opacity: 0.82,
    side: THREE4.DoubleSide
  });
  M.foliage = new THREE4.MeshStandardMaterial({ color: 4877108, roughness: 0.92, flatShading: true });
  M.foliage2 = new THREE4.MeshStandardMaterial({ color: 6060604, roughness: 0.92, flatShading: true });
  M.foliageDark = new THREE4.MeshStandardMaterial({ color: 3625002, roughness: 0.94, flatShading: true });
  M.bark = new THREE4.MeshStandardMaterial({ ...set(timber({ planks: 2, light: [122, 108, 92], dark: [56, 48, 40], gap: 0.02, rough: 200 }), 0.8), roughness: 0.95 });
  M.water = new THREE4.MeshPhysicalMaterial({
    color: 1855584,
    roughness: 0.05,
    metalness: 0.15,
    transparent: true,
    opacity: 0.62,
    envMapIntensity: 1.6,
    clearcoat: 1,
    clearcoatRoughness: 0.02
  });
  M.poolLiner = new THREE4.MeshStandardMaterial({ color: 9417660, roughness: 0.35 });
  {
    const S = 256, h = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      h[y * S + x] = fbm(x / 9, y / 22, 4, 28, 3) + Math.sin(x / 7 + fbm(x / 30, y / 30, 3, 9, 5) * 6) * 0.25;
    }
    const nt = new THREE4.CanvasTexture(normalFromHeight(h, S, 0.55));
    nt.wrapS = nt.wrapT = THREE4.RepeatWrapping;
    nt.repeat.set(4, 4);
    M.water.normalMap = nt;
    M.water.normalScale = new THREE4.Vector2(0.55, 0.55);
  }
  M.lampWarm = new THREE4.MeshStandardMaterial({ color: 16773336, emissive: 16767392, emissiveIntensity: 1.2, roughness: 0.6 });
  M.lampShade = new THREE4.MeshStandardMaterial({ color: 15920352, emissive: 16764822, emissiveIntensity: 0.35, roughness: 0.85, side: THREE4.DoubleSide });
  M.screen = new THREE4.MeshStandardMaterial({ color: 658446, emissive: 2898506, emissiveIntensity: 0.25, roughness: 0.25 });
  M.blackPaint = new THREE4.MeshStandardMaterial({ color: 2368810, roughness: 0.62 });
  M.whitePaint = new THREE4.MeshStandardMaterial({ color: 15526886, roughness: 0.5 });
  M.greenery = new THREE4.MeshStandardMaterial({ color: 5271612, roughness: 0.9, flatShading: true });
  M.terracotta = new THREE4.MeshStandardMaterial({ color: 10906188, roughness: 0.8 });
  M.paper = new THREE4.MeshStandardMaterial({ color: 14605008, roughness: 0.95 });
  return M;
}

// .tmp/extract/entries/VillaFurniture.js
function createVillaFurniture(params = {}) {
  const materials = params.materials ?? buildMaterials();
  const store = params.store ?? { lights: [], emissives: [] };
  const group = buildFurniture(materials, store);
  group.scale.setScalar(params.scale ?? 1);
  return { group, materials, store };
}
export {
  createVillaFurniture
};
