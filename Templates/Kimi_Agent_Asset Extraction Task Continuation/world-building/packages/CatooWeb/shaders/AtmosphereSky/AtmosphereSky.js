/**
 * AtmosphereSky — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/AtmosphereSky.js
import * as THREE3 from "three/webgpu";

// output/app/sky/atmosphere.js
import * as THREE2 from "three/webgpu";

// output/app/sky/aurora.js
import * as THREE from "three/webgpu";
import {
  Fn,
  If,
  Loop,
  uniform,
  instanceIndex,
  textureStore,
  uvec2,
  float,
  int,
  vec2,
  vec3,
  vec4,
  dot,
  cos,
  sin,
  sign,
  floor,
  fract,
  abs,
  min,
  max,
  mix,
  clamp,
  pow,
  length,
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
var hash1 = /* @__PURE__ */ Fn(([v]) => {
  const p = fract(vec3(v, v, v).mul(0.1031)).toVar();
  p.addAssign(dot(p, p.yzx.add(19.19)));
  return fract(p.x.add(p.y).mul(p.z));
});
var hash3 = /* @__PURE__ */ Fn(([v]) => {
  const p = fract(v.mul(vec3(0.1031, 0.103, 0.0973))).toVar();
  p.addAssign(dot(p, p.yxz.add(33.33)));
  return fract(p.xxy.add(p.yxx).mul(p.zyx)).x;
});
var valueNoise3 = /* @__PURE__ */ Fn(([c]) => {
  const g = floor(c).toVar();
  const f = fract(c).toVar();
  f.assign(f.mul(f).mul(float(3).sub(f.mul(2))));
  const n = (dx, dy, dz) => hash3(g.add(vec3(dx, dy, dz)));
  return mix(
    mix(mix(n(0, 0, 0), n(1, 0, 0), f.x), mix(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix(mix(n(0, 0, 1), n(1, 0, 1), f.x), mix(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});
var pickGradient = /* @__PURE__ */ Fn(([h, posVal]) => {
  const even = mod(floor(h.mul(1e4)), 2).lessThan(0.5);
  return posVal.mul(even.select(float(1), float(-1)));
});
var lineNoise = /* @__PURE__ */ Fn(([pt]) => {
  const i = floor(pt).toVar();
  const f = pt.sub(i).toVar();
  const w = f.mul(f).mul(f).mul(f.mul(f.mul(6).sub(15)).add(10));
  return mix(pickGradient(hash1(i), f), pickGradient(hash1(i.add(1)), f.sub(1)), w).mul(2);
});
var fractalVolume = /* @__PURE__ */ Fn(([p]) => {
  const accum = float(0).toVar();
  const weightSum = float(0).toVar();
  const w = float(1).toVar();
  const freq = float(1).toVar();
  Loop({ start: 0, end: 3, type: "int" }, () => {
    accum.addAssign(float(1).sub(valueNoise3(p.mul(freq))).mul(w));
    weightSum.addAssign(w);
    w.mulAssign(0.5);
    freq.mulAssign(2);
  });
  return clamp(accum.div(weightSum), 0, 1);
});
function makeAurora(config2 = {}) {
  const preset = { ...AURORA_PRESET, ...config2 };
  const u = {
    time: uniform(0),
    speed: uniform(preset.speed),
    seed: uniform(preset.seed),
    gain: uniform(preset.intensity),
    colorBase: uniform(new THREE.Color(preset.colorBase)),
    colorHigh: uniform(new THREE.Color(preset.colorHigh)),
    // 极光露出多少。由外部驱动：「夜」的定义归天空所有，
    // 这个模块不该有第二种意见。
    level: uniform(0)
  };
  const lut = new THREE.StorageTexture(LUT_W, LUT_H);
  lut.format = THREE.RGBAFormat;
  lut.type = THREE.HalfFloatType;
  lut.wrapS = THREE.RepeatWrapping;
  lut.wrapT = THREE.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE.LinearFilter;
  lut.generateMipmaps = false;
  const warp = /* @__PURE__ */ Fn(([p, t]) => {
    const nh = p.y.sub(Y_BOTTOM).div(DEPTH);
    const w = vec3(p.x, t.mul(2), p.z.mul(0.225).add(t.mul(0.5))).mul(0.04).toVar();
    w.x.addAssign(u.seed.mul(17.3));
    w.z.addAssign(u.seed.mul(29.1));
    w.x.addAssign(nh.mul(0.3).add(cos(p.z.mul(5e-3)).mul(5.5)));
    w.x.addAssign(lineNoise(p.z.mul(0.1).add(t.mul(2))).mul(0.02));
    return w;
  });
  const density = /* @__PURE__ */ Fn(([p]) => {
    const t = u.time.mul(u.speed).toVar();
    const sp = warp(p, t).toVar();
    const base = fractalVolume(sp).toVar();
    const sq = vec3(base, p.y.sub(Y_BOTTOM), base).mul(vec3(1, 6e-3, 1)).toVar();
    sq.y.addAssign(0.48);
    sq.y.addAssign(lineNoise(t.add(sp.z)).mul(0.015));
    sq.y.addAssign(lineNoise(t.mul(-2).add(sp.z)).mul(0.015));
    const thickness = pow(float(0.55).div(max(length(sq), 1e-7)), 12).mul(cos(sp.x.mul(0.13)));
    return max(thickness, 0);
  });
  const march = /* @__PURE__ */ Fn(([dir, jitter]) => {
    const origin = vec3(0, 10, 0).add(dir.mul(10)).toVar();
    const inv = vec3(1).div(dir).toVar();
    const tA = vec3(LOW[0], LOW[1], LOW[2]).sub(origin).mul(inv).toVar();
    const tB = vec3(HIGH[0], HIGH[1], HIGH[2]).sub(origin).mul(inv).toVar();
    const tmin = min(tA, tB).toVar();
    const tmax = max(tA, tB).toVar();
    const near = max(max(tmin.x, tmin.y), tmin.z).toVar();
    const far = min(min(tmax.x, tmax.y), tmax.z).toVar();
    const out = vec3(0).toVar();
    If(near.greaterThan(0).and(near.lessThan(far)), () => {
      const stepLength = far.sub(near).div(preset.steps).toVar();
      const travel = near.add(stepLength.mul(jitter).mul(0.25)).toVar();
      Loop({ start: 0, end: preset.steps, type: "int" }, () => {
        const p = origin.add(dir.mul(travel)).toVar();
        const d = density(p).toVar();
        const heightRatio = p.y.sub(Y_BOTTOM).div(DEPTH);
        out.addAssign(mix(u.colorBase, u.colorHigh, heightRatio).mul(d).mul(stepLength));
        travel.addAssign(stepLength);
      });
    });
    return out.mul(0.05).mul(u.gain);
  });
  const bake = /* @__PURE__ */ Fn(() => {
    const x = instanceIndex.mod(LUT_W);
    const y = instanceIndex.div(LUT_W);
    const az = float(x).add(0.5).div(LUT_W).sub(0.5).mul(2 * PI);
    const s = float(y).add(0.5).div(LUT_H).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign(s)).mul(PI / 2);
    const ce = cos(el);
    const dir = vec3(ce.mul(cos(az)), sin(el), ce.mul(sin(az)));
    const jitter = hash3(vec3(float(x), float(y), u.time.mul(13)));
    textureStore(lut, uvec2(x, y), vec4(march(dir, jitter), 1)).toStack();
  })().compute(LUT_W * LUT_H);
  return { lut, bake, uniforms: u, LUT_W, LUT_H };
}

// output/app/sky/atmosphere.js
import {
  Fn as Fn2,
  If as If2,
  Loop as Loop2,
  uniform as uniform2,
  texture,
  textureStore as textureStore2,
  instanceIndex as instanceIndex2,
  uvec2 as uvec22,
  cameraPosition,
  float as float2,
  vec2 as vec22,
  vec3 as vec32,
  vec4 as vec42,
  normalize,
  dot as dot2,
  cross,
  pow as pow2,
  exp,
  acos,
  asin,
  atan,
  cos as cos2,
  sin as sin2,
  sqrt,
  floor as floor2,
  fract as fract2,
  sign as sign2,
  step,
  mix as mix2,
  max as max2,
  min as min2,
  clamp as clamp2,
  smoothstep,
  abs as abs2,
  length as length2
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
var AQUATIC_EXTINCTION = /* @__PURE__ */ vec32(0.115, 0.028, 0.016);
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
    sunDir: uniform2(new THREE2.Vector3(0, 0.3, 1).normalize()),
    moonDir: uniform2(new THREE2.Vector3(0, -0.4, -1).normalize()),
    betaR: uniform2(new THREE2.Vector3(...BETA_R).multiplyScalar(config2.atmosphere.rayleigh)),
    betaM: uniform2(BETA_M),
    mieG: uniform2(config2.atmosphere.mieDirectionalG),
    sunI: uniform2(sunIntensity),
    multiScatter: uniform2(skyCfg.multiScatter !== void 0 ? skyCfg.multiScatter : 0.6),
    // 地面处的日路透射率，每帧在 CPU 上积分：
    // 直射阳光的颜色，也是日盘本身的颜色
    sunColor: uniform2(new THREE2.Color(1, 1, 1)),
    sunCosR: uniform2(Math.cos((config2.sun.discRadius || 0.9) * PI2 / 180)),
    moonCosR: uniform2(Math.cos(config2.moon.angularRadius * PI2 / 180)),
    moonBrightness: uniform2(config2.moon.brightness),
    moonColor: uniform2(new THREE2.Color().setRGB(...config2.moon.tint, THREE2.SRGBColorSpace)),
    moonLevel: uniform2(0),
    // 照亮比例 × 高度淡出
    starThreshold: uniform2(config2.stars.density),
    starBrightness: uniform2(config2.stars.brightness),
    starRot: uniform2(0),
    time: uniform2(0),
    cloudCoverage: uniform2(cloudsCfg.coverage),
    cloudScale: uniform2(cloudsCfg.scale),
    cloudSpeed: uniform2(cloudsCfg.speed),
    cloudOpacity: uniform2(cloudsCfg.opacity),
    haze: uniform2(hazeCfg),
    // 空中透视气溶胶倍率
    // 相机所站的介质。0 = 空气，1 = 水。它是一个数字，
    // 却改变 `aerial` 与 `background` 的含义——这正是正确的接缝：
    // 世界里的一切已经经由这两个函数照明，潜到水面之下
    // 不需要任何着色器的第二份拷贝——见下面 `aerial` 的水下块。
    submerged: uniform2(0),
    seaLevel: uniform2(0)
  };
  const aurora = makeAurora(config2.aurora);
  const lut = new THREE2.StorageTexture(LUT_W2, LUT_H2);
  lut.format = THREE2.RGBAFormat;
  lut.type = THREE2.HalfFloatType;
  lut.wrapS = THREE2.RepeatWrapping;
  lut.wrapT = THREE2.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE2.LinearFilter;
  lut.generateMipmaps = false;
  const dirToUV = /* @__PURE__ */ Fn2(([dir]) => {
    const az = atan(dir.z, dir.x);
    const el = asin(clamp2(dir.y, -1, 1));
    const s = sqrt(abs2(el).div(PI2 / 2)).mul(sign2(el));
    return vec22(az.div(2 * PI2).add(0.5), s.mul(0.5).add(0.5));
  });
  const rsi = (r0, rd, radius) => {
    const b = dot2(rd, r0).mul(2);
    const c = dot2(r0, r0).sub(radius * radius);
    const disc = b.mul(b).sub(c.mul(4)).toVar();
    const q = sqrt(max2(disc, 0));
    return { disc, t0: b.negate().sub(q).mul(0.5), t1: b.negate().add(q).mul(0.5) };
  };
  const scatter = /* @__PURE__ */ Fn2(([rayDir]) => {
    const r = normalize(rayDir).toVar();
    const r0 = vec32(0, R_PLANET + EYE_ALT, 0);
    const sun = u.sunDir;
    const air = rsi(r0, r, R_ATMOS);
    const tEnd = air.t1.toVar();
    const ground = rsi(r0, r, R_PLANET);
    const gHit = step(0, ground.disc).mul(step(0, ground.t0));
    tEnd.assign(mix2(tEnd, min2(tEnd, max2(ground.t0, 0)), gHit));
    const iStep = tEnd.div(I_STEPS).toVar();
    const totalR = vec32(0).toVar();
    const totalM = vec32(0).toVar();
    const odR = float2(0).toVar();
    const odM = float2(0).toVar();
    const t = iStep.mul(0.5).toVar();
    Loop2(I_STEPS, () => {
      const p = r0.add(r.mul(t)).toVar();
      const h = length2(p).sub(R_PLANET);
      const dR = exp(h.div(-H_RAYLEIGH)).mul(iStep).toVar();
      const dM = exp(h.div(-H_MIE)).mul(iStep).toVar();
      odR.addAssign(dR);
      odM.addAssign(dM);
      const jStep = rsi(p, sun, R_ATMOS).t1.div(J_STEPS).toVar();
      const jodR = float2(0).toVar();
      const jodM = float2(0).toVar();
      const tj = jStep.mul(0.5).toVar();
      Loop2(J_STEPS, () => {
        const hj = length2(p.add(sun.mul(tj))).sub(R_PLANET);
        jodR.addAssign(exp(hj.div(-H_RAYLEIGH)).mul(jStep));
        jodM.addAssign(exp(hj.div(-H_MIE)).mul(jStep));
        tj.addAssign(jStep);
      });
      const proj = dot2(p, sun);
      const perp = length2(p.sub(sun.mul(proj)));
      const lit = mix2(
        float2(1),
        smoothstep(R_PLANET * 0.9986, R_PLANET * 1.0022, perp),
        step(proj, 0)
      );
      const attn = exp(u.betaR.mul(odR.add(jodR)).add(u.betaM.mul(odM.add(jodM))).negate()).mul(lit);
      totalR.addAssign(dR.mul(attn));
      totalM.addAssign(dM.mul(attn));
      t.addAssign(iStep);
    });
    const mu = dot2(r, sun).toVar();
    const mumu = mu.mul(mu);
    const g = u.mieG;
    const gg = g.mul(g);
    const pR = float2(3 / (16 * PI2)).mul(mumu.add(1));
    const pM = float2(3 / (8 * PI2)).mul(float2(1).sub(gg).mul(mumu.add(1))).div(pow2(float2(1).add(gg).sub(mu.mul(g).mul(2)), 1.5).mul(gg.add(2)));
    const iso = u.betaR.mul(totalR).add(u.betaM.mul(totalM)).mul(u.multiScatter.div(4 * PI2));
    return u.sunI.mul(u.betaR.mul(totalR).mul(pR).add(u.betaM.mul(totalM).mul(pM)).add(iso));
  });
  const bake = Fn2(() => {
    const x = instanceIndex2.mod(LUT_W2);
    const y = instanceIndex2.div(LUT_W2);
    const az = float2(x).add(0.5).div(LUT_W2).sub(0.5).mul(2 * PI2);
    const s = float2(y).add(0.5).div(LUT_H2).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign2(s)).mul(PI2 / 2);
    const ce = cos2(el);
    const dir = vec32(ce.mul(cos2(az)), sin2(el), ce.mul(sin2(az)));
    textureStore2(lut, uvec22(x, y), vec42(scatter(dir), 1)).toStack();
  })().compute(LUT_W2 * LUT_H2);
  const hash32 = /* @__PURE__ */ Fn2(([p]) => fract2(sin2(dot2(p, vec32(12.9898, 78.233, 37.719))).mul(43758.5453123)));
  const hash2 = /* @__PURE__ */ Fn2(([p]) => fract2(sin2(dot2(p, vec22(127.1, 311.7))).mul(43758.5453123)));
  const noise2 = /* @__PURE__ */ Fn2(([p]) => {
    const i = floor2(p);
    const f = fract2(p);
    const ff = f.mul(f).mul(float2(3).sub(f.mul(2)));
    const a = hash2(i);
    const b = hash2(i.add(vec22(1, 0)));
    const c = hash2(i.add(vec22(0, 1)));
    const d = hash2(i.add(vec22(1, 1)));
    return mix2(mix2(a, b, ff.x), mix2(c, d, ff.x), ff.y);
  });
  const fbm = /* @__PURE__ */ Fn2(([p0]) => {
    const p = p0.toVar();
    const f = float2(0).toVar();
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
  const starHash = /* @__PURE__ */ Fn2(([p]) => {
    const q = fract2(vec32(p.x, p.y, p.x).mul(0.1031)).toVar();
    q.addAssign(dot2(q, vec32(q.y, q.z, q.x).add(33.33)));
    return fract2(q.x.add(q.y).mul(q.z));
  });
  const starNoise = /* @__PURE__ */ Fn2(([p]) => {
    const i = floor2(p);
    const f = fract2(p);
    const ff = f.mul(f).mul(float2(3).sub(f.mul(2)));
    return mix2(
      mix2(starHash(i), starHash(i.add(vec22(1, 0))), ff.x),
      mix2(starHash(i.add(vec22(0, 1))), starHash(i.add(vec22(1, 1))), ff.x),
      ff.y
    );
  });
  const starTint = (t) => mix2(
    mix2(vec32(1, 0.55, 0.28), vec32(1, 0.96, 0.92), clamp2(t.mul(2.2), 0, 1)),
    vec32(0.55, 0.7, 1),
    clamp2(t.mul(2.4).sub(1.4), 0, 1)
  );
  const GAL_N = /* @__PURE__ */ vec32(0.641, 0.451, -0.621);
  const GAL_C = /* @__PURE__ */ vec32(0.179, 0.699, 0.692);
  const GAL_A = /* @__PURE__ */ vec32(0.746, -0.555, 0.367);
  const nightSky = /* @__PURE__ */ Fn2(([dir]) => {
    const ca = cos2(u.starRot), sa = sin2(u.starRot);
    const d = vec32(
      dir.x.mul(ca).add(dir.z.mul(sa)),
      dir.y,
      dir.z.mul(ca).sub(dir.x.mul(sa))
    ).toVar();
    const theta = acos(clamp2(d.y, -1, 1)).toVar();
    const phi = atan(d.z, d.x).toVar();
    const sinT = max2(sin2(theta), 0.04).toVar();
    const lat = asin(clamp2(dot2(d, GAL_N), -1, 1)).toVar();
    const band = exp(lat.mul(lat).mul(-20)).toVar();
    const col = vec32(0).toVar();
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
      const l = length2(vec22(dd.x, dd.y.mul(sinT))).mul(dim);
      const keep = step(hp, sinT).mul(step(ht, keepP));
      const mag = mix2(
        pow2(hm, 5).mul(8.5).add(0.22),
        pow2(hm, 4).mul(0.75).add(0.03),
        s
      );
      const tw = sin2(u.time.mul(hx.mul(3).add(1.4)).add(hp.mul(39))).mul(0.16).add(0.86);
      const shape = exp(l.mul(-KC)).add(exp(l.mul(-KH)).mul(0.055));
      col.addAssign(starTint(hx.mul(hx)).mul(shape.mul(mag).mul(tw).mul(keep)));
    }
    col.mulAssign(u.moonLevel.mul(-0.45).add(1));
    const gu = atan(dot2(d, GAL_A), dot2(d, GAL_C)).toVar();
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
    const prof = exp(pow2(lat.mul(5), 2).negate()).toVar();
    const lon = exp(gu.mul(gu).mul(-0.55)).mul(0.62).add(0.38).toVar();
    const riftY = lat.sub(sin2(gu.mul(1.7)).mul(0.03)).mul(22);
    const rift = exp(pow2(riftY, 2).negate()).mul(-0.78).add(1).toVar();
    const bulge = exp(gu.mul(gu).mul(-2.6)).mul(exp(pow2(lat.mul(8), 2).negate())).toVar();
    const grain = starNoise(turn(gp, 0.71, -0.71, 46).add(7)).mul(0.3).add(0.85);
    const cs = smoothstep(0.22, 0.84, clouds).toVar();
    const glow = prof.mul(lon).mul(rift).mul(cs.mul(1.55).add(0.14)).mul(0.072).add(bulge.mul(0.17)).mul(grain);
    const dust = mix2(vec32(0.9, 0.68, 0.5), vec32(0.6, 0.72, 1), cs);
    col.addAssign(mix2(dust, vec32(1, 0.86, 0.64), bulge).mul(glow).mul(u.moonLevel.mul(-0.62).add(1)));
    return col;
  });
  const lutAt = /* @__PURE__ */ Fn2(([dir]) => {
    const d = normalize(dir).toVar();
    return texture(lut, dirToUV(vec32(d.x, max2(d.y, -0.012), d.z))).level(0).xyz;
  });
  const SKY_KNEE = 0.75;
  const SKY_MAX = 2.4;
  const shoulder = /* @__PURE__ */ Fn2(([c]) => {
    const m = max2(max2(c.x, c.y), c.z).toVar();
    const over = max2(m.sub(SKY_KNEE), 0);
    const soft = min2(m, SKY_KNEE).add(float2(SKY_MAX - SKY_KNEE).mul(float2(1).sub(exp(over.div(-(SKY_MAX - SKY_KNEE))))));
    return c.mul(soft.div(max2(m, 1e-5)));
  });
  const inscatter = /* @__PURE__ */ Fn2(([dir]) => shoulder(lutAt(dir)));
  const distantSea = /* @__PURE__ */ Fn2(([dir]) => {
    const d = normalize(dir).toVar();
    const down = max2(d.y.negate(), 1e-4).toVar();
    const range = max2(cameraPosition.y, 0.5).div(down);
    const seen = exp(range.div(-26e3));
    const mirror = texture(lut, dirToUV(vec32(d.x, down, d.z))).level(0).xyz;
    return shoulder(mix2(lutAt(vec32(d.x, 0, d.z)), mirror.mul(0.92), seen));
  });
  const sample = Fn2(([rayDir]) => {
    const dir = normalize(rayDir).toVar();
    const sunDir = u.sunDir;
    const moonDir = u.moonDir;
    const col = lutAt(dir).toVar();
    const cosS = dot2(dir, sunDir).toVar();
    const cosM = dot2(dir, moonDir).toVar();
    const night = smoothstep(0.04, -0.14, sunDir.y).toVar();
    const horizonExt = smoothstep(-0.05, 0.22, dir.y).toVar();
    If2(night.greaterThan(3e-3), () => {
      const glowY = exp(max2(dir.y, 0).mul(-3));
      col.addAssign(vec32(26e-4, 44e-4, 6e-3).mul(glowY.mul(0.85).add(0.3)).mul(night));
      col.addAssign(nightSky(dir).mul(u.starBrightness).mul(night).mul(horizonExt));
      col.addAssign(texture(aurora.lut, dirToUV(dir)).rgb.mul(aurora.uniforms.level).mul(night));
      col.addAssign(vec32(0.055, 0.075, 0.13).mul(float2(1).add(cosM.mul(cosM))).mul(pow2(max2(moonDir.y, 0), 0.4)).mul(horizonExt.mul(0.8).add(0.2)).mul(u.moonLevel).mul(night).mul(0.09));
      const cm = max2(cosM, 0).toVar();
      col.addAssign(u.moonColor.mul(pow2(cm, 220).mul(0.9).add(pow2(cm, 26).mul(0.055))).mul(u.moonLevel).mul(night).mul(0.38));
    });
    const alphaM = smoothstep(u.moonCosR, u.moonCosR.add(12e-5), cosM);
    const t1 = normalize(cross(moonDir, vec32(0, 1, 0).add(1e-4)));
    const t2 = cross(t1, moonDir);
    const sinR = sqrt(float2(1).sub(u.moonCosR.mul(u.moonCosR)));
    const q = dir.sub(moonDir.mul(cosM));
    const mu = dot2(q, t1).div(sinR);
    const mv = dot2(q, t2).div(sinR);
    const r2 = clamp2(mu.mul(mu).add(mv.mul(mv)), 0, 1);
    const mw = sqrt(float2(1).sub(r2));
    const n = t1.mul(mu).add(t2.mul(mv)).sub(moonDir.mul(mw));
    const lit = max2(dot2(n, sunDir), 0);
    const maria = float2(0.72).add(noise2(vec22(mu, mv).mul(3.1).add(7.3)).mul(0.28)).mul(float2(0.86).add(noise2(vec22(mu, mv).mul(8.7).add(2.1)).mul(0.14)));
    const moonSurface = u.moonColor.mul(lit.mul(0.8).add(0.015)).mul(maria).mul(u.moonBrightness).mul(smoothstep(-0.04, 0.06, dir.y));
    col.assign(mix2(col, moonSurface, alphaM));
    col.addAssign(u.moonColor.mul(pow2(max2(cosM, 0), 900).mul(u.moonLevel).mul(0.12)));
    const DISC_OVER = 1.9;
    const peak = max2(max2(u.sunColor.x, u.sunColor.y), u.sunColor.z).toVar();
    const tint = u.sunColor.div(max2(peak, 1e-4));
    const disc = smoothstep(u.sunCosR, u.sunCosR.add(1e-4), cosS).toVar();
    const aboveH = smoothstep(-0.012, 4e-3, sunDir.y).toVar();
    const sunRad = tint.mul(SKY_MAX * DISC_OVER).mul(aboveH).toVar();
    const cy = max2(dir.y, 0.012);
    const shell = min2(float2(1).div(cy.add(cy.mul(cy).mul(0.9))), 30).toVar();
    const drift = vec22(u.time.mul(u.cloudSpeed).mul(6e-3), u.time.mul(u.cloudSpeed).mul(23e-4));
    const cuv = dir.xz.mul(shell.mul(u.cloudScale.mul(3.2))).add(drift).toVar();
    const thr = float2(0.9).sub(u.cloudCoverage).toVar();
    const dens = (p) => fbm(p).sub(fbm(p.mul(3.7).add(5.1)).mul(0.22));
    const den = dens(cuv).toVar();
    const cover = smoothstep(thr, thr.add(0.2), den).mul(smoothstep(0, 0.055, dir.y)).mul(u.cloudOpacity).toVar();
    const cloudCol = vec32(0).toVar();
    If2(cover.greaterThan(4e-3), () => {
      const sunUV = normalize(vec22(sunDir.x, sunDir.z).add(1e-4));
      const d1 = smoothstep(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.2))));
      const d2 = smoothstep(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.52))));
      const along = d1.mul(0.62).add(d2.mul(0.38)).toVar();
      const beer = exp(along.mul(-2.6)).toVar();
      const powder = float2(1).sub(exp(cover.mul(-3)));
      const hg = pow2(max2(cosS, 0), 6).mul(0.8).add(pow2(max2(cosS, 0), 48).mul(2.6));
      const cloudLit = u.sunColor.mul(u.sunI).mul(aboveH).mul(beer.mul(powder.mul(0.6).add(0.4)).mul(hg.add(0.9))).mul(0.058);
      const cloudAmb = lutAt(vec32(dir.x, max2(dir.y, 0.09), dir.z)).mul(0.7).add(vec32(0.03, 0.04, 0.07).mul(u.moonLevel).mul(night).mul(0.4));
      cloudCol.assign(cloudLit.add(cloudAmb.mul(beer.mul(0.4).add(0.6))));
      cloudCol.assign(mix2(cloudCol, col, smoothstep(0.3, 0.015, dir.y).mul(0.85)));
    });
    const sky = shoulder(mix2(col, cloudCol, cover)).toVar();
    const clear = cover.oneMinus().toVar();
    sky.assign(mix2(sky, sunRad, disc.mul(clear)));
    sky.addAssign(sunRad.mul(peak).mul(pow2(max2(cosS, 0), 2200)).mul(clear.mul(0.55)));
    sky.addAssign(sunRad.mul(peak).mul(pow2(max2(cosS, 0), 180)).mul(clear.mul(0.07)));
    return sky;
  });
  const N_WATER = 1.333;
  const snell = /* @__PURE__ */ Fn2(([d]) => {
    const cosW = clamp2(d.y, -1, 1).toVar();
    const sinW = sqrt(max2(float2(1).sub(cosW.mul(cosW)), 0)).toVar();
    const sinA = sinW.mul(N_WATER).toVar();
    const body = vec32(0.012, 0.055, 0.075).toVar();
    const out = body.toVar();
    If2(cosW.greaterThan(0).and(sinA.lessThan(1)), () => {
      const cosA = sqrt(max2(float2(1).sub(sinA.mul(sinA)), 0));
      const horiz = normalize(vec32(d.x, 0, d.z).add(vec32(1e-5, 0, 0)));
      const refr = normalize(vec32(horiz.x.mul(sinA), cosA, horiz.z.mul(sinA)));
      const rim = smoothstep(0.72, 0.995, sinA);
      out.assign(sample(refr).mul(rim.mul(0.9).add(0.55)));
    });
    const deep = smoothstep(0.15, -0.8, d.y);
    return mix2(out, body.mul(0.45), deep);
  });
  const background = /* @__PURE__ */ Fn2(([rayDir]) => {
    const d = normalize(rayDir).toVar();
    const col = vec32(0).toVar();
    If2(d.y.lessThan(0), () => {
      col.assign(distantSea(d));
    }).Else(() => {
      col.assign(sample(d));
    });
    col.assign(mix2(col, snell(d), u.submerged));
    return col;
  });
  const aerial = Fn2(([colour, worldPos, cameraPos]) => {
    const delta = worldPos.sub(cameraPos).toVar();
    const dist = length2(delta).toVar();
    const dir = delta.div(max2(dist, 1e-4)).toVar();
    const meanY = max2(cameraPos.y.add(worldPos.y).mul(0.5), 0);
    const rho = exp(meanY.div(-900)).mul(0.86).add(0.14).toVar();
    const beta = u.betaR.mul(4).add(vec32(u.betaM.mul(5).mul(u.haze)));
    const trans = exp(beta.mul(dist.mul(rho)).negate()).toVar();
    const skyDir = normalize(vec32(dir.x, max2(dir.y, 0), dir.z));
    const air = colour.mul(trans).add(inscatter(skyDir).mul(float2(1).sub(trans)));
    const aqua = float2(1).sub(smoothstep(0, 1.2, worldPos.y.sub(u.seaLevel))).mul(u.submerged).toVar();
    const wTrans = exp(AQUATIC_EXTINCTION.mul(dist).negate()).toVar();
    const upness = smoothstep(-0.5, 0.75, dir.y);
    const dim = exp(min2(cameraPos.y.sub(u.seaLevel), 0).mul(0.055));
    const inWater = mix2(vec32(0.01, 0.075, 0.14), vec32(0.1, 0.32, 0.37), upness).mul(dim).mul(u.sunColor.mul(u.sunI).length().mul(0.12).add(0.04));
    const water = colour.mul(wTrans).add(inWater.mul(float2(1).sub(wTrans.g)));
    return mix2(air, water, aqua);
  });
  const sunLight = { color: new THREE2.Color(1, 1, 1), level: 1 };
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
    const below = THREE2.MathUtils.smoothstep(dirY, -0.02, 0.01);
    const peak = Math.max(tr[0], 1e-6);
    u.sunColor.value.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak).multiplyScalar(peak * below);
    sunLight.color.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak);
    sunLight.level = peak * below;
    const m = u.moonDir.value;
    const illum = THREE2.MathUtils.clamp((1 - s.dot(m)) * 0.5, 0, 1);
    u.moonLevel.value = illum * THREE2.MathUtils.smoothstep(m.y, -0.02, 0.25);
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
    u.moonColor.value.setRGB(...config2.moon.tint, THREE2.SRGBColorSpace);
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

// .tmp/extract/entries/AtmosphereSky.js
var clone = (value) => JSON.parse(JSON.stringify(value));
function createAtmosphereSky(params = {}) {
  const config2 = params.config ?? clone(config);
  const atmosphere = makeAtmosphere(config2);
  const hour = params.hour ?? config2.time.hour;
  atmosphere.setTime(hour);
  return { ...atmosphere, config: config2, celestialDir, AQUATIC_EXTINCTION, updateFrame(renderer, dt = 0) {
    atmosphere.uniforms.time.value += dt;
    if (config2.time.autoPlay) atmosphere.setTime((config2.time.hour += dt * config2.time.speed) % 24);
    atmosphere.update(renderer);
  } };
}
export {
  createAtmosphereSky
};
