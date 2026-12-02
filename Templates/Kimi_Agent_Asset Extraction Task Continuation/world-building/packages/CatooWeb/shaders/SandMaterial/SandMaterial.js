/**
 * SandMaterial — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/SandMaterial.js
import * as THREE2 from "three/webgpu";

// output/app/world/sand.js
import * as THREE from "three/webgpu";
import {
  texture,
  float,
  vec2,
  vec3,
  normalize,
  dot,
  mix,
  smoothstep,
  max,
  length,
  sin,
  pow,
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
var srgb = (r, g, b) => {
  const c = new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
  return vec3(c.r, c.g, c.b);
};
var P_FINE = 0.55;
var P_MID = 9;
var P_PATCH = 67;
var A_MID = 0.61;
var A_PATCH = -0.29;
var rot = (p, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return vec2(p.x.mul(c).sub(p.y.mul(s)), p.x.mul(s).add(p.y.mul(c)));
};
var unrot = (d, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return vec2(d.x.mul(c).add(d.y.mul(s)), d.y.mul(c).sub(d.x.mul(s)));
};
var crest = (p) => sin(p).abs().oneMinus().pow(1.5).sub(0.27);
function beachSurface(ctx) {
  const { detail, xz, h, dS, wetness, shoreDir, dCam, N } = ctx;
  const dF = texture(detail, xz.div(P_FINE)).toVar();
  const dM = texture(detail, rot(xz, A_MID).div(P_MID)).toVar();
  const dP = texture(detail, rot(xz, A_PATCH).div(P_PATCH)).toVar();
  const onSand = smoothstep(3.4, 0.9, h).mul(wetness.mul(wetness).mul(0.85).oneMinus()).toVar();
  const ridge = crest(dS.mul(0.48).add(dP.z.sub(0.5).mul(4.4))).mul(smoothstep(220, 40, dCam).mul(0.1).mul(onSand)).toVar();
  const windDir = vec2(0.8, 0.6);
  const combMask = smoothstep(0.28, 0.6, dP.w).toVar();
  const comb = crest(dot(xz, windDir).mul(24).add(dM.z.sub(0.5).mul(5.2)).add(dP.z.sub(0.5).mul(3))).mul(smoothstep(48, 6, dCam).mul(0.105).mul(onSand).mul(combMask)).toVar();
  const clump = dM.w.mul(0.9).add(0.55).toVar();
  const gradF = vec2(dF.x, dF.y).mul(clump.mul(0.24));
  const gradM = unrot(vec2(dM.x, dM.y), A_MID).mul(0.17);
  const relief = gradF.add(gradM).mul(onSand.mul(0.75).add(0.25)).toVar();
  const sandN = normalize(N.add(vec3(relief.x, 0, relief.y)).add(vec3(shoreDir.x, 0, shoreDir.y).mul(ridge)).add(vec3(windDir.x, 0, windDir.y).mul(comb))).toVar();
  const quartz = srgb(0.78, 0.715, 0.595);
  const dark = srgb(0.44, 0.36, 0.26);
  const shellW = srgb(0.94, 0.91, 0.84);
  const heavies = dP.z.mul(0.55).add(dM.z.mul(0.45)).toVar();
  const sandDry = mix(quartz, dark, smoothstep(0.34, 0.9, heavies).mul(0.32)).toVar();
  sandDry.mulAssign(dF.z.sub(0.5).mul(clump.mul(0.17)).add(1));
  sandDry.mulAssign(dM.z.sub(0.5).mul(0.24).add(1));
  const GS = 26;
  const gCell = floor(xz.mul(GS)).toVar();
  const gFrac = fract(xz.mul(GS)).toVar();
  const gHash = (o) => fract(sin(dot(gCell.add(o), vec2(127.1, 311.7))).mul(43758.5453));
  const g1 = gHash(0).toVar(), g2 = gHash(5.3).toVar(), grain = gHash(11.7).toVar();
  const gD = length(gFrac.sub(vec2(g1, g2).mul(0.66).add(0.17))).toVar();
  const shell = smoothstep(0.34, 0.12, gD).mul(smoothstep(0.9, 0.98, grain)).mul(smoothstep(30, 4, dCam)).toVar();
  const drowned = smoothstep(0.05, -0.5, h).toVar();
  sandDry.assign(mix(sandDry, shellW, shell.mul(mix(float(0.5), float(0.12), drowned))));
  const albedo = pow(sandDry, vec3(wetness.add(1))).mul(wetness.mul(0.05).oneMinus()).mul(smoothstep(0.5, 0.15, gD).mul(0.09).mul(smoothstep(90, 10, dCam)).add(0.965)).mul(ridge.add(comb).mul(0.8).add(1)).toVar();
  const roughness = mix(
    mix(float(0.95), float(0.09), pow(wetness, float(0.65))),
    float(0.62),
    drowned
  ).toVar();
  const facetN = normalize(sandN.add(
    vec3(g1.sub(0.5), 0, g2.sub(0.5)).mul(0.9)
  )).toVar();
  const facetMask = smoothstep(0.42, 0.16, gD).mul(wetness.oneMinus()).mul(smoothstep(90, 12, dCam)).toVar();
  return { albedo, N: sandN, roughness, facetN, facetMask };
}

// .tmp/extract/entries/SandMaterial.js
function createSandMaterial(params = {}) {
  const detailTexture = params.detailTexture ?? makeSandDetail();
  const anisotropy = params.anisotropy ?? 16;
  detailTexture.anisotropy = anisotropy;
  detailTexture.needsUpdate = true;
  return { detailTexture, createSurface: (context) => beachSurface({ ...context, detailTex: detailTexture }) };
}
export {
  createSandMaterial
};
