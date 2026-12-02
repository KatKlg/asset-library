/**
 * GpuGrass — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/GpuGrass.js
import * as THREE6 from "three/webgpu";

// output/app/grass/terrain.js
import * as THREE from "three/webgpu";
import {
  Fn,
  texture,
  uniform,
  varying,
  float,
  vec2,
  vec3,
  vec4,
  positionGeometry,
  positionWorld,
  cameraPosition,
  normalize,
  dot,
  mix,
  pow,
  smoothstep,
  length,
  max,
  exp
} from "three/tsl";
var SIZE = 512;
function makeOctave(lattice, seedFn) {
  const grid = new Float32Array(lattice * lattice);
  for (let i = 0; i < grid.length; i++) grid[i] = seedFn();
  return (u, v) => {
    const x = (u % 1 + 1) % 1 * lattice;
    const y = (v % 1 + 1) % 1 * lattice;
    const x0 = Math.floor(x) % lattice, y0 = Math.floor(y) % lattice;
    const x1 = (x0 + 1) % lattice, y1 = (y0 + 1) % lattice;
    let fx = x - Math.floor(x), fy = y - Math.floor(y);
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const a = grid[y0 * lattice + x0], b = grid[y0 * lattice + x1];
    const c = grid[y1 * lattice + x0], d = grid[y1 * lattice + x1];
    return a + (b - a) * fx + (c + (d - c) * fx - (a + (b - a) * fx)) * fy;
  };
}
function makeTerrain(config2) {
  let seed = 42;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const h1 = makeOctave(6, rand), h2 = makeOctave(13, rand), h3 = makeOctave(29, rand);
  const d1 = makeOctave(9, rand), d2 = makeOctave(21, rand);
  const s1 = makeOctave(7, rand);
  const p1 = makeOctave(17, rand);
  const height = new Float32Array(SIZE * SIZE);
  const half = new Uint16Array(SIZE * SIZE * 4);
  const toHalf = THREE.DataUtils.toHalfFloat;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE, v = y / SIZE;
      const h = 0.62 * h1(u, v) + 0.28 * h2(u, v) + 0.1 * h3(u, v);
      height[y * SIZE + x] = h;
      let den = 0.55 * d1(u, v) + 0.45 * d2(u, v);
      den = Math.min(1, Math.max(0, (den - 0.26) * 1.9));
      const sh = 0.62 + 0.38 * Math.min(1, s1(u, v) * 1.6);
      const i = (y * SIZE + x) * 4;
      half[i] = toHalf(h);
      half[i + 1] = toHalf(den);
      half[i + 2] = toHalf(sh);
      half[i + 3] = toHalf(p1(u, v));
    }
  }
  const map = new THREE.DataTexture(half, SIZE, SIZE, THREE.RGBAFormat, THREE.HalfFloatType);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  function heightAt(wx, wz) {
    const u = (wx / config2.terrain.worldScale % 1 + 1) % 1;
    const v = (wz / config2.terrain.worldScale % 1 + 1) % 1;
    const x = u * SIZE - 0.5, y = v * SIZE - 0.5;
    const x0 = (Math.floor(x) + SIZE) % SIZE, y0 = (Math.floor(y) + SIZE) % SIZE;
    const x1 = (x0 + 1) % SIZE, y1 = (y0 + 1) % SIZE;
    const fx = x - Math.floor(x), fy = y - Math.floor(y);
    const a = height[y0 * SIZE + x0], b = height[y0 * SIZE + x1];
    const c = height[y1 * SIZE + x0], d = height[y1 * SIZE + x1];
    return (a + (b - a) * fx + (c - a + (d - c - b + a) * fx) * fy) * config2.terrain.heightMax;
  }
  return { map, heightAt };
}
function makeGround(terrain, sky, config2) {
  const worldScale = config2.terrain.worldScale;
  const heightMax = uniform(config2.terrain.heightMax);
  const offset = uniform(new THREE.Vector2());
  const material = new THREE.MeshBasicNodeMaterial();
  const vXZ = varying(positionGeometry.xz.add(offset));
  material.positionNode = Fn(() => {
    const uv = positionGeometry.xz.add(offset).div(worldScale);
    const h = texture(terrain.map, uv).level(0).x.mul(heightMax);
    return vec3(positionGeometry.x, h, positionGeometry.z);
  })();
  const srgb2 = (r, g, b) => {
    const c = new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
    return vec3(c.r, c.g, c.b);
  };
  const cl = config2.lighting;
  const fogColor = srgb2(...cl.fogColor);
  const fogDensity = float(cl.fogDensity);
  material.colorNode = Fn(() => {
    const uv = vXZ.div(worldScale);
    const t = texture(terrain.map, uv);
    const e = float(1.5 / worldScale);
    const hx = texture(terrain.map, uv.add(vec2(e, 0))).x.sub(texture(terrain.map, uv.sub(vec2(e, 0))).x).mul(heightMax);
    const hz = texture(terrain.map, uv.add(vec2(0, e))).x.sub(texture(terrain.map, uv.sub(vec2(0, e))).x).mul(heightMax);
    const N = normalize(vec3(hx.negate(), 3, hz.negate()));
    const coarse = t.w;
    const fine = texture(terrain.map, uv.mul(7.3)).w;
    const mottle = coarse.mul(0.6).add(fine.mul(0.4));
    const soil = mix(srgb2(0.31, 0.23, 0.13), srgb2(0.47, 0.37, 0.22), mottle);
    const turf = mix(srgb2(0.16, 0.16, 0.075), srgb2(0.27, 0.28, 0.12), fine.mul(0.5).add(coarse.mul(0.2)));
    const base = mix(soil, turf, smoothstep(0.05, 0.6, t.y)).toVar();
    const sun = max(dot(N, sky.sunDir), 0).mul(0.7).add(0.35);
    base.mulAssign(sun);
    base.mulAssign(t.z.mul(0.5).add(0.5));
    const pos = positionWorld;
    const V = normalize(pos.sub(cameraPosition));
    const dCam = length(pos.sub(cameraPosition));
    const fogAmount = float(1).sub(exp(dCam.mul(fogDensity).pow(2).negate()));
    base.assign(mix(base, fogColor, fogAmount));
    const fade = smoothstep(190, 340, length(pos.xz.sub(cameraPosition.xz)));
    return mix(base, sky.sample(V), fade);
  })();
  const geometry = new THREE.PlaneGeometry(700, 700, 220, 220);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const step3 = 700 / 220;
  function follow(x, z) {
    const sx = Math.round(x / step3) * step3;
    const sz = Math.round(z / step3) * step3;
    mesh.position.set(sx, 0, sz);
    offset.value.set(sx, sz);
  }
  return { mesh, material, follow };
}

// output/app/grass/sky.js
import * as THREE2 from "three/webgpu";
import {
  Fn as Fn2,
  uniform as uniform2,
  vec3 as vec32,
  float as float2,
  normalize as normalize2,
  dot as dot2,
  pow as pow2,
  mix as mix2,
  abs,
  smoothstep as smoothstep2,
  max as max2
} from "three/tsl";
function makeSky() {
  const sunDir = uniform2(new THREE2.Vector3(0.4, 0.55, 0.6).normalize());
  const zenithColor = vec32(0.16, 0.34, 0.62);
  const horizonColor = vec32(0.68, 0.77, 0.85);
  const groundHaze = vec32(0.52, 0.58, 0.55);
  const sunTint = vec32(1, 0.94, 0.82);
  const sample = Fn2(([rayDir]) => {
    const dir = normalize2(rayDir);
    const y = dir.y;
    const grad = mix2(horizonColor, zenithColor, pow2(y.clamp(0, 1), 0.55));
    const base = mix2(groundHaze, grad, smoothstep2(-0.12, 0.02, y)).toVar();
    base.addAssign(vec32(0.7, 0.72, 0.7).mul(pow2(float2(1).sub(abs(y)), 9)).mul(0.22));
    const sd = max2(dot2(dir, sunDir), 0);
    base.addAssign(sunTint.mul(pow2(sd, 6).mul(0.05)));
    base.addAssign(sunTint.mul(pow2(sd, 120).mul(0.25)));
    base.addAssign(sunTint.mul(pow2(sd, 2600).mul(40)));
    return base.mul(0.55);
  });
  function setSunAngles(elevationDeg, azimuthDeg) {
    const el = elevationDeg * Math.PI / 180;
    const az = azimuthDeg * Math.PI / 180;
    sunDir.value.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
  }
  setSunAngles(29, 215);
  return { sample, sunDir, setSunAngles };
}

// output/app/grass/wind.js
import * as THREE3 from "three/webgpu";
import { uniform as uniform3 } from "three/tsl";
function makeGustTexture(size = 128) {
  const data = new Uint8Array(size * size * 4);
  let seed = 977;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const channels = [];
  for (let ch = 0; ch < 4; ch++) {
    const waves = [];
    for (let i = 0; i < 9; i++) {
      waves.push({
        fx: Math.round(1 + rand() * 4) * (rand() > 0.5 ? 1 : -1),
        fy: Math.round(1 + rand() * 4) * (rand() > 0.5 ? 1 : -1),
        phase: rand() * Math.PI * 2,
        amp: 0.5 + rand()
      });
    }
    channels.push(waves);
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      for (let ch = 0; ch < 4; ch++) {
        let v = 0, norm = 0;
        for (const w of channels[ch]) {
          v += w.amp * Math.sin(2 * Math.PI * (w.fx * x + w.fy * y) / size + w.phase);
          norm += w.amp;
        }
        data[(y * size + x) * 4 + ch] = Math.round((v / norm * 0.5 + 0.5) * 255);
      }
    }
  }
  const tex = new THREE3.DataTexture(data, size, size, THREE3.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE3.RepeatWrapping;
  tex.magFilter = THREE3.LinearFilter;
  tex.minFilter = THREE3.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
var STATES = ["idle", "direction", "ramp", "hold", "decay"];
var WindDirector = class {
  constructor(config2) {
    this.config = config2;
    this.directionU = uniform3(new THREE3.Vector2(1, 0.2).normalize());
    this.intensityU = uniform3(0.35);
    this.timeU = uniform3(0);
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

// output/app/grass/blades.js
import * as THREE4 from "three/webgpu";
import {
  Fn as Fn3,
  If,
  Return,
  storage,
  instanceIndex,
  uniform as uniform4,
  texture as texture2,
  bitcast,
  atomicAdd,
  atomicStore,
  float as float3,
  int,
  uint,
  vec2 as vec22,
  vec3 as vec33,
  vec4 as vec42,
  abs as abs2,
  min,
  max as max3,
  clamp,
  mix as mix3,
  step,
  smoothstep as smoothstep3,
  floor,
  fract,
  sin,
  cos,
  sqrt,
  length as length2,
  dot as dot3,
  normalize as normalize3,
  pow as pow3,
  select
} from "three/tsl";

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
var LOD_SEGMENTS = [8, 4, 2];
var WORKGROUP_SIZE = 64;
var BLADE_HEIGHT = 1.75;
var BLADE_WIDTH = 0.15;
var MIN_VISIBLE_SCALE = 0.11;
var SCALE_PACK_MAX = 2.5;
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

// output/app/grass/blades.js
var pcg = /* @__PURE__ */ Fn3(([n]) => {
  const state = n.mul(uint(747796405)).add(uint(2891336453)).toVar();
  const word = state.shiftRight(state.shiftRight(uint(28)).add(uint(4))).bitXor(state).mul(uint(277803737)).toVar();
  return word.shiftRight(uint(22)).bitXor(word);
});
var hash01 = (n) => float3(pcg(n)).div(4294967295);
var hashCell = (c) => fract(sin(c.x.mul(12.9898).add(c.y.mul(78.233))).mul(43758.5453123));
var q12 = (v) => uint(clamp(v.add(6).div(12), 0, 1).mul(4095).add(0.5));
var un12 = (bits) => float3(bits.bitAnd(uint(4095))).div(4095).mul(12).sub(6);
var packBend = (bx, bz) => bitcast(q12(bx).shiftLeft(uint(12)).bitOr(q12(bz)), "float");
var q8 = (v) => uint(clamp(v.div(SCALE_PACK_MAX), 0, 1).mul(255).add(0.5));
var un8 = (bits) => float3(bits.bitAnd(uint(255))).div(255).mul(SCALE_PACK_MAX);
var unpackScale = (wBits) => un8(wBits);
var unpackBendX = (zBits) => un12(zBits.shiftRight(uint(12)));
var unpackBendZ = (zBits) => un12(zBits);
var GrassSystem = class {
  constructor(terrain, windDirector, gustTex, lodCount) {
    this.lodCount = lodCount;
    this.segments = lodCount === 3 ? LOD_SEGMENTS : [4];
    this.windDirector = windDirector;
    this.tileSize = this.baseTile = config.terrain.tileSize || TILE_SIZE;
    this.bladesPerSide = config.terrain.bladesPerSide || BLADES_PER_SIDE;
    this.count = this.bladesPerSide * this.bladesPerSide;
    this.spacing = this.tileSize / this.bladesPerSide;
    const u = this.u = {
      dt: uniform4(0),
      time: uniform4(0),
      playerXZ: uniform4(new THREE4.Vector2()),
      // 瓦片锚点——草地围绕它回绕
      tramplePos: uniform4(new THREE4.Vector2()),
      // 脚实际所在处（瓦片被钉住时与 playerXZ 不同）
      playerDelta: uniform4(new THREE4.Vector2()),
      playerGrounded: uniform4(1),
      camPos: uniform4(new THREE4.Vector3()),
      vp: uniform4(new THREE4.Matrix4()),
      p00: uniform4(1),
      p11: uniform4(1),
      lodR0Sq: uniform4(0),
      lodR1Sq: uniform4(0),
      thinFullSq: uniform4(0),
      thinFalloffSq: uniform4(0),
      farDensity: uniform4(0.1),
      projMin: uniform4(4e-3),
      projFull: uniform4(0.022),
      hysteresis: uniform4(0.11),
      windDir: windDirector.directionU,
      windEvent: uniform4(0),
      // 强阵风事件，0..1
      windStrength: uniform4(0.32),
      windSpeed: uniform4(0.18),
      windUvScale: uniform4(0.0135),
      windLull: uniform4(0.09),
      gustCoverage: uniform4(0.6),
      eddyStrength: uniform4(0.9),
      detailedRadius: uniform4(30),
      transitionWidth: uniform4(5),
      sway: uniform4(0.055),
      curveP1: uniform4(3e-3),
      curveP2: uniform4(0.85),
      baseBending: uniform4(2.5),
      minScale: uniform4(config.blade.minScale),
      maxScale: uniform4(config.blade.maxScale),
      trampleRSq: uniform4(1),
      trampleR: uniform4(0.65),
      crushedScale: uniform4(0.15),
      downRate: uniform4(50),
      growthRate: uniform4(1.2),
      trailBendStrength: uniform4(0.8),
      terrainScale: uniform4(config.terrain.worldScale),
      heightMax: uniform4(config.terrain.heightMax),
      // 瓦片范围是 uniform 而不是常量，因为固定值只对一种观察距离
      // 成立。见 `setTileScale`。
      tileSize: uniform4(this.tileSize),
      halfTile: uniform4(this.tileSize / 2),
      spacing: uniform4(this.spacing),
      rescale: uniform4(1)
    };
    this.bladeState = new THREE4.StorageBufferAttribute(this._initialState(), 4);
    this.bladeTerrain = new THREE4.StorageBufferAttribute(new Float32Array(this.count), 1);
    this.windState = new THREE4.StorageBufferAttribute(new Float32Array(this.count * 2), 2);
    this.density = new THREE4.StorageBufferAttribute(new Float32Array(this.count), 1);
    this.visibleIndices = new THREE4.StorageBufferAttribute(new Uint32Array(this.count * this.lodCount), 1);
    const indirectInit = new Uint32Array(this.lodCount * 5);
    for (let lod = 0; lod < this.lodCount; lod++) {
      const seg = this.segments[lod];
      indirectInit[lod * 5] = (seg - 1) * 6 + 3;
      indirectInit[lod * 5 + 4] = lod * this.count;
    }
    this.indirect = new THREE4.IndirectStorageBufferAttribute(indirectInit, 1);
    const stateS = storage(this.bladeState, "vec4", this.count);
    const terrainS = storage(this.bladeTerrain, "float", this.count);
    const windS = storage(this.windState, "vec2", this.count);
    const densityS = storage(this.density, "float", this.count);
    const visS = storage(this.visibleIndices, "uint", this.count * this.lodCount);
    const countersA = storage(this.indirect, "uint", this.lodCount * 5).toAtomic();
    this.initNode = Fn3(() => {
      const i = instanceIndex;
      const state = stateS.element(i);
      const tuv = vec22(state.x, state.y).add(this.tileSize / 2).div(this.tileSize);
      const n = texture2(gustTex, tuv.mul(2)).level(0).toVar();
      const posNoise = n.g;
      const shaped = n.b.mul(n.b);
      const scale = mix3(u.minScale, u.maxScale, shaped);
      state.w = bitcast(
        q8(scale).bitOr(q8(scale).shiftLeft(uint(8))),
        "float"
      );
      terrainS.element(i).assign(bitcast(
        uint(clamp(posNoise, 0, 1).mul(15).add(0.5)),
        "float"
      ));
    })().compute(this.count, [WORKGROUP_SIZE]);
    this.initNode.name = "grass_init";
    this.resetNode = Fn3(() => {
      for (let lod = 0; lod < this.lodCount; lod++) {
        atomicStore(countersA.element(uint(lod * 5 + 1)), uint(0));
      }
    })().compute(1, [1]);
    this.resetNode.name = "grass_reset";
    this.rescaleNode = Fn3(() => {
      const state = stateS.element(instanceIndex);
      state.x = state.x.mul(u.rescale);
      state.y = state.y.mul(u.rescale);
      const wBits = bitcast(state.w, "uint");
      state.w = bitcast(wBits.bitAnd(uint(4294901759)), "float");
    })().compute(this.count, [WORKGROUP_SIZE]);
    this.rescaleNode.name = "grass_rescale";
    const windResponse = Fn3(([scaleY]) => {
      const t = clamp(scaleY.div(u.maxScale), 0, 1);
      const inv = float3(1).sub(t);
      return inv.mul(inv).mul(t).mul(3).mul(u.curveP1).add(inv.mul(t).mul(t).mul(3).mul(u.curveP2)).add(t.mul(t).mul(t));
    });
    const computeWind = Fn3(([prevWind, worldXZ, posNoise, resetWind]) => {
      const baseDir = u.windDir;
      const perp = vec22(baseDir.y.negate(), baseDir.x);
      const scrollDir = perp.mul(0.3717).sub(baseDir);
      const guv = worldXZ.mul(u.windUvScale).add(scrollDir.mul(u.windSpeed.mul(u.time)));
      const n = texture2(gustTex, guv).level(0).toVar();
      const fastGust = sin(n.g.mul(18.85)).mul(0.5).add(0.5);
      const gustField = mix3(n.r, fastGust, u.windEvent);
      const gustStart = float3(1).sub(u.gustCoverage);
      const gust = smoothstep3(gustStart, gustStart.add(0.25), gustField).toVar();
      const windFactor = u.windStrength.mul(mix3(u.windLull, 1, gust)).mul(mix3(1, 4, u.windEvent));
      const veer = n.g.sub(0.5).mul(2).mul(u.eddyStrength);
      const target = baseDir.add(perp.mul(veer)).mul(windFactor);
      const rate = mix3(3.5, 11, posNoise).mul(mix3(0.3, 1, gust));
      const damped = prevWind.add(target.sub(prevWind).mul(min(rate.mul(u.dt), 1)));
      return vec33(mix3(damped, target, resetWind), gust);
    });
    const bladeDeformation = Fn3(([windXZ, gust, worldXZ, scaleY, seed]) => {
      const instanceNoise = seed.mul(0.25).sub(0.125);
      const spriteNoise = fract(seed.mul(31.7)).mul(2).sub(1);
      const resp = windResponse(scaleY).toVar();
      const windBend = clamp(dot3(windXZ, windXZ).mul(3.5), 0, 1);
      const windNoiseShade = smoothstep3(0.2, 1, gust);
      const windNoiseFactor = max3(windBend, windNoiseShade.mul(0.45)).toVar();
      const swayEnvelope = mix3(0.75, 1.35, windNoiseFactor).toVar();
      const randomPhase = instanceNoise.mul(25.13);
      const heightPhase = swayEnvelope.mul(0.55);
      const swayRate = spriteNoise.mul(0.375).add(1.075);
      const swayA = sin(u.time.mul(swayRate.mul(1.35)).add(randomPhase).add(heightPhase));
      const swayB = sin(u.time.mul(swayRate.mul(2.15)).add(worldXZ.x.mul(0.17)).add(worldXZ.y.mul(0.11)).add(randomPhase.mul(1.7)).add(heightPhase.mul(1.6))).mul(0.45);
      const ambientAngle = fract(seed.mul(53.3)).mul(6.28318);
      const ambientOffset = vec22(cos(ambientAngle), sin(ambientAngle)).mul(swayA.add(swayB).mul(u.sway).mul(swayEnvelope));
      const perpWind = vec22(u.windDir.y.negate(), u.windDir.x);
      const bendStrength = u.baseBending.mul(resp);
      const flutterPhase = fract(seed.mul(97.13)).mul(6.28318).add(worldXZ.x.mul(0.13)).add(worldXZ.y.mul(0.07));
      const flutter = sin(u.time.mul(u.windSpeed.mul(1.7)).add(flutterPhase.mul(1.3)).add(heightPhase.mul(2.2))).mul(0.025).mul(windNoiseFactor).mul(bendStrength);
      return windXZ.mul(bendStrength).add(ambientOffset.mul(resp)).add(perpWind.mul(flutter));
    });
    const distantWind = Fn3(([worldXZ]) => {
      const phase = worldXZ.x.mul(0.035).add(worldXZ.y.mul(0.025)).add(u.time.mul(u.windSpeed.mul(2.2)));
      const gust = sin(phase).mul(0.5).add(0.5);
      const windFactor = u.windStrength.mul(mix3(u.windLull, 1, gust)).mul(mix3(1, 4, u.windEvent));
      return vec33(u.windDir.mul(windFactor), gust);
    });
    const distantDeformation = Fn3(([windXZ, gust, scaleY]) => {
      const resp = windResponse(scaleY);
      const perpWind = vec22(u.windDir.y.negate(), u.windDir.x);
      const broadSway = gust.sub(0.5).mul(u.sway.mul(0.7));
      return windXZ.mul(u.baseBending.mul(resp)).add(perpWind.mul(broadSway.mul(resp)));
    });
    const terrainMap = terrain.map;
    this.updateNode = Fn3(() => {
      const i = instanceIndex;
      const state = stateS.element(i);
      const zBits = bitcast(state.z, "uint").toVar();
      const wBits = bitcast(state.w, "uint").toVar();
      const scale = un8(wBits).toVar();
      const origScale = un8(wBits.shiftRight(uint(8))).toVar();
      const cacheValid = wBits.shiftRight(uint(16)).bitAnd(uint(1)).toVar();
      const prevVisible = wBits.shiftRight(uint(17)).bitAnd(uint(1)).toVar();
      const off = vec22(state.x, state.y).toVar();
      const HALF = u.halfTile;
      const preWrap = off.sub(u.playerDelta).toVar();
      off.assign(preWrap.add(HALF).div(u.tileSize).fract().mul(u.tileSize).sub(HALF));
      const teleported = max3(abs2(off.x.sub(preWrap.x)), abs2(off.y.sub(preWrap.y))).greaterThan(HALF);
      cacheValid.assign(select(teleported, uint(0), cacheValid));
      const tBits = bitcast(terrainS.element(i), "uint").toVar();
      const offsetY = float3(tBits.shiftRight(uint(4)).bitAnd(uint(65535))).div(65535).mul(u.heightMax).toVar();
      const worldXZ = off.add(u.playerXZ).toVar();
      const world = vec33(worldXZ.x, offsetY, worldXZ.y).toVar();
      const posNoise = float3(tBits.bitAnd(uint(15))).div(15).toVar();
      const bakedShadow = float3(tBits.shiftRight(uint(20)).bitAnd(uint(15))).div(15).toVar();
      If(cacheValid.equal(uint(0)), () => {
        const tuv = worldXZ.div(u.terrainScale);
        const tv = texture2(terrainMap, tuv).level(0).toVar();
        offsetY.assign(tv.x.mul(u.heightMax));
        world.y.assign(offsetY);
        bakedShadow.assign(tv.z);
        densityS.element(i).assign(tv.y);
        tBits.assign(
          uint(clamp(posNoise, 0, 1).mul(15).add(0.5)).bitOr(uint(clamp(tv.x, 0, 1).mul(65535).add(0.5)).shiftLeft(uint(4))).bitOr(uint(clamp(bakedShadow, 0, 1).mul(15).add(0.5)).shiftLeft(uint(20)))
        );
        terrainS.element(i).assign(bitcast(tBits, "float"));
        cacheValid.assign(uint(1));
      });
      const storeState = (visibleU) => {
        state.assign(vec42(
          off.x,
          off.y,
          packBend(un12(zBits.shiftRight(uint(12))), un12(zBits)),
          bitcast(
            q8(scale).bitOr(q8(origScale).shiftLeft(uint(8))).bitOr(cacheValid.shiftLeft(uint(16))).bitOr(visibleU.shiftLeft(uint(17))),
            "float"
          )
        ));
      };
      const radius = float3(BLADE_HEIGHT * 1.4).add(1.2).toVar();
      const center = world.add(vec33(0, BLADE_HEIGHT * 0.8, 0));
      const c = u.vp.mul(vec42(center, 1)).toVar();
      const padX = radius.mul(u.p00);
      const padY = radius.mul(u.p11);
      const wPos = max3(c.w, 1e-4);
      const inFrustum = c.w.greaterThan(radius.negate()).and(abs2(c.x).lessThan(wPos.add(padX))).and(c.y.greaterThan(wPos.negate().sub(padY.mul(2)))).and(c.y.lessThan(wPos.add(padY))).and(c.z.lessThan(wPos.add(radius)));
      If(inFrustum.not(), () => {
        storeState(uint(0));
        Return();
      });
      const toCam = world.sub(u.camPos).toVar();
      const d2 = dot3(toCam, toCam).toVar();
      const dist = sqrt(d2).toVar();
      const distanceKeep = mix3(
        1,
        u.farDensity,
        clamp(d2.sub(u.thinFullSq).div(u.thinFalloffSq.sub(u.thinFullSq)), 0, 1)
      );
      const baseScale = origScale.mul(densityS.element(i)).toVar();
      const projected = u.p11.mul(baseScale.mul(BLADE_HEIGHT)).div(dist);
      const nearKeep = float3(1).sub(smoothstep3(30, 60, dist));
      const screenKeep = max3(smoothstep3(u.projMin, u.projFull, projected), nearKeep);
      const edge = length2(off);
      const edgeKeep = float3(1).sub(smoothstep3(HALF.mul(0.7), HALF, edge));
      const keep = distanceKeep.mul(screenKeep).mul(edgeKeep).toVar();
      const cell = floor(worldXZ.div(u.spacing));
      const threshold = hashCell(cell).mul(0.999).toVar();
      const wasVisible = prevVisible.equal(uint(1)).and(teleported.not());
      const enter = step(clamp(threshold.add(u.hysteresis), 0, 1), keep);
      const stay = step(clamp(threshold.sub(u.hysteresis), 1e-4, 1), keep);
      const visNow = select(wasVisible, stay, enter).greaterThan(0.5).toVar();
      If(visNow.not(), () => {
        storeState(uint(0));
        Return();
      });
      If(baseScale.lessThan(MIN_VISIBLE_SCALE), () => {
        storeState(uint(0));
        Return();
      });
      const didAppear = select(prevVisible.equal(uint(0)), 1, 0);
      const shouldReset = max3(select(teleported, 1, 0), didAppear).toVar();
      const recovered = mix3(scale, baseScale, min(u.growthRate.mul(u.dt), 1));
      const scaleBeforeTrail = mix3(recovered, baseScale, shouldReset);
      const toPlayer = worldXZ.sub(u.tramplePos).toVar();
      const dp2 = dot3(toPlayer, toPlayer).toVar();
      const contact = float3(1).sub(smoothstep3(0, u.trampleRSq, dp2)).mul(u.playerGrounded);
      const crushed = min(baseScale, u.crushedScale);
      scale.assign(mix3(scaleBeforeTrail, crushed, min(u.downRate.mul(contact).mul(u.dt), 1)));
      const trailDir = toPlayer.mul(u.trampleR).div(max3(dp2, u.trampleRSq));
      const trailAmount = clamp(float3(1).sub(scale.div(max3(baseScale, MIN_VISIBLE_SCALE))), 0, 1);
      const trailBend = trailDir.mul(trailAmount).mul(u.trailBendStrength);
      const seed = hash01(i);
      const bendXZ = vec22(0).toVar();
      const inner = u.detailedRadius;
      const innerSq = inner.mul(inner);
      const outer = inner.add(u.transitionWidth);
      const outerSq = outer.mul(outer);
      If(d2.greaterThan(outerSq), () => {
        const far = distantWind(worldXZ).toVar();
        bendXZ.assign(distantDeformation(clamp(far.xy, -2, 2), far.z, scale));
      }).Else(() => {
        const nw = computeWind(windS.element(i), worldXZ, posNoise, shouldReset).toVar();
        const windXZ = clamp(nw.xy, -2, 2);
        windS.element(i).assign(windXZ);
        const detailed = bladeDeformation(windXZ, nw.z, worldXZ, scale, seed).toVar();
        If(d2.greaterThan(innerSq), () => {
          const far = distantWind(worldXZ).toVar();
          const farBend = distantDeformation(clamp(far.xy, -2, 2), far.z, scale);
          detailed.assign(mix3(detailed, farBend, smoothstep3(innerSq, outerSq, d2)));
        });
        bendXZ.assign(detailed);
      });
      const bend = bendXZ.add(trailBend);
      zBits.assign(bitcast(packBend(clamp(bend.x, -6, 6), clamp(bend.y, -6, 6)), "uint"));
      const lodF = step(u.lodR0Sq, d2).add(step(u.lodR1Sq, d2));
      const lod = (this.lodCount === 3 ? uint(lodF) : uint(0)).toVar();
      const slot = atomicAdd(countersA.element(lod.mul(uint(5)).add(uint(1))), uint(1)).toVar();
      visS.element(lod.mul(uint(this.count)).add(slot)).assign(i);
      storeState(uint(1));
    })().compute(this.count, [WORKGROUP_SIZE]);
    this.updateNode.name = "grass_update";
  }
  // 网格锚定的偏移加确定性抖动；缩放斑块由 GPU 初始化通道填入
  _initialState() {
    const buf = new ArrayBuffer(this.count * 4 * 4);
    const view = new DataView(buf);
    let seed = 8675309;
    const rand = () => (seed = seed * 48271 % 2147483647) / 2147483647;
    const HALF = this.tileSize / 2;
    const SP = this.spacing;
    const zeroBend = 2048 << 12 | 2048;
    for (let i = 0; i < this.count; i++) {
      const gx = i % this.bladesPerSide;
      const gz = Math.floor(i / this.bladesPerSide);
      const ox = (gx + 0.5) * SP - HALF + (rand() - 0.5) * SP * 1.4;
      const oz = (gz + 0.5) * SP - HALF + (rand() - 0.5) * SP * 1.4;
      const o = i * 16;
      view.setFloat32(o, ox, true);
      view.setFloat32(o + 4, oz, true);
      view.setUint32(o + 8, zeroBend, true);
      view.setUint32(o + 12, 0, true);
    }
    return new Float32Array(buf);
  }
  init(renderer) {
    renderer.compute(this.initNode);
  }
  // 放大或缩小草地。`want` 是调用方期望的范围（米）；它会对齐到最近的
  // 半倍频步进，让草地只停在少数几个尺寸上，相机一停止爬升就不再变。
  // 返回实际生效的尺寸。
  //
  // 草叶数量是固定的，所以这是用间距换范围：基础尺寸时间距 12.5 厘米，
  // 向上四步 50 厘米——在需要这么做的那个高度上完全看不出来，
  // 而另一种结局是草地在半空中戛然而止。
  setTileScale(renderer, want) {
    const step3 = Math.SQRT2;
    let size = this.tileSize;
    if (want > size * 1.25) size = Math.min(this.baseTile * 8, size * step3);
    else if (want < size / (step3 * 1.25)) size = Math.max(this.baseTile, size / step3);
    if (Math.abs(size - this.tileSize) < 1e-3) return this.tileSize;
    this.u.rescale.value = size / this.tileSize;
    renderer.compute(this.rescaleNode);
    this.tileSize = size;
    this.spacing = size / this.bladesPerSide;
    this.u.tileSize.value = size;
    this.u.halfTile.value = size / 2;
    this.u.spacing.value = this.spacing;
    return size;
  }
  syncUniforms(camera) {
    const u = this.u;
    u.lodR0Sq.value = config.lod.radii[0] ** 2;
    u.lodR1Sq.value = config.lod.radii[1] ** 2;
    u.thinFullSq.value = config.thinning.fullRadius ** 2;
    u.thinFalloffSq.value = config.thinning.falloffRadius ** 2;
    u.farDensity.value = config.thinning.farDensity;
    u.projMin.value = config.thinning.projMin;
    u.projFull.value = config.thinning.projFull;
    u.hysteresis.value = config.thinning.hysteresis;
    u.windStrength.value = config.wind.strength;
    u.windSpeed.value = config.wind.speed;
    u.windUvScale.value = config.wind.uvScale;
    u.windLull.value = config.wind.lull;
    u.gustCoverage.value = config.wind.gustCoverage;
    u.eddyStrength.value = config.wind.eddyStrength;
    u.detailedRadius.value = config.wind.detailedRadius;
    u.transitionWidth.value = config.wind.transitionWidth;
    u.sway.value = config.wind.swayAmount;
    u.curveP1.value = config.wind.curveP1;
    u.curveP2.value = config.wind.curveP2;
    u.baseBending.value = config.wind.baseBending;
    u.minScale.value = config.blade.minScale;
    u.maxScale.value = config.blade.maxScale;
    u.windEvent.value = THREE4.MathUtils.smoothstep(this.windDirector.level, 0.6, 0.98);
    u.trampleRSq.value = config.trample.radius ** 2;
    u.trampleR.value = config.trample.radius;
    u.crushedScale.value = config.trample.crushedScale;
    u.downRate.value = config.trample.downRate;
    u.growthRate.value = config.trample.growthRate;
    u.trailBendStrength.value = config.trample.bendStrength;
    u.camPos.value.copy(camera.position);
    u.vp.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    u.p00.value = camera.projectionMatrix.elements[0];
    u.p11.value = camera.projectionMatrix.elements[5];
  }
  // 每帧的全部模拟：恰好两次分发
  update(renderer, dt, t) {
    this.u.dt.value = dt;
    this.u.time.value = t;
    renderer.compute(this.resetNode);
    renderer.compute(this.updateNode);
  }
};

// output/app/grass/material.js
import * as THREE5 from "three/webgpu";
import {
  Fn as Fn4,
  storage as storage2,
  texture as texture3,
  instanceIndex as instanceIndex2,
  uniform as uniform5,
  varying as varying2,
  bitcast as bitcast2,
  float as float4,
  int as int2,
  uint as uint2,
  vec2 as vec23,
  vec3 as vec34,
  vec4 as vec43,
  abs as abs3,
  min as min2,
  max as max4,
  clamp as clamp2,
  mix as mix4,
  step as step2,
  smoothstep as smoothstep4,
  sin as sin2,
  cos as cos2,
  sqrt as sqrt2,
  length as length3,
  dot as dot4,
  normalize as normalize4,
  pow as pow4,
  exp as exp2,
  select as select2,
  fract as fract2,
  positionGeometry as positionGeometry2,
  positionWorld as positionWorld2,
  cameraPosition as cameraPosition2
} from "three/tsl";
var srgb = ([r, g, b]) => new THREE5.Color().setRGB(r, g, b, THREE5.SRGBColorSpace);
function makeBladeGeometry(segments, instanceCount) {
  const vertexCount = segments * 2 + 1;
  const positions = new Float32Array(vertexCount * 3);
  for (let r = 0; r < segments; r++) {
    const h = r / segments;
    positions.set([-1, h, 0], r * 6);
    positions.set([1, h, 0], r * 6 + 3);
  }
  positions.set([0, 1, 0], segments * 6);
  const indices = new Uint16Array((segments - 1) * 6 + 3);
  let o = 0;
  for (let r = 0; r < segments - 1; r++) {
    const a = r * 2, b = a + 1, c = a + 2, d = a + 3;
    indices.set([a, b, c, b, d, c], o);
    o += 6;
  }
  indices.set([segments * 2 - 2, segments * 2 - 1, segments * 2], o);
  const geo = new THREE5.InstancedBufferGeometry();
  geo.setAttribute("position", new THREE5.BufferAttribute(positions, 3));
  geo.setIndex(new THREE5.BufferAttribute(indices, 1));
  geo.instanceCount = instanceCount;
  geo.boundingSphere = new THREE5.Sphere(new THREE5.Vector3(), 1e6);
  return geo;
}
function makeBladeMaterial(system, sky, lodCount) {
  const u = system.u;
  const cc = config.color;
  const cl = config.lighting;
  const mu = {
    debugTint: uniform5(0),
    baseColorDark: uniform5(srgb(cc.baseDark)),
    baseColor: uniform5(srgb(cc.base)),
    tipColor: uniform5(srgb(cc.tip)),
    warmColor: uniform5(srgb(cc.warm)),
    rustColor: uniform5(srgb(cc.rust)),
    tipMixFactor: uniform5(cc.tipMixFactor),
    variationStrength: uniform5(cc.variationStrength),
    warmStrength: uniform5(cc.warmStrength),
    rustStrength: uniform5(cc.rustStrength),
    sunRadiance: uniform5(srgb(cl.sunColor).multiplyScalar(cl.sunIntensity)),
    sunColor: uniform5(srgb(cl.sunColor)),
    moonRadiance: uniform5(new THREE5.Color(0, 0, 0)),
    hemiSky: uniform5(srgb(cl.hemiSky)),
    hemiGround: uniform5(srgb(cl.hemiGround)),
    hemiIntensity: uniform5(cl.hemiIntensity),
    bakedShadowBrightness: uniform5(cl.bakedShadowBrightness),
    diffuseContrast: uniform5(cl.diffuseContrast),
    exposure: uniform5(cl.exposure),
    highlightStrength: uniform5(cl.highlightStrength),
    backlightStrength: uniform5(cl.backlightStrength),
    rootSkyVisibility: uniform5(cl.rootSkyVisibility),
    fogColor: uniform5(srgb(cl.fogColor)),
    fogDensity: uniform5(cl.fogDensity),
    aoScale: uniform5(config.ao.scale),
    aoRimSmoothness: uniform5(config.ao.rimSmoothness),
    aoRadiusSq: uniform5(config.ao.radius ** 2),
    rotationRandomness: uniform5(config.blade.rotationRandomness),
    baseBending: uniform5(config.wind.baseBending),
    bendControlPoint: uniform5(config.wind.bendControlPoint),
    bendDrop: uniform5(config.wind.bendDrop),
    widthFarGain: uniform5(config.blade.widthGainFar)
  };
  const material = new THREE5.MeshBasicNodeMaterial({ side: THREE5.DoubleSide });
  material.precision = "lowp";
  material.transparent = false;
  material.forceSinglePass = true;
  material.stencilWrite = false;
  const visS = storage2(system.visibleIndices, "uint", system.count * lodCount).toReadOnly();
  const stateS = storage2(system.bladeState, "vec4", system.count).toReadOnly();
  const terrainS = storage2(system.bladeTerrain, "float", system.count).toReadOnly();
  const lodIdx = lodCount === 3 ? instanceIndex2.div(uint2(system.count)) : uint2(0);
  const bladeIndex = visS.element(instanceIndex2).toVar("bladeIndex");
  const state = stateS.element(bladeIndex);
  const zBits = bitcast2(state.z, "uint");
  const wBits = bitcast2(state.w, "uint");
  const tBits = bitcast2(terrainS.element(bladeIndex), "uint");
  const scale = unpackScale(wBits);
  const bend = vec23(unpackBendX(zBits), unpackBendZ(zBits));
  const offsetY = float4(tBits.shiftRight(uint2(4)).bitAnd(uint2(65535))).div(65535).mul(u.heightMax);
  const posNoise = float4(tBits.bitAnd(uint2(15))).div(15);
  const bakedShadow = float4(tBits.shiftRight(uint2(20)).bitAnd(uint2(15))).div(15);
  const bladeHash = hash01(bladeIndex);
  const rootLocal = vec34(state.x, offsetY, state.y);
  const rootWorld = rootLocal.add(vec34(u.playerXZ.x, 0, u.playerXZ.y));
  const side = positionGeometry2.x;
  const h = positionGeometry2.y;
  const bendWeight = h.mul(h);
  const toCam = rootWorld.sub(cameraPosition2);
  const right = normalize4(vec34(toCam.z, 0, toCam.x.negate()));
  const d2 = dot4(toCam, toCam);
  const toTrample = rootWorld.xz.sub(u.tramplePos);
  const playerD2 = dot4(toTrample, toTrample);
  const widthGain = mix4(
    1,
    mu.widthFarGain,
    smoothstep4(config.blade.widthGainNear ** 2, config.blade.widthGainFarD ** 2, d2)
  );
  const widthVariation = posNoise.add(0.5);
  const widthProfile = min2(1, h.div(0.26).mul(0.72).add(0.28)).mul(pow4(float4(1).sub(h), 1.22));
  const halfWidth = widthProfile.mul(BLADE_WIDTH * 0.5).mul(widthVariation).mul(scale).mul(widthGain);
  const instanceNoise = bladeHash.mul(0.25).sub(0.125);
  const spriteNoise = fract2(bladeHash.mul(31.7)).mul(2).sub(1);
  const roll = spriteNoise.mul(mu.rotationRandomness).add(posNoise.sub(0.5).mul(0.25).add(instanceNoise).mul(bendWeight).mul(mu.baseBending));
  const bladeLen = max4(scale.mul(BLADE_HEIGHT), 1e-3);
  const px = side.mul(halfWidth);
  const py = h.mul(bladeLen);
  const cr = cos2(roll), sr = sin2(roll);
  const rx = px.mul(cr).sub(py.mul(sr));
  const ry = px.mul(sr).add(py.mul(cr));
  const bendShape = mu.bendControlPoint.mul(2).mul(h).mul(float4(1).sub(h)).add(bendWeight);
  const bendDrop = dot4(bend, bend).div(scale.mul(BLADE_HEIGHT * 2)).mul(mu.bendDrop);
  const bendOffset = vec34(bend.x, bendDrop.negate(), bend.y).mul(bendShape);
  material.positionNode = rootLocal.add(right.mul(rx)).add(vec34(bendOffset.x, ry.add(bendOffset.y), bendOffset.z));
  const bladeAngle = fract2(bladeHash.mul(53.3)).mul(6.28318);
  const restingNormal = vec34(cos2(bladeAngle), 0, sin2(bladeAngle));
  const L = sky.sunDir;
  const viewDirection = normalize4(cameraPosition2.sub(rootWorld));
  const twoSidedNdotL = abs3(dot4(restingNormal, L));
  const grazing = float4(1).sub(clamp2(abs3(dot4(restingNormal, viewDirection)), 0, 1));
  const localBacklight = clamp2(dot4(restingNormal, L).negate(), 0, 1);
  const viewSunAlignment = clamp2(
    normalize4(viewDirection.xz).dot(normalize4(L.xz).negate()).mul(0.5).add(0.5),
    0,
    1
  );
  const diffuseFacing = mix4(0.65, twoSidedNdotL, mu.diffuseContrast);
  const sunDiffuse = mu.sunRadiance.mul(mix4(0.35, 1, diffuseFacing));
  const skyVisibility = mix4(mu.rootSkyVisibility, 1, h);
  const hemisphere = mix4(mu.hemiGround, mu.hemiSky, skyVisibility.mul(0.5)).mul(mu.hemiIntensity);
  const M = sky.moonDir || vec34(0, 1, 0);
  const moonFacing = mix4(0.65, abs3(dot4(restingNormal, M)), mu.diffuseContrast);
  const moonDiffuse = mu.moonRadiance.mul(mix4(0.35, 1, moonFacing));
  const proximityMask = float4(1).sub(smoothstep4(0, mu.aoRadiusSq, playerD2));
  const terrainLit = sky.shadowTex ? texture3(sky.shadowTex, rootWorld.xz.div(sky.terrainScale)).level(0).x : float4(1);
  const vSunLit = varying2(terrainLit);
  const vLighting = varying2(hemisphere.add(sunDiffuse.mul(terrainLit)).add(moonDiffuse).mul(mu.exposure));
  const vGrazing = varying2(grazing);
  const vBacklight = varying2(localBacklight);
  const vAlignment = varying2(viewSunAlignment);
  const vProximityAo = varying2(mu.aoScale.mul(0.25).mul(proximityMask));
  const vShadow = varying2(mix4(mu.bakedShadowBrightness, 1, bakedShadow));
  const vH = varying2(h);
  const vSide = varying2(side);
  const vPosNoise = varying2(posNoise);
  const vLod = varying2(float4(lodIdx));
  const colorVariation = mix4(1, posNoise, mu.variationStrength);
  const green = mix4(mu.baseColorDark, mu.baseColor, colorVariation);
  const rustMask = posNoise.mul(float4(1).sub(posNoise)).mul(4).mul(mu.rustStrength);
  const warmMask = clamp2(posNoise.sub(0.6).mul(2.5), 0, 1).mul(mu.warmStrength);
  const vBladeColor = varying2(mix4(mix4(green, mu.rustColor, rustMask), mu.warmColor, warmMask));
  material.colorNode = Fn4(() => {
    const albedo = mix4(vBladeColor, mu.tipColor, smoothstep4(0.25, 1, vH).mul(mu.tipMixFactor));
    const edgeDistance = abs3(vSide);
    const edgeMask = smoothstep4(mu.aoRimSmoothness.negate(), mu.aoRimSmoothness, edgeDistance);
    const rootMask = float4(1).sub(smoothstep4(0.1, 0.85, vH));
    const occlusion = float4(1).sub(vProximityAo.mul(edgeMask).mul(rootMask));
    const detailStrength = smoothstep4(0.1, 0.9, vH).mul(vShadow).mul(vSunLit);
    const grazingSheen = vGrazing.mul(vGrazing).mul(mix4(0.25, 1, vAlignment)).mul(mu.highlightStrength);
    const transmission = vAlignment.mul(mix4(0.35, 1, vBacklight)).mul(mu.backlightStrength);
    const diffuseColor = albedo.mul(vShadow).mul(occlusion).mul(vLighting);
    const sheenColor = mu.sunRadiance.mul(grazingSheen.mul(detailStrength));
    const transmittedColor = mix4(albedo, mu.sunColor, 0.55).mul(transmission.mul(detailStrength));
    const shaded = diffuseColor.add(sheenColor).add(transmittedColor).toVar();
    const dCam = length3(positionWorld2.sub(cameraPosition2));
    const fogAmount = float4(1).sub(exp2(dCam.mul(mu.fogDensity).pow(2).negate()));
    shaded.assign(mix4(shaded, mu.fogColor, fogAmount));
    const tint = mix4(
      mix4(vec34(0.1, 0.9, 0.2), vec34(0.95, 0.8, 0.1), clamp2(vLod, 0, 1)),
      vec34(0.9, 0.15, 0.1),
      clamp2(vLod.sub(1), 0, 1)
    );
    return mix4(shaded, tint, mu.debugTint.mul(0.85));
  })();
  return { material, uniforms: mu, debugTintU: mu.debugTint };
}

// .tmp/extract/entries/GpuGrass.js
var clone = (value) => JSON.parse(JSON.stringify(value));
function createGpuGrass(params = {}) {
  const renderer = params.renderer;
  if (!renderer) throw new Error("createGpuGrass requires params.renderer (an initialized WebGPURenderer).");
  const config2 = params.config ?? clone(config);
  const sky = params.sky ?? makeSky();
  const terrain = params.terrain ?? makeTerrain(config2);
  const ground = params.ground ?? makeGround(terrain, sky, config2);
  const windDirector = params.windDirector ?? new WindDirector(config2);
  const gustTexture = params.gustTexture ?? makeGustTexture(params.gustSize ?? 128);
  const device = renderer.backend.device;
  const lodCount = device && device.features.has("indirect-first-instance") ? 3 : 1;
  const system = new GrassSystem(terrain, windDirector, gustTexture, lodCount);
  system.init(renderer);
  const { material, debugTintU } = makeBladeMaterial(system, sky, lodCount);
  const group = new THREE6.Group();
  group.add(ground.mesh);
  const tile = new THREE6.Group();
  group.add(tile);
  for (let lod = 0; lod < lodCount; lod++) {
    const geometry = makeBladeGeometry(system.segments[lod], system.count);
    geometry.setIndirect(system.indirect, lod * 5 * 4);
    const mesh = new THREE6.Mesh(geometry, material);
    mesh.frustumCulled = false;
    tile.add(mesh);
  }
  const previous = new THREE6.Vector2();
  return {
    group,
    tile,
    system,
    terrain,
    ground,
    sky,
    windDirector,
    gustTexture,
    material,
    debugTintU,
    config: config2,
    update(dt, t, camera, playerPosition = new THREE6.Vector3(), grounded = true) {
      windDirector.update(dt, t);
      tile.position.set(playerPosition.x, 0, playerPosition.z);
      ground.follow(playerPosition.x, playerPosition.z);
      const u = system.u;
      u.playerDelta.value.set(playerPosition.x - previous.x, playerPosition.z - previous.y);
      u.playerXZ.value.set(playerPosition.x, playerPosition.z);
      u.tramplePos.value.copy(u.playerXZ.value);
      u.playerGrounded.value = grounded ? 1 : 0;
      previous.set(playerPosition.x, playerPosition.z);
      camera.updateMatrixWorld();
      system.syncUniforms(camera);
      if (!config2.sim.paused) system.update(renderer, dt, t);
    }
  };
}
export {
  createGpuGrass
};
