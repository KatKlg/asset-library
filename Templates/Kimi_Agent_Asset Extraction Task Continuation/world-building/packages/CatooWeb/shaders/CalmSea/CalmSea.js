/**
 * CalmSea — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/CalmSea.js
import * as THREE4 from "three/webgpu";

// output/app/world/water.js
import * as THREE from "three/webgpu";
import {
  Fn,
  uniform,
  float,
  vec3,
  positionWorld,
  cameraPosition,
  normalize,
  dot,
  reflect,
  pow,
  mix,
  max,
  sin,
  length,
  smoothstep
} from "three/tsl";
function makeCalmSea(atmosphere) {
  const rippleU = uniform(0.045);
  const timeU = atmosphere.uniforms.time;
  const material = new THREE.MeshBasicNodeMaterial();
  material.colorNode = Fn(() => {
    const pos = positionWorld;
    const V = normalize(pos.sub(cameraPosition));
    const nx = sin(pos.x.mul(0.11).add(timeU.mul(0.7))).add(sin(pos.x.mul(0.041).sub(timeU.mul(0.31))).mul(0.7)).add(sin(pos.z.mul(0.067).add(timeU.mul(0.23))).mul(0.5));
    const nz = sin(pos.z.mul(0.093).add(timeU.mul(0.53))).add(sin(pos.z.mul(0.037).add(timeU.mul(0.41))).mul(0.7)).add(sin(pos.x.mul(0.052).sub(timeU.mul(0.19))).mul(0.5));
    const rippleFalloff = float(1).div(length(pos.xz.sub(cameraPosition.xz)).mul(7e-3).add(1));
    const N = normalize(vec3(nx.mul(rippleU).mul(rippleFalloff), 1, nz.mul(rippleU).mul(rippleFalloff)));
    const R = reflect(V, N).toVar();
    R.y.assign(max(R.y.abs(), 0.012));
    const reflection = atmosphere.sample(R);
    const fresnel = pow(float(1).sub(max(dot(N, V.negate()), 0)), 5).mul(0.96).add(0.04);
    const body = vec3(5e-3, 0.01, 0.014);
    const water = mix(body, reflection.mul(0.94), fresnel).toVar();
    const fade = smoothstep(5e3, 10500, length(pos.xz.sub(cameraPosition.xz)));
    return mix(water, atmosphere.sample(V), fade);
  })();
  const geometry = new THREE.PlaneGeometry(24e3, 24e3);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  return { mesh, rippleU };
}

// output/app/sky/atmosphere.js
import * as THREE3 from "three/webgpu";

// output/app/sky/aurora.js
import * as THREE2 from "three/webgpu";
import {
  Fn as Fn2,
  If,
  Loop,
  uniform as uniform2,
  instanceIndex,
  textureStore,
  uvec2,
  float as float2,
  int,
  vec2,
  vec3 as vec32,
  vec4,
  dot as dot2,
  cos,
  sin as sin2,
  sign,
  floor,
  fract,
  abs,
  min,
  max as max2,
  mix as mix2,
  clamp,
  pow as pow2,
  length as length2,
  mod
} from "three/tsl";
var PI = Math.PI;
var LUT_W = 512;
var LUT_H = 160;
var Y_BOTTOM = 50;
var DEPTH = 75;
var LOW = [-250, Y_BOTTOM, -500];
var HIGH = [250, Y_BOTTOM + DEPTH, 500];
var AURORA_PRESET = {
  steps: 48,
  speed: 0.65,
  seed: 19.6,
  intensity: 1,
  colorBase: "#59ff03",
  colorHigh: "#00aaff"
};
var hash1 = /* @__PURE__ */ Fn2(([v]) => {
  const p = fract(vec32(v, v, v).mul(0.1031)).toVar();
  p.addAssign(dot2(p, p.yzx.add(19.19)));
  return fract(p.x.add(p.y).mul(p.z));
});
var hash3 = /* @__PURE__ */ Fn2(([v]) => {
  const p = fract(v.mul(vec32(0.1031, 0.103, 0.0973))).toVar();
  p.addAssign(dot2(p, p.yxz.add(33.33)));
  return fract(p.xxy.add(p.yxx).mul(p.zyx)).x;
});
var valueNoise3 = /* @__PURE__ */ Fn2(([c]) => {
  const g = floor(c).toVar();
  const f = fract(c).toVar();
  f.assign(f.mul(f).mul(float2(3).sub(f.mul(2))));
  const n = (dx, dy, dz) => hash3(g.add(vec32(dx, dy, dz)));
  return mix2(
    mix2(mix2(n(0, 0, 0), n(1, 0, 0), f.x), mix2(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix2(mix2(n(0, 0, 1), n(1, 0, 1), f.x), mix2(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});
var pickGradient = /* @__PURE__ */ Fn2(([h, posVal]) => {
  const even = mod(floor(h.mul(1e4)), 2).lessThan(0.5);
  return posVal.mul(even.select(float2(1), float2(-1)));
});
var lineNoise = /* @__PURE__ */ Fn2(([pt]) => {
  const i = floor(pt).toVar();
  const f = pt.sub(i).toVar();
  const w = f.mul(f).mul(f).mul(f.mul(f.mul(6).sub(15)).add(10));
  return mix2(pickGradient(hash1(i), f), pickGradient(hash1(i.add(1)), f.sub(1)), w).mul(2);
});
var fractalVolume = /* @__PURE__ */ Fn2(([p]) => {
  const accum = float2(0).toVar();
  const weightSum = float2(0).toVar();
  const w = float2(1).toVar();
  const freq = float2(1).toVar();
  Loop({ start: 0, end: 3, type: "int" }, () => {
    accum.addAssign(float2(1).sub(valueNoise3(p.mul(freq))).mul(w));
    weightSum.addAssign(w);
    w.mulAssign(0.5);
    freq.mulAssign(2);
  });
  return clamp(accum.div(weightSum), 0, 1);
});
function makeAurora(config2 = {}) {
  const preset = { ...AURORA_PRESET, ...config2 };
  const u = {
    time: uniform2(0),
    speed: uniform2(preset.speed),
    seed: uniform2(preset.seed),
    gain: uniform2(preset.intensity),
    colorBase: uniform2(new THREE2.Color(preset.colorBase)),
    colorHigh: uniform2(new THREE2.Color(preset.colorHigh)),
    // 极光露出多少。由外部驱动：「夜」的定义归天空所有，
    // 这个模块不该有第二种意见。
    level: uniform2(0)
  };
  const lut = new THREE2.StorageTexture(LUT_W, LUT_H);
  lut.format = THREE2.RGBAFormat;
  lut.type = THREE2.HalfFloatType;
  lut.wrapS = THREE2.RepeatWrapping;
  lut.wrapT = THREE2.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE2.LinearFilter;
  lut.generateMipmaps = false;
  const warp = /* @__PURE__ */ Fn2(([p, t]) => {
    const nh = p.y.sub(Y_BOTTOM).div(DEPTH);
    const w = vec32(p.x, t.mul(2), p.z.mul(0.225).add(t.mul(0.5))).mul(0.04).toVar();
    w.x.addAssign(u.seed.mul(17.3));
    w.z.addAssign(u.seed.mul(29.1));
    w.x.addAssign(nh.mul(0.3).add(cos(p.z.mul(5e-3)).mul(5.5)));
    w.x.addAssign(lineNoise(p.z.mul(0.1).add(t.mul(2))).mul(0.02));
    return w;
  });
  const density = /* @__PURE__ */ Fn2(([p]) => {
    const t = u.time.mul(u.speed).toVar();
    const sp = warp(p, t).toVar();
    const base = fractalVolume(sp).toVar();
    const sq = vec32(base, p.y.sub(Y_BOTTOM), base).mul(vec32(1, 6e-3, 1)).toVar();
    sq.y.addAssign(0.48);
    sq.y.addAssign(lineNoise(t.add(sp.z)).mul(0.015));
    sq.y.addAssign(lineNoise(t.mul(-2).add(sp.z)).mul(0.015));
    const thickness = pow2(float2(0.55).div(max2(length2(sq), 1e-7)), 12).mul(cos(sp.x.mul(0.13)));
    return max2(thickness, 0);
  });
  const march = /* @__PURE__ */ Fn2(([dir, jitter]) => {
    const origin = vec32(0, 10, 0).add(dir.mul(10)).toVar();
    const inv = vec32(1).div(dir).toVar();
    const tA = vec32(LOW[0], LOW[1], LOW[2]).sub(origin).mul(inv).toVar();
    const tB = vec32(HIGH[0], HIGH[1], HIGH[2]).sub(origin).mul(inv).toVar();
    const tmin = min(tA, tB).toVar();
    const tmax = max2(tA, tB).toVar();
    const near = max2(max2(tmin.x, tmin.y), tmin.z).toVar();
    const far = min(min(tmax.x, tmax.y), tmax.z).toVar();
    const out = vec32(0).toVar();
    If(near.greaterThan(0).and(near.lessThan(far)), () => {
      const stepLength = far.sub(near).div(preset.steps).toVar();
      const travel = near.add(stepLength.mul(jitter).mul(0.25)).toVar();
      Loop({ start: 0, end: preset.steps, type: "int" }, () => {
        const p = origin.add(dir.mul(travel)).toVar();
        const d = density(p).toVar();
        const heightRatio = p.y.sub(Y_BOTTOM).div(DEPTH);
        out.addAssign(mix2(u.colorBase, u.colorHigh, heightRatio).mul(d).mul(stepLength));
        travel.addAssign(stepLength);
      });
    });
    return out.mul(0.05).mul(u.gain);
  });
  const bake = /* @__PURE__ */ Fn2(() => {
    const x = instanceIndex.mod(LUT_W);
    const y = instanceIndex.div(LUT_W);
    const az = float2(x).add(0.5).div(LUT_W).sub(0.5).mul(2 * PI);
    const s = float2(y).add(0.5).div(LUT_H).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign(s)).mul(PI / 2);
    const ce = cos(el);
    const dir = vec32(ce.mul(cos(az)), sin2(el), ce.mul(sin2(az)));
    const jitter = hash3(vec32(float2(x), float2(y), u.time.mul(13)));
    textureStore(lut, uvec2(x, y), vec4(march(dir, jitter), 1)).toStack();
  })().compute(LUT_W * LUT_H);
  return { lut, bake, uniforms: u, LUT_W, LUT_H };
}

// output/app/sky/atmosphere.js
import {
  Fn as Fn3,
  If as If2,
  Loop as Loop2,
  uniform as uniform3,
  texture,
  textureStore as textureStore2,
  instanceIndex as instanceIndex2,
  uvec2 as uvec22,
  cameraPosition as cameraPosition2,
  float as float3,
  vec2 as vec22,
  vec3 as vec33,
  vec4 as vec42,
  normalize as normalize2,
  dot as dot3,
  cross,
  pow as pow3,
  exp,
  acos,
  asin,
  atan,
  cos as cos2,
  sin as sin3,
  sqrt,
  floor as floor2,
  fract as fract2,
  sign as sign2,
  step,
  mix as mix3,
  max as max3,
  min as min2,
  clamp as clamp2,
  smoothstep as smoothstep2,
  abs as abs2,
  length as length3
} from "three/tsl";
var PI2 = Math.PI;
var R_PLANET = 6371e3;
var R_ATMOS = 6471e3;
var H_RAYLEIGH = 8e3;
var H_MIE = 1200;
var BETA_R = [55e-7, 13e-6, 224e-7];
var BETA_M = 21e-6;
var EYE_ALT = 600;
var I_STEPS = 16;
var J_STEPS = 6;
var LUT_W2 = 512;
var LUT_H2 = 160;
var AQUATIC_EXTINCTION = /* @__PURE__ */ vec33(0.115, 0.028, 0.016);
function celestialDir(hour, maxElevationDeg, out) {
  const el = maxElevationDeg * PI2 / 180 * Math.sin((hour - 6) / 12 * PI2);
  const az = (90 + (hour - 6) * 15) * PI2 / 180;
  return out.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
}
function makeAtmosphere(config2) {
  const cloudsCfg = config2.clouds || { coverage: 0.38, scale: 1, speed: 1, opacity: 0.9 };
  const skyCfg = config2.sky || {};
  const sunIntensity = skyCfg.intensity !== void 0 ? skyCfg.intensity : 20;
  const hazeCfg = skyCfg.haze !== void 0 ? skyCfg.haze : 1;
  const u = {
    sunDir: uniform3(new THREE3.Vector3(0, 0.3, 1).normalize()),
    moonDir: uniform3(new THREE3.Vector3(0, -0.4, -1).normalize()),
    betaR: uniform3(new THREE3.Vector3(...BETA_R).multiplyScalar(config2.atmosphere.rayleigh)),
    betaM: uniform3(BETA_M),
    mieG: uniform3(config2.atmosphere.mieDirectionalG),
    sunI: uniform3(sunIntensity),
    multiScatter: uniform3(skyCfg.multiScatter !== void 0 ? skyCfg.multiScatter : 0.6),
    // 地面处的日路透射率，每帧在 CPU 上积分：
    // 直射阳光的颜色，也是日盘本身的颜色
    sunColor: uniform3(new THREE3.Color(1, 1, 1)),
    sunCosR: uniform3(Math.cos((config2.sun.discRadius || 0.9) * PI2 / 180)),
    moonCosR: uniform3(Math.cos(config2.moon.angularRadius * PI2 / 180)),
    moonBrightness: uniform3(config2.moon.brightness),
    moonColor: uniform3(new THREE3.Color().setRGB(...config2.moon.tint, THREE3.SRGBColorSpace)),
    moonLevel: uniform3(0),
    // 照亮比例 × 高度淡出
    starThreshold: uniform3(config2.stars.density),
    starBrightness: uniform3(config2.stars.brightness),
    starRot: uniform3(0),
    time: uniform3(0),
    cloudCoverage: uniform3(cloudsCfg.coverage),
    cloudScale: uniform3(cloudsCfg.scale),
    cloudSpeed: uniform3(cloudsCfg.speed),
    cloudOpacity: uniform3(cloudsCfg.opacity),
    haze: uniform3(hazeCfg),
    // 空中透视气溶胶倍率
    // 相机所站的介质。0 = 空气，1 = 水。它是一个数字，
    // 却改变 `aerial` 与 `background` 的含义——这正是正确的接缝：
    // 世界里的一切已经经由这两个函数照明，潜到水面之下
    // 不需要任何着色器的第二份拷贝——见下面 `aerial` 的水下块。
    submerged: uniform3(0),
    seaLevel: uniform3(0)
  };
  const aurora = makeAurora(config2.aurora);
  const lut = new THREE3.StorageTexture(LUT_W2, LUT_H2);
  lut.format = THREE3.RGBAFormat;
  lut.type = THREE3.HalfFloatType;
  lut.wrapS = THREE3.RepeatWrapping;
  lut.wrapT = THREE3.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE3.LinearFilter;
  lut.generateMipmaps = false;
  const dirToUV = /* @__PURE__ */ Fn3(([dir]) => {
    const az = atan(dir.z, dir.x);
    const el = asin(clamp2(dir.y, -1, 1));
    const s = sqrt(abs2(el).div(PI2 / 2)).mul(sign2(el));
    return vec22(az.div(2 * PI2).add(0.5), s.mul(0.5).add(0.5));
  });
  const rsi = (r0, rd, radius) => {
    const b = dot3(rd, r0).mul(2);
    const c = dot3(r0, r0).sub(radius * radius);
    const disc = b.mul(b).sub(c.mul(4)).toVar();
    const q = sqrt(max3(disc, 0));
    return { disc, t0: b.negate().sub(q).mul(0.5), t1: b.negate().add(q).mul(0.5) };
  };
  const scatter = /* @__PURE__ */ Fn3(([rayDir]) => {
    const r = normalize2(rayDir).toVar();
    const r0 = vec33(0, R_PLANET + EYE_ALT, 0);
    const sun = u.sunDir;
    const air = rsi(r0, r, R_ATMOS);
    const tEnd = air.t1.toVar();
    const ground = rsi(r0, r, R_PLANET);
    const gHit = step(0, ground.disc).mul(step(0, ground.t0));
    tEnd.assign(mix3(tEnd, min2(tEnd, max3(ground.t0, 0)), gHit));
    const iStep = tEnd.div(I_STEPS).toVar();
    const totalR = vec33(0).toVar();
    const totalM = vec33(0).toVar();
    const odR = float3(0).toVar();
    const odM = float3(0).toVar();
    const t = iStep.mul(0.5).toVar();
    Loop2(I_STEPS, () => {
      const p = r0.add(r.mul(t)).toVar();
      const h = length3(p).sub(R_PLANET);
      const dR = exp(h.div(-H_RAYLEIGH)).mul(iStep).toVar();
      const dM = exp(h.div(-H_MIE)).mul(iStep).toVar();
      odR.addAssign(dR);
      odM.addAssign(dM);
      const jStep = rsi(p, sun, R_ATMOS).t1.div(J_STEPS).toVar();
      const jodR = float3(0).toVar();
      const jodM = float3(0).toVar();
      const tj = jStep.mul(0.5).toVar();
      Loop2(J_STEPS, () => {
        const hj = length3(p.add(sun.mul(tj))).sub(R_PLANET);
        jodR.addAssign(exp(hj.div(-H_RAYLEIGH)).mul(jStep));
        jodM.addAssign(exp(hj.div(-H_MIE)).mul(jStep));
        tj.addAssign(jStep);
      });
      const proj = dot3(p, sun);
      const perp = length3(p.sub(sun.mul(proj)));
      const lit = mix3(
        float3(1),
        smoothstep2(R_PLANET * 0.9986, R_PLANET * 1.0022, perp),
        step(proj, 0)
      );
      const attn = exp(u.betaR.mul(odR.add(jodR)).add(u.betaM.mul(odM.add(jodM))).negate()).mul(lit);
      totalR.addAssign(dR.mul(attn));
      totalM.addAssign(dM.mul(attn));
      t.addAssign(iStep);
    });
    const mu = dot3(r, sun).toVar();
    const mumu = mu.mul(mu);
    const g = u.mieG;
    const gg = g.mul(g);
    const pR = float3(3 / (16 * PI2)).mul(mumu.add(1));
    const pM = float3(3 / (8 * PI2)).mul(float3(1).sub(gg).mul(mumu.add(1))).div(pow3(float3(1).add(gg).sub(mu.mul(g).mul(2)), 1.5).mul(gg.add(2)));
    const iso = u.betaR.mul(totalR).add(u.betaM.mul(totalM)).mul(u.multiScatter.div(4 * PI2));
    return u.sunI.mul(u.betaR.mul(totalR).mul(pR).add(u.betaM.mul(totalM).mul(pM)).add(iso));
  });
  const bake = Fn3(() => {
    const x = instanceIndex2.mod(LUT_W2);
    const y = instanceIndex2.div(LUT_W2);
    const az = float3(x).add(0.5).div(LUT_W2).sub(0.5).mul(2 * PI2);
    const s = float3(y).add(0.5).div(LUT_H2).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign2(s)).mul(PI2 / 2);
    const ce = cos2(el);
    const dir = vec33(ce.mul(cos2(az)), sin3(el), ce.mul(sin3(az)));
    textureStore2(lut, uvec22(x, y), vec42(scatter(dir), 1)).toStack();
  })().compute(LUT_W2 * LUT_H2);
  const hash32 = /* @__PURE__ */ Fn3(([p]) => fract2(sin3(dot3(p, vec33(12.9898, 78.233, 37.719))).mul(43758.5453123)));
  const hash2 = /* @__PURE__ */ Fn3(([p]) => fract2(sin3(dot3(p, vec22(127.1, 311.7))).mul(43758.5453123)));
  const noise2 = /* @__PURE__ */ Fn3(([p]) => {
    const i = floor2(p);
    const f = fract2(p);
    const ff = f.mul(f).mul(float3(3).sub(f.mul(2)));
    const a = hash2(i);
    const b = hash2(i.add(vec22(1, 0)));
    const c = hash2(i.add(vec22(0, 1)));
    const d = hash2(i.add(vec22(1, 1)));
    return mix3(mix3(a, b, ff.x), mix3(c, d, ff.x), ff.y);
  });
  const fbm = /* @__PURE__ */ Fn3(([p0]) => {
    const p = p0.toVar();
    const f = float3(0).toVar();
    const rot = (q, s) => vec22(q.x.mul(0.8).sub(q.y.mul(0.6)), q.x.mul(0.6).add(q.y.mul(0.8))).mul(s);
    f.addAssign(noise2(p).mul(0.5));
    p.assign(rot(p, 2.02));
    f.addAssign(noise2(p).mul(0.25));
    p.assign(rot(p, 2.03));
    f.addAssign(noise2(p).mul(0.125));
    p.assign(rot(p, 2.01));
    f.addAssign(noise2(p).mul(0.0625));
    p.assign(rot(p, 2.04));
    f.addAssign(noise2(p).mul(0.03125));
    return f.div(0.96875);
  });
  const LAYERS = 4;
  const starHash = /* @__PURE__ */ Fn3(([p]) => {
    const q = fract2(vec33(p.x, p.y, p.x).mul(0.1031)).toVar();
    q.addAssign(dot3(q, vec33(q.y, q.z, q.x).add(33.33)));
    return fract2(q.x.add(q.y).mul(q.z));
  });
  const starNoise = /* @__PURE__ */ Fn3(([p]) => {
    const i = floor2(p);
    const f = fract2(p);
    const ff = f.mul(f).mul(float3(3).sub(f.mul(2)));
    return mix3(
      mix3(starHash(i), starHash(i.add(vec22(1, 0))), ff.x),
      mix3(starHash(i.add(vec22(0, 1))), starHash(i.add(vec22(1, 1))), ff.x),
      ff.y
    );
  });
  const starTint = (t) => mix3(
    mix3(vec33(1, 0.55, 0.28), vec33(1, 0.96, 0.92), clamp2(t.mul(2.2), 0, 1)),
    vec33(0.55, 0.7, 1),
    clamp2(t.mul(2.4).sub(1.4), 0, 1)
  );
  const GAL_N = /* @__PURE__ */ vec33(0.641, 0.451, -0.621);
  const GAL_C = /* @__PURE__ */ vec33(0.179, 0.699, 0.692);
  const GAL_A = /* @__PURE__ */ vec33(0.746, -0.555, 0.367);
  const nightSky = /* @__PURE__ */ Fn3(([dir]) => {
    const ca = cos2(u.starRot), sa = sin3(u.starRot);
    const d = vec33(
      dir.x.mul(ca).add(dir.z.mul(sa)),
      dir.y,
      dir.z.mul(ca).sub(dir.x.mul(sa))
    ).toVar();
    const theta = acos(clamp2(d.y, -1, 1)).toVar();
    const phi = atan(d.z, d.x).toVar();
    const sinT = max3(sin3(theta), 0.04).toVar();
    const lat = asin(clamp2(dot3(d, GAL_N), -1, 1)).toVar();
    const band = exp(lat.mul(lat).mul(-20)).toVar();
    const col = vec33(0).toVar();
    const dens = u.starThreshold.oneMinus().mul(1 / 0.016).clamp(0, 2).toVar();
    const clump = starNoise(vec22(
      d.x.add(d.y.mul(0.6)),
      d.z.sub(d.y.mul(0.4))
    ).mul(2.4)).mul(0.9).add(0.55).toVar();
    for (let i = 0; i < LAYERS; i++) {
      const s = i / (LAYERS - 1);
      const dim = (0.055 - 0.0475 * s) * PI2;
      const KC = 1500 + 1900 * s;
      const KH = 300 + 240 * s;
      const keepP = dens.mul(clump.mul(0.42 + 0.3 * s).add(band.mul(0.12 + 0.34 * s))).clamp(0, 1).toVar();
      const q = vec22(theta.div(dim).add(i * 0.37), phi.div(dim).add(i * 0.91)).toVar();
      const cell = floor2(q);
      const local = fract2(q).sub(0.5).toVar();
      const hx = starHash(cell.add(11 + i * 17.3));
      const hy = starHash(cell.add(vec22(91.7, 43.1)).add(i * 5));
      const hp = starHash(cell.add(vec22(311, 157)).add(i * 3));
      const ht = starHash(cell.add(vec22(57.3, 233.9)).add(i * 7));
      const hm = starHash(cell.add(vec22(613, 71.9)).add(i * 11));
      const dd = local.sub(vec22(hx, hy).sub(0.5).mul(0.94)).toVar();
      const l = length3(vec22(dd.x, dd.y.mul(sinT))).mul(dim);
      const keep = step(hp, sinT).mul(step(ht, keepP));
      const mag = mix3(
        pow3(hm, 5).mul(8.5).add(0.22),
        pow3(hm, 4).mul(0.75).add(0.03),
        s
      );
      const tw = sin3(u.time.mul(hx.mul(3).add(1.4)).add(hp.mul(39))).mul(0.16).add(0.86);
      const shape = exp(l.mul(-KC)).add(exp(l.mul(-KH)).mul(0.055));
      col.addAssign(starTint(hx.mul(hx)).mul(shape.mul(mag).mul(tw).mul(keep)));
    }
    col.mulAssign(u.moonLevel.mul(-0.45).add(1));
    const gu = atan(dot3(d, GAL_A), dot3(d, GAL_C)).toVar();
    const gp = vec22(gu, lat).toVar();
    const turn = (q, c, s, k) => vec22(
      q.x.mul(c).sub(q.y.mul(s)),
      q.x.mul(s).add(q.y.mul(c))
    ).mul(k);
    const gw = gp.add(vec22(
      starNoise(turn(gp, 0.8, 0.6, 2.3)),
      starNoise(turn(gp, 0.28, -0.96, 2.6).add(19))
    ).sub(0.5).mul(0.3)).toVar();
    const clouds = starNoise(gw.mul(3.1)).mul(0.5).add(starNoise(turn(gw, 0.62, 0.78, 7.7).add(11)).mul(0.31)).add(starNoise(turn(gw, -0.31, 0.95, 17.3).add(29)).mul(0.19)).toVar();
    const prof = exp(pow3(lat.mul(5), 2).negate()).toVar();
    const lon = exp(gu.mul(gu).mul(-0.55)).mul(0.62).add(0.38).toVar();
    const riftY = lat.sub(sin3(gu.mul(1.7)).mul(0.03)).mul(22);
    const rift = exp(pow3(riftY, 2).negate()).mul(-0.78).add(1).toVar();
    const bulge = exp(gu.mul(gu).mul(-2.6)).mul(exp(pow3(lat.mul(8), 2).negate())).toVar();
    const grain = starNoise(turn(gp, 0.71, -0.71, 46).add(7)).mul(0.3).add(0.85);
    const cs = smoothstep2(0.22, 0.84, clouds).toVar();
    const glow = prof.mul(lon).mul(rift).mul(cs.mul(1.55).add(0.14)).mul(0.072).add(bulge.mul(0.17)).mul(grain);
    const dust = mix3(vec33(0.9, 0.68, 0.5), vec33(0.6, 0.72, 1), cs);
    col.addAssign(mix3(dust, vec33(1, 0.86, 0.64), bulge).mul(glow).mul(u.moonLevel.mul(-0.62).add(1)));
    return col;
  });
  const lutAt = /* @__PURE__ */ Fn3(([dir]) => {
    const d = normalize2(dir).toVar();
    return texture(lut, dirToUV(vec33(d.x, max3(d.y, -0.012), d.z))).level(0).xyz;
  });
  const SKY_KNEE = 0.75;
  const SKY_MAX = 2.4;
  const shoulder = /* @__PURE__ */ Fn3(([c]) => {
    const m = max3(max3(c.x, c.y), c.z).toVar();
    const over = max3(m.sub(SKY_KNEE), 0);
    const soft = min2(m, SKY_KNEE).add(float3(SKY_MAX - SKY_KNEE).mul(float3(1).sub(exp(over.div(-(SKY_MAX - SKY_KNEE))))));
    return c.mul(soft.div(max3(m, 1e-5)));
  });
  const inscatter = /* @__PURE__ */ Fn3(([dir]) => shoulder(lutAt(dir)));
  const distantSea = /* @__PURE__ */ Fn3(([dir]) => {
    const d = normalize2(dir).toVar();
    const down = max3(d.y.negate(), 1e-4).toVar();
    const range = max3(cameraPosition2.y, 0.5).div(down);
    const seen = exp(range.div(-26e3));
    const mirror = texture(lut, dirToUV(vec33(d.x, down, d.z))).level(0).xyz;
    return shoulder(mix3(lutAt(vec33(d.x, 0, d.z)), mirror.mul(0.92), seen));
  });
  const sample = Fn3(([rayDir]) => {
    const dir = normalize2(rayDir).toVar();
    const sunDir = u.sunDir;
    const moonDir = u.moonDir;
    const col = lutAt(dir).toVar();
    const cosS = dot3(dir, sunDir).toVar();
    const cosM = dot3(dir, moonDir).toVar();
    const night = smoothstep2(0.04, -0.14, sunDir.y).toVar();
    const horizonExt = smoothstep2(-0.05, 0.22, dir.y).toVar();
    If2(night.greaterThan(3e-3), () => {
      const glowY = exp(max3(dir.y, 0).mul(-3));
      col.addAssign(vec33(26e-4, 44e-4, 6e-3).mul(glowY.mul(0.85).add(0.3)).mul(night));
      col.addAssign(nightSky(dir).mul(u.starBrightness).mul(night).mul(horizonExt));
      col.addAssign(texture(aurora.lut, dirToUV(dir)).rgb.mul(aurora.uniforms.level).mul(night));
      col.addAssign(vec33(0.055, 0.075, 0.13).mul(float3(1).add(cosM.mul(cosM))).mul(pow3(max3(moonDir.y, 0), 0.4)).mul(horizonExt.mul(0.8).add(0.2)).mul(u.moonLevel).mul(night).mul(0.09));
      const cm = max3(cosM, 0).toVar();
      col.addAssign(u.moonColor.mul(pow3(cm, 220).mul(0.9).add(pow3(cm, 26).mul(0.055))).mul(u.moonLevel).mul(night).mul(0.38));
    });
    const alphaM = smoothstep2(u.moonCosR, u.moonCosR.add(12e-5), cosM);
    const t1 = normalize2(cross(moonDir, vec33(0, 1, 0).add(1e-4)));
    const t2 = cross(t1, moonDir);
    const sinR = sqrt(float3(1).sub(u.moonCosR.mul(u.moonCosR)));
    const q = dir.sub(moonDir.mul(cosM));
    const mu = dot3(q, t1).div(sinR);
    const mv = dot3(q, t2).div(sinR);
    const r2 = clamp2(mu.mul(mu).add(mv.mul(mv)), 0, 1);
    const mw = sqrt(float3(1).sub(r2));
    const n = t1.mul(mu).add(t2.mul(mv)).sub(moonDir.mul(mw));
    const lit = max3(dot3(n, sunDir), 0);
    const maria = float3(0.72).add(noise2(vec22(mu, mv).mul(3.1).add(7.3)).mul(0.28)).mul(float3(0.86).add(noise2(vec22(mu, mv).mul(8.7).add(2.1)).mul(0.14)));
    const moonSurface = u.moonColor.mul(lit.mul(0.8).add(0.015)).mul(maria).mul(u.moonBrightness).mul(smoothstep2(-0.04, 0.06, dir.y));
    col.assign(mix3(col, moonSurface, alphaM));
    col.addAssign(u.moonColor.mul(pow3(max3(cosM, 0), 900).mul(u.moonLevel).mul(0.12)));
    const DISC_OVER = 1.9;
    const peak = max3(max3(u.sunColor.x, u.sunColor.y), u.sunColor.z).toVar();
    const tint = u.sunColor.div(max3(peak, 1e-4));
    const disc = smoothstep2(u.sunCosR, u.sunCosR.add(1e-4), cosS).toVar();
    const aboveH = smoothstep2(-0.012, 4e-3, sunDir.y).toVar();
    const sunRad = tint.mul(SKY_MAX * DISC_OVER).mul(aboveH).toVar();
    const cy = max3(dir.y, 0.012);
    const shell = min2(float3(1).div(cy.add(cy.mul(cy).mul(0.9))), 30).toVar();
    const drift = vec22(u.time.mul(u.cloudSpeed).mul(6e-3), u.time.mul(u.cloudSpeed).mul(23e-4));
    const cuv = dir.xz.mul(shell.mul(u.cloudScale.mul(3.2))).add(drift).toVar();
    const thr = float3(0.9).sub(u.cloudCoverage).toVar();
    const dens = (p) => fbm(p).sub(fbm(p.mul(3.7).add(5.1)).mul(0.22));
    const den = dens(cuv).toVar();
    const cover = smoothstep2(thr, thr.add(0.2), den).mul(smoothstep2(0, 0.055, dir.y)).mul(u.cloudOpacity).toVar();
    const cloudCol = vec33(0).toVar();
    If2(cover.greaterThan(4e-3), () => {
      const sunUV = normalize2(vec22(sunDir.x, sunDir.z).add(1e-4));
      const d1 = smoothstep2(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.2))));
      const d2 = smoothstep2(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.52))));
      const along = d1.mul(0.62).add(d2.mul(0.38)).toVar();
      const beer = exp(along.mul(-2.6)).toVar();
      const powder = float3(1).sub(exp(cover.mul(-3)));
      const hg = pow3(max3(cosS, 0), 6).mul(0.8).add(pow3(max3(cosS, 0), 48).mul(2.6));
      const cloudLit = u.sunColor.mul(u.sunI).mul(aboveH).mul(beer.mul(powder.mul(0.6).add(0.4)).mul(hg.add(0.9))).mul(0.058);
      const cloudAmb = lutAt(vec33(dir.x, max3(dir.y, 0.09), dir.z)).mul(0.7).add(vec33(0.03, 0.04, 0.07).mul(u.moonLevel).mul(night).mul(0.4));
      cloudCol.assign(cloudLit.add(cloudAmb.mul(beer.mul(0.4).add(0.6))));
      cloudCol.assign(mix3(cloudCol, col, smoothstep2(0.3, 0.015, dir.y).mul(0.85)));
    });
    const sky = shoulder(mix3(col, cloudCol, cover)).toVar();
    const clear = cover.oneMinus().toVar();
    sky.assign(mix3(sky, sunRad, disc.mul(clear)));
    sky.addAssign(sunRad.mul(peak).mul(pow3(max3(cosS, 0), 2200)).mul(clear.mul(0.55)));
    sky.addAssign(sunRad.mul(peak).mul(pow3(max3(cosS, 0), 180)).mul(clear.mul(0.07)));
    return sky;
  });
  const N_WATER = 1.333;
  const snell = /* @__PURE__ */ Fn3(([d]) => {
    const cosW = clamp2(d.y, -1, 1).toVar();
    const sinW = sqrt(max3(float3(1).sub(cosW.mul(cosW)), 0)).toVar();
    const sinA = sinW.mul(N_WATER).toVar();
    const body = vec33(0.012, 0.055, 0.075).toVar();
    const out = body.toVar();
    If2(cosW.greaterThan(0).and(sinA.lessThan(1)), () => {
      const cosA = sqrt(max3(float3(1).sub(sinA.mul(sinA)), 0));
      const horiz = normalize2(vec33(d.x, 0, d.z).add(vec33(1e-5, 0, 0)));
      const refr = normalize2(vec33(horiz.x.mul(sinA), cosA, horiz.z.mul(sinA)));
      const rim = smoothstep2(0.72, 0.995, sinA);
      out.assign(sample(refr).mul(rim.mul(0.9).add(0.55)));
    });
    const deep = smoothstep2(0.15, -0.8, d.y);
    return mix3(out, body.mul(0.45), deep);
  });
  const background = /* @__PURE__ */ Fn3(([rayDir]) => {
    const d = normalize2(rayDir).toVar();
    const col = vec33(0).toVar();
    If2(d.y.lessThan(0), () => {
      col.assign(distantSea(d));
    }).Else(() => {
      col.assign(sample(d));
    });
    col.assign(mix3(col, snell(d), u.submerged));
    return col;
  });
  const aerial = Fn3(([colour, worldPos, cameraPos]) => {
    const delta = worldPos.sub(cameraPos).toVar();
    const dist = length3(delta).toVar();
    const dir = delta.div(max3(dist, 1e-4)).toVar();
    const meanY = max3(cameraPos.y.add(worldPos.y).mul(0.5), 0);
    const rho = exp(meanY.div(-900)).mul(0.86).add(0.14).toVar();
    const beta = u.betaR.mul(4).add(vec33(u.betaM.mul(5).mul(u.haze)));
    const trans = exp(beta.mul(dist.mul(rho)).negate()).toVar();
    const skyDir = normalize2(vec33(dir.x, max3(dir.y, 0), dir.z));
    const air = colour.mul(trans).add(inscatter(skyDir).mul(float3(1).sub(trans)));
    const aqua = float3(1).sub(smoothstep2(0, 1.2, worldPos.y.sub(u.seaLevel))).mul(u.submerged).toVar();
    const wTrans = exp(AQUATIC_EXTINCTION.mul(dist).negate()).toVar();
    const upness = smoothstep2(-0.5, 0.75, dir.y);
    const dim = exp(min2(cameraPos.y.sub(u.seaLevel), 0).mul(0.055));
    const inWater = mix3(vec33(0.01, 0.075, 0.14), vec33(0.1, 0.32, 0.37), upness).mul(dim).mul(u.sunColor.mul(u.sunI).length().mul(0.12).add(0.04));
    const water = colour.mul(wTrans).add(inWater.mul(float3(1).sub(wTrans.g)));
    return mix3(air, water, aqua);
  });
  const sunLight = { color: new THREE3.Color(1, 1, 1), level: 1 };
  function updateSunLight() {
    const s = u.sunDir.value;
    const dirY = s.y, dirH = Math.hypot(s.x, s.z);
    const r0y = R_PLANET + EYE_ALT;
    const b = 2 * r0y * dirY;
    const c = r0y * r0y - R_ATMOS * R_ATMOS;
    const tEnd = (-b + Math.sqrt(Math.max(b * b - 4 * c, 0))) / 2;
    const N = 24, dt = tEnd / N;
    let odR = 0, odM = 0;
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) * dt;
      const py = r0y + dirY * t, px = dirH * t;
      const h = Math.hypot(px, py) - R_PLANET;
      odR += Math.exp(-h / H_RAYLEIGH) * dt;
      odM += Math.exp(-h / H_MIE) * dt;
    }
    const bR = u.betaR.value;
    const bM = u.betaM.value;
    const tr = [
      Math.exp(-(bR.x * odR + bM * odM)),
      Math.exp(-(bR.y * odR + bM * odM)),
      Math.exp(-(bR.z * odR + bM * odM))
    ];
    const below = THREE3.MathUtils.smoothstep(dirY, -0.02, 0.01);
    const peak = Math.max(tr[0], 1e-6);
    u.sunColor.value.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak).multiplyScalar(peak * below);
    sunLight.color.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak);
    sunLight.level = peak * below;
    const m = u.moonDir.value;
    const illum = THREE3.MathUtils.clamp((1 - s.dot(m)) * 0.5, 0, 1);
    u.moonLevel.value = illum * THREE3.MathUtils.smoothstep(m.y, -0.02, 0.25);
  }
  function setTime(hour) {
    celestialDir(hour, config2.sun.maxElevation, u.sunDir.value);
    celestialDir(hour - config2.moon.offsetHours, config2.moon.maxElevation, u.moonDir.value);
    const twist = 9 * PI2 / 180;
    const m = u.moonDir.value;
    const c = Math.cos(twist), s = Math.sin(twist);
    m.set(m.x * c + m.z * s, m.y, m.z * c - m.x * s);
    u.starRot.value = hour / 24 * PI2 * 2;
    updateSunLight();
    dirty = true;
  }
  function syncConfig() {
    u.betaR.value.set(...BETA_R).multiplyScalar(config2.atmosphere.rayleigh);
    u.betaM.value = config2.atmosphere.mieCoefficient * config2.atmosphere.turbidity * 195e-5;
    u.mieG.value = config2.atmosphere.mieDirectionalG;
    u.sunCosR.value = Math.cos((config2.sun.discRadius || 0.9) * PI2 / 180);
    u.moonCosR.value = Math.cos(config2.moon.angularRadius * PI2 / 180);
    u.moonBrightness.value = config2.moon.brightness;
    u.moonColor.value.setRGB(...config2.moon.tint, THREE3.SRGBColorSpace);
    u.starThreshold.value = config2.stars.density;
    u.starBrightness.value = config2.stars.brightness;
    if (config2.clouds) {
      u.cloudCoverage.value = config2.clouds.coverage;
      u.cloudScale.value = config2.clouds.scale;
      u.cloudSpeed.value = config2.clouds.speed;
      u.cloudOpacity.value = config2.clouds.opacity;
    }
    updateSunLight();
    dirty = true;
  }
  let dirty = true;
  function update(renderer) {
    if (!dirty) return;
    renderer.compute(bake);
    dirty = false;
  }
  syncConfig();
  return { sample, background, inscatter, distantSea, aerial, uniforms: u, sunLight, setTime, syncConfig, update, lut, aurora };
}

// output/app/sky/config.js
function deepSeal(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal(o[k]);
  }
  return Object.seal(o);
}
var config = deepSeal({
  time: {
    hour: 16.9,
    // 0–24——时间控制
    autoPlay: true,
    speed: 0.035
    // 每真实秒流逝的天空小时数（约 11 分钟一天）
  },
  sun: {
    maxElevation: 62,
    // 正午太阳高度角，度
    discRadius: 0.9
    // 视半径，度——真实值 0.27；大一点更像记忆里的太阳
  },
  moon: {
    offsetHours: 11,
    // 落后太阳的小时数——由此几何地决定月相
    maxElevation: 54,
    angularRadius: 1.3,
    // 度（真实月亮 0.26°；略作电影化）
    brightness: 1,
    // 月盘、月晕与水面碎金光路都读这一项，三者不会各自漂移。
    tint: [1, 0.87, 0.62]
  },
  atmosphere: {
    turbidity: 2.2,
    rayleigh: 1.15,
    mieCoefficient: 32e-4,
    mieDirectionalG: 0.8,
    exposure: 0.62
  },
  sky: {
    intensity: 28,
    // 驱动散射积分的太阳辐照度
    haze: 1
    // 空中透视气溶胶倍率
  },
  stars: {
    density: 0.984,
    // 稀疏度——越高星越少，0.984 是调好的观感
    brightness: 1.5
  },
  // 极光。`intensity` 为 0 时步进完全关闭——不是淡出，
  // 是计算通道直接跳过——所以不要极光的世界分文不付。
  aurora: {
    intensity: 1,
    speed: 0.65,
    seed: 19.6,
    colorBase: "#59ff03",
    colorHigh: "#00aaff"
  },
  clouds: {
    coverage: 0.38,
    // 0 = 晴空，~0.7 = 碎云满天
    scale: 1,
    // fbm 特征尺寸
    speed: 1,
    // 漂移速率
    opacity: 0.9
  },
  water: {
    ripple: 0.04
    // 镜面湖的法线扰动
  }
});

// .tmp/extract/entries/CalmSea.js
var clone = (value) => JSON.parse(JSON.stringify(value));
function createCalmSea(params = {}) {
  const config2 = params.config ?? clone(config);
  const atmosphere = params.atmosphere ?? makeAtmosphere(config2);
  if (!params.atmosphere) atmosphere.setTime(params.hour ?? config2.time.hour);
  const sea = makeCalmSea(atmosphere);
  sea.rippleU.value = params.ripple ?? 0.045;
  return { ...sea, atmosphere, update(renderer, dt = 0) {
    atmosphere.uniforms.time.value += dt;
    atmosphere.update(renderer);
  } };
}
export {
  createCalmSea
};
