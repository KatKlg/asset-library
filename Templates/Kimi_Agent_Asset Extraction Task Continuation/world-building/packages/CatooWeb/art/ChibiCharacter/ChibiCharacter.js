/**
 * ChibiCharacter — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/ChibiCharacter.js
import * as THREE7 from "three/webgpu";

// output/app/world/actor/rng.js
function makeRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (lo, hi) => lo + next() * (hi - lo),
    int: (lo, hi) => Math.floor(lo + next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    // 加权抽取：条目为 [值, 权重]
    weighted: (entries) => {
      let total = 0;
      for (const e of entries) total += e[1];
      let r = next() * total;
      for (const e of entries) {
        r -= e[1];
        if (r <= 0) return e[0];
      }
      return entries[entries.length - 1][0];
    },
    chance: (p) => next() < p
  };
}

// output/app/world/actor/dna.js
var SKINS = [
  { base: "#f6ded8", ink: "#3a2b26" },
  { base: "#f7e6d2", ink: "#3a2b26" },
  { base: "#f2cfb2", ink: "#3a2823" },
  { base: "#e6b48d", ink: "#33231d" },
  { base: "#d19a6d", ink: "#2e1f19" },
  { base: "#b3784c", ink: "#241812" },
  { base: "#8d5a37", ink: "#1e1310" },
  { base: "#6d4227", ink: "#1a100c" }
];
var HAIRS = [
  "#b0a2cf",
  "#a5a099",
  "#6b4c39",
  "#4a3527",
  "#2b2426",
  "#bd8551",
  "#cfb173",
  "#e7e0d1",
  "#79608e",
  "#c2939f",
  "#8a8c74",
  "#55432f",
  "#dcc08c",
  "#bcbab2"
];
var CAPS = ["#5eb0dd", "#4f9fd0", "#7fc0e2"];
var SHIRTS = [
  "#7d93a8",
  "#8ba57f",
  "#c2795e",
  "#e2d7c2",
  "#cfa95e",
  "#8d7396",
  "#5f6670",
  "#c58f9c",
  "#6f9c9a",
  "#b0665f",
  "#d8c691",
  "#4f5f6e",
  "#a8a08f"
];
var PANTS = ["#4a5460", "#5c5245", "#3f4a3e", "#6b5a49", "#4b4550", "#2f3640", "#776854"];
var SHOES = ["#33302c", "#4a3f36", "#e2ddd2", "#5b4a52", "#2c3540"];
var HAIR_KINDS = [
  // 下缘高度以头部局部 Y 计。front = 刘海线，side/back = 垂到多低。
  { id: "bob", front: 0.3, side: -0.52, back: -0.7, flare: 0.03, thick: 0.075, w: 22 },
  { id: "bowl", front: 0.34, side: -0.16, back: -0.34, flare: 0.01, thick: 0.085, w: 16 },
  { id: "crop", front: 0.44, side: 0.02, back: -0.14, flare: 0, thick: 0.07, w: 12 },
  { id: "long", front: 0.31, side: -1.45, back: -1.7, flare: 0.09, thick: 0.08, w: 11 },
  { id: "veil", front: 0.27, side: -1.95, back: -2.15, flare: 0.12, thick: 0.085, w: 5 },
  { id: "lob", front: 0.3, side: -0.95, back: -1.12, flare: 0.06, thick: 0.078, w: 10 },
  { id: "pixie", front: 0.38, side: -0.34, back: -0.5, flare: 0.02, thick: 0.072, w: 12 },
  { id: "cap", front: 0.52, side: 0.44, back: 0.38, flare: 0, thick: 0.055, w: 7 },
  { id: "bald", front: 1.1, side: 1.1, back: 1.1, flare: 0, thick: 0, w: 5 }
];
var EYES = [
  ["round", 22],
  ["dot", 17],
  ["screen", 9],
  ["sparkle", 9],
  ["wide", 8],
  ["happy", 8],
  ["sleepy", 7],
  ["angry", 7],
  ["line", 5],
  ["cross", 3],
  ["heart", 3]
];
var BROWS = [["none", 34], ["thin", 24], ["angry", 16], ["worried", 10], ["flat", 10], ["thick", 6]];
var MOUTHS = [["w", 18], ["line", 16], ["smile", 14], ["o", 10], ["grit", 9], ["smirk", 9], ["pout", 8], ["open", 8], ["flat", 8]];
var MARKS = [
  ["none", 58],
  ["glassesRound", 6],
  ["glassesSquare", 5],
  ["plaster", 8],
  ["freckles", 7],
  ["mole", 6],
  ["blushLines", 5],
  ["diamond", 4],
  ["eyepatch", 3],
  ["tear", 3]
];
function makeDna(seed) {
  const r = makeRng(seed);
  const skinIdx = r.weighted([[0, 20], [1, 18], [2, 15], [3, 12], [4, 11], [5, 9], [6, 8], [7, 5]]);
  const skin = SKINS[skinIdx];
  const kind = { ...r.weighted(HAIR_KINDS.map((k) => [k, k.w])) };
  const bald = kind.id === "bald";
  const capped = kind.id === "cap" && r.chance(0.55);
  const head = {
    p: r.weighted([[2, 34], [2.3, 22], [2.8, 18], [3.6, 16], [4.6, 10]]),
    rx: r.range(0.94, 1.06),
    ry: r.range(0.94, 1.08),
    rz: r.range(0.88, 0.98),
    taper: r.range(0, 0.14),
    // 正 = 下巴更窄
    bulge: r.range(0, 0.07)
    // 脸颊饱满度
  };
  const hair = {
    ...kind,
    bald,
    color: bald ? null : r.pick(capped ? CAPS : HAIRS),
    dipSide: kind.id === "bob" || kind.id === "lob" ? r.chance(0.45) ? r.range(0.3, 0.75) : 0 : 0,
    part: r.chance(0.22) ? r.range(0.05, 0.13) : 0,
    waveAmp: capped ? 0 : r.range(0.02, 0.07) * (kind.id === "long" || kind.id === "veil" || kind.id === "lob" ? 2.2 : 1),
    waveFreq: Math.round(r.range(7, 13)),
    strandAmp: capped ? 0 : r.range(0.016, 0.042),
    wavePhase: r.range(0, Math.PI * 2),
    spiky: r.chance(0.25),
    slant: r.chance(0.45) ? r.range(-0.12, 0.12) : 0,
    // 斜刘海
    ahoge: !capped && r.chance(0.2),
    band: bald || capped ? r.chance(0.55) : ["crop", "pixie", "bowl"].includes(kind.id) ? r.chance(0.1) : false,
    bandColor: r.pick(CAPS),
    capped
  };
  const eyes = r.weighted(EYES);
  const face = {
    ink: skin.ink,
    eyes,
    wink: (eyes === "round" || eyes === "dot" || eyes === "sparkle") && r.chance(0.14),
    brows: r.weighted(BROWS),
    mouth: r.weighted(MOUTHS),
    mark: r.weighted(MARKS),
    blush: r.chance(0.62),
    nose: r.weighted([["none", 62], ["dot", 22], ["line", 16]]),
    eyeGap: r.range(14.5, 19.5),
    eyeY: r.range(45, 53),
    eyeRx: r.range(6.2, 8.9),
    eyeRy: r.range(6.6, 9.8),
    mouthOff: r.range(16, 21),
    tilt: r.range(-4, 4),
    side: r.chance(0.5) ? 1 : -1
    // 不对称标记落在哪一侧
  };
  face.scale = r.range(2.3, 2.58);
  const shirt = r.pick(SHIRTS);
  const width = r.range(0.52, 0.68);
  const height = r.range(0.58, 0.76);
  const body = {
    shirt,
    pants: r.pick(PANTS),
    shoe: r.pick(SHOES),
    stripe: r.chance(0.26),
    stripeCol: r.pick(SHIRTS),
    stripeFreq: r.weighted([[2.2, 10], [3.4, 10], [4.6, 6]]),
    // 躯干轮廓（超椭球，与头骨同一种图元）
    p: r.range(2.6, 4.2),
    width,
    height,
    depth: width * r.range(0.62, 0.74),
    taper: r.range(-0.2, 0.08),
    // 负 = 宽肩
    bulge: r.range(0, 0.1),
    armLen: height * 1.52 + r.range(0.06, 0.24),
    armR: width * r.range(0.24, 0.29),
    spread: r.range(0.3, 0.62),
    sleeve: r.chance(0.45) ? r.range(0.54, 0.7) : r.range(0.15, 0.26),
    legLen: height * 1.95 + r.range(0, 0.28),
    legR: width * r.range(0.25, 0.3),
    stance: r.range(0.44, 0.58),
    footLift: r.range(0.11, 0.16)
  };
  return {
    seed,
    skin: skin.base,
    ink: skin.ink,
    head,
    hair,
    face,
    body,
    scale: r.range(0.93, 1.05),
    tilt: r.range(-0.07, 0.07)
  };
}

// output/app/world/actor/character.js
import * as THREE6 from "three/webgpu";

// output/app/world/actor/geometry.js
import * as THREE from "three/webgpu";
function headPoint(dx, dy, dz, h, pad = 0, out = new THREE.Vector3()) {
  const p = h.p;
  const k = Math.pow(
    Math.pow(Math.abs(dx), p) + Math.pow(Math.abs(dy), p) + Math.pow(Math.abs(dz), p),
    -1 / p
  );
  const x = dx * k, y = dy * k, z = dz * k;
  const s = 1 + h.taper * y + h.bulge * (1 - y * y);
  return out.set(x * (h.rx + pad) * s, y * (h.ry + pad), z * (h.rz + pad) * s);
}
function dirFrom(phi, th, out = new THREE.Vector3()) {
  const sp = Math.sin(phi);
  return out.set(sp * Math.sin(th), Math.cos(phi), sp * Math.cos(th));
}
function gridGeometry(pos2, cols, rows) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3));
  const idx = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
function buildBlob(h, segs = 72, rings = 52) {
  const pos2 = [];
  const v = new THREE.Vector3(), d = new THREE.Vector3();
  for (let j = 0; j <= rings; j++) {
    const phi = j / rings * Math.PI;
    for (let i = 0; i <= segs; i++) {
      dirFrom(phi, i / segs * Math.PI * 2, d);
      headPoint(d.x, d.y, d.z, h, 0, v);
      pos2.push(v.x, v.y, v.z);
    }
  }
  const geo = gridGeometry(pos2, segs, rings);
  geo.computeBoundingBox();
  return geo;
}
function buildTube(curve, radiusAt, along = 20, radial = 9) {
  const pos2 = [];
  const up = new THREE.Vector3(0, 0, 1);
  const tan = new THREE.Vector3(), nx = new THREE.Vector3(), ny = new THREE.Vector3();
  const pt = new THREE.Vector3();
  for (let s = 0; s <= along; s++) {
    const t = s / along;
    curve.getPoint(t, pt);
    curve.getTangent(t, tan).normalize();
    nx.crossVectors(tan, up);
    if (nx.lengthSq() < 1e-6) nx.set(1, 0, 0);
    nx.normalize();
    ny.crossVectors(nx, tan).normalize();
    const r = radiusAt(t);
    for (let i = 0; i <= radial; i++) {
      const a = i / radial * Math.PI * 2;
      const cx = Math.cos(a) * r, cy = Math.sin(a) * r;
      pos2.push(
        pt.x + nx.x * cx + ny.x * cy,
        pt.y + nx.y * cx + ny.y * cy,
        pt.z + nx.z * cx + ny.z * cy
      );
    }
  }
  return gridGeometry(pos2, radial, along);
}
function mergeGeos(list) {
  const skinned = list.length > 0 && list.every((g) => g.attributes.skinIndex);
  const pos2 = [], idx = [], si = [], sw = [];
  let base = 0;
  for (const g of list) {
    const p = g.attributes.position.array;
    for (let i = 0; i < p.length; i++) pos2.push(p[i]);
    if (skinned) {
      const a = g.attributes.skinIndex.array, b = g.attributes.skinWeight.array;
      for (let i = 0; i < a.length; i++) {
        si.push(a[i]);
        sw.push(b[i]);
      }
    }
    const ix = g.index.array;
    for (let i = 0; i < ix.length; i++) idx.push(ix[i] + base);
    base += p.length / 3;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3));
  if (skinned) {
    out.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
    out.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  }
  out.setIndex(idx);
  out.computeVertexNormals();
  return out;
}
function skinConst(geo, bone) {
  const n2 = geo.attributes.position.count;
  const si = new Uint16Array(n2 * 4), sw = new Float32Array(n2 * 4);
  for (let i = 0; i < n2; i++) {
    si[i * 4] = bone;
    sw[i * 4] = 1;
  }
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}
function skinSplitY(geo, jointY, blend, above, below) {
  const p = geo.attributes.position.array;
  const n2 = geo.attributes.position.count;
  const si = new Uint16Array(n2 * 4), sw = new Float32Array(n2 * 4);
  for (let i = 0; i < n2; i++) {
    let t = (p[i * 3 + 1] - (jointY - blend)) / (2 * blend);
    t = Math.min(1, Math.max(0, t));
    const wa = t * t * (3 - 2 * t);
    si[i * 4] = above;
    sw[i * 4] = wa;
    si[i * 4 + 1] = below;
    sw[i * 4 + 1] = 1 - wa;
  }
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}
function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
function hemAt(hair, th) {
  let a = th % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  if (a > Math.PI) a = Math.PI * 2 - a;
  let y = hair.front + (hair.side - hair.front) * smoothstep(0.3 * Math.PI, 0.56 * Math.PI, a);
  y += (hair.back - y) * smoothstep(0.62 * Math.PI, 0.94 * Math.PI, a);
  if (hair.dipSide > 0) {
    for (const at of [Math.PI / 2, -Math.PI / 2]) {
      let dd = th - at;
      while (dd > Math.PI) dd -= Math.PI * 2;
      while (dd < -Math.PI) dd += Math.PI * 2;
      y -= hair.dipSide * Math.exp(-(dd * dd) / (2 * 0.26 * 0.26));
    }
  }
  if (hair.part > 0) {
    let dd = th;
    while (dd > Math.PI) dd -= Math.PI * 2;
    while (dd < -Math.PI) dd += Math.PI * 2;
    y += hair.part * Math.exp(-(dd * dd) / (2 * 0.26 * 0.26));
  }
  const w = hair.spiky ? Math.abs(Math.sin(th * hair.waveFreq + hair.wavePhase)) : Math.sin(th * hair.waveFreq + hair.wavePhase) * 0.5 + 0.5;
  const front = Math.max(0, Math.cos(th)) ** 2;
  y -= hair.waveAmp * w * (0.55 + 0.95 * front);
  return y + hair.slant * Math.sin(th) * front;
}
function buildHair(h, hair, AZ = 128, M = 30) {
  const SCALP = 34, DROP = 26, PHI_MAX = Math.PI * 0.66, MAX_FALL = 3.2;
  const pos2 = [];
  const v = new THREE.Vector3(), d = new THREE.Vector3();
  const rs = new Float64Array(SCALP + DROP + 1);
  const ys = new Float64Array(SCALP + DROP + 1);
  const arc = new Float64Array(SCALP + DROP + 1);
  for (let i = 0; i <= AZ; i++) {
    const th = i / AZ * Math.PI * 2;
    const cth = Math.cos(th), sth = Math.sin(th);
    const rip = hair.strandAmp * Math.cos(th * hair.waveFreq + hair.wavePhase);
    for (let k = 0; k <= SCALP; k++) {
      dirFrom(k / SCALP * PHI_MAX, th, d);
      headPoint(d.x, d.y, d.z, h, hair.thick, v);
      rs[k] = Math.hypot(v.x, v.z);
      ys[k] = v.y;
    }
    const rEnd = rs[SCALP], yEnd = ys[SCALP];
    for (let k = 1; k <= DROP; k++) {
      const f = k / DROP;
      rs[SCALP + k] = rEnd * (1 + hair.flare * f);
      ys[SCALP + k] = yEnd - f * MAX_FALL;
    }
    arc[0] = 0;
    for (let k = 1; k < rs.length; k++) {
      arc[k] = arc[k - 1] + Math.hypot(rs[k] - rs[k - 1], ys[k] - ys[k - 1]);
    }
    const hem = Math.min(hemAt(hair, th), ys[0] - 0.02);
    let sEnd = arc[arc.length - 1];
    for (let k = 1; k < ys.length; k++) {
      if (ys[k] <= hem) {
        const t = (ys[k - 1] - hem) / (ys[k - 1] - ys[k] || 1);
        sEnd = arc[k - 1] + t * (arc[k] - arc[k - 1]);
        break;
      }
    }
    let cur = 0;
    for (let m = 0; m <= M; m++) {
      const target = m / M * sEnd;
      while (cur < arc.length - 2 && arc[cur + 1] < target) cur++;
      const seg = arc[cur + 1] - arc[cur] || 1;
      const t = Math.min(1, Math.max(0, (target - arc[cur]) / seg));
      const f = m / M;
      const r = (rs[cur] + (rs[cur + 1] - rs[cur]) * t) * (1 + rip * smoothstep(0.1, 0.55, f));
      const y = ys[cur] + (ys[cur + 1] - ys[cur]) * t;
      pos2.push(sth * r, y, cth * r);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3));
  const idx = [];
  for (let i = 0; i < AZ; i++) {
    for (let m = 0; m < M; m++) {
      const a = i * (M + 1) + m, b = a + 1, c = a + (M + 1), dd = c + 1;
      idx.push(a, b, c, b, dd, c);
    }
  }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
function phiForY(target, th, h, pad) {
  let lo = 0, hi = Math.PI;
  const d = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    dirFrom(mid, th, d);
    headPoint(d.x, d.y, d.z, h, pad, v);
    if (v.y > target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
function buildBand(h, y, halfH, pad, AZ = 96) {
  const pos2 = [];
  const d = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= AZ; i++) {
    const th = i / AZ * Math.PI * 2;
    for (let j = 0; j <= 1; j++) {
      const ty = y + (j === 0 ? halfH : -halfH);
      dirFrom(phiForY(ty, th, h, pad), th, d);
      headPoint(d.x, d.y, d.z, h, pad, v);
      pos2.push(v.x, ty, v.z);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3));
  const idx = [];
  for (let i = 0; i < AZ; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d2 = a + 3;
    idx.push(a, b, c, b, d2, c);
  }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
function buildAhoge(h, seed = 0) {
  const d = new THREE.Vector3(), root = new THREE.Vector3();
  dirFrom(0.28, seed * 0.8, d);
  headPoint(d.x, d.y, d.z, h, 0.05, root);
  const curve = new THREE.CatmullRomCurve3([
    root.clone(),
    root.clone().add(new THREE.Vector3(0.03, 0.2, 0.02)),
    root.clone().add(new THREE.Vector3(-0.13, 0.34, 0)),
    root.clone().add(new THREE.Vector3(-0.04, 0.44, -0.03)),
    root.clone().add(new THREE.Vector3(0.11, 0.41, -0.02))
  ]);
  return buildTube(curve, (t) => 0.075 * Math.pow(1 - t, 0.55) + 6e-3, 22, 8);
}

// output/app/world/actor/rig.js
import * as THREE2 from "three/webgpu";
function buildRig(dna) {
  const h = dna.head, b = dna.body;
  const torsoY = -(h.ry + b.height * 0.8);
  const pelvisY = torsoY - b.height * 0.84;
  const shoulderY = torsoY + b.height * 0.5;
  const sy = 0.5;
  const xr = Math.pow(Math.max(0, 1 - Math.abs(sy) ** b.p), 1 / b.p);
  const shoulderX = b.width * xr * (1 + b.taper * sy + b.bulge * (1 - sy * sy)) * 0.84;
  const upperArm = b.armLen * 0.47;
  const foreArm = b.armLen * 0.4;
  const handLen = b.armLen * 0.13;
  const hipJointY = torsoY - b.height * 0.6;
  const hipX = b.width * b.stance * 0.82;
  const thigh = b.legLen * 0.5;
  const shin = b.legLen * 0.5;
  const bones = [];
  const byName = {};
  const make = (name, parent, wx, wy, wz) => {
    const bone = new THREE2.Bone();
    bone.name = name;
    const w = parent ? parent.userData.w : [0, 0, 0];
    bone.position.set(wx - w[0], wy - w[1], wz - w[2]);
    bone.userData.w = [wx, wy, wz];
    if (parent) parent.add(bone);
    bones.push(bone);
    byName[name] = bone;
    return bone;
  };
  const hips = make("hips", null, 0, pelvisY, 0);
  const spine = make("spine", hips, 0, torsoY - b.height * 0.18, 0);
  const chest = make("chest", spine, 0, torsoY + b.height * 0.3, 0);
  const neck = make("neck", chest, 0, torsoY + b.height * 0.86, 0);
  make("head", neck, 0, 0, 0);
  const armZ = 0.02;
  for (const [tag, side] of [["L", -1], ["R", 1]]) {
    const s0 = make(`arm${tag}0`, chest, side * shoulderX, shoulderY, armZ);
    const s1 = make(`arm${tag}1`, s0, side * shoulderX, shoulderY - upperArm, armZ);
    make(`arm${tag}2`, s1, side * shoulderX, shoulderY - upperArm - foreArm, armZ);
  }
  for (const [tag, side] of [["L", -1], ["R", 1]]) {
    const l0 = make(`leg${tag}0`, hips, side * hipX, hipJointY, 0);
    const l1 = make(`leg${tag}1`, l0, side * hipX, hipJointY - thigh, 0);
    make(`leg${tag}2`, l1, side * hipX, hipJointY - thigh - shin, 0);
  }
  hips.updateMatrixWorld(true);
  const skeleton = new THREE2.Skeleton(bones);
  const index = {};
  bones.forEach((bone, i) => {
    index[bone.name] = i;
  });
  return {
    root: hips,
    skeleton,
    bones: byName,
    index,
    metrics: {
      torsoY,
      pelvisY,
      shoulderY,
      shoulderX,
      armZ,
      upperArm,
      foreArm,
      handLen,
      hipJointY,
      hipX,
      thigh,
      shin,
      elbowY: shoulderY - upperArm,
      wristY: shoulderY - upperArm - foreArm,
      kneeY: hipJointY - thigh,
      ankleY: hipJointY - thigh - shin
    }
  };
}
function restPose(dna) {
  const b = dna.body;
  const spread = 0.22 + b.spread * 0.48;
  return {
    hips: [0, 0, 0],
    spine: [0, 0, 0],
    chest: [0, 0, 0],
    neck: [0, 0, 0],
    head: [0, 0, 0],
    armL0: [0.04, 0, -spread],
    armL1: [0.1, 0, -0.05],
    armL2: [0, 0, 0],
    armR0: [0.04, 0, spread],
    armR1: [0.1, 0, 0.05],
    armR2: [0, 0, 0],
    legL0: [0, 0, -0.03],
    legL1: [0.05, 0, 0],
    legL2: [0, 0, 0],
    legR0: [0, 0, 0.03],
    legR1: [0.05, 0, 0],
    legR2: [0, 0, 0]
  };
}
function applyPose(rig, pose) {
  const e = new THREE2.Euler();
  for (const name in pose) {
    const bone = rig.bones[name];
    if (!bone) continue;
    e.set(pose[name][0], pose[name][1], pose[name][2]);
    bone.quaternion.setFromEuler(e);
  }
}

// output/app/world/actor/body.js
import * as THREE4 from "three/webgpu";

// output/app/world/actor/materials.js
import * as THREE3 from "three/webgpu";
import {
  Fn,
  uniform,
  texture,
  varying,
  float,
  vec2,
  vec3,
  normalize,
  dot,
  mix,
  max,
  clamp,
  pow,
  smoothstep as smoothstep2,
  step,
  fract,
  asin,
  positionGeometry,
  normalGeometry,
  positionWorld,
  normalWorld,
  cameraPosition,
  faceDirection
} from "three/tsl";
var W = null;
function configure(env) {
  W = env;
}
function makeClay(color, opts = {}) {
  const m = new THREE3.MeshBasicNodeMaterial();
  const u = {
    color: uniform(new THREE3.Color(color)),
    frame: uniform(new THREE3.Vector2(0, 0.5)),
    faceCenter: uniform(new THREE3.Vector2()),
    faceSize: uniform(new THREE3.Vector2(1, 1)),
    half: uniform(new THREE3.Vector2(1, 1)),
    wrap: uniform(0.45),
    fringeY: uniform(99),
    fringe: uniform(0),
    stripe: uniform(new THREE3.Color("#ffffff")),
    stripeFreq: uniform(3),
    stripeMix: uniform(0),
    topDark: uniform(0)
  };
  m.colorNode = Fn(() => {
    const vObj = varying(positionGeometry, "vObj");
    const vObjN = varying(normalGeometry, "vObjN");
    const base = vec3(u.color).toVar();
    if (opts.stripe) {
      const band = smoothstep2(0.46, 0.54, fract(vObj.y.mul(u.stripeFreq)));
      base.assign(mix(base, u.stripe, band.mul(u.stripeMix)));
    }
    if (opts.face) {
      const nx = clamp(vObj.x.div(u.half.x), -1, 1).toVar();
      const px = mix(nx, asin(nx).div(Math.PI / 2), u.wrap).mul(u.half.x);
      const fuv = vec2(px, vObj.y).sub(u.faceCenter).div(u.faceSize).add(0.5).toVar();
      const facing = smoothstep2(0.02, 0.42, vObjN.z);
      const inside = step(0, fuv.x).mul(step(fuv.x, 1)).mul(step(0, fuv.y)).mul(step(fuv.y, 1));
      const f = texture(opts.face, clamp(fuv, 0, 1).mul(0.5).add(u.frame));
      base.assign(mix(base, f.xyz, f.w.mul(facing).mul(inside)));
    }
    const sh = smoothstep2(u.fringeY.sub(0.1), u.fringeY.add(0.22), vObj.y);
    base.mulAssign(mix(float(1), float(0.66), sh.mul(u.fringe)));
    base.mulAssign(mix(
      float(1),
      float(0.8),
      u.topDark.mul(clamp(vObj.y.negate(), 0, 1))
    ));
    const N = normalize(normalWorld).mul(faceDirection).toVar();
    const V = normalize(cameraPosition.sub(positionWorld));
    const L = W.rig.sunDir;
    const lit = W.shadow ? texture(W.shadow.tex, positionWorld.xz.div(W.worldScale)).level(0).x : float(1);
    const sunRad = W.rig.sunColor.mul(W.rig.sunStrength).toVar();
    const skyRad = W.atmosphere.inscatter(vec3(0, 1, 0)).mul(W.rig.skyStrength).add(W.rig.moonFill).toVar();
    const moonRad = W.rig.moonRad.mul(smoothstep2(-0.35, 1, dot(N, W.rig.moonDir)));
    const diff = pow(clamp(dot(N, L).mul(0.5).add(0.5), 0, 1), 1.4);
    const hemi = N.y.mul(0.5).add(0.5);
    const col = base.mul(
      sunRad.mul(diff.mul(lit).add(0.06)).add(moonRad).add(skyRad.mul(hemi.mul(0.55).add(0.45)))
    ).toVar();
    const rim = pow(max(dot(N, V), 0).oneMinus(), 3.4);
    col.addAssign(base.mul(rim).mul(sunRad.mul(0.22).add(skyRad.mul(0.55))));
    return W.atmosphere.aerial(col, positionWorld, cameraPosition);
  })();
  m.u = u;
  return m;
}
function makeContactShadow() {
  const m = new THREE3.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  const alpha = uniform(0.5);
  m.colorNode = vec3(0);
  m.opacityNode = Fn(() => {
    const d = positionGeometry.xz.length().mul(2);
    return smoothstep2(1, 0.45, d).mul(alpha);
  })();
  m.u = { alpha };
  return m;
}

// output/app/world/actor/body.js
var ARM_RINGS = 20;
var LEG_RINGS = 20;
var RADIAL = 10;
var smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
var bump = (t, at, w) => Math.exp(-((t - at) ** 2) / (2 * w * w));
function straight(x, yTop, yBot, z) {
  return new THREE4.LineCurve3(new THREE4.Vector3(x, yTop, z), new THREE4.Vector3(x, yBot, z));
}
function buildBody(dna, rig, skinMat) {
  const b = dna.body, m = rig.metrics, ix = rig.index;
  const g = new THREE4.Group();
  g.userData.kind = "body";
  const armRadius = (t) => b.armR * (1 + 0.13 * (1 - smooth(0, 0.24, t))) * (1 - 0.3 * t) * (1 + 0.1 * bump(t, 0.62, 0.13));
  const legRadius = (t) => b.legR * (1 + 0.17 * (1 - smooth(0, 0.34, t))) * (1 - 0.32 * t) * (1 + 0.22 * bump(t, 0.6, 0.12));
  const shirt = [], skin = [], pants = [], shoes = [];
  shirt.push(skinConst(
    buildBlob({ p: b.p, rx: b.width, ry: b.height, rz: b.depth, taper: b.taper, bulge: b.bulge }, 40, 30).translate(0, m.torsoY, 0),
    ix.spine
  ));
  const armBlend = m.upperArm * 0.34;
  const legBlend = m.thigh * 0.32;
  for (const [tag, side] of [["L", -1], ["R", 1]]) {
    const x = side * m.shoulderX;
    const hr = b.armR * 0.86;
    skin.push(skinSplitY(
      buildTube(straight(x, m.shoulderY, m.wristY, m.armZ), armRadius, ARM_RINGS, RADIAL),
      m.elbowY,
      armBlend,
      ix[`arm${tag}0`],
      ix[`arm${tag}1`]
    ));
    skin.push(skinConst(
      buildBlob({ p: 2.4, rx: hr * 1.15, ry: hr * 1.52, rz: hr * 0.82, taper: 0.12, bulge: 0.06 }, 22, 16).translate(x, m.wristY - hr * 1.18, m.armZ),
      ix[`arm${tag}2`]
    ));
    skin.push(skinConst(
      buildBlob({ p: 2.2, rx: hr * 0.4, ry: hr * 0.7, rz: hr * 0.4, taper: 0, bulge: 0 }, 16, 12).translate(x - side * hr * 0.92, m.wristY - hr * 0.85, m.armZ + hr * 0.32),
      ix[`arm${tag}2`]
    ));
    const sleeveY = m.shoulderY - (m.shoulderY - m.wristY) * b.sleeve;
    const capR = armRadius(0) * 1.12;
    shirt.push(skinConst(
      buildBlob({ p: 2.3, rx: capR, ry: capR * 1.02, rz: capR, taper: 0, bulge: 0 }, 20, 14).translate(x, m.shoulderY, m.armZ),
      ix[`arm${tag}0`]
    ));
    shirt.push(skinSplitY(
      buildTube(
        straight(x, m.shoulderY, sleeveY, m.armZ),
        (t) => armRadius(t * b.sleeve) * 1.12 + 8e-3,
        12,
        RADIAL
      ),
      m.elbowY,
      armBlend,
      ix[`arm${tag}0`],
      ix[`arm${tag}1`]
    ));
    const lx = side * m.hipX;
    const ar = legRadius(1);
    pants.push(skinSplitY(
      buildTube(straight(lx, m.hipJointY + b.legR * 0.4, m.ankleY, 0), legRadius, LEG_RINGS, RADIAL),
      m.kneeY,
      legBlend,
      ix[`leg${tag}0`],
      ix[`leg${tag}1`]
    ));
    const fh = b.footLift;
    shoes.push(skinConst(
      buildBlob({ p: 3.4, rx: ar * 1.22, ry: fh * 0.6, rz: ar * 2.1, taper: 0, bulge: 0 }, 22, 16).translate(lx, m.ankleY - fh * 0.62, ar * 0.66),
      ix[`leg${tag}2`]
    ));
    shoes.push(skinConst(
      buildBlob({ p: 2.6, rx: ar * 1.15, ry: fh * 1.1, rz: ar * 1.28, taper: 0.1, bulge: 0 }, 22, 16).translate(lx, m.ankleY - fh * 0.14, ar * 0.2),
      ix[`leg${tag}2`]
    ));
  }
  const shirtMat = makeClay(b.shirt, { stripe: b.stripe });
  if (b.stripe) {
    shirtMat.u.stripe.value.set(b.stripeCol);
    shirtMat.u.stripeFreq.value = b.stripeFreq;
    shirtMat.u.stripeMix.value = 0.9;
  }
  const meshes = [
    new THREE4.SkinnedMesh(mergeGeos(shirt), shirtMat),
    new THREE4.SkinnedMesh(mergeGeos(skin), skinMat),
    new THREE4.SkinnedMesh(mergeGeos(pants), makeClay(b.pants)),
    new THREE4.SkinnedMesh(mergeGeos(shoes), makeClay(b.shoe))
  ];
  for (const mesh of meshes) {
    mesh.userData.kind = "body";
    mesh.frustumCulled = false;
    g.add(mesh);
  }
  g.userData.meshes = meshes;
  g.userData.bottom = m.ankleY - b.footLift * 1.3;
  g.userData.halfWidth = m.shoulderX + b.armR * 2.2;
  return g;
}
function bindBody(body, skeleton) {
  for (const mesh of body.userData.meshes) mesh.bind(skeleton);
}

// output/app/world/actor/clips.js
import * as THREE5 from "three/webgpu";
var TAU = Math.PI * 2;
var pos = (x) => Math.max(0, x);
var gauss = (x, at, w) => Math.exp(-((x - at) ** 2) / (2 * w * w));
function clipFromKeys(name, duration, keys, rest, hipsBase) {
  const names = /* @__PURE__ */ new Set();
  for (const k of keys) for (const n2 in k.pose) names.add(n2);
  const times = keys.map((k) => k.t);
  const tracks = [];
  const q = new THREE5.Quaternion(), e = new THREE5.Euler();
  for (const n2 of names) {
    const vals = [];
    for (const k of keys) {
      const p = k.pose[n2] || rest[n2] || [0, 0, 0];
      e.set(p[0], p[1], p[2]);
      q.setFromEuler(e);
      vals.push(q.x, q.y, q.z, q.w);
    }
    tracks.push(new THREE5.QuaternionKeyframeTrack(`${n2}.quaternion`, times, vals));
  }
  if (keys.some((k) => k.dy !== void 0 || k.dx !== void 0)) {
    const vals = [];
    for (const k of keys) vals.push(hipsBase.x + (k.dx || 0), hipsBase.y + (k.dy || 0), hipsBase.z);
    tracks.push(new THREE5.VectorKeyframeTrack("hips.position", times, vals));
  }
  return new THREE5.AnimationClip(name, duration, tracks);
}
function cyclic(name, duration, steps, fn, rest, hipsBase) {
  const keys = [];
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    keys.push({ t: p * duration, ...fn(p % 1) });
  }
  return clipFromKeys(name, duration, keys, rest, hipsBase);
}
function gait(rest, o) {
  return (p) => {
    const c = Math.cos(TAU * p);
    const swingL = pos(Math.sin(TAU * (p - 0.5)));
    const swingR = pos(Math.sin(TAU * p));
    const pose = {
      hips: [0, o.pelvis * c, 0],
      spine: [0, 0, 0],
      chest: [o.lean, -o.twist * c, 0],
      neck: [0, 0, 0],
      head: [-o.lean * 0.7, 0.04 * c, 0],
      legL0: [-o.thigh * c, 0, rest.legL0[2]],
      legL1: [o.kneeBase + o.knee * swingL + 0.22 * gauss(p, 0.12, 0.08), 0, 0],
      legL2: [-o.ankle * c, 0, 0],
      legR0: [o.thigh * c, 0, rest.legR0[2]],
      legR1: [o.kneeBase + o.knee * swingR + 0.22 * gauss((p + 0.5) % 1, 0.12, 0.08), 0, 0],
      legR2: [o.ankle * c, 0, 0],
      armL0: [o.arm * c, 0, rest.armL0[2] * o.tuck],
      armL1: [-(o.elbow + o.elbowSwing * pos(c)), 0, rest.armL1[2]],
      armR0: [-o.arm * c, 0, rest.armR0[2] * o.tuck],
      armR1: [-(o.elbow + o.elbowSwing * pos(-c)), 0, rest.armR1[2]]
    };
    return { pose, dy: -o.bob * (0.5 + 0.5 * Math.cos(2 * TAU * p)) + o.rise, dx: o.sway * c };
  };
}
function buildClips(dna, rig) {
  const rest = restPose(dna);
  const hipsBase = rig.root.position.clone();
  const scale = dna.body.legLen + dna.body.height;
  const walk = cyclic("walk", 1.02, 16, gait(rest, {
    thigh: 0.42,
    knee: 0.95,
    kneeBase: 0.1,
    ankle: 0.12,
    arm: 0.3,
    elbow: 0.22,
    elbowSwing: 0.16,
    tuck: 1,
    pelvis: 0.09,
    twist: 0.09,
    lean: 0.05,
    bob: 0.055 * scale,
    rise: 0,
    sway: 0.018
  }), rest, hipsBase);
  const run = cyclic("run", 0.6, 16, gait(rest, {
    thigh: 0.78,
    knee: 1.55,
    kneeBase: 0.3,
    ankle: 0.24,
    arm: 0.62,
    elbow: 1.05,
    elbowSwing: 0.3,
    tuck: 0.45,
    pelvis: 0.13,
    twist: 0.15,
    lean: 0.26,
    bob: 0.1 * scale,
    rise: 0.05 * scale,
    sway: 0.012
  }), rest, hipsBase);
  const idle = cyclic("idle", 3.6, 12, (p) => {
    const s = Math.sin(TAU * p), s2 = Math.sin(TAU * p * 2);
    return {
      pose: {
        chest: [0.012 * s2, 0.02 * s, 0],
        head: [-0.02 * s2, 0.05 * s, 0.02 * s],
        armL0: [0.03 * s, 0, rest.armL0[2] - 0.02 * s],
        armR0: [0.03 * s, 0, rest.armR0[2] + 0.02 * s],
        armL1: rest.armL1,
        armR1: rest.armR1
      },
      dy: 0.012 * s2
    };
  }, rest, hipsBase);
  const dip = (t, thigh, knee, ankle, dy, lean, arm, elbow, splay = 0) => ({
    t,
    pose: {
      hips: [0, 0, 0],
      chest: [lean, 0, 0],
      head: [-lean * 1.05, 0, 0],
      legL0: [thigh, 0, rest.legL0[2] - splay],
      legR0: [thigh, 0, rest.legR0[2] + splay],
      legL1: [knee, 0, 0],
      legR1: [knee, 0, 0],
      legL2: [ankle, 0, 0],
      legR2: [ankle, 0, 0],
      armL0: [arm, 0, rest.armL0[2]],
      armR0: [arm, 0, rest.armR0[2]],
      armL1: [elbow, 0, rest.armL1[2]],
      armR1: [elbow, 0, rest.armR1[2]]
    },
    dy: dy * scale
  });
  const jump = clipFromKeys("jump", 1.25, [
    dip(0, 0, rest.legL1[0], 0, 0, 0, rest.armL0[0], rest.armL1[0], 0),
    dip(0.18, -0.55, 1.1, -0.5, -0.3, 0.22, 0.6, -0.35, 0.32),
    dip(0.34, -0.02, 0.02, 0.38, 0.22, 0.02, -1.45, -0.2, 0.04),
    dip(0.55, -0.42, 0.86, 0.12, 0.42, -0.06, -2.05, -0.35, 0.26),
    dip(0.78, -0.1, 0.22, -0.1, 0.14, 0.03, -0.85, -0.3, 0.08),
    dip(0.94, -0.5, 1, -0.34, -0.26, 0.2, 0.3, -0.45, 0.3),
    dip(1.1, -0.12, 0.24, -0.06, -0.05, 0.06, rest.armL0[0], rest.armL1[0], 0.08),
    dip(1.25, 0, rest.legL1[0], 0, 0, 0, rest.armL0[0], rest.armL1[0], 0)
  ], rest, hipsBase);
  const crouch = clipFromKeys("crouch", 0.55, [
    dip(0, 0, rest.legL1[0], 0, 0, 0, rest.armL0[0], rest.armL1[0], 0),
    dip(0.34, -0.86, 1.52, -0.62, -0.56, 0.2, 0.1, -1.05, 0.46),
    dip(0.55, -0.8, 1.44, -0.58, -0.52, 0.17, 0.14, -1, 0.42)
  ], rest, hipsBase);
  const cheerPose = (t, z, dy, lean, wrist) => ({
    t,
    pose: {
      chest: [lean, 0, 0],
      head: [-lean, 0, 0],
      armL0: [-0.25, 0, -z],
      armR0: [-0.25, 0, z],
      armL1: [-0.3, 0, 0],
      armR1: [-0.3, 0, 0],
      armL2: [0, 0, -wrist],
      armR2: [0, 0, wrist],
      legL1: [rest.legL1[0], 0, 0],
      legR1: [rest.legR1[0], 0, 0]
    },
    dy: dy * scale
  });
  const cheer2 = clipFromKeys("cheer", 1.15, [
    { t: 0, pose: {}, dy: 0 },
    { t: 0.14, pose: { legL1: [0.55, 0, 0], legR1: [0.55, 0, 0], chest: [0.2, 0, 0] }, dy: -0.16 * scale },
    cheerPose(0.34, 2.05, 0.22, -0.1, 0.35),
    cheerPose(0.56, 1.9, 0.02, -0.04, -0.3),
    cheerPose(0.78, 2.05, 0.06, -0.08, 0.3),
    { t: 1.15, pose: {}, dy: 0 }
  ], rest, hipsBase);
  const swim = cyclic("swim", 1.55, 16, (p) => {
    const s = Math.sin(TAU * p);
    const pull = Math.sin(TAU * p);
    const kick = Math.sin(TAU * p + 1.9);
    const kp = pos(kick);
    return {
      pose: {
        hips: [0.05 * Math.cos(TAU * p), 0, 0],
        chest: [-0.12 + 0.07 * s, 0, 0],
        head: [0.4 + 0.12 * s, 0, 0],
        armL0: [-1.62 + 0.95 * pull, 0, rest.armL0[2] - 0.62],
        armR0: [-1.62 + 0.95 * pull, 0, rest.armR0[2] + 0.62],
        armL1: [-0.22 - 0.8 * pos(pull), 0, rest.armL1[2]],
        armR1: [-0.22 - 0.8 * pos(pull), 0, rest.armR1[2]],
        legL0: [0.08 + 0.26 * kick, 0, rest.legL0[2] - 0.3 * kp],
        legR0: [0.08 + 0.26 * kick, 0, rest.legR0[2] + 0.3 * kp],
        legL1: [0.12 + 1 * kp, 0, 0],
        legR1: [0.12 + 1 * kp, 0, 0],
        legL2: [-0.12 * kick, 0, 0],
        legR2: [-0.12 * kick, 0, 0]
      },
      dy: 0.03 * s
    };
  }, rest, hipsBase);
  return { idle, walk, run, jump, crouch, cheer: cheer2, swim };
}
var LOOPING = /* @__PURE__ */ new Set(["idle", "walk", "run", "swim"]);
var HOLD = /* @__PURE__ */ new Set(["crouch"]);

// output/app/world/actor/face.js
var n = (v) => (Math.round(v * 100) / 100).toString();
function eyeOpen(style, cx, cy, rx, ry, ink, id) {
  const w = rx, h = ry;
  switch (style) {
    case "dot":
      return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w * 0.82)}" ry="${n(h)}" fill="${ink}"/>`;
    case "screen":
      return `<rect x="${n(cx - w)}" y="${n(cy - h)}" width="${n(w * 2)}" height="${n(h * 2)}" rx="${n(w * 0.5)}"
        fill="#ffffff" stroke="${ink}" stroke-width="1.5"/>
        <rect x="${n(cx - w * 0.58)}" y="${n(cy - h * 0.62)}" width="${n(w * 1.16)}" height="${n(h * 1.05)}"
        rx="${n(w * 0.32)}" fill="${ink}"/>`;
    case "sparkle":
      return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w)}" ry="${n(h)}" fill="#ffffff" stroke="${ink}" stroke-width="1.4"/>
        <ellipse cx="${n(cx)}" cy="${n(cy + h * 0.08)}" rx="${n(w * 0.66)}" ry="${n(h * 0.7)}" fill="${ink}"/>
        <circle cx="${n(cx - w * 0.32)}" cy="${n(cy - h * 0.38)}" r="${n(w * 0.26)}" fill="#ffffff"/>
        <circle cx="${n(cx + w * 0.3)}" cy="${n(cy + h * 0.3)}" r="${n(w * 0.14)}" fill="#ffffff"/>`;
    case "wide":
      return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Math.max(w, h) * 0.95)}" fill="#ffffff" stroke="${ink}" stroke-width="1.5"/>
        <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Math.max(w, h) * 0.34)}" fill="${ink}"/>`;
    case "happy":
      return `<path d="M ${n(cx - w)} ${n(cy + h * 0.32)} Q ${n(cx)} ${n(cy - h * 0.8)} ${n(cx + w)} ${n(cy + h * 0.32)}"
        fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    case "sleepy":
      return `<path d="M ${n(cx - w)} ${n(cy - h * 0.15)} Q ${n(cx)} ${n(cy + h * 0.6)} ${n(cx + w)} ${n(cy - h * 0.15)}"
        fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M ${n(cx - w * 1.05)} ${n(cy - h * 0.5)} L ${n(cx - w * 0.75)} ${n(cy - h * 0.12)}"
        fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
    case "angry": {
      const lid = `M ${n(cx - w * 1.2)} ${n(cy - h * 1.3)} L ${n(cx + w * 1.2)} ${n(cy - h * 1.3)}
                   L ${n(cx + w * 1.2)} ${n(cy - h * 0.05)} L ${n(cx - w * 1.2)} ${n(cy - h * 0.5)} Z`;
      return `<defs><clipPath id="c${id}"><ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w)}" ry="${n(h)}"/></clipPath></defs>
        <ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w)}" ry="${n(h)}" fill="#ffffff" stroke="${ink}" stroke-width="1.4"/>
        <ellipse cx="${n(cx)}" cy="${n(cy + h * 0.14)}" rx="${n(w * 0.6)}" ry="${n(h * 0.64)}" fill="${ink}"/>
        <path d="${lid}" fill="${ink}" clip-path="url(#c${id})"/>`;
    }
    case "line":
      return `<path d="M ${n(cx - w)} ${n(cy)} L ${n(cx + w)} ${n(cy)}"
        fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
    case "cross":
      return `<g stroke="${ink}" stroke-width="2.6" stroke-linecap="round">
        <path d="M ${n(cx - w * 0.8)} ${n(cy - h * 0.7)} L ${n(cx + w * 0.8)} ${n(cy + h * 0.7)}"/>
        <path d="M ${n(cx + w * 0.8)} ${n(cy - h * 0.7)} L ${n(cx - w * 0.8)} ${n(cy + h * 0.7)}"/></g>`;
    case "heart":
      return `<path d="M ${n(cx)} ${n(cy + h * 0.8)}
        C ${n(cx - w * 1.35)} ${n(cy - h * 0.1)} ${n(cx - w * 0.5)} ${n(cy - h * 1.15)} ${n(cx)} ${n(cy - h * 0.3)}
        C ${n(cx + w * 0.5)} ${n(cy - h * 1.15)} ${n(cx + w * 1.35)} ${n(cy - h * 0.1)} ${n(cx)} ${n(cy + h * 0.8)} Z"
        fill="${ink}"/>`;
    default:
      return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w)}" ry="${n(h)}" fill="#ffffff" stroke="${ink}" stroke-width="1.5"/>
        <ellipse cx="${n(cx)}" cy="${n(cy + h * 0.06)}" rx="${n(w * 0.62)}" ry="${n(h * 0.68)}" fill="${ink}"/>
        <circle cx="${n(cx - w * 0.28)}" cy="${n(cy - h * 0.36)}" r="${n(w * 0.22)}" fill="#ffffff"/>`;
  }
}
function eyeClosed(cx, cy, rx, ry, ink) {
  return `<path d="M ${n(cx - rx)} ${n(cy - ry * 0.1)} Q ${n(cx)} ${n(cy + ry * 0.72)} ${n(cx + rx)} ${n(cy - ry * 0.1)}"
    fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
}
var ALWAYS_SHUT = /* @__PURE__ */ new Set(["happy", "sleepy", "cross", "line"]);
function brow(style, cx, by, w, side, ink) {
  if (style === "none") return "";
  const s = side;
  switch (style) {
    case "angry":
      return `<path d="M ${n(cx - w * s)} ${n(by - 1.4)} L ${n(cx + w * s)} ${n(by + 3.2)}"
        stroke="${ink}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
    case "worried":
      return `<path d="M ${n(cx - w * s)} ${n(by + 3)} L ${n(cx + w * s)} ${n(by - 1.2)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    case "flat":
      return `<path d="M ${n(cx - w)} ${n(by)} L ${n(cx + w)} ${n(by)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    case "thick":
      return `<path d="M ${n(cx - w)} ${n(by + 1.6)} Q ${n(cx)} ${n(by - 2.6)} ${n(cx + w)} ${n(by + 1.2)}"
        stroke="${ink}" stroke-width="3.6" stroke-linecap="round" fill="none"/>`;
    default:
      return `<path d="M ${n(cx - w)} ${n(by + 1.8)} Q ${n(cx)} ${n(by - 2.4)} ${n(cx + w)} ${n(by + 1.4)}"
        stroke="${ink}" stroke-width="2.0" stroke-linecap="round" fill="none"/>`;
  }
}
function mouth(style, my, ink) {
  const cx = 50;
  switch (style) {
    case "line":
      return `<path d="M ${cx - 4.5} ${n(my)} L ${cx + 4.5} ${n(my)}" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    case "smile":
      return `<path d="M ${cx - 6.5} ${n(my - 1.5)} Q ${cx} ${n(my + 5)} ${cx + 6.5} ${n(my - 1.5)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    case "o":
      return `<ellipse cx="${cx}" cy="${n(my)}" rx="3" ry="3.6" fill="${ink}"/>`;
    case "grit":
      return `<g><rect x="${cx - 8}" y="${n(my - 3.2)}" width="16" height="6.4" rx="1.8" fill="#ffffff" stroke="${ink}" stroke-width="1.5"/>
        <g stroke="${ink}" stroke-width="1.1">
        <path d="M ${cx - 8} ${n(my)} L ${cx + 8} ${n(my)}"/>
        <path d="M ${cx - 3.6} ${n(my - 3.2)} L ${cx - 3.6} ${n(my + 3.2)}"/>
        <path d="M ${cx + 1.2} ${n(my - 3.2)} L ${cx + 1.2} ${n(my + 3.2)}"/></g></g>`;
    case "smirk":
      return `<path d="M ${cx - 5.5} ${n(my + 0.5)} Q ${cx + 1} ${n(my + 4)} ${cx + 6.5} ${n(my - 3)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    case "pout":
      return `<path d="M ${cx - 3.4} ${n(my - 1.6)} L ${cx} ${n(my + 2.4)} L ${cx + 3.4} ${n(my - 1.6)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "open":
      return `<g><path d="M ${cx - 5.5} ${n(my - 3)} Q ${cx} ${n(my + 7)} ${cx + 5.5} ${n(my - 3)} Z" fill="${ink}"/>
        <path d="M ${cx - 2.6} ${n(my + 2.2)} Q ${cx} ${n(my + 5.4)} ${cx + 2.6} ${n(my + 2.2)} Z" fill="#e07a86"/></g>`;
    case "flat":
      return `<path d="M ${cx - 5} ${n(my + 1)} Q ${cx} ${n(my - 2.2)} ${cx + 5} ${n(my + 1)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
    default:
      return `<path d="M ${cx - 6.4} ${n(my - 1.2)} Q ${cx - 3.2} ${n(my + 3.2)} ${cx} ${n(my - 0.6)}
        Q ${cx + 3.2} ${n(my + 3.2)} ${cx + 6.4} ${n(my - 1.2)}"
        stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  }
}
function marks(f, L, R, ey, ink) {
  const s = f.side;
  switch (f.mark) {
    case "glassesRound": {
      const r = Math.max(f.eyeRx, f.eyeRy) * 1.28;
      return `<g fill="none" stroke="${ink}" stroke-width="2.1">
        <circle cx="${n(L)}" cy="${n(ey)}" r="${n(r)}"/><circle cx="${n(R)}" cy="${n(ey)}" r="${n(r)}"/>
        <path d="M ${n(L + r)} ${n(ey)} L ${n(R - r)} ${n(ey)}"/>
        <path d="M ${n(L - r)} ${n(ey - 1)} L ${n(L - r - 6)} ${n(ey - 3)}"/>
        <path d="M ${n(R + r)} ${n(ey - 1)} L ${n(R + r + 6)} ${n(ey - 3)}"/></g>`;
    }
    case "glassesSquare": {
      const w = f.eyeRx * 1.4, h = f.eyeRy * 1.25;
      return `<g fill="none" stroke="${ink}" stroke-width="2.1">
        <rect x="${n(L - w)}" y="${n(ey - h)}" width="${n(w * 2)}" height="${n(h * 2)}" rx="2.4"/>
        <rect x="${n(R - w)}" y="${n(ey - h)}" width="${n(w * 2)}" height="${n(h * 2)}" rx="2.4"/>
        <path d="M ${n(L + w)} ${n(ey)} L ${n(R - w)} ${n(ey)}"/>
        <path d="M ${n(L - w)} ${n(ey - 1)} L ${n(L - w - 6)} ${n(ey - 3)}"/>
        <path d="M ${n(R + w)} ${n(ey - 1)} L ${n(R + w + 6)} ${n(ey - 3)}"/></g>`;
    }
    case "plaster": {
      const px = 50 + s * 21, py = ey + 12, rot = s * 28;
      return `<g transform="rotate(${n(rot)} ${n(px)} ${n(py)})">
        <rect x="${n(px - 7)}" y="${n(py - 3.2)}" width="14" height="6.4" rx="3.2" fill="#f2d5b8" stroke="${ink}" stroke-width="1.1"/>
        <rect x="${n(px - 2.6)}" y="${n(py - 2.4)}" width="5.2" height="4.8" rx="1" fill="#e0b78f"/></g>`;
    }
    case "freckles": {
      let out = `<g fill="${ink}" opacity="0.5">`;
      for (let i = -2; i <= 2; i++) {
        if (i === 0) continue;
        out += `<circle cx="${n(50 + i * 6)}" cy="${n(ey + 9 + (i % 2 ? 1.6 : 0))}" r="0.95"/>`;
        out += `<circle cx="${n(50 + i * 7.6)}" cy="${n(ey + 12.4)}" r="0.8"/>`;
      }
      return out + "</g>";
    }
    case "mole":
      return `<circle cx="${n(50 + s * 8)}" cy="${n(ey + 17)}" r="1.15" fill="${ink}"/>`;
    case "blushLines": {
      let out = `<g stroke="${ink}" stroke-width="1.3" stroke-linecap="round" opacity="0.75">`;
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++)
        out += `<path d="M ${n(50 + sd * (18 + i * 3.6))} ${n(ey + 7)} L ${n(50 + sd * (16 + i * 3.6))} ${n(ey + 12)}"/>`;
      return out + "</g>";
    }
    case "diamond":
      return `<path d="M 50 ${n(ey - 22)} L ${n(53.4)} ${n(ey - 17)} L 50 ${n(ey - 12)} L ${n(46.6)} ${n(ey - 17)} Z" fill="${ink}"/>`;
    case "eyepatch": {
      const px = 50 + s * f.eyeGap;
      return `<g><path d="M ${n(px - 30 * s)} ${n(ey - 11)} L ${n(px + 26 * s)} ${n(ey - 13)}" stroke="${ink}" stroke-width="1.8"/>
        <rect x="${n(px - f.eyeRx * 1.5)}" y="${n(ey - f.eyeRy * 1.35)}" width="${n(f.eyeRx * 3)}" height="${n(f.eyeRy * 2.7)}"
        rx="${n(f.eyeRx * 0.8)}" fill="${ink}"/></g>`;
    }
    case "tear":
      return `<path d="M ${n(50 + s * f.eyeGap)} ${n(ey + f.eyeRy + 2)} q -3.4 5 0 7 q 3.4 -2 0 -7 Z" fill="#7bb8e0" opacity="0.9"/>`;
    default:
      return "";
  }
}
function nose(style, ny, ink) {
  if (style === "dot") return `<ellipse cx="50" cy="${n(ny)}" rx="1.5" ry="1.1" fill="${ink}" opacity="0.7"/>`;
  if (style === "line") return `<path d="M 48.6 ${n(ny - 1.2)} L 50 ${n(ny + 1)} L 51.4 ${n(ny - 0.6)}"
    fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`;
  return "";
}
function faceSVG(dna, mode, size) {
  const f = dna.face;
  const ink = f.ink;
  const ey = f.eyeY;
  const L = 50 - f.eyeGap, R = 50 + f.eyeGap;
  const by = ey - f.eyeRy - 3.6;
  const my = ey + f.mouthOff;
  const shut = ALWAYS_SHUT.has(f.eyes);
  const blinking = mode === "blink" && !shut;
  const joyful = mode === "joy";
  let eyesSvg;
  if (joyful) {
    eyesSvg = eyeOpen("happy", L, ey, f.eyeRx * 1.05, f.eyeRy, ink, "jl") + eyeOpen("happy", R, ey, f.eyeRx * 1.05, f.eyeRy, ink, "jr");
  } else if (blinking) {
    eyesSvg = eyeClosed(L, ey, f.eyeRx, f.eyeRy, ink) + eyeClosed(R, ey, f.eyeRx, f.eyeRy, ink);
  } else {
    const left = f.wink ? eyeClosed(L, ey, f.eyeRx, f.eyeRy, ink) : eyeOpen(f.eyes, L, ey, f.eyeRx, f.eyeRy, ink, "l");
    eyesSvg = left + eyeOpen(f.eyes, R, ey, f.eyeRx, f.eyeRy, ink, "r");
  }
  let mouthSvg;
  if (joyful) {
    mouthSvg = `<g><path d="M ${50 - 8.5} ${n(my - 2.5)} Q 50 ${n(my + 9)} ${50 + 8.5} ${n(my - 2.5)} Z" fill="${ink}"/>
      <path d="M ${50 - 4} ${n(my + 3)} Q 50 ${n(my + 7.2)} ${50 + 4} ${n(my + 3)} Z" fill="#e07a86"/></g>`;
  } else if (mode === "talk") {
    mouthSvg = `<g><ellipse cx="50" cy="${n(my + 1)}" rx="4.2" ry="5.6" fill="${ink}"/>
      <ellipse cx="50" cy="${n(my + 3.8)}" rx="2.4" ry="1.9" fill="#e07a86"/></g>`;
  } else {
    mouthSvg = mouth(f.mouth, my, ink);
  }
  const blushSvg = f.blush || joyful ? `<ellipse cx="${n(L - 6)}" cy="${n(ey + 11)}" rx="8.4" ry="5.6" fill="url(#bl)"/>
       <ellipse cx="${n(R + 6)}" cy="${n(ey + 11)}" rx="8.4" ry="5.6" fill="url(#bl)"/>` : "";
  const browsSvg = brow(f.brows, L, by, f.eyeRx * 0.95, -1, ink) + brow(f.brows, R, by, f.eyeRx * 0.95, 1, ink);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
<defs><radialGradient id="bl" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#d4795a" stop-opacity="0.42"/>
<stop offset="0.55" stop-color="#d4795a" stop-opacity="0.28"/>
<stop offset="1" stop-color="#d97a52" stop-opacity="0"/></radialGradient></defs>
<g transform="rotate(${n(f.tilt)} 50 ${n(ey)})">
${blushSvg}
${browsSvg}
${eyesSvg}
${nose(f.nose, ey + f.mouthOff * 0.5, ink)}
${mouthSvg}
${marks(f, L, R, ey, ink)}
</g></svg>`;
}
var FRAMES = ["idle", "blink", "talk", "joy"];
function rasterise(svg, size) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}
async function bakeFaceAtlas(dna, cell = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = cell * 2;
  const ctx = canvas.getContext("2d");
  const imgs = await Promise.all(FRAMES.map((m) => rasterise(faceSVG(dna, m, cell), cell)));
  imgs.forEach((img, i) => ctx.drawImage(img, i % 2 * cell, Math.floor(i / 2) * cell, cell, cell));
  return canvas;
}
function frameOffset(i) {
  return [i % 2 * 0.5, 0.5 - Math.floor(i / 2) * 0.5];
}

// output/app/world/actor/character.js
var FACE_CENTER_Y = 0.03;
async function buildCharacter(dna, opts = {}) {
  const group = new THREE6.Group();
  const pivot = new THREE6.Group();
  group.add(pivot);
  const rig = buildRig(dna);
  pivot.add(rig.root);
  const headGeo = buildBlob(dna.head, 60, 44);
  headGeo.computeBoundingBox();
  const canvas = await bakeFaceAtlas(dna, 256);
  const faceTex = new THREE6.CanvasTexture(canvas);
  faceTex.colorSpace = THREE6.SRGBColorSpace;
  faceTex.anisotropy = 4;
  const skinMat = makeClay(dna.skin, { face: faceTex });
  skinMat.u.half.value.set(headGeo.boundingBox.max.x, dna.head.ry);
  skinMat.u.faceCenter.value.set(0, FACE_CENTER_Y);
  skinMat.u.faceSize.value.set(dna.face.scale, dna.face.scale);
  const headBone = rig.bones.head;
  const headLook = new THREE6.Group();
  headBone.add(headLook);
  const head = new THREE6.Mesh(headGeo, skinMat);
  headLook.add(head);
  const headBox = headGeo.boundingBox.clone();
  if (!dna.hair.bald) {
    const hairGeo = buildHair(dna.head, dna.hair, 104, 26);
    hairGeo.computeBoundingBox();
    headBox.union(hairGeo.boundingBox);
    const hairMat = makeClay(dna.hair.color);
    hairMat.u.topDark.value = 0.18;
    hairMat.side = THREE6.DoubleSide;
    headLook.add(new THREE6.Mesh(hairGeo, hairMat));
    skinMat.u.fringeY.value = dna.hair.front;
    skinMat.u.fringe.value = 0.4;
    if (dna.hair.ahoge) headLook.add(new THREE6.Mesh(buildAhoge(dna.head, dna.seed % 5), hairMat));
  } else {
    skinMat.u.fringe.value = 0;
  }
  if (dna.hair.band) {
    const y = dna.hair.bald || dna.hair.capped ? 0.34 : 0.3;
    const bandGeo = buildBand(dna.head, y, 0.085, dna.hair.bald ? 0.018 : dna.hair.thick + 0.02);
    const bandMat = makeClay(dna.hair.bandColor);
    bandMat.side = THREE6.DoubleSide;
    headLook.add(new THREE6.Mesh(bandGeo, bandMat));
  }
  const body = buildBody(dna, rig, skinMat);
  pivot.add(body);
  pivot.updateMatrixWorld(true);
  bindBody(body, rig.skeleton);
  applyPose(rig, restPose(dna));
  const bottom = body.userData.bottom;
  const top = headBox.max.y;
  const span = top - bottom;
  const height = opts.height || 1.6;
  const k = height / span;
  pivot.scale.setScalar(k);
  pivot.position.y = -bottom * k;
  const mixer = new THREE6.AnimationMixer(pivot);
  const clips = buildClips(dna, rig);
  const actions = {};
  for (const name in clips) {
    const action = mixer.clipAction(clips[name]);
    action.setLoop(LOOPING.has(name) ? THREE6.LoopRepeat : THREE6.LoopOnce, Infinity);
    action.clampWhenFinished = !LOOPING.has(name);
    actions[name] = action;
  }
  for (const name of LOOPING) actions[name].play().setEffectiveWeight(0);
  actions.idle.setEffectiveWeight(1);
  const shadow = new THREE6.Mesh(new THREE6.PlaneGeometry(1, 1), makeContactShadow());
  shadow.geometry.rotateX(-Math.PI / 2);
  shadow.scale.setScalar(Math.max(body.userData.halfWidth * 3.2 * k, height * 0.55));
  shadow.frustumCulled = false;
  const state = {
    motion: "idle",
    base: "idle",
    frame: 0,
    blinkIn: 1 + Math.random() * 5,
    blinkFor: 0,
    talkFor: 0,
    joyFor: 0,
    look: new THREE6.Vector2(),
    lookTarget: new THREE6.Vector2()
  };
  const actor = {
    dna,
    group,
    pivot,
    rig,
    mixer,
    actions,
    headLook,
    shadow,
    state,
    height,
    eyeHeight: (-bottom + 0.1) * k,
    headHeight: -bottom * k
  };
  mixer.addEventListener("finished", (e) => {
    if (HOLD.has(e.action.getClip().name)) return;
    play(actor, state.base);
  });
  return actor;
}
var FADE = 0.2;
function play(actor, name) {
  const s = actor.state;
  const next = actor.actions[name];
  const prev = actor.actions[s.motion];
  if (!next || next === prev) return;
  next.enabled = true;
  next.setEffectiveWeight(1);
  next.reset();
  next.play();
  if (prev && prev.isRunning()) prev.crossFadeTo(next, FADE, false);
  else next.fadeIn(FADE);
  s.motion = name;
  if (LOOPING.has(name) || HOLD.has(name)) s.base = name;
}
function setFrame(actor, i) {
  actor.state.frame = i;
  const [x, y] = frameOffset(i);
  actor.pivot.traverse((o) => {
    if (o.material && o.material.u && o.material.u.frame) o.material.u.frame.value.set(x, y);
  });
}
var _lookE = new THREE6.Euler();
function updateCharacter(actor, dt) {
  const s = actor.state;
  if (s.joyFor > 0) {
    s.joyFor -= dt;
    if (s.joyFor <= 0) setFrame(actor, 0);
  } else if (s.blinkFor > 0) {
    s.blinkFor -= dt;
    if (s.blinkFor <= 0) setFrame(actor, 0);
  } else if (s.talkFor > 0) {
    s.talkFor -= dt;
    if (s.talkFor <= 0) setFrame(actor, 0);
  } else {
    s.blinkIn -= dt;
    if (s.blinkIn <= 0) {
      s.blinkIn = 2.4 + Math.random() * 5.5;
      if (Math.random() < 0.16) {
        s.talkFor = 0.16;
        setFrame(actor, 2);
      } else {
        s.blinkFor = 0.11;
        setFrame(actor, 1);
      }
    }
  }
  actor.mixer.update(dt);
  s.look.x += (s.lookTarget.x - s.look.x) * Math.min(1, dt * 5);
  s.look.y += (s.lookTarget.y - s.look.y) * Math.min(1, dt * 5);
  actor.headLook.quaternion.setFromEuler(_lookE.set(s.look.y, s.look.x, 0));
}
function cheer(actor) {
  actor.state.joyFor = 1;
  setFrame(actor, 3);
  play(actor, "cheer");
}

// .tmp/extract/entries/ChibiCharacter.js
async function createChibiCharacter(params = {}) {
  const seed = params.seed ?? 8460;
  const height = params.height ?? 3.1;
  const dna = params.dna ?? makeDna(seed);
  if (params.environment) configure(params.environment);
  const actor = await buildCharacter(dna, { height });
  actor.update = (dt) => updateCharacter(actor, dt);
  actor.play = (name) => play(actor, name);
  actor.cheer = () => cheer(actor);
  actor.setFrame = (index) => setFrame(actor, index);
  return actor;
}
export {
  createChibiCharacter
};
