/**
 * Aurora — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/Aurora.js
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
function makeAurora(config = {}) {
  const preset = { ...AURORA_PRESET, ...config };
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

// .tmp/extract/entries/Aurora.js
function createAurora(params = {}) {
  const config = { ...AURORA_PRESET, ...params.config ?? {} };
  const aurora = makeAurora(config);
  aurora.uniforms.level.value = params.level ?? 0;
  aurora.config = config;
  aurora.update = (renderer, t) => {
    aurora.uniforms.time.value = t;
    if (config.intensity !== 0) renderer.compute(aurora.bake);
  };
  return aurora;
}
export {
  createAurora
};
