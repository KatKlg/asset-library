/**
 * SpectralOcean — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/SpectralOcean.js
import * as THREE8 from "three/webgpu";
import { uniform as uniform9 } from "three/tsl";

// output/app/ocean/sim.js
import * as THREE3 from "three/webgpu";
import {
  Fn as Fn3,
  storage as storage3,
  instanceIndex as instanceIndex3,
  uniform as uniform3,
  textureStore,
  uint as uint3,
  int as int3,
  float as float3,
  vec2 as vec23,
  vec4 as vec43,
  uvec2,
  cos as cos2,
  sin as sin2,
  min as min2,
  max as max2
} from "three/tsl";

// output/app/ocean/fft.js
import * as THREE from "three/webgpu";
import {
  Fn,
  storage,
  instanceIndex,
  uniform,
  uint,
  int,
  float,
  vec2,
  vec4,
  select
} from "three/tsl";
var cmul = /* @__PURE__ */ Fn(([a, b]) => vec2(
  a.x.mul(b.x).sub(a.y.mul(b.y)),
  a.x.mul(b.y).add(a.y.mul(b.x))
));
function makeButterflyTable(N) {
  const logN = Math.log2(N);
  const table = new Float32Array(logN * N * 4);
  for (let step3 = 0; step3 < logN; step3++) {
    const b = N >> step3 + 1;
    for (let j = 0; j < N / 2; j++) {
      const i = (2 * b * Math.floor(j / b) + j % b) % N;
      const X = Math.floor(j / b) * b;
      const twRe = Math.cos(2 * Math.PI * X / N);
      const twIm = -Math.sin(2 * Math.PI * X / N);
      let o = (step3 * N + j) * 4;
      table[o] = twRe;
      table[o + 1] = twIm;
      table[o + 2] = i;
      table[o + 3] = i + b;
      o = (step3 * N + j + N / 2) * 4;
      table[o] = -twRe;
      table[o + 1] = -twIm;
      table[o + 2] = i;
      table[o + 3] = i + b;
    }
  }
  return table;
}
var IFFT = class {
  constructor({ size, slices, workgroupSize = 64 }) {
    const N = this.size = size;
    this.slices = slices;
    this.logN = Math.log2(N);
    const texels = N * N;
    const total = slices * texels;
    this.field = new THREE.StorageBufferAttribute(new Float32Array(total * 2), 2);
    this.scratch = new THREE.StorageBufferAttribute(new Float32Array(total * 2), 2);
    this.butterfly = new THREE.StorageBufferAttribute(makeButterflyTable(N), 4);
    const fieldS = storage(this.field, "vec2", total);
    const scratchS = storage(this.scratch, "vec2", total);
    const butterflyS = storage(this.butterfly, "vec4", this.logN * N);
    this.stepNodes = [];
    for (let overall = 0; overall < 2 * this.logN; overall++) {
      const horizontal = overall < this.logN;
      const step3 = horizontal ? overall : overall - this.logN;
      const src = overall % 2 === 0 ? fieldS : scratchS;
      const dst = overall % 2 === 0 ? scratchS : fieldS;
      const node = Fn(() => {
        const id = instanceIndex;
        const slice = id.div(uint(texels));
        const rem = id.sub(slice.mul(uint(texels)));
        const y = rem.div(uint(N));
        const x = rem.sub(y.mul(uint(N)));
        const col = horizontal ? x : y;
        const data = butterflyS.element(uint(step3 * N).add(col));
        const tw = vec2(data.x, data.y.negate());
        const ia = uint(data.z);
        const ib = uint(data.w);
        const base = slice.mul(uint(texels));
        const idxA = horizontal ? base.add(y.mul(uint(N))).add(ia) : base.add(ia.mul(uint(N))).add(x);
        const idxB = horizontal ? base.add(y.mul(uint(N))).add(ib) : base.add(ib.mul(uint(N))).add(x);
        const a = src.element(idxA).toVar();
        const bv = src.element(idxB).toVar();
        dst.element(id).assign(a.add(cmul(tw, bv)));
      })().compute(total, [workgroupSize]);
      node.name = `ifft_${horizontal ? "h" : "v"}${step3}`;
      this.stepNodes.push(node);
    }
    this.impulseIndex = uniform(0, "uint");
    const impulseIndex = this.impulseIndex;
    this.impulseNode = Fn(() => {
      const hit = instanceIndex.equal(impulseIndex);
      fieldS.element(instanceIndex).assign(select(hit, vec2(1, 0), vec2(0, 0)));
    })().compute(texels, [workgroupSize]);
  }
  // 每步一次 renderer.compute() 提交——必须如此，否则步与步竞争。
  dispatch(renderer) {
    for (const node of this.stepNodes) renderer.compute(node);
  }
  // 强制正确性校验门。拿运行时的同一批步骤节点对照解析真值，
  // 报告最大误差。居中频谱的符号 (−1)^(x+y) 在运行时折进了
  // 贴图装配，所以这里先在 CPU 上施加同一符号再比较。
  async validate(renderer) {
    const N = this.size;
    const results = [];
    const cases = [
      {
        name: "impulse @ centred DC \u2192 constant (1, 0)",
        index: N / 2 * N + N / 2,
        expected: (x, y) => [1, 0]
      },
      {
        name: `impulse @ (N/2+1, N/2) \u2192 ( cos 2\u03C0x/N, sin 2\u03C0x/N )`,
        index: N / 2 * N + N / 2 + 1,
        expected: (x, y) => [Math.cos(2 * Math.PI * x / N), Math.sin(2 * Math.PI * x / N)]
      }
    ];
    for (const c of cases) {
      this.impulseIndex.value = c.index;
      await renderer.computeAsync(this.impulseNode);
      for (const node of this.stepNodes) await renderer.computeAsync(node);
      const buf = await renderer.getArrayBufferAsync(this.field, null, 0, N * N * 2 * 4);
      const data = new Float32Array(buf);
      let maxErr = 0;
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const sign3 = (x + y & 1) === 0 ? 1 : -1;
          const re = sign3 * data[(y * N + x) * 2];
          const im = sign3 * data[(y * N + x) * 2 + 1];
          const [er, ei] = c.expected(x, y);
          maxErr = Math.max(maxErr, Math.abs(re - er), Math.abs(im - ei));
        }
      }
      results.push({ name: c.name, maxErr, pass: maxErr < 1e-3 });
    }
    this.impulseIndex.value = 4294967295;
    await renderer.computeAsync(this.impulseNode);
    return { pass: results.every((r) => r.pass), results };
  }
};

// output/app/ocean/spectrum.js
import * as THREE2 from "three/webgpu";
import {
  Fn as Fn2,
  storage as storage2,
  instanceIndex as instanceIndex2,
  uniform as uniform2,
  uint as uint2,
  int as int2,
  float as float2,
  vec2 as vec22,
  vec4 as vec42,
  exp,
  sin,
  cos,
  sqrt,
  pow,
  abs,
  min,
  max,
  atan,
  mix,
  step,
  clamp,
  select as select2
} from "three/tsl";
var PI = Math.PI;
var cosh180 = (value) => exp(value).add(exp(value.negate())).mul(0.5);
var tanh180 = (value) => exp(value.mul(2)).sub(1).div(exp(value.mul(2)).add(1));
function makeGaussianNoise(N, seed = 1337) {
  let s = seed >>> 0;
  const rand = () => {
    s |= 0;
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const out = new Float32Array(N * N * 2);
  for (let i = 0; i < N * N; i++) {
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const r = Math.sqrt(-2 * Math.log(u1));
    out[i * 2] = r * Math.cos(2 * PI * u2);
    out[i * 2 + 1] = r * Math.sin(2 * PI * u2);
  }
  return out;
}
function jonswapAlpha(g, fetch, windSpeed) {
  return 0.076 * Math.pow(g * fetch / (windSpeed * windSpeed), -0.22);
}
function jonswapPeakOmega(g, fetch, windSpeed) {
  return 22 * Math.pow(windSpeed * fetch / (g * g), -0.33);
}
function cascadeCutoffs(lengthScales, boundaryFactor) {
  const n = lengthScales.length;
  const cutoffs = [];
  for (let i = 0; i < n; i++) {
    const low = i === 0 ? 1e-4 : 2 * PI / lengthScales[i] * boundaryFactor;
    const high = i === n - 1 ? 1e6 : 2 * PI / lengthScales[i + 1] * boundaryFactor;
    cutoffs.push({ low, high });
  }
  return cutoffs;
}
var dispersion = /* @__PURE__ */ Fn2(([k, g, depth]) => {
  const kd = min(k.mul(depth), 20);
  const th = tanh180(kd);
  const omega = sqrt(g.mul(k).mul(th));
  const ch = cosh180(kd);
  const dOmega = g.mul(depth.mul(k).div(ch.mul(ch)).add(th)).div(omega.mul(2));
  return vec22(omega, dOmega);
});
var tmaCorrection = /* @__PURE__ */ Fn2(([omega, g, depth]) => {
  const omegaH = omega.mul(sqrt(depth.div(g)));
  const t1 = omegaH.mul(omegaH).mul(0.5);
  const t2 = float2(1).sub(float2(2).sub(omegaH).pow(2).mul(0.5));
  return mix(t1, mix(t2, 1, step(2, omegaH)), step(1, omegaH));
});
var normalisationFactor = /* @__PURE__ */ Fn2(([s]) => {
  const s2 = s.mul(s);
  const s3 = s2.mul(s);
  const s4 = s3.mul(s);
  const below = s4.mul(-564e-6).add(s3.mul(776e-5)).sub(s2.mul(0.044)).add(s.mul(0.192)).add(0.163);
  const above = s4.mul(-48e-9).add(s3.mul(107e-7)).sub(s2.mul(953e-6)).add(s.mul(0.059)).add(0.393);
  return mix(below, above, step(5, s));
});
function makeLayerUniforms() {
  return {
    scale: uniform2(1),
    alpha: uniform2(0.01),
    peakOmega: uniform2(1),
    gamma: uniform2(3.3),
    spreadBlend: uniform2(1),
    swell: uniform2(0),
    windDirRad: uniform2(0),
    fade: uniform2(0.01)
  };
}
function syncLayerUniforms(u, layer, g) {
  u.scale.value = layer.scale;
  u.alpha.value = jonswapAlpha(g, layer.fetch, layer.windSpeed);
  u.peakOmega.value = jonswapPeakOmega(g, layer.fetch, layer.windSpeed);
  u.gamma.value = layer.peakEnhancement;
  u.spreadBlend.value = layer.spreadBlend;
  u.swell.value = layer.swell;
  u.windDirRad.value = layer.windDirection * PI / 180;
  u.fade.value = layer.shortWavesFade;
}
var jonswapTma = /* @__PURE__ */ Fn2(([omega, g, depth, alpha, peakOmega, gamma]) => {
  const sigma = mix(0.07, 0.09, step(peakOmega, omega));
  const dw = omega.sub(peakOmega);
  const r = exp(dw.mul(dw).negate().div(sigma.mul(sigma).mul(peakOmega).mul(peakOmega).mul(2)));
  const jonswap = alpha.mul(g).mul(g).mul(pow(omega, -5)).mul(exp(pow(peakOmega.div(omega), 4).mul(-1.25))).mul(pow(gamma, r));
  return jonswap.mul(tmaCorrection(omega, g, depth));
});
var directionalSpread = /* @__PURE__ */ Fn2(([theta, omega, peakOmega, spreadBlend, swell, windDirRad]) => {
  const ratio = omega.div(peakOmega);
  const sLow = pow(ratio, 5).mul(6.97);
  const sHigh = pow(ratio, -2.5).mul(9.77);
  const spreadPower = mix(sLow, sHigh, step(1, ratio));
  const s = clamp(spreadPower.add(tanh180(min(ratio, 20)).mul(16).mul(swell).mul(swell)), 0, 60);
  const cosHalf = abs(cos(theta.sub(windDirRad).mul(0.5)));
  const powered = normalisationFactor(s).mul(pow(max(cosHalf, 1e-5), s.mul(2)));
  const cosT = cos(theta);
  const base = cosT.mul(cosT).mul(2 / PI);
  return mix(base, powered, spreadBlend);
});
function makeSpectrumNode(cascade, N, shared) {
  const texels = N * N;
  const { g, depth, noiseS, h0kS, wavesS } = shared;
  const dkU = cascade.dk, cutLowU = cascade.cutLow, cutHighU = cascade.cutHigh;
  const sliceBase = cascade.index * texels;
  const node = Fn2(() => {
    const id = instanceIndex2;
    const y = id.div(uint2(N));
    const x = id.sub(y.mul(uint2(N)));
    const nx = float2(int2(x)).sub(N / 2);
    const nz = float2(int2(y)).sub(N / 2);
    const kx = nx.mul(dkU);
    const kz = nz.mul(dkU);
    const kLen = sqrt(kx.mul(kx).add(kz.mul(kz)));
    const inBand = step(cutLowU, kLen).mul(float2(1).sub(step(cutHighU, kLen)));
    const kSafe = max(kLen, cutLowU);
    const disp = dispersion(kSafe, g, depth).toVar();
    const omega = disp.x;
    const dOmegaDk = disp.y;
    const degenerate = kLen.lessThan(1e-6);
    const theta = atan(select2(degenerate, float2(0), kz), select2(degenerate, float2(1), kx));
    const fadeSq = kSafe.mul(kSafe);
    const layerS = (u) => jonswapTma(omega, g, depth, u.alpha, u.peakOmega, u.gamma).mul(directionalSpread(theta, omega, u.peakOmega, u.spreadBlend, u.swell, u.windDirRad)).mul(exp(fadeSq.mul(u.fade).mul(u.fade).negate())).mul(u.scale);
    const S = layerS(shared.local).add(layerS(shared.swell));
    const amplitude = sqrt(S.mul(2).mul(abs(dOmegaDk)).div(kSafe)).mul(dkU);
    const xi = noiseS.element(id);
    h0kS.element(uint2(sliceBase).add(id)).assign(xi.mul(amplitude).mul(inBand));
    wavesS.element(uint2(sliceBase).add(id)).assign(vec42(kx, float2(1).div(max(kLen, 1e-6)), kz, omega));
  })().compute(texels, [64]);
  node.name = `spectrum_c${cascade.index}`;
  return node;
}
function makePackNode(N, cascades, shared) {
  const texels = N * N;
  const { h0kS, h0S } = shared;
  const total = cascades * texels;
  const node = Fn2(() => {
    const id = instanceIndex2;
    const slice = id.div(uint2(texels));
    const rem = id.sub(slice.mul(uint2(texels)));
    const y = rem.div(uint2(N));
    const x = rem.sub(y.mul(uint2(N)));
    const cx = uint2(N).sub(x).mod(uint2(N));
    const cy = uint2(N).sub(y).mod(uint2(N));
    const conjIdx = slice.mul(uint2(texels)).add(cy.mul(uint2(N))).add(cx);
    const a = h0kS.element(id).toVar();
    const b = h0kS.element(conjIdx).toVar();
    h0S.element(id).assign(vec42(a.x, a.y, b.x, b.y.negate()));
  })().compute(total, [64]);
  node.name = "h0_pack";
  return node;
}

// output/app/ocean/sim.js
var FIELDS = 4;
var cmul2 = /* @__PURE__ */ Fn3(([a, b]) => vec23(
  a.x.mul(b.x).sub(a.y.mul(b.y)),
  a.x.mul(b.y).add(a.y.mul(b.x))
));
var packAB = /* @__PURE__ */ Fn3(([a, b]) => vec23(
  a.x.sub(b.y),
  a.y.add(b.x)
));
var OceanSim = class {
  constructor(config2) {
    const N = this.size = config2.sim.size;
    this.cascades = config2.sim.lengthScales.length;
    this.config = config2;
    const texels = N * N;
    const total = this.cascades * texels;
    this.timeU = uniform3(0);
    this.dtU = uniform3(0);
    this.lambdaU = uniform3(config2.waves.lambda);
    this.foamDecayU = uniform3(config2.foam.decay);
    this.gU = uniform3(config2.waves.g);
    this.depthU = uniform3(config2.waves.depth);
    this.localU = makeLayerUniforms();
    this.swellU = makeLayerUniforms();
    this.cascadeU = [];
    for (let i = 0; i < this.cascades; i++) {
      this.cascadeU.push({
        index: i,
        dk: uniform3(0),
        cutLow: uniform3(0),
        cutHigh: uniform3(0)
      });
    }
    this.noiseBuf = new THREE3.StorageBufferAttribute(makeGaussianNoise(N), 2);
    this.h0kBuf = new THREE3.StorageBufferAttribute(new Float32Array(total * 2), 2);
    this.h0Buf = new THREE3.StorageBufferAttribute(new Float32Array(total * 4), 4);
    this.wavesBuf = new THREE3.StorageBufferAttribute(new Float32Array(total * 4), 4);
    const turbInit = new Float32Array(total).fill(1);
    this.turbBuf = new THREE3.StorageBufferAttribute(turbInit, 1);
    this.ifft = new IFFT({ size: N, slices: this.cascades * FIELDS });
    const noiseS = storage3(this.noiseBuf, "vec2", texels);
    const h0kS = storage3(this.h0kBuf, "vec2", total);
    const h0S = storage3(this.h0Buf, "vec4", total);
    const wavesS = storage3(this.wavesBuf, "vec4", total);
    const turbS = storage3(this.turbBuf, "float", total);
    const fieldS = storage3(this.ifft.field, "vec2", this.cascades * FIELDS * texels);
    this.displacementMaps = [];
    this.derivativeMaps = [];
    for (let i = 0; i < this.cascades; i++) {
      this.displacementMaps.push(this._makeMap(N));
      this.derivativeMaps.push(this._makeMap(N));
    }
    const shared = { g: this.gU, depth: this.depthU, local: this.localU, swell: this.swellU, noiseS, h0kS, h0S, wavesS };
    this.spectrumNodes = this.cascadeU.map((c) => makeSpectrumNode(c, N, shared));
    this.packNode = makePackNode(N, this.cascades, shared);
    const timeU = this.timeU;
    this.evolveNode = Fn3(() => {
      const id = instanceIndex3;
      const c = id.div(uint3(texels));
      const rem = id.sub(c.mul(uint3(texels)));
      const h0v = h0S.element(id).toVar();
      const wd = wavesS.element(id).toVar();
      const kx = wd.x, invK = wd.y, kz = wd.z, omega = wd.w;
      const phase = omega.mul(timeU);
      const e = vec23(cos2(phase), sin2(phase)).toVar();
      const h = cmul2(h0v.xy, e).add(cmul2(h0v.zw, vec23(e.x, e.y.negate()))).toVar();
      const ih = vec23(h.y.negate(), h.x).toVar();
      const Dx = ih.mul(kx.mul(invK)).toVar();
      const Dz = ih.mul(kz.mul(invK)).toVar();
      const dDyx = ih.mul(kx).toVar();
      const dDyz = ih.mul(kz).toVar();
      const nH = h.negate().toVar();
      const dDxx = nH.mul(kx.mul(kx).mul(invK)).toVar();
      const dDzz = nH.mul(kz.mul(kz).mul(invK)).toVar();
      const dDzx = nH.mul(kx.mul(kz).mul(invK)).toVar();
      const base = c.mul(uint3(FIELDS * texels)).add(rem);
      fieldS.element(base).assign(packAB(Dx, Dz));
      fieldS.element(base.add(uint3(texels))).assign(packAB(h, dDzx));
      fieldS.element(base.add(uint3(2 * texels))).assign(packAB(dDyx, dDyz));
      fieldS.element(base.add(uint3(3 * texels))).assign(packAB(dDxx, dDzz));
    })().compute(total, [64]);
    this.evolveNode.name = "evolve";
    const lambdaU = this.lambdaU;
    const foamDecayU = this.foamDecayU;
    const dtU = this.dtU;
    this.assemblyNodes = [];
    for (let ci = 0; ci < this.cascades; ci++) {
      const dispTex = this.displacementMaps[ci];
      const derivTex = this.derivativeMaps[ci];
      const node = Fn3(() => {
        const id = instanceIndex3;
        const y = id.div(uint3(N));
        const x = id.sub(y.mul(uint3(N)));
        const sign3 = float3(1).sub(float3(x.add(y).bitAnd(uint3(1))).mul(2));
        const base = uint3(ci * FIELDS * texels).add(id);
        const f0 = fieldS.element(base).mul(sign3).toVar();
        const f1 = fieldS.element(base.add(uint3(texels))).mul(sign3).toVar();
        const f2 = fieldS.element(base.add(uint3(2 * texels))).mul(sign3).toVar();
        const f3 = fieldS.element(base.add(uint3(3 * texels))).mul(sign3).toVar();
        const jxx = f3.x.mul(lambdaU).add(1);
        const jzz = f3.y.mul(lambdaU).add(1);
        const jxz = f1.y.mul(lambdaU);
        const J = jxx.mul(jzz).sub(jxz.mul(jxz)).toVar();
        const turbIdx = uint3(ci * texels).add(id);
        const prev = turbS.element(turbIdx);
        const turb = min2(J, prev.add(dtU.mul(foamDecayU).div(max2(J, 0.5)))).toVar();
        turbS.element(turbIdx).assign(turb);
        textureStore(dispTex, uvec2(x, y), vec43(f0.x.mul(lambdaU), f1.x, f0.y.mul(lambdaU), turb));
        textureStore(derivTex, uvec2(x, y), vec43(f2.x, f2.y, f3.x.mul(lambdaU), f3.y.mul(lambdaU)));
      })().compute(texels, [64]);
      node.name = `assembly_c${ci}`;
      this.assemblyNodes.push(node);
    }
    this.syncSpectrumUniforms();
  }
  _makeMap(N) {
    const tex = new THREE3.StorageTexture(N, N);
    tex.type = THREE3.HalfFloatType;
    tex.format = THREE3.RGBAFormat;
    tex.wrapS = tex.wrapT = THREE3.RepeatWrapping;
    tex.magFilter = THREE3.LinearFilter;
    tex.minFilter = THREE3.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    return tex;
  }
  // CPU 端导出值 → uniform（α、ω_p、级联频带）
  syncSpectrumUniforms() {
    const cfg = this.config;
    const g = cfg.waves.g;
    this.gU.value = g;
    this.depthU.value = cfg.waves.depth;
    this.lambdaU.value = cfg.waves.lambda;
    this.foamDecayU.value = cfg.foam.decay;
    syncLayerUniforms(this.localU, cfg.waves.local, g);
    syncLayerUniforms(this.swellU, cfg.waves.swell, g);
    const cuts = cascadeCutoffs(cfg.sim.lengthScales, cfg.sim.boundaryFactor);
    for (let i = 0; i < this.cascades; i++) {
      this.cascadeU[i].dk.value = 2 * Math.PI / cfg.sim.lengthScales[i];
      this.cascadeU[i].cutLow.value = cuts[i].low;
      this.cascadeU[i].cutHigh.value = cuts[i].high;
    }
  }
  // h₀ 烘焙——启动时以及任何频谱参数变动时
  computeInitialSpectrum(renderer) {
    this.syncSpectrumUniforms();
    renderer.compute(this.spectrumNodes);
    renderer.compute(this.packNode);
  }
  // 每帧流水线——N = 256 时共 18 次提交
  update(renderer, dt) {
    this.timeU.value += dt;
    this.dtU.value = dt;
    renderer.compute(this.evolveNode);
    this.ifft.dispatch(renderer);
    renderer.compute(this.assemblyNodes);
  }
  validateFFT(renderer) {
    return this.ifft.validate(renderer);
  }
};

// output/app/ocean/surface.js
import * as THREE4 from "three/webgpu";
import {
  Fn as Fn4,
  If,
  uniform as uniform4,
  varying,
  texture,
  float as float4,
  vec2 as vec24,
  vec3,
  vec4 as vec44,
  positionGeometry,
  positionWorld,
  cameraPosition,
  normalize,
  dot,
  reflect,
  refract,
  exp as exp2,
  clamp as clamp2,
  sqrt as sqrt2,
  pow as pow2,
  mix as mix2,
  abs as abs2,
  max as max3,
  smoothstep,
  length
} from "three/tsl";
var DEEP = 140;
var PX_PER_METRE = 13e-4;
var RADIUS = 3800;
var GRID = 768;
var CENTER_GAIN = 0.045;
function makeWarpedGrid() {
  const geometry = new THREE4.PlaneGeometry(2, 2, GRID, GRID);
  geometry.rotateX(-Math.PI / 2);
  const pos = geometry.attributes.position;
  const a = CENTER_GAIN;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getZ(i);
    pos.setX(i, RADIUS * u * (a + (1 - a) * u * u));
    pos.setZ(i, RADIUS * v * (a + (1 - a) * v * v));
  }
  return geometry;
}
function makeDetailNoise(size = 128) {
  const data = new Uint8Array(size * size * 4);
  let seed = 7;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const channels = [];
  for (let ch = 0; ch < 4; ch++) {
    const waves = [];
    for (let i = 0; i < 10; i++) {
      waves.push({
        fx: Math.round(1 + rand() * 5) * (rand() > 0.5 ? 1 : -1),
        fy: Math.round(1 + rand() * 5) * (rand() > 0.5 ? 1 : -1),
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
  const tex = new THREE4.DataTexture(data, size, size, THREE4.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE4.RepeatWrapping;
  tex.magFilter = THREE4.LinearFilter;
  tex.minFilter = THREE4.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
function makeOceanSurface(sim, sky, config2, opts = {}) {
  const cascades = sim.cascades;
  const lengthScales = config2.sim.lengthScales;
  const uniforms = {
    deepColor: uniform4(new THREE4.Color(config2.shading.deepColor)),
    scatterColor: uniform4(new THREE4.Color(config2.shading.scatterColor)),
    foamColor: uniform4(new THREE4.Color(config2.shading.foamColor)),
    seabedColor: uniform4(new THREE4.Color(config2.shading.seabed || 10521187)),
    absorb: uniform4(new THREE4.Vector3(...config2.shading.absorb || [0.42, 0.085, 0.033])),
    caustics: uniform4(config2.shading.caustics !== void 0 ? config2.shading.caustics : 0.9),
    detail: uniform4(config2.shading.detail),
    sssStrength: uniform4(config2.shading.sssStrength),
    foamThreshold: uniform4(config2.foam.threshold),
    foamScale: uniform4(config2.foam.scale),
    // 1 = opts.shoreTex 里绑的地形烘焙*就是*这里的海床，
    // 水在它上面浅化并按深度取色。0 = 开阔海洋：
    // 陆地图层隐藏时没有海床可读，硬读会把岛屿轮廓
    // 盖成水上一圈带着碎浪的浅斑。
    bedMix: uniform4(0),
    offset: uniform4(new THREE4.Vector2())
    // 补丁的致密中心所在
  };
  const noiseTex = makeDetailNoise();
  const timeU = sim.timeU;
  const material = new THREE4.MeshBasicNodeMaterial({ side: THREE4.DoubleSide });
  material.transparent = true;
  const vLocal = varying(positionGeometry.xz);
  const vXZ = varying(positionGeometry.xz.add(uniforms.offset));
  material.positionNode = Fn4(() => {
    const local = positionGeometry.xz;
    const xz = local.add(uniforms.offset);
    const disp = vec3(0).toVar();
    for (let c = 0; c < cascades; c++) {
      const uv = xz.div(lengthScales[c]);
      disp.addAssign(texture(sim.displacementMaps[c], uv).level(0).xyz);
    }
    const geoFade = float4(1).sub(smoothstep(RADIUS * 0.7, RADIUS * 0.93, length(local))).toVar();
    const lift = geoFade.toVar();
    const surge = float4(0).toVar();
    const stillD = float4(1e4).toVar();
    const pitchDir = vec24(0).toVar();
    const pitchK = float4(0).toVar();
    if (opts.shoreTex) {
      const ws = opts.shoreScale;
      const hd = texture(opts.shoreTex, xz.div(ws)).level(0).xy.toVar();
      const stillDepth = max3(hd.x.negate(), 0).toVar();
      const shoal = smoothstep(17, 3.5, stillDepth).mul(0.55).add(1);
      const collapse = smoothstep(0.25, 2.6, stillDepth);
      const inTile = smoothstep(ws * 0.5, ws * 0.44, max3(abs2(xz.x), abs2(xz.y)));
      const shore = (g2) => mix2(1, mix2(1, g2, inTile), uniforms.bedMix);
      geoFade.mulAssign(shore(shoal.mul(collapse)));
      lift.mulAssign(shore(shoal.mul(collapse)));
      stillD.assign(mix2(float4(1e4), stillDepth, inTile.mul(uniforms.bedMix)));
      const g = float4(4);
      const gx = texture(opts.shoreTex, xz.add(vec24(g, 0)).div(ws)).level(0).x.sub(texture(opts.shoreTex, xz.sub(vec24(g, 0)).div(ws)).level(0).x);
      const gz = texture(opts.shoreTex, xz.add(vec24(0, g)).div(ws)).level(0).x.sub(texture(opts.shoreTex, xz.sub(vec24(0, g)).div(ws)).level(0).x);
      const up = vec24(gx, gz).toVar();
      pitchDir.assign(up.div(max3(length(up), 1e-4)));
      pitchK.assign(smoothstep(11, 1.2, stillDepth).mul(inTile).mul(uniforms.bedMix).mul(0.55));
      if (opts.shore) {
        const w = opts.shore.sample(xz, hd.x, hd.y);
        surge.assign(w.level.mul(inTile).mul(uniforms.bedMix));
      }
    }
    const dy = disp.y.mul(lift).toVar();
    const room = stillD.mul(0.62).add(0.04).toVar();
    const pos = max3(dy, 0).toVar();
    const flat = pos.add(room.mul(exp2(dy.sub(pos).div(room)).sub(1)));
    const y = mix2(dy, flat, smoothstep(9, 0.4, stillD)).add(surge).toVar();
    if (opts.shoreTex && opts.shore) {
      const bed = texture(opts.shoreTex, xz.div(opts.shoreScale)).level(0).x;
      y.addAssign(opts.shore.lip(y.sub(bed)).mul(uniforms.bedMix));
    }
    const lean = max3(y, 0).mul(pitchK).toVar();
    return positionGeometry.add(vec3(
      disp.x.mul(geoFade).add(pitchDir.x.mul(lean)),
      y,
      disp.z.mul(geoFade).add(pitchDir.y.mul(lean))
    ));
  })();
  material.colorNode = Fn4(() => {
    const pos = positionWorld;
    const toCam = cameraPosition.sub(pos).toVar();
    const dist = length(toCam).toVar();
    const V = toCam.div(max3(dist, 1e-3)).toVar();
    const px = dist.mul(PX_PER_METRE).toVar();
    const d = vec44(0).toVar();
    const turbSum = float4(0).toVar();
    for (let c = 0; c < cascades; c++) {
      const uv = vXZ.div(lengthScales[c]);
      const band = lengthScales[c] / 6;
      d.addAssign(texture(sim.derivativeMaps[c], uv).mul(smoothstep(band * 0.5, band * 0.1, px)));
      if (c < cascades - 1) {
        const turb = texture(sim.displacementMaps[c], uv).w;
        turbSum.addAssign(uniforms.foamThreshold.sub(turb).mul(uniforms.foamScale).clamp(0, 1));
      }
    }
    const slopeX = d.x.div(d.z.add(1)).toVar();
    const slopeZ = d.y.div(d.w.add(1)).toVar();
    const nearK = smoothstep(900, 90, dist).toVar();
    const n1 = texture(noiseTex, vXZ.mul(0.06).add(vec24(timeU.mul(0.014), timeU.mul(0.011)))).toVar();
    const n2 = texture(noiseTex, vXZ.mul(0.17).add(vec24(timeU.mul(-0.021), timeU.mul(0.017)))).toVar();
    slopeX.addAssign(n1.x.sub(0.5).add(n2.x.sub(0.5)).mul(uniforms.detail).mul(nearK));
    slopeZ.addAssign(n1.y.sub(0.5).add(n2.y.sub(0.5)).mul(uniforms.detail).mul(nearK));
    const N = normalize(vec3(slopeX.negate(), 1, slopeZ.negate())).toVar();
    const flat = clamp2(sqrt2(dist.div(2600)).mul(0.55), 0, 0.6).toVar();
    N.assign(normalize(mix2(N, vec3(0, 1, 0), flat)));
    const depth = float4(DEEP).toVar();
    const column = float4(DEEP).toVar();
    const bedHD = vec24(0, 1e4).toVar();
    const shoreK = float4(0).toVar();
    if (opts.shoreTex) {
      const ws = opts.shoreScale;
      const hd = texture(opts.shoreTex, pos.xz.div(ws)).level(0).xy.toVar();
      const inTile = smoothstep(ws * 0.5, ws * 0.44, max3(abs2(pos.x), abs2(pos.z)));
      shoreK.assign(inTile.mul(uniforms.bedMix));
      bedHD.assign(hd);
      column.assign(mix2(float4(DEEP), pos.y.sub(hd.x), shoreK));
      depth.assign(max3(column, 0));
    }
    const pathLen = depth.mul(float4(1).add(float4(1).div(max3(abs2(V.y), 0.22)))).toVar();
    const trans = exp2(uniforms.absorb.mul(pathLen).negate()).toVar();
    const bedUV = pos.xz.add(N.xz.mul(depth.mul(0.5))).toVar();
    const bedN = texture(noiseTex, bedUV.mul(0.055)).x.mul(0.55).add(texture(noiseTex, bedUV.mul(0.21)).y.mul(0.45));
    const focus = max3(float4(1).sub(d.z.add(d.w).mul(2.6)), 0);
    const caustic = clamp2(pow2(focus, 3).sub(0.9), -0.3, 1.6).mul(uniforms.caustics).mul(smoothstep(14, 1, depth)).mul(max3(sky.sunDir.y, 0));
    const bedLight = sky.sunColor.mul(max3(sky.sunDir.y, 0).mul(0.9).add(0.1)).add(sky.inscatter(vec3(0, 1, 0)).mul(0.5));
    const bedCol = uniforms.seabedColor.mul(bedN.mul(0.5).add(0.7)).mul(caustic.add(1)).mul(bedLight);
    const shallowK = exp2(depth.div(-7));
    const volume = mix2(uniforms.deepColor, uniforms.scatterColor, shallowK).mul(float4(1).sub(trans));
    const body = bedCol.mul(trans).add(volume.mul(sky.bodyLight)).toVar();
    const RF = refract(V.negate(), N, 0.75);
    const through = pow2(max3(dot(RF, sky.sunDir), 0), 14).mul(smoothstep(-0.02, 0.25, sky.sunDir.y));
    const crest = pos.y.mul(0.42).add(0.38).clamp(0, 1);
    body.addAssign(vec3(0.28, 0.62, 0.55).mul(sky.sunColor).mul(through.mul(uniforms.sssStrength).mul(1.8).add(crest.mul(0.1))).mul(sky.bodyLight));
    const fresnel = pow2(float4(1).sub(max3(dot(N, V), 0)), 5).mul(0.98).add(0.02).toVar();
    const R = reflect(V.negate(), N).toVar();
    const reflection = sky.sample(vec3(R.x, max3(abs2(R.y), 0.015), R.z)).toVar();
    const water = mix2(body, reflection, fresnel).toVar();
    const Hm = normalize(sky.moonDir.add(V)).toVar();
    const nh = max3(dot(N, Hm), 0).toVar();
    const glint = pow2(nh, 240).mul(1.3).add(pow2(nh, 16).mul(0.085));
    water.addAssign(sky.moonLight.mul(glint).mul(fresnel.mul(0.75).add(0.25)));
    const coverage = smoothstep(0.2, 0.9, turbSum).toVar();
    const sheet = smoothstep(0.35, 0.72, n2.x.mul(0.6).add(n1.y.mul(0.4))).toVar();
    const steep = pos.y.add(0.3).div(max3(depth, 0.35)).toVar();
    const brk = smoothstep(0.3, 0.85, steep);
    const surf = brk.mul(smoothstep(7, 0.5, depth)).mul(mix2(0.5, 1, n1.w.mul(0.5).add(n2.z.mul(0.5)))).toVar();
    if (opts.breakerFoam) {
      const f = opts.breakerFoam;
      const fuv = pos.xz.sub(f.uniforms.center).div(f.uniforms.span).add(0.5);
      const raft = texture(f.tex, fuv).x.mul(1.35).clamp(0, 1);
      surf.assign(max3(surf, raft.mul(shoreK).mul(mix2(0.42, 1, sheet))));
    }
    const lace = smoothstep(0.1, 0.48, steep).mul(smoothstep(2.6, 0.05, depth)).mul(smoothstep(-0.02, 0.07, column)).mul(smoothstep(0.34, 0.78, n2.w)).mul(0.55);
    coverage.assign(max3(coverage, max3(surf, lace)).clamp(0, 1).mul(mix2(1, 0.5, smoothstep(350, 2200, dist))));
    coverage.mulAssign(mix2(sheet, 1, smoothstep(0.05, 0.45, depth)));
    const shoreFoam = float4(0).toVar();
    const edgeDepth = column.toVar();
    if (opts.shore) {
      const w = opts.shore.sample(pos.xz, bedHD.x, bedHD.y);
      edgeDepth.subAssign(w.fray.mul(shoreK));
      shoreFoam.assign(opts.shore.foam(w.trail, edgeDepth).mul(shoreK).mul(sheet));
      coverage.assign(max3(coverage, shoreFoam));
    }
    const foamNoise = mix2(0.62, 1, n1.z.mul(0.5).add(n2.w.mul(0.5)));
    const NdL = max3(dot(N, sky.sunDir), 0);
    const foamLit = uniforms.foamColor.mul(NdL.mul(0.6).add(0.55)).mul(foamNoise).mul(sky.bodyLight);
    const shaded = mix2(water, foamLit, coverage).toVar();
    const withAir = sky.aerial(shaded, pos, cameraPosition).toVar();
    const rim = smoothstep(RADIUS * 0.7, RADIUS * 0.97, max3(abs2(vLocal.x), abs2(vLocal.y))).toVar();
    If(rim.greaterThan(2e-3), () => {
      withAir.assign(mix2(withAir, sky.distantSea(V.negate()), rim));
    });
    const alpha = max3(smoothstep(0, 0.18, edgeDepth), shoreFoam).clamp(0, 1);
    return vec44(withAir, alpha);
  })();
  const mesh = new THREE4.Mesh(makeWarpedGrid(), material);
  mesh.frustumCulled = false;
  function follow(x, z) {
    mesh.position.set(x, 0, z);
    uniforms.offset.value.set(x, z);
  }
  return { mesh, material, uniforms, follow };
}

// output/app/ocean/breaker-foam.js
import * as THREE5 from "three/webgpu";
import {
  Fn as Fn5,
  texture as texture2,
  textureStore as textureStore2,
  uniform as uniform5,
  storage as storage4,
  instanceIndex as instanceIndex4,
  float as float5,
  vec2 as vec25,
  vec4 as vec45,
  uvec2 as uvec22,
  uint as uint4,
  max as max4,
  clamp as clamp3,
  smoothstep as smoothstep2,
  exp as exp3,
  length as length2,
  floor,
  fract,
  mix as mix3,
  If as If2
} from "three/tsl";
var SIZE = 640;
var HZ = 30;
function coastSquare(heightAt, reach, extent) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  const STEP = extent / 64;
  for (let z = -extent; z <= extent; z += STEP) {
    for (let x = -extent; x <= extent; x += STEP) {
      if (heightAt(x, z) <= 0) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (z < z0) z0 = z;
      if (z > z1) z1 = z;
    }
  }
  if (!isFinite(x0)) return { center: [0, 0], span: extent };
  const span = Math.max(x1 - x0, z1 - z0) + reach * 2;
  return { center: [(x0 + x1) / 2, (z0 + z1) / 2], span };
}
function makeBreakerFoam(sim, config2, opts) {
  const cascades = sim.cascades;
  const lengthScales = config2.sim.lengthScales;
  const cfg = config2.foam;
  const { center, span } = coastSquare(opts.heightAt, cfg.reach, opts.shoreScale * 0.5);
  const texels = SIZE * SIZE;
  const stateBuf = new THREE5.StorageBufferAttribute(new Float32Array(texels * 2), 1);
  const stateS = storage4(stateBuf, "float", texels * 2);
  const tex = new THREE5.StorageTexture(SIZE, SIZE);
  tex.type = THREE5.HalfFloatType;
  tex.format = THREE5.RGBAFormat;
  tex.wrapS = tex.wrapT = THREE5.ClampToEdgeWrapping;
  tex.magFilter = tex.minFilter = THREE5.LinearFilter;
  const uniforms = {
    dt: uniform5(0),
    center: uniform5(new THREE5.Vector2(center[0], center[1])),
    span: uniform5(span),
    // 白水消退 1/e 的秒数。长到一条水带能比造出它的浪峰
    // 多活大半个波周期，又短到碎浪带不会一直白下去。
    life: uniform5(cfg.life),
    // 水带沿海床梯度爬升的米/秒速度。破碎后的水仍保有
    // 波速的不小一部分；三米水深下约 5 m/s，且一路在耗散能量。
    drift: uniform5(cfg.drift),
    threshold: uniform5(config2.foam.threshold),
    scale: uniform5(config2.foam.scale),
    src: uniform5(0, "uint"),
    dst: uniform5(texels, "uint")
    // 同一块缓冲的乒乓两半
  };
  const ws = opts.shoreScale;
  const bedAt = (xz) => texture2(opts.shoreTex, xz.div(ws)).level(0).xy;
  const step3 = Fn5(() => {
    const u = uniforms;
    const id = instanceIndex4;
    const iy = id.div(uint4(SIZE));
    const ix = id.sub(iy.mul(uint4(SIZE)));
    const cell = u.span.div(SIZE);
    const uv = vec25(float5(ix).add(0.5), float5(iy).add(0.5)).div(SIZE).toVar();
    const world = uv.sub(0.5).mul(u.span).add(u.center).toVar();
    const hd = bedAt(world).toVar();
    const depth = max4(hd.x.negate(), 0).toVar();
    const out = float5(0).toVar();
    If2(depth.lessThan(8.5).and(hd.y.lessThan(14)), () => {
      const dy = float5(0).toVar();
      const turb = float5(0).toVar();
      for (let c = 0; c < cascades; c++) {
        const d = texture2(sim.displacementMaps[c], world.div(lengthScales[c])).level(0);
        dy.addAssign(d.y);
        if (c < cascades - 1) {
          turb.addAssign(u.threshold.sub(d.w).mul(u.scale).clamp(0, 1));
        }
      }
      const gain = smoothstep2(17, 3.5, depth).mul(0.55).add(1);
      const steep = dy.mul(gain).add(0.3).div(max4(depth, 0.35)).toVar();
      const gen = max4(
        smoothstep2(0.42, 0.9, steep).mul(smoothstep2(6.5, 0.4, depth)),
        smoothstep2(0.3, 0.9, turb).mul(smoothstep2(7.5, 1.2, depth))
      ).toVar();
      const e = cell.mul(1.5);
      const gx = bedAt(world.add(vec25(e, 0))).x.sub(bedAt(world.sub(vec25(e, 0))).x);
      const gz = bedAt(world.add(vec25(0, e))).x.sub(bedAt(world.sub(vec25(0, e))).x);
      const up = vec25(gx, gz).toVar();
      const dir = up.div(max4(length2(up), 1e-4)).toVar();
      const back = uv.sub(dir.mul(u.drift.mul(u.dt).div(u.span))).mul(SIZE).sub(0.5).toVar();
      const b0 = floor(back).toVar();
      const f = fract(back).toVar();
      const at = (ox, oy) => {
        const cx = clamp3(b0.x.add(ox), 0, SIZE - 1);
        const cy = clamp3(b0.y.add(oy), 0, SIZE - 1);
        return stateS.element(u.src.add(uint4(cy.mul(SIZE).add(cx))));
      };
      const prev = mix3(
        mix3(at(0, 0), at(1, 0), f.x),
        mix3(at(0, 1), at(1, 1), f.x),
        f.y
      ).toVar();
      out.assign(max4(prev.mul(exp3(u.dt.div(u.life).negate())), gen));
    });
    stateS.element(u.dst.add(id)).assign(out);
    textureStore2(tex, uvec22(ix, iy), vec45(out, 0, 0, 1));
  })().compute(texels, [64]);
  step3.name = "breaker_foam";
  let flip = false;
  let pending = 0;
  return {
    tex,
    uniforms,
    center,
    span,
    /**
     * 累积时间，每凑满一个 30 Hz 滴答就步进一次。`dt` 进门前有钳制：
     * 被挂起一分钟的标签页只能推进一步，而不是把场瞬移出去。
     */
    update(renderer, dt) {
      pending += Math.min(dt, 0.2);
      if (pending < 1 / HZ) return;
      uniforms.dt.value = pending;
      pending = 0;
      uniforms.src.value = flip ? texels : 0;
      uniforms.dst.value = flip ? 0 : texels;
      flip = !flip;
      renderer.compute(step3);
    }
  };
}

// output/app/sky/atmosphere.js
import * as THREE7 from "three/webgpu";

// output/app/sky/aurora.js
import * as THREE6 from "three/webgpu";
import {
  Fn as Fn6,
  If as If3,
  Loop,
  uniform as uniform6,
  instanceIndex as instanceIndex5,
  textureStore as textureStore3,
  uvec2 as uvec23,
  float as float6,
  int as int4,
  vec2 as vec26,
  vec3 as vec32,
  vec4 as vec46,
  dot as dot2,
  cos as cos3,
  sin as sin3,
  sign,
  floor as floor2,
  fract as fract2,
  abs as abs3,
  min as min3,
  max as max5,
  mix as mix4,
  clamp as clamp4,
  pow as pow3,
  length as length3,
  mod
} from "three/tsl";
var PI2 = Math.PI;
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
var hash1 = /* @__PURE__ */ Fn6(([v]) => {
  const p = fract2(vec32(v, v, v).mul(0.1031)).toVar();
  p.addAssign(dot2(p, p.yzx.add(19.19)));
  return fract2(p.x.add(p.y).mul(p.z));
});
var hash3 = /* @__PURE__ */ Fn6(([v]) => {
  const p = fract2(v.mul(vec32(0.1031, 0.103, 0.0973))).toVar();
  p.addAssign(dot2(p, p.yxz.add(33.33)));
  return fract2(p.xxy.add(p.yxx).mul(p.zyx)).x;
});
var valueNoise3 = /* @__PURE__ */ Fn6(([c]) => {
  const g = floor2(c).toVar();
  const f = fract2(c).toVar();
  f.assign(f.mul(f).mul(float6(3).sub(f.mul(2))));
  const n = (dx, dy, dz) => hash3(g.add(vec32(dx, dy, dz)));
  return mix4(
    mix4(mix4(n(0, 0, 0), n(1, 0, 0), f.x), mix4(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix4(mix4(n(0, 0, 1), n(1, 0, 1), f.x), mix4(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});
var pickGradient = /* @__PURE__ */ Fn6(([h, posVal]) => {
  const even = mod(floor2(h.mul(1e4)), 2).lessThan(0.5);
  return posVal.mul(even.select(float6(1), float6(-1)));
});
var lineNoise = /* @__PURE__ */ Fn6(([pt]) => {
  const i = floor2(pt).toVar();
  const f = pt.sub(i).toVar();
  const w = f.mul(f).mul(f).mul(f.mul(f.mul(6).sub(15)).add(10));
  return mix4(pickGradient(hash1(i), f), pickGradient(hash1(i.add(1)), f.sub(1)), w).mul(2);
});
var fractalVolume = /* @__PURE__ */ Fn6(([p]) => {
  const accum = float6(0).toVar();
  const weightSum = float6(0).toVar();
  const w = float6(1).toVar();
  const freq = float6(1).toVar();
  Loop({ start: 0, end: 3, type: "int" }, () => {
    accum.addAssign(float6(1).sub(valueNoise3(p.mul(freq))).mul(w));
    weightSum.addAssign(w);
    w.mulAssign(0.5);
    freq.mulAssign(2);
  });
  return clamp4(accum.div(weightSum), 0, 1);
});
function makeAurora(config2 = {}) {
  const preset = { ...AURORA_PRESET, ...config2 };
  const u = {
    time: uniform6(0),
    speed: uniform6(preset.speed),
    seed: uniform6(preset.seed),
    gain: uniform6(preset.intensity),
    colorBase: uniform6(new THREE6.Color(preset.colorBase)),
    colorHigh: uniform6(new THREE6.Color(preset.colorHigh)),
    // 极光露出多少。由外部驱动：「夜」的定义归天空所有，
    // 这个模块不该有第二种意见。
    level: uniform6(0)
  };
  const lut = new THREE6.StorageTexture(LUT_W, LUT_H);
  lut.format = THREE6.RGBAFormat;
  lut.type = THREE6.HalfFloatType;
  lut.wrapS = THREE6.RepeatWrapping;
  lut.wrapT = THREE6.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE6.LinearFilter;
  lut.generateMipmaps = false;
  const warp = /* @__PURE__ */ Fn6(([p, t]) => {
    const nh = p.y.sub(Y_BOTTOM).div(DEPTH);
    const w = vec32(p.x, t.mul(2), p.z.mul(0.225).add(t.mul(0.5))).mul(0.04).toVar();
    w.x.addAssign(u.seed.mul(17.3));
    w.z.addAssign(u.seed.mul(29.1));
    w.x.addAssign(nh.mul(0.3).add(cos3(p.z.mul(5e-3)).mul(5.5)));
    w.x.addAssign(lineNoise(p.z.mul(0.1).add(t.mul(2))).mul(0.02));
    return w;
  });
  const density = /* @__PURE__ */ Fn6(([p]) => {
    const t = u.time.mul(u.speed).toVar();
    const sp = warp(p, t).toVar();
    const base = fractalVolume(sp).toVar();
    const sq = vec32(base, p.y.sub(Y_BOTTOM), base).mul(vec32(1, 6e-3, 1)).toVar();
    sq.y.addAssign(0.48);
    sq.y.addAssign(lineNoise(t.add(sp.z)).mul(0.015));
    sq.y.addAssign(lineNoise(t.mul(-2).add(sp.z)).mul(0.015));
    const thickness = pow3(float6(0.55).div(max5(length3(sq), 1e-7)), 12).mul(cos3(sp.x.mul(0.13)));
    return max5(thickness, 0);
  });
  const march = /* @__PURE__ */ Fn6(([dir, jitter]) => {
    const origin = vec32(0, 10, 0).add(dir.mul(10)).toVar();
    const inv = vec32(1).div(dir).toVar();
    const tA = vec32(LOW[0], LOW[1], LOW[2]).sub(origin).mul(inv).toVar();
    const tB = vec32(HIGH[0], HIGH[1], HIGH[2]).sub(origin).mul(inv).toVar();
    const tmin = min3(tA, tB).toVar();
    const tmax = max5(tA, tB).toVar();
    const near = max5(max5(tmin.x, tmin.y), tmin.z).toVar();
    const far = min3(min3(tmax.x, tmax.y), tmax.z).toVar();
    const out = vec32(0).toVar();
    If3(near.greaterThan(0).and(near.lessThan(far)), () => {
      const stepLength = far.sub(near).div(preset.steps).toVar();
      const travel = near.add(stepLength.mul(jitter).mul(0.25)).toVar();
      Loop({ start: 0, end: preset.steps, type: "int" }, () => {
        const p = origin.add(dir.mul(travel)).toVar();
        const d = density(p).toVar();
        const heightRatio = p.y.sub(Y_BOTTOM).div(DEPTH);
        out.addAssign(mix4(u.colorBase, u.colorHigh, heightRatio).mul(d).mul(stepLength));
        travel.addAssign(stepLength);
      });
    });
    return out.mul(0.05).mul(u.gain);
  });
  const bake = /* @__PURE__ */ Fn6(() => {
    const x = instanceIndex5.mod(LUT_W);
    const y = instanceIndex5.div(LUT_W);
    const az = float6(x).add(0.5).div(LUT_W).sub(0.5).mul(2 * PI2);
    const s = float6(y).add(0.5).div(LUT_H).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign(s)).mul(PI2 / 2);
    const ce = cos3(el);
    const dir = vec32(ce.mul(cos3(az)), sin3(el), ce.mul(sin3(az)));
    const jitter = hash3(vec32(float6(x), float6(y), u.time.mul(13)));
    textureStore3(lut, uvec23(x, y), vec46(march(dir, jitter), 1)).toStack();
  })().compute(LUT_W * LUT_H);
  return { lut, bake, uniforms: u, LUT_W, LUT_H };
}

// output/app/sky/atmosphere.js
import {
  Fn as Fn7,
  If as If4,
  Loop as Loop2,
  uniform as uniform7,
  texture as texture3,
  textureStore as textureStore4,
  instanceIndex as instanceIndex6,
  uvec2 as uvec24,
  cameraPosition as cameraPosition2,
  float as float7,
  vec2 as vec27,
  vec3 as vec33,
  vec4 as vec47,
  normalize as normalize2,
  dot as dot3,
  cross,
  pow as pow4,
  exp as exp4,
  acos,
  asin,
  atan as atan2,
  cos as cos4,
  sin as sin4,
  sqrt as sqrt3,
  floor as floor3,
  fract as fract3,
  sign as sign2,
  step as step2,
  mix as mix5,
  max as max6,
  min as min4,
  clamp as clamp5,
  smoothstep as smoothstep3,
  abs as abs4,
  length as length4
} from "three/tsl";
var PI3 = Math.PI;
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
  const el = maxElevationDeg * PI3 / 180 * Math.sin((hour - 6) / 12 * PI3);
  const az = (90 + (hour - 6) * 15) * PI3 / 180;
  return out.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
}
function makeAtmosphere(config2) {
  const cloudsCfg = config2.clouds || { coverage: 0.38, scale: 1, speed: 1, opacity: 0.9 };
  const skyCfg = config2.sky || {};
  const sunIntensity = skyCfg.intensity !== void 0 ? skyCfg.intensity : 20;
  const hazeCfg = skyCfg.haze !== void 0 ? skyCfg.haze : 1;
  const u = {
    sunDir: uniform7(new THREE7.Vector3(0, 0.3, 1).normalize()),
    moonDir: uniform7(new THREE7.Vector3(0, -0.4, -1).normalize()),
    betaR: uniform7(new THREE7.Vector3(...BETA_R).multiplyScalar(config2.atmosphere.rayleigh)),
    betaM: uniform7(BETA_M),
    mieG: uniform7(config2.atmosphere.mieDirectionalG),
    sunI: uniform7(sunIntensity),
    multiScatter: uniform7(skyCfg.multiScatter !== void 0 ? skyCfg.multiScatter : 0.6),
    // 地面处的日路透射率，每帧在 CPU 上积分：
    // 直射阳光的颜色，也是日盘本身的颜色
    sunColor: uniform7(new THREE7.Color(1, 1, 1)),
    sunCosR: uniform7(Math.cos((config2.sun.discRadius || 0.9) * PI3 / 180)),
    moonCosR: uniform7(Math.cos(config2.moon.angularRadius * PI3 / 180)),
    moonBrightness: uniform7(config2.moon.brightness),
    moonColor: uniform7(new THREE7.Color().setRGB(...config2.moon.tint, THREE7.SRGBColorSpace)),
    moonLevel: uniform7(0),
    // 照亮比例 × 高度淡出
    starThreshold: uniform7(config2.stars.density),
    starBrightness: uniform7(config2.stars.brightness),
    starRot: uniform7(0),
    time: uniform7(0),
    cloudCoverage: uniform7(cloudsCfg.coverage),
    cloudScale: uniform7(cloudsCfg.scale),
    cloudSpeed: uniform7(cloudsCfg.speed),
    cloudOpacity: uniform7(cloudsCfg.opacity),
    haze: uniform7(hazeCfg),
    // 空中透视气溶胶倍率
    // 相机所站的介质。0 = 空气，1 = 水。它是一个数字，
    // 却改变 `aerial` 与 `background` 的含义——这正是正确的接缝：
    // 世界里的一切已经经由这两个函数照明，潜到水面之下
    // 不需要任何着色器的第二份拷贝——见下面 `aerial` 的水下块。
    submerged: uniform7(0),
    seaLevel: uniform7(0)
  };
  const aurora = makeAurora(config2.aurora);
  const lut = new THREE7.StorageTexture(LUT_W2, LUT_H2);
  lut.format = THREE7.RGBAFormat;
  lut.type = THREE7.HalfFloatType;
  lut.wrapS = THREE7.RepeatWrapping;
  lut.wrapT = THREE7.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE7.LinearFilter;
  lut.generateMipmaps = false;
  const dirToUV = /* @__PURE__ */ Fn7(([dir]) => {
    const az = atan2(dir.z, dir.x);
    const el = asin(clamp5(dir.y, -1, 1));
    const s = sqrt3(abs4(el).div(PI3 / 2)).mul(sign2(el));
    return vec27(az.div(2 * PI3).add(0.5), s.mul(0.5).add(0.5));
  });
  const rsi = (r0, rd, radius) => {
    const b = dot3(rd, r0).mul(2);
    const c = dot3(r0, r0).sub(radius * radius);
    const disc = b.mul(b).sub(c.mul(4)).toVar();
    const q = sqrt3(max6(disc, 0));
    return { disc, t0: b.negate().sub(q).mul(0.5), t1: b.negate().add(q).mul(0.5) };
  };
  const scatter = /* @__PURE__ */ Fn7(([rayDir]) => {
    const r = normalize2(rayDir).toVar();
    const r0 = vec33(0, R_PLANET + EYE_ALT, 0);
    const sun = u.sunDir;
    const air = rsi(r0, r, R_ATMOS);
    const tEnd = air.t1.toVar();
    const ground = rsi(r0, r, R_PLANET);
    const gHit = step2(0, ground.disc).mul(step2(0, ground.t0));
    tEnd.assign(mix5(tEnd, min4(tEnd, max6(ground.t0, 0)), gHit));
    const iStep = tEnd.div(I_STEPS).toVar();
    const totalR = vec33(0).toVar();
    const totalM = vec33(0).toVar();
    const odR = float7(0).toVar();
    const odM = float7(0).toVar();
    const t = iStep.mul(0.5).toVar();
    Loop2(I_STEPS, () => {
      const p = r0.add(r.mul(t)).toVar();
      const h = length4(p).sub(R_PLANET);
      const dR = exp4(h.div(-H_RAYLEIGH)).mul(iStep).toVar();
      const dM = exp4(h.div(-H_MIE)).mul(iStep).toVar();
      odR.addAssign(dR);
      odM.addAssign(dM);
      const jStep = rsi(p, sun, R_ATMOS).t1.div(J_STEPS).toVar();
      const jodR = float7(0).toVar();
      const jodM = float7(0).toVar();
      const tj = jStep.mul(0.5).toVar();
      Loop2(J_STEPS, () => {
        const hj = length4(p.add(sun.mul(tj))).sub(R_PLANET);
        jodR.addAssign(exp4(hj.div(-H_RAYLEIGH)).mul(jStep));
        jodM.addAssign(exp4(hj.div(-H_MIE)).mul(jStep));
        tj.addAssign(jStep);
      });
      const proj = dot3(p, sun);
      const perp = length4(p.sub(sun.mul(proj)));
      const lit = mix5(
        float7(1),
        smoothstep3(R_PLANET * 0.9986, R_PLANET * 1.0022, perp),
        step2(proj, 0)
      );
      const attn = exp4(u.betaR.mul(odR.add(jodR)).add(u.betaM.mul(odM.add(jodM))).negate()).mul(lit);
      totalR.addAssign(dR.mul(attn));
      totalM.addAssign(dM.mul(attn));
      t.addAssign(iStep);
    });
    const mu = dot3(r, sun).toVar();
    const mumu = mu.mul(mu);
    const g = u.mieG;
    const gg = g.mul(g);
    const pR = float7(3 / (16 * PI3)).mul(mumu.add(1));
    const pM = float7(3 / (8 * PI3)).mul(float7(1).sub(gg).mul(mumu.add(1))).div(pow4(float7(1).add(gg).sub(mu.mul(g).mul(2)), 1.5).mul(gg.add(2)));
    const iso = u.betaR.mul(totalR).add(u.betaM.mul(totalM)).mul(u.multiScatter.div(4 * PI3));
    return u.sunI.mul(u.betaR.mul(totalR).mul(pR).add(u.betaM.mul(totalM).mul(pM)).add(iso));
  });
  const bake = Fn7(() => {
    const x = instanceIndex6.mod(LUT_W2);
    const y = instanceIndex6.div(LUT_W2);
    const az = float7(x).add(0.5).div(LUT_W2).sub(0.5).mul(2 * PI3);
    const s = float7(y).add(0.5).div(LUT_H2).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign2(s)).mul(PI3 / 2);
    const ce = cos4(el);
    const dir = vec33(ce.mul(cos4(az)), sin4(el), ce.mul(sin4(az)));
    textureStore4(lut, uvec24(x, y), vec47(scatter(dir), 1)).toStack();
  })().compute(LUT_W2 * LUT_H2);
  const hash32 = /* @__PURE__ */ Fn7(([p]) => fract3(sin4(dot3(p, vec33(12.9898, 78.233, 37.719))).mul(43758.5453123)));
  const hash2 = /* @__PURE__ */ Fn7(([p]) => fract3(sin4(dot3(p, vec27(127.1, 311.7))).mul(43758.5453123)));
  const noise2 = /* @__PURE__ */ Fn7(([p]) => {
    const i = floor3(p);
    const f = fract3(p);
    const ff = f.mul(f).mul(float7(3).sub(f.mul(2)));
    const a = hash2(i);
    const b = hash2(i.add(vec27(1, 0)));
    const c = hash2(i.add(vec27(0, 1)));
    const d = hash2(i.add(vec27(1, 1)));
    return mix5(mix5(a, b, ff.x), mix5(c, d, ff.x), ff.y);
  });
  const fbm = /* @__PURE__ */ Fn7(([p0]) => {
    const p = p0.toVar();
    const f = float7(0).toVar();
    const rot = (q, s) => vec27(q.x.mul(0.8).sub(q.y.mul(0.6)), q.x.mul(0.6).add(q.y.mul(0.8))).mul(s);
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
  const starHash = /* @__PURE__ */ Fn7(([p]) => {
    const q = fract3(vec33(p.x, p.y, p.x).mul(0.1031)).toVar();
    q.addAssign(dot3(q, vec33(q.y, q.z, q.x).add(33.33)));
    return fract3(q.x.add(q.y).mul(q.z));
  });
  const starNoise = /* @__PURE__ */ Fn7(([p]) => {
    const i = floor3(p);
    const f = fract3(p);
    const ff = f.mul(f).mul(float7(3).sub(f.mul(2)));
    return mix5(
      mix5(starHash(i), starHash(i.add(vec27(1, 0))), ff.x),
      mix5(starHash(i.add(vec27(0, 1))), starHash(i.add(vec27(1, 1))), ff.x),
      ff.y
    );
  });
  const starTint = (t) => mix5(
    mix5(vec33(1, 0.55, 0.28), vec33(1, 0.96, 0.92), clamp5(t.mul(2.2), 0, 1)),
    vec33(0.55, 0.7, 1),
    clamp5(t.mul(2.4).sub(1.4), 0, 1)
  );
  const GAL_N = /* @__PURE__ */ vec33(0.641, 0.451, -0.621);
  const GAL_C = /* @__PURE__ */ vec33(0.179, 0.699, 0.692);
  const GAL_A = /* @__PURE__ */ vec33(0.746, -0.555, 0.367);
  const nightSky = /* @__PURE__ */ Fn7(([dir]) => {
    const ca = cos4(u.starRot), sa = sin4(u.starRot);
    const d = vec33(
      dir.x.mul(ca).add(dir.z.mul(sa)),
      dir.y,
      dir.z.mul(ca).sub(dir.x.mul(sa))
    ).toVar();
    const theta = acos(clamp5(d.y, -1, 1)).toVar();
    const phi = atan2(d.z, d.x).toVar();
    const sinT = max6(sin4(theta), 0.04).toVar();
    const lat = asin(clamp5(dot3(d, GAL_N), -1, 1)).toVar();
    const band = exp4(lat.mul(lat).mul(-20)).toVar();
    const col = vec33(0).toVar();
    const dens = u.starThreshold.oneMinus().mul(1 / 0.016).clamp(0, 2).toVar();
    const clump = starNoise(vec27(
      d.x.add(d.y.mul(0.6)),
      d.z.sub(d.y.mul(0.4))
    ).mul(2.4)).mul(0.9).add(0.55).toVar();
    for (let i = 0; i < LAYERS; i++) {
      const s = i / (LAYERS - 1);
      const dim = (0.055 - 0.0475 * s) * PI3;
      const KC = 1500 + 1900 * s;
      const KH = 300 + 240 * s;
      const keepP = dens.mul(clump.mul(0.42 + 0.3 * s).add(band.mul(0.12 + 0.34 * s))).clamp(0, 1).toVar();
      const q = vec27(theta.div(dim).add(i * 0.37), phi.div(dim).add(i * 0.91)).toVar();
      const cell = floor3(q);
      const local = fract3(q).sub(0.5).toVar();
      const hx = starHash(cell.add(11 + i * 17.3));
      const hy = starHash(cell.add(vec27(91.7, 43.1)).add(i * 5));
      const hp = starHash(cell.add(vec27(311, 157)).add(i * 3));
      const ht = starHash(cell.add(vec27(57.3, 233.9)).add(i * 7));
      const hm = starHash(cell.add(vec27(613, 71.9)).add(i * 11));
      const dd = local.sub(vec27(hx, hy).sub(0.5).mul(0.94)).toVar();
      const l = length4(vec27(dd.x, dd.y.mul(sinT))).mul(dim);
      const keep = step2(hp, sinT).mul(step2(ht, keepP));
      const mag = mix5(
        pow4(hm, 5).mul(8.5).add(0.22),
        pow4(hm, 4).mul(0.75).add(0.03),
        s
      );
      const tw = sin4(u.time.mul(hx.mul(3).add(1.4)).add(hp.mul(39))).mul(0.16).add(0.86);
      const shape = exp4(l.mul(-KC)).add(exp4(l.mul(-KH)).mul(0.055));
      col.addAssign(starTint(hx.mul(hx)).mul(shape.mul(mag).mul(tw).mul(keep)));
    }
    col.mulAssign(u.moonLevel.mul(-0.45).add(1));
    const gu = atan2(dot3(d, GAL_A), dot3(d, GAL_C)).toVar();
    const gp = vec27(gu, lat).toVar();
    const turn = (q, c, s, k) => vec27(
      q.x.mul(c).sub(q.y.mul(s)),
      q.x.mul(s).add(q.y.mul(c))
    ).mul(k);
    const gw = gp.add(vec27(
      starNoise(turn(gp, 0.8, 0.6, 2.3)),
      starNoise(turn(gp, 0.28, -0.96, 2.6).add(19))
    ).sub(0.5).mul(0.3)).toVar();
    const clouds = starNoise(gw.mul(3.1)).mul(0.5).add(starNoise(turn(gw, 0.62, 0.78, 7.7).add(11)).mul(0.31)).add(starNoise(turn(gw, -0.31, 0.95, 17.3).add(29)).mul(0.19)).toVar();
    const prof = exp4(pow4(lat.mul(5), 2).negate()).toVar();
    const lon = exp4(gu.mul(gu).mul(-0.55)).mul(0.62).add(0.38).toVar();
    const riftY = lat.sub(sin4(gu.mul(1.7)).mul(0.03)).mul(22);
    const rift = exp4(pow4(riftY, 2).negate()).mul(-0.78).add(1).toVar();
    const bulge = exp4(gu.mul(gu).mul(-2.6)).mul(exp4(pow4(lat.mul(8), 2).negate())).toVar();
    const grain = starNoise(turn(gp, 0.71, -0.71, 46).add(7)).mul(0.3).add(0.85);
    const cs = smoothstep3(0.22, 0.84, clouds).toVar();
    const glow = prof.mul(lon).mul(rift).mul(cs.mul(1.55).add(0.14)).mul(0.072).add(bulge.mul(0.17)).mul(grain);
    const dust = mix5(vec33(0.9, 0.68, 0.5), vec33(0.6, 0.72, 1), cs);
    col.addAssign(mix5(dust, vec33(1, 0.86, 0.64), bulge).mul(glow).mul(u.moonLevel.mul(-0.62).add(1)));
    return col;
  });
  const lutAt = /* @__PURE__ */ Fn7(([dir]) => {
    const d = normalize2(dir).toVar();
    return texture3(lut, dirToUV(vec33(d.x, max6(d.y, -0.012), d.z))).level(0).xyz;
  });
  const SKY_KNEE = 0.75;
  const SKY_MAX = 2.4;
  const shoulder = /* @__PURE__ */ Fn7(([c]) => {
    const m = max6(max6(c.x, c.y), c.z).toVar();
    const over = max6(m.sub(SKY_KNEE), 0);
    const soft = min4(m, SKY_KNEE).add(float7(SKY_MAX - SKY_KNEE).mul(float7(1).sub(exp4(over.div(-(SKY_MAX - SKY_KNEE))))));
    return c.mul(soft.div(max6(m, 1e-5)));
  });
  const inscatter = /* @__PURE__ */ Fn7(([dir]) => shoulder(lutAt(dir)));
  const distantSea = /* @__PURE__ */ Fn7(([dir]) => {
    const d = normalize2(dir).toVar();
    const down = max6(d.y.negate(), 1e-4).toVar();
    const range = max6(cameraPosition2.y, 0.5).div(down);
    const seen = exp4(range.div(-26e3));
    const mirror = texture3(lut, dirToUV(vec33(d.x, down, d.z))).level(0).xyz;
    return shoulder(mix5(lutAt(vec33(d.x, 0, d.z)), mirror.mul(0.92), seen));
  });
  const sample = Fn7(([rayDir]) => {
    const dir = normalize2(rayDir).toVar();
    const sunDir = u.sunDir;
    const moonDir = u.moonDir;
    const col = lutAt(dir).toVar();
    const cosS = dot3(dir, sunDir).toVar();
    const cosM = dot3(dir, moonDir).toVar();
    const night = smoothstep3(0.04, -0.14, sunDir.y).toVar();
    const horizonExt = smoothstep3(-0.05, 0.22, dir.y).toVar();
    If4(night.greaterThan(3e-3), () => {
      const glowY = exp4(max6(dir.y, 0).mul(-3));
      col.addAssign(vec33(26e-4, 44e-4, 6e-3).mul(glowY.mul(0.85).add(0.3)).mul(night));
      col.addAssign(nightSky(dir).mul(u.starBrightness).mul(night).mul(horizonExt));
      col.addAssign(texture3(aurora.lut, dirToUV(dir)).rgb.mul(aurora.uniforms.level).mul(night));
      col.addAssign(vec33(0.055, 0.075, 0.13).mul(float7(1).add(cosM.mul(cosM))).mul(pow4(max6(moonDir.y, 0), 0.4)).mul(horizonExt.mul(0.8).add(0.2)).mul(u.moonLevel).mul(night).mul(0.09));
      const cm = max6(cosM, 0).toVar();
      col.addAssign(u.moonColor.mul(pow4(cm, 220).mul(0.9).add(pow4(cm, 26).mul(0.055))).mul(u.moonLevel).mul(night).mul(0.38));
    });
    const alphaM = smoothstep3(u.moonCosR, u.moonCosR.add(12e-5), cosM);
    const t1 = normalize2(cross(moonDir, vec33(0, 1, 0).add(1e-4)));
    const t2 = cross(t1, moonDir);
    const sinR = sqrt3(float7(1).sub(u.moonCosR.mul(u.moonCosR)));
    const q = dir.sub(moonDir.mul(cosM));
    const mu = dot3(q, t1).div(sinR);
    const mv = dot3(q, t2).div(sinR);
    const r2 = clamp5(mu.mul(mu).add(mv.mul(mv)), 0, 1);
    const mw = sqrt3(float7(1).sub(r2));
    const n = t1.mul(mu).add(t2.mul(mv)).sub(moonDir.mul(mw));
    const lit = max6(dot3(n, sunDir), 0);
    const maria = float7(0.72).add(noise2(vec27(mu, mv).mul(3.1).add(7.3)).mul(0.28)).mul(float7(0.86).add(noise2(vec27(mu, mv).mul(8.7).add(2.1)).mul(0.14)));
    const moonSurface = u.moonColor.mul(lit.mul(0.8).add(0.015)).mul(maria).mul(u.moonBrightness).mul(smoothstep3(-0.04, 0.06, dir.y));
    col.assign(mix5(col, moonSurface, alphaM));
    col.addAssign(u.moonColor.mul(pow4(max6(cosM, 0), 900).mul(u.moonLevel).mul(0.12)));
    const DISC_OVER = 1.9;
    const peak = max6(max6(u.sunColor.x, u.sunColor.y), u.sunColor.z).toVar();
    const tint = u.sunColor.div(max6(peak, 1e-4));
    const disc = smoothstep3(u.sunCosR, u.sunCosR.add(1e-4), cosS).toVar();
    const aboveH = smoothstep3(-0.012, 4e-3, sunDir.y).toVar();
    const sunRad = tint.mul(SKY_MAX * DISC_OVER).mul(aboveH).toVar();
    const cy = max6(dir.y, 0.012);
    const shell = min4(float7(1).div(cy.add(cy.mul(cy).mul(0.9))), 30).toVar();
    const drift = vec27(u.time.mul(u.cloudSpeed).mul(6e-3), u.time.mul(u.cloudSpeed).mul(23e-4));
    const cuv = dir.xz.mul(shell.mul(u.cloudScale.mul(3.2))).add(drift).toVar();
    const thr = float7(0.9).sub(u.cloudCoverage).toVar();
    const dens = (p) => fbm(p).sub(fbm(p.mul(3.7).add(5.1)).mul(0.22));
    const den = dens(cuv).toVar();
    const cover = smoothstep3(thr, thr.add(0.2), den).mul(smoothstep3(0, 0.055, dir.y)).mul(u.cloudOpacity).toVar();
    const cloudCol = vec33(0).toVar();
    If4(cover.greaterThan(4e-3), () => {
      const sunUV = normalize2(vec27(sunDir.x, sunDir.z).add(1e-4));
      const d1 = smoothstep3(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.2))));
      const d2 = smoothstep3(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.52))));
      const along = d1.mul(0.62).add(d2.mul(0.38)).toVar();
      const beer = exp4(along.mul(-2.6)).toVar();
      const powder = float7(1).sub(exp4(cover.mul(-3)));
      const hg = pow4(max6(cosS, 0), 6).mul(0.8).add(pow4(max6(cosS, 0), 48).mul(2.6));
      const cloudLit = u.sunColor.mul(u.sunI).mul(aboveH).mul(beer.mul(powder.mul(0.6).add(0.4)).mul(hg.add(0.9))).mul(0.058);
      const cloudAmb = lutAt(vec33(dir.x, max6(dir.y, 0.09), dir.z)).mul(0.7).add(vec33(0.03, 0.04, 0.07).mul(u.moonLevel).mul(night).mul(0.4));
      cloudCol.assign(cloudLit.add(cloudAmb.mul(beer.mul(0.4).add(0.6))));
      cloudCol.assign(mix5(cloudCol, col, smoothstep3(0.3, 0.015, dir.y).mul(0.85)));
    });
    const sky = shoulder(mix5(col, cloudCol, cover)).toVar();
    const clear = cover.oneMinus().toVar();
    sky.assign(mix5(sky, sunRad, disc.mul(clear)));
    sky.addAssign(sunRad.mul(peak).mul(pow4(max6(cosS, 0), 2200)).mul(clear.mul(0.55)));
    sky.addAssign(sunRad.mul(peak).mul(pow4(max6(cosS, 0), 180)).mul(clear.mul(0.07)));
    return sky;
  });
  const N_WATER = 1.333;
  const snell = /* @__PURE__ */ Fn7(([d]) => {
    const cosW = clamp5(d.y, -1, 1).toVar();
    const sinW = sqrt3(max6(float7(1).sub(cosW.mul(cosW)), 0)).toVar();
    const sinA = sinW.mul(N_WATER).toVar();
    const body = vec33(0.012, 0.055, 0.075).toVar();
    const out = body.toVar();
    If4(cosW.greaterThan(0).and(sinA.lessThan(1)), () => {
      const cosA = sqrt3(max6(float7(1).sub(sinA.mul(sinA)), 0));
      const horiz = normalize2(vec33(d.x, 0, d.z).add(vec33(1e-5, 0, 0)));
      const refr = normalize2(vec33(horiz.x.mul(sinA), cosA, horiz.z.mul(sinA)));
      const rim = smoothstep3(0.72, 0.995, sinA);
      out.assign(sample(refr).mul(rim.mul(0.9).add(0.55)));
    });
    const deep = smoothstep3(0.15, -0.8, d.y);
    return mix5(out, body.mul(0.45), deep);
  });
  const background = /* @__PURE__ */ Fn7(([rayDir]) => {
    const d = normalize2(rayDir).toVar();
    const col = vec33(0).toVar();
    If4(d.y.lessThan(0), () => {
      col.assign(distantSea(d));
    }).Else(() => {
      col.assign(sample(d));
    });
    col.assign(mix5(col, snell(d), u.submerged));
    return col;
  });
  const aerial = Fn7(([colour, worldPos, cameraPos]) => {
    const delta = worldPos.sub(cameraPos).toVar();
    const dist = length4(delta).toVar();
    const dir = delta.div(max6(dist, 1e-4)).toVar();
    const meanY = max6(cameraPos.y.add(worldPos.y).mul(0.5), 0);
    const rho = exp4(meanY.div(-900)).mul(0.86).add(0.14).toVar();
    const beta = u.betaR.mul(4).add(vec33(u.betaM.mul(5).mul(u.haze)));
    const trans = exp4(beta.mul(dist.mul(rho)).negate()).toVar();
    const skyDir = normalize2(vec33(dir.x, max6(dir.y, 0), dir.z));
    const air = colour.mul(trans).add(inscatter(skyDir).mul(float7(1).sub(trans)));
    const aqua = float7(1).sub(smoothstep3(0, 1.2, worldPos.y.sub(u.seaLevel))).mul(u.submerged).toVar();
    const wTrans = exp4(AQUATIC_EXTINCTION.mul(dist).negate()).toVar();
    const upness = smoothstep3(-0.5, 0.75, dir.y);
    const dim = exp4(min4(cameraPos.y.sub(u.seaLevel), 0).mul(0.055));
    const inWater = mix5(vec33(0.01, 0.075, 0.14), vec33(0.1, 0.32, 0.37), upness).mul(dim).mul(u.sunColor.mul(u.sunI).length().mul(0.12).add(0.04));
    const water = colour.mul(wTrans).add(inWater.mul(float7(1).sub(wTrans.g)));
    return mix5(air, water, aqua);
  });
  const sunLight = { color: new THREE7.Color(1, 1, 1), level: 1 };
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
    const below = THREE7.MathUtils.smoothstep(dirY, -0.02, 0.01);
    const peak = Math.max(tr[0], 1e-6);
    u.sunColor.value.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak).multiplyScalar(peak * below);
    sunLight.color.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak);
    sunLight.level = peak * below;
    const m = u.moonDir.value;
    const illum = THREE7.MathUtils.clamp((1 - s.dot(m)) * 0.5, 0, 1);
    u.moonLevel.value = illum * THREE7.MathUtils.smoothstep(m.y, -0.02, 0.25);
  }
  function setTime(hour) {
    celestialDir(hour, config2.sun.maxElevation, u.sunDir.value);
    celestialDir(hour - config2.moon.offsetHours, config2.moon.maxElevation, u.moonDir.value);
    const twist = 9 * PI3 / 180;
    const m = u.moonDir.value;
    const c = Math.cos(twist), s = Math.sin(twist);
    m.set(m.x * c + m.z * s, m.y, m.z * c - m.x * s);
    u.starRot.value = hour / 24 * PI3 * 2;
    updateSunLight();
    dirty = true;
  }
  function syncConfig() {
    u.betaR.value.set(...BETA_R).multiplyScalar(config2.atmosphere.rayleigh);
    u.betaM.value = config2.atmosphere.mieCoefficient * config2.atmosphere.turbidity * 195e-5;
    u.mieG.value = config2.atmosphere.mieDirectionalG;
    u.sunCosR.value = Math.cos((config2.sun.discRadius || 0.9) * PI3 / 180);
    u.moonCosR.value = Math.cos(config2.moon.angularRadius * PI3 / 180);
    u.moonBrightness.value = config2.moon.brightness;
    u.moonColor.value.setRGB(...config2.moon.tint, THREE7.SRGBColorSpace);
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

// output/app/world/shore.js
import {
  texture as texture4,
  uniform as uniform8,
  float as float8,
  vec2 as vec28,
  mix as mix6,
  max as max7,
  smoothstep as smoothstep4,
  sin as sin5,
  cos as cos5,
  sqrt as sqrt4,
  exp as exp5,
  pow as pow5,
  clamp as clamp6
} from "three/tsl";
var KD = 3.1;
var KT = 1.3;
var DECAY = 1.45;
var RUNUP = 0.36;
var DRAW = 0.3;
var DRAW_DEPTH = 0.22;
function makeShore(detailTex) {
  const timeU = uniform8(0);
  const field = (xz) => texture4(detailTex, xz.div(96));
  function sample(xz, bedH, dS, tOff = 0) {
    const dd = max7(bedH.negate(), 0).toVar();
    const near = smoothstep4(45, 3, dS).toVar();
    const n = field(xz).toVar();
    const dr = timeU.add(tOff).mul(0.55).toVar();
    const tn = texture4(
      detailTex,
      vec28(xz.x.add(dr), xz.y.sub(dr.mul(0.62))).div(43)
    ).toVar();
    const mag = exp5(dd.div(-DECAY)).toVar();
    const p = dd.mul(KD).add(timeU.add(tOff).mul(KT)).add(n.w.sub(0.5).mul(0.9)).add(tn.w.sub(0.5).mul(0.75)).toVar();
    const sw = sin5(p.add(cos5(p).mul(mag.oneMinus()))).mul(-0.5).add(0.5);
    const shape = pow5(mix6(tn.z, n.z, 0.32), 1.35);
    const patch = mix6(float8(0.24), float8(1.28), shape).toVar();
    const swing = sqrt4(mag).mul(patch).mul(near).mul(RUNUP).toVar();
    const envelope = swing.mul(1 - DRAW).toVar();
    const level = sw.sub(smoothstep4(DRAW_DEPTH, 0, dd).mul(DRAW)).mul(swing);
    const trail = sin5(p.sub(Math.PI * 0.85)).mul(0.5).add(0.5).mul(mag).mul(patch).mul(near);
    const fray = texture4(
      detailTex,
      vec28(xz.x.sub(dr.mul(1.4)), xz.y.add(dr.mul(0.4))).div(7)
    ).z.sub(0.5).mul(0.075).mul(near);
    return { level, trail, envelope, fray };
  }
  function lip(dh) {
    const e = clamp6(float8(1).sub(dh.add(0.02).mul(5)), 0, 1).toVar();
    return sqrt4(max7(float8(1).sub(e.mul(e)), 0)).mul(smoothstep4(0.55, 0.12, dh)).mul(smoothstep4(-0.07, 0.015, dh)).mul(0.085);
  }
  function foam(trail, dh) {
    const dry = smoothstep4(-0.045, 0.012, dh).toVar();
    const edge = dry.mul(smoothstep4(0.13, 0.03, dh));
    return max7(trail.mul(smoothstep4(0.45, 0.03, dh)).mul(dry).mul(0.55), edge).clamp(0, 1);
  }
  return { timeU, sample, lip, foam };
}

// output/app/ocean/config.js
function deepSeal(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal(o[k]);
  }
  return Object.seal(o);
}
var config = deepSeal({
  sim: {
    size: 256,
    // N——每级联的网格分辨率（256 或 512）
    // 每块级联海域的米数。最大那一块就是整片海的周期——
    // 它必须是所求最长波的数倍，否则涌浪根本无法存在，
    // 风浪在峰附近的模态太少、无法成群，海面就会变成
    // 每块海域重复一次的均匀被子。每块海域还必须解析自己的
    // 最短波：频带止于 lengthScales[i+1] / boundaryFactor，
    // 它必须高于该海域的奈奎斯特极限 2·lengthScales[i]/size。
    lengthScales: [1e3, 80, 7],
    boundaryFactor: 6,
    // 波数频带边界倍率
    timeScale: 1,
    paused: false
  },
  waves: {
    g: 9.81,
    depth: 500,
    // 米
    lambda: 1.3,
    // 水平位移（破碎度）
    local: {
      // 风浪
      scale: 1,
      windSpeed: 9,
      // m/s
      windDirection: 45,
      // 度
      fetch: 1e5,
      // 米
      spreadBlend: 0.9,
      swell: 0.2,
      peakEnhancement: 3.3,
      // JONSWAP gamma
      shortWavesFade: 0.01
    },
    swell: {
      // 远方风暴卷来的长涌
      scale: 0.12,
      windSpeed: 14,
      // 是风暴的风，不是本地的风
      windDirection: 70,
      fetch: 8e5,
      // 峰值波长约 280 米：会在海滩上破碎的那种
      spreadBlend: 1,
      swell: 1,
      peakEnhancement: 3.3,
      shortWavesFade: 0.01
    }
  },
  foam: {
    threshold: 0.4,
    scale: 2.5,
    decay: 0.4,
    // 碎浪带的记忆（../ocean/breaker-foam.js）。`life` 是一条白水带
    // 以秒计的 1/e 消退时间，`drift` 是它沿海床爬升的米/秒速度，
    // `reach` 是这片场向海一侧延伸的距离。
    life: 6,
    drift: 3.2,
    reach: 90
  },
  shading: {
    deepColor: 664626,
    // 约 20 米以深水体最终沉成的颜色
    scatterColor: 3112301,
    // 受光浅水柱的上涌散射
    foamColor: 15331302,
    // 暖调灰白泡沫
    seabed: 9076068,
    // 浅滩下的湿沙——与它延续的海滩一致，
    // 水线因此没有接缝
    detail: 0.1,
    // 亚网格法线扰动强度
    sssStrength: 0.55,
    // 海水的 Beer–Lambert 消光，每米每通道：红光几米内消失，
    // 蓝光能走几十米。正是这一行让浅滩泛绿松石色、深处成藏青。
    absorb: [0.42, 0.085, 0.033],
    caustics: 0.9
    // 波浪聚焦在海床上的光
  },
  // ---- 昼夜大气（共享实现：../sky/atmosphere.js）
  time: {
    hour: 16.4,
    autoPlay: true,
    speed: 0.035
    // 每真实秒流逝的天空小时数
  },
  sun: {
    maxElevation: 58,
    discRadius: 0.9
  },
  moon: {
    offsetHours: 11,
    maxElevation: 54,
    angularRadius: 1.3,
    brightness: 1,
    // 月壤是暗的中性灰，在黑天幕前拍出来接近白色——
    // 但没有人*看*着月亮会说它是白的。它穿过的每一米空气
    // 都会带走蓝，眼睛的夜视响应带走剩下的，于是记忆里的月亮
    // 是奶油色的。这个色调同时用于月盘、月晕与水面碎金光路，
    // 三者不会各自漂移。
    tint: [1, 0.87, 0.62],
    // 月亮把碎金光路写到海面上的力度
    seaGlint: 1
  },
  atmosphere: {
    turbidity: 2.4,
    rayleigh: 1.15,
    mieCoefficient: 32e-4,
    mieDirectionalG: 0.8,
    exposure: 0.85
  },
  sky: {
    intensity: 28,
    // 驱动散射积分的太阳辐照度
    haze: 1
    // 空中透视气溶胶倍率
  },
  stars: {
    density: 0.984,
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
    scale: 1,
    speed: 1,
    opacity: 0.9
  }
});

// .tmp/extract/entries/SpectralOcean.js
var clone = (value) => JSON.parse(JSON.stringify(value));
async function createSpectralOcean(params = {}) {
  const renderer = params.renderer;
  if (!renderer) throw new Error("createSpectralOcean requires params.renderer (an initialized WebGPURenderer).");
  const config2 = params.config ?? clone(config);
  const validate = params.validate ?? true;
  const sim = new OceanSim(config2);
  const gate = validate ? await sim.validateFFT(renderer) : null;
  if (gate && !gate.pass) throw new Error("Ocean FFT validation failed: " + gate.results.map((r) => r.name + " " + r.maxErr).join(", "));
  sim.computeInitialSpectrum(renderer);
  const atmosphere = params.atmosphere ?? makeAtmosphere(config2);
  atmosphere.setTime(config2.time.hour);
  const sky = {
    sample: atmosphere.sample,
    inscatter: atmosphere.inscatter,
    distantSea: atmosphere.distantSea,
    aerial: atmosphere.aerial,
    sunDir: atmosphere.uniforms.sunDir,
    sunColor: atmosphere.uniforms.sunColor,
    bodyLight: uniform9(1),
    moonDir: atmosphere.uniforms.moonDir,
    moonLight: uniform9(new THREE8.Color(0, 0, 0))
  };
  const syncBodyLight = () => {
    const s = atmosphere.uniforms.sunDir.value, m = atmosphere.uniforms.moonDir.value;
    const dayF = THREE8.MathUtils.smoothstep(s.y, -0.06, 0.18), illum = (1 - s.dot(m)) * 0.5;
    const moonF = THREE8.MathUtils.smoothstep(m.y, 0, 0.3) * illum;
    sky.bodyLight.value = 0.035 + 0.965 * dayF + 0.16 * moonF * (1 - dayF);
    sky.moonLight.value.copy(atmosphere.uniforms.moonColor.value).multiplyScalar(moonF * (1 - dayF) * config2.moon.seaGlint);
  };
  syncBodyLight();
  const options = { ...params.options ?? {} };
  if (params.shoreTexture && !options.shoreTex) options.shoreTex = params.shoreTexture;
  if (params.shoreTexture && !options.shoreScale) options.shoreScale = params.shoreScale ?? 2200;
  if (options.shoreTex && !options.shore) options.shore = makeShore(params.detailTexture);
  if (options.shoreTex && params.breakers !== false && !options.breakerFoam) options.breakerFoam = makeBreakerFoam(sim, config2, { shoreTex: options.shoreTex, shoreScale: options.shoreScale });
  const surface = makeOceanSurface(sim, sky, config2, options);
  return {
    sim,
    surface,
    atmosphere,
    sky,
    gate,
    breakerFoam: options.breakerFoam ?? null,
    mesh: surface.mesh,
    update(dt, camera) {
      if (camera) surface.follow(camera.position.x, camera.position.z);
      atmosphere.uniforms.time.value += dt;
      if (config2.time.autoPlay) atmosphere.setTime((config2.time.hour += dt * config2.time.speed) % 24);
      atmosphere.update(renderer);
      syncBodyLight();
      if (!config2.sim.paused) sim.update(renderer, dt * config2.sim.timeScale);
      if (options.breakerFoam) options.breakerFoam.update(renderer, dt * config2.sim.timeScale);
    }
  };
}
export {
  createSpectralOcean
};
