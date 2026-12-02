/**
 * PalmStand — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/PalmStand.js
import * as THREE3 from "three/webgpu";
import { uniform as uniform3, vec3 as vec32 } from "three/tsl";

// output/app/world/trees.js
import * as THREE from "three/webgpu";
import {
  Fn,
  attribute,
  uniform,
  varying,
  texture,
  float,
  vec3,
  normalize,
  dot,
  mix,
  smoothstep,
  max,
  clamp,
  sin,
  pow,
  positionGeometry,
  positionWorld,
  cameraPosition,
  normalWorld
} from "three/tsl";
var TRUNK_H = 7;
var UP = /* @__PURE__ */ new THREE.Vector3(0, 1, 0);
function appendPalm(p, out, rand2) {
  const { positions, normals, parts, alongs, rands, sways, phases, indices } = out;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const qy = new THREE.Quaternion();
  const axis = new THREE.Vector3(Math.cos(p.leanDir), 0, Math.sin(p.leanDir)).cross(new THREE.Vector3(0, 1, 0)).normalize();
  q.setFromAxisAngle(axis, p.lean);
  qy.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.rot);
  q.multiply(qy);
  m.compose(new THREE.Vector3(p.x, p.h - 0.15, p.z), q, new THREE.Vector3().setScalar(p.scale));
  const nm = new THREE.Matrix3().getNormalMatrix(m);
  const phase = p.rot * 7.13 % (Math.PI * 2);
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const vert = (pos, nor, part, along, frand) => {
    const hFrac = Math.min(Math.max(pos.y / TRUNK_H, 0), 1.25);
    v.copy(pos).applyMatrix4(m);
    n.copy(nor).applyMatrix3(nm).normalize();
    positions.push(v.x, v.y, v.z);
    normals.push(n.x, n.y, n.z);
    parts.push(part);
    alongs.push(along);
    rands.push(frand);
    sways.push(hFrac * hFrac * 0.38 * p.scale);
    phases.push(phase);
    return positions.length / 3 - 1;
  };
  const RINGS = 9, SIDES = 7;
  const bendX = 1.1;
  const ringCenter = (t) => new THREE.Vector3(bendX * t * t, TRUNK_H * t, 0);
  const ringRadius = (t) => 0.15 * (1 - t * 0.45) + 0.09 * Math.max(0, 1 - t * 8);
  const base = positions.length / 3;
  for (let ri = 0; ri <= RINGS; ri++) {
    const t = ri / RINGS;
    const c = ringCenter(t);
    const rad = ringRadius(t);
    for (let si = 0; si < SIDES; si++) {
      const a = si / SIDES * Math.PI * 2;
      vert(
        new THREE.Vector3(c.x + Math.cos(a) * rad, c.y, c.z + Math.sin(a) * rad),
        new THREE.Vector3(Math.cos(a), 0, Math.sin(a)),
        0,
        t,
        0
      );
    }
  }
  for (let ri = 0; ri < RINGS; ri++) {
    for (let si = 0; si < SIDES; si++) {
      const a = base + ri * SIDES + si;
      const b = base + ri * SIDES + (si + 1) % SIDES;
      indices.push(a, a + SIDES, b, b, a + SIDES, b + SIDES);
    }
  }
  const FRONDS = 18, STATIONS = 24;
  const crown = ringCenter(1);
  const dir = new THREE.Vector3();
  const across = new THREE.Vector3();
  const nrm = new THREE.Vector3();
  const tip = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  for (let f = 0; f < FRONDS; f++) {
    const az = f / FRONDS * Math.PI * 2 + f % 2 * 0.27 + rand2() * 0.25;
    const frondRand = (f * 0.6180339887 + rand2() * 0.1) % 1;
    const L = 3.7 + frondRand * 1.35;
    const age = (f * 0.37 + rand2() * 0.3) % 1;
    const el0 = 0.95 - age * 0.95;
    const droop = 1.15 + age * 1.5;
    const dirH = new THREE.Vector2(Math.cos(az), Math.sin(az));
    const rib = [new THREE.Vector3(crown.x, crown.y, crown.z)];
    for (let s = 1; s <= STATIONS; s++) {
      const t = s / STATIONS;
      const el = el0 - droop * t * t;
      const step = L / STATIONS;
      const prev = rib[s - 1].clone();
      prev.x += Math.cos(el) * dirH.x * step;
      prev.z += Math.cos(el) * dirH.y * step;
      prev.y += Math.sin(el) * step;
      rib.push(prev);
    }
    const perp = new THREE.Vector3(-dirH.y, 0, dirH.x);
    for (let s = 0; s < STATIONS; s++) {
      const t = s / STATIONS;
      const w = 0.032 * (1 - t * 0.8);
      const a = rib[s], b = rib[s + 1];
      const off = perp.clone().multiplyScalar(w);
      const i0 = vert(tmp.copy(a).sub(off), UP, 1, t, frondRand);
      const i1 = vert(tmp.copy(a).add(off), UP, 1, t, frondRand);
      const i2 = vert(tmp.copy(b).sub(off), UP, 1, t + 1 / STATIONS, frondRand);
      const i3 = vert(tmp.copy(b).add(off), UP, 1, t + 1 / STATIONS, frondRand);
      indices.push(i0, i2, i1, i1, i2, i3);
    }
    for (let s = 1; s < STATIONS; s++) {
      const t = s / STATIONS;
      const a = rib[s];
      const len = (0.4 + 0.92 * Math.sin(Math.min(t * 3.4, Math.PI * 0.86))) * (0.85 + frondRand * 0.3);
      dir.subVectors(rib[s + 1] || rib[s], rib[s - 1]).normalize();
      for (const side of [-1, 1]) {
        const jitter = (s * 7 + (side + 1) * 3 + f * 13) % 11 / 11;
        const sweep = 0.34 + jitter * 0.16;
        const drop = (0.3 + jitter * 0.35) * len * (0.4 + t);
        across.copy(perp).multiplyScalar(side).multiplyScalar(1 - sweep).addScaledVector(dir, sweep).normalize();
        tip.copy(a).addScaledVector(across, len);
        tip.y -= drop;
        mid.copy(a).addScaledVector(across, len * 0.52);
        mid.y -= drop * 0.2;
        nrm.crossVectors(across, dir).normalize();
        if (nrm.y < 0) nrm.negate();
        const wr = 0.055 + jitter * 0.018;
        const wm = wr * 0.72;
        const r0 = vert(tmp.copy(a).addScaledVector(dir, -wr), nrm, 1, t, frondRand);
        const r1 = vert(tmp.copy(a).addScaledVector(dir, wr), nrm, 1, t, frondRand);
        const m0 = vert(tmp.copy(mid).addScaledVector(dir, -wm), nrm, 1, t + 0.03, frondRand);
        const m1 = vert(tmp.copy(mid).addScaledVector(dir, wm), nrm, 1, t + 0.03, frondRand);
        const tp = vert(tip, nrm, 1, t + 0.06, frondRand);
        indices.push(r0, m0, r1, r1, m0, m1, m0, tp, m1);
      }
    }
  }
  const NUTS = 3 + Math.floor(rand2() * 4);
  for (let k = 0; k < NUTS; k++) {
    const az = rand2() * Math.PI * 2;
    const r = 0.2 + rand2() * 0.16;
    const c = new THREE.Vector3(
      crown.x + Math.cos(az) * r,
      crown.y - 0.18 - rand2() * 0.28,
      crown.z + Math.sin(az) * r
    );
    const R = 0.14 + rand2() * 0.05;
    const first = positions.length / 3;
    const dirs = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1, 0]];
    for (const [dx, dy, dz] of dirs) {
      vert(
        tmp.set(c.x + dx * R, c.y + dy * R * 1.15, c.z + dz * R),
        new THREE.Vector3(dx, dy, dz),
        2,
        0,
        0
      );
    }
    for (let e = 0; e < 4; e++) {
      const a = first + 1 + e, b = first + 1 + (e + 1) % 4;
      indices.push(first, a, b, first + 5, b, a);
    }
  }
}
function makePalms(palms, rig, windDirector, atmosphere, shadow, worldScale) {
  const srgb = (r, g, b) => {
    const c = new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
    return vec3(c.r, c.g, c.b);
  };
  const out = { positions: [], normals: [], parts: [], alongs: [], rands: [], sways: [], phases: [], indices: [] };
  let seed = 4242;
  const rand2 = () => (seed = seed * 48271 % 2147483647) / 2147483647;
  for (const p of palms) appendPalm(p, out, rand2);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(out.positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(out.normals, 3));
  geometry.setAttribute("aPart", new THREE.Float32BufferAttribute(out.parts, 1));
  geometry.setAttribute("aAlong", new THREE.Float32BufferAttribute(out.alongs, 1));
  geometry.setAttribute("aRand", new THREE.Float32BufferAttribute(out.rands, 1));
  geometry.setAttribute("aSway", new THREE.Float32BufferAttribute(out.sways, 1));
  geometry.setAttribute("aPhase", new THREE.Float32BufferAttribute(out.phases, 1));
  geometry.setIndex(out.indices);
  const timeU = rig.time;
  const windDirU = windDirector.directionU;
  const windU = uniform(0.3);
  const material = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide });
  const part = attribute("aPart", "float");
  const along = attribute("aAlong", "float");
  const frondRand = attribute("aRand", "float");
  const swayW = attribute("aSway", "float");
  const phase = attribute("aPhase", "float");
  material.positionNode = Fn(() => {
    const p = positionGeometry.toVar();
    const sway = sin(timeU.mul(1.15).add(phase)).mul(0.5).add(sin(timeU.mul(0.37).add(phase.mul(1.7)))).mul(windU);
    p.x.addAssign(windDirU.x.mul(swayW.mul(sway)));
    p.z.addAssign(windDirU.y.mul(swayW.mul(sway)));
    const flutter = sin(timeU.mul(5.2).add(frondRand.mul(31)).add(along.mul(9)).add(phase)).mul(along.mul(along)).mul(0.1).mul(windU.mul(2.5).add(0.35)).mul(part);
    p.y.addAssign(flutter);
    return p;
  })();
  const vPart = varying(part);
  const vAlong = varying(along);
  const vRand = varying(frondRand);
  material.colorNode = Fn(() => {
    const N = normalize(normalWorld);
    const L = rig.sunDir;
    const ndl = dot(N, L);
    const diffuse = max(ndl, 0).add(max(ndl.negate(), 0).mul(0.35));
    const trunkTone = sin(positionWorld.y.mul(14)).mul(0.08).add(sin(positionWorld.y.mul(3.1)).mul(0.06)).add(1);
    const trunkCol = srgb(0.4, 0.34, 0.27).mul(trunkTone);
    const frondCol = mix(srgb(0.09, 0.21, 0.07), srgb(0.26, 0.36, 0.11), vRand.mul(0.85)).mul(mix(1, 0.66, smoothstep(0.45, 1, vAlong))).toVar();
    const nutCol = srgb(0.3, 0.22, 0.11).mul(vRand.mul(0.2).add(0.9));
    const isFrond = clamp(vPart, 0, 1).sub(clamp(vPart.sub(1), 0, 1)).toVar();
    const isNut = clamp(vPart.sub(1), 0, 1).toVar();
    const crownAO = mix(float(0.52), float(1), smoothstep(0, 0.55, vAlong));
    const albedo = mix(mix(trunkCol, frondCol, isFrond), nutCol, isNut).mul(mix(float(1), crownAO, isFrond));
    const lit = shadow ? texture(shadow.tex, positionWorld.xz.div(worldScale)).level(0).x : float(1);
    const sunRad = rig.sunColor.mul(rig.sunStrength).toVar();
    const skyRad = atmosphere.inscatter(vec3(0, 1, 0)).mul(rig.skyStrength).add(rig.moonFill).toVar();
    const V = normalize(cameraPosition.sub(positionWorld));
    const backAlign = clamp(dot(V.negate(), L), 0, 1);
    const transmission = pow(backAlign, 3).mul(isFrond).mul(0.85).mul(lit).mul(smoothstep(0.05, 0.6, vAlong));
    const moonRad = rig.moonRad.mul(smoothstep(-0.35, 1, dot(N, rig.moonDir)));
    const shaded = albedo.mul(sunRad.mul(diffuse.mul(lit).add(0.06)).add(moonRad).add(skyRad.mul(0.85))).add(frondCol.mul(sunRad).mul(transmission));
    return atmosphere.aerial(shaded, positionWorld, cameraPosition);
  })();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  function setWind(level) {
    windU.value = 0.16 + level * 0.5;
  }
  return { mesh, setWind };
}

// output/app/grass/wind.js
import * as THREE2 from "three/webgpu";
import { uniform as uniform2 } from "three/tsl";
var STATES = ["idle", "direction", "ramp", "hold", "decay"];
var WindDirector = class {
  constructor(config2) {
    this.config = config2;
    this.directionU = uniform2(new THREE2.Vector2(1, 0.2).normalize());
    this.intensityU = uniform2(0.35);
    this.timeU = uniform2(0);
    this.state = "idle";
    this.stateT = 0;
    this.stateDur = 2;
    this.level = 0.35;
    this.from = 0.35;
    this.target = 0.35;
    this.angle = Math.atan2(0.2, 1);
    this.angleFrom = this.angle;
    this.angleTo = this.angle;
    this.rand = /* @__PURE__ */ (() => {
      let s = 20260816;
      return () => (s = s * 48271 % 2147483647) / 2147483647;
    })();
  }
  _next() {
    const r = this.rand;
    const i = STATES.indexOf(this.state);
    this.state = STATES[(i + 1) % STATES.length];
    this.stateT = 0;
    switch (this.state) {
      case "idle":
        this.stateDur = 2 + r() * 5;
        break;
      case "direction":
        this.stateDur = 1.5 + r() * 2;
        this.angleFrom = this.angle;
        this.angleTo = this.angle + (r() - 0.5) * Math.PI * 0.9;
        break;
      case "ramp":
        this.stateDur = 1 + r() * 2.5;
        this.from = this.level;
        this.target = 0.55 + r() * 0.45;
        break;
      case "hold":
        this.stateDur = 2 + r() * 6;
        break;
      case "decay":
        this.stateDur = 2.5 + r() * 4;
        this.from = this.level;
        this.target = 0.15 + r() * 0.25;
        break;
    }
  }
  update(dt, t) {
    this.timeU.value = t;
    this.stateT += dt;
    const k = Math.min(this.stateT / this.stateDur, 1);
    const ease = k * k * (3 - 2 * k);
    if (this.state === "direction") {
      this.angle = this.angleFrom + (this.angleTo - this.angleFrom) * ease;
      this.directionU.value.set(Math.cos(this.angle), Math.sin(this.angle));
    } else if (this.state === "ramp" || this.state === "decay") {
      this.level = this.from + (this.target - this.from) * ease;
    }
    this.intensityU.value = this.level * this.config.wind.strength;
    if (this.stateT >= this.stateDur) this._next();
  }
};

// output/app/grass/config.js
function deepSeal(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal(o[k]);
  }
  return Object.seal(o);
}
var TILE_SIZE = 130;
var BLADES_PER_SIDE = 1024;
var COUNT = BLADES_PER_SIDE * BLADES_PER_SIDE;
var SPACING = TILE_SIZE / BLADES_PER_SIDE;
var config = deepSeal({
  lod: {
    radii: [15, 35],
    // 米——LOD0→1 与 LOD1→2 的分界
    debugTint: false
  },
  thinning: {
    fullRadius: 16,
    // 此半径内不做稀疏
    falloffRadius: 75,
    farDensity: 0.1,
    // 衰减半径处保留的比例
    // 草叶投影高度占视口的比例——跟随上面的草叶高度，
    // 否则三分之一高度的草叶会在近三倍的距离被剔掉
    projMin: 25e-4,
    // → 保留 0
    projFull: 0.014,
    // → 保留 1
    hysteresis: 0.11
  },
  wind: {
    strength: 0.32,
    // 基础风吹弯曲预算
    speed: 0.18,
    // 阵风场滚动速率
    uvScale: 0.0135,
    // 阵风贴图的世界尺度（1/m）
    lull: 0.09,
    // 阵风之间的风力下限
    gustCoverage: 0.6,
    // 起风区域占整片草地的比例
    eddyStrength: 0.9,
    // 垂直方向摆动
    detailedRadius: 30,
    // 此半径内做逐叶阻尼风
    transitionWidth: 5,
    // 到解析远场的混合带宽
    swayAmount: 0.055,
    curveP1: 3e-3,
    // 风响应三次贝塞尔控制点
    curveP2: 0.85,
    baseBending: 2.5,
    // 风弯倍率 + 静态卷曲强度
    bendDrop: 1.3,
    // 草叶倾斜时的叶尖下垂
    bendControlPoint: 0.4
    // 沿叶身的弯曲形状
  },
  blade: {
    // 空间缩放噪声范围，以 BLADE_HEIGHT 为单位——乘上 1.75 后是草叶的
    // *长度*（米），这与它站立的高度不是一回事：`baseBending` 会把长草叶
    // 压成拱形，而一片长拱形草叶交叠出来的柔和与浓密，正是草甸看起来
    // 柔软茂密而非像板寸的全部原因。
    //
    // 0.52–1.30 即 0.9–2.3 米的叶长，在 1.3 米的玩家视角里没及腰深。
    // 注意长度不能当高度用：叶片交叠才是密度，把长度削得太狠，
    // 整片草地就失去了交叠。
    minScale: 0.52,
    maxScale: 1.3,
    widthGainFar: 2.2,
    // 远处宽度补偿倍率，对抗走样
    widthGainNear: 20,
    // 米，着色器中取平方
    widthGainFarD: 60,
    rotationRandomness: 0.05
    // 随机叶面滚转
  },
  trample: {
    radius: 0.65,
    crushedScale: 0.15,
    downRate: 50,
    // 近乎即时的压倒
    growthRate: 1.2,
    // 向基础缩放恢复
    bendStrength: 0.8
  },
  color: {
    baseDark: [0.09, 0.15, 0.075],
    // sRGB，创建 uniform 时转换
    base: [0.23, 0.38, 0.19],
    tip: [0.35, 0.43, 0.32],
    warm: [0.66, 0.53, 0.41],
    rust: [0.38, 0.19, 0.11],
    tipMixFactor: 0.4,
    variationStrength: 0.9,
    warmStrength: 0.48,
    rustStrength: 0.08
  },
  lighting: {
    sunColor: [1, 0.79, 0.58],
    // sRGB
    sunIntensity: 0.62,
    hemiSky: [0.7, 0.59, 0.52],
    hemiGround: [0.36, 0.31, 0.19],
    hemiIntensity: 0.38,
    bakedShadowBrightness: 0.45,
    diffuseContrast: 0.5,
    exposure: 1.15,
    highlightStrength: 0.02,
    backlightStrength: 0.13,
    rootSkyVisibility: 0.6,
    fogColor: [0.64, 0.6, 0.48],
    fogDensity: 44e-4
  },
  ao: {
    scale: 0.5,
    rimSmoothness: 5,
    radius: 15
    // 玩家周围的接近度 AO
  },
  terrain: {
    worldScale: 400,
    // 每次高度图重复的米数
    heightMax: 9,
    tileSize: TILE_SIZE,
    // 草叶瓦片范围——组合场景可以加大它
    // ……但一旦加大，就得补足草叶来填满。间距 = tileSize / bladesPerSide，
    // 而间距是唯一决定草甸看起来像草地还是像秃斑毛皮的数字：
    // 基准是 130 米铺 1024 棵，即 12.7 厘米。只加宽瓦片，
    // 同样的预算会被摊薄到比例的平方上。
    bladesPerSide: BLADES_PER_SIDE
  },
  player: {
    walkSpeed: 4.5,
    sprintSpeed: 9,
    jumpSpeed: 5.2,
    gravity: 16
  },
  sim: {
    paused: false
  }
});

// .tmp/extract/entries/PalmStand.js
function defaultRig() {
  return {
    time: uniform3(0),
    sunDir: uniform3(new THREE3.Vector3(0.4, 0.55, 0.6).normalize()),
    sunColor: uniform3(new THREE3.Color(1, 0.79, 0.58)),
    sunStrength: uniform3(2),
    skyStrength: uniform3(0.45),
    moonFill: uniform3(new THREE3.Color(0, 0, 0)),
    moonDir: uniform3(new THREE3.Vector3(-0.4, 0.55, -0.6).normalize()),
    moonRad: uniform3(new THREE3.Color(0, 0, 0))
  };
}
function defaultAtmosphere() {
  return {
    inscatter: () => vec32(0.42, 0.52, 0.65),
    aerial: (color) => color,
    sample: () => vec32(0.42, 0.52, 0.65)
  };
}
var clone = (value) => JSON.parse(JSON.stringify(value));
function createPalmStand(params = {}) {
  const palms = params.palms ?? [{ x: 0, h: 0, z: 0, scale: 1, rot: 0, lean: 0.08, leanDir: 0 }];
  const rig = params.rig ?? defaultRig();
  const windDirector = params.windDirector ?? new WindDirector(params.config ?? clone(config));
  const atmosphere = params.atmosphere ?? defaultAtmosphere();
  const shadow = params.shadow ?? null;
  const worldScale = params.worldScale ?? 2200;
  const result = makePalms(palms, rig, windDirector, atmosphere, shadow, worldScale);
  return { ...result, rig, windDirector, atmosphere, update(dt, t) {
    rig.time.value = t;
    windDirector.update(dt, t);
    result.setWind(windDirector.level);
  } };
}
export {
  createPalmStand
};
