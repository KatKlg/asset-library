/**
 * FurnishedVilla — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/FurnishedVilla.js
import * as THREE8 from "three";

// output/app/world/villa.js
import * as THREE7 from "three/webgpu";

// output/app/world/villa/materials.js
import * as THREE2 from "three";

// output/app/world/villa/textures.js
import * as THREE from "three";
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
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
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

// output/app/world/villa/materials.js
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
  M.concrete = new THREE2.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.92, metalness: 0, color: 16777215 });
  M.concreteSoffit = new THREE2.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.94, color: 15921388 });
  const cB = concrete({ boards: 6, tint: [206, 199, 184] });
  M.concretePaving = new THREE2.MeshStandardMaterial({ ...set(cB, 1), roughness: 0.88, color: 15789024 });
  M.concreteDark = new THREE2.MeshStandardMaterial({ ...set(cA, 1), roughness: 0.9, color: 8222313 });
  const p = plaster({ tint: [240, 236, 228] });
  M.plaster = new THREE2.MeshStandardMaterial({ ...set(p, 1), roughness: 0.96 });
  M.ceiling = new THREE2.MeshStandardMaterial({ ...set(p, 1), roughness: 0.98, color: 16184559 });
  const p2 = plaster({ tint: [96, 92, 86], mottle: 0.16 });
  M.plasterDark = new THREE2.MeshStandardMaterial({ ...set(p2, 1), roughness: 0.9 });
  const clad = timber({ planks: 14, light: [186, 158, 122], dark: [140, 112, 82], gap: 0.035, rough: 165 });
  M.cladding = new THREE2.MeshStandardMaterial({ ...set(clad, 1), roughness: 0.78 });
  const cd = timber({ planks: 4, light: [232, 226, 212], dark: [206, 199, 185], gap: 0.03, rough: 210, nstrength: 0.55 });
  M.claddingDark = new THREE2.MeshStandardMaterial({ ...set(cd, 1), roughness: 0.93 });
  const bat = timber({ planks: 1, light: [162, 148, 130], dark: [116, 104, 90], gap: 0, rough: 150, nstrength: 0.4 });
  M.batten = new THREE2.MeshStandardMaterial({ ...set(bat, 1), roughness: 0.78 });
  const rb = timber({ planks: 16, light: [96, 100, 92], dark: [58, 62, 58], gap: 0.05, rough: 195, nstrength: 0.8 });
  M.roofBoard = new THREE2.MeshStandardMaterial({ ...set(rb, 1), roughness: 0.9 });
  const fa = timber({ planks: 2, light: [74, 66, 56], dark: [46, 40, 34], gap: 0.02, rough: 190, nstrength: 0.6 });
  M.fascia = new THREE2.MeshStandardMaterial({ ...set(fa, 1), roughness: 0.85 });
  const pt = timber({ planks: 2, light: [118, 92, 68], dark: [76, 58, 42], gap: 0.012, rough: 140, nstrength: 0.5 });
  M.postTimber = new THREE2.MeshStandardMaterial({ ...set(pt, 1), roughness: 0.7 });
  const floor = timber({ planks: 5, light: [198, 164, 122], dark: [158, 120, 80], gap: 0.014, rough: 96, nstrength: 0.5 });
  M.oakFloor = new THREE2.MeshStandardMaterial({ ...set(floor, 1), roughness: 0.66, metalness: 0 });
  const deck = timber({ planks: 7, light: [158, 132, 104], dark: [110, 88, 66], gap: 0.05, rough: 185 });
  M.deck = new THREE2.MeshStandardMaterial({ ...set(deck, 1), roughness: 0.82 });
  const wal = timber({ planks: 3, light: [136, 94, 60], dark: [92, 58, 34], gap: 0.01, rough: 110, nstrength: 0.45 });
  M.walnut = new THREE2.MeshStandardMaterial({ ...set(wal, 1), roughness: 0.45 });
  const st = stone({ rows: 4, base: [200, 186, 162] });
  M.stone = new THREE2.MeshStandardMaterial({ ...set(st, 1), roughness: 0.86 });
  M.stone.map.repeat.set(0.62, 0.62);
  M.stone.normalMap.repeat.set(0.62, 0.62);
  const st2 = stone({ rows: 2, base: [196, 190, 176] });
  M.stonePaving = new THREE2.MeshStandardMaterial({ ...set(st2, 1), roughness: 0.8 });
  M.marble = new THREE2.MeshStandardMaterial({ ...set(marble(), 1), roughness: 0.24, metalness: 0.02 });
  const gr = grass();
  M.grass = new THREE2.MeshStandardMaterial({ map: gr.map.clone(), normalMap: gr.normalMap.clone(), roughness: 0.95 });
  M.grass.map.repeat.set(26, 26);
  M.grass.normalMap.repeat.set(26, 26);
  const gv = gravel();
  M.gravel = new THREE2.MeshStandardMaterial({ map: gv.map.clone(), normalMap: gv.normalMap.clone(), roughness: 0.95 });
  M.gravel.map.repeat.set(9, 9);
  M.gravel.normalMap.repeat.set(9, 9);
  M.steelDark = new THREE2.MeshStandardMaterial({ color: 3813672, roughness: 0.46, metalness: 0.8 });
  M.steelBlack = new THREE2.MeshStandardMaterial({ color: 2301464, roughness: 0.52, metalness: 0.68 });
  M.brass = new THREE2.MeshStandardMaterial({ color: 11569742, roughness: 0.32, metalness: 0.95 });
  M.alu = new THREE2.MeshStandardMaterial({ color: 9343638, roughness: 0.3, metalness: 0.9 });
  M.glass = new THREE2.MeshPhysicalMaterial({
    color: 14214888,
    metalness: 0,
    roughness: 0.02,
    transparent: true,
    opacity: 0.3,
    envMapIntensity: 2.2,
    side: THREE2.DoubleSide,
    depthWrite: false,
    clearcoat: 1,
    clearcoatRoughness: 0.04
  });
  M.glassBalustrade = new THREE2.MeshPhysicalMaterial({
    color: 13624038,
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.22,
    side: THREE2.DoubleSide,
    depthWrite: false,
    envMapIntensity: 1.4
  });
  M.mirror = new THREE2.MeshStandardMaterial({ color: 12568780, roughness: 0.05, metalness: 1 });
  M.sofa = new THREE2.MeshStandardMaterial({ ...set(fabric({ tint: [150, 143, 130], repeat: 1 }), 0.12), roughness: 0.95 });
  M.cushion = new THREE2.MeshStandardMaterial({ ...set(fabric({ tint: [136, 114, 92], repeat: 1 }), 0.09), roughness: 0.95 });
  M.rug = new THREE2.MeshStandardMaterial({ ...set(fabric({ tint: [150, 140, 124], repeat: 1 }), 0.16), roughness: 1 });
  M.bed = new THREE2.MeshStandardMaterial({ ...set(fabric({ tint: [228, 224, 216], repeat: 1 }), 0.12), roughness: 0.96 });
  M.curtain = new THREE2.MeshStandardMaterial({
    ...set(fabric({ tint: [232, 226, 214], repeat: 1 }), 0.6),
    roughness: 1,
    transparent: true,
    opacity: 0.82,
    side: THREE2.DoubleSide
  });
  M.foliage = new THREE2.MeshStandardMaterial({ color: 4877108, roughness: 0.92, flatShading: true });
  M.foliage2 = new THREE2.MeshStandardMaterial({ color: 6060604, roughness: 0.92, flatShading: true });
  M.foliageDark = new THREE2.MeshStandardMaterial({ color: 3625002, roughness: 0.94, flatShading: true });
  M.bark = new THREE2.MeshStandardMaterial({ ...set(timber({ planks: 2, light: [122, 108, 92], dark: [56, 48, 40], gap: 0.02, rough: 200 }), 0.8), roughness: 0.95 });
  M.water = new THREE2.MeshPhysicalMaterial({
    color: 1855584,
    roughness: 0.05,
    metalness: 0.15,
    transparent: true,
    opacity: 0.62,
    envMapIntensity: 1.6,
    clearcoat: 1,
    clearcoatRoughness: 0.02
  });
  M.poolLiner = new THREE2.MeshStandardMaterial({ color: 9417660, roughness: 0.35 });
  {
    const S = 256, h = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      h[y * S + x] = fbm(x / 9, y / 22, 4, 28, 3) + Math.sin(x / 7 + fbm(x / 30, y / 30, 3, 9, 5) * 6) * 0.25;
    }
    const nt = new THREE2.CanvasTexture(normalFromHeight(h, S, 0.55));
    nt.wrapS = nt.wrapT = THREE2.RepeatWrapping;
    nt.repeat.set(4, 4);
    M.water.normalMap = nt;
    M.water.normalScale = new THREE2.Vector2(0.55, 0.55);
  }
  M.lampWarm = new THREE2.MeshStandardMaterial({ color: 16773336, emissive: 16767392, emissiveIntensity: 1.2, roughness: 0.6 });
  M.lampShade = new THREE2.MeshStandardMaterial({ color: 15920352, emissive: 16764822, emissiveIntensity: 0.35, roughness: 0.85, side: THREE2.DoubleSide });
  M.screen = new THREE2.MeshStandardMaterial({ color: 658446, emissive: 2898506, emissiveIntensity: 0.25, roughness: 0.25 });
  M.blackPaint = new THREE2.MeshStandardMaterial({ color: 2368810, roughness: 0.62 });
  M.whitePaint = new THREE2.MeshStandardMaterial({ color: 15526886, roughness: 0.5 });
  M.greenery = new THREE2.MeshStandardMaterial({ color: 5271612, roughness: 0.9, flatShading: true });
  M.terracotta = new THREE2.MeshStandardMaterial({ color: 10906188, roughness: 0.8 });
  M.paper = new THREE2.MeshStandardMaterial({ color: 14605008, roughness: 0.95 });
  return M;
}

// output/app/world/villa/house.js
import * as THREE5 from "three";

// output/app/world/villa/lib.js
import * as THREE3 from "three";
var geoCache = /* @__PURE__ */ new Map();
function boxGeo(w, h, d, tile = 1) {
  const key = `b${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}_${tile}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const g = new THREE3.BoxGeometry(w, h, d);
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
  const m = new THREE3.Mesh(boxGeo(w, h, d, tile), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function slab(x0, x1, y0, y1, z0, z1, mat, tile = 1) {
  return box(x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, tile);
}
function wallGroup({ length, height, thickness, openings = [], mat, tile = 1, y0 = 0 }) {
  const g = new THREE3.Group();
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
function frame(w, h, sec, d, mat, tile = 0.5) {
  const g = new THREE3.Group();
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
  const g = new THREE3.Group();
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
  const glass = new THREE3.Mesh(boxGeo(iw, ih, 0.014, 0), glassMat);
  glass.renderOrder = 3;
  g.add(glass);
  g.userData.glass = glass;
  return g;
}
function railing({ length, height = 1.06, mat, glassMat, style = "glass", postEvery = 1.6 }) {
  const g = new THREE3.Group();
  const top = box(length, 0.045, 0.05, mat, length / 2, height, 0, 0.4);
  g.add(top);
  if (style === "glass") {
    const n = Math.max(1, Math.round(length / postEvery));
    for (let i = 0; i <= n; i++) {
      g.add(box(0.05, height, 0.05, mat, length / n * i, height / 2, 0, 0.4));
    }
    const panel = new THREE3.Mesh(boxGeo(length - 0.08, height - 0.14, 0.012, 0), glassMat);
    panel.position.set(length / 2, height / 2 - 0.02, 0);
    panel.renderOrder = 3;
    g.add(panel);
  } else {
    g.add(box(length, 0.03, 0.03, mat, length / 2, 0.06, 0, 0.4));
    const n = Math.max(2, Math.round(length / 0.12));
    const geo = boxGeo(0.018, height - 0.06, 0.018, 0.3);
    const inst = new THREE3.InstancedMesh(geo, mat, n + 1);
    const m = new THREE3.Matrix4();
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
  const g = new THREE3.Group();
  const tm = treadMat || mat;
  for (let i = 0; i < steps; i++) {
    const t = box(width, 0.06, run + 0.03, tm, 0, rise * (i + 1) - 0.03, dir * (run * i + run / 2), 0.6);
    g.add(t);
    if (!open) g.add(box(width, rise - 0.06, 0.04, mat, 0, rise * i + (rise - 0.06) / 2, dir * (run * i) + dir * 0.02, 0.6));
  }
  return g;
}
function softBox(w, h, d, r, mat, seg = 3) {
  const g = new THREE3.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position;
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  const v = new THREE3.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const c = new THREE3.Vector3(
      THREE3.MathUtils.clamp(v.x, -hw, hw),
      THREE3.MathUtils.clamp(v.y, -hh, hh),
      THREE3.MathUtils.clamp(v.z, -hd, hd)
    );
    const d2 = v.clone().sub(c);
    if (d2.length() > 1e-6) v.copy(c).add(d2.normalize().multiplyScalar(r));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const m = new THREE3.Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 16) {
  const m = new THREE3.Mesh(new THREE3.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}

// output/app/world/villa/roof.js
import * as THREE4 from "three";
var V = (x, y, z) => new THREE4.Vector3(x, y, z);
function face(out, pts, tile, flip) {
  const n = new THREE4.Vector3().subVectors(pts[1], pts[0]).cross(new THREE4.Vector3().subVectors(pts[2], pts[0])).normalize();
  if (flip) n.negate();
  const up = Math.abs(n.y) > 0.999 ? V(1, 0, 0) : V(0, 1, 0);
  const vAxis = new THREE4.Vector3().crossVectors(n, up).normalize();
  const uAxis = new THREE4.Vector3().crossVectors(vAxis, n).normalize();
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
  const g = new THREE4.BufferGeometry();
  g.setAttribute("position", new THREE4.Float32BufferAttribute(out.pos, 3));
  g.setAttribute("normal", new THREE4.Float32BufferAttribute(out.nrm, 3));
  g.setAttribute("uv", new THREE4.Float32BufferAttribute(out.uv, 2));
  g.setIndex(out.idx);
  const m = new THREE4.Mesh(g, mat);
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
  const g = new THREE4.Group();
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
    const cap = new THREE4.Mesh(new THREE4.BoxGeometry(rb - ra + 0.5, 0.1, 0.34), matRidge || matFascia);
    cap.position.set((ra + rb) / 2, top + 0.05, zc);
    cap.castShadow = true;
    g.add(cap);
  }
  return g;
}

// output/app/world/villa/house.js
var D = {
  grade: -0.45,
  fl0: 0.03,
  // 底层完成面标高
  slab0: [-0.6, 0],
  // 底层楼板
  h0: 3.3,
  // 上层楼板下缘
  slab1: [3.3, 3.66],
  fl1: 3.69,
  h1: 6.56,
  // 屋顶板下缘
  roof: [6.56, 6.92],
  // 围护体
  g: { x0: -9, x1: 9, z0: -5, z1: 5, t: 0.34 },
  u: { x0: -6, x1: 9, z0: -5, z1: 7, t: 0.3 },
  ti: 0.12,
  // 底层内隔墙
  ti1: 0.14
};
var INSET = 0.1;
function faceMats(outer, inner, outerIsPlus) {
  const o = outer, i = inner;
  return outerIsPlus ? [o, o, o, o, o, i] : [o, o, o, o, i, o];
}
function buildWall(cfg, M, store) {
  const { axis, from, to, at, t, base, height, outer, openings = [] } = cfg;
  const len = to - from;
  const mats = cfg.mats || faceMats(M.concrete, M.plaster, axis === "x" ? outer > 0 : outer < 0);
  const g = wallGroup({
    length: len,
    height,
    thickness: t,
    mat: mats,
    tile: cfg.tile ?? 2.2,
    openings: openings.map((o) => ({ x0: o.a - from, x1: o.b - from, y0: o.y0, y1: o.y1 }))
  });
  if (axis === "z") {
    g.rotation.y = -Math.PI / 2;
    g.position.set(at, base, from);
  } else g.position.set(from, base, at);
  store.walls.add(g);
  for (const o of openings) {
    if (!o.type || o.type === "void") continue;
    const w = o.b - o.a - 0.02, h = o.y1 - o.y0 - 0.02;
    const cu = (o.a + o.b) / 2;
    const cy = base + (o.y0 + o.y1) / 2;
    const depth = o.depth ?? 0.1;
    const n = at + outer * (t / 2 - (o.inset ?? INSET) - depth / 2);
    let unit;
    if (o.type === "glass") {
      unit = glazing({
        w,
        h,
        sec: o.sec ?? 0.06,
        depth,
        panels: o.panels ?? Math.max(1, Math.round(w / 1.5)),
        transom: o.transom ?? null,
        frameMat: o.frameMat || M.steelDark,
        glassMat: M.glass,
        horizontalBars: o.bars ?? 0
      });
      if (o.frosted) unit.userData.glass.material = M.frostedGlass;
    } else if (o.type === "door") {
      unit = doorUnit(w, h, depth, M, o);
    }
    if (!unit) continue;
    if (axis === "z") {
      unit.rotation.y = Math.PI / 2;
      unit.position.set(n, cy, cu);
    } else unit.position.set(cu, cy, n);
    store.glazing.add(unit);
    if (o.tag) store.tagged[o.tag] = unit;
    if (o.lining !== false) {
      const lm = o.liningMat || cfg.liningMat || M.plaster;
      const lg = new THREE5.Group();
      const d2 = t - 0.02;
      const ow = o.b - o.a, oh = o.y1 - o.y0;
      lg.add(box(0.02, oh, d2, lm, -ow / 2 + 0.01, 0, 0, 1));
      lg.add(box(0.02, oh, d2, lm, ow / 2 - 0.01, 0, 0, 1));
      lg.add(box(ow, 0.02, d2, lm, 0, oh / 2 - 0.01, 0, 1));
      lg.add(box(ow, 0.02, d2, lm, 0, -oh / 2 + 0.01, 0, 1));
      if (axis === "z") {
        lg.rotation.y = Math.PI / 2;
        lg.position.set(at, cy, cu);
      } else lg.position.set(cu, cy, at);
      store.walls.add(lg);
    }
  }
  return g;
}
function doorUnit(w, h, depth, M, o) {
  const g = new THREE5.Group();
  const f = frame(w, h, 0.05, depth, o.frameMat || M.steelDark, 0.4);
  g.add(f);
  const lw = w - 0.12, lh = h - 0.08;
  const leaf = new THREE5.Group();
  if (o.glazedDoor) {
    const fr = frame(lw, lh, 0.07, 0.055, o.leafMat || M.steelDark, 0.4);
    leaf.add(fr);
    const gl = new THREE5.Mesh(boxGeo(lw - 0.14, lh - 0.14, 0.012, 0), M.glass);
    gl.renderOrder = 3;
    leaf.add(gl);
  } else {
    leaf.add(box(lw, lh, 0.05, o.leafMat || M.walnut, 0, 0, 0, 1.1));
  }
  const hd = cyl(0.011, 0.011, 0.16, M.steelBlack, lw / 2 - 0.1, -0.02, 0.05, 8);
  hd.rotation.x = Math.PI / 2;
  leaf.add(hd);
  leaf.position.x = lw / 2;
  const pivot = new THREE5.Group();
  pivot.position.x = -w / 2 + 0.06;
  pivot.add(leaf);
  pivot.rotation.y = o.open ? -0.7 : 0;
  g.add(pivot);
  g.userData.pivot = pivot;
  return g;
}
function curtainWall({ from, to, at, y0, y1, axis, outer, panels, M, slide = -1, depth = 0.12 }) {
  const g = new THREE5.Group();
  const len = to - from, h = y1 - y0;
  const sec = 0.075;
  const fm = M.steelDark;
  const inner = new THREE5.Group();
  inner.add(box(len, 0.07, depth, fm, len / 2, 0.035, 0, 0.5));
  inner.add(box(len, 0.09, depth, fm, len / 2, h - 0.045, 0, 0.5));
  const bay = len / panels;
  for (let i = 0; i <= panels; i++) {
    const wm = i === 0 || i === panels ? sec * 1.25 : sec;
    inner.add(box(wm, h - 0.16, depth, fm, from === void 0 ? 0 : bay * i, h / 2, 0, 0.5));
  }
  for (let i = 0; i < panels; i++) {
    if (i === slide) continue;
    const gl = new THREE5.Mesh(boxGeo(bay - sec, h - 0.17, 0.016, 0), M.glass);
    gl.position.set(bay * (i + 0.5), h / 2, 0);
    gl.renderOrder = 3;
    inner.add(gl);
  }
  if (slide >= 0) {
    const sp = new THREE5.Group();
    const sw = bay - sec * 0.5, sh = h - 0.19;
    sp.add(frame(sw, sh, 0.07, 0.06, fm, 0.4));
    const gl = new THREE5.Mesh(boxGeo(sw - 0.14, sh - 0.14, 0.014, 0), M.glass);
    gl.renderOrder = 3;
    sp.add(gl);
    const hd = box(0.03, 0.5, 0.03, M.steelBlack, -sw / 2 + 0.16, 0, 0.05, 0.3);
    sp.add(hd);
    sp.position.set(bay * (slide + 0.5), h / 2, depth * 0.42);
    g.userData.slider = sp;
    g.userData.slideRange = bay - 0.1;
    inner.add(sp);
  }
  g.add(inner);
  if (axis === "z") {
    g.rotation.y = -Math.PI / 2;
    g.position.set(at, y0, from);
  } else g.position.set(from, y0, at);
  return g;
}
function buildHouse(M) {
  const house = new THREE5.Group();
  house.name = "house";
  const store = {
    structure: new THREE5.Group(),
    walls: new THREE5.Group(),
    glazing: new THREE5.Group(),
    circulation: new THREE5.Group(),
    terraces: new THREE5.Group(),
    fixtures: new THREE5.Group(),
    upper: new THREE5.Group(),
    // 上层（可开关）
    roof: new THREE5.Group(),
    // 主屋顶（可开关）
    roofTerrace: new THREE5.Group(),
    // 西翼上方的屋顶 + 它的露台
    tagged: {},
    lights: [],
    emissives: [],
    animated: []
  };
  ["structure", "walls", "glazing", "circulation", "terraces", "fixtures", "upper", "roof", "roofTerrace"].forEach((k) => {
    store[k].name = k;
    house.add(store[k]);
  });
  const S = store.structure, G2 = D.g, U2 = D.u;
  M.frostedGlass = new THREE5.MeshPhysicalMaterial({
    color: 14674150,
    roughness: 0.55,
    metalness: 0,
    transparent: true,
    opacity: 0.62,
    side: THREE5.DoubleSide
  });
  S.add(slab(G2.x0 - 0.28, G2.x1 + 0.28, D.slab0[0], -0.12, G2.z0 - 0.28, G2.z1 + 0.28, M.concreteDark, 2.4));
  S.add(slab(G2.x0 - 0.14, G2.x1 + 0.14, -0.12, 0, G2.z0 - 0.14, G2.z1 + 0.14, M.concrete, 2.4));
  const oakG = [
    [G2.x0 + G2.t, -1.5, G2.z0 + G2.t, G2.z1 - 0.1],
    // 起居
    [-1.5, 2.5, G2.z0 + G2.t, G2.z1 - 0.1],
    // 门厅
    [2.5, G2.x1 - G2.t, G2.z0 + G2.t, 2.6],
    // 厨房北侧
    [4.6, G2.x1 - G2.t, 2.6, G2.z1 - 0.1]
    // 餐厅凸窗
  ];
  oakG.forEach((r) => S.add(slab(r[0], r[1], 0, 0.03, r[2], r[3], M.oakFloor, 1.9)));
  S.add(slab(2.5, 4.6, 0, 0.03, 2.6, G2.z1 - 0.1, M.stonePaving, 1.2));
  const V2 = { x0: -1, x1: 0.5, z0: -1.85, z1: 3.9 };
  const s1 = D.slab1;
  const upMat = [M.concrete, M.concrete, M.concrete, M.ceiling, M.concrete, M.concrete];
  const UP = store.upper, RF = store.roof, RT = store.roofTerrace;
  UP.add(slab(U2.x0, V2.x0, s1[0], s1[1], U2.z0, U2.z1, upMat, 2.4));
  UP.add(slab(V2.x1, U2.x1, s1[0], s1[1], U2.z0, U2.z1, upMat, 2.4));
  UP.add(slab(V2.x0, V2.x1, s1[0], s1[1], U2.z0, V2.z0, upMat, 2.4));
  UP.add(slab(V2.x0, V2.x1, s1[0], s1[1], V2.z1, U2.z1, upMat, 2.4));
  UP.add(slab(U2.x0 + 0.02, U2.x1 + 0.16, s1[0] - 0.025, s1[0] + 1e-3, G2.z1, U2.z1 + 0.14, M.batten, 0.42));
  S.add(slab(-2.5, 3.3, 2.585, 2.605, G2.z0 - 3.2, G2.z0 - 0.02, M.batten, 0.42));
  UP.add(slab(U2.x0 - 0.06, U2.x1 + 0.06, s1[0] + 0.04, s1[1] - 0.04, U2.z1, U2.z1 + 0.06, M.concreteDark, 2));
  RT.add(slab(G2.x0 - 0.14, U2.x0, s1[0], s1[1], G2.z0 - 0.14, G2.z1 + 0.14, upMat, 2.4));
  const oakU = [
    [U2.x0 + U2.t, -1, U2.z0 + U2.t, -1.6],
    // 卫浴 2（下为石材）
    [U2.x0 + U2.t, -1, -1.6, U2.z1 - U2.t],
    // 卧室 3 + 2
    [-1, 1.6, U2.z0 + U2.t, V2.z0],
    // 走廊
    [0.5, 1.6, V2.z0, V2.z1],
    // 挑廊
    [-1, 1.6, V2.z1, U2.z1 - U2.t],
    // 南侧平台
    [1.6, U2.x1 - U2.t, 1, U2.z1 - U2.t]
    // 主卧
  ];
  oakU.forEach((r) => UP.add(slab(r[0], r[1], s1[1], s1[1] + 0.03, r[2], r[3], M.oakFloor, 1.9)));
  UP.add(slab(1.6, U2.x1 - U2.t, s1[1], s1[1] + 0.03, U2.z0 + U2.t, 1, M.marble, 1.4));
  UP.add(slab(U2.x0 + U2.t, -1, s1[1], s1[1] + 0.03, U2.z0 + U2.t, -2.4, M.marble, 1.4));
  const SK = { x0: -0.9, x1: 0.4, z0: 0.1, z1: 2.7 };
  const rf = D.roof;
  const rfMat = [M.concrete, M.concrete, M.concrete, M.ceiling, M.concrete, M.concrete];
  const rx0 = U2.x0 - 0.16, rx1 = U2.x1 + 0.16, rz0 = U2.z0 - 0.16, rz1 = U2.z1 + 0.16;
  RF.add(slab(rx0, SK.x0, rf[0], rf[1], rz0, rz1, rfMat, 2.4));
  RF.add(slab(SK.x1, rx1, rf[0], rf[1], rz0, rz1, rfMat, 2.4));
  RF.add(slab(SK.x0, SK.x1, rf[0], rf[1], rz0, SK.z0, rfMat, 2.4));
  RF.add(slab(SK.x0, SK.x1, rf[0], rf[1], SK.z1, rz1, rfMat, 2.4));
  const kerb = new THREE5.Group();
  kerb.add(slab(SK.x0 - 0.08, SK.x1 + 0.08, rf[1], rf[1] + 0.16, SK.z0 - 0.08, SK.z0, M.alu, 1));
  kerb.add(slab(SK.x0 - 0.08, SK.x1 + 0.08, rf[1], rf[1] + 0.16, SK.z1, SK.z1 + 0.08, M.alu, 1));
  kerb.add(slab(SK.x0 - 0.08, SK.x0, rf[1], rf[1] + 0.16, SK.z0, SK.z1, M.alu, 1));
  kerb.add(slab(SK.x1, SK.x1 + 0.08, rf[1], rf[1] + 0.16, SK.z0, SK.z1, M.alu, 1));
  const skg = new THREE5.Mesh(boxGeo(SK.x1 - SK.x0 + 0.1, 0.02, SK.z1 - SK.z0 + 0.1, 0), M.glass);
  skg.position.set((SK.x0 + SK.x1) / 2, rf[1] + 0.15, (SK.z0 + SK.z1) / 2);
  kerb.add(skg);
  for (let i = 1; i < 4; i++) kerb.add(box(0.05, 0.06, SK.z1 - SK.z0, M.alu, SK.x0 + (SK.x1 - SK.x0) * i / 4, rf[1] + 0.13, (SK.z0 + SK.z1) / 2, 0.5));
  RF.add(kerb);
  RF.add(hipRoof({
    x0: rx0 - 0.9,
    x1: rx1 + 1.5,
    z0: rz0 - 1.3,
    z1: rz1 + 2.1,
    eaveY: rf[1],
    pitch: 0.35,
    thickness: 0.34,
    matTop: M.roofBoard,
    matSoffit: M.batten,
    matFascia: M.fascia,
    matRidge: M.fascia,
    // 16 板上每 2.4 米一次贴图重复 ≈ 15 厘米瓦垄。
    // 0.42 米则是 2.6 厘米的板，mip 直接糊成一块平板灰。
    tileTop: 2.4,
    tileSoffit: 1.6
  }));
  const rev = (x0, x1, z0, z1, y) => S.add(slab(x0, x1, y, y + 0.05, z0, z1, M.concreteDark, 1.2));
  rev(G2.x0 - 0.02, G2.x0 + 0.06, G2.z0 - 0.06, G2.z1 + 0.06, 3.24);
  rev(G2.x1 - 0.06, G2.x1 + 0.02, G2.z0 - 0.06, G2.z1 + 0.06, 3.24);
  rev(G2.x0 - 0.06, G2.x1 + 0.06, G2.z0 - 0.02, G2.z0 + 0.06, 3.24);
  {
    const R = new THREE5.Group();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const x = 1.4 + c * 1.72, z = -4.2 + r * 1.5;
      const p1 = box(1.62, 0.04, 1, M.steelBlack, x, rf[1] + 0.3, z, 0);
      p1.rotation.x = -0.34;
      R.add(p1);
      const pv = box(1.56, 0.012, 0.94, new THREE5.MeshStandardMaterial({ color: 1054760, roughness: 0.22, metalness: 0.5 }), x, rf[1] + 0.325, z, 0);
      pv.rotation.x = -0.34;
      R.add(pv);
      [-1, 1].forEach((sg) => R.add(box(0.05, 0.3, 0.05, M.steelDark, x + sg * 0.7, rf[1] + 0.15, z + 0.3, 0)));
    }
    R.add(slab(-4.9, -3.3, rf[1], rf[1] + 0.75, -4.2, -2.6, M.alu, 1.2));
    R.add(slab(-4.95, -3.25, rf[1] + 0.75, rf[1] + 0.8, -4.25, -2.55, M.steelDark, 1));
    [[-5.6, -0.9], [-5.6, 1.4]].forEach(([x, z]) => {
      R.add(cyl(0.19, 0.19, 0.34, M.alu, x, rf[1] + 0.17, z, 14));
      R.add(cyl(0.23, 0.23, 0.05, M.steelDark, x, rf[1] + 0.36, z, 14));
    });
    RF.add(R);
  }
  [-4.6, 0.1, 6.9].forEach((x) => {
    const c = box(0.16, D.h0 - 0.05, 0.16, M.steelBlack, x, D.h0 / 2, G2.z1 - 0.17, 0.4);
    S.add(c);
  });
  S.add(slab(G2.x0, U2.x0, D.h0 - 0.22, D.h0, G2.z1 - 0.34, G2.z1, M.concrete, 2));
  const cw = { t: G2.t, base: D.fl0 - 0.03, height: D.h0 - 0.03, liningMat: M.concrete };
  buildWall({
    axis: "x",
    from: G2.x0,
    to: G2.x1,
    at: G2.z0 + G2.t / 2,
    outer: -1,
    ...cw,
    openings: [
      { a: -7.7, b: -5.3, y0: 0.95, y1: 2.55, type: "glass", panels: 2, sec: 0.055 },
      { a: 0.15, b: 1.35, y0: 0, y1: 2.55, type: "door", tag: "frontDoor", leafMat: M.walnut, depth: 0.12 },
      { a: 1.5, b: 2.3, y0: 0, y1: 2.55, type: "glass", panels: 1, sec: 0.05 },
      { a: 4.6, b: 7.4, y0: 1.55, y1: 2.45, type: "glass", panels: 2, sec: 0.055 }
    ]
  }, M, store);
  buildWall({
    axis: "z",
    from: G2.z0,
    to: G2.z1,
    at: G2.x0 + G2.t / 2,
    outer: -1,
    ...cw,
    openings: [
      { a: -3.7, b: -2.4, y0: 0.65, y1: 2.95, type: "glass", panels: 1, sec: 0.055 },
      { a: -0.65, b: 0.65, y0: 0.65, y1: 2.95, type: "glass", panels: 1, sec: 0.055 },
      { a: 2.4, b: 3.7, y0: 0.65, y1: 2.95, type: "glass", panels: 1, sec: 0.055 }
    ]
  }, M, store);
  buildWall({
    axis: "z",
    from: G2.z0,
    to: G2.z1,
    at: G2.x1 - G2.t / 2,
    outer: 1,
    ...cw,
    openings: [
      { a: 0.4, b: 3.4, y0: 0.95, y1: 2.55, type: "glass", panels: 2, sec: 0.055 },
      { a: -4.2, b: -2.8, y0: 1.6, y1: 2.45, type: "glass", panels: 1, sec: 0.05 }
    ]
  }, M, store);
  buildWall({
    axis: "x",
    from: 2.3,
    to: 4.6,
    at: G2.z1 - G2.t / 2,
    outer: 1,
    ...cw,
    mats: faceMats(M.stone, M.plaster, true),
    tile: 1.5,
    liningMat: M.stone,
    openings: [{ a: 3.1, b: 3.8, y0: 2.5, y1: 3, type: "glass", panels: 1, sec: 0.045, frosted: true }]
  }, M, store);
  const gzA = { from: G2.x0 + 0.06, to: 2.3, panels: 7, slide: 3 };
  const gzB = { from: 4.6, to: G2.x1 - 0.06, panels: 3, slide: 1 };
  const cwA = curtainWall({ ...gzA, at: G2.z1 - 0.2, y0: D.fl0, y1: D.h0 - 0.24, axis: "x", outer: 1, M });
  const cwB = curtainWall({ ...gzB, at: G2.z1 - 0.2, y0: D.fl0, y1: D.h0 - 0.24, axis: "x", outer: 1, M });
  store.glazing.add(cwA, cwB);
  store.tagged.slideA = cwA;
  store.tagged.slideB = cwB;
  const pw = { t: D.ti, base: D.fl0, height: D.h0 - 0.03, mats: M.plaster, tile: 1.6 };
  buildWall({ axis: "z", from: G2.z0 + G2.t, to: -0.2, at: -1.5, outer: -1, ...pw, t: 0.3 }, M, store);
  buildWall({
    axis: "z",
    from: G2.z0 + G2.t,
    to: G2.z1 - G2.t,
    at: 2.5,
    outer: 1,
    ...pw,
    openings: [
      { a: 0, b: 1.9, y0: 0, y1: 2.7, type: "void" },
      { a: 3.2, b: 4, y0: 0, y1: 2.35, type: "door", tag: "powderDoor", leafMat: M.walnut, depth: 0.1, frameMat: M.plaster }
    ]
  }, M, store);
  buildWall({ axis: "x", from: 2.5, to: 4.6, at: 2.6, outer: -1, ...pw }, M, store);
  buildWall({ axis: "z", from: 2.6, to: G2.z1 - G2.t, at: 4.6, outer: 1, ...pw }, M, store);
  const uw = { t: U2.t, base: D.slab1[1], height: D.h1 - D.slab1[1], liningMat: M.batten };
  const cladMats = (plus) => faceMats(M.claddingDark, M.plaster, plus);
  const UW = store.upper;
  const before = store.walls.children.length, beforeG = store.glazing.children.length;
  const upperElevs = [
    {
      axis: "x",
      from: U2.x0,
      to: U2.x1,
      at: U2.z0 + U2.t / 2,
      outer: -1,
      ...uw,
      mats: cladMats(false),
      tile: 1.3,
      openings: [
        { a: -4.7, b: -2.7, y0: 0.85, y1: 2.45, type: "glass", panels: 2, sec: 0.055 },
        { a: -0.5, b: 0.9, y0: 1.35, y1: 2.35, type: "glass", panels: 1, sec: 0.05, frosted: true },
        { a: 4.2, b: 5.4, y0: 1.45, y1: 2.35, type: "glass", panels: 1, sec: 0.05, frosted: true },
        { a: 6.6, b: 8.2, y0: 1.55, y1: 2.35, type: "glass", panels: 1, sec: 0.05 }
      ]
    },
    {
      axis: "x",
      from: U2.x0,
      to: U2.x1,
      at: U2.z1 - U2.t / 2,
      outer: 1,
      ...uw,
      mats: cladMats(true),
      tile: 1.3,
      openings: [
        { a: -5.5, b: -1.5, y0: 0.05, y1: 2.45, type: "glass", panels: 3, sec: 0.06, transom: 2.05 },
        { a: -0.7, b: 0.7, y0: 0.65, y1: 2.45, type: "glass", panels: 1, sec: 0.05 },
        { a: 2, b: 8.5, y0: 0.05, y1: 2.45, type: "glass", panels: 4, sec: 0.06, transom: 2.05 }
      ]
    },
    {
      axis: "z",
      from: U2.z0,
      to: U2.z1,
      at: U2.x0 + U2.t / 2,
      outer: -1,
      ...uw,
      mats: cladMats(true),
      tile: 1.3,
      openings: [
        { a: -4.4, b: -3.4, y0: 1.5, y1: 2.4, type: "glass", panels: 1, sec: 0.05, frosted: true },
        { a: 1.1, b: 2.2, y0: 0.02, y1: 2.4, type: "door", tag: "roofDoor", glazedDoor: true, depth: 0.1 },
        { a: 4.3, b: 6.2, y0: 0.85, y1: 2.45, type: "glass", panels: 2, sec: 0.055 }
      ]
    },
    {
      axis: "z",
      from: U2.z0,
      to: U2.z1,
      at: U2.x1 - U2.t / 2,
      outer: 1,
      ...uw,
      mats: cladMats(false),
      tile: 1.3,
      openings: [
        { a: 2.8, b: 5.8, y0: 0.35, y1: 2.45, type: "glass", panels: 2, sec: 0.055 },
        { a: -3.7, b: -2.3, y0: 1.5, y1: 2.4, type: "glass", panels: 1, sec: 0.05, frosted: true }
      ]
    }
  ];
  upperElevs.forEach((e) => buildWall(e, M, store));
  store.walls.children.slice(before).forEach((c) => UW.add(c));
  store.glazing.children.slice(beforeG).forEach((c) => UW.add(c));
  addBattens(UW, M, upperElevs.map((e) => ({
    axis: e.axis,
    from: e.from,
    to: e.to,
    at: e.at,
    nrm: e.axis === "x" ? e.outer : e.outer,
    face: e.at + e.outer * (U2.t / 2),
    y0: e.base,
    h: e.height,
    openings: e.openings
  })));
  const pw1 = { t: D.ti1, base: D.slab1[1], height: D.h1 - D.slab1[1], mats: M.plaster, tile: 1.6 };
  const b2 = store.walls.children.length, b2g = store.glazing.children.length;
  buildWall({
    axis: "z",
    from: U2.z0 + U2.t,
    to: U2.z1 - U2.t,
    at: -1,
    outer: 1,
    ...pw1,
    openings: [
      { a: -4.2, b: -3.3, y0: 0, y1: 2.3, type: "door", leafMat: M.walnut, frameMat: M.plaster, depth: 0.1 },
      { a: -2.25, b: -1.35, y0: 0, y1: 2.3, type: "door", leafMat: M.walnut, frameMat: M.plaster, depth: 0.1, open: true },
      { a: 5, b: 5.9, y0: 0, y1: 2.3, type: "door", leafMat: M.walnut, frameMat: M.plaster, depth: 0.1 }
    ]
  }, M, store);
  buildWall({
    axis: "z",
    from: U2.z0 + U2.t,
    to: U2.z1 - U2.t,
    at: 1.6,
    outer: -1,
    ...pw1,
    openings: [
      { a: -2.2, b: -1.3, y0: 0, y1: 2.3, type: "door", leafMat: M.walnut, frameMat: M.plaster, depth: 0.1 },
      { a: 2.2, b: 3.1, y0: 0, y1: 2.3, type: "door", leafMat: M.walnut, frameMat: M.plaster, depth: 0.1, open: true }
    ]
  }, M, store);
  buildWall({ axis: "x", from: 1.6, to: U2.x1 - U2.t, at: 1, outer: 1, ...pw1 }, M, store);
  buildWall({ axis: "x", from: U2.x0 + U2.t, to: -1, at: -2.4, outer: -1, ...pw1 }, M, store);
  buildWall({ axis: "x", from: U2.x0 + U2.t, to: -1, at: 2.4, outer: 1, ...pw1 }, M, store);
  store.walls.children.slice(b2).forEach((c) => UW.add(c));
  store.glazing.children.slice(b2g).forEach((c) => UW.add(c));
  const C = store.circulation;
  const rise = (D.slab1[1] - D.fl0) / 18, run = 0.25, sw = 1.4;
  const sx = (V2.x0 + V2.x1) / 2;
  const fl = stair({ steps: 18, rise, run, width: sw, mat: M.concreteDark, treadMat: M.walnut, open: true });
  const SB = V2.z0 + 0.24 + 17.5 * run;
  fl.position.set(sx, D.fl0, SB);
  C.add(fl);
  const slope = Math.atan2(rise * 18, run * 17), sl = Math.hypot(run * 17, rise * 18);
  [-1, 1].forEach((s) => {
    const st = box(0.028, 0.34, sl, M.steelBlack, sx + s * (sw / 2 + 0.02), D.fl0 + rise * 9 - 0.1, SB - run * 8.5, 0.5);
    st.rotation.x = -slope + Math.PI;
    st.rotation.y = Math.PI;
    st.rotation.set(slope, 0, 0);
    C.add(st);
  });
  const bal = new THREE5.Mesh(boxGeo(0.014, 0.95, sl, 0), M.glassBalustrade);
  bal.position.set(sx + sw / 2 + 0.03, D.fl0 + rise * 9 + 0.52, SB - run * 8.5);
  bal.rotation.x = slope;
  bal.renderOrder = 3;
  C.add(bal);
  const handrail = box(0.05, 0.045, sl, M.walnut, sx + sw / 2 + 0.03, D.fl0 + rise * 9 + 1.02, SB - run * 8.5, 0.6);
  handrail.rotation.x = slope;
  C.add(handrail);
  const r1 = railing({ length: V2.z1 - V2.z0, mat: M.steelBlack, glassMat: M.glassBalustrade });
  r1.rotation.y = -Math.PI / 2;
  r1.position.set(V2.x1 - 0.04, D.slab1[1] + 0.03, V2.z0);
  const r2 = railing({ length: V2.x1 - V2.x0, mat: M.steelBlack, glassMat: M.glassBalustrade });
  r2.position.set(V2.x0, D.slab1[1] + 0.03, V2.z1 - 0.04);
  UW.add(r1, r2);
  const T = store.terraces;
  T.add(slab(G2.x0 - 0.6, G2.x1 + 0.6, -0.24, 0, G2.z1 + 0.14, 11.2, M.concretePaving, 2.6));
  T.add(slab(G2.x0 - 0.6, G2.x1 + 0.6, -0.42, -0.24, G2.z1 + 0.14, 11, M.concreteDark, 2.6));
  T.add(slab(G2.x0 - 0.6, G2.x1 + 0.6, -0.42, -0.2, 11.2, 11.55, M.concretePaving, 2));
  for (let i = 0; i < 31; i++) {
    const zz = 5.32 + i * 0.204;
    T.add(box(11.4, 0.05, 0.194, M.deck, -3, 0.025, zz, 0.5));
  }
  {
    const vz = U2.z1 - 0.22, vTop = D.slab1[0] - 0.03;
    const beam = slab(U2.x0 - 0.1, U2.x1 + 0.16, vTop - 0.3, vTop, vz - 0.1, vz + 0.1, M.postTimber, 1.2);
    T.add(beam);
    const mull = (b, i) => b.from + (b.to - b.from) / b.panels * i;
    for (const x of [mull(gzA, 2), mull(gzA, 4), mull(gzA, 6), mull(gzB, 0), mull(gzB, 2)]) {
      T.add(box(0.17, vTop - 0.3, 0.17, M.postTimber, x, (vTop - 0.3) / 2 + 0.03, vz, 0.9));
      [-1, 1].forEach((sg) => {
        const br = box(0.34, 0.09, 0.09, M.postTimber, x + sg * 0.2, vTop - 0.44, vz, 0.6);
        br.rotation.z = sg * 0.62;
        T.add(br);
      });
    }
  }
  const jm = M.concreteDark;
  for (let x = -7.2; x <= 8; x += 2.4) T.add(slab(x - 0.012, x + 0.012, -0.035, 2e-3, G2.z1 + 0.14, 11.2, jm, 1));
  [7, 9].forEach((z) => T.add(slab(G2.x0 - 0.6, G2.x1 + 0.6, -0.035, 2e-3, z - 0.012, z + 0.012, jm, 1)));
  T.add(slab(-2.6, 3.4, -0.2, 0, G2.z0 - 2.9, G2.z0 - 0.1, M.concretePaving, 2.4));
  T.add(slab(-2.2, 3, -0.42, -0.2, G2.z0 - 3.35, G2.z0 - 2.9, M.concretePaving, 2));
  const can = slab(-2.6, 3.4, 2.6, 2.86, G2.z0 - 3.3, G2.z0 + 0.1, [M.concrete, M.concrete, M.concrete, M.concreteSoffit, M.concrete, M.concrete], 2.4);
  S.add(can);
  S.add(slab(-2.66, -2.6, 2.56, 2.86, G2.z0 - 3.36, G2.z0 + 0.1, M.concreteDark, 1));
  S.add(slab(3.4, 3.46, 2.56, 2.86, G2.z0 - 3.36, G2.z0 + 0.1, M.concreteDark, 1));
  S.add(slab(-2.66, 3.46, 2.56, 2.86, G2.z0 - 3.36, G2.z0 - 3.3, M.concreteDark, 1));
  const por = new THREE5.Group();
  por.add(slab(-0.55, -0.15, 0, 2.72, G2.z0 - 0.26, G2.z0 + 0.02, M.cladding, 1.1));
  por.add(slab(2.42, 2.82, 0, 2.72, G2.z0 - 0.26, G2.z0 + 0.02, M.cladding, 1.1));
  por.add(slab(-0.55, 2.82, 2.72, 2.94, G2.z0 - 0.26, G2.z0 + 0.02, M.cladding, 1.1));
  S.add(por);
  S.add(slab(G2.x0 + 0.02, G2.x0 + G2.t + 0.02, -0.4, 3.05, G2.z1, 7.3, M.concrete, 2.4));
  const pg = new THREE5.Group();
  pg.add(box(0.16, 0.3, 4.2, M.steelBlack, -2.2, 0, 7.4, 0.5).translateY(1.5 + 0.15));
  const pcol = box(0.14, 3.05, 0.14, M.steelBlack, -2.2, 1.52, 5.9, 0.5);
  const pcol2 = box(0.14, 3.05, 0.14, M.steelBlack, -2.2, 1.52, 8.9, 0.5);
  pg.add(pcol, pcol2);
  pg.add(box(0.1, 0.26, 3.3, M.steelBlack, -2.2, 2.92, 7.4, 0.5));
  pg.add(box(0.1, 0.26, 3.3, M.steelBlack, -8.7, 2.92, 7.4, 0.5));
  for (let i = 0; i <= 17; i++) {
    const zz = 5.85 + i * (3.1 / 17);
    pg.add(box(6.6, 0.125, 0.05, M.batten, -5.45, 2.86, zz, 1.4));
  }
  T.add(pg);
  const rtY = D.slab1[1];
  for (let i = 0; i < 48; i++) {
    RT.add(box(2.72, 0.05, 0.194, M.deck, -7.5, rtY + 0.028, G2.z0 + 0.22 + i * 0.204, 0.5));
  }
  const rr1 = railing({ length: 9.6, mat: M.steelBlack, glassMat: M.glassBalustrade, height: 1.06 });
  rr1.rotation.y = -Math.PI / 2;
  rr1.position.set(U2.x0 - 2.9, rtY, G2.z0 + 0.1);
  const rr2 = railing({ length: 3, mat: M.steelBlack, glassMat: M.glassBalustrade });
  rr2.position.set(G2.x0, rtY, G2.z1 - 0.1);
  const rr3 = railing({ length: 3, mat: M.steelBlack, glassMat: M.glassBalustrade });
  rr3.position.set(G2.x0, rtY, G2.z0 + 0.1);
  RT.add(rr1, rr2, rr3);
  RT.add(slab(G2.x0 - 0.14, G2.x0 + 0.2, rtY, rtY + 1.05, G2.z0 - 0.14, G2.z1 + 0.14, M.concrete, 2.2));
  RT.add(slab(G2.x0 - 0.18, G2.x0 + 0.24, rtY + 1.05, rtY + 1.09, G2.z0 - 0.18, G2.z1 + 0.18, M.alu, 1));
  const F = store.fixtures;
  const fpW = 1.6, fpZ = -2.4;
  F.add(slab(-1.82, -1.5, 0.03, D.h0 - 0.03, fpZ - fpW / 2 - 0.25, fpZ + fpW / 2 + 0.25, M.plasterDark, 1.6));
  F.add(slab(-1.86, -1.78, 0.58, 1.02, fpZ - fpW / 2, fpZ + fpW / 2, M.steelBlack, 0.8));
  const fire = new THREE5.Mesh(boxGeo(0.02, 0.3, fpW - 0.12, 0), new THREE5.MeshStandardMaterial({
    color: 2757640,
    emissive: 16742946,
    emissiveIntensity: 2.4,
    roughness: 1
  }));
  fire.position.set(-1.8, 0.76, fpZ);
  F.add(fire);
  store.animated.push({ type: "fire", mesh: fire });
  const fl2 = new THREE5.PointLight(16747060, 0, 6, 2);
  fl2.position.set(-2.1, 0.9, fpZ);
  F.add(fl2);
  store.lights.push({ light: fl2, base: 3.2, kind: "fire" });
  const strips = [
    [-5.4, D.h0 - 0.06, 2.2, 6, "x"],
    [-5.4, D.h0 - 0.06, -3, 6, "x"],
    [5.8, D.h0 - 0.06, -2, 4.4, "z"],
    [0.5, D.h0 - 0.06, -3.6, 3.2, "x"],
    [4.4, D.h1 - 0.06, 4, 3.6, "x"],
    [-3.4, D.h1 - 0.06, 4.6, 3.4, "x"]
  ];
  strips.forEach((s) => {
    const [x, y, z, len, ax] = s;
    const m = ax === "x" ? box(len, 0.035, 0.09, M.lampWarm, x, y, z, 0) : box(0.09, 0.035, len, M.lampWarm, x, y, z, 0);
    m.castShadow = false;
    (y > 4 ? UW : F).add(m);
    store.emissives.push(m);
  });
  const dl = [];
  for (let i = 0; i < 7; i++) dl.push([-7.6 + i * 1.1, D.h0 - 0.02, 3.9]);
  for (let i = 0; i < 5; i++) dl.push([3.4 + i * 1.2, D.h0 - 0.02, 3.9]);
  dl.forEach((p) => {
    const r = new THREE5.Mesh(new THREE5.CylinderGeometry(0.055, 0.055, 0.02, 12), M.lampWarm);
    r.position.set(p[0], p[1], p[2]);
    F.add(r);
    store.emissives.push(r);
  });
  const lampSpots = [
    [-5.5, 2.4, 1.2, 16763520, 13, 12],
    // 起居
    [-6.4, 2.4, -3.2, 16763520, 9, 10],
    // 起居北侧
    [0.5, 2.3, -3, 16765088, 7, 9],
    // 门厅
    [5.8, 2.4, 0.2, 16767152, 11, 11],
    // 厨房
    [6.6, 2.3, 3.8, 16763024, 10, 10],
    // 餐厅
    [5.4, 2.3 + D.slab1[1], 4.2, 16763024, 10, 10],
    // 主卧
    [-3.6, 2.3 + D.slab1[1], 4.6, 16763024, 8, 9],
    // 卧室 2
    [-3.6, 2.3 + D.slab1[1], 0.4, 16763024, 7, 8],
    // 卧室 3
    [4.6, 2.3 + D.slab1[1], -2.4, 15266047, 6, 8],
    // 主卫
    [0.4, 2.2 + D.slab1[1], -2.6, 16765088, 5, 7],
    // 走廊
    [0, 2.8, 1.4, 16765088, 8, 11]
    // 楼梯厅
  ];
  lampSpots.forEach((p) => {
    const L = new THREE5.PointLight(p[3], 0, p[5], 2);
    L.position.set(p[0], p[1], p[2]);
    (p[1] > 4 ? UW : F).add(L);
    store.lights.push({ light: L, base: p[4], kind: "interior" });
  });
  const ext = [[-6, 0.14, 10.6], [1, 0.14, 10.6], [7, 0.14, 10.6], [0.9, 2.5, -6.6], [-9.6, -0.3, 7], [10.4, -0.3, 3]];
  ext.forEach((p) => {
    const m = new THREE5.Mesh(new THREE5.CylinderGeometry(0.06, 0.06, 0.02, 10), M.lampWarm);
    m.position.set(p[0], p[1], p[2]);
    T.add(m);
    store.emissives.push(m);
    const L = new THREE5.PointLight(16758896, 0, 5, 2);
    L.position.set(p[0], p[1] + 0.3, p[2]);
    T.add(L);
    store.lights.push({ light: L, base: 1.6, kind: "exterior" });
  });
  const pend = new THREE5.Group();
  for (let i = 0; i < 3; i++) {
    const x = 5.6 + i * 0.9;
    pend.add(cyl(6e-3, 6e-3, 1.05, M.steelBlack, x, D.h0 - 0.55, 3.9, 6));
    const sh = new THREE5.Mesh(new THREE5.ConeGeometry(0.16, 0.2, 18, 1, true), M.lampShade);
    sh.position.set(x, D.h0 - 1.12, 3.9);
    sh.rotation.x = Math.PI;
    pend.add(sh);
    const bulb = new THREE5.Mesh(new THREE5.SphereGeometry(0.05, 10, 8), M.lampWarm);
    bulb.position.set(x, D.h0 - 1.2, 3.9);
    pend.add(bulb);
    store.emissives.push(sh, bulb);
  }
  F.add(pend);
  house.userData = store;
  return house;
}
function addBattens(parent, M, elevs) {
  const W = 0.062, DPT = 0.055, PITCH = 0.115;
  const geo = boxGeo(W, 1, DPT, 0);
  elevs.forEach((e) => {
    const items = [];
    const n = Math.floor((e.to - e.from) / PITCH);
    for (let i = 0; i <= n; i++) {
      const u = e.from + 0.05 + i * PITCH;
      if (u > e.to - 0.03) break;
      const os = e.openings.filter((o) => u > o.a - 0.055 - W / 2 && u < o.b + 0.055 + W / 2).sort((p, q2) => p.y0 - q2.y0);
      let y = 0;
      const segs = [];
      for (const o of os) {
        const oy0 = Math.max(0, o.y0 - 0.055), oy1 = Math.min(e.h, o.y1 + 0.055);
        if (oy0 > y + 0.1) segs.push([y, oy0]);
        y = Math.max(y, oy1);
      }
      if (e.h > y + 0.1) segs.push([y, e.h]);
      segs.forEach((sg) => items.push([u, sg[0], sg[1]]));
    }
    const inst = new THREE5.InstancedMesh(geo, M.batten, items.length);
    const m = new THREE5.Matrix4(), q = new THREE5.Quaternion(), sc = new THREE5.Vector3(), tr = new THREE5.Vector3();
    const col = new THREE5.Color();
    items.forEach((it, i) => {
      const [u, s0, s1] = it;
      const hh = s1 - s0;
      sc.set(1, hh, 1);
      if (e.axis === "x") {
        tr.set(u, e.y0 + s0 + hh / 2, e.face + e.nrm * (DPT / 2 + 4e-3));
        q.identity();
      } else {
        tr.set(e.face + e.nrm * (DPT / 2 + 4e-3), e.y0 + s0 + hh / 2, u);
        q.setFromAxisAngle(new THREE5.Vector3(0, 1, 0), Math.PI / 2);
      }
      m.compose(tr, q, sc);
      inst.setMatrixAt(i, m);
      const v = 0.82 + (Math.sin(u * 12.9898 + s0 * 4.1414) * 43758.5453 % 1 + 1) % 1 * 0.3;
      col.setRGB(v, v * (0.97 + (v - 0.9) * 0.2), v * 0.93);
      inst.setColorAt(i, col);
    });
    inst.castShadow = inst.receiveShadow = true;
    inst.frustumCulled = false;
    parent.add(inst);
  });
}

// output/app/world/villa/furniture.js
import * as THREE6 from "three";
var G = 0.03;
var U = 3.69;
function grp(x, y, z, ry = 0) {
  const g = new THREE6.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  return g;
}
function sofa(M, w = 2.6, d = 0.95, arms = true) {
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
  g.add(box(0.36, 0.04, 0.34, M.walnut, 0, 0.66, 0, 0.3));
  g.add(box(0.34, 0.3, 0.035, M.walnut, 0, 0.84, -0.15, 0.3));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) => g.add(cyl(0.013, 0.015, 0.66, M.steelBlack, a * 0.15, 0.33, c * 0.14, 6)));
  return g;
}
function table(M, w, d, h = 0.75, top = null) {
  const g = new THREE6.Group();
  g.add(box(w, 0.045, d, top || M.walnut, 0, h, 0, 1.2));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.06, h - 0.05, 0.06, M.steelBlack, a * (w / 2 - 0.14), (h - 0.05) / 2, b * (d / 2 - 0.12), 0.4)));
  return g;
}
function bed(M, w = 1.8, l = 2.05) {
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
  g.add(box(0.035, h, d, M.walnut, -w / 2, h / 2, 0, 0.9));
  g.add(box(0.035, h, d, M.walnut, w / 2, h / 2, 0, 0.9));
  for (let i = 0; i <= shelves; i++)
    g.add(box(w, 0.032, d, M.walnut, 0, h / shelves * i, 0, 0.9));
  for (let i = 0; i <= shelves - 1; i++) {
    let x = -w / 2 + 0.08;
    while (x < w / 2 - 0.2) {
      const bw = 0.03 + Math.random() * 0.09, bh = 0.17 + Math.random() * 0.08;
      const c = new THREE6.Color().setHSL(0.05 + Math.random() * 0.12, 0.16 + Math.random() * 0.3, 0.28 + Math.random() * 0.45);
      const m = new THREE6.MeshStandardMaterial({ color: c, roughness: 0.85 });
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
  const g = new THREE6.Group();
  g.add(cyl(pot, pot * 0.82, pot * 1.5, M.terracotta, 0, pot * 0.75, 0, 16));
  g.add(cyl(pot * 0.9, pot * 0.9, 0.05, M.plasterDark, 0, pot * 1.46, 0, 14));
  const n = 9 + Math.floor(Math.random() * 4);
  const leafGeo = new THREE6.SphereGeometry(0.125, 7, 5);
  leafGeo.scale(1, 0.16, 1.55);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + Math.random() * 0.6;
    const r = 0.03 + Math.random() * 0.07;
    const len = h * (0.42 + Math.random() * 0.58);
    const tilt = 0.18 + Math.random() * 0.3;
    const dir = new THREE6.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt));
    const base = new THREE6.Vector3(Math.cos(a) * r, pot * 1.5, Math.sin(a) * r);
    const st = cyl(7e-3, 0.011, len, M.greenery, 0, 0, 0, 5);
    st.position.copy(base).add(dir.clone().multiplyScalar(len / 2));
    st.quaternion.setFromUnitVectors(new THREE6.Vector3(0, 1, 0), dir);
    g.add(st);
    const tip = base.clone().add(dir.clone().multiplyScalar(len));
    const nl = 1 + (Math.random() > 0.55 ? 1 : 0);
    for (let j = 0; j < nl; j++) {
      const sc = (0.72 + Math.random() * 0.5) * Math.min(1.35, h);
      const leaf = new THREE6.Mesh(leafGeo, Math.random() > 0.45 ? M.foliage : M.foliage2);
      leaf.scale.setScalar(sc);
      const out = new THREE6.Vector3(Math.cos(a + (j - 0.5) * 0.9), 0.25, Math.sin(a + (j - 0.5) * 0.9)).normalize();
      leaf.position.copy(tip).add(out.clone().multiplyScalar(0.14 * sc)).add(new THREE6.Vector3(0, -0.02, 0));
      leaf.quaternion.setFromUnitVectors(new THREE6.Vector3(0, 0, 1), out);
      leaf.rotateOnAxis(new THREE6.Vector3(0, 0, 1), Math.random() * 3);
      leaf.rotateOnAxis(new THREE6.Vector3(1, 0, 0), -0.25 - Math.random() * 0.3);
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
  const g = new THREE6.Group();
  g.add(cyl(0.14, 0.16, 0.025, M.steelBlack, 0, 0.012, 0, 14));
  g.add(cyl(0.012, 0.012, 1.5, M.steelBlack, 0, 0.75, 0, 8));
  const sh = new THREE6.Mesh(new THREE6.CylinderGeometry(0.15, 0.19, 0.26, 18, 1, true), M.lampShade);
  sh.position.y = 1.56;
  g.add(sh);
  const b = new THREE6.Mesh(new THREE6.SphereGeometry(0.055, 10, 8), M.lampWarm);
  b.position.y = 1.5;
  g.add(b);
  store.emissives.push(sh, b);
  return g;
}
function tableLamp(M, store, s = 1) {
  const g = new THREE6.Group();
  g.add(cyl(0.05, 0.07, 0.02, M.brass, 0, 0.01, 0, 12));
  g.add(cyl(0.014, 0.014, 0.26 * s, M.brass, 0, 0.14 * s, 0, 8));
  const sh = new THREE6.Mesh(new THREE6.CylinderGeometry(0.1 * s, 0.13 * s, 0.17 * s, 16, 1, true), M.lampShade);
  sh.position.y = 0.34 * s;
  g.add(sh);
  const b = new THREE6.Mesh(new THREE6.SphereGeometry(0.04, 8, 6), M.lampWarm);
  b.position.y = 0.32 * s;
  g.add(b);
  store.emissives.push(sh, b);
  return g;
}
var artSeed = 0;
function art(M, w, h) {
  const g = new THREE6.Group();
  g.add(box(w, h, 0.035, M.blackPaint, 0, 0, 0, 0.6));
  const m = new THREE6.MeshStandardMaterial({ map: artwork(++artSeed).map, roughness: 0.92 });
  g.add(box(w - 0.09, h - 0.09, 0.012, m, 0, 0, 0.026, 0));
  return g;
}
function bowl(M, r = 0.14) {
  const g = new THREE6.Mesh(new THREE6.SphereGeometry(r, 14, 8, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48), M.whitePaint);
  g.position.y = r * 0.5;
  g.castShadow = true;
  return g;
}
function vanity(M, w = 1.6) {
  const g = new THREE6.Group();
  g.add(box(w, 0.5, 0.5, M.walnut, 0, 0.62, 0, 1));
  g.add(box(w + 0.04, 0.045, 0.54, M.marble, 0, 0.89, 0, 1));
  g.add(box(w - 0.1, 0.012, 0.02, M.steelBlack, 0, 0.62, 0.26, 0.2));
  const basin = new THREE6.Mesh(new THREE6.CylinderGeometry(0.19, 0.16, 0.11, 20), M.whitePaint);
  basin.position.set(0, 0.965, 0);
  basin.castShadow = true;
  g.add(basin);
  const tap = cyl(0.011, 0.011, 0.26, M.alu, 0, 1.04, -0.19, 8);
  g.add(tap);
  g.add(box(0.02, 0.012, 0.13, M.alu, 0, 1.16, -0.13, 0.2));
  return g;
}
function wc(M) {
  const g = new THREE6.Group();
  g.add(box(0.36, 1, 0.22, M.marble, 0, 0.5, -0.11, 0.8));
  const p = softBox(0.36, 0.36, 0.56, 0.1, M.whitePaint);
  p.position.set(0, 0.42, 0.2);
  g.add(p);
  g.add(box(0.36, 0.05, 0.5, M.whitePaint, 0, 0.42, 0.22, 0));
  return g;
}
function tub(M) {
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
  g.add(box(w, 0.03, d, M.stonePaving, 0, 0.015, 0, 0.9));
  const pane = new THREE6.Mesh(boxGeo(w, 2.1, 0.012, 0), M.glassBalustrade);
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
  const F = new THREE6.Group();
  F.name = "furnishings";
  const up = new THREE6.Group();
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
  const g = new THREE6.Group();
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
  const g = new THREE6.PlaneGeometry(w, h, folds * 4, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, Math.sin(x / w * Math.PI * 2 * folds) * 0.045);
  }
  g.computeVertexNormals();
  const m = new THREE6.Mesh(g, M.curtain);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function lounger(M) {
  const g = new THREE6.Group();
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
  const g = new THREE6.Group();
  g.add(box(len, h, 0.55, M.concreteDark, 0, h / 2, 0, 1.2));
  g.add(box(len - 0.12, 0.08, 0.44, M.plasterDark, 0, h - 0.02, 0, 0.6));
  const n = Math.round(len / 0.34);
  for (let i = 0; i < n; i++) {
    const s = new THREE6.Mesh(new THREE6.IcosahedronGeometry(0.2 + Math.random() * 0.11, 0), Math.random() > 0.5 ? M.foliage : M.foliageDark);
    s.position.set(-len / 2 + len / n * (i + 0.5) + (Math.random() - 0.5) * 0.1, h + 0.12 + Math.random() * 0.1, (Math.random() - 0.5) * 0.22);
    s.scale.y = 0.8;
    s.castShadow = true;
    g.add(s);
    if (Math.random() > 0.5) {
      const gr = new THREE6.Mesh(new THREE6.ConeGeometry(0.05, 0.55, 4), M.foliage2);
      gr.position.copy(s.position).add(new THREE6.Vector3(0.1, 0.22, 0.05));
      gr.rotation.z = (Math.random() - 0.5) * 0.5;
      g.add(gr);
    }
  }
  return g;
}

// output/app/world/villa.js
var DAY_SKY = new THREE7.Color(12375792);
var DUSK_SKY = new THREE7.Color(7036782);
var GROUND_BOUNCE = new THREE7.Color(6117956);
function makeVilla(site, atmosphere, cfg = {}) {
  const M = buildMaterials();
  for (const k of ["steelDark", "steelBlack", "brass", "alu", "mirror"])
    if (M[k]) M[k].metalness = Math.min(M[k].metalness, 0.28);
  M.glass.opacity = 0.34;
  M.glass.color.setHex(13361124);
  const house = buildHouse(M);
  const store = house.userData;
  const furniture = buildFurniture(M, store);
  const group = new THREE7.Group();
  group.name = "villa";
  group.add(house, furniture);
  const S = cfg.scale ?? 1;
  group.position.set(site.x, site.y, site.z);
  group.rotation.y = Math.PI / 2 - site.rot;
  group.scale.setScalar(S);
  let triangles = 0, parts = 0;
  group.traverse((o) => {
    if (!o.isMesh) return;
    parts++;
    if (o.material && o.material.transparent) o.castShadow = false;
    const g = o.geometry;
    const n = (g.index ? g.index.count : g.attributes.position.count) / 3;
    triangles += n * (o.isInstancedMesh ? o.count : 1);
  });
  const sun = new THREE7.DirectionalLight(16777215, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -24 * S;
  sc.right = 24 * S;
  sc.top = 24 * S;
  sc.bottom = -24 * S;
  sc.near = 1;
  sc.far = 170 * S;
  sc.updateProjectionMatrix();
  sun.shadow.bias = -6e-4 * S;
  sun.shadow.normalBias = 0.05 * S;
  sun.target.position.set(site.x, site.y + 3 * S, site.z);
  const hemi = new THREE7.HemisphereLight(DAY_SKY.getHex(), GROUND_BOUNCE.getHex(), 0.6);
  hemi.position.set(site.x, site.y + 10 * S, site.z);
  const lights = new THREE7.Group();
  lights.name = "villa-lights";
  lights.add(sun, sun.target, hemi);
  const SHADOW_RANGE = (cfg.shadowRange ?? 150) * S;
  const centre = new THREE7.Vector3(site.x, site.y + 3 * S, site.z);
  const warm = new THREE7.Color(16773858);
  function setTime(sunDir, sunColor, sunLevel, dayF, moonF) {
    sun.position.set(
      centre.x + sunDir.x * 80 * S,
      centre.y + Math.max(0.04, sunDir.y) * 80 * S,
      centre.z + sunDir.z * 80 * S
    );
    sun.color.copy(sunColor);
    sun.intensity = 3.8 * Math.max(0, sunLevel);
    hemi.color.copy(DUSK_SKY).lerp(DAY_SKY, dayF);
    hemi.intensity = 0.1 + 0.62 * dayF + 0.14 * moonF * (1 - dayF);
    const interior = 1 - dayF;
    for (const o of store.lights) {
      if (!o.warm) o.warm = o.light.color.clone();
      if (o.kind === "exterior") o.light.intensity = o.base * Math.max(0, interior * 1.2 - 0.15);
      else if (o.kind === "fire") o.light.intensity = o.base * (0.35 + 0.65 * interior);
      else {
        o.light.intensity = o.base * (0.3 + 0.7 * interior) * (1 - dayF * 0.35);
        o.light.color.copy(o.warm).lerp(warm, dayF * 0.6);
      }
    }
    for (const m of store.emissives)
      m.material.emissiveIntensity = (m.material === M.lampWarm ? 1.1 : 0.32) * (0.06 + interior * 1.5);
  }
  function update(cameraPosition) {
    sun.castShadow = cameraPosition.distanceToSquared(centre) < SHADOW_RANGE * SHADOW_RANGE;
  }
  return { group, lights, setTime, update, store, triangles, parts };
}

// .tmp/extract/entries/FurnishedVilla.js
function createFurnishedVilla(params = {}) {
  const site = params.site ?? { x: 0, y: 0, z: 0, rot: Math.PI / 2 };
  const scale = params.scale ?? 1;
  const shadowRange = params.shadowRange ?? 150;
  const atmosphere = params.atmosphere ?? null;
  return makeVilla(site, atmosphere, { scale, shadowRange });
}
export {
  createFurnishedVilla
};
