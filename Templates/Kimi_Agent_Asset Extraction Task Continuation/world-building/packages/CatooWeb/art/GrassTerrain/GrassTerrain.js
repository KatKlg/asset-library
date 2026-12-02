/**
 * GrassTerrain — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/GrassTerrain.js
import * as THREE3 from "three/webgpu";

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
  const srgb = (r, g, b) => {
    const c = new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
    return vec3(c.r, c.g, c.b);
  };
  const cl = config2.lighting;
  const fogColor = srgb(...cl.fogColor);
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
    const soil = mix(srgb(0.31, 0.23, 0.13), srgb(0.47, 0.37, 0.22), mottle);
    const turf = mix(srgb(0.16, 0.16, 0.075), srgb(0.27, 0.28, 0.12), fine.mul(0.5).add(coarse.mul(0.2)));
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
  const step = 700 / 220;
  function follow(x, z) {
    const sx = Math.round(x / step) * step;
    const sz = Math.round(z / step) * step;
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

// .tmp/extract/entries/GrassTerrain.js
var clone = (value) => JSON.parse(JSON.stringify(value));
function createGrassTerrain(params = {}) {
  const config2 = params.config ?? clone(config);
  const sky = params.sky ?? makeSky();
  const terrain = makeTerrain(config2);
  const ground = makeGround(terrain, sky, config2);
  return { terrain, ground, sky, mesh: ground.mesh };
}
export {
  createGrassTerrain
};
