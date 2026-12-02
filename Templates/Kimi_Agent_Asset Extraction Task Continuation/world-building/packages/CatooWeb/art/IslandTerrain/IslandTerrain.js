/**
 * IslandTerrain — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/IslandTerrain.js
import * as THREE7 from "three/webgpu";

// output/app/world/island.js
import * as THREE6 from "three/webgpu";
import {
  Fn as Fn5,
  texture as texture5,
  uniform as uniform4,
  varying as varying2,
  float as float6,
  vec2 as vec26,
  vec3 as vec35,
  positionGeometry as positionGeometry2,
  positionWorld as positionWorld2,
  cameraPosition as cameraPosition3,
  normalize as normalize4,
  dot as dot5,
  mix as mix5,
  smoothstep as smoothstep5,
  length as length6,
  max as max6,
  min as min4,
  abs as abs3,
  clamp as clamp4,
  sin as sin4,
  floor as floor4,
  pow as pow5,
  reflect,
  exp as exp3
} from "three/tsl";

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

// output/app/world/erosion.js
import * as THREE2 from "three/webgpu";
import {
  Fn as Fn2,
  If,
  Loop,
  Return,
  instancedArray,
  instanceIndex,
  texture as texture2,
  textureStore,
  uvec2,
  float as float2,
  vec2 as vec22,
  vec4 as vec42,
  clamp,
  length as length2,
  min,
  max as max2,
  smoothstep as smoothstep2
} from "three/tsl";
var DT = 0.03;
var RAIN = 0.012;
var EVAP = 0.02;
var KC = 0.6;
var KS = 0.3;
var KD = 0.5;
var G = 9.81;
var THERMAL_RATE = 0.15;
var MAX_VEL = 6;
var MAX_ERODE = 0.06;
var MAX_DEPOSIT = 0.1;
async function runErosion(renderer, heightIn, hardnessIn, opts) {
  const { res, texel, iters } = opts;
  const N = res * res;
  const hA = instancedArray(N, "float");
  const hB = instancedArray(N, "float");
  const wA = instancedArray(N, "float");
  const wB = instancedArray(N, "float");
  const sA = instancedArray(N, "float");
  const sB = instancedArray(N, "float");
  const sTmp = instancedArray(N, "float");
  const flux = instancedArray(N, "vec4");
  const vel = instancedArray(N, "vec2");
  const depo = instancedArray(N, "float");
  const hard = instancedArray(N, "float");
  hA.value.array.set(heightIn);
  hard.value.array.set(hardnessIn);
  const kernel = (body) => Fn2(() => {
    If(instanceIndex.greaterThanEqual(N), () => {
      Return();
    });
    body();
  })().compute(N);
  const cell = () => {
    const i = instanceIndex.toInt();
    return { x: i.mod(res), y: i.div(res), i };
  };
  const at = (x, y, ox, oy) => {
    const cx = clamp(float2(x).add(ox), 0, res - 1).toInt();
    const cy = clamp(float2(y).add(oy), 0, res - 1).toInt();
    return cy.mul(res).add(cx);
  };
  const isBorder = (x, y) => float2(x).lessThan(1).or(float2(x).greaterThan(res - 2)).or(float2(y).lessThan(1)).or(float2(y).greaterThan(res - 2));
  const makeHydraulic = (wSrc, sSrc, wDst, sDst) => {
    const fluxK = kernel(() => {
      const { x, y, i } = cell();
      const head = hA.element(i).add(wSrc.element(i)).toVar();
      const headOf = (ox, oy) => {
        const j = at(x, y, ox, oy);
        return hA.element(j).add(wSrc.element(j));
      };
      const fOld = flux.element(i).toVar();
      const k = float2(DT * G / texel);
      const f = vec42(
        max2(0, fOld.x.add(head.sub(headOf(-1, 0)).mul(k))),
        max2(0, fOld.y.add(head.sub(headOf(1, 0)).mul(k))),
        max2(0, fOld.z.add(head.sub(headOf(0, -1)).mul(k))),
        max2(0, fOld.w.add(head.sub(headOf(0, 1)).mul(k)))
      ).toVar();
      const total = f.x.add(f.y).add(f.z).add(f.w).max(1e-6);
      flux.element(i).assign(f.mul(min(1, wSrc.element(i).div(total.mul(DT)))));
    });
    const waterK = kernel(() => {
      const { x, y, i } = cell();
      const f = flux.element(i).toVar();
      const fL = flux.element(at(x, y, -1, 0)).toVar();
      const fR = flux.element(at(x, y, 1, 0)).toVar();
      const fD = flux.element(at(x, y, 0, -1)).toVar();
      const fU = flux.element(at(x, y, 0, 1)).toVar();
      const inflow = fL.y.add(fR.x).add(fD.w).add(fU.z);
      const outflow = f.x.add(f.y).add(f.z).add(f.w);
      const w0 = wSrc.element(i).toVar();
      const w1 = max2(0, w0.add(inflow.sub(outflow).mul(DT))).toVar();
      const w2 = w1.mul(1 - EVAP * DT).add(RAIN * DT).toVar();
      If(isBorder(x, y), () => {
        w2.assign(0);
      });
      wDst.element(i).assign(w2);
      const wAvg = w0.add(w1).mul(0.5).max(1e-4);
      const v = vec22(
        fL.y.sub(f.x).add(f.y).sub(fR.x).mul(0.5).div(wAvg.mul(texel)),
        fD.w.sub(f.z).add(f.w).sub(fU.z).mul(0.5).div(wAvg.mul(texel))
      ).toVar();
      const speed = v.length().max(1e-5);
      vel.element(i).assign(v.mul(min(1, float2(MAX_VEL).div(speed))));
    });
    const erodeK = kernel(() => {
      const { x, y, i } = cell();
      const h0 = hA.element(i).toVar();
      const grad = vec22(
        hA.element(at(x, y, 1, 0)).sub(hA.element(at(x, y, -1, 0))),
        hA.element(at(x, y, 0, 1)).sub(hA.element(at(x, y, 0, -1)))
      ).div(2 * texel);
      const slope = grad.length();
      const sinA = slope.div(slope.mul(slope).add(1).sqrt()).max(0.012);
      const shallowFade = clamp(wDst.element(i).mul(4), 0, 1);
      const cap = float2(KC).mul(sinA).mul(vel.element(i).length()).mul(shallowFade).toVar();
      const s0 = sSrc.element(i).toVar();
      const soft = float2(1).sub(hard.element(i).mul(0.92));
      const cut = min(MAX_ERODE, max2(0, cap.sub(s0)).mul(KS * DT).mul(soft));
      const lay = min(MAX_DEPOSIT, max2(0, s0.sub(cap)).mul(KD * DT));
      hB.element(i).assign(h0.add(lay).sub(cut));
      sTmp.element(i).assign(s0.add(cut).sub(lay));
      depo.element(i).assign(depo.element(i).add(lay));
    });
    const advectK = kernel(() => {
      const { x, y, i } = cell();
      const back = vec22(float2(x), float2(y)).sub(vel.element(i).mul(DT / texel));
      const bx = clamp(back.x, 0, res - 1);
      const by = clamp(back.y, 0, res - 1);
      const x0f = bx.floor(), y0f = by.floor();
      const fx = bx.sub(x0f), fy = by.sub(y0f);
      const x0 = x0f.toInt(), y0 = y0f.toInt();
      const x1 = min(x0f.add(1), res - 1).toInt();
      const y1 = min(y0f.add(1), res - 1).toInt();
      const s00 = sTmp.element(y0.mul(res).add(x0));
      const s10 = sTmp.element(y0.mul(res).add(x1));
      const s01 = sTmp.element(y1.mul(res).add(x0));
      const s11 = sTmp.element(y1.mul(res).add(x1));
      const top = s00.mul(fx.oneMinus()).add(s10.mul(fx));
      const bot = s01.mul(fx.oneMinus()).add(s11.mul(fx));
      sDst.element(i).assign(top.mul(fy.oneMinus()).add(bot.mul(fy)));
    });
    return [fluxK, waterK, erodeK, advectK];
  };
  const thermalK = kernel(() => {
    const { x, y, i } = cell();
    const h0 = hB.element(i).toVar();
    const hard0 = hard.element(i).toVar();
    const talus0 = float2(0.55).add(hard0.mul(hard0).mul(2.6));
    const rate0 = float2(1).sub(hard0).pow(1.5).mul(THERMAL_RATE * DT * texel);
    const net = float2(0).toVar();
    const offs = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]];
    for (const [ox, oy] of offs) {
      const dist = texel * Math.hypot(ox, oy);
      const j = at(x, y, ox, oy);
      const hn = hB.element(j);
      const hardN = hard.element(j);
      const talusN = float2(0.55).add(hardN.mul(hardN).mul(2.6));
      const rateN = float2(1).sub(hardN).pow(1.5).mul(THERMAL_RATE * DT * texel);
      net.addAssign(max2(0, hn.sub(h0).div(dist).sub(talusN)).mul(rateN));
      net.subAssign(max2(0, h0.sub(hn).div(dist).sub(talus0)).mul(rate0));
    }
    hA.element(i).assign(h0.add(clamp(net, -0.22, 0.22)));
  });
  const even = makeHydraulic(wA, sA, wB, sB);
  const odd = makeHydraulic(wB, sB, wA, sA);
  const BATCH = 10;
  let done = 0;
  while (done < iters) {
    const nodes = [];
    const n = Math.min(BATCH, iters - done);
    for (let k = 0; k < n; k++) nodes.push(...(done + k) % 2 === 0 ? even : odd, thermalK);
    await renderer.computeAsync(nodes);
    done += n;
  }
  const finalW = iters % 2 === 1 ? wB : wA;
  const [hOut, wOut, dOut] = await Promise.all([
    renderer.getArrayBufferAsync(hA.value),
    renderer.getArrayBufferAsync(finalW.value),
    renderer.getArrayBufferAsync(depo.value)
  ]);
  return {
    height: new Float32Array(hOut, 0, N),
    water: new Float32Array(wOut, 0, N),
    sediment: new Float32Array(dOut, 0, N)
  };
}
function makeSunShadow(heightTex, res, worldScale, sunDirU) {
  const tex = new THREE2.StorageTexture(res, res);
  tex.format = THREE2.RGBAFormat;
  tex.type = THREE2.HalfFloatType;
  tex.wrapS = tex.wrapT = THREE2.RepeatWrapping;
  tex.magFilter = tex.minFilter = THREE2.LinearFilter;
  tex.generateMipmaps = false;
  const STEPS = 56;
  const GROWTH = 1.075;
  const START = 2.5;
  const kernel = Fn2(() => {
    const x = instanceIndex.mod(res);
    const y = instanceIndex.div(res);
    const uv = vec22(float2(x).add(0.5).div(res), float2(y).add(0.5).div(res)).toVar();
    const h0 = texture2(heightTex, uv).level(0).x.toVar();
    const sd = sunDirU;
    const hLen = max2(length2(vec22(sd.x, sd.z)), 1e-3).toVar();
    const bearing = vec22(sd.x, sd.z).div(hLen).toVar();
    const climb = max2(sd.y, 9e-3).div(hLen).toVar();
    const t = float2(START).toVar();
    const step2 = float2(START).toVar();
    const horizon = float2(-10).toVar();
    Loop(STEPS, () => {
      const p = uv.add(bearing.mul(t.div(worldScale)));
      const hs = texture2(heightTex, p).level(0).x;
      horizon.assign(max2(horizon, hs.sub(h0).div(t)));
      step2.mulAssign(GROWTH);
      t.addAssign(step2);
    });
    const lit = float2(1).sub(smoothstep2(climb.add(0.012), climb.add(0.062), horizon));
    textureStore(tex, uvec2(x, y), vec42(lit, 0, 0, 1)).toStack();
  })().compute(res * res);
  let lastX = 9, lastY = 9, lastZ = 9;
  function update(renderer, force = false) {
    const s = sunDirU.value;
    if (!force && Math.abs(s.x - lastX) + Math.abs(s.y - lastY) + Math.abs(s.z - lastZ) < 9e-3) return;
    lastX = s.x;
    lastY = s.y;
    lastZ = s.z;
    renderer.compute(kernel);
  }
  return { tex, update };
}

// output/app/world/sand.js
import * as THREE3 from "three/webgpu";
import {
  texture as texture3,
  float as float3,
  vec2 as vec23,
  vec3 as vec32,
  normalize as normalize2,
  dot as dot2,
  mix as mix2,
  smoothstep as smoothstep3,
  max as max3,
  length as length3,
  sin,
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
  const toHalf = THREE3.DataUtils.toHalfFloat;
  const data = new Uint16Array(N * 4);
  const clamp1 = (v) => v < -1 ? -1 : v > 1 ? 1 : v;
  for (let i = 0; i < N; i++) {
    const k = i * 4;
    data[k] = toHalf(clamp1(raw[k] * dScale));
    data[k + 1] = toHalf(clamp1(raw[k + 1] * dScale));
    data[k + 2] = toHalf((raw[k + 2] - hMin) * hScale);
    data[k + 3] = toHalf((raw[k + 3] - pMin) * pScale);
  }
  const tex = new THREE3.DataTexture(data, DETAIL, DETAIL, THREE3.RGBAFormat, THREE3.HalfFloatType);
  tex.wrapS = tex.wrapT = THREE3.RepeatWrapping;
  tex.magFilter = THREE3.LinearFilter;
  tex.minFilter = THREE3.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}
var srgb = (r, g, b) => {
  const c = new THREE3.Color().setRGB(r, g, b, THREE3.SRGBColorSpace);
  return vec32(c.r, c.g, c.b);
};
var P_FINE = 0.55;
var P_MID = 9;
var P_PATCH = 67;
var A_MID = 0.61;
var A_PATCH = -0.29;
var rot = (p, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return vec23(p.x.mul(c).sub(p.y.mul(s)), p.x.mul(s).add(p.y.mul(c)));
};
var unrot = (d, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return vec23(d.x.mul(c).add(d.y.mul(s)), d.y.mul(c).sub(d.x.mul(s)));
};
var crest = (p) => sin(p).abs().oneMinus().pow(1.5).sub(0.27);
function beachSurface(ctx) {
  const { detail, xz, h, dS, wetness, shoreDir, dCam, N } = ctx;
  const dF = texture3(detail, xz.div(P_FINE)).toVar();
  const dM = texture3(detail, rot(xz, A_MID).div(P_MID)).toVar();
  const dP = texture3(detail, rot(xz, A_PATCH).div(P_PATCH)).toVar();
  const onSand = smoothstep3(3.4, 0.9, h).mul(wetness.mul(wetness).mul(0.85).oneMinus()).toVar();
  const ridge = crest(dS.mul(0.48).add(dP.z.sub(0.5).mul(4.4))).mul(smoothstep3(220, 40, dCam).mul(0.1).mul(onSand)).toVar();
  const windDir = vec23(0.8, 0.6);
  const combMask = smoothstep3(0.28, 0.6, dP.w).toVar();
  const comb = crest(dot2(xz, windDir).mul(24).add(dM.z.sub(0.5).mul(5.2)).add(dP.z.sub(0.5).mul(3))).mul(smoothstep3(48, 6, dCam).mul(0.105).mul(onSand).mul(combMask)).toVar();
  const clump = dM.w.mul(0.9).add(0.55).toVar();
  const gradF = vec23(dF.x, dF.y).mul(clump.mul(0.24));
  const gradM = unrot(vec23(dM.x, dM.y), A_MID).mul(0.17);
  const relief = gradF.add(gradM).mul(onSand.mul(0.75).add(0.25)).toVar();
  const sandN = normalize2(N.add(vec32(relief.x, 0, relief.y)).add(vec32(shoreDir.x, 0, shoreDir.y).mul(ridge)).add(vec32(windDir.x, 0, windDir.y).mul(comb))).toVar();
  const quartz = srgb(0.78, 0.715, 0.595);
  const dark = srgb(0.44, 0.36, 0.26);
  const shellW = srgb(0.94, 0.91, 0.84);
  const heavies = dP.z.mul(0.55).add(dM.z.mul(0.45)).toVar();
  const sandDry = mix2(quartz, dark, smoothstep3(0.34, 0.9, heavies).mul(0.32)).toVar();
  sandDry.mulAssign(dF.z.sub(0.5).mul(clump.mul(0.17)).add(1));
  sandDry.mulAssign(dM.z.sub(0.5).mul(0.24).add(1));
  const GS = 26;
  const gCell = floor(xz.mul(GS)).toVar();
  const gFrac = fract(xz.mul(GS)).toVar();
  const gHash = (o) => fract(sin(dot2(gCell.add(o), vec23(127.1, 311.7))).mul(43758.5453));
  const g1 = gHash(0).toVar(), g2 = gHash(5.3).toVar(), grain = gHash(11.7).toVar();
  const gD = length3(gFrac.sub(vec23(g1, g2).mul(0.66).add(0.17))).toVar();
  const shell = smoothstep3(0.34, 0.12, gD).mul(smoothstep3(0.9, 0.98, grain)).mul(smoothstep3(30, 4, dCam)).toVar();
  const drowned = smoothstep3(0.05, -0.5, h).toVar();
  sandDry.assign(mix2(sandDry, shellW, shell.mul(mix2(float3(0.5), float3(0.12), drowned))));
  const albedo = pow2(sandDry, vec32(wetness.add(1))).mul(wetness.mul(0.05).oneMinus()).mul(smoothstep3(0.5, 0.15, gD).mul(0.09).mul(smoothstep3(90, 10, dCam)).add(0.965)).mul(ridge.add(comb).mul(0.8).add(1)).toVar();
  const roughness = mix2(
    mix2(float3(0.95), float3(0.09), pow2(wetness, float3(0.65))),
    float3(0.62),
    drowned
  ).toVar();
  const facetN = normalize2(sandN.add(
    vec32(g1.sub(0.5), 0, g2.sub(0.5)).mul(0.9)
  )).toVar();
  const facetMask = smoothstep3(0.42, 0.16, gD).mul(wetness.oneMinus()).mul(smoothstep3(90, 12, dCam)).toVar();
  return { albedo, N: sandN, roughness, facetN, facetMask };
}

// output/app/sky/atmosphere.js
import * as THREE5 from "three/webgpu";

// output/app/sky/aurora.js
import * as THREE4 from "three/webgpu";
import {
  Fn as Fn3,
  If as If2,
  Loop as Loop2,
  uniform as uniform2,
  instanceIndex as instanceIndex2,
  textureStore as textureStore2,
  uvec2 as uvec22,
  float as float4,
  int,
  vec2 as vec24,
  vec3 as vec33,
  vec4 as vec43,
  dot as dot3,
  cos,
  sin as sin2,
  sign,
  floor as floor2,
  fract as fract2,
  abs,
  min as min2,
  max as max4,
  mix as mix3,
  clamp as clamp2,
  pow as pow3,
  length as length4,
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
var hash1 = /* @__PURE__ */ Fn3(([v]) => {
  const p = fract2(vec33(v, v, v).mul(0.1031)).toVar();
  p.addAssign(dot3(p, p.yzx.add(19.19)));
  return fract2(p.x.add(p.y).mul(p.z));
});
var hash3 = /* @__PURE__ */ Fn3(([v]) => {
  const p = fract2(v.mul(vec33(0.1031, 0.103, 0.0973))).toVar();
  p.addAssign(dot3(p, p.yxz.add(33.33)));
  return fract2(p.xxy.add(p.yxx).mul(p.zyx)).x;
});
var valueNoise3 = /* @__PURE__ */ Fn3(([c]) => {
  const g = floor2(c).toVar();
  const f = fract2(c).toVar();
  f.assign(f.mul(f).mul(float4(3).sub(f.mul(2))));
  const n = (dx, dy, dz) => hash3(g.add(vec33(dx, dy, dz)));
  return mix3(
    mix3(mix3(n(0, 0, 0), n(1, 0, 0), f.x), mix3(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix3(mix3(n(0, 0, 1), n(1, 0, 1), f.x), mix3(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});
var pickGradient = /* @__PURE__ */ Fn3(([h, posVal]) => {
  const even = mod(floor2(h.mul(1e4)), 2).lessThan(0.5);
  return posVal.mul(even.select(float4(1), float4(-1)));
});
var lineNoise = /* @__PURE__ */ Fn3(([pt]) => {
  const i = floor2(pt).toVar();
  const f = pt.sub(i).toVar();
  const w = f.mul(f).mul(f).mul(f.mul(f.mul(6).sub(15)).add(10));
  return mix3(pickGradient(hash1(i), f), pickGradient(hash1(i.add(1)), f.sub(1)), w).mul(2);
});
var fractalVolume = /* @__PURE__ */ Fn3(([p]) => {
  const accum = float4(0).toVar();
  const weightSum = float4(0).toVar();
  const w = float4(1).toVar();
  const freq = float4(1).toVar();
  Loop2({ start: 0, end: 3, type: "int" }, () => {
    accum.addAssign(float4(1).sub(valueNoise3(p.mul(freq))).mul(w));
    weightSum.addAssign(w);
    w.mulAssign(0.5);
    freq.mulAssign(2);
  });
  return clamp2(accum.div(weightSum), 0, 1);
});
function makeAurora(config3 = {}) {
  const preset = { ...AURORA_PRESET, ...config3 };
  const u = {
    time: uniform2(0),
    speed: uniform2(preset.speed),
    seed: uniform2(preset.seed),
    gain: uniform2(preset.intensity),
    colorBase: uniform2(new THREE4.Color(preset.colorBase)),
    colorHigh: uniform2(new THREE4.Color(preset.colorHigh)),
    // 极光露出多少。由外部驱动：「夜」的定义归天空所有，
    // 这个模块不该有第二种意见。
    level: uniform2(0)
  };
  const lut = new THREE4.StorageTexture(LUT_W, LUT_H);
  lut.format = THREE4.RGBAFormat;
  lut.type = THREE4.HalfFloatType;
  lut.wrapS = THREE4.RepeatWrapping;
  lut.wrapT = THREE4.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE4.LinearFilter;
  lut.generateMipmaps = false;
  const warp = /* @__PURE__ */ Fn3(([p, t]) => {
    const nh = p.y.sub(Y_BOTTOM).div(DEPTH);
    const w = vec33(p.x, t.mul(2), p.z.mul(0.225).add(t.mul(0.5))).mul(0.04).toVar();
    w.x.addAssign(u.seed.mul(17.3));
    w.z.addAssign(u.seed.mul(29.1));
    w.x.addAssign(nh.mul(0.3).add(cos(p.z.mul(5e-3)).mul(5.5)));
    w.x.addAssign(lineNoise(p.z.mul(0.1).add(t.mul(2))).mul(0.02));
    return w;
  });
  const density = /* @__PURE__ */ Fn3(([p]) => {
    const t = u.time.mul(u.speed).toVar();
    const sp = warp(p, t).toVar();
    const base = fractalVolume(sp).toVar();
    const sq = vec33(base, p.y.sub(Y_BOTTOM), base).mul(vec33(1, 6e-3, 1)).toVar();
    sq.y.addAssign(0.48);
    sq.y.addAssign(lineNoise(t.add(sp.z)).mul(0.015));
    sq.y.addAssign(lineNoise(t.mul(-2).add(sp.z)).mul(0.015));
    const thickness = pow3(float4(0.55).div(max4(length4(sq), 1e-7)), 12).mul(cos(sp.x.mul(0.13)));
    return max4(thickness, 0);
  });
  const march = /* @__PURE__ */ Fn3(([dir, jitter]) => {
    const origin = vec33(0, 10, 0).add(dir.mul(10)).toVar();
    const inv = vec33(1).div(dir).toVar();
    const tA = vec33(LOW[0], LOW[1], LOW[2]).sub(origin).mul(inv).toVar();
    const tB = vec33(HIGH[0], HIGH[1], HIGH[2]).sub(origin).mul(inv).toVar();
    const tmin = min2(tA, tB).toVar();
    const tmax = max4(tA, tB).toVar();
    const near = max4(max4(tmin.x, tmin.y), tmin.z).toVar();
    const far = min2(min2(tmax.x, tmax.y), tmax.z).toVar();
    const out = vec33(0).toVar();
    If2(near.greaterThan(0).and(near.lessThan(far)), () => {
      const stepLength = far.sub(near).div(preset.steps).toVar();
      const travel = near.add(stepLength.mul(jitter).mul(0.25)).toVar();
      Loop2({ start: 0, end: preset.steps, type: "int" }, () => {
        const p = origin.add(dir.mul(travel)).toVar();
        const d = density(p).toVar();
        const heightRatio = p.y.sub(Y_BOTTOM).div(DEPTH);
        out.addAssign(mix3(u.colorBase, u.colorHigh, heightRatio).mul(d).mul(stepLength));
        travel.addAssign(stepLength);
      });
    });
    return out.mul(0.05).mul(u.gain);
  });
  const bake = /* @__PURE__ */ Fn3(() => {
    const x = instanceIndex2.mod(LUT_W);
    const y = instanceIndex2.div(LUT_W);
    const az = float4(x).add(0.5).div(LUT_W).sub(0.5).mul(2 * PI);
    const s = float4(y).add(0.5).div(LUT_H).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign(s)).mul(PI / 2);
    const ce = cos(el);
    const dir = vec33(ce.mul(cos(az)), sin2(el), ce.mul(sin2(az)));
    const jitter = hash3(vec33(float4(x), float4(y), u.time.mul(13)));
    textureStore2(lut, uvec22(x, y), vec43(march(dir, jitter), 1)).toStack();
  })().compute(LUT_W * LUT_H);
  return { lut, bake, uniforms: u, LUT_W, LUT_H };
}

// output/app/sky/atmosphere.js
import {
  Fn as Fn4,
  If as If3,
  Loop as Loop3,
  uniform as uniform3,
  texture as texture4,
  textureStore as textureStore3,
  instanceIndex as instanceIndex3,
  uvec2 as uvec23,
  cameraPosition as cameraPosition2,
  float as float5,
  vec2 as vec25,
  vec3 as vec34,
  vec4 as vec44,
  normalize as normalize3,
  dot as dot4,
  cross,
  pow as pow4,
  exp as exp2,
  acos,
  asin,
  atan,
  cos as cos2,
  sin as sin3,
  sqrt,
  floor as floor3,
  fract as fract3,
  sign as sign2,
  step,
  mix as mix4,
  max as max5,
  min as min3,
  clamp as clamp3,
  smoothstep as smoothstep4,
  abs as abs2,
  length as length5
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
var AQUATIC_EXTINCTION = /* @__PURE__ */ vec34(0.115, 0.028, 0.016);
function celestialDir(hour, maxElevationDeg, out) {
  const el = maxElevationDeg * PI2 / 180 * Math.sin((hour - 6) / 12 * PI2);
  const az = (90 + (hour - 6) * 15) * PI2 / 180;
  return out.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
}
function makeAtmosphere(config3) {
  const cloudsCfg = config3.clouds || { coverage: 0.38, scale: 1, speed: 1, opacity: 0.9 };
  const skyCfg = config3.sky || {};
  const sunIntensity = skyCfg.intensity !== void 0 ? skyCfg.intensity : 20;
  const hazeCfg = skyCfg.haze !== void 0 ? skyCfg.haze : 1;
  const u = {
    sunDir: uniform3(new THREE5.Vector3(0, 0.3, 1).normalize()),
    moonDir: uniform3(new THREE5.Vector3(0, -0.4, -1).normalize()),
    betaR: uniform3(new THREE5.Vector3(...BETA_R).multiplyScalar(config3.atmosphere.rayleigh)),
    betaM: uniform3(BETA_M),
    mieG: uniform3(config3.atmosphere.mieDirectionalG),
    sunI: uniform3(sunIntensity),
    multiScatter: uniform3(skyCfg.multiScatter !== void 0 ? skyCfg.multiScatter : 0.6),
    // 地面处的日路透射率，每帧在 CPU 上积分：
    // 直射阳光的颜色，也是日盘本身的颜色
    sunColor: uniform3(new THREE5.Color(1, 1, 1)),
    sunCosR: uniform3(Math.cos((config3.sun.discRadius || 0.9) * PI2 / 180)),
    moonCosR: uniform3(Math.cos(config3.moon.angularRadius * PI2 / 180)),
    moonBrightness: uniform3(config3.moon.brightness),
    moonColor: uniform3(new THREE5.Color().setRGB(...config3.moon.tint, THREE5.SRGBColorSpace)),
    moonLevel: uniform3(0),
    // 照亮比例 × 高度淡出
    starThreshold: uniform3(config3.stars.density),
    starBrightness: uniform3(config3.stars.brightness),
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
  const aurora = makeAurora(config3.aurora);
  const lut = new THREE5.StorageTexture(LUT_W2, LUT_H2);
  lut.format = THREE5.RGBAFormat;
  lut.type = THREE5.HalfFloatType;
  lut.wrapS = THREE5.RepeatWrapping;
  lut.wrapT = THREE5.ClampToEdgeWrapping;
  lut.magFilter = lut.minFilter = THREE5.LinearFilter;
  lut.generateMipmaps = false;
  const dirToUV = /* @__PURE__ */ Fn4(([dir]) => {
    const az = atan(dir.z, dir.x);
    const el = asin(clamp3(dir.y, -1, 1));
    const s = sqrt(abs2(el).div(PI2 / 2)).mul(sign2(el));
    return vec25(az.div(2 * PI2).add(0.5), s.mul(0.5).add(0.5));
  });
  const rsi = (r0, rd, radius) => {
    const b = dot4(rd, r0).mul(2);
    const c = dot4(r0, r0).sub(radius * radius);
    const disc = b.mul(b).sub(c.mul(4)).toVar();
    const q = sqrt(max5(disc, 0));
    return { disc, t0: b.negate().sub(q).mul(0.5), t1: b.negate().add(q).mul(0.5) };
  };
  const scatter = /* @__PURE__ */ Fn4(([rayDir]) => {
    const r = normalize3(rayDir).toVar();
    const r0 = vec34(0, R_PLANET + EYE_ALT, 0);
    const sun = u.sunDir;
    const air = rsi(r0, r, R_ATMOS);
    const tEnd = air.t1.toVar();
    const ground = rsi(r0, r, R_PLANET);
    const gHit = step(0, ground.disc).mul(step(0, ground.t0));
    tEnd.assign(mix4(tEnd, min3(tEnd, max5(ground.t0, 0)), gHit));
    const iStep = tEnd.div(I_STEPS).toVar();
    const totalR = vec34(0).toVar();
    const totalM = vec34(0).toVar();
    const odR = float5(0).toVar();
    const odM = float5(0).toVar();
    const t = iStep.mul(0.5).toVar();
    Loop3(I_STEPS, () => {
      const p = r0.add(r.mul(t)).toVar();
      const h = length5(p).sub(R_PLANET);
      const dR = exp2(h.div(-H_RAYLEIGH)).mul(iStep).toVar();
      const dM = exp2(h.div(-H_MIE)).mul(iStep).toVar();
      odR.addAssign(dR);
      odM.addAssign(dM);
      const jStep = rsi(p, sun, R_ATMOS).t1.div(J_STEPS).toVar();
      const jodR = float5(0).toVar();
      const jodM = float5(0).toVar();
      const tj = jStep.mul(0.5).toVar();
      Loop3(J_STEPS, () => {
        const hj = length5(p.add(sun.mul(tj))).sub(R_PLANET);
        jodR.addAssign(exp2(hj.div(-H_RAYLEIGH)).mul(jStep));
        jodM.addAssign(exp2(hj.div(-H_MIE)).mul(jStep));
        tj.addAssign(jStep);
      });
      const proj = dot4(p, sun);
      const perp = length5(p.sub(sun.mul(proj)));
      const lit = mix4(
        float5(1),
        smoothstep4(R_PLANET * 0.9986, R_PLANET * 1.0022, perp),
        step(proj, 0)
      );
      const attn = exp2(u.betaR.mul(odR.add(jodR)).add(u.betaM.mul(odM.add(jodM))).negate()).mul(lit);
      totalR.addAssign(dR.mul(attn));
      totalM.addAssign(dM.mul(attn));
      t.addAssign(iStep);
    });
    const mu = dot4(r, sun).toVar();
    const mumu = mu.mul(mu);
    const g = u.mieG;
    const gg = g.mul(g);
    const pR = float5(3 / (16 * PI2)).mul(mumu.add(1));
    const pM = float5(3 / (8 * PI2)).mul(float5(1).sub(gg).mul(mumu.add(1))).div(pow4(float5(1).add(gg).sub(mu.mul(g).mul(2)), 1.5).mul(gg.add(2)));
    const iso = u.betaR.mul(totalR).add(u.betaM.mul(totalM)).mul(u.multiScatter.div(4 * PI2));
    return u.sunI.mul(u.betaR.mul(totalR).mul(pR).add(u.betaM.mul(totalM).mul(pM)).add(iso));
  });
  const bake = Fn4(() => {
    const x = instanceIndex3.mod(LUT_W2);
    const y = instanceIndex3.div(LUT_W2);
    const az = float5(x).add(0.5).div(LUT_W2).sub(0.5).mul(2 * PI2);
    const s = float5(y).add(0.5).div(LUT_H2).sub(0.5).mul(2).toVar();
    const el = s.mul(s).mul(sign2(s)).mul(PI2 / 2);
    const ce = cos2(el);
    const dir = vec34(ce.mul(cos2(az)), sin3(el), ce.mul(sin3(az)));
    textureStore3(lut, uvec23(x, y), vec44(scatter(dir), 1)).toStack();
  })().compute(LUT_W2 * LUT_H2);
  const hash32 = /* @__PURE__ */ Fn4(([p]) => fract3(sin3(dot4(p, vec34(12.9898, 78.233, 37.719))).mul(43758.5453123)));
  const hash2 = /* @__PURE__ */ Fn4(([p]) => fract3(sin3(dot4(p, vec25(127.1, 311.7))).mul(43758.5453123)));
  const noise2 = /* @__PURE__ */ Fn4(([p]) => {
    const i = floor3(p);
    const f = fract3(p);
    const ff = f.mul(f).mul(float5(3).sub(f.mul(2)));
    const a = hash2(i);
    const b = hash2(i.add(vec25(1, 0)));
    const c = hash2(i.add(vec25(0, 1)));
    const d = hash2(i.add(vec25(1, 1)));
    return mix4(mix4(a, b, ff.x), mix4(c, d, ff.x), ff.y);
  });
  const fbm = /* @__PURE__ */ Fn4(([p0]) => {
    const p = p0.toVar();
    const f = float5(0).toVar();
    const rot2 = (q, s) => vec25(q.x.mul(0.8).sub(q.y.mul(0.6)), q.x.mul(0.6).add(q.y.mul(0.8))).mul(s);
    f.addAssign(noise2(p).mul(0.5));
    p.assign(rot2(p, 2.02));
    f.addAssign(noise2(p).mul(0.25));
    p.assign(rot2(p, 2.03));
    f.addAssign(noise2(p).mul(0.125));
    p.assign(rot2(p, 2.01));
    f.addAssign(noise2(p).mul(0.0625));
    p.assign(rot2(p, 2.04));
    f.addAssign(noise2(p).mul(0.03125));
    return f.div(0.96875);
  });
  const LAYERS = 4;
  const starHash = /* @__PURE__ */ Fn4(([p]) => {
    const q = fract3(vec34(p.x, p.y, p.x).mul(0.1031)).toVar();
    q.addAssign(dot4(q, vec34(q.y, q.z, q.x).add(33.33)));
    return fract3(q.x.add(q.y).mul(q.z));
  });
  const starNoise = /* @__PURE__ */ Fn4(([p]) => {
    const i = floor3(p);
    const f = fract3(p);
    const ff = f.mul(f).mul(float5(3).sub(f.mul(2)));
    return mix4(
      mix4(starHash(i), starHash(i.add(vec25(1, 0))), ff.x),
      mix4(starHash(i.add(vec25(0, 1))), starHash(i.add(vec25(1, 1))), ff.x),
      ff.y
    );
  });
  const starTint = (t) => mix4(
    mix4(vec34(1, 0.55, 0.28), vec34(1, 0.96, 0.92), clamp3(t.mul(2.2), 0, 1)),
    vec34(0.55, 0.7, 1),
    clamp3(t.mul(2.4).sub(1.4), 0, 1)
  );
  const GAL_N = /* @__PURE__ */ vec34(0.641, 0.451, -0.621);
  const GAL_C = /* @__PURE__ */ vec34(0.179, 0.699, 0.692);
  const GAL_A = /* @__PURE__ */ vec34(0.746, -0.555, 0.367);
  const nightSky = /* @__PURE__ */ Fn4(([dir]) => {
    const ca = cos2(u.starRot), sa = sin3(u.starRot);
    const d = vec34(
      dir.x.mul(ca).add(dir.z.mul(sa)),
      dir.y,
      dir.z.mul(ca).sub(dir.x.mul(sa))
    ).toVar();
    const theta = acos(clamp3(d.y, -1, 1)).toVar();
    const phi = atan(d.z, d.x).toVar();
    const sinT = max5(sin3(theta), 0.04).toVar();
    const lat = asin(clamp3(dot4(d, GAL_N), -1, 1)).toVar();
    const band = exp2(lat.mul(lat).mul(-20)).toVar();
    const col = vec34(0).toVar();
    const dens = u.starThreshold.oneMinus().mul(1 / 0.016).clamp(0, 2).toVar();
    const clump = starNoise(vec25(
      d.x.add(d.y.mul(0.6)),
      d.z.sub(d.y.mul(0.4))
    ).mul(2.4)).mul(0.9).add(0.55).toVar();
    for (let i = 0; i < LAYERS; i++) {
      const s = i / (LAYERS - 1);
      const dim = (0.055 - 0.0475 * s) * PI2;
      const KC2 = 1500 + 1900 * s;
      const KH = 300 + 240 * s;
      const keepP = dens.mul(clump.mul(0.42 + 0.3 * s).add(band.mul(0.12 + 0.34 * s))).clamp(0, 1).toVar();
      const q = vec25(theta.div(dim).add(i * 0.37), phi.div(dim).add(i * 0.91)).toVar();
      const cell = floor3(q);
      const local = fract3(q).sub(0.5).toVar();
      const hx = starHash(cell.add(11 + i * 17.3));
      const hy = starHash(cell.add(vec25(91.7, 43.1)).add(i * 5));
      const hp = starHash(cell.add(vec25(311, 157)).add(i * 3));
      const ht = starHash(cell.add(vec25(57.3, 233.9)).add(i * 7));
      const hm = starHash(cell.add(vec25(613, 71.9)).add(i * 11));
      const dd = local.sub(vec25(hx, hy).sub(0.5).mul(0.94)).toVar();
      const l = length5(vec25(dd.x, dd.y.mul(sinT))).mul(dim);
      const keep = step(hp, sinT).mul(step(ht, keepP));
      const mag = mix4(
        pow4(hm, 5).mul(8.5).add(0.22),
        pow4(hm, 4).mul(0.75).add(0.03),
        s
      );
      const tw = sin3(u.time.mul(hx.mul(3).add(1.4)).add(hp.mul(39))).mul(0.16).add(0.86);
      const shape = exp2(l.mul(-KC2)).add(exp2(l.mul(-KH)).mul(0.055));
      col.addAssign(starTint(hx.mul(hx)).mul(shape.mul(mag).mul(tw).mul(keep)));
    }
    col.mulAssign(u.moonLevel.mul(-0.45).add(1));
    const gu = atan(dot4(d, GAL_A), dot4(d, GAL_C)).toVar();
    const gp = vec25(gu, lat).toVar();
    const turn = (q, c, s, k) => vec25(
      q.x.mul(c).sub(q.y.mul(s)),
      q.x.mul(s).add(q.y.mul(c))
    ).mul(k);
    const gw = gp.add(vec25(
      starNoise(turn(gp, 0.8, 0.6, 2.3)),
      starNoise(turn(gp, 0.28, -0.96, 2.6).add(19))
    ).sub(0.5).mul(0.3)).toVar();
    const clouds = starNoise(gw.mul(3.1)).mul(0.5).add(starNoise(turn(gw, 0.62, 0.78, 7.7).add(11)).mul(0.31)).add(starNoise(turn(gw, -0.31, 0.95, 17.3).add(29)).mul(0.19)).toVar();
    const prof = exp2(pow4(lat.mul(5), 2).negate()).toVar();
    const lon = exp2(gu.mul(gu).mul(-0.55)).mul(0.62).add(0.38).toVar();
    const riftY = lat.sub(sin3(gu.mul(1.7)).mul(0.03)).mul(22);
    const rift = exp2(pow4(riftY, 2).negate()).mul(-0.78).add(1).toVar();
    const bulge = exp2(gu.mul(gu).mul(-2.6)).mul(exp2(pow4(lat.mul(8), 2).negate())).toVar();
    const grain = starNoise(turn(gp, 0.71, -0.71, 46).add(7)).mul(0.3).add(0.85);
    const cs = smoothstep4(0.22, 0.84, clouds).toVar();
    const glow = prof.mul(lon).mul(rift).mul(cs.mul(1.55).add(0.14)).mul(0.072).add(bulge.mul(0.17)).mul(grain);
    const dust = mix4(vec34(0.9, 0.68, 0.5), vec34(0.6, 0.72, 1), cs);
    col.addAssign(mix4(dust, vec34(1, 0.86, 0.64), bulge).mul(glow).mul(u.moonLevel.mul(-0.62).add(1)));
    return col;
  });
  const lutAt = /* @__PURE__ */ Fn4(([dir]) => {
    const d = normalize3(dir).toVar();
    return texture4(lut, dirToUV(vec34(d.x, max5(d.y, -0.012), d.z))).level(0).xyz;
  });
  const SKY_KNEE = 0.75;
  const SKY_MAX = 2.4;
  const shoulder = /* @__PURE__ */ Fn4(([c]) => {
    const m = max5(max5(c.x, c.y), c.z).toVar();
    const over = max5(m.sub(SKY_KNEE), 0);
    const soft = min3(m, SKY_KNEE).add(float5(SKY_MAX - SKY_KNEE).mul(float5(1).sub(exp2(over.div(-(SKY_MAX - SKY_KNEE))))));
    return c.mul(soft.div(max5(m, 1e-5)));
  });
  const inscatter = /* @__PURE__ */ Fn4(([dir]) => shoulder(lutAt(dir)));
  const distantSea = /* @__PURE__ */ Fn4(([dir]) => {
    const d = normalize3(dir).toVar();
    const down = max5(d.y.negate(), 1e-4).toVar();
    const range = max5(cameraPosition2.y, 0.5).div(down);
    const seen = exp2(range.div(-26e3));
    const mirror = texture4(lut, dirToUV(vec34(d.x, down, d.z))).level(0).xyz;
    return shoulder(mix4(lutAt(vec34(d.x, 0, d.z)), mirror.mul(0.92), seen));
  });
  const sample = Fn4(([rayDir]) => {
    const dir = normalize3(rayDir).toVar();
    const sunDir = u.sunDir;
    const moonDir = u.moonDir;
    const col = lutAt(dir).toVar();
    const cosS = dot4(dir, sunDir).toVar();
    const cosM = dot4(dir, moonDir).toVar();
    const night = smoothstep4(0.04, -0.14, sunDir.y).toVar();
    const horizonExt = smoothstep4(-0.05, 0.22, dir.y).toVar();
    If3(night.greaterThan(3e-3), () => {
      const glowY = exp2(max5(dir.y, 0).mul(-3));
      col.addAssign(vec34(26e-4, 44e-4, 6e-3).mul(glowY.mul(0.85).add(0.3)).mul(night));
      col.addAssign(nightSky(dir).mul(u.starBrightness).mul(night).mul(horizonExt));
      col.addAssign(texture4(aurora.lut, dirToUV(dir)).rgb.mul(aurora.uniforms.level).mul(night));
      col.addAssign(vec34(0.055, 0.075, 0.13).mul(float5(1).add(cosM.mul(cosM))).mul(pow4(max5(moonDir.y, 0), 0.4)).mul(horizonExt.mul(0.8).add(0.2)).mul(u.moonLevel).mul(night).mul(0.09));
      const cm = max5(cosM, 0).toVar();
      col.addAssign(u.moonColor.mul(pow4(cm, 220).mul(0.9).add(pow4(cm, 26).mul(0.055))).mul(u.moonLevel).mul(night).mul(0.38));
    });
    const alphaM = smoothstep4(u.moonCosR, u.moonCosR.add(12e-5), cosM);
    const t1 = normalize3(cross(moonDir, vec34(0, 1, 0).add(1e-4)));
    const t2 = cross(t1, moonDir);
    const sinR = sqrt(float5(1).sub(u.moonCosR.mul(u.moonCosR)));
    const q = dir.sub(moonDir.mul(cosM));
    const mu = dot4(q, t1).div(sinR);
    const mv = dot4(q, t2).div(sinR);
    const r2 = clamp3(mu.mul(mu).add(mv.mul(mv)), 0, 1);
    const mw = sqrt(float5(1).sub(r2));
    const n = t1.mul(mu).add(t2.mul(mv)).sub(moonDir.mul(mw));
    const lit = max5(dot4(n, sunDir), 0);
    const maria = float5(0.72).add(noise2(vec25(mu, mv).mul(3.1).add(7.3)).mul(0.28)).mul(float5(0.86).add(noise2(vec25(mu, mv).mul(8.7).add(2.1)).mul(0.14)));
    const moonSurface = u.moonColor.mul(lit.mul(0.8).add(0.015)).mul(maria).mul(u.moonBrightness).mul(smoothstep4(-0.04, 0.06, dir.y));
    col.assign(mix4(col, moonSurface, alphaM));
    col.addAssign(u.moonColor.mul(pow4(max5(cosM, 0), 900).mul(u.moonLevel).mul(0.12)));
    const DISC_OVER = 1.9;
    const peak = max5(max5(u.sunColor.x, u.sunColor.y), u.sunColor.z).toVar();
    const tint = u.sunColor.div(max5(peak, 1e-4));
    const disc = smoothstep4(u.sunCosR, u.sunCosR.add(1e-4), cosS).toVar();
    const aboveH = smoothstep4(-0.012, 4e-3, sunDir.y).toVar();
    const sunRad = tint.mul(SKY_MAX * DISC_OVER).mul(aboveH).toVar();
    const cy = max5(dir.y, 0.012);
    const shell = min3(float5(1).div(cy.add(cy.mul(cy).mul(0.9))), 30).toVar();
    const drift = vec25(u.time.mul(u.cloudSpeed).mul(6e-3), u.time.mul(u.cloudSpeed).mul(23e-4));
    const cuv = dir.xz.mul(shell.mul(u.cloudScale.mul(3.2))).add(drift).toVar();
    const thr = float5(0.9).sub(u.cloudCoverage).toVar();
    const dens = (p) => fbm(p).sub(fbm(p.mul(3.7).add(5.1)).mul(0.22));
    const den = dens(cuv).toVar();
    const cover = smoothstep4(thr, thr.add(0.2), den).mul(smoothstep4(0, 0.055, dir.y)).mul(u.cloudOpacity).toVar();
    const cloudCol = vec34(0).toVar();
    If3(cover.greaterThan(4e-3), () => {
      const sunUV = normalize3(vec25(sunDir.x, sunDir.z).add(1e-4));
      const d1 = smoothstep4(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.2))));
      const d2 = smoothstep4(thr, thr.add(0.2), fbm(cuv.add(sunUV.mul(0.52))));
      const along = d1.mul(0.62).add(d2.mul(0.38)).toVar();
      const beer = exp2(along.mul(-2.6)).toVar();
      const powder = float5(1).sub(exp2(cover.mul(-3)));
      const hg = pow4(max5(cosS, 0), 6).mul(0.8).add(pow4(max5(cosS, 0), 48).mul(2.6));
      const cloudLit = u.sunColor.mul(u.sunI).mul(aboveH).mul(beer.mul(powder.mul(0.6).add(0.4)).mul(hg.add(0.9))).mul(0.058);
      const cloudAmb = lutAt(vec34(dir.x, max5(dir.y, 0.09), dir.z)).mul(0.7).add(vec34(0.03, 0.04, 0.07).mul(u.moonLevel).mul(night).mul(0.4));
      cloudCol.assign(cloudLit.add(cloudAmb.mul(beer.mul(0.4).add(0.6))));
      cloudCol.assign(mix4(cloudCol, col, smoothstep4(0.3, 0.015, dir.y).mul(0.85)));
    });
    const sky = shoulder(mix4(col, cloudCol, cover)).toVar();
    const clear = cover.oneMinus().toVar();
    sky.assign(mix4(sky, sunRad, disc.mul(clear)));
    sky.addAssign(sunRad.mul(peak).mul(pow4(max5(cosS, 0), 2200)).mul(clear.mul(0.55)));
    sky.addAssign(sunRad.mul(peak).mul(pow4(max5(cosS, 0), 180)).mul(clear.mul(0.07)));
    return sky;
  });
  const N_WATER = 1.333;
  const snell = /* @__PURE__ */ Fn4(([d]) => {
    const cosW = clamp3(d.y, -1, 1).toVar();
    const sinW = sqrt(max5(float5(1).sub(cosW.mul(cosW)), 0)).toVar();
    const sinA = sinW.mul(N_WATER).toVar();
    const body = vec34(0.012, 0.055, 0.075).toVar();
    const out = body.toVar();
    If3(cosW.greaterThan(0).and(sinA.lessThan(1)), () => {
      const cosA = sqrt(max5(float5(1).sub(sinA.mul(sinA)), 0));
      const horiz = normalize3(vec34(d.x, 0, d.z).add(vec34(1e-5, 0, 0)));
      const refr = normalize3(vec34(horiz.x.mul(sinA), cosA, horiz.z.mul(sinA)));
      const rim = smoothstep4(0.72, 0.995, sinA);
      out.assign(sample(refr).mul(rim.mul(0.9).add(0.55)));
    });
    const deep = smoothstep4(0.15, -0.8, d.y);
    return mix4(out, body.mul(0.45), deep);
  });
  const background = /* @__PURE__ */ Fn4(([rayDir]) => {
    const d = normalize3(rayDir).toVar();
    const col = vec34(0).toVar();
    If3(d.y.lessThan(0), () => {
      col.assign(distantSea(d));
    }).Else(() => {
      col.assign(sample(d));
    });
    col.assign(mix4(col, snell(d), u.submerged));
    return col;
  });
  const aerial = Fn4(([colour, worldPos, cameraPos]) => {
    const delta = worldPos.sub(cameraPos).toVar();
    const dist = length5(delta).toVar();
    const dir = delta.div(max5(dist, 1e-4)).toVar();
    const meanY = max5(cameraPos.y.add(worldPos.y).mul(0.5), 0);
    const rho = exp2(meanY.div(-900)).mul(0.86).add(0.14).toVar();
    const beta = u.betaR.mul(4).add(vec34(u.betaM.mul(5).mul(u.haze)));
    const trans = exp2(beta.mul(dist.mul(rho)).negate()).toVar();
    const skyDir = normalize3(vec34(dir.x, max5(dir.y, 0), dir.z));
    const air = colour.mul(trans).add(inscatter(skyDir).mul(float5(1).sub(trans)));
    const aqua = float5(1).sub(smoothstep4(0, 1.2, worldPos.y.sub(u.seaLevel))).mul(u.submerged).toVar();
    const wTrans = exp2(AQUATIC_EXTINCTION.mul(dist).negate()).toVar();
    const upness = smoothstep4(-0.5, 0.75, dir.y);
    const dim = exp2(min3(cameraPos.y.sub(u.seaLevel), 0).mul(0.055));
    const inWater = mix4(vec34(0.01, 0.075, 0.14), vec34(0.1, 0.32, 0.37), upness).mul(dim).mul(u.sunColor.mul(u.sunI).length().mul(0.12).add(0.04));
    const water = colour.mul(wTrans).add(inWater.mul(float5(1).sub(wTrans.g)));
    return mix4(air, water, aqua);
  });
  const sunLight = { color: new THREE5.Color(1, 1, 1), level: 1 };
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
    const below = THREE5.MathUtils.smoothstep(dirY, -0.02, 0.01);
    const peak = Math.max(tr[0], 1e-6);
    u.sunColor.value.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak).multiplyScalar(peak * below);
    sunLight.color.setRGB(tr[0] / peak, tr[1] / peak, tr[2] / peak);
    sunLight.level = peak * below;
    const m = u.moonDir.value;
    const illum = THREE5.MathUtils.clamp((1 - s.dot(m)) * 0.5, 0, 1);
    u.moonLevel.value = illum * THREE5.MathUtils.smoothstep(m.y, -0.02, 0.25);
  }
  function setTime(hour) {
    celestialDir(hour, config3.sun.maxElevation, u.sunDir.value);
    celestialDir(hour - config3.moon.offsetHours, config3.moon.maxElevation, u.moonDir.value);
    const twist = 9 * PI2 / 180;
    const m = u.moonDir.value;
    const c = Math.cos(twist), s = Math.sin(twist);
    m.set(m.x * c + m.z * s, m.y, m.z * c - m.x * s);
    u.starRot.value = hour / 24 * PI2 * 2;
    updateSunLight();
    dirty = true;
  }
  function syncConfig() {
    u.betaR.value.set(...BETA_R).multiplyScalar(config3.atmosphere.rayleigh);
    u.betaM.value = config3.atmosphere.mieCoefficient * config3.atmosphere.turbidity * 195e-5;
    u.mieG.value = config3.atmosphere.mieDirectionalG;
    u.sunCosR.value = Math.cos((config3.sun.discRadius || 0.9) * PI2 / 180);
    u.moonCosR.value = Math.cos(config3.moon.angularRadius * PI2 / 180);
    u.moonBrightness.value = config3.moon.brightness;
    u.moonColor.value.setRGB(...config3.moon.tint, THREE5.SRGBColorSpace);
    u.starThreshold.value = config3.stars.density;
    u.starBrightness.value = config3.stars.brightness;
    if (config3.clouds) {
      u.cloudCoverage.value = config3.clouds.coverage;
      u.cloudScale.value = config3.clouds.scale;
      u.cloudSpeed.value = config3.clouds.speed;
      u.cloudOpacity.value = config3.clouds.opacity;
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

// output/app/world/island.js
var SIZE = 1024;
async function makeIslandTerrain(renderer, gConfig, land, treesCfg, groveCfg, homeCfg, onProgress) {
  const worldScale = land.worldScale;
  const heightSpan = land.heightSpan;
  const texelM = worldScale / SIZE;
  let seed = 1337;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const w1x = makeOctave(3, rand), w1z = makeOctave(3, rand);
  const w2x = makeOctave(9, rand), w2z = makeOctave(9, rand);
  const w3x = makeOctave(27, rand), w3z = makeOctave(27, rand);
  const c1 = makeOctave(4, rand), c2 = makeOctave(7, rand), c3 = makeOctave(13, rand), c4 = makeOctave(26, rand);
  const h1 = makeOctave(8, rand), h2 = makeOctave(16, rand), h3 = makeOctave(33, rand), h4 = makeOctave(67, rand);
  const r1 = makeOctave(5, rand), r2 = makeOctave(11, rand), r3 = makeOctave(23, rand), r4 = makeOctave(47, rand);
  makeOctave(11, rand);
  makeOctave(29, rand);
  const k1 = makeOctave(9, rand), k2 = makeOctave(23, rand);
  const p1 = makeOctave(29, rand);
  const g1 = makeOctave(16, rand);
  const b1 = makeOctave(21, rand);
  const w1 = makeOctave(7, rand), w2 = makeOctave(19, rand);
  const dp1 = makeOctave(43, rand), dp2 = makeOctave(89, rand);
  const dp3 = makeOctave(181, rand), dp4 = makeOctave(349, rand);
  const cd1 = makeOctave(257, rand);
  const height = new Float32Array(SIZE * SIZE);
  const hardness = new Float32Array(SIZE * SIZE);
  const inlandM = new Float32Array(SIZE * SIZE);
  const density = new Float32Array(SIZE * SIZE);
  const ao = new Float32Array(SIZE * SIZE);
  const posNoise = new Float32Array(SIZE * SIZE);
  const coastS = new Float32Array(SIZE * SIZE);
  const bayF = new Float32Array(SIZE * SIZE);
  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const ca0 = Math.cos(-0.55), sa0 = Math.sin(-0.55);
  const car = Math.cos(0.62), sar = Math.sin(0.62);
  const peaks = [
    { x: 330, z: -140, r: 720, core: 120, p: 1.25, h: 300, dome: 78 },
    { x: -80, z: 300, r: 480, core: 90, p: 1.5, h: 150, dome: 34 }
  ];
  await (onProgress && onProgress("\u5408\u6210\u5730\u5F62"));
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE, v = y / SIZE;
      const wx = (u < 0.5 ? u : u - 1) * worldScale;
      const wz = (v < 0.5 ? v : v - 1) * worldScale;
      const px = wx + (w1x(u, v) - 0.5) * 480 + (w2x(u, v) - 0.5) * 340 + (w3x(u, v) - 0.5) * 130;
      const pz = wz + (w1z(u, v) - 0.5) * 480 + (w2z(u, v) - 0.5) * 340 + (w3z(u, v) - 0.5) * 130;
      const ex = (px * ca0 - pz * sa0) / 860;
      const ez = (px * sa0 + pz * ca0) / 590;
      const base = 1 - Math.hypot(ex, ez);
      const c1v = c1(u, v), c2v = c2(u, v), h4v = h4(u, v);
      const c = base + (0.4 * c1v + 0.26 * c2v + 0.2 * c3(u, v) + 0.14 * c4(u, v) - 0.5) * 0.78;
      const cS = c - 0.18;
      const cove = 0.62 * c1v + 0.38 * c2v;
      const bayK = smooth(0.53, 0.33, cove);
      const shelf = -1.5 + cS * (145 - 88 * bayK);
      const barT = (cS + 0.052) / 0.03;
      const bar = 2.2 * bayK * Math.exp(-barT * barT) * smooth(0.3, 0.62, b1(u, v));
      const hSea = Math.max(land.seaFloor, shelf + bar);
      const inland = smooth(0, 0.14, cS);
      const h01 = 0.52 * h1(u, v) + 0.27 * h2(u, v) + 0.14 * h3(u, v) + 0.07 * h4v;
      const hn = 1 - Math.pow(1 - Math.min(1, Math.max(0, h01)), 1.7);
      const hills = 46 * hn * (0.35 + 0.65 * inland);
      const sq = (o) => {
        const n = 1 - Math.abs(2 * o - 1);
        return n * n;
      };
      const ru = (wx * car + wz * sar) / worldScale * 0.75 + 0.31;
      const rv = (-wx * sar + wz * car) / worldScale * 2.4 + 0.77;
      let ridgeH = 0, ridgePow = -1;
      for (const peak of peaks) {
        const zone = Math.pow(smooth(peak.r, peak.core, Math.hypot(px - peak.x, pz - peak.z)), peak.p);
        if (zone <= 3e-3) continue;
        if (ridgePow < 0) {
          const ridge = 0.48 * sq(r1(ru, rv)) + 0.28 * sq(r2(ru, rv)) + 0.16 * sq(r3(ru, rv)) + 0.08 * sq(r4(ru, rv));
          ridgePow = Math.pow(ridge, 1.35);
        }
        ridgeH = Math.max(ridgeH, zone * (ridgePow * peak.h + zone * peak.dome));
      }
      const hLand = 2.3 + 4.5 * inland + hills + ridgeH * inland + (h4v - 0.5) * 2.4 * (0.3 + 0.7 * inland);
      const shoreBlend = smooth(-0.018, 0.042, cS);
      const h = Math.max(hSea + (hLand - hSea) * shoreBlend, land.seaFloor);
      const i = y * SIZE + x;
      height[i] = h;
      inlandM[i] = inland;
      posNoise[i] = p1(u, v);
      coastS[i] = cS;
      bayF[i] = bayK;
      hardness[i] = Math.min(1, Math.max(
        0.05,
        0.1 + 0.66 * smooth(40, 210, h) + 0.3 * (0.6 * k1(u, v) + 0.4 * k2(u, v)) - 0.15 + smooth(2, -3, h)
      ));
    }
  }
  await (onProgress && onProgress("\u4FB5\u8680"));
  const original = Float32Array.from(height);
  const eroded = await runErosion(renderer, height, hardness, {
    res: SIZE,
    texel: texelM,
    iters: 130
  });
  const flow = new Float32Array(SIZE * SIZE);
  const sediment = new Float32Array(SIZE * SIZE);
  {
    let maxW = 1e-6, maxS = 1e-6;
    for (let i = 0; i < SIZE * SIZE; i++) {
      if (eroded.water[i] > maxW) maxW = eroded.water[i];
      if (eroded.sediment[i] > maxS) maxS = eroded.sediment[i];
    }
    for (let i = 0; i < SIZE * SIZE; i++) {
      const k = smooth(-3, 1.5, original[i]);
      let h = original[i] + (eroded.height[i] - original[i]) * k;
      height[i] = h;
      flow[i] = Math.min(1, eroded.water[i] / (maxW * 0.18));
      sediment[i] = Math.min(1, eroded.sediment[i] / (maxS * 0.35));
    }
  }
  {
    const wrap = (x, y) => (y + SIZE) % SIZE * SIZE + (x + SIZE) % SIZE;
    const label = new Int32Array(SIZE * SIZE).fill(-1);
    const stack = [];
    let next = 0, best = -1, bestN = 0;
    for (let s = 0; s < SIZE * SIZE; s++) {
      if (height[s] <= 0 || label[s] >= 0) continue;
      const id = next++;
      let n = 0;
      stack.push(s);
      while (stack.length) {
        const i = stack.pop();
        if (label[i] >= 0 || height[i] <= 0) continue;
        label[i] = id;
        n++;
        const x = i % SIZE, y = i / SIZE | 0;
        stack.push(y * SIZE + (x + 1) % SIZE);
        stack.push(y * SIZE + (x + SIZE - 1) % SIZE);
        stack.push((y + 1) % SIZE * SIZE + x);
        stack.push((y + SIZE - 1) % SIZE * SIZE + x);
      }
      if (n > bestN) {
        bestN = n;
        best = id;
      }
    }
    const HIDE = -18;
    const BLEND = 55;
    const patch = [];
    const step2 = new Int16Array(SIZE * SIZE).fill(-1);
    for (let i = 0; i < SIZE * SIZE; i++) {
      if (label[i] < 0 || label[i] === best) continue;
      step2[i] = 0;
      patch.push(i);
    }
    for (let q = 0; q < patch.length; q++) {
      const i = patch[q];
      if (step2[i] >= BLEND) continue;
      const x = i % SIZE, y = i / SIZE | 0;
      for (const j of [wrap(x + 1, y), wrap(x - 1, y), wrap(x, y + 1), wrap(x, y - 1)]) {
        if (step2[j] >= 0 || label[j] === best) continue;
        step2[j] = step2[i] + 1;
        patch.push(j);
      }
    }
    for (const i of patch) {
      height[i] = Math.min(height[i], HIDE * (1 - smooth(0, BLEND, step2[i])));
    }
  }
  {
    const SEA = 0.25;
    const reach = new Uint8Array(SIZE * SIZE);
    const stack = [];
    for (let x = 0; x < SIZE; x++) {
      stack.push(x, (SIZE - 1) * SIZE + x);
    }
    for (let y = 0; y < SIZE; y++) {
      stack.push(y * SIZE, y * SIZE + SIZE - 1);
    }
    while (stack.length) {
      const i = stack.pop();
      if (reach[i] || height[i] >= SEA) continue;
      reach[i] = 1;
      const x = i % SIZE, y = i / SIZE | 0;
      if (x > 0) stack.push(i - 1);
      if (x < SIZE - 1) stack.push(i + 1);
      if (y > 0) stack.push(i - SIZE);
      if (y < SIZE - 1) stack.push(i + SIZE);
    }
    for (let i = 0; i < SIZE * SIZE; i++) {
      if (height[i] < SEA && !reach[i]) {
        height[i] = Math.max(0.12, SEA + (height[i] - SEA) * 0.1);
      }
    }
  }
  await (onProgress && onProgress("\u6D77\u5CB8"));
  for (let i = 0; i < SIZE * SIZE; i++) {
    const h0 = height[i];
    const ramp = 0.15 + 9 * Math.max(0, coastS[i]);
    if (h0 <= ramp) continue;
    const k = bayF[i] * smooth(17, 3, h0);
    if (k <= 2e-3) continue;
    height[i] = h0 + (ramp - h0) * k;
  }
  await (onProgress && onProgress("\u751F\u6210\u573A"));
  const slopeF = new Float32Array(SIZE * SIZE);
  const concav = new Float32Array(SIZE * SIZE);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x;
      const u = x / SIZE, v = y / SIZE;
      const h = height[i];
      const xm = (x - 1 + SIZE) % SIZE, xp = (x + 1) % SIZE;
      const ym = (y - 1 + SIZE) % SIZE, yp = (y + 1) % SIZE;
      const hxm = height[y * SIZE + xm], hxp = height[y * SIZE + xp];
      const hym = height[ym * SIZE + x], hyp = height[yp * SIZE + x];
      const slope = Math.hypot(hxp - hxm, hyp - hym) / (2 * texelM);
      slopeF[i] = Math.min(1, slope / 2.2);
      concav[i] = Math.max(-1, Math.min(1, (hxm + hxp + hym + hyp - 4 * h) / (texelM * 1.6)));
      const fb = 0.44 * dp1(u, v) + 0.28 * dp2(u, v) + 0.18 * dp3(u, v) + 0.1 * dp4(u, v);
      let den = 0.87 + 0.13 * smooth(0.3, 0.7, fb);
      den *= 1 - 0.14 * Math.max(0, -concav[i]);
      den *= smooth(land.sandTop - 0.6, land.sandTop + 1.1, h);
      den *= 1 - smooth(1.6, 2.5, slope);
      den *= 1 - smooth(land.treeLine, land.treeLine * 1.45, h);
      den *= 1 - 0.55 * smooth(0.48, 0.95, flow[i]) * smooth(0.1, 0.34, slopeF[i]);
      den *= 0.96 + 0.06 * smooth(0.02, 0.25, flow[i]) + 0.1 * sediment[i];
      density[i] = Math.min(1, den);
      ao[i] = Math.min(1, 0.8 + 0.2 * (1 - slopeF[i]) - 0.22 * Math.max(0, concav[i]));
    }
  }
  await (onProgress && onProgress("\u5CB8\u7EBF\u8DDD\u79BB"));
  const dShore = new Float32Array(SIZE * SIZE);
  {
    const HALF = SIZE / 2;
    const shifted = (i) => {
      const x = (i % SIZE + HALF) % SIZE;
      const y = ((i / SIZE | 0) + HALF) % SIZE;
      return y * SIZE + x;
    };
    const BIG = 1e9;
    const dLand = new Float32Array(SIZE * SIZE);
    const dWater = new Float32Array(SIZE * SIZE);
    for (let i = 0; i < SIZE * SIZE; i++) {
      const isLand = height[shifted(i)] > 0;
      dLand[i] = isLand ? 0 : BIG;
      dWater[i] = isLand ? BIG : 0;
    }
    const chamfer = (d) => {
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const i = y * SIZE + x;
          let m = d[i];
          if (x > 0) m = Math.min(m, d[i - 1] + 1);
          if (y > 0) {
            m = Math.min(m, d[i - SIZE] + 1);
            if (x > 0) m = Math.min(m, d[i - SIZE - 1] + 1.4142);
            if (x < SIZE - 1) m = Math.min(m, d[i - SIZE + 1] + 1.4142);
          }
          d[i] = m;
        }
      }
      for (let y = SIZE - 1; y >= 0; y--) {
        for (let x = SIZE - 1; x >= 0; x--) {
          const i = y * SIZE + x;
          let m = d[i];
          if (x < SIZE - 1) m = Math.min(m, d[i + 1] + 1);
          if (y < SIZE - 1) {
            m = Math.min(m, d[i + SIZE] + 1);
            if (x < SIZE - 1) m = Math.min(m, d[i + SIZE + 1] + 1.4142);
            if (x > 0) m = Math.min(m, d[i + SIZE - 1] + 1.4142);
          }
          d[i] = m;
        }
      }
    };
    chamfer(dLand);
    chamfer(dWater);
    for (let i = 0; i < SIZE * SIZE; i++) {
      const s = shifted(i);
      dShore[s] = (height[s] > 0 ? dWater[i] : -dLand[i]) * texelM;
    }
  }
  const bilinear = (arr, wxq, wzq) => {
    const u = (wxq / worldScale % 1 + 1) % 1;
    const v = (wzq / worldScale % 1 + 1) % 1;
    const x = u * SIZE - 0.5, y = v * SIZE - 0.5;
    const x0 = (Math.floor(x) + SIZE) % SIZE, y0 = (Math.floor(y) + SIZE) % SIZE;
    const x1 = (x0 + 1) % SIZE, y1 = (y0 + 1) % SIZE;
    const fx = x - Math.floor(x), fy = y - Math.floor(y);
    const a = arr[y0 * SIZE + x0], b = arr[y0 * SIZE + x1];
    const c = arr[y1 * SIZE + x0], d = arr[y1 * SIZE + x1];
    return a + (b - a) * fx + (c - a + (d - c - b + a) * fx) * fy;
  };
  const heightAt = (x, z) => bilinear(height, x, z);
  const shoreAt = (x, z) => bilinear(dShore, x, z);
  const densityAt = (x, z) => bilinear(density, x, z);
  const texelsPerM = SIZE / worldScale;
  const canopyOcc = new Float32Array(SIZE * SIZE);
  const OCC_MAX = 0.3;
  const stampCanopy = (x, z, shadeM, shade) => {
    const tx = Math.round((x / worldScale % 1 + 1) % 1 * SIZE);
    const tz = Math.round((z / worldScale % 1 + 1) % 1 * SIZE);
    const shadeR = Math.max(2.5, shadeM * texelsPerM);
    const R = Math.ceil(shadeR * 1.35);
    const ph = (x * 0.41 + z * 0.27) % 6.283;
    for (let dz = -R; dz <= R; dz++) {
      for (let dx = -R; dx <= R; dx++) {
        const d = Math.hypot(dx, dz);
        const a = Math.atan2(dz, dx);
        const lobe = 1 + 0.26 * Math.sin(3 * a + ph) + 0.15 * Math.sin(5 * a - ph * 1.7);
        const rr = shadeR * lobe;
        if (d > rr) continue;
        const i = (tz + dz + SIZE) % SIZE * SIZE + (tx + dx + SIZE) % SIZE;
        const dapple = 0.45 + 0.55 * cd1((tx + dx) / SIZE, (tz + dz) / SIZE);
        canopyOcc[i] = Math.min(
          OCC_MAX,
          canopyOcc[i] + shade * dapple * (1 - smooth(0, rr, d))
        );
      }
    }
  };
  await (onProgress && onProgress("\u5BB6\u56ED\u9009\u5740"));
  let homestead = null;
  if (homeCfg && homeCfg.enabled !== false) {
    const S = homeCfg.scale ?? 1;
    const HU = homeCfg.plot[0] * S;
    const V0 = homeCfg.plot[1] * S, V1 = homeCfg.plot[2] * S;
    const VC = (V0 + V1) * 0.5, VH = (V1 - V0) * 0.5;
    const plotR = Math.hypot(HU, VH);
    const rT = Math.ceil(plotR * texelsPerM);
    let best = null;
    for (let z = 0; z < SIZE; z += 4) {
      for (let x = 0; x < SIZE; x += 4) {
        const i = z * SIZE + x;
        const h = height[i], d = dShore[i];
        if (h < land.sandTop + 3 || h > 70) continue;
        if (d < homeCfg.shoreRange[0] || d > homeCfg.shoreRange[1]) continue;
        if (density[i] < 0.55) continue;
        let lo = 1e9, hi = -1e9;
        for (let dz = -rT; dz <= rT; dz++) {
          for (let dx = -rT; dx <= rT; dx++) {
            if (dx * dx + dz * dz > rT * rT) continue;
            const hh = height[(z + dz + SIZE) % SIZE * SIZE + (x + dx + SIZE) % SIZE];
            if (hh < lo) lo = hh;
            if (hh > hi) hi = hh;
          }
        }
        const mid = (homeCfg.shoreRange[0] + homeCfg.shoreRange[1]) * 0.5;
        const score = (hi - lo) * -1 + density[i] * 3 - Math.abs(d - mid) * 6e-3;
        if (!best || score > best.score) best = { x, z, score, h };
      }
    }
    if (best) {
      const hx = (best.x / SIZE - (best.x / SIZE > 0.5 ? 1 : 0)) * worldScale;
      const hz = (best.z / SIZE - (best.z / SIZE > 0.5 ? 1 : 0)) * worldScale;
      const gx = shoreAt(hx + 3, hz) - shoreAt(hx - 3, hz);
      const gz = shoreAt(hx, hz + 3) - shoreAt(hx, hz - 3);
      const rot2 = Math.atan2(-gz, -gx);
      const cs = Math.cos(rot2), sn = Math.sin(rot2);
      const plotDist = (wx, wz) => {
        const dx = wx - hx, dz = wz - hz;
        const u = dx * sn - dz * cs;
        const v = dx * cs + dz * sn;
        const qu = Math.abs(u) - HU, qv = Math.abs(v - VC) - VH;
        return Math.hypot(Math.max(qu, 0), Math.max(qv, 0)) + Math.min(Math.max(qu, qv), 0);
      };
      const R = Math.ceil((plotR + 32) * texelsPerM);
      const mPerTexel = 1 / texelsPerM;
      let sum = 0, n = 0;
      for (let dz = -R; dz <= R; dz++) {
        for (let dx = -R; dx <= R; dx++) {
          if (plotDist(hx + dx * mPerTexel, hz + dz * mPerTexel) > 0) continue;
          sum += height[(best.z + dz + SIZE) % SIZE * SIZE + (best.x + dx + SIZE) % SIZE];
          n++;
        }
      }
      const padY = sum / Math.max(1, n);
      for (let dz = -R; dz <= R; dz++) {
        for (let dx = -R; dx <= R; dx++) {
          const d = plotDist(hx + dx * mPerTexel, hz + dz * mPerTexel);
          const i = (best.z + dz + SIZE) % SIZE * SIZE + (best.x + dx + SIZE) % SIZE;
          height[i] += (padY - height[i]) * smooth(30, 2, d);
          density[i] *= 1 - 0.95 * smooth(2.5, -1.5, d);
        }
      }
      homestead = { x: hx, z: hz, y: padY, rot: rot2, radius: plotR + 5 };
    }
  }
  const inYard = (x, z) => {
    if (land.spawn) {
      const ax = land.spawn[0], az = land.spawn[1];
      const bx = ax + land.spawnEye[0], bz = az + land.spawnEye[2];
      const dx2 = bx - ax, dz2 = bz - az;
      const t = Math.max(0, Math.min(
        1,
        ((x - ax) * dx2 + (z - az) * dz2) / (dx2 * dx2 + dz2 * dz2)
      ));
      const px = x - (ax + dx2 * t), pz = z - (az + dz2 * t);
      if (px * px + pz * pz < land.spawnClear * land.spawnClear) return true;
    }
    if (!homestead) return false;
    const dx = homestead.x - x, dz = homestead.z - z;
    return dx * dx + dz * dz < (homestead.radius * 1.35) ** 2;
  };
  await (onProgress && onProgress("\u68D5\u6988\u6563\u5E03"));
  const palms = [];
  if (treesCfg && treesCfg.count > 0) {
    const EXT = worldScale * 0.48;
    let attempts = 0;
    while (palms.length < treesCfg.count && attempts < treesCfg.count * 500) {
      attempts++;
      const x = (rand() * 2 - 1) * EXT;
      const z = (rand() * 2 - 1) * EXT;
      const h = heightAt(x, z);
      const dS = shoreAt(x, z);
      const grove2 = g1((x / worldScale % 1 + 1) % 1, (z / worldScale % 1 + 1) % 1);
      const inlandTree = rand() < treesCfg.inlandFraction;
      if (inlandTree) {
        if (dS < 100 || h < 3 || h > 34 || grove2 < 0.55) continue;
      } else {
        if (dS < 7 || dS > 135 || h < 0.6 || h > 17 || grove2 < 0.28) continue;
      }
      const bx = (x / worldScale % 1 + 1) % 1 * SIZE | 0;
      const bz = (z / worldScale % 1 + 1) % 1 * SIZE | 0;
      if (slopeF[bz * SIZE + bx] > 0.42) continue;
      if (inYard(x, z)) continue;
      let ok = true;
      for (const p of palms) {
        const dx = p.x - x, dz = p.z - z;
        if (dx * dx + dz * dz < treesCfg.spacing * treesCfg.spacing) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      const gx = shoreAt(x + 2, z) - shoreAt(x - 2, z);
      const gz = shoreAt(x, z + 2) - shoreAt(x, z - 2);
      const seaward = Math.atan2(-gz, -gx) + (rand() - 0.5) * 0.9;
      palms.push({
        x,
        z,
        h,
        rot: rand() * Math.PI * 2,
        scale: 0.85 + rand() * 0.65,
        lean: 0.04 + rand() * 0.13 + 0.1 * smooth(25, 8, dS),
        leanDir: seaward
      });
    }
    for (const p of palms) stampCanopy(p.x, p.z, 5.5 * p.scale, 0.26);
  }
  await (onProgress && onProgress("\u6797\u5730\u6563\u5E03"));
  const grove = [];
  if (groveCfg && groveCfg.count > 0) {
    const EXT = worldScale * 0.46;
    let attempts = 0;
    while (grove.length < groveCfg.count && attempts < groveCfg.count * 200) {
      attempts++;
      const x = (rand() * 2 - 1) * EXT;
      const z = (rand() * 2 - 1) * EXT;
      const h = heightAt(x, z);
      const dS = shoreAt(x, z);
      if (dS < 40 || h < land.sandTop + 1.5 || h > land.treeLine * 0.92) continue;
      if (inYard(x, z)) continue;
      const u = (x / worldScale % 1 + 1) % 1;
      const v = (z / worldScale % 1 + 1) % 1;
      const stand = 0.64 * w1(u, v) + 0.36 * w2(u, v);
      if (stand < 0.32) continue;
      const i = (v * SIZE | 0) * SIZE + (u * SIZE | 0);
      if (slopeF[i] > 0.72 || flow[i] > 0.7) continue;
      const sp = groveCfg.spacing * (1.45 - 0.85 * Math.min(1, (stand - 0.32) / 0.5));
      let ok = true;
      for (const t of grove) {
        const dx = t.x - x, dz = t.z - z;
        if (dx * dx + dz * dz < sp * sp) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      for (const p of palms) {
        const dx = p.x - x, dz = p.z - z;
        if (dx * dx + dz * dz < 81) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      const crowd = smooth(0.4, 0.82, stand);
      grove.push({
        x,
        z,
        h,
        rot: rand() * Math.PI * 2,
        scale: 1.05 + rand() * 0.55 + (1 - crowd) * 0.2,
        spread: 1.18 - crowd * 0.42 + (rand() - 0.5) * 0.16,
        lean: (rand() - 0.5) * 0.11,
        leanDir: rand() * Math.PI * 2,
        seed: rand()
      });
    }
    for (const t of grove) stampCanopy(t.x, t.z, 8.5 * t.scale, 0.24);
  }
  for (let i = 0; i < SIZE * SIZE; i++) ao[i] *= 1 - canopyOcc[i];
  await (onProgress && onProgress("\u6253\u5305"));
  const toHalf = THREE6.DataUtils.toHalfFloat;
  const rgba = new Uint16Array(SIZE * SIZE * 4);
  const rg = new Uint16Array(SIZE * SIZE * 2);
  const fld = new Uint16Array(SIZE * SIZE * 4);
  for (let i = 0; i < SIZE * SIZE; i++) {
    rgba[i * 4] = toHalf(Math.min(1, Math.max(0, height[i] / heightSpan)));
    rgba[i * 4 + 1] = toHalf(density[i]);
    rgba[i * 4 + 2] = toHalf(ao[i]);
    rgba[i * 4 + 3] = toHalf(posNoise[i]);
    rg[i * 2] = toHalf(height[i]);
    rg[i * 2 + 1] = toHalf(dShore[i]);
    fld[i * 4] = toHalf(flow[i]);
    fld[i * 4 + 1] = toHalf(sediment[i]);
    fld[i * 4 + 2] = toHalf(concav[i] * 0.5 + 0.5);
    fld[i * 4 + 3] = toHalf(slopeF[i]);
  }
  const wrapLinear = (t, mips = false) => {
    t.wrapS = t.wrapT = THREE6.RepeatWrapping;
    t.magFilter = THREE6.LinearFilter;
    t.minFilter = mips ? THREE6.LinearMipmapLinearFilter : THREE6.LinearFilter;
    t.generateMipmaps = mips;
    if (mips) t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };
  const map = wrapLinear(new THREE6.DataTexture(rgba, SIZE, SIZE, THREE6.RGBAFormat, THREE6.HalfFloatType), true);
  const heightTex = wrapLinear(new THREE6.DataTexture(rg, SIZE, SIZE, THREE6.RGFormat, THREE6.HalfFloatType));
  const fields = wrapLinear(new THREE6.DataTexture(fld, SIZE, SIZE, THREE6.RGBAFormat, THREE6.HalfFloatType), true);
  await (onProgress && onProgress("\u6C99\u5730\u7EC6\u8282"));
  const detail = makeSandDetail();
  return { map, heightTex, fields, detail, heightAt, shoreAt, densityAt, heightSpan, palms, grove, homestead, size: SIZE };
}
function makeTerrainShadow(terrain, land, sunDirU) {
  return makeSunShadow(terrain.heightTex, terrain.size, land.worldScale, sunDirU);
}
function makeIslandMesh(terrain, atmosphere, gConfig, land, shadow, shore) {
  const worldScale = land.worldScale;
  const srgb2 = (r, g, b) => {
    const c = new THREE6.Color().setRGB(r, g, b, THREE6.SRGBColorSpace);
    return vec35(c.r, c.g, c.b);
  };
  const uniforms = {
    sunDir: atmosphere.uniforms.sunDir,
    sunColor: atmosphere.uniforms.sunColor,
    time: atmosphere.uniforms.time,
    sunStrength: uniform4(2),
    // 太阳辐亮度 → 这套光照的单位
    // 一旦 `skyRad` 是真正的半球*平均*而不是天顶，
    // 这个系数就是物理的：朗伯表面在辐照度 E = π·L̄ 下的
    // 反射辐亮度是 albedo·L̄，正确的数字是 1——下面的值
    // 远低于它，因为 `inscatter` 返回的天空*带着*空中透视，
    // LUT 的辉光带本来就慷慨。它的调校让正午落在
    // 补光改形之前的同一个亮度——这也是黄昏时
    // 比较两者唯一诚实的办法。
    skyStrength: uniform4(0.45),
    // 取自真实天空的半球补光
    // LUT 的夜空真的接近纯黑；没有月光下限，
    // 岛屿不是变银，而是消失
    moonFill: uniform4(new THREE6.Color(0, 0, 0)),
    // ……而下限只是一半。只有环境项能把陆地抬离黑色，
    // 却让它*没有形状*——每面坡同一个值，整岛一个
    // 扁平剪影，这正是「夜晚很闷」的实际含义。
    // 月亮是一盏有方向的灯；给它一个方向，
    // 山脊就重新立起来。与太阳同一套光照，
    // 包裹软化一挡，不带阴影贴图：这种辐亮度下的
    // 投影低于噪声底，还要再花一次烘焙。
    moonDir: atmosphere.uniforms.moonDir,
    moonRad: uniform4(new THREE6.Color(0, 0, 0)),
    bounce: uniform4(new THREE6.Color(0.16, 0.13, 0.09)),
    // 地面到地面的反弹
    deepTint: uniform4(new THREE6.Color(0.02, 0.045, 0.065)),
    // 与天空光照共享：眼睛在水面之下时为 1。
    // 海床从界面两侧着色不同——从上往下看，
    // 是透过一米绿水的一抹颜色；从下往上看，
    // 是你正在上方游动的地板——同一批三角形两面服务。
    submerged: atmosphere.uniforms.submerged,
    seaLevel: atmosphere.uniforms.seaLevel
  };
  const material = new THREE6.MeshBasicNodeMaterial();
  const HD = Fn5(([xz]) => texture5(terrain.heightTex, xz.div(worldScale)).level(0).xy);
  const H = Fn5(([xz]) => HD(xz).x);
  const vXZ = varying2(positionGeometry2.xz);
  material.positionNode = Fn5(() => {
    return vec35(positionGeometry2.x, H(positionGeometry2.xz), positionGeometry2.z);
  })();
  material.colorNode = Fn5(() => {
    const xz = vXZ;
    const here = HD(xz).toVar();
    const h = here.x.toVar();
    const dS = here.y.toVar();
    const uv = xz.div(worldScale);
    const dCam = length6(positionWorld2.sub(cameraPosition3)).toVar();
    const detailFade = smoothstep5(220, 40, dCam).toVar();
    const e = float6(2.2);
    const px = HD(xz.add(vec26(e, 0))).toVar();
    const mx = HD(xz.sub(vec26(e, 0))).toVar();
    const pz = HD(xz.add(vec26(0, e))).toVar();
    const mz = HD(xz.sub(vec26(0, e))).toVar();
    const N = normalize4(vec35(mx.x.sub(px.x), e.mul(2), mz.x.sub(pz.x))).toVar();
    const t = texture5(terrain.map, uv).toVar();
    const f = texture5(terrain.fields, uv).toVar();
    const flow = f.x.toVar(), sed = f.y.toVar();
    const concav = f.z.mul(2).sub(1).toVar();
    const slope = f.w.toVar();
    const fine = texture5(terrain.map, uv.mul(11)).w.toVar();
    const fine2 = texture5(terrain.map, uv.mul(37)).w.toVar();
    const micro = texture5(terrain.map, uv.mul(143)).w.toVar();
    const mottle = fine.mul(0.5).add(fine2.mul(0.32)).add(micro.mul(0.18)).toVar();
    const sandF = smoothstep5(land.sandTop + 0.7, land.sandTop - 0.6, h).mul(smoothstep5(0.55, 0.28, slope)).toVar();
    N.assign(normalize4(N.add(vec35(
      fine2.sub(0.5).add(micro.sub(0.5).mul(0.7)),
      0,
      micro.sub(0.5).add(fine2.sub(0.5).mul(0.7))
    ).mul(detailFade.mul(0.16).mul(sandF.oneMinus())))));
    const convex = smoothstep5(0.03, 0.3, concav.negate()).toVar();
    const turf = mix5(
      srgb2(0.1, 0.16, 0.08),
      srgb2(0.24, 0.38, 0.19),
      fine.mul(0.44).add(fine2.mul(0.22)).add(convex.mul(0.16))
    ).toVar();
    const dry = convex.mul(0.32).add(smoothstep5(0.14, 0.64, slope).mul(0.14)).add(smoothstep5(30, 140, h).mul(0.12)).add(fine.sub(0.5).mul(0.26)).add(smoothstep5(0.3, 0.04, t.y).mul(0.3)).sub(flow.mul(0.45)).sub(sed.mul(0.25)).clamp(0, 1);
    turf.assign(mix5(turf, srgb2(0.46, 0.42, 0.22), dry));
    turf.mulAssign(micro.sub(0.5).mul(0.32).add(1));
    turf.mulAssign(mix5(float6(1), float6(0.5), smoothstep5(0.05, 0.55, t.y)));
    const soil = mix5(srgb2(0.21, 0.175, 0.1), srgb2(0.32, 0.27, 0.15), mottle);
    const scrub = mix5(
      srgb2(0.105, 0.145, 0.075),
      srgb2(0.2, 0.26, 0.115),
      fine2.mul(0.55).add(mottle.mul(0.45))
    ).toVar();
    const bareW = max6(
      max6(
        smoothstep5(0.58, 0.98, slope),
        smoothstep5(land.treeLine * 0.85, land.treeLine * 1.15, h)
      ),
      smoothstep5(0.45, 0.85, flow).mul(smoothstep5(0.1, 0.3, slope))
    ).toVar();
    const land_ = mix5(
      mix5(scrub, soil, bareW),
      turf,
      smoothstep5(0.015, 0.26, t.y)
    ).toVar();
    const strataPhase = h.mul(0.085).add(fine.sub(0.5).mul(5.4)).add(t.w.sub(0.5).mul(3.1)).add(fine2.sub(0.5).mul(1.7));
    const strata = sin4(strataPhase).mul(0.5).add(0.5).mul(0.55).add(0.25).toVar();
    const rock = mix5(srgb2(0.2, 0.185, 0.165), srgb2(0.44, 0.4, 0.35), strata).toVar();
    rock.assign(mix5(rock, srgb2(0.34, 0.21, 0.13), smoothstep5(0.55, 0.85, fine).mul(0.45)));
    rock.assign(mix5(rock, srgb2(0.16, 0.2, 0.12), smoothstep5(0.25, 0.7, flow).mul(0.35)));
    rock.mulAssign(micro.mul(0.22).add(0.89));
    const scree = mix5(srgb2(0.3, 0.28, 0.25), srgb2(0.46, 0.43, 0.38), fine2).mul(micro.mul(0.3).add(0.85));
    const gravel = mix5(srgb2(0.36, 0.34, 0.3), srgb2(0.52, 0.49, 0.44), micro);
    const rockW = max6(
      smoothstep5(0.72, 1.18, slope),
      smoothstep5(land.treeLine, land.treeLine * 1.5, h)
    ).toVar();
    const screeW = smoothstep5(0.42, 0.62, slope).mul(smoothstep5(1.05, 0.75, slope)).mul(smoothstep5(8, 40, h)).mul(smoothstep5(0.05, 0.35, concav)).mul(rockW.oneMinus()).toVar();
    const gravelW = smoothstep5(0.5, 0.92, flow).mul(smoothstep5(0.06, 0.22, slope)).mul(smoothstep5(0.6, 0.34, slope)).mul(rockW.oneMinus()).toVar();
    land_.assign(mix5(land_, gravel, gravelW.mul(0.7)));
    land_.assign(mix5(land_, scree, screeW));
    land_.assign(mix5(land_, rock, rockW));
    const wet = smoothstep5(0.25, 0.75, flow).mul(0.45).add(smoothstep5(0.1, 0.6, concav).mul(0.15)).clamp(0, 0.55);
    land_.mulAssign(wet.mul(0.5).oneMinus());
    const shoreDir = normalize4(vec26(px.y.sub(mx.y), pz.y.sub(mz.y)).add(1e-5));
    const w = shore.sample(xz, h, dS);
    const lvl = w.level.sub(w.fray).toVar();
    const wetNow = smoothstep5(lvl.add(0.14), lvl.sub(0.02), h);
    const wetDamp = smoothstep5(w.envelope.add(0.22), w.envelope.add(0.01), h).mul(0.6);
    const wetPool = smoothstep5(0.14, -0.02, h).mul(smoothstep5(45, 6, dS));
    const wetness = max6(max6(wetNow, wetDamp), wetPool).toVar();
    const beach = beachSurface({
      detail: terrain.detail,
      xz,
      h,
      dS,
      wetness,
      shoreDir,
      dCam,
      N
    });
    N.assign(normalize4(mix5(N, beach.N, sandF)));
    const base = mix5(land_, beach.albedo, sandF).toVar();
    const V = normalize4(cameraPosition3.sub(positionWorld2)).toVar();
    const NdL = max6(dot5(N, uniforms.sunDir), 0).toVar();
    const lit = shadow ? texture5(shadow.tex, uv).level(0).x : float6(1);
    const NdV = max6(dot5(N, V), 0).toVar();
    const sig2 = mix5(float6(0.12), float6(0.56), sandF).toVar();
    const onA = float6(1).sub(sig2.mul(0.5).div(sig2.add(0.33))).toVar();
    const onB = sig2.mul(0.45).div(sig2.add(0.09)).toVar();
    const retro = min4(max6(dot5(uniforms.sunDir, V).sub(NdL.mul(NdV)), 0).div(max6(max6(NdL, NdV), 0.05)), 1.2).mul(onB.div(onA));
    const sunRad = uniforms.sunColor.mul(uniforms.sunStrength).toVar();
    const bear = normalize4(vec26(uniforms.sunDir.x, uniforms.sunDir.z).add(1e-4)).toVar();
    const SY = 0.16, SH = Math.sqrt(1 - 0.16 * 0.16);
    const AY = 0.5, AH = Math.sqrt(1 - 0.5 * 0.5);
    const skyRad = atmosphere.inscatter(vec35(0, 1, 0)).mul(0.42).add(atmosphere.inscatter(vec35(bear.x.mul(SH), SY, bear.y.mul(SH))).mul(0.34)).add(atmosphere.inscatter(vec35(bear.x.mul(-AH), AY, bear.y.mul(-AH))).mul(0.24)).mul(uniforms.skyStrength).add(uniforms.moonFill).toVar();
    const diffuse = mix5(
      NdL.mul(retro.add(1)),
      smoothstep5(-0.2, 1, dot5(N, uniforms.sunDir)),
      sandF
    ).toVar();
    const ao = t.z.toVar();
    const moonLit = smoothstep5(-0.35, 1, dot5(N, uniforms.moonDir));
    const shade = sunRad.mul(diffuse.mul(lit)).add(uniforms.moonRad.mul(moonLit).mul(mix5(1, 0.42, sandF)).mul(ao)).add(skyRad.mul(N.y.mul(0.5).add(0.5)).mul(ao)).add(uniforms.bounce.mul(sunRad).mul(ao));
    base.mulAssign(shade);
    const rough = mix5(mix5(float6(0.88), float6(0.42), wet), beach.roughness, sandF).toVar();
    const drowned = smoothstep5(0.05, -0.5, h).toVar();
    const F0 = mix5(float6(0.025), float6(3e-3), drowned).toVar();
    const Hv = normalize4(uniforms.sunDir.add(V)).toVar();
    const NdH = max6(dot5(N, Hv), 0).toVar();
    const a2 = pow5(rough, 4).toVar();
    const dn = NdH.mul(NdH).mul(a2.sub(1)).add(1).toVar();
    const D = a2.div(dn.mul(dn).mul(Math.PI));
    const F = F0.add(F0.oneMinus().mul(pow5(max6(dot5(V, Hv), 0).oneMinus(), 5)));
    const kv = pow5(rough, 2).mul(0.5).toVar();
    const Vis = float6(0.5).div(max6(
      NdL.mul(NdV.mul(kv.oneMinus()).add(kv)).add(NdV.mul(NdL.mul(kv.oneMinus()).add(kv))),
      1e-4
    ));
    base.addAssign(sunRad.mul(D.mul(F).mul(Vis).mul(NdL).mul(lit)));
    const R = reflect(V.negate(), N).toVar();
    const envF = F0.add(F0.oneMinus().mul(pow5(NdV.oneMinus(), 5))).mul(pow5(rough.oneMinus(), 2));
    base.addAssign(atmosphere.inscatter(R).mul(uniforms.skyStrength).mul(envF));
    const sparkle = pow5(max6(dot5(reflect(V.negate(), beach.facetN), uniforms.sunDir), 0), 900).mul(beach.facetMask).mul(sandF).mul(lit).mul(drowned.oneMinus());
    base.addAssign(sunRad.mul(sparkle).mul(2.4));
    const lace = texture5(terrain.detail, xz.div(2.6)).z;
    const drying = w.trail.mul(smoothstep5(w.envelope.add(0.02), w.envelope.sub(0.22), h)).mul(smoothstep5(lvl.sub(0.05), lvl.add(0.1), h)).mul(smoothstep5(0.36, 0.76, lace)).mul(0.8);
    base.assign(mix5(base, sunRad.add(skyRad).mul(0.5), drying.clamp(0, 1)));
    const column = max6(uniforms.seaLevel.sub(h), 0).toVar();
    base.mulAssign(exp3(AQUATIC_EXTINCTION.mul(column).negate()));
    const capA = texture5(terrain.detail, xz.div(7).add(vec26(0.023, 0.011).mul(uniforms.time))).x;
    const capB = texture5(terrain.detail, xz.div(4.6).add(vec26(-0.017, 0.019).mul(uniforms.time))).x;
    const web = pow5(max6(float6(1).sub(abs3(capA.add(capB)).mul(2.6)), 0), 4);
    const focus = exp3(column.mul(-0.12)).mul(smoothstep5(0.03, 0.3, column)).mul(lit);
    base.addAssign(sunRad.mul(web.mul(focus).mul(0.22)));
    const sub = clamp4(h.negate().sub(1.4).div(7), 0, 1).mul(uniforms.submerged.oneMinus());
    base.assign(mix5(base, uniforms.deepTint.mul(skyRad.add(0.2)), sub));
    return atmosphere.aerial(base, positionWorld2, cameraPosition3);
  })();
  const geometry = new THREE6.PlaneGeometry(land.meshSpan, land.meshSpan, 768, 768);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE6.Mesh(geometry, material);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

// output/app/world/shore.js
import {
  texture as texture6,
  uniform as uniform5,
  float as float7,
  vec2 as vec27,
  mix as mix6,
  max as max7,
  smoothstep as smoothstep6,
  sin as sin5,
  cos as cos3,
  sqrt as sqrt2,
  exp as exp4,
  pow as pow6,
  clamp as clamp5
} from "three/tsl";
var KD2 = 3.1;
var KT = 1.3;
var DECAY = 1.45;
var RUNUP = 0.36;
var DRAW = 0.3;
var DRAW_DEPTH = 0.22;
function makeShore(detailTex) {
  const timeU = uniform5(0);
  const field = (xz) => texture6(detailTex, xz.div(96));
  function sample(xz, bedH, dS, tOff = 0) {
    const dd = max7(bedH.negate(), 0).toVar();
    const near = smoothstep6(45, 3, dS).toVar();
    const n = field(xz).toVar();
    const dr = timeU.add(tOff).mul(0.55).toVar();
    const tn = texture6(
      detailTex,
      vec27(xz.x.add(dr), xz.y.sub(dr.mul(0.62))).div(43)
    ).toVar();
    const mag = exp4(dd.div(-DECAY)).toVar();
    const p = dd.mul(KD2).add(timeU.add(tOff).mul(KT)).add(n.w.sub(0.5).mul(0.9)).add(tn.w.sub(0.5).mul(0.75)).toVar();
    const sw = sin5(p.add(cos3(p).mul(mag.oneMinus()))).mul(-0.5).add(0.5);
    const shape = pow6(mix6(tn.z, n.z, 0.32), 1.35);
    const patch = mix6(float7(0.24), float7(1.28), shape).toVar();
    const swing = sqrt2(mag).mul(patch).mul(near).mul(RUNUP).toVar();
    const envelope = swing.mul(1 - DRAW).toVar();
    const level = sw.sub(smoothstep6(DRAW_DEPTH, 0, dd).mul(DRAW)).mul(swing);
    const trail = sin5(p.sub(Math.PI * 0.85)).mul(0.5).add(0.5).mul(mag).mul(patch).mul(near);
    const fray = texture6(
      detailTex,
      vec27(xz.x.sub(dr.mul(1.4)), xz.y.add(dr.mul(0.4))).div(7)
    ).z.sub(0.5).mul(0.075).mul(near);
    return { level, trail, envelope, fray };
  }
  function lip(dh) {
    const e = clamp5(float7(1).sub(dh.add(0.02).mul(5)), 0, 1).toVar();
    return sqrt2(max7(float7(1).sub(e.mul(e)), 0)).mul(smoothstep6(0.55, 0.12, dh)).mul(smoothstep6(-0.07, 0.015, dh)).mul(0.085);
  }
  function foam(trail, dh) {
    const dry = smoothstep6(-0.045, 0.012, dh).toVar();
    const edge = dry.mul(smoothstep6(0.13, 0.03, dh));
    return max7(trail.mul(smoothstep6(0.45, 0.03, dh)).mul(dry).mul(0.55), edge).clamp(0, 1);
  }
  return { timeU, sample, lip, foam };
}

// output/app/world/config.js
function deepSeal(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal(o[k]);
  }
  return Object.seal(o);
}
var world = deepSeal({
  layers: {
    ocean: true,
    // FFT 海洋 ↔ 平静镜面海
    island: true,
    // 大陆 + 草地 + 玩家 + 棕榈
    birds: true,
    // 碎浪线上盘旋的鸥
    woods: true,
    // 内陆——梣树林、飘叶、家园
    flowers: true
    // 草甸花丛
  },
  land: {
    worldScale: 2200,
    // 地形图覆盖的米数（陆地居中）
    heightSpan: 340,
    // R 通道编码范围——必须盖住最高的山脊
    seaFloor: -22,
    // 海床裙边到此为止
    meshSpan: 2e3,
    // 可见地形网格范围（之外的海床算深水）
    sandTop: 3.3,
    // 海滩 → 草甸的过渡高度
    wadeDepth: 0.55,
    // 玩家可以涉水到这个深度
    treeLine: 190,
    // 超过这个高度草让位给岩石
    // 开屏镜头，集中在一处：玩家站哪里，镜头相对他们在哪里。
    // 棕榈散布要在两者之间留出走廊——只清玩家的脚下，
    // 镜头上还是会长满树，而镜头上的树不是树林，是帘子。
    // 别墅前那片草坡：海在左、房子在右上，人物站在齐腰高的草里。
    spawn: [-297.8, -143.4],
    spawnEye: [-8, 4.6, 8.9],
    spawnClear: 13
  },
  birds: {
    count: 52,
    // 空中鸥的数量
    groups: 9
    // 它们共享的盘旋圈——鸥总是成群松散地转
  },
  // 你扮演谁。人物完全由种子驱动——没有网格、没有贴图、
  // 没有文件——一个角色就是一个整数，别无他物。
  // `seed` 就是那个整数，原样交给 `makeDna`。
  //
  // 身高以米计，但不能按真人身高读：Q 版比例把身体的三分之一
  // 放在头上，所以读起来的身高大约是数字的一半。3.1 米是
  // 让角色在这座岛的画框里立得住所需的高度——草甸的草叶
  // 本身就齐腰高，棕榈二十米，用真实的 1.55 米，
  // 主角就成了风景里的一个细节，而不是风景为之存在的东西。
  actors: [
    { name: "\u76AE\u59C6", seed: 8460, grid: 4, height: 3.1 },
    { name: "\u6731\u8BFA", seed: 9115, grid: 9, height: 3.1 }
  ],
  trees: {
    // 散布按面积限制，不按数量：棕榈只取 17 米以下的沿海带，
    // 树林噪声再把它们限制在其中约一半。这大致是岛屿按
    // `spacing` 实际装得下的量——要得再多只是白烧拒绝采样。
    count: 160,
    spacing: 6.5,
    // 棕榈间最小距离（米）
    inlandFraction: 0.14
  },
  // 内陆林地——有明显树干的阔叶树，不是棕榈
  grove: {
    count: 430,
    // `spacing` 是树干间距的*基线*下限；散布会按立地缩放它——
    // 疏地约 11 米，林分内部约 4.5 米。处处一个平底限，
    // 不管林分噪声怎么调，长出来的都是果园。
    spacing: 7.5,
    // 空中的叶子按*每棵树*计，从那棵树自己的树冠落下——
    // 而不是环绕相机的叶场：相机场读起来是天气，不是落叶。
    // 树林很疏——一棵树摊约 400 平方米地面——
    // 所以每棵的数量必须慷慨，才填得满空气：
    // 300 片叶子、约 20 秒落程，相当于每 70 ms 有一片叶子
    // 离开每座树冠。430 棵树就是 12.9 万个四边形；
    // 因为它们钉在岛上而不跟着镜头，远处的会在顶点阶段
    // 塌成一个点。
    leavesPerTree: 300
  },
  // 花，成丛而不是遍地。`patches` 是岛上长花的地方数；
  // `perPatch` 是每处尝试的候选数，有机分布场大约留下一半——
  // 真实数量接近 patches × perPatch × 0.5，另加房子周围的五丛。
  flowers: {
    patches: 34,
    perPatch: 300,
    radius: 11
  },
  // 房子——一座峡谷别墅——坐落在烘焙从地形里挑出的整平台地上。
  // 台地必须容纳包括露台在内的整个基底（约 21 x 18 米，
  // 中心略偏建筑前方），否则南侧露台会悬挑到山坡外面。
  homestead: {
    enabled: true,
    // 模型原始尺度下房子宽 23 米、高 10.8 米——
    // 那是为 1.7 米的人盖的，屋脊相当于六层人物高。
    // 把 3.1 米的主角立在旁边，它就成了娃娃屋：
    // 人物的头能够到平层的天花板。这里把人房比例放回
    // 它该在的位置；一切有米数的东西——下面的整平台地、
    // 阴影盒、灯组——都从它推导，而不是各写一份。
    //
    // 1.75 是算术上的答案，而不是对的那个。它让*建筑*
    // 相对 3.1 米的人物是准的——3.1/1.7 = 1.82，1.75 已经
    // 只差一掌——但室内读起来仍然局促，因为房间不是用卷尺
    // 判断的。这个主角是风格化造型：三分之一身高是头，
    // 眼睛在 2.40 米，而不是同等身高的真人该有的 2.9 米，
    // 而判断房间大小的正是眼睛。1.75 时站在门厅里，
    // 视点只到 5.7 米房间的 42%，旁边书架高过头顶一截，
    // 读起来是条走廊。2.10 在头顶留出 6.9 米，
    // 并且把每一处门洞、平台和台面一起带大——
    // 也包括下面那段楼梯的落地平台，所以踏面不必再砍一次。
    scale: 2.1,
    // 地块，在房子自己的坐标系里、**按缩放 1**：先是面宽半宽，
    // 然后沿自身轴向的前后（+ 朝水面）。用矩形而不是半径，
    // 因为地面切削与草叶清理都按*它*做；圆形台地就是个圆——
    // 那是这座岛已经被告诫过两次不该出现的形状。
    plot: [12.5, -9.5, 13.5],
    shoreRange: [95, 300],
    // 选址可离碎浪多远（米）
    shadowRange: 150
    // 超过这个距离别墅自己的阴影贴图关闭
  },
  // 草叶瓦片跟随玩家（陆地远大于一块瓦片）；
  // 草叶够不到的地方由地形的草皮绿意接管
  grassOverrides: {
    // 间距 = tileSize / bladesPerSide，它是唯一决定草甸
    // 读起来是草地还是秃斑毛皮的数字。基准是 130 米铺 1024——
    // 12.7 厘米。这里曾把同样的 1024 摊到 288 米，即 28 厘米：
    // 同样的预算摊到五倍的面积上，山坡正是因此秃掉的。
    // 200 米铺 1600 与基准持平（12.5 厘米），
    // 瓦片仍能伸到百米开外，由地形草皮接管。
    tileSize: 200,
    bladesPerSide: 1600,
    // ……然后还得*保住*它们。从间接缓冲数存活数是
    // 调校唯一诚实的方法：站在草甸里，瓦片中 164 万棵草叶
    // 实际渲染的是 4.8 万。视锥剔除占大头，也应该；
    // 但距离稀疏曾在 100 米处——瓦片内部——把草地砍到 30%，
    // 而那正是评价一片草甸的中距离。远草叶是 LOD2，
    // 每棵三个三角形，留着它们几乎不花钱。
    fullRadius: 30,
    falloffRadius: 104,
    farDensity: 0.85,
    // 草地 demo 的主角和这一个不是同一个尺寸，所以跳跃
    // 不该放在 `grass/config.js` 里、和其余玩家参数一起。
    // 5.2 m/s 对 g = 16 是 0.85 米的一跳——3.1 米人物身高的
    // 27%，正好是真人的水平，也正好是错的目标：这座岛是
    // 340 米的火山、一米高的岸浪和一层要跳上去的露台，
    // 在这上面写实的弹跳读起来就是沉。7.0 能过 1.53 米——
    // 人物自身身高的一半——滞空 0.9 秒。重力刻意不动：
    // 调低重力能换来同样的高度，但换的是飘，而下落的重量感
    // 正是"跳跃"手感的一大半。
    jumpSpeed: 7
  }
});

// output/app/grass/config.js
function deepSeal2(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal2(o[k]);
  }
  return Object.seal(o);
}
var TILE_SIZE = 130;
var BLADES_PER_SIDE = 1024;
var COUNT = BLADES_PER_SIDE * BLADES_PER_SIDE;
var SPACING = TILE_SIZE / BLADES_PER_SIDE;
var config = deepSeal2({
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

// output/app/sky/config.js
function deepSeal3(o) {
  for (const k of Object.keys(o)) {
    if (o[k] && typeof o[k] === "object") deepSeal3(o[k]);
  }
  return Object.seal(o);
}
var config2 = deepSeal3({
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

// .tmp/extract/entries/IslandTerrain.js
var clone = (value) => JSON.parse(JSON.stringify(value));
async function createIslandTerrain(params = {}) {
  const renderer = params.renderer;
  if (!renderer) throw new Error("createIslandTerrain requires params.renderer (an initialized WebGPURenderer).");
  const config3 = params.config ?? clone(world);
  const grassConfig = params.grassConfig ?? clone(config);
  const skyConfig = params.skyConfig ?? clone(config2);
  const atmosphere = params.atmosphere ?? makeAtmosphere(skyConfig);
  atmosphere.setTime(skyConfig.time.hour);
  const terrain = await makeIslandTerrain(renderer, grassConfig, config3.land, config3.trees, config3.grove, config3.homestead, params.onProgress);
  const shore = makeShore(terrain.detail);
  const shadow = makeTerrainShadow(terrain, config3.land, atmosphere.uniforms.sunDir);
  shadow.update(renderer, true);
  const ground = makeIslandMesh(terrain, atmosphere, grassConfig, config3.land, shadow, shore);
  return {
    terrain,
    ground,
    mesh: ground.mesh,
    shore,
    shadow,
    atmosphere,
    config: config3,
    grassConfig,
    update(renderer2, dt = 0) {
      atmosphere.uniforms.time.value += dt;
      atmosphere.update(renderer2);
      shadow.update(renderer2);
      shore.timeU.value = atmosphere.uniforms.time.value;
    }
  };
}
export {
  createIslandTerrain
};
