/**
 * GrassWind — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/GrassWind.js
import * as THREE2 from "three/webgpu";

// output/app/grass/wind.js
import * as THREE from "three/webgpu";
import { uniform } from "three/tsl";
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
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
var STATES = ["idle", "direction", "ramp", "hold", "decay"];
var WindDirector = class {
  constructor(config2) {
    this.config = config2;
    this.directionU = uniform(new THREE.Vector2(1, 0.2).normalize());
    this.intensityU = uniform(0.35);
    this.timeU = uniform(0);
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

// .tmp/extract/entries/GrassWind.js
var clone = (value) => JSON.parse(JSON.stringify(value));
function createGrassWind(params = {}) {
  const config2 = params.config ?? clone(config);
  const size = params.size ?? 128;
  const director = params.director ?? new WindDirector(config2);
  const gustTexture = params.gustTexture ?? makeGustTexture(size);
  return { director, gustTexture, config: config2, update: (dt, t) => director.update(dt, t) };
}
export {
  createGrassWind
};
