/**
 * ShorelineModel — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/ShorelineModel.js
import * as THREE2 from "three/webgpu";

// output/app/world/shore.js
import {
  texture,
  uniform,
  float,
  vec2,
  mix,
  max,
  smoothstep,
  sin,
  cos,
  sqrt,
  exp,
  pow,
  clamp
} from "three/tsl";
var KD = 3.1;
var KT = 1.3;
var DECAY = 1.45;
var RUNUP = 0.36;
var DRAW = 0.3;
var DRAW_DEPTH = 0.22;
function makeShore(detailTex) {
  const timeU = uniform(0);
  const field = (xz) => texture(detailTex, xz.div(96));
  function sample(xz, bedH, dS, tOff = 0) {
    const dd = max(bedH.negate(), 0).toVar();
    const near = smoothstep(45, 3, dS).toVar();
    const n = field(xz).toVar();
    const dr = timeU.add(tOff).mul(0.55).toVar();
    const tn = texture(
      detailTex,
      vec2(xz.x.add(dr), xz.y.sub(dr.mul(0.62))).div(43)
    ).toVar();
    const mag = exp(dd.div(-DECAY)).toVar();
    const p = dd.mul(KD).add(timeU.add(tOff).mul(KT)).add(n.w.sub(0.5).mul(0.9)).add(tn.w.sub(0.5).mul(0.75)).toVar();
    const sw = sin(p.add(cos(p).mul(mag.oneMinus()))).mul(-0.5).add(0.5);
    const shape = pow(mix(tn.z, n.z, 0.32), 1.35);
    const patch = mix(float(0.24), float(1.28), shape).toVar();
    const swing = sqrt(mag).mul(patch).mul(near).mul(RUNUP).toVar();
    const envelope = swing.mul(1 - DRAW).toVar();
    const level = sw.sub(smoothstep(DRAW_DEPTH, 0, dd).mul(DRAW)).mul(swing);
    const trail = sin(p.sub(Math.PI * 0.85)).mul(0.5).add(0.5).mul(mag).mul(patch).mul(near);
    const fray = texture(
      detailTex,
      vec2(xz.x.sub(dr.mul(1.4)), xz.y.add(dr.mul(0.4))).div(7)
    ).z.sub(0.5).mul(0.075).mul(near);
    return { level, trail, envelope, fray };
  }
  function lip(dh) {
    const e = clamp(float(1).sub(dh.add(0.02).mul(5)), 0, 1).toVar();
    return sqrt(max(float(1).sub(e.mul(e)), 0)).mul(smoothstep(0.55, 0.12, dh)).mul(smoothstep(-0.07, 0.015, dh)).mul(0.085);
  }
  function foam(trail, dh) {
    const dry = smoothstep(-0.045, 0.012, dh).toVar();
    const edge = dry.mul(smoothstep(0.13, 0.03, dh));
    return max(trail.mul(smoothstep(0.45, 0.03, dh)).mul(dry).mul(0.55), edge).clamp(0, 1);
  }
  return { timeU, sample, lip, foam };
}

// output/app/world/sand.js
import * as THREE from "three/webgpu";
import {
  texture as texture2,
  float as float2,
  vec2 as vec22,
  vec3,
  normalize,
  dot,
  mix as mix2,
  smoothstep as smoothstep2,
  max as max2,
  length,
  sin as sin2,
  pow as pow2,
  floor,
  fract
} from "three/tsl";
var DETAIL = 512;
function perlinOctave(lattice, rand) {
  const gx = new Float32Array(lattice * lattice);
  const gy = new Float32Array(lattice * lattice);
  for (let i = 0; i < lattice * lattice; i++) {
    const a = rand() * Math.PI * 2;
    gx[i] = Math.cos(a);
    gy[i] = Math.sin(a);
  }
  return (u, v, out) => {
    const X = u * lattice, Y = v * lattice;
    const ix = Math.floor(X), iy = Math.floor(Y);
    const fx = X - ix, fy = Y - iy;
    const x0 = (ix % lattice + lattice) % lattice;
    const y0 = (iy % lattice + lattice) % lattice;
    const x1 = (x0 + 1) % lattice, y1 = (y0 + 1) % lattice;
    const i00 = y0 * lattice + x0, i10 = y0 * lattice + x1;
    const i01 = y1 * lattice + x0, i11 = y1 * lattice + x1;
    const a = gx[i00] * fx + gy[i00] * fy;
    const b = gx[i10] * (fx - 1) + gy[i10] * fy;
    const c = gx[i01] * fx + gy[i01] * (fy - 1);
    const d = gx[i11] * (fx - 1) + gy[i11] * (fy - 1);
    const su = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const sv = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const du = 30 * fx * fx * (fx * (fx - 2) + 1);
    const dv = 30 * fy * fy * (fy * (fy - 2) + 1);
    const nx0 = a + su * (b - a);
    const nx1 = c + su * (d - c);
    const dx0 = gx[i00] + su * (gx[i10] - gx[i00]) + du * (b - a);
    const dx1 = gx[i01] + su * (gx[i11] - gx[i01]) + du * (d - c);
    const dy0 = gy[i00] + su * (gy[i10] - gy[i00]);
    const dy1 = gy[i01] + su * (gy[i11] - gy[i01]);
    out[0] = nx0 + sv * (nx1 - nx0);
    out[1] = (dx0 + sv * (dx1 - dx0)) * lattice;
    out[2] = (dy0 + sv * (dy1 - dy0) + dv * (nx1 - nx0)) * lattice;
  };
}
function makeSandDetail() {
  let seed = 90210;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const RELIEF = [8, 16, 32, 64, 128];
  const PATCH = [2, 4, 8, 16];
  const N = DETAIL * DETAIL;
  const raw = new Float32Array(N * 4);
  const out = [0, 0, 0];
  const accumulate = (lattices, write) => {
    for (const lattice of lattices) {
      const oct = perlinOctave(lattice, rand);
      const amp = 1 / lattice;
      for (let y = 0; y < DETAIL; y++) {
        const v = y / DETAIL;
        for (let x = 0; x < DETAIL; x++) {
          oct(x / DETAIL, v, out);
          write((y * DETAIL + x) * 4, amp, out);
        }
      }
    }
  };
  accumulate(RELIEF, (i, amp, o) => {
    raw[i] += o[1] * amp;
    raw[i + 1] += o[2] * amp;
    raw[i + 2] += o[0] * amp;
  });
  accumulate(PATCH, (i, amp, o) => {
    raw[i + 3] += o[0] * amp;
  });
  let sum2 = 0, hMin = Infinity, hMax = -Infinity, pMin = Infinity, pMax = -Infinity;
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    sum2 += raw[k] * raw[k] + raw[k + 1] * raw[k + 1];
    if (raw[k + 2] < hMin) hMin = raw[k + 2];
    if (raw[k + 2] > hMax) hMax = raw[k + 2];
    if (raw[k + 3] < pMin) pMin = raw[k + 3];
    if (raw[k + 3] > pMax) pMax = raw[k + 3];
  }
  const dScale = 1 / (3 * Math.sqrt(sum2 / (2 * N)));
  const hScale = 1 / Math.max(1e-6, hMax - hMin);
  const pScale = 1 / Math.max(1e-6, pMax - pMin);
  const toHalf = THREE.DataUtils.toHalfFloat;
  const data = new Uint16Array(N * 4);
  const clamp1 = (v) => v < -1 ? -1 : v > 1 ? 1 : v;
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    data[k] = toHalf(clamp1(raw[k] * dScale));
    data[k + 1] = toHalf(clamp1(raw[k + 1] * dScale));
    data[k + 2] = toHalf((raw[k + 2] - hMin) * hScale);
    data[k + 3] = toHalf((raw[k + 3] - pMin) * pScale);
  }
  const tex = new THREE.DataTexture(data, DETAIL, DETAIL, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

// .tmp/extract/entries/ShorelineModel.js
function createShorelineModel(params = {}) {
  const detailTexture = params.detailTexture ?? makeSandDetail();
  const time = params.time ?? 0;
  const shore = makeShore(detailTexture);
  shore.timeU.value = time;
  return { ...shore, detailTexture, update(t) {
    shore.timeU.value = t;
  } };
}
export {
  createShorelineModel
};
