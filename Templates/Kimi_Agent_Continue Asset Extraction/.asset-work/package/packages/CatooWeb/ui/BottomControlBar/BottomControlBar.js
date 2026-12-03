(function() {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) s(n);
  new MutationObserver((n) => {
    for (const i of n)
      if (i.type === "childList")
        for (const r of i.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && s(r);
  }).observe(document, { childList: true, subtree: true });
  function t(n) {
    const i = {};
    return n.integrity && (i.integrity = n.integrity), n.referrerPolicy && (i.referrerPolicy = n.referrerPolicy), n.crossOrigin === "use-credentials" ? i.credentials = "include" : n.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i;
  }
  function s(n) {
    if (n.ep) return;
    n.ep = true;
    const i = t(n);
    fetch(n.href, i);
  }
})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const fh = "184";
const tR = 0;
const X2 = 1;
const sR = 2;
const Fu = 3;
const Oi = 0;
const Es = 1;
const bt = 2;
const io = 0;
const Hn = 1;
const b1 = 6;
const ui = 100;
const Ju = 204;
const eh = 205;
const Np = 0;
const Cp = 1;
const Ep = 2;
const ml = 3;
const Bp = 4;
const Fp = 5;
const kp = 6;
const Lp = 7;
const Hf = 0;
const Oa = 0;
const Nx = "attached";
const dR = "detached";
const w1 = 300;
const gl = 301;
const Pp = 302;
const _1 = 303;
const T1 = 304;
const _g = 306;
const Mn = 1e3;
const hi = 1001;
const Qa = 1002;
const zt = 1003;
const M1 = 1004;
const yl = 1005;
const Xt = 1006;
const Ip = 1007;
const _n = 1008;
const pR = 1008;
const Zs = 1009;
const Ks = 1013;
const Kt = 1014;
const Ss = 1015;
const Cs = 1016;
const Cn = 1023;
const mi = 1026;
const vr = 1027;
const Pl = 1028;
const Di = 1030;
const th = 37490;
const sh = 36285;
const nh = 2300;
const ih = 2301;
const V0 = 2302;
const Cx = 2303;
const el = 2400;
const tl = 2401;
const cf = 2402;
const R1 = 2500;
const bR = 0;
const a_ = 1;
const Rg = 2;
const oo = 0;
const wR = 1;
const yi = "";
const Ot = "srgb";
const Kn = "srgb-linear";
const lf = "linear";
const je = "srgb";
const G0 = "";
const c_ = "rg";
const _R = "ga";
const Ia = 7680;
const Ng = 519;
const l_ = 512;
const N1 = 513;
const u_ = 514;
const Il = 515;
const uf = 516;
const h_ = 517;
const xl = 518;
const d_ = 519;
const bl = 35044;
const sa = 35048;
const jn = 2e3;
const xi = 2001;
const sc = { TEXTURE_COMPARE: "depthTextureCompare" };
function IR(o) {
  for (let e = o.length - 1; e >= 0; --e) if (o[e] >= 65535) return true;
  return false;
}
function rh(o) {
  return ArrayBuffer.isView(o) && !(o instanceof DataView);
}
function hf(o) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", o);
}
const Ex = {};
function Cg(...o) {
  const e = "THREE." + o.shift();
  console.log(e, ...o);
}
function p_(o) {
  const e = o[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = o[1];
    t && t.isStackTrace ? o[0] += " " + t.getLocation() : o[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return o;
}
function Te(...o) {
  o = p_(o);
  const e = "THREE." + o.shift();
  {
    const t = o[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...o);
  }
}
function ge(...o) {
  o = p_(o);
  const e = "THREE." + o.shift();
  {
    const t = o[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...o);
  }
}
function Pt(...o) {
  const e = o.join(" ");
  e in Ex || (Ex[e] = true, Te(...o));
}
const m_ = {
  [Np]: Cp,
  [Ep]: kp,
  [Bp]: Lp,
  [ml]: Fp,
  [Cp]: Np,
  [kp]: Ep,
  [Lp]: Bp,
  [Fp]: ml
};
class Yi {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const s = this._listeners;
    s[e] === void 0 && (s[e] = []), s[e].indexOf(t) === -1 && s[e].push(t);
  }
  hasEventListener(e, t) {
    const s = this._listeners;
    return s === void 0 ? false : s[e] !== void 0 && s[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const s = this._listeners;
    if (s === void 0) return;
    const n = s[e];
    if (n !== void 0) {
      const i = n.indexOf(t);
      i !== -1 && n.splice(i, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const s = t[e.type];
    if (s !== void 0) {
      e.target = this;
      const n = s.slice(0);
      for (let i = 0, r = n.length; i < r; i++) n[i].call(this, e);
      e.target = null;
    }
  }
}
const rn = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff"
];
let Bx = 1234567;
const Du = Math.PI / 180;
const wl = 180 / Math.PI;
function Vi() {
  const o = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, s = Math.random() * 4294967295 | 0;
  return (rn[o & 255] + rn[o >> 8 & 255] + rn[o >> 16 & 255] + rn[o >> 24 & 255] + "-" + rn[e & 255] + rn[e >> 8 & 255] + "-" + rn[e >> 16 & 15 | 64] + rn[e >> 24 & 255] + "-" + rn[t & 63 | 128] + rn[t >> 8 & 255] + "-" + rn[t >> 16 & 255] + rn[t >> 24 & 255] + rn[s & 255] + rn[s >> 8 & 255] + rn[s >> 16 & 255] + rn[s >> 24 & 255]).toLowerCase();
}
function nt(o, e, t) {
  return Math.max(e, Math.min(t, o));
}
function C1(o, e) {
  return (o % e + e) % e;
}
function zR(o, e, t, s, n) {
  return s + (o - e) * (n - s) / (t - e);
}
function UR(o, e, t) {
  return o !== e ? (t - o) / (e - o) : 0;
}
function zu(o, e, t) {
  return (1 - t) * o + t * e;
}
function OR(o, e, t, s) {
  return zu(o, e, 1 - Math.exp(-t * s));
}
function VR(o, e = 1) {
  return e - Math.abs(C1(o, e * 2) - e);
}
function GR(o, e, t) {
  return o <= e ? 0 : o >= t ? 1 : (o = (o - e) / (t - e), o * o * (3 - 2 * o));
}
function $R(o, e, t) {
  return o <= e ? 0 : o >= t ? 1 : (o = (o - e) / (t - e), o * o * o * (o * (o * 6 - 15) + 10));
}
function WR(o, e) {
  return o + Math.floor(Math.random() * (e - o + 1));
}
function HR(o, e) {
  return o + Math.random() * (e - o);
}
function qR(o) {
  return o * (0.5 - Math.random());
}
function jR(o) {
  o !== void 0 && (Bx = o);
  let e = Bx += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function XR(o) {
  return o * Du;
}
function YR(o) {
  return o * wl;
}
function KR(o) {
  return (o & o - 1) === 0 && o !== 0;
}
function ZR(o) {
  return Math.pow(2, Math.ceil(Math.log(o) / Math.LN2));
}
function QR(o) {
  return Math.pow(2, Math.floor(Math.log(o) / Math.LN2));
}
function JR(o, e, t, s, n) {
  const i = Math.cos, r = Math.sin, a = i(t / 2), c = r(t / 2), l = i((e + s) / 2), u = r((e + s) / 2), h = i((e - s) / 2), d = r((e - s) / 2), p = i((s - e) / 2), f = r((s - e) / 2);
  switch (n) {
    case "XYX":
      o.set(a * u, c * h, c * d, a * l);
      break;
    case "YZY":
      o.set(c * d, a * u, c * h, a * l);
      break;
    case "ZXZ":
      o.set(c * h, c * d, a * u, a * l);
      break;
    case "XZX":
      o.set(a * u, c * f, c * p, a * l);
      break;
    case "YXY":
      o.set(c * p, a * u, c * f, a * l);
      break;
    case "ZYZ":
      o.set(c * f, c * p, a * u, a * l);
      break;
    default:
      Te(
        "MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + n
      );
  }
}
function bn(o, e) {
  switch (e.constructor) {
    case Float32Array:
      return o;
    case Uint32Array:
      return o / 4294967295;
    case Uint16Array:
      return o / 65535;
    case Uint8Array:
      return o / 255;
    case Int32Array:
      return Math.max(o / 2147483647, -1);
    case Int16Array:
      return Math.max(o / 32767, -1);
    case Int8Array:
      return Math.max(o / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Je(o, e) {
  switch (e.constructor) {
    case Float32Array:
      return o;
    case Uint32Array:
      return Math.round(o * 4294967295);
    case Uint16Array:
      return Math.round(o * 65535);
    case Uint8Array:
      return Math.round(o * 255);
    case Int32Array:
      return Math.round(o * 2147483647);
    case Int16Array:
      return Math.round(o * 32767);
    case Int8Array:
      return Math.round(o * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const Zo = {
  DEG2RAD: Du,
  RAD2DEG: wl,
  generateUUID: Vi,
  clamp: nt,
  euclideanModulo: C1,
  mapLinear: zR,
  inverseLerp: UR,
  lerp: zu,
  damp: OR,
  pingpong: VR,
  smoothstep: GR,
  smootherstep: $R,
  randInt: WR,
  randFloat: HR,
  randFloatSpread: qR,
  seededRandom: jR,
  degToRad: XR,
  radToDeg: YR,
  isPowerOfTwo: KR,
  ceilPowerOfTwo: ZR,
  floorPowerOfTwo: QR,
  setQuaternionFromProperEuler: JR,
  normalize: Je,
  denormalize: bn
};
class qe {
  static {
    qe.prototype.isVector2 = true;
  }
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const t = this.x, s = this.y, n = e.elements;
    return this.x = n[0] * t + n[3] * s + n[6], this.y = n[1] * t + n[4] * s + n[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this;
  }
  clampLength(e, t) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(nt(s, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const s = this.dot(e) / t;
    return Math.acos(nt(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, s = this.y - e.y;
    return t * t + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, s) {
    return this.x = e.x + (t.x - e.x) * s, this.y = e.y + (t.y - e.y) * s, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const s = Math.cos(t), n = Math.sin(t), i = this.x - e.x, r = this.y - e.y;
    return this.x = i * s - r * n + e.x, this.y = i * n + r * s + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class gt {
  constructor(e = 0, t = 0, s = 0, n = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = s, this._w = n;
  }
  static slerpFlat(e, t, s, n, i, r, a) {
    let c = s[n + 0], l = s[n + 1], u = s[n + 2], h = s[n + 3], d = i[r + 0], p = i[r + 1], f = i[r + 2], m = i[r + 3];
    if (h !== m || c !== d || l !== p || u !== f) {
      let g = c * d + l * p + u * f + h * m;
      g < 0 && (d = -d, p = -p, f = -f, m = -m, g = -g);
      let y = 1 - a;
      if (g < 0.9995) {
        const x = Math.acos(g), v = Math.sin(x);
        y = Math.sin(y * x) / v, a = Math.sin(a * x) / v, c = c * y + d * a, l = l * y + p * a, u = u * y + f * a, h = h * y + m * a;
      } else {
        c = c * y + d * a, l = l * y + p * a, u = u * y + f * a, h = h * y + m * a;
        const x = 1 / Math.sqrt(c * c + l * l + u * u + h * h);
        c *= x, l *= x, u *= x, h *= x;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = u, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, s, n, i, r) {
    const a = s[n], c = s[n + 1], l = s[n + 2], u = s[n + 3], h = i[r], d = i[r + 1], p = i[r + 2], f = i[r + 3];
    return e[t] = a * f + u * h + c * p - l * d, e[t + 1] = c * f + u * d + l * h - a * p, e[t + 2] = l * f + u * p + a * d - c * h, e[t + 3] = u * f - a * h - c * d - l * p, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, s, n) {
    return this._x = e, this._y = t, this._z = s, this._w = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    const s = e._x, n = e._y, i = e._z, r = e._order, a = Math.cos, c = Math.sin, l = a(s / 2), u = a(n / 2), h = a(i / 2), d = c(s / 2), p = c(n / 2), f = c(i / 2);
    switch (r) {
      case "XYZ":
        this._x = d * u * h + l * p * f, this._y = l * p * h - d * u * f, this._z = l * u * f + d * p * h, this._w = l * u * h - d * p * f;
        break;
      case "YXZ":
        this._x = d * u * h + l * p * f, this._y = l * p * h - d * u * f, this._z = l * u * f - d * p * h, this._w = l * u * h + d * p * f;
        break;
      case "ZXY":
        this._x = d * u * h - l * p * f, this._y = l * p * h + d * u * f, this._z = l * u * f + d * p * h, this._w = l * u * h - d * p * f;
        break;
      case "ZYX":
        this._x = d * u * h - l * p * f, this._y = l * p * h + d * u * f, this._z = l * u * f - d * p * h, this._w = l * u * h + d * p * f;
        break;
      case "YZX":
        this._x = d * u * h + l * p * f, this._y = l * p * h + d * u * f, this._z = l * u * f - d * p * h, this._w = l * u * h - d * p * f;
        break;
      case "XZY":
        this._x = d * u * h - l * p * f, this._y = l * p * h - d * u * f, this._z = l * u * f + d * p * h, this._w = l * u * h + d * p * f;
        break;
      default:
        Te("Quaternion: .setFromEuler() encountered an unknown order: " + r);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const s = t / 2, n = Math.sin(s);
    return this._x = e.x * n, this._y = e.y * n, this._z = e.z * n, this._w = Math.cos(s), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, s = t[0], n = t[4], i = t[8], r = t[1], a = t[5], c = t[9], l = t[2], u = t[6], h = t[10], d = s + a + h;
    if (d > 0) {
      const p = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / p, this._x = (u - c) * p, this._y = (i - l) * p, this._z = (r - n) * p;
    } else if (s > a && s > h) {
      const p = 2 * Math.sqrt(1 + s - a - h);
      this._w = (u - c) / p, this._x = 0.25 * p, this._y = (n + r) / p, this._z = (i + l) / p;
    } else if (a > h) {
      const p = 2 * Math.sqrt(1 + a - s - h);
      this._w = (i - l) / p, this._x = (n + r) / p, this._y = 0.25 * p, this._z = (c + u) / p;
    } else {
      const p = 2 * Math.sqrt(1 + h - s - a);
      this._w = (r - n) / p, this._x = (i + l) / p, this._y = (c + u) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let s = e.dot(t) + 1;
    return s < 1e-8 ? (s = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = s) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = s)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = s), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(nt(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const s = this.angleTo(e);
    if (s === 0) return this;
    const n = Math.min(1, t / s);
    return this.slerp(e, n), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(
      this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
    );
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const s = e._x, n = e._y, i = e._z, r = e._w, a = t._x, c = t._y, l = t._z, u = t._w;
    return this._x = s * u + r * a + n * l - i * c, this._y = n * u + r * c + i * a - s * l, this._z = i * u + r * l + s * c - n * a, this._w = r * u - s * a - n * c - i * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let s = e._x, n = e._y, i = e._z, r = e._w, a = this.dot(e);
    a < 0 && (s = -s, n = -n, i = -i, r = -r, a = -a);
    let c = 1 - t;
    if (a < 0.9995) {
      const l = Math.acos(a), u = Math.sin(l);
      c = Math.sin(c * l) / u, t = Math.sin(t * l) / u, this._x = this._x * c + s * t, this._y = this._y * c + n * t, this._z = this._z * c + i * t, this._w = this._w * c + r * t, this._onChangeCallback();
    } else
      this._x = this._x * c + s * t, this._y = this._y * c + n * t, this._z = this._z * c + i * t, this._w = this._w * c + r * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, s) {
    return this.copy(e).slerp(t, s);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), s = Math.random(), n = Math.sqrt(1 - s), i = Math.sqrt(s);
    return this.set(
      n * Math.sin(e),
      n * Math.cos(e),
      i * Math.sin(t),
      i * Math.cos(t)
    );
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class A {
  static {
    A.prototype.isVector3 = true;
  }
  constructor(e = 0, t = 0, s = 0) {
    this.x = e, this.y = t, this.z = s;
  }
  set(e, t, s) {
    return s === void 0 && (s = this.z), this.x = e, this.y = t, this.z = s, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Fx.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Fx.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, s = this.y, n = this.z, i = e.elements;
    return this.x = i[0] * t + i[3] * s + i[6] * n, this.y = i[1] * t + i[4] * s + i[7] * n, this.z = i[2] * t + i[5] * s + i[8] * n, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, s = this.y, n = this.z, i = e.elements, r = 1 / (i[3] * t + i[7] * s + i[11] * n + i[15]);
    return this.x = (i[0] * t + i[4] * s + i[8] * n + i[12]) * r, this.y = (i[1] * t + i[5] * s + i[9] * n + i[13]) * r, this.z = (i[2] * t + i[6] * s + i[10] * n + i[14]) * r, this;
  }
  applyQuaternion(e) {
    const t = this.x, s = this.y, n = this.z, i = e.x, r = e.y, a = e.z, c = e.w, l = 2 * (r * n - a * s), u = 2 * (a * t - i * n), h = 2 * (i * s - r * t);
    return this.x = t + c * l + r * h - a * u, this.y = s + c * u + a * l - i * h, this.z = n + c * h + i * u - r * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(
      e.projectionMatrix
    );
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(
      e.matrixWorld
    );
  }
  transformDirection(e) {
    const t = this.x, s = this.y, n = this.z, i = e.elements;
    return this.x = i[0] * t + i[4] * s + i[8] * n, this.y = i[1] * t + i[5] * s + i[9] * n, this.z = i[2] * t + i[6] * s + i[10] * n, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this;
  }
  clampLength(e, t) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(nt(s, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, s) {
    return this.x = e.x + (t.x - e.x) * s, this.y = e.y + (t.y - e.y) * s, this.z = e.z + (t.z - e.z) * s, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const s = e.x, n = e.y, i = e.z, r = t.x, a = t.y, c = t.z;
    return this.x = n * c - i * a, this.y = i * r - s * c, this.z = s * a - n * r, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const s = e.dot(this) / t;
    return this.copy(e).multiplyScalar(s);
  }
  projectOnPlane(e) {
    return $0.copy(this).projectOnVector(e), this.sub($0);
  }
  reflect(e) {
    return this.sub($0.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const s = this.dot(e) / t;
    return Math.acos(nt(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, s = this.y - e.y, n = this.z - e.z;
    return t * t + s * s + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, s) {
    const n = Math.sin(t) * e;
    return this.x = n * Math.sin(s), this.y = Math.cos(t) * e, this.z = n * Math.cos(s), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, s) {
    return this.x = e * Math.sin(t), this.y = s, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), s = this.setFromMatrixColumn(e, 1).length(), n = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = s, this.z = n, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, s = Math.sqrt(1 - t * t);
    return this.x = s * Math.cos(e), this.y = t, this.z = s * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const $0 = new A();
const Fx = new gt();
class Ws {
  static {
    Ws.prototype.isMatrix3 = true;
  }
  constructor(e, t, s, n, i, r, a, c, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, s, n, i, r, a, c, l);
  }
  set(e, t, s, n, i, r, a, c, l) {
    const u = this.elements;
    return u[0] = e, u[1] = n, u[2] = a, u[3] = t, u[4] = i, u[5] = c, u[6] = s, u[7] = r, u[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, s = e.elements;
    return t[0] = s[0], t[1] = s[1], t[2] = s[2], t[3] = s[3], t[4] = s[4], t[5] = s[5], t[6] = s[6], t[7] = s[7], t[8] = s[8], this;
  }
  extractBasis(e, t, s) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), s.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const s = e.elements, n = t.elements, i = this.elements, r = s[0], a = s[3], c = s[6], l = s[1], u = s[4], h = s[7], d = s[2], p = s[5], f = s[8], m = n[0], g = n[3], y = n[6], x = n[1], v = n[4], w = n[7], S = n[2], T = n[5], M = n[8];
    return i[0] = r * m + a * x + c * S, i[3] = r * g + a * v + c * T, i[6] = r * y + a * w + c * M, i[1] = l * m + u * x + h * S, i[4] = l * g + u * v + h * T, i[7] = l * y + u * w + h * M, i[2] = d * m + p * x + f * S, i[5] = d * g + p * v + f * T, i[8] = d * y + p * w + f * M, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], s = e[1], n = e[2], i = e[3], r = e[4], a = e[5], c = e[6], l = e[7], u = e[8];
    return t * r * u - t * a * l - s * i * u + s * a * c + n * i * l - n * r * c;
  }
  invert() {
    const e = this.elements, t = e[0], s = e[1], n = e[2], i = e[3], r = e[4], a = e[5], c = e[6], l = e[7], u = e[8], h = u * r - a * l, d = a * c - u * i, p = l * i - r * c, f = t * h + s * d + n * p;
    if (f === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const m = 1 / f;
    return e[0] = h * m, e[1] = (n * l - u * s) * m, e[2] = (a * s - n * r) * m, e[3] = d * m, e[4] = (u * t - n * c) * m, e[5] = (n * i - a * t) * m, e[6] = p * m, e[7] = (s * c - l * t) * m, e[8] = (r * t - s * i) * m, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, s, n, i, r, a) {
    const c = Math.cos(i), l = Math.sin(i);
    return this.set(
      s * c,
      s * l,
      -s * (c * r + l * a) + r + e,
      -n * l,
      n * c,
      -n * (-l * r + c * a) + a + t,
      0,
      0,
      1
    ), this;
  }
  scale(e, t) {
    return this.premultiply(W0.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(W0.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(W0.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), s = Math.sin(e);
    return this.set(t, -s, 0, s, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, s = e.elements;
    for (let n = 0; n < 9; n++) if (t[n] !== s[n]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let s = 0; s < 9; s++) this.elements[s] = e[s + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const s = this.elements;
    return e[t] = s[0], e[t + 1] = s[1], e[t + 2] = s[2], e[t + 3] = s[3], e[t + 4] = s[4], e[t + 5] = s[5], e[t + 6] = s[6], e[t + 7] = s[7], e[t + 8] = s[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const W0 = new Ws();
const kx = new Ws().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
);
const Lx = new Ws().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function eN() {
  const o = {
    enabled: true,
    workingColorSpace: Kn,
    spaces: {},
    convert: function(n, i, r) {
      return this.enabled === false || i === r || !i || !r || (this.spaces[i].transfer === je && (n.r = ao(n.r), n.g = ao(n.g), n.b = ao(n.b)), this.spaces[i].primaries !== this.spaces[r].primaries && (n.applyMatrix3(this.spaces[i].toXYZ), n.applyMatrix3(this.spaces[r].fromXYZ)), this.spaces[r].transfer === je && (n.r = cl(n.r), n.g = cl(n.g), n.b = cl(n.b))), n;
    },
    workingToColorSpace: function(n, i) {
      return this.convert(n, this.workingColorSpace, i);
    },
    colorSpaceToWorking: function(n, i) {
      return this.convert(n, i, this.workingColorSpace);
    },
    getPrimaries: function(n) {
      return this.spaces[n].primaries;
    },
    getTransfer: function(n) {
      return n === yi ? lf : this.spaces[n].transfer;
    },
    getToneMappingMode: function(n) {
      return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard";
    },
    getLuminanceCoefficients: function(n, i = this.workingColorSpace) {
      return n.fromArray(this.spaces[i].luminanceCoefficients);
    },
    define: function(n) {
      Object.assign(this.spaces, n);
    },
    _getMatrix: function(n, i, r) {
      return n.copy(this.spaces[i].toXYZ).multiply(this.spaces[r].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(n) {
      return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(n = this.workingColorSpace) {
      return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
    },
    fromWorkingColorSpace: function(n, i) {
      return Pt(
        "ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."
      ), o.workingToColorSpace(n, i);
    },
    toWorkingColorSpace: function(n, i) {
      return Pt(
        "ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."
      ), o.colorSpaceToWorking(n, i);
    }
  }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], s = [0.3127, 0.329];
  return o.define({
    [Kn]: {
      primaries: e,
      whitePoint: s,
      transfer: lf,
      toXYZ: kx,
      fromXYZ: Lx,
      luminanceCoefficients: t,
      workingColorSpaceConfig: { unpackColorSpace: Ot },
      outputColorSpaceConfig: { drawingBufferColorSpace: Ot }
    },
    [Ot]: {
      primaries: e,
      whitePoint: s,
      transfer: je,
      toXYZ: kx,
      fromXYZ: Lx,
      luminanceCoefficients: t,
      outputColorSpaceConfig: { drawingBufferColorSpace: Ot }
    }
  }), o;
}
const lt = eN();
function ao(o) {
  return o < 0.04045 ? o * 0.0773993808 : Math.pow(o * 0.9478672986 + 0.0521327014, 2.4);
}
function cl(o) {
  return o < 31308e-7 ? o * 12.92 : 1.055 * Math.pow(o, 0.41666) - 0.055;
}
let bc;
class tN {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let s;
    if (e instanceof HTMLCanvasElement) s = e;
    else {
      bc === void 0 && (bc = hf("canvas")), bc.width = e.width, bc.height = e.height;
      const n = bc.getContext("2d");
      e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), s = bc;
    }
    return s.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = hf("canvas");
      t.width = e.width, t.height = e.height;
      const s = t.getContext("2d");
      s.drawImage(e, 0, 0, e.width, e.height);
      const n = s.getImageData(0, 0, e.width, e.height), i = n.data;
      for (let r = 0; r < i.length; r++) i[r] = ao(i[r] / 255) * 255;
      return s.putImageData(n, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let s = 0; s < t.length; s++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[s] = Math.floor(ao(t[s] / 255) * 255) : t[s] = ao(t[s]);
      return { data: t, width: e.width, height: e.height };
    } else
      return Te(
        "ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."
      ), e;
  }
}
let sN = 0;
class E1 {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: sN++ }), this.uuid = Vi(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const s = { uuid: this.uuid, url: "" }, n = this.data;
    if (n !== null) {
      let i;
      if (Array.isArray(n)) {
        i = [];
        for (let r = 0, a = n.length; r < a; r++)
          n[r].isDataTexture ? i.push(H0(n[r].image)) : i.push(H0(n[r]));
      } else i = H0(n);
      s.url = i;
    }
    return t || (e.images[this.uuid] = s), s;
  }
}
function H0(o) {
  return typeof HTMLImageElement < "u" && o instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && o instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && o instanceof ImageBitmap ? tN.getDataURL(o) : o.data ? {
    data: Array.from(o.data),
    width: o.width,
    height: o.height,
    type: o.data.constructor.name
  } : (Te("Texture: Unable to serialize Texture."), {});
}
let nN = 0;
const q0 = new A();
class hs extends Yi {
  constructor(e = hs.DEFAULT_IMAGE, t = hs.DEFAULT_MAPPING, s = hi, n = hi, i = Xt, r = _n, a = Cn, c = Zs, l = hs.DEFAULT_ANISOTROPY, u = yi) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: nN++ }), this.uuid = Vi(), this.name = "", this.source = new E1(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = s, this.wrapT = n, this.magFilter = i, this.minFilter = r, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = c, this.offset = new qe(0, 0), this.repeat = new qe(1, 1), this.center = new qe(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ws(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = false;
  }
  get width() {
    return this.source.getSize(q0).x;
  }
  get height() {
    return this.source.getSize(q0).y;
  }
  get depth() {
    return this.source.getSize(q0).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y
    );
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
  }
  setValues(e) {
    for (const t in e) {
      const s = e[t];
      if (s === void 0) {
        Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const n = this[t];
      if (n === void 0) {
        Te(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      n && s && n.isVector2 && s.isVector2 || n && s && n.isVector3 && s.isVector3 || n && s && n.isMatrix3 && s.isMatrix3 ? n.copy(s) : this[t] = s;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const s = {
      metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (s.userData = this.userData), t || (e.textures[this.uuid] = s), s;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== w1) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case Mn:
          e.x = e.x - Math.floor(e.x);
          break;
        case hi:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case Qa:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case Mn:
          e.y = e.y - Math.floor(e.y);
          break;
        case hi:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case Qa:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
}
hs.DEFAULT_IMAGE = null;
hs.DEFAULT_MAPPING = w1;
hs.DEFAULT_ANISOTROPY = 1;
class ot {
  static {
    ot.prototype.isVector4 = true;
  }
  constructor(e = 0, t = 0, s = 0, n = 1) {
    this.x = e, this.y = t, this.z = s, this.w = n;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, s, n) {
    return this.x = e, this.y = t, this.z = s, this.w = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, s = this.y, n = this.z, i = this.w, r = e.elements;
    return this.x = r[0] * t + r[4] * s + r[8] * n + r[12] * i, this.y = r[1] * t + r[5] * s + r[9] * n + r[13] * i, this.z = r[2] * t + r[6] * s + r[10] * n + r[14] * i, this.w = r[3] * t + r[7] * s + r[11] * n + r[15] * i, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, s, n, i;
    const c = e.elements, l = c[0], u = c[4], h = c[8], d = c[1], p = c[5], f = c[9], m = c[2], g = c[6], y = c[10];
    if (Math.abs(u - d) < 0.01 && Math.abs(h - m) < 0.01 && Math.abs(f - g) < 0.01) {
      if (Math.abs(u + d) < 0.1 && Math.abs(h + m) < 0.1 && Math.abs(f + g) < 0.1 && Math.abs(l + p + y - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const v = (l + 1) / 2, w = (p + 1) / 2, S = (y + 1) / 2, T = (u + d) / 4, M = (h + m) / 4, b = (f + g) / 4;
      return v > w && v > S ? v < 0.01 ? (s = 0, n = 0.707106781, i = 0.707106781) : (s = Math.sqrt(v), n = T / s, i = M / s) : w > S ? w < 0.01 ? (s = 0.707106781, n = 0, i = 0.707106781) : (n = Math.sqrt(w), s = T / n, i = b / n) : S < 0.01 ? (s = 0.707106781, n = 0.707106781, i = 0) : (i = Math.sqrt(S), s = M / i, n = b / i), this.set(s, n, i, t), this;
    }
    let x = Math.sqrt(
      (g - f) * (g - f) + (h - m) * (h - m) + (d - u) * (d - u)
    );
    return Math.abs(x) < 1e-3 && (x = 1), this.x = (g - f) / x, this.y = (h - m) / x, this.z = (d - u) / x, this.w = Math.acos((l + p + y - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = nt(this.x, e.x, t.x), this.y = nt(this.y, e.y, t.y), this.z = nt(this.z, e.z, t.z), this.w = nt(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = nt(this.x, e, t), this.y = nt(this.y, e, t), this.z = nt(this.z, e, t), this.w = nt(this.w, e, t), this;
  }
  clampLength(e, t) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(nt(s, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    );
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, s) {
    return this.x = e.x + (t.x - e.x) * s, this.y = e.y + (t.y - e.y) * s, this.z = e.z + (t.z - e.z) * s, this.w = e.w + (t.w - e.w) * s, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Ki extends Yi {
  constructor(e = 1, t = 1, s = {}) {
    super(), s = Object.assign(
      {
        generateMipmaps: false,
        internalFormat: null,
        minFilter: Xt,
        depthBuffer: true,
        stencilBuffer: false,
        resolveDepthBuffer: true,
        resolveStencilBuffer: true,
        depthTexture: null,
        samples: 0,
        count: 1,
        depth: 1,
        multiview: false
      },
      s
    ), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = s.depth, this.scissor = new ot(0, 0, e, t), this.scissorTest = false, this.viewport = new ot(0, 0, e, t), this.textures = [];
    const n = { width: e, height: t, depth: s.depth }, i = new hs(n), r = s.count;
    for (let a = 0; a < r; a++)
      this.textures[a] = i.clone(), this.textures[a].isRenderTargetTexture = true, this.textures[a].renderTarget = this;
    this._setTextureOptions(s), this.depthBuffer = s.depthBuffer, this.stencilBuffer = s.stencilBuffer, this.resolveDepthBuffer = s.resolveDepthBuffer, this.resolveStencilBuffer = s.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = s.depthTexture, this.samples = s.samples, this.multiview = s.multiview;
  }
  _setTextureOptions(e = {}) {
    const t = {
      minFilter: Xt,
      generateMipmaps: false,
      flipY: false,
      internalFormat: null
    };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let s = 0; s < this.textures.length; s++)
      this.textures[s].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, s = 1) {
    if (this.width !== e || this.height !== t || this.depth !== s) {
      this.width = e, this.height = t, this.depth = s;
      for (let n = 0, i = this.textures.length; n < i; n++)
        this.textures[n].image.width = e, this.textures[n].image.height = t, this.textures[n].image.depth = s, this.textures[n].isData3DTexture !== true && (this.textures[n].isArrayTexture = this.textures[n].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, s = e.textures.length; t < s; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      const n = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new E1(n);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this.multiview = e.multiview, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class iN extends hs {
  constructor(e = null, t = 1, s = 1, n = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: s, depth: n }, this.magFilter = zt, this.minFilter = zt, this.wrapR = hi, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class we {
  static {
    we.prototype.isMatrix4 = true;
  }
  constructor(e, t, s, n, i, r, a, c, l, u, h, d, p, f, m, g) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, s, n, i, r, a, c, l, u, h, d, p, f, m, g);
  }
  set(e, t, s, n, i, r, a, c, l, u, h, d, p, f, m, g) {
    const y = this.elements;
    return y[0] = e, y[4] = t, y[8] = s, y[12] = n, y[1] = i, y[5] = r, y[9] = a, y[13] = c, y[2] = l, y[6] = u, y[10] = h, y[14] = d, y[3] = p, y[7] = f, y[11] = m, y[15] = g, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new we().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, s = e.elements;
    return t[0] = s[0], t[1] = s[1], t[2] = s[2], t[3] = s[3], t[4] = s[4], t[5] = s[5], t[6] = s[6], t[7] = s[7], t[8] = s[8], t[9] = s[9], t[10] = s[10], t[11] = s[11], t[12] = s[12], t[13] = s[13], t[14] = s[14], t[15] = s[15], this;
  }
  copyPosition(e) {
    const t = this.elements, s = e.elements;
    return t[12] = s[12], t[13] = s[13], t[14] = s[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(
      t[0],
      t[3],
      t[6],
      0,
      t[1],
      t[4],
      t[7],
      0,
      t[2],
      t[5],
      t[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(e, t, s) {
    return this.determinant() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), s.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, s) {
    return this.set(
      e.x,
      t.x,
      s.x,
      0,
      e.y,
      t.y,
      s.y,
      0,
      e.z,
      t.z,
      s.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(e) {
    if (e.determinant() === 0) return this.identity();
    const t = this.elements, s = e.elements, n = 1 / wc.setFromMatrixColumn(e, 0).length(), i = 1 / wc.setFromMatrixColumn(e, 1).length(), r = 1 / wc.setFromMatrixColumn(e, 2).length();
    return t[0] = s[0] * n, t[1] = s[1] * n, t[2] = s[2] * n, t[3] = 0, t[4] = s[4] * i, t[5] = s[5] * i, t[6] = s[6] * i, t[7] = 0, t[8] = s[8] * r, t[9] = s[9] * r, t[10] = s[10] * r, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, s = e.x, n = e.y, i = e.z, r = Math.cos(s), a = Math.sin(s), c = Math.cos(n), l = Math.sin(n), u = Math.cos(i), h = Math.sin(i);
    if (e.order === "XYZ") {
      const d = r * u, p = r * h, f = a * u, m = a * h;
      t[0] = c * u, t[4] = -c * h, t[8] = l, t[1] = p + f * l, t[5] = d - m * l, t[9] = -a * c, t[2] = m - d * l, t[6] = f + p * l, t[10] = r * c;
    } else if (e.order === "YXZ") {
      const d = c * u, p = c * h, f = l * u, m = l * h;
      t[0] = d + m * a, t[4] = f * a - p, t[8] = r * l, t[1] = r * h, t[5] = r * u, t[9] = -a, t[2] = p * a - f, t[6] = m + d * a, t[10] = r * c;
    } else if (e.order === "ZXY") {
      const d = c * u, p = c * h, f = l * u, m = l * h;
      t[0] = d - m * a, t[4] = -r * h, t[8] = f + p * a, t[1] = p + f * a, t[5] = r * u, t[9] = m - d * a, t[2] = -r * l, t[6] = a, t[10] = r * c;
    } else if (e.order === "ZYX") {
      const d = r * u, p = r * h, f = a * u, m = a * h;
      t[0] = c * u, t[4] = f * l - p, t[8] = d * l + m, t[1] = c * h, t[5] = m * l + d, t[9] = p * l - f, t[2] = -l, t[6] = a * c, t[10] = r * c;
    } else if (e.order === "YZX") {
      const d = r * c, p = r * l, f = a * c, m = a * l;
      t[0] = c * u, t[4] = m - d * h, t[8] = f * h + p, t[1] = h, t[5] = r * u, t[9] = -a * u, t[2] = -l * u, t[6] = p * h + f, t[10] = d - m * h;
    } else if (e.order === "XZY") {
      const d = r * c, p = r * l, f = a * c, m = a * l;
      t[0] = c * u, t[4] = -h, t[8] = l * u, t[1] = d * h + m, t[5] = r * u, t[9] = p * h - f, t[2] = f * h - p, t[6] = a * u, t[10] = m * h + d;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(rN, e, oN);
  }
  lookAt(e, t, s) {
    const n = this.elements;
    return Dn.subVectors(e, t), Dn.lengthSq() === 0 && (Dn.z = 1), Dn.normalize(), bo.crossVectors(s, Dn), bo.lengthSq() === 0 && (Math.abs(s.z) === 1 ? Dn.x += 1e-4 : Dn.z += 1e-4, Dn.normalize(), bo.crossVectors(s, Dn)), bo.normalize(), Ph.crossVectors(Dn, bo), n[0] = bo.x, n[4] = Ph.x, n[8] = Dn.x, n[1] = bo.y, n[5] = Ph.y, n[9] = Dn.y, n[2] = bo.z, n[6] = Ph.z, n[10] = Dn.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const s = e.elements, n = t.elements, i = this.elements, r = s[0], a = s[4], c = s[8], l = s[12], u = s[1], h = s[5], d = s[9], p = s[13], f = s[2], m = s[6], g = s[10], y = s[14], x = s[3], v = s[7], w = s[11], S = s[15], T = n[0], M = n[4], b = n[8], R = n[12], N = n[1], C = n[5], B = n[9], E = n[13], P = n[2], L = n[6], V = n[10], X = n[14], $ = n[3], U = n[7], W = n[11], D = n[15];
    return i[0] = r * T + a * N + c * P + l * $, i[4] = r * M + a * C + c * L + l * U, i[8] = r * b + a * B + c * V + l * W, i[12] = r * R + a * E + c * X + l * D, i[1] = u * T + h * N + d * P + p * $, i[5] = u * M + h * C + d * L + p * U, i[9] = u * b + h * B + d * V + p * W, i[13] = u * R + h * E + d * X + p * D, i[2] = f * T + m * N + g * P + y * $, i[6] = f * M + m * C + g * L + y * U, i[10] = f * b + m * B + g * V + y * W, i[14] = f * R + m * E + g * X + y * D, i[3] = x * T + v * N + w * P + S * $, i[7] = x * M + v * C + w * L + S * U, i[11] = x * b + v * B + w * V + S * W, i[15] = x * R + v * E + w * X + S * D, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], s = e[4], n = e[8], i = e[12], r = e[1], a = e[5], c = e[9], l = e[13], u = e[2], h = e[6], d = e[10], p = e[14], f = e[3], m = e[7], g = e[11], y = e[15], x = c * p - l * d, v = a * p - l * h, w = a * d - c * h, S = r * p - l * u, T = r * d - c * u, M = r * h - a * u;
    return t * (m * x - g * v + y * w) - s * (f * x - g * S + y * T) + n * (f * v - m * S + y * M) - i * (f * w - m * T + g * M);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, s) {
    const n = this.elements;
    return e.isVector3 ? (n[12] = e.x, n[13] = e.y, n[14] = e.z) : (n[12] = e, n[13] = t, n[14] = s), this;
  }
  invert() {
    const e = this.elements, t = e[0], s = e[1], n = e[2], i = e[3], r = e[4], a = e[5], c = e[6], l = e[7], u = e[8], h = e[9], d = e[10], p = e[11], f = e[12], m = e[13], g = e[14], y = e[15], x = t * a - s * r, v = t * c - n * r, w = t * l - i * r, S = s * c - n * a, T = s * l - i * a, M = n * l - i * c, b = u * m - h * f, R = u * g - d * f, N = u * y - p * f, C = h * g - d * m, B = h * y - p * m, E = d * y - p * g, P = x * E - v * B + w * C + S * N - T * R + M * b;
    if (P === 0)
      return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const L = 1 / P;
    return e[0] = (a * E - c * B + l * C) * L, e[1] = (n * B - s * E - i * C) * L, e[2] = (m * M - g * T + y * S) * L, e[3] = (d * T - h * M - p * S) * L, e[4] = (c * N - r * E - l * R) * L, e[5] = (t * E - n * N + i * R) * L, e[6] = (g * w - f * M - y * v) * L, e[7] = (u * M - d * w + p * v) * L, e[8] = (r * B - a * N + l * b) * L, e[9] = (s * N - t * B - i * b) * L, e[10] = (f * T - m * w + y * x) * L, e[11] = (h * w - u * T - p * x) * L, e[12] = (a * R - r * C - c * b) * L, e[13] = (t * C - s * R + n * b) * L, e[14] = (m * v - f * S - g * x) * L, e[15] = (u * S - h * v + d * x) * L, this;
  }
  scale(e) {
    const t = this.elements, s = e.x, n = e.y, i = e.z;
    return t[0] *= s, t[4] *= n, t[8] *= i, t[1] *= s, t[5] *= n, t[9] *= i, t[2] *= s, t[6] *= n, t[10] *= i, t[3] *= s, t[7] *= n, t[11] *= i, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], s = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], n = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, s, n));
  }
  makeTranslation(e, t, s) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, s, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), s = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -s, 0, 0, s, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), s = Math.sin(e);
    return this.set(t, 0, s, 0, 0, 1, 0, 0, -s, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), s = Math.sin(e);
    return this.set(t, -s, 0, 0, s, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const s = Math.cos(t), n = Math.sin(t), i = 1 - s, r = e.x, a = e.y, c = e.z, l = i * r, u = i * a;
    return this.set(
      l * r + s,
      l * a - n * c,
      l * c + n * a,
      0,
      l * a + n * c,
      u * a + s,
      u * c - n * r,
      0,
      l * c - n * a,
      u * c + n * r,
      i * c * c + s,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(e, t, s) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, s, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, s, n, i, r) {
    return this.set(1, s, i, 0, e, 1, r, 0, t, n, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, s) {
    const n = this.elements, i = t._x, r = t._y, a = t._z, c = t._w, l = i + i, u = r + r, h = a + a, d = i * l, p = i * u, f = i * h, m = r * u, g = r * h, y = a * h, x = c * l, v = c * u, w = c * h, S = s.x, T = s.y, M = s.z;
    return n[0] = (1 - (m + y)) * S, n[1] = (p + w) * S, n[2] = (f - v) * S, n[3] = 0, n[4] = (p - w) * T, n[5] = (1 - (d + y)) * T, n[6] = (g + x) * T, n[7] = 0, n[8] = (f + v) * M, n[9] = (g - x) * M, n[10] = (1 - (d + m)) * M, n[11] = 0, n[12] = e.x, n[13] = e.y, n[14] = e.z, n[15] = 1, this;
  }
  decompose(e, t, s) {
    const n = this.elements;
    e.x = n[12], e.y = n[13], e.z = n[14];
    const i = this.determinant();
    if (i === 0) return s.set(1, 1, 1), t.identity(), this;
    let r = wc.set(n[0], n[1], n[2]).length();
    const a = wc.set(n[4], n[5], n[6]).length(), c = wc.set(n[8], n[9], n[10]).length();
    i < 0 && (r = -r), vi.copy(this);
    const l = 1 / r, u = 1 / a, h = 1 / c;
    return vi.elements[0] *= l, vi.elements[1] *= l, vi.elements[2] *= l, vi.elements[4] *= u, vi.elements[5] *= u, vi.elements[6] *= u, vi.elements[8] *= h, vi.elements[9] *= h, vi.elements[10] *= h, t.setFromRotationMatrix(vi), s.x = r, s.y = a, s.z = c, this;
  }
  makePerspective(e, t, s, n, i, r, a = jn, c = false) {
    const l = this.elements, u = 2 * i / (t - e), h = 2 * i / (s - n), d = (t + e) / (t - e), p = (s + n) / (s - n);
    let f, m;
    if (c) f = i / (r - i), m = r * i / (r - i);
    else if (a === jn) f = -(r + i) / (r - i), m = -2 * r * i / (r - i);
    else if (a === xi) f = -r / (r - i), m = -r * i / (r - i);
    else
      throw new Error(
        "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a
      );
    return l[0] = u, l[4] = 0, l[8] = d, l[12] = 0, l[1] = 0, l[5] = h, l[9] = p, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, s, n, i, r, a = jn, c = false) {
    const l = this.elements, u = 2 / (t - e), h = 2 / (s - n), d = -(t + e) / (t - e), p = -(s + n) / (s - n);
    let f, m;
    if (c) f = 1 / (r - i), m = r / (r - i);
    else if (a === jn) f = -2 / (r - i), m = -(r + i) / (r - i);
    else if (a === xi) f = -1 / (r - i), m = -i / (r - i);
    else
      throw new Error(
        "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a
      );
    return l[0] = u, l[4] = 0, l[8] = 0, l[12] = d, l[1] = 0, l[5] = h, l[9] = 0, l[13] = p, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, s = e.elements;
    for (let n = 0; n < 16; n++) if (t[n] !== s[n]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let s = 0; s < 16; s++) this.elements[s] = e[s + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const s = this.elements;
    return e[t] = s[0], e[t + 1] = s[1], e[t + 2] = s[2], e[t + 3] = s[3], e[t + 4] = s[4], e[t + 5] = s[5], e[t + 6] = s[6], e[t + 7] = s[7], e[t + 8] = s[8], e[t + 9] = s[9], e[t + 10] = s[10], e[t + 11] = s[11], e[t + 12] = s[12], e[t + 13] = s[13], e[t + 14] = s[14], e[t + 15] = s[15], e;
  }
}
const wc = new A();
const vi = new we();
const rN = new A(0, 0, 0);
const oN = new A(1, 1, 1);
const bo = new A();
const Ph = new A();
const Dn = new A();
const Px = new we();
const Ix = new gt();
class Zn {
  constructor(e = 0, t = 0, s = 0, n = Zn.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = s, this._order = n;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, s, n = this._order) {
    return this._x = e, this._y = t, this._z = s, this._order = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, s = true) {
    const n = e.elements, i = n[0], r = n[4], a = n[8], c = n[1], l = n[5], u = n[9], h = n[2], d = n[6], p = n[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(nt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-u, p), this._z = Math.atan2(-r, i)) : (this._x = Math.atan2(d, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-nt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-h, i), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(nt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-h, p), this._z = Math.atan2(-r, l)) : (this._y = 0, this._z = Math.atan2(c, i));
        break;
      case "ZYX":
        this._y = Math.asin(-nt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(d, p), this._z = Math.atan2(c, i)) : (this._x = 0, this._z = Math.atan2(-r, l));
        break;
      case "YZX":
        this._z = Math.asin(nt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-u, l), this._y = Math.atan2(-h, i)) : (this._x = 0, this._y = Math.atan2(a, p));
        break;
      case "XZY":
        this._z = Math.asin(-nt(r, -1, 1)), Math.abs(r) < 0.9999999 ? (this._x = Math.atan2(d, l), this._y = Math.atan2(a, i)) : (this._x = Math.atan2(-u, p), this._y = 0);
        break;
      default:
        Te(
          "Euler: .setFromRotationMatrix() encountered an unknown order: " + t
        );
    }
    return this._order = t, s === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, s) {
    return Px.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Px, t, s);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Ix.setFromEuler(this), this.setFromQuaternion(Ix, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Zn.DEFAULT_ORDER = "XYZ";
class aN {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let cN = 0;
const Dx = new A();
const _c = new gt();
const Or = new we();
const Ih = new A();
const Ql = new A();
const lN = new A();
const uN = new gt();
const zx = new A(1, 0, 0);
const Ux = new A(0, 1, 0);
const Ox = new A(0, 0, 1);
const Vx = { type: "added" };
const hN = { type: "removed" };
const Tc = { type: "childadded", child: null };
const j0 = { type: "childremoved", child: null };
class Ht extends Yi {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: cN++ }), this.uuid = Vi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ht.DEFAULT_UP.clone();
    const e = new A(), t = new Zn(), s = new gt(), n = new A(1, 1, 1);
    function i() {
      s.setFromEuler(t, false);
    }
    function r() {
      t.setFromQuaternion(s, void 0, false);
    }
    t._onChange(i), s._onChange(r), Object.defineProperties(this, {
      position: { configurable: true, enumerable: true, value: e },
      rotation: { configurable: true, enumerable: true, value: t },
      quaternion: { configurable: true, enumerable: true, value: s },
      scale: { configurable: true, enumerable: true, value: n },
      modelViewMatrix: { value: new we() },
      normalMatrix: { value: new Ws() }
    }), this.matrix = new we(), this.matrixWorld = new we(), this.matrixAutoUpdate = Ht.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new aN(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return _c.setFromAxisAngle(e, t), this.quaternion.multiply(_c), this;
  }
  rotateOnWorldAxis(e, t) {
    return _c.setFromAxisAngle(e, t), this.quaternion.premultiply(_c), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(zx, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Ux, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Ox, e);
  }
  translateOnAxis(e, t) {
    return Dx.copy(e).applyQuaternion(this.quaternion), this.position.add(Dx.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(zx, e);
  }
  translateY(e) {
    return this.translateOnAxis(Ux, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Ox, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(Or.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, s) {
    e.isVector3 ? Ih.copy(e) : Ih.set(e, t, s);
    const n = this.parent;
    this.updateWorldMatrix(true, false), Ql.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Or.lookAt(Ql, Ih, this.up) : Or.lookAt(Ih, Ql, this.up), this.quaternion.setFromRotationMatrix(Or), n && (Or.extractRotation(n.matrixWorld), _c.setFromRotationMatrix(Or), this.quaternion.premultiply(_c.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (ge("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Vx), Tc.child = e, this.dispatchEvent(Tc), Tc.child = null) : ge("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let s = 0; s < arguments.length; s++) this.remove(arguments[s]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(hN), j0.child = e, this.dispatchEvent(j0), j0.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), Or.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Or.multiply(e.parent.matrixWorld)), e.applyMatrix4(Or), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(Vx), Tc.child = e, this.dispatchEvent(Tc), Tc.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let s = 0, n = this.children.length; s < n; s++) {
      const r = this.children[s].getObjectByProperty(e, t);
      if (r !== void 0) return r;
    }
  }
  getObjectsByProperty(e, t, s = []) {
    this[e] === t && s.push(this);
    const n = this.children;
    for (let i = 0, r = n.length; i < r; i++)
      n[i].getObjectsByProperty(e, t, s);
    return s;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Ql, e, lN), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Ql, uN, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let s = 0, n = t.length; s < n; s++) t[s].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    const t = this.children;
    for (let s = 0, n = t.length; s < n; s++) t[s].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, s = e.y, n = e.z, i = this.matrix.elements;
      i[12] += t - i[0] * t - i[4] * s - i[8] * n, i[13] += s - i[1] * t - i[5] * s - i[9] * n, i[14] += n - i[2] * t - i[6] * s - i[10] * n;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(
      this.parent.matrixWorld,
      this.matrix
    )), this.matrixWorldNeedsUpdate = false, e = true);
    const t = this.children;
    for (let s = 0, n = t.length; s < n; s++) t[s].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    const s = this.parent;
    if (e === true && s !== null && s.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(
      this.parent.matrixWorld,
      this.matrix
    )), t === true) {
      const n = this.children;
      for (let i = 0, r = n.length; i < r; i++) n[i].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", s = {};
    t && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, s.metadata = {
      version: 4.7,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const n = {};
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.castShadow === true && (n.castShadow = true), this.receiveShadow === true && (n.receiveShadow = true), this.visible === false && (n.visible = false), this.frustumCulled === false && (n.frustumCulled = false), this.renderOrder !== 0 && (n.renderOrder = this.renderOrder), this.static !== false && (n.static = this.static), Object.keys(this.userData).length > 0 && (n.userData = this.userData), n.layers = this.layers.mask, n.matrix = this.matrix.toArray(), n.up = this.up.toArray(), this.pivot !== null && (n.pivot = this.pivot.toArray()), this.matrixAutoUpdate === false && (n.matrixAutoUpdate = false), this.morphTargetDictionary !== void 0 && (n.morphTargetDictionary = Object.assign(
      {},
      this.morphTargetDictionary
    )), this.morphTargetInfluences !== void 0 && (n.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (n.type = "InstancedMesh", n.count = this.count, n.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (n.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (n.type = "BatchedMesh", n.perObjectFrustumCulled = this.perObjectFrustumCulled, n.sortObjects = this.sortObjects, n.drawRanges = this._drawRanges, n.reservedRanges = this._reservedRanges, n.geometryInfo = this._geometryInfo.map((a) => ({
      ...a,
      boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
      boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
    })), n.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), n.availableInstanceIds = this._availableInstanceIds.slice(), n.availableGeometryIds = this._availableGeometryIds.slice(), n.nextIndexStart = this._nextIndexStart, n.nextVertexStart = this._nextVertexStart, n.geometryCount = this._geometryCount, n.maxInstanceCount = this._maxInstanceCount, n.maxVertexCount = this._maxVertexCount, n.maxIndexCount = this._maxIndexCount, n.geometryInitialized = this._geometryInitialized, n.matricesTexture = this._matricesTexture.toJSON(e), n.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (n.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (n.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (n.boundingBox = this.boundingBox.toJSON()));
    function i(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? n.background = this.background.toJSON() : this.background.isTexture && (n.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (n.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      n.geometry = i(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const c = a.shapes;
        if (Array.isArray(c))
          for (let l = 0, u = c.length; l < u; l++) {
            const h = c[l];
            i(e.shapes, h);
          }
        else i(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (n.bindMode = this.bindMode, n.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), n.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          a.push(i(e.materials, this.material[c]));
        n.material = a;
      } else n.material = i(e.materials, this.material);
    if (this.children.length > 0) {
      n.children = [];
      for (let a = 0; a < this.children.length; a++)
        n.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      n.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const c = this.animations[a];
        n.animations.push(i(e.animations, c));
      }
    }
    if (t) {
      const a = r(e.geometries), c = r(e.materials), l = r(e.textures), u = r(e.images), h = r(e.shapes), d = r(e.skeletons), p = r(e.animations), f = r(e.nodes);
      a.length > 0 && (s.geometries = a), c.length > 0 && (s.materials = c), l.length > 0 && (s.textures = l), u.length > 0 && (s.images = u), h.length > 0 && (s.shapes = h), d.length > 0 && (s.skeletons = d), p.length > 0 && (s.animations = p), f.length > 0 && (s.nodes = f);
    }
    return s.object = n, s;
    function r(a) {
      const c = [];
      for (const l in a) {
        const u = a[l];
        delete u.metadata, c.push(u);
      }
      return c;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true)
      for (let s = 0; s < e.children.length; s++) {
        const n = e.children[s];
        this.add(n.clone());
      }
    return this;
  }
}
Ht.DEFAULT_UP = new A(0, 1, 0);
Ht.DEFAULT_MATRIX_AUTO_UPDATE = true;
Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
class Ze extends Ht {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}
const g_ = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
const wo = { h: 0, s: 0, l: 0 };
const Dh = { h: 0, s: 0, l: 0 };
function X0(o, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? o + (e - o) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? o + (e - o) * 6 * (2 / 3 - t) : o;
}
class Ae {
  constructor(e, t, s) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, s);
  }
  set(e, t, s) {
    if (t === void 0 && s === void 0) {
      const n = e;
      n && n.isColor ? this.copy(n) : typeof n == "number" ? this.setHex(n) : typeof n == "string" && this.setStyle(n);
    } else this.setRGB(e, t, s);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Ot) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, lt.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, s, n = lt.workingColorSpace) {
    return this.r = e, this.g = t, this.b = s, lt.colorSpaceToWorking(this, n), this;
  }
  setHSL(e, t, s, n = lt.workingColorSpace) {
    if (e = C1(e, 1), t = nt(t, 0, 1), s = nt(s, 0, 1), t === 0)
      this.r = this.g = this.b = s;
    else {
      const i = s <= 0.5 ? s * (1 + t) : s + t - s * t, r = 2 * s - i;
      this.r = X0(r, i, e + 1 / 3), this.g = X0(r, i, e), this.b = X0(r, i, e - 1 / 3);
    }
    return lt.colorSpaceToWorking(this, n), this;
  }
  setStyle(e, t = Ot) {
    function s(i) {
      i !== void 0 && parseFloat(i) < 1 && Te("Color: Alpha component of " + e + " will be ignored.");
    }
    let n;
    if (n = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let i;
      const r = n[1], a = n[2];
      switch (r) {
        case "rgb":
        case "rgba":
          if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
            a
          ))
            return s(i[4]), this.setRGB(
              Math.min(255, parseInt(i[1], 10)) / 255,
              Math.min(255, parseInt(i[2], 10)) / 255,
              Math.min(255, parseInt(i[3], 10)) / 255,
              t
            );
          if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
            a
          ))
            return s(i[4]), this.setRGB(
              Math.min(100, parseInt(i[1], 10)) / 100,
              Math.min(100, parseInt(i[2], 10)) / 100,
              Math.min(100, parseInt(i[3], 10)) / 100,
              t
            );
          break;
        case "hsl":
        case "hsla":
          if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
            a
          ))
            return s(i[4]), this.setHSL(
              parseFloat(i[1]) / 360,
              parseFloat(i[2]) / 100,
              parseFloat(i[3]) / 100,
              t
            );
          break;
        default:
          Te("Color: Unknown color model " + e);
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const i = n[1], r = i.length;
      if (r === 3)
        return this.setRGB(
          parseInt(i.charAt(0), 16) / 15,
          parseInt(i.charAt(1), 16) / 15,
          parseInt(i.charAt(2), 16) / 15,
          t
        );
      if (r === 6) return this.setHex(parseInt(i, 16), t);
      Te("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Ot) {
    const s = g_[e.toLowerCase()];
    return s !== void 0 ? this.setHex(s, t) : Te("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = ao(e.r), this.g = ao(e.g), this.b = ao(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = cl(e.r), this.g = cl(e.g), this.b = cl(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ot) {
    return lt.workingToColorSpace(on.copy(this), e), Math.round(nt(on.r * 255, 0, 255)) * 65536 + Math.round(nt(on.g * 255, 0, 255)) * 256 + Math.round(nt(on.b * 255, 0, 255));
  }
  getHexString(e = Ot) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = lt.workingColorSpace) {
    lt.workingToColorSpace(on.copy(this), t);
    const s = on.r, n = on.g, i = on.b, r = Math.max(s, n, i), a = Math.min(s, n, i);
    let c, l;
    const u = (a + r) / 2;
    if (a === r) c = 0, l = 0;
    else {
      const h = r - a;
      switch (l = u <= 0.5 ? h / (r + a) : h / (2 - r - a), r) {
        case s:
          c = (n - i) / h + (n < i ? 6 : 0);
          break;
        case n:
          c = (i - s) / h + 2;
          break;
        case i:
          c = (s - n) / h + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = u, e;
  }
  getRGB(e, t = lt.workingColorSpace) {
    return lt.workingToColorSpace(on.copy(this), t), e.r = on.r, e.g = on.g, e.b = on.b, e;
  }
  getStyle(e = Ot) {
    lt.workingToColorSpace(on.copy(this), e);
    const t = on.r, s = on.g, n = on.b;
    return e !== Ot ? `color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(s * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(e, t, s) {
    return this.getHSL(wo), this.setHSL(wo.h + e, wo.s + t, wo.l + s);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, s) {
    return this.r = e.r + (t.r - e.r) * s, this.g = e.g + (t.g - e.g) * s, this.b = e.b + (t.b - e.b) * s, this;
  }
  lerpHSL(e, t) {
    this.getHSL(wo), e.getHSL(Dh);
    const s = zu(wo.h, Dh.h, t), n = zu(wo.s, Dh.s, t), i = zu(wo.l, Dh.l, t);
    return this.setHSL(s, n, i), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, s = this.g, n = this.b, i = e.elements;
    return this.r = i[0] * t + i[3] * s + i[6] * n, this.g = i[1] * t + i[4] * s + i[7] * n, this.b = i[2] * t + i[5] * s + i[8] * n, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const on = new Ae();
Ae.NAMES = g_;
class _l extends Ht {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Zn(), this.environmentIntensity = 1, this.environmentRotation = new Zn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(
      new CustomEvent("observe", { detail: this })
    );
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const Ai = new A();
const Vr = new A();
const Y0 = new A();
const Gr = new A();
const Mc = new A();
const Sc = new A();
const Gx = new A();
const K0 = new A();
const Z0 = new A();
const Q0 = new A();
const J0 = new ot();
const em = new ot();
const tm = new ot();
class Pi {
  constructor(e = new A(), t = new A(), s = new A()) {
    this.a = e, this.b = t, this.c = s;
  }
  static getNormal(e, t, s, n) {
    n.subVectors(s, t), Ai.subVectors(e, t), n.cross(Ai);
    const i = n.lengthSq();
    return i > 0 ? n.multiplyScalar(1 / Math.sqrt(i)) : n.set(0, 0, 0);
  }
  static getBarycoord(e, t, s, n, i) {
    Ai.subVectors(n, t), Vr.subVectors(s, t), Y0.subVectors(e, t);
    const r = Ai.dot(Ai), a = Ai.dot(Vr), c = Ai.dot(Y0), l = Vr.dot(Vr), u = Vr.dot(Y0), h = r * l - a * a;
    if (h === 0) return i.set(0, 0, 0), null;
    const d = 1 / h, p = (l * c - a * u) * d, f = (r * u - a * c) * d;
    return i.set(1 - p - f, f, p);
  }
  static containsPoint(e, t, s, n) {
    return this.getBarycoord(e, t, s, n, Gr) === null ? false : Gr.x >= 0 && Gr.y >= 0 && Gr.x + Gr.y <= 1;
  }
  static getInterpolation(e, t, s, n, i, r, a, c) {
    return this.getBarycoord(e, t, s, n, Gr) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(i, Gr.x), c.addScaledVector(r, Gr.y), c.addScaledVector(a, Gr.z), c);
  }
  static getInterpolatedAttribute(e, t, s, n, i, r) {
    return J0.setScalar(0), em.setScalar(0), tm.setScalar(0), J0.fromBufferAttribute(e, t), em.fromBufferAttribute(e, s), tm.fromBufferAttribute(e, n), r.setScalar(0), r.addScaledVector(J0, i.x), r.addScaledVector(em, i.y), r.addScaledVector(tm, i.z), r;
  }
  static isFrontFacing(e, t, s, n) {
    return Ai.subVectors(s, t), Vr.subVectors(e, t), Ai.cross(Vr).dot(n) < 0;
  }
  set(e, t, s) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(s), this;
  }
  setFromPointsAndIndices(e, t, s, n) {
    return this.a.copy(e[t]), this.b.copy(e[s]), this.c.copy(e[n]), this;
  }
  setFromAttributeAndIndices(e, t, s, n) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, s), this.c.fromBufferAttribute(e, n), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return Ai.subVectors(this.c, this.b), Vr.subVectors(this.a, this.b), Ai.cross(Vr).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Pi.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Pi.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, s, n, i) {
    return Pi.getInterpolation(e, this.a, this.b, this.c, t, s, n, i);
  }
  containsPoint(e) {
    return Pi.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Pi.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const s = this.a, n = this.b, i = this.c;
    let r, a;
    Mc.subVectors(n, s), Sc.subVectors(i, s), K0.subVectors(e, s);
    const c = Mc.dot(K0), l = Sc.dot(K0);
    if (c <= 0 && l <= 0) return t.copy(s);
    Z0.subVectors(e, n);
    const u = Mc.dot(Z0), h = Sc.dot(Z0);
    if (u >= 0 && h <= u) return t.copy(n);
    const d = c * h - u * l;
    if (d <= 0 && c >= 0 && u <= 0)
      return r = c / (c - u), t.copy(s).addScaledVector(Mc, r);
    Q0.subVectors(e, i);
    const p = Mc.dot(Q0), f = Sc.dot(Q0);
    if (f >= 0 && p <= f) return t.copy(i);
    const m = p * l - c * f;
    if (m <= 0 && l >= 0 && f <= 0)
      return a = l / (l - f), t.copy(s).addScaledVector(Sc, a);
    const g = u * f - p * h;
    if (g <= 0 && h - u >= 0 && p - f >= 0)
      return Gx.subVectors(i, n), a = (h - u) / (h - u + (p - f)), t.copy(n).addScaledVector(Gx, a);
    const y = 1 / (g + m + d);
    return r = m * y, a = d * y, t.copy(s).addScaledVector(Mc, r).addScaledVector(Sc, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class Qn {
  constructor(e = new A(1 / 0, 1 / 0, 1 / 0), t = new A(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, s = e.length; t < s; t += 3)
      this.expandByPoint(Ri.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, s = e.count; t < s; t++)
      this.expandByPoint(Ri.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, s = e.length; t < s; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const s = Ri.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(s), this.max.copy(e).add(s), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    const s = e.geometry;
    if (s !== void 0) {
      const i = s.getAttribute("position");
      if (t === true && i !== void 0 && e.isInstancedMesh !== true)
        for (let r = 0, a = i.count; r < a; r++)
          e.isMesh === true ? e.getVertexPosition(r, Ri) : Ri.fromBufferAttribute(i, r), Ri.applyMatrix4(e.matrixWorld), this.expandByPoint(Ri);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), zh.copy(e.boundingBox)) : (s.boundingBox === null && s.computeBoundingBox(), zh.copy(s.boundingBox)), zh.applyMatrix4(e.matrixWorld), this.union(zh);
    }
    const n = e.children;
    for (let i = 0, r = n.length; i < r; i++) this.expandByObject(n[i], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, Ri), Ri.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, s;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, s = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, s = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, s += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, s += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, s += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, s += e.normal.z * this.min.z), t <= -e.constant && s >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter(Jl), Uh.subVectors(this.max, Jl), vc.subVectors(e.a, Jl), Ac.subVectors(e.b, Jl), Rc.subVectors(e.c, Jl), _o.subVectors(Ac, vc), To.subVectors(Rc, Ac), xa.subVectors(vc, Rc);
    let t = [
      0,
      -_o.z,
      _o.y,
      0,
      -To.z,
      To.y,
      0,
      -xa.z,
      xa.y,
      _o.z,
      0,
      -_o.x,
      To.z,
      0,
      -To.x,
      xa.z,
      0,
      -xa.x,
      -_o.y,
      _o.x,
      0,
      -To.y,
      To.x,
      0,
      -xa.y,
      xa.x,
      0
    ];
    return !sm(t, vc, Ac, Rc, Uh) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !sm(t, vc, Ac, Rc, Uh)) ? false : (Oh.crossVectors(_o, To), t = [Oh.x, Oh.y, Oh.z], sm(t, vc, Ac, Rc, Uh));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, Ri).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Ri).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : ($r[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), $r[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), $r[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), $r[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), $r[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), $r[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), $r[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), $r[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints($r), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const $r = [
  new A(),
  new A(),
  new A(),
  new A(),
  new A(),
  new A(),
  new A(),
  new A()
];
const Ri = new A();
const zh = new Qn();
const vc = new A();
const Ac = new A();
const Rc = new A();
const _o = new A();
const To = new A();
const xa = new A();
const Jl = new A();
const Uh = new A();
const Oh = new A();
const ba = new A();
function sm(o, e, t, s, n) {
  for (let i = 0, r = o.length - 3; i <= r; i += 3) {
    ba.fromArray(o, i);
    const a = n.x * Math.abs(ba.x) + n.y * Math.abs(ba.y) + n.z * Math.abs(ba.z), c = e.dot(ba), l = t.dot(ba), u = s.dot(ba);
    if (Math.max(-Math.max(c, l, u), Math.min(c, l, u)) > a) return false;
  }
  return true;
}
const Zr = fN();
function fN() {
  const o = new ArrayBuffer(4), e = new Float32Array(o), t = new Uint32Array(o), s = new Uint32Array(512), n = new Uint32Array(512);
  for (let c = 0; c < 256; ++c) {
    const l = c - 127;
    l < -27 ? (s[c] = 0, s[c | 256] = 32768, n[c] = 24, n[c | 256] = 24) : l < -14 ? (s[c] = 1024 >> -l - 14, s[c | 256] = 1024 >> -l - 14 | 32768, n[c] = -l - 1, n[c | 256] = -l - 1) : l <= 15 ? (s[c] = l + 15 << 10, s[c | 256] = l + 15 << 10 | 32768, n[c] = 13, n[c | 256] = 13) : l < 128 ? (s[c] = 31744, s[c | 256] = 64512, n[c] = 24, n[c | 256] = 24) : (s[c] = 31744, s[c | 256] = 64512, n[c] = 13, n[c | 256] = 13);
  }
  const i = new Uint32Array(2048), r = new Uint32Array(64), a = new Uint32Array(64);
  for (let c = 1; c < 1024; ++c) {
    let l = c << 13, u = 0;
    for (; (l & 8388608) === 0; ) l <<= 1, u -= 8388608;
    l &= -8388609, u += 947912704, i[c] = l | u;
  }
  for (let c = 1024; c < 2048; ++c) i[c] = 939524096 + (c - 1024 << 13);
  for (let c = 1; c < 31; ++c) r[c] = c << 23;
  r[31] = 1199570944, r[32] = 2147483648;
  for (let c = 33; c < 63; ++c) r[c] = 2147483648 + (c - 32 << 23);
  r[63] = 3347054592;
  for (let c = 1; c < 64; ++c) c !== 32 && (a[c] = 1024);
  return {
    floatView: e,
    uint32View: t,
    baseTable: s,
    shiftTable: n,
    mantissaTable: i,
    exponentTable: r,
    offsetTable: a
  };
}
const ms = new A();
const Gh = new qe();
let mN = 0;
class Ke extends Yi {
  constructor(e, t, s = false) {
    if (super(), Array.isArray(e))
      throw new TypeError(
        "THREE.BufferAttribute: array should be a Typed Array."
      );
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: mN++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = s, this.usage = bl, this.updateRanges = [], this.gpuType = Ss, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, s) {
    e *= this.itemSize, s *= t.itemSize;
    for (let n = 0, i = this.itemSize; n < i; n++)
      this.array[e + n] = t.array[s + n];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, s = this.count; t < s; t++)
        Gh.fromBufferAttribute(this, t), Gh.applyMatrix3(e), this.setXY(t, Gh.x, Gh.y);
    else if (this.itemSize === 3)
      for (let t = 0, s = this.count; t < s; t++)
        ms.fromBufferAttribute(this, t), ms.applyMatrix3(e), this.setXYZ(t, ms.x, ms.y, ms.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, s = this.count; t < s; t++)
      ms.fromBufferAttribute(this, t), ms.applyMatrix4(e), this.setXYZ(t, ms.x, ms.y, ms.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, s = this.count; t < s; t++)
      ms.fromBufferAttribute(this, t), ms.applyNormalMatrix(e), this.setXYZ(t, ms.x, ms.y, ms.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, s = this.count; t < s; t++)
      ms.fromBufferAttribute(this, t), ms.transformDirection(e), this.setXYZ(t, ms.x, ms.y, ms.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let s = this.array[e * this.itemSize + t];
    return this.normalized && (s = bn(s, this.array)), s;
  }
  setComponent(e, t, s) {
    return this.normalized && (s = Je(s, this.array)), this.array[e * this.itemSize + t] = s, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, s) {
    return e *= this.itemSize, this.normalized && (t = Je(t, this.array), s = Je(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = s, this;
  }
  setXYZ(e, t, s, n) {
    return e *= this.itemSize, this.normalized && (t = Je(t, this.array), s = Je(s, this.array), n = Je(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = s, this.array[e + 2] = n, this;
  }
  setXYZW(e, t, s, n, i) {
    return e *= this.itemSize, this.normalized && (t = Je(t, this.array), s = Je(s, this.array), n = Je(n, this.array), i = Je(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = s, this.array[e + 2] = n, this.array[e + 3] = i, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== bl && (e.usage = this.usage), e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class y_ extends Ke {
  constructor(e, t, s) {
    super(new Uint16Array(e), t, s);
  }
}
class x_ extends Ke {
  constructor(e, t, s) {
    super(new Uint32Array(e), t, s);
  }
}
class ts extends Ke {
  constructor(e, t, s) {
    super(new Float32Array(e), t, s);
  }
}
const gN = new Qn();
const eu = new A();
const nm = new A();
class Ti {
  constructor(e = new A(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const s = this.center;
    t !== void 0 ? s.copy(t) : gN.setFromPoints(e).getCenter(s);
    let n = 0;
    for (let i = 0, r = e.length; i < r; i++)
      n = Math.max(n, s.distanceToSquared(e[i]));
    return this.radius = Math.sqrt(n), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const s = this.center.distanceToSquared(e);
    return t.copy(e), s > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    eu.subVectors(e, this.center);
    const t = eu.lengthSq();
    if (t > this.radius * this.radius) {
      const s = Math.sqrt(t), n = (s - this.radius) * 0.5;
      this.center.addScaledVector(eu, n / s), this.radius += n;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (nm.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(eu.copy(e.center).add(nm)), this.expandByPoint(eu.copy(e.center).sub(nm))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let yN = 0;
const si = new we();
const im = new Ht();
const Nc = new A();
const Un = new Qn();
const tu = new Qn();
const Ps = new A();
class fs extends Yi {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: yN++ }), this.uuid = Vi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (IR(e) ? x_ : y_)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, s = 0) {
    this.groups.push({ start: e, count: t, materialIndex: s });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    const s = this.attributes.normal;
    if (s !== void 0) {
      const i = new Ws().getNormalMatrix(e);
      s.applyNormalMatrix(i), s.needsUpdate = true;
    }
    const n = this.attributes.tangent;
    return n !== void 0 && (n.transformDirection(e), n.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(e) {
    return si.makeRotationFromQuaternion(e), this.applyMatrix4(si), this;
  }
  rotateX(e) {
    return si.makeRotationX(e), this.applyMatrix4(si), this;
  }
  rotateY(e) {
    return si.makeRotationY(e), this.applyMatrix4(si), this;
  }
  rotateZ(e) {
    return si.makeRotationZ(e), this.applyMatrix4(si), this;
  }
  translate(e, t, s) {
    return si.makeTranslation(e, t, s), this.applyMatrix4(si), this;
  }
  scale(e, t, s) {
    return si.makeScale(e, t, s), this.applyMatrix4(si), this;
  }
  lookAt(e) {
    return im.lookAt(e), im.updateMatrix(), this.applyMatrix4(im.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Nc).negate(), this.translate(Nc.x, Nc.y, Nc.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const s = [];
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
        s.push(r.x, r.y, r.z || 0);
      }
      this.setAttribute("position", new ts(s, 3));
    } else {
      const s = Math.min(e.length, t.count);
      for (let n = 0; n < s; n++) {
        const i = e[n];
        t.setXYZ(n, i.x, i.y, i.z || 0);
      }
      e.length > t.count && Te(
        "BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."
      ), t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Qn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ge(
        "BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
        this
      ), this.boundingBox.set(
        new A(-1 / 0, -1 / 0, -1 / 0),
        new A(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t)
        for (let s = 0, n = t.length; s < n; s++) {
          const i = t[s];
          Un.setFromBufferAttribute(i), this.morphTargetsRelative ? (Ps.addVectors(this.boundingBox.min, Un.min), this.boundingBox.expandByPoint(Ps), Ps.addVectors(this.boundingBox.max, Un.max), this.boundingBox.expandByPoint(Ps)) : (this.boundingBox.expandByPoint(Un.min), this.boundingBox.expandByPoint(Un.max));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && ge(
      'BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
      this
    );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ti());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ge(
        "BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
        this
      ), this.boundingSphere.set(new A(), 1 / 0);
      return;
    }
    if (e) {
      const s = this.boundingSphere.center;
      if (Un.setFromBufferAttribute(e), t)
        for (let i = 0, r = t.length; i < r; i++) {
          const a = t[i];
          tu.setFromBufferAttribute(a), this.morphTargetsRelative ? (Ps.addVectors(Un.min, tu.min), Un.expandByPoint(Ps), Ps.addVectors(Un.max, tu.max), Un.expandByPoint(Ps)) : (Un.expandByPoint(tu.min), Un.expandByPoint(tu.max));
        }
      Un.getCenter(s);
      let n = 0;
      for (let i = 0, r = e.count; i < r; i++)
        Ps.fromBufferAttribute(e, i), n = Math.max(n, s.distanceToSquared(Ps));
      if (t)
        for (let i = 0, r = t.length; i < r; i++) {
          const a = t[i], c = this.morphTargetsRelative;
          for (let l = 0, u = a.count; l < u; l++)
            Ps.fromBufferAttribute(a, l), c && (Nc.fromBufferAttribute(e, l), Ps.add(Nc)), n = Math.max(n, s.distanceToSquared(Ps));
        }
      this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && ge(
        'BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
        this
      );
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      ge(
        "BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)"
      );
      return;
    }
    const s = t.position, n = t.normal, i = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Ke(new Float32Array(4 * s.count), 4));
    const r = this.getAttribute("tangent"), a = [], c = [];
    for (let b = 0; b < s.count; b++) a[b] = new A(), c[b] = new A();
    const l = new A(), u = new A(), h = new A(), d = new qe(), p = new qe(), f = new qe(), m = new A(), g = new A();
    function y(b, R, N) {
      l.fromBufferAttribute(s, b), u.fromBufferAttribute(s, R), h.fromBufferAttribute(s, N), d.fromBufferAttribute(i, b), p.fromBufferAttribute(i, R), f.fromBufferAttribute(i, N), u.sub(l), h.sub(l), p.sub(d), f.sub(d);
      const C = 1 / (p.x * f.y - f.x * p.y);
      isFinite(C) && (m.copy(u).multiplyScalar(f.y).addScaledVector(h, -p.y).multiplyScalar(C), g.copy(h).multiplyScalar(p.x).addScaledVector(u, -f.x).multiplyScalar(C), a[b].add(m), a[R].add(m), a[N].add(m), c[b].add(g), c[R].add(g), c[N].add(g));
    }
    let x = this.groups;
    x.length === 0 && (x = [{ start: 0, count: e.count }]);
    for (let b = 0, R = x.length; b < R; ++b) {
      const N = x[b], C = N.start, B = N.count;
      for (let E = C, P = C + B; E < P; E += 3)
        y(e.getX(E + 0), e.getX(E + 1), e.getX(E + 2));
    }
    const v = new A(), w = new A(), S = new A(), T = new A();
    function M(b) {
      S.fromBufferAttribute(n, b), T.copy(S);
      const R = a[b];
      v.copy(R), v.sub(S.multiplyScalar(S.dot(R))).normalize(), w.crossVectors(T, R);
      const C = w.dot(c[b]) < 0 ? -1 : 1;
      r.setXYZW(b, v.x, v.y, v.z, C);
    }
    for (let b = 0, R = x.length; b < R; ++b) {
      const N = x[b], C = N.start, B = N.count;
      for (let E = C, P = C + B; E < P; E += 3)
        M(e.getX(E + 0)), M(e.getX(E + 1)), M(e.getX(E + 2));
    }
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let s = this.getAttribute("normal");
      if (s === void 0)
        s = new Ke(new Float32Array(t.count * 3), 3), this.setAttribute("normal", s);
      else for (let d = 0, p = s.count; d < p; d++) s.setXYZ(d, 0, 0, 0);
      const n = new A(), i = new A(), r = new A(), a = new A(), c = new A(), l = new A(), u = new A(), h = new A();
      if (e)
        for (let d = 0, p = e.count; d < p; d += 3) {
          const f = e.getX(d + 0), m = e.getX(d + 1), g = e.getX(d + 2);
          n.fromBufferAttribute(t, f), i.fromBufferAttribute(t, m), r.fromBufferAttribute(t, g), u.subVectors(r, i), h.subVectors(n, i), u.cross(h), a.fromBufferAttribute(s, f), c.fromBufferAttribute(s, m), l.fromBufferAttribute(s, g), a.add(u), c.add(u), l.add(u), s.setXYZ(f, a.x, a.y, a.z), s.setXYZ(m, c.x, c.y, c.z), s.setXYZ(g, l.x, l.y, l.z);
        }
      else
        for (let d = 0, p = t.count; d < p; d += 3)
          n.fromBufferAttribute(t, d + 0), i.fromBufferAttribute(t, d + 1), r.fromBufferAttribute(t, d + 2), u.subVectors(r, i), h.subVectors(n, i), u.cross(h), s.setXYZ(d + 0, u.x, u.y, u.z), s.setXYZ(d + 1, u.x, u.y, u.z), s.setXYZ(d + 2, u.x, u.y, u.z);
      this.normalizeNormals(), s.needsUpdate = true;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, s = e.count; t < s; t++)
      Ps.fromBufferAttribute(e, t), Ps.normalize(), e.setXYZ(t, Ps.x, Ps.y, Ps.z);
  }
  toNonIndexed() {
    function e(a, c) {
      const l = a.array, u = a.itemSize, h = a.normalized, d = new l.constructor(c.length * u);
      let p = 0, f = 0;
      for (let m = 0, g = c.length; m < g; m++) {
        a.isInterleavedBufferAttribute ? p = c[m] * a.data.stride + a.offset : p = c[m] * u;
        for (let y = 0; y < u; y++) d[f++] = l[p++];
      }
      return new Ke(d, u, h);
    }
    if (this.index === null)
      return Te(
        "BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."
      ), this;
    const t = new fs(), s = this.index.array, n = this.attributes;
    for (const a in n) {
      const c = n[a], l = e(c, s);
      t.setAttribute(a, l);
    }
    const i = this.morphAttributes;
    for (const a in i) {
      const c = [], l = i[a];
      for (let u = 0, h = l.length; u < h; u++) {
        const d = l[u], p = e(d, s);
        c.push(p);
      }
      t.morphAttributes[a] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const r = this.groups;
    for (let a = 0, c = r.length; a < c; a++) {
      const l = r[a];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const c = this.parameters;
      for (const l in c) c[l] !== void 0 && (e[l] = c[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = {
      type: t.array.constructor.name,
      array: Array.prototype.slice.call(t.array)
    });
    const s = this.attributes;
    for (const c in s) {
      const l = s[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const n = {};
    let i = false;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], u = [];
      for (let h = 0, d = l.length; h < d; h++) {
        const p = l[h];
        u.push(p.toJSON(e.data));
      }
      u.length > 0 && (n[c] = u, i = true);
    }
    i && (e.data.morphAttributes = n, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const r = this.groups;
    r.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(r)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const s = e.index;
    s !== null && this.setIndex(s.clone());
    const n = e.attributes;
    for (const l in n) {
      const u = n[l];
      this.setAttribute(l, u.clone(t));
    }
    const i = e.morphAttributes;
    for (const l in i) {
      const u = [], h = i[l];
      for (let d = 0, p = h.length; d < p; d++) u.push(h[d].clone(t));
      this.morphAttributes[l] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const r = e.groups;
    for (let l = 0, u = r.length; l < u; l++) {
      const h = r[l];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class F1 {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = bl, this.updateRanges = [], this.version = 0, this.uuid = Vi();
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
  }
  copyAt(e, t, s) {
    e *= this.stride, s *= t.stride;
    for (let n = 0, i = this.stride; n < i; n++)
      this.array[e + n] = t.array[s + n];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Vi()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const t = new this.array.constructor(
      e.arrayBuffers[this.array.buffer._uuid]
    ), s = new this.constructor(t, this.stride);
    return s.setUsage(this.usage), s;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Vi()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(
      new Uint32Array(this.array.buffer)
    )), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const fn = new A();
class Yf {
  constructor(e, t, s, n = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = s, this.normalized = n;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let t = 0, s = this.data.count; t < s; t++)
      fn.fromBufferAttribute(this, t), fn.applyMatrix4(e), this.setXYZ(t, fn.x, fn.y, fn.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, s = this.count; t < s; t++)
      fn.fromBufferAttribute(this, t), fn.applyNormalMatrix(e), this.setXYZ(t, fn.x, fn.y, fn.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, s = this.count; t < s; t++)
      fn.fromBufferAttribute(this, t), fn.transformDirection(e), this.setXYZ(t, fn.x, fn.y, fn.z);
    return this;
  }
  getComponent(e, t) {
    let s = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (s = bn(s, this.array)), s;
  }
  setComponent(e, t, s) {
    return this.normalized && (s = Je(s, this.array)), this.data.array[e * this.data.stride + this.offset + t] = s, this;
  }
  setX(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = Je(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = bn(t, this.array)), t;
  }
  setXY(e, t, s) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = Je(t, this.array), s = Je(s, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = s, this;
  }
  setXYZ(e, t, s, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = Je(t, this.array), s = Je(s, this.array), n = Je(n, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = s, this.data.array[e + 2] = n, this;
  }
  setXYZW(e, t, s, n, i) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = Je(t, this.array), s = Je(s, this.array), n = Je(n, this.array), i = Je(i, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = s, this.data.array[e + 2] = n, this.data.array[e + 3] = i, this;
  }
  clone(e) {
    if (e === void 0) {
      Cg(
        "InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data."
      );
      const t = [];
      for (let s = 0; s < this.count; s++) {
        const n = s * this.data.stride + this.offset;
        for (let i = 0; i < this.itemSize; i++) t.push(this.data.array[n + i]);
      }
      return new Ke(
        new this.array.constructor(t),
        this.itemSize,
        this.normalized
      );
    } else
      return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new Yf(
        e.interleavedBuffers[this.data.uuid],
        this.itemSize,
        this.offset,
        this.normalized
      );
  }
  toJSON(e) {
    if (e === void 0) {
      Cg(
        "InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data."
      );
      const t = [];
      for (let s = 0; s < this.count; s++) {
        const n = s * this.data.stride + this.offset;
        for (let i = 0; i < this.itemSize; i++) t.push(this.data.array[n + i]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: t,
        normalized: this.normalized
      };
    } else
      return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
        isInterleavedBufferAttribute: true,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
let xN = 0;
class hn extends Yi {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: xN++ }), this.uuid = Vi(), this.name = "", this.type = "Material", this.blending = Hn, this.side = Oi, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ju, this.blendDst = eh, this.blendEquation = ui, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ae(0, 0, 0), this.blendAlpha = 0, this.depthFunc = ml, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Ng, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Ia, this.stencilZFail = Ia, this.stencilZPass = Ia, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const s = e[t];
        if (s === void 0) {
          Te(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const n = this[t];
        if (n === void 0) {
          Te(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        n && n.isColor ? n.set(s) : n && n.isVector3 && s && s.isVector3 ? n.copy(s) : this[t] = s;
      }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const s = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.color && this.color.isColor && (s.color = this.color.getHex()), this.roughness !== void 0 && (s.roughness = this.roughness), this.metalness !== void 0 && (s.metalness = this.metalness), this.sheen !== void 0 && (s.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (s.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (s.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (s.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (s.shininess = this.shininess), this.clearcoat !== void 0 && (s.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (s.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (s.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, s.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (s.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (s.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (s.dispersion = this.dispersion), this.iridescence !== void 0 && (s.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (s.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (s.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (s.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (s.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (s.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (s.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (s.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (s.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (s.lightMap = this.lightMap.toJSON(e).uuid, s.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s.aoMap = this.aoMap.toJSON(e).uuid, s.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s.bumpMap = this.bumpMap.toJSON(e).uuid, s.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s.normalMap = this.normalMap.toJSON(e).uuid, s.normalMapType = this.normalMapType, s.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s.displacementMap = this.displacementMap.toJSON(e).uuid, s.displacementScale = this.displacementScale, s.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (s.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (s.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (s.combine = this.combine)), this.envMapRotation !== void 0 && (s.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (s.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (s.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (s.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (s.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (s.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (s.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (s.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (s.size = this.size), this.shadowSide !== null && (s.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (s.sizeAttenuation = this.sizeAttenuation), this.blending !== Hn && (s.blending = this.blending), this.side !== Oi && (s.side = this.side), this.vertexColors === true && (s.vertexColors = true), this.opacity < 1 && (s.opacity = this.opacity), this.transparent === true && (s.transparent = true), this.blendSrc !== Ju && (s.blendSrc = this.blendSrc), this.blendDst !== eh && (s.blendDst = this.blendDst), this.blendEquation !== ui && (s.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (s.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (s.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (s.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (s.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (s.blendAlpha = this.blendAlpha), this.depthFunc !== ml && (s.depthFunc = this.depthFunc), this.depthTest === false && (s.depthTest = this.depthTest), this.depthWrite === false && (s.depthWrite = this.depthWrite), this.colorWrite === false && (s.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (s.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Ng && (s.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (s.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (s.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Ia && (s.stencilFail = this.stencilFail), this.stencilZFail !== Ia && (s.stencilZFail = this.stencilZFail), this.stencilZPass !== Ia && (s.stencilZPass = this.stencilZPass), this.stencilWrite === true && (s.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (s.rotation = this.rotation), this.polygonOffset === true && (s.polygonOffset = true), this.polygonOffsetFactor !== 0 && (s.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (s.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (s.linewidth = this.linewidth), this.dashSize !== void 0 && (s.dashSize = this.dashSize), this.gapSize !== void 0 && (s.gapSize = this.gapSize), this.scale !== void 0 && (s.scale = this.scale), this.dithering === true && (s.dithering = true), this.alphaTest > 0 && (s.alphaTest = this.alphaTest), this.alphaHash === true && (s.alphaHash = true), this.alphaToCoverage === true && (s.alphaToCoverage = true), this.premultipliedAlpha === true && (s.premultipliedAlpha = true), this.forceSinglePass === true && (s.forceSinglePass = true), this.allowOverride === false && (s.allowOverride = false), this.wireframe === true && (s.wireframe = true), this.wireframeLinewidth > 1 && (s.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (s.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (s.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (s.flatShading = true), this.visible === false && (s.visible = false), this.toneMapped === false && (s.toneMapped = false), this.fog === false && (s.fog = false), Object.keys(this.userData).length > 0 && (s.userData = this.userData);
    function n(i) {
      const r = [];
      for (const a in i) {
        const c = i[a];
        delete c.metadata, r.push(c);
      }
      return r;
    }
    if (t) {
      const i = n(e.textures), r = n(e.images);
      i.length > 0 && (s.textures = i), r.length > 0 && (s.images = r);
    }
    return s;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let s = null;
    if (t !== null) {
      const n = t.length;
      s = new Array(n);
      for (let i = 0; i !== n; ++i) s[i] = t[i].clone();
    }
    return this.clippingPlanes = s, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}
class bN extends hn {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new Ae(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
const Wr = new A();
const rm = new A();
const $h = new A();
const Mo = new A();
const om = new A();
const Wh = new A();
const am = new A();
class Kf {
  constructor(e = new A(), t = new A(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Wr)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const s = t.dot(this.direction);
    return s < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, s);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = Wr.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Wr.copy(this.origin).addScaledVector(this.direction, t), Wr.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, s, n) {
    rm.copy(e).add(t).multiplyScalar(0.5), $h.copy(t).sub(e).normalize(), Mo.copy(this.origin).sub(rm);
    const i = e.distanceTo(t) * 0.5, r = -this.direction.dot($h), a = Mo.dot(this.direction), c = -Mo.dot($h), l = Mo.lengthSq(), u = Math.abs(1 - r * r);
    let h, d, p, f;
    if (u > 0)
      if (h = r * c - a, d = r * a - c, f = i * u, h >= 0)
        if (d >= -f)
          if (d <= f) {
            const m = 1 / u;
            h *= m, d *= m, p = h * (h + r * d + 2 * a) + d * (r * h + d + 2 * c) + l;
          } else
            d = i, h = Math.max(0, -(r * d + a)), p = -h * h + d * (d + 2 * c) + l;
        else
          d = -i, h = Math.max(0, -(r * d + a)), p = -h * h + d * (d + 2 * c) + l;
      else
        d <= -f ? (h = Math.max(0, -(-r * i + a)), d = h > 0 ? -i : Math.min(Math.max(-i, -c), i), p = -h * h + d * (d + 2 * c) + l) : d <= f ? (h = 0, d = Math.min(Math.max(-i, -c), i), p = d * (d + 2 * c) + l) : (h = Math.max(0, -(r * i + a)), d = h > 0 ? i : Math.min(Math.max(-i, -c), i), p = -h * h + d * (d + 2 * c) + l);
    else
      d = r > 0 ? -i : i, h = Math.max(0, -(r * d + a)), p = -h * h + d * (d + 2 * c) + l;
    return s && s.copy(this.origin).addScaledVector(this.direction, h), n && n.copy(rm).addScaledVector($h, d), p;
  }
  intersectSphere(e, t) {
    Wr.subVectors(e.center, this.origin);
    const s = Wr.dot(this.direction), n = Wr.dot(Wr) - s * s, i = e.radius * e.radius;
    if (n > i) return null;
    const r = Math.sqrt(i - n), a = s - r, c = s + r;
    return c < 0 ? null : a < 0 ? this.at(c, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const s = -(this.origin.dot(e.normal) + e.constant) / t;
    return s >= 0 ? s : null;
  }
  intersectPlane(e, t) {
    const s = this.distanceToPlane(e);
    return s === null ? null : this.at(s, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let s, n, i, r, a, c;
    const l = 1 / this.direction.x, u = 1 / this.direction.y, h = 1 / this.direction.z, d = this.origin;
    return l >= 0 ? (s = (e.min.x - d.x) * l, n = (e.max.x - d.x) * l) : (s = (e.max.x - d.x) * l, n = (e.min.x - d.x) * l), u >= 0 ? (i = (e.min.y - d.y) * u, r = (e.max.y - d.y) * u) : (i = (e.max.y - d.y) * u, r = (e.min.y - d.y) * u), s > r || i > n || ((i > s || isNaN(s)) && (s = i), (r < n || isNaN(n)) && (n = r), h >= 0 ? (a = (e.min.z - d.z) * h, c = (e.max.z - d.z) * h) : (a = (e.max.z - d.z) * h, c = (e.min.z - d.z) * h), s > c || a > n) || ((a > s || s !== s) && (s = a), (c < n || n !== n) && (n = c), n < 0) ? null : this.at(s >= 0 ? s : n, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Wr) !== null;
  }
  intersectTriangle(e, t, s, n, i) {
    om.subVectors(t, e), Wh.subVectors(s, e), am.crossVectors(om, Wh);
    let r = this.direction.dot(am), a;
    if (r > 0) {
      if (n) return null;
      a = 1;
    } else if (r < 0) a = -1, r = -r;
    else return null;
    Mo.subVectors(this.origin, e);
    const c = a * this.direction.dot(Wh.crossVectors(Mo, Wh));
    if (c < 0) return null;
    const l = a * this.direction.dot(om.cross(Mo));
    if (l < 0 || c + l > r) return null;
    const u = -a * Mo.dot(am);
    return u < 0 ? null : this.at(u / r, i);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Gs extends hn {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Ae(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Zn(), this.combine = Hf, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const $x = new we();
const wa = new Kf();
const Hh = new Ti();
const Wx = new A();
const qh = new A();
const jh = new A();
const Xh = new A();
const cm = new A();
const Yh = new A();
const Hx = new A();
const Kh = new A();
class oe extends Ht {
  constructor(e = new fs(), t = new Gs()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign(
      {},
      e.morphTargetDictionary
    )), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, s = Object.keys(t);
    if (s.length > 0) {
      const n = t[s[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let i = 0, r = n.length; i < r; i++) {
          const a = n[i].name || String(i);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = i;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const s = this.geometry, n = s.attributes.position, i = s.morphAttributes.position, r = s.morphTargetsRelative;
    t.fromBufferAttribute(n, e);
    const a = this.morphTargetInfluences;
    if (i && a) {
      Yh.set(0, 0, 0);
      for (let c = 0, l = i.length; c < l; c++) {
        const u = a[c], h = i[c];
        u !== 0 && (cm.fromBufferAttribute(h, e), r ? Yh.addScaledVector(cm, u) : Yh.addScaledVector(cm.sub(t), u));
      }
      t.add(Yh);
    }
    return t;
  }
  raycast(e, t) {
    const s = this.geometry, n = this.material, i = this.matrixWorld;
    n !== void 0 && (s.boundingSphere === null && s.computeBoundingSphere(), Hh.copy(s.boundingSphere), Hh.applyMatrix4(i), wa.copy(e.ray).recast(e.near), !(Hh.containsPoint(wa.origin) === false && (wa.intersectSphere(Hh, Wx) === null || wa.origin.distanceToSquared(Wx) > (e.far - e.near) ** 2)) && ($x.copy(i).invert(), wa.copy(e.ray).applyMatrix4($x), !(s.boundingBox !== null && wa.intersectsBox(s.boundingBox) === false) && this._computeIntersections(e, t, wa)));
  }
  _computeIntersections(e, t, s) {
    let n;
    const i = this.geometry, r = this.material, a = i.index, c = i.attributes.position, l = i.attributes.uv, u = i.attributes.uv1, h = i.attributes.normal, d = i.groups, p = i.drawRange;
    if (a !== null)
      if (Array.isArray(r))
        for (let f = 0, m = d.length; f < m; f++) {
          const g = d[f], y = r[g.materialIndex], x = Math.max(g.start, p.start), v = Math.min(
            a.count,
            Math.min(g.start + g.count, p.start + p.count)
          );
          for (let w = x, S = v; w < S; w += 3) {
            const T = a.getX(w), M = a.getX(w + 1), b = a.getX(w + 2);
            n = Zh(this, y, e, s, l, u, h, T, M, b), n && (n.faceIndex = Math.floor(w / 3), n.face.materialIndex = g.materialIndex, t.push(n));
          }
        }
      else {
        const f = Math.max(0, p.start), m = Math.min(a.count, p.start + p.count);
        for (let g = f, y = m; g < y; g += 3) {
          const x = a.getX(g), v = a.getX(g + 1), w = a.getX(g + 2);
          n = Zh(this, r, e, s, l, u, h, x, v, w), n && (n.faceIndex = Math.floor(g / 3), t.push(n));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(r))
        for (let f = 0, m = d.length; f < m; f++) {
          const g = d[f], y = r[g.materialIndex], x = Math.max(g.start, p.start), v = Math.min(
            c.count,
            Math.min(g.start + g.count, p.start + p.count)
          );
          for (let w = x, S = v; w < S; w += 3) {
            const T = w, M = w + 1, b = w + 2;
            n = Zh(this, y, e, s, l, u, h, T, M, b), n && (n.faceIndex = Math.floor(w / 3), n.face.materialIndex = g.materialIndex, t.push(n));
          }
        }
      else {
        const f = Math.max(0, p.start), m = Math.min(c.count, p.start + p.count);
        for (let g = f, y = m; g < y; g += 3) {
          const x = g, v = g + 1, w = g + 2;
          n = Zh(this, r, e, s, l, u, h, x, v, w), n && (n.faceIndex = Math.floor(g / 3), t.push(n));
        }
      }
  }
}
function wN(o, e, t, s, n, i, r, a) {
  let c;
  if (e.side === Es ? c = s.intersectTriangle(r, i, n, true, a) : c = s.intersectTriangle(n, i, r, e.side === Oi, a), c === null)
    return null;
  Kh.copy(a), Kh.applyMatrix4(o.matrixWorld);
  const l = t.ray.origin.distanceTo(Kh);
  return l < t.near || l > t.far ? null : { distance: l, point: Kh.clone(), object: o };
}
function Zh(o, e, t, s, n, i, r, a, c, l) {
  o.getVertexPosition(a, qh), o.getVertexPosition(c, jh), o.getVertexPosition(l, Xh);
  const u = wN(o, e, t, s, qh, jh, Xh, Hx);
  if (u) {
    const h = new A();
    Pi.getBarycoord(Hx, qh, jh, Xh, h), n && (u.uv = Pi.getInterpolatedAttribute(n, a, c, l, h, new qe())), i && (u.uv1 = Pi.getInterpolatedAttribute(i, a, c, l, h, new qe())), r && (u.normal = Pi.getInterpolatedAttribute(r, a, c, l, h, new A()), u.normal.dot(s.direction) > 0 && u.normal.multiplyScalar(-1));
    const d = { a, b: c, c: l, normal: new A(), materialIndex: 0 };
    Pi.getNormal(qh, jh, Xh, d.normal), u.face = d, u.barycoord = h;
  }
  return u;
}
const su = new ot();
const qx = new ot();
const jx = new ot();
const _N = new ot();
const Xx = new we();
const Qh = new A();
const lm = new Ti();
const Yx = new we();
const um = new Kf();
class TN extends oe {
  constructor(e, t) {
    super(e, t), this.isSkinnedMesh = true, this.type = "SkinnedMesh", this.bindMode = Nx, this.bindMatrix = new we(), this.bindMatrixInverse = new we(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    const e = this.geometry;
    this.boundingBox === null && (this.boundingBox = new Qn()), this.boundingBox.makeEmpty();
    const t = e.getAttribute("position");
    for (let s = 0; s < t.count; s++)
      this.getVertexPosition(s, Qh), this.boundingBox.expandByPoint(Qh);
  }
  computeBoundingSphere() {
    const e = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Ti()), this.boundingSphere.makeEmpty();
    const t = e.getAttribute("position");
    for (let s = 0; s < t.count; s++)
      this.getVertexPosition(s, Qh), this.boundingSphere.expandByPoint(Qh);
  }
  copy(e, t) {
    return super.copy(e, t), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  raycast(e, t) {
    const s = this.material, n = this.matrixWorld;
    s !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), lm.copy(this.boundingSphere), lm.applyMatrix4(n), e.ray.intersectsSphere(lm) !== false && (Yx.copy(n).invert(), um.copy(e.ray).applyMatrix4(Yx), !(this.boundingBox !== null && um.intersectsBox(this.boundingBox) === false) && this._computeIntersections(e, t, um)));
  }
  getVertexPosition(e, t) {
    return super.getVertexPosition(e, t), this.applyBoneTransform(e, t), t;
  }
  bind(e, t) {
    this.skeleton = e, t === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const e = new ot(), t = this.geometry.attributes.skinWeight;
    for (let s = 0, n = t.count; s < n; s++) {
      e.fromBufferAttribute(t, s);
      const i = 1 / e.manhattanLength();
      i !== 1 / 0 ? e.multiplyScalar(i) : e.set(1, 0, 0, 0), t.setXYZW(s, e.x, e.y, e.z, e.w);
    }
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.bindMode === Nx ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === dR ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : Te("SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(e, t) {
    const s = this.skeleton, n = this.geometry;
    qx.fromBufferAttribute(n.attributes.skinIndex, e), jx.fromBufferAttribute(n.attributes.skinWeight, e), t.isVector4 ? (su.copy(t), t.set(0, 0, 0, 0)) : (su.set(...t, 1), t.set(0, 0, 0)), su.applyMatrix4(this.bindMatrix);
    for (let i = 0; i < 4; i++) {
      const r = jx.getComponent(i);
      if (r !== 0) {
        const a = qx.getComponent(i);
        Xx.multiplyMatrices(s.bones[a].matrixWorld, s.boneInverses[a]), t.addScaledVector(_N.copy(su).applyMatrix4(Xx), r);
      }
    }
    return t.isVector4 && (t.w = su.w), t.applyMatrix4(this.bindMatrixInverse);
  }
}
class w_ extends Ht {
  constructor() {
    super(), this.isBone = true, this.type = "Bone";
  }
}
class Dl extends hs {
  constructor(e = null, t = 1, s = 1, n, i, r, a, c, l = zt, u = zt, h, d) {
    super(null, r, a, c, l, u, n, i, h, d), this.isDataTexture = true, this.image = { data: e, width: t, height: s }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}
const Kx = new we();
const MN = new we();
class k1 {
  constructor(e = [], t = []) {
    this.uuid = Vi(), this.bones = e.slice(0), this.boneInverses = t, this.boneMatrices = null, this.previousBoneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    const e = this.bones, t = this.boneInverses;
    if (this.boneMatrices = new Float32Array(e.length * 16), t.length === 0)
      this.calculateInverses();
    else if (e.length !== t.length) {
      Te(
        "Skeleton: Number of inverse bone matrices does not match amount of bones."
      ), this.boneInverses = [];
      for (let s = 0, n = this.bones.length; s < n; s++)
        this.boneInverses.push(new we());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let e = 0, t = this.bones.length; e < t; e++) {
      const s = new we();
      this.bones[e] && s.copy(this.bones[e].matrixWorld).invert(), this.boneInverses.push(s);
    }
  }
  pose() {
    for (let e = 0, t = this.bones.length; e < t; e++) {
      const s = this.bones[e];
      s && s.matrixWorld.copy(this.boneInverses[e]).invert();
    }
    for (let e = 0, t = this.bones.length; e < t; e++) {
      const s = this.bones[e];
      s && (s.parent && s.parent.isBone ? (s.matrix.copy(s.parent.matrixWorld).invert(), s.matrix.multiply(s.matrixWorld)) : s.matrix.copy(s.matrixWorld), s.matrix.decompose(s.position, s.quaternion, s.scale));
    }
  }
  update() {
    const e = this.bones, t = this.boneInverses, s = this.boneMatrices, n = this.boneTexture;
    for (let i = 0, r = e.length; i < r; i++) {
      const a = e[i] ? e[i].matrixWorld : MN;
      Kx.multiplyMatrices(a, t[i]), Kx.toArray(s, i * 16);
    }
    n !== null && (n.needsUpdate = true);
  }
  clone() {
    return new k1(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let e = Math.sqrt(this.bones.length * 4);
    e = Math.ceil(e / 4) * 4, e = Math.max(e, 4);
    const t = new Float32Array(e * e * 4);
    t.set(this.boneMatrices);
    const s = new Dl(t, e, e, Cn, Ss);
    return s.needsUpdate = true, this.boneMatrices = t, this.boneTexture = s, this;
  }
  getBoneByName(e) {
    for (let t = 0, s = this.bones.length; t < s; t++) {
      const n = this.bones[t];
      if (n.name === e) return n;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(e, t) {
    this.uuid = e.uuid;
    for (let s = 0, n = e.bones.length; s < n; s++) {
      const i = e.bones[s];
      let r = t[i];
      r === void 0 && (Te("Skeleton: No bone found with UUID:", i), r = new w_()), this.bones.push(r), this.boneInverses.push(new we().fromArray(e.boneInverses[s]));
    }
    return this.init(), this;
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "Skeleton",
        generator: "Skeleton.toJSON"
      },
      bones: [],
      boneInverses: []
    };
    e.uuid = this.uuid;
    const t = this.bones, s = this.boneInverses;
    for (let n = 0, i = t.length; n < i; n++) {
      const r = t[n];
      e.bones.push(r.uuid);
      const a = s[n];
      e.boneInverses.push(a.toArray());
    }
    return e;
  }
}
class vs extends Ke {
  constructor(e, t, s, n = 1) {
    super(e, t, s), this.isInstancedBufferAttribute = true, this.meshPerAttribute = n;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}
const Cc = new we();
const Zx = new we();
const Jh = [];
const Qx = new Qn();
const SN = new we();
const nu = new oe();
const iu = new Ti();
class Hi extends oe {
  constructor(e, t, s) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new vs(new Float32Array(s * 16), 16), this.previousInstanceMatrix = null, this.instanceColor = null, this.morphTexture = null, this.count = s, this.boundingBox = null, this.boundingSphere = null;
    for (let n = 0; n < s; n++) this.setMatrixAt(n, SN);
  }
  computeBoundingBox() {
    const e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Qn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let s = 0; s < t; s++)
      this.getMatrixAt(s, Cc), Qx.copy(e.boundingBox).applyMatrix4(Cc), this.boundingBox.union(Qx);
  }
  computeBoundingSphere() {
    const e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ti()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let s = 0; s < t; s++)
      this.getMatrixAt(s, Cc), iu.copy(e.boundingSphere).applyMatrix4(Cc), this.boundingSphere.union(iu);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.previousInstanceMatrix !== null && (this.previousInstanceMatrix = e.previousInstanceMatrix.clone()), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  getColorAt(e, t) {
    return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    return t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    const s = t.morphTargetInfluences, n = this.morphTexture.source.data.data, i = s.length + 1, r = e * i + 1;
    for (let a = 0; a < s.length; a++) s[a] = n[r + a];
  }
  raycast(e, t) {
    const s = this.matrixWorld, n = this.count;
    if (nu.geometry = this.geometry, nu.material = this.material, nu.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), iu.copy(this.boundingSphere), iu.applyMatrix4(s), e.ray.intersectsSphere(iu) !== false))
      for (let i = 0; i < n; i++) {
        this.getMatrixAt(i, Cc), Zx.multiplyMatrices(s, Cc), nu.matrixWorld = Zx, nu.raycast(e, Jh);
        for (let r = 0, a = Jh.length; r < a; r++) {
          const c = Jh[r];
          c.instanceId = i, c.object = this, t.push(c);
        }
        Jh.length = 0;
      }
  }
  setColorAt(e, t) {
    return this.instanceColor === null && (this.instanceColor = new vs(
      new Float32Array(this.instanceMatrix.count * 3).fill(1),
      3
    )), t.toArray(this.instanceColor.array, e * 3), this;
  }
  setMatrixAt(e, t) {
    return t.toArray(this.instanceMatrix.array, e * 16), this;
  }
  setMorphAt(e, t) {
    const s = t.morphTargetInfluences, n = s.length + 1;
    this.morphTexture === null && (this.morphTexture = new Dl(
      new Float32Array(n * this.count),
      n,
      this.count,
      Pl,
      Ss
    ));
    const i = this.morphTexture.source.data.data;
    let r = 0;
    for (let l = 0; l < s.length; l++) r += s[l];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - r, c = n * e;
    return i[c] = a, i.set(s, c + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}
const hm = new A();
const vN = new A();
const AN = new Ws();
class Uo {
  constructor(e = new A(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, s, n) {
    return this.normal.set(e, t, s), this.constant = n, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, s) {
    const n = hm.subVectors(s, t).cross(vN.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(n, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, s = true) {
    const n = e.delta(hm), i = this.normal.dot(n);
    if (i === 0)
      return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const r = -(e.start.dot(this.normal) + this.constant) / i;
    return s === true && (r < 0 || r > 1) ? null : t.copy(e.start).addScaledVector(n, r);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), s = this.distanceToPoint(e.end);
    return t < 0 && s > 0 || s < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const s = t || AN.getNormalMatrix(e), n = this.coplanarPoint(hm).applyMatrix4(e), i = this.normal.applyMatrix3(s).normalize();
    return this.constant = -n.dot(i), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _a = new Ti();
const RN = new qe(0.5, 0.5);
const ed = new A();
class Zf {
  constructor(e = new Uo(), t = new Uo(), s = new Uo(), n = new Uo(), i = new Uo(), r = new Uo()) {
    this.planes = [e, t, s, n, i, r];
  }
  set(e, t, s, n, i, r) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(s), a[3].copy(n), a[4].copy(i), a[5].copy(r), this;
  }
  copy(e) {
    const t = this.planes;
    for (let s = 0; s < 6; s++) t[s].copy(e.planes[s]);
    return this;
  }
  setFromProjectionMatrix(e, t = jn, s = false) {
    const n = this.planes, i = e.elements, r = i[0], a = i[1], c = i[2], l = i[3], u = i[4], h = i[5], d = i[6], p = i[7], f = i[8], m = i[9], g = i[10], y = i[11], x = i[12], v = i[13], w = i[14], S = i[15];
    if (n[0].setComponents(l - r, p - u, y - f, S - x).normalize(), n[1].setComponents(l + r, p + u, y + f, S + x).normalize(), n[2].setComponents(l + a, p + h, y + m, S + v).normalize(), n[3].setComponents(l - a, p - h, y - m, S - v).normalize(), s)
      n[4].setComponents(c, d, g, w).normalize(), n[5].setComponents(l - c, p - d, y - g, S - w).normalize();
    else if (n[4].setComponents(l - c, p - d, y - g, S - w).normalize(), t === jn)
      n[5].setComponents(l + c, p + d, y + g, S + w).normalize();
    else if (t === xi) n[5].setComponents(c, d, g, w).normalize();
    else
      throw new Error(
        "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t
      );
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), _a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), _a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(_a);
  }
  intersectsSprite(e) {
    _a.center.set(0, 0, 0);
    const t = RN.distanceTo(e.center);
    return _a.radius = 0.7071067811865476 + t, _a.applyMatrix4(e.matrixWorld), this.intersectsSphere(_a);
  }
  intersectsSphere(e) {
    const t = this.planes, s = e.center, n = -e.radius;
    for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(s) < n) return false;
    return true;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let s = 0; s < 6; s++) {
      const n = t[s];
      if (ed.x = n.normal.x > 0 ? e.max.x : e.min.x, ed.y = n.normal.y > 0 ? e.max.y : e.min.y, ed.z = n.normal.z > 0 ? e.max.z : e.min.z, n.distanceToPoint(ed) < 0)
        return false;
    }
    return true;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let s = 0; s < 6; s++) if (t[s].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const nr = new we();
const ir = new Zf();
class L1 {
  constructor() {
    this.coordinateSystem = jn;
  }
  intersectsObject(e, t) {
    if (!t.isArrayCamera || t.cameras.length === 0) return false;
    for (let s = 0; s < t.cameras.length; s++) {
      const n = t.cameras[s];
      if (nr.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), ir.setFromProjectionMatrix(nr, n.coordinateSystem, n.reversedDepth), ir.intersectsObject(e))
        return true;
    }
    return false;
  }
  intersectsSprite(e, t) {
    if (!t || !t.cameras || t.cameras.length === 0) return false;
    for (let s = 0; s < t.cameras.length; s++) {
      const n = t.cameras[s];
      if (nr.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), ir.setFromProjectionMatrix(nr, n.coordinateSystem, n.reversedDepth), ir.intersectsSprite(e))
        return true;
    }
    return false;
  }
  intersectsSphere(e, t) {
    if (!t || !t.cameras || t.cameras.length === 0) return false;
    for (let s = 0; s < t.cameras.length; s++) {
      const n = t.cameras[s];
      if (nr.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), ir.setFromProjectionMatrix(nr, n.coordinateSystem, n.reversedDepth), ir.intersectsSphere(e))
        return true;
    }
    return false;
  }
  intersectsBox(e, t) {
    if (!t || !t.cameras || t.cameras.length === 0) return false;
    for (let s = 0; s < t.cameras.length; s++) {
      const n = t.cameras[s];
      if (nr.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), ir.setFromProjectionMatrix(nr, n.coordinateSystem, n.reversedDepth), ir.intersectsBox(e))
        return true;
    }
    return false;
  }
  containsPoint(e, t) {
    if (!t || !t.cameras || t.cameras.length === 0) return false;
    for (let s = 0; s < t.cameras.length; s++) {
      const n = t.cameras[s];
      if (nr.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), ir.setFromProjectionMatrix(nr, n.coordinateSystem, n.reversedDepth), ir.containsPoint(e))
        return true;
    }
    return false;
  }
  clone() {
    return new L1();
  }
}
class Qf extends hn {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new Ae(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const df = new A();
const pf = new A();
const Jx = new we();
const ru = new Kf();
const td = new Ti();
const dm = new A();
const eb = new A();
class P1 extends Ht {
  constructor(e = new fs(), t = new Qf()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, s = [0];
      for (let n = 1, i = t.count; n < i; n++)
        df.fromBufferAttribute(t, n - 1), pf.fromBufferAttribute(t, n), s[n] = s[n - 1], s[n] += df.distanceTo(pf);
      e.setAttribute("lineDistance", new ts(s, 1));
    } else
      Te(
        "Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry."
      );
    return this;
  }
  raycast(e, t) {
    const s = this.geometry, n = this.matrixWorld, i = e.params.Line.threshold, r = s.drawRange;
    if (s.boundingSphere === null && s.computeBoundingSphere(), td.copy(s.boundingSphere), td.applyMatrix4(n), td.radius += i, e.ray.intersectsSphere(td) === false)
      return;
    Jx.copy(n).invert(), ru.copy(e.ray).applyMatrix4(Jx);
    const a = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = a * a, l = this.isLineSegments ? 2 : 1, u = s.index, d = s.attributes.position;
    if (u !== null) {
      const p = Math.max(0, r.start), f = Math.min(u.count, r.start + r.count);
      for (let m = p, g = f - 1; m < g; m += l) {
        const y = u.getX(m), x = u.getX(m + 1), v = sd(this, e, ru, c, y, x, m);
        v && t.push(v);
      }
      if (this.isLineLoop) {
        const m = u.getX(f - 1), g = u.getX(p), y = sd(this, e, ru, c, m, g, f - 1);
        y && t.push(y);
      }
    } else {
      const p = Math.max(0, r.start), f = Math.min(d.count, r.start + r.count);
      for (let m = p, g = f - 1; m < g; m += l) {
        const y = sd(this, e, ru, c, m, m + 1, m);
        y && t.push(y);
      }
      if (this.isLineLoop) {
        const m = sd(this, e, ru, c, f - 1, p, f - 1);
        m && t.push(m);
      }
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, s = Object.keys(t);
    if (s.length > 0) {
      const n = t[s[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let i = 0, r = n.length; i < r; i++) {
          const a = n[i].name || String(i);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = i;
        }
      }
    }
  }
}
function sd(o, e, t, s, n, i, r) {
  const a = o.geometry.attributes.position;
  if (df.fromBufferAttribute(a, n), pf.fromBufferAttribute(a, i), t.distanceSqToSegment(df, pf, dm, eb) > s)
    return;
  dm.applyMatrix4(o.matrixWorld);
  const l = e.ray.origin.distanceTo(dm);
  if (!(l < e.near || l > e.far))
    return {
      distance: l,
      point: eb.clone().applyMatrix4(o.matrixWorld),
      index: r,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: o
    };
}
const tb = new A();
const sb = new A();
class NN extends P1 {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, s = [];
      for (let n = 0, i = t.count; n < i; n += 2)
        tb.fromBufferAttribute(t, n), sb.fromBufferAttribute(t, n + 1), s[n] = n === 0 ? 0 : s[n - 1], s[n + 1] = s[n] + tb.distanceTo(sb);
      e.setAttribute("lineDistance", new ts(s, 1));
    } else
      Te(
        "LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry."
      );
    return this;
  }
}
class CN extends P1 {
  constructor(e, t) {
    super(e, t), this.isLineLoop = true, this.type = "LineLoop";
  }
}
class I1 extends hn {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new Ae(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
const nb = new we();
const Eg = new Kf();
const nd = new Ti();
const id = new A();
class EN extends Ht {
  constructor(e = new fs(), t = new I1()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  raycast(e, t) {
    const s = this.geometry, n = this.matrixWorld, i = e.params.Points.threshold, r = s.drawRange;
    if (s.boundingSphere === null && s.computeBoundingSphere(), nd.copy(s.boundingSphere), nd.applyMatrix4(n), nd.radius += i, e.ray.intersectsSphere(nd) === false)
      return;
    nb.copy(n).invert(), Eg.copy(e.ray).applyMatrix4(nb);
    const a = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = a * a, l = s.index, h = s.attributes.position;
    if (l !== null) {
      const d = Math.max(0, r.start), p = Math.min(l.count, r.start + r.count);
      for (let f = d, m = p; f < m; f++) {
        const g = l.getX(f);
        id.fromBufferAttribute(h, g), ib(id, g, c, n, e, t, this);
      }
    } else {
      const d = Math.max(0, r.start), p = Math.min(h.count, r.start + r.count);
      for (let f = d, m = p; f < m; f++)
        id.fromBufferAttribute(h, f), ib(id, f, c, n, e, t, this);
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, s = Object.keys(t);
    if (s.length > 0) {
      const n = t[s[0]];
      if (n !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let i = 0, r = n.length; i < r; i++) {
          const a = n[i].name || String(i);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = i;
        }
      }
    }
  }
}
function ib(o, e, t, s, n, i, r) {
  const a = Eg.distanceSqToPoint(o);
  if (a < t) {
    const c = new A();
    Eg.closestPointToPoint(o, c), c.applyMatrix4(s);
    const l = n.ray.origin.distanceTo(c);
    if (l < n.near || l > n.far) return;
    i.push({
      distance: l,
      distanceToRay: Math.sqrt(a),
      point: c,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: r
    });
  }
}
class D1 extends hs {
  constructor(e, t) {
    super({ width: e, height: t }), this.isFramebufferTexture = true, this.magFilter = zt, this.minFilter = zt, this.generateMipmaps = false, this.needsUpdate = true;
  }
}
class Jf extends hs {
  constructor(e = [], t = gl, s, n, i, r, a, c, l, u) {
    super(e, t, s, n, i, r, a, c, l, u), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Xn extends hs {
  constructor(e, t, s = Kt, n, i, r, a = zt, c = zt, l, u = mi, h = 1) {
    if (u !== mi && u !== vr)
      throw new Error(
        "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat"
      );
    const d = { width: e, height: t, depth: h };
    super(d, n, i, r, a, c, u, s, l), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new E1(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class BN extends Xn {
  constructor(e, t = Kt, s = gl, n, i, r = zt, a = zt, c, l = mi) {
    const u = { width: e, height: e, depth: 1 }, h = [u, u, u, u, u, u];
    super(e, e, t, s, n, i, r, a, c, l), this.image = h, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class e0 extends fs {
  constructor(e = 1, t = 1, s = 1, n = 1, i = 1, r = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: t,
      depth: s,
      widthSegments: n,
      heightSegments: i,
      depthSegments: r
    };
    const a = this;
    n = Math.floor(n), i = Math.floor(i), r = Math.floor(r);
    const c = [], l = [], u = [], h = [];
    let d = 0, p = 0;
    f("z", "y", "x", -1, -1, s, t, e, r, i, 0), f("z", "y", "x", 1, -1, s, t, -e, r, i, 1), f("x", "z", "y", 1, 1, e, s, t, n, r, 2), f("x", "z", "y", 1, -1, e, s, -t, n, r, 3), f("x", "y", "z", 1, -1, e, t, s, n, i, 4), f("x", "y", "z", -1, -1, e, t, -s, n, i, 5), this.setIndex(c), this.setAttribute("position", new ts(l, 3)), this.setAttribute("normal", new ts(u, 3)), this.setAttribute("uv", new ts(h, 2));
    function f(m, g, y, x, v, w, S, T, M, b, R) {
      const N = w / M, C = S / b, B = w / 2, E = S / 2, P = T / 2, L = M + 1, V = b + 1;
      let X = 0, $ = 0;
      const U = new A();
      for (let W = 0; W < V; W++) {
        const D = W * C - E;
        for (let I = 0; I < L; I++) {
          const z = I * N - B;
          U[m] = z * x, U[g] = D * v, U[y] = P, l.push(U.x, U.y, U.z), U[m] = 0, U[g] = 0, U[y] = T > 0 ? 1 : -1, u.push(U.x, U.y, U.z), h.push(I / M), h.push(1 - W / b), X += 1;
        }
      }
      for (let W = 0; W < b; W++)
        for (let D = 0; D < M; D++) {
          const I = d + D + L * W, z = d + D + L * (W + 1), H = d + (D + 1) + L * (W + 1), Z = d + (D + 1) + L * W;
          c.push(I, z, Z), c.push(z, H, Z), $ += 6;
        }
      a.addGroup(p, $, R), p += $, d += X;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new e0(
      e.width,
      e.height,
      e.depth,
      e.widthSegments,
      e.heightSegments,
      e.depthSegments
    );
  }
}
class FN extends hn {
  constructor(e) {
    super(), this.isShadowMaterial = true, this.type = "ShadowMaterial", this.color = new Ae(0), this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.fog = e.fog, this;
  }
}
class t0 extends hn {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Ae(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Zn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class Zi extends t0 {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new qe(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return nt(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(t) {
        this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new Ae(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Ae(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new Ae(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessRange = [...e.iridescenceThicknessRange], this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
  }
}
class kN extends hn {
  constructor(e) {
    super(), this.isMeshPhongMaterial = true, this.type = "MeshPhongMaterial", this.color = new Ae(16777215), this.specular = new Ae(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Zn(), this.combine = Hf, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class LN extends hn {
  constructor(e) {
    super(), this.isMeshToonMaterial = true, this.defines = { TOON: "" }, this.type = "MeshToonMaterial", this.color = new Ae(16777215), this.map = null, this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.gradientMap = e.gradientMap, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
class PN extends hn {
  constructor(e) {
    super(), this.isMeshNormalMaterial = true, this.type = "MeshNormalMaterial", this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.flatShading = false, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.flatShading = e.flatShading, this;
  }
}
class IN extends hn {
  constructor(e) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new Ae(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ae(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Zn(), this.combine = Hf, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class DN extends hn {
  constructor(e) {
    super(), this.isMeshMatcapMaterial = true, this.defines = { MATCAP: "" }, this.type = "MeshMatcapMaterial", this.color = new Ae(16777215), this.matcap = null, this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oo, this.normalScale = new qe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = false, this.wireframeLinewidth = 1, this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { MATCAP: "" }, this.color.copy(e.color), this.matcap = e.matcap, this.map = e.map, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class zN extends Qf {
  constructor(e) {
    super(), this.isLineDashedMaterial = true, this.type = "LineDashedMaterial", this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.scale = e.scale, this.dashSize = e.dashSize, this.gapSize = e.gapSize, this;
  }
}
function rd(o, e) {
  return !o || o.constructor === e ? o : typeof e.BYTES_PER_ELEMENT == "number" ? new e(o) : Array.prototype.slice.call(o);
}
function UN(o) {
  function e(n, i) {
    return o[n] - o[i];
  }
  const t = o.length, s = new Array(t);
  for (let n = 0; n !== t; ++n) s[n] = n;
  return s.sort(e), s;
}
function rb(o, e, t) {
  const s = o.length, n = new o.constructor(s);
  for (let i = 0, r = 0; r !== s; ++i) {
    const a = t[i] * e;
    for (let c = 0; c !== e; ++c) n[r++] = o[a + c];
  }
  return n;
}
function __(o, e, t, s) {
  let n = 1, i = o[0];
  for (; i !== void 0 && i[s] === void 0; ) i = o[n++];
  if (i === void 0) return;
  let r = i[s];
  if (r !== void 0)
    if (Array.isArray(r))
      do
        r = i[s], r !== void 0 && (e.push(i.time), t.push(...r)), i = o[n++];
      while (i !== void 0);
    else if (r.toArray !== void 0)
      do
        r = i[s], r !== void 0 && (e.push(i.time), r.toArray(t, t.length)), i = o[n++];
      while (i !== void 0);
    else
      do
        r = i[s], r !== void 0 && (e.push(i.time), t.push(r)), i = o[n++];
      while (i !== void 0);
}
class zl {
  constructor(e, t, s, n) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = n !== void 0 ? n : new t.constructor(s), this.sampleValues = t, this.valueSize = s, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    const t = this.parameterPositions;
    let s = this._cachedIndex, n = t[s], i = t[s - 1];
    e: {
      t: {
        let r;
        s: {
          n: if (!(e < n)) {
            for (let a = s + 2; ; ) {
              if (n === void 0) {
                if (e < i) break n;
                return s = t.length, this._cachedIndex = s, this.copySampleValue_(s - 1);
              }
              if (s === a) break;
              if (i = n, n = t[++s], e < n) break t;
            }
            r = t.length;
            break s;
          }
          if (!(e >= i)) {
            const a = t[1];
            e < a && (s = 2, i = a);
            for (let c = s - 2; ; ) {
              if (i === void 0)
                return this._cachedIndex = 0, this.copySampleValue_(0);
              if (s === c) break;
              if (n = i, i = t[--s - 1], e >= i) break t;
            }
            r = s, s = 0;
            break s;
          }
          break e;
        }
        for (; s < r; ) {
          const a = s + r >>> 1;
          e < t[a] ? r = a : s = a + 1;
        }
        if (n = t[s], i = t[s - 1], i === void 0)
          return this._cachedIndex = 0, this.copySampleValue_(0);
        if (n === void 0)
          return s = t.length, this._cachedIndex = s, this.copySampleValue_(s - 1);
      }
      this._cachedIndex = s, this.intervalChanged_(s, i, n);
    }
    return this.interpolate_(s, i, e, n);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    const t = this.resultBuffer, s = this.sampleValues, n = this.valueSize, i = e * n;
    for (let r = 0; r !== n; ++r) t[r] = s[i + r];
    return t;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}
class ON extends zl {
  constructor(e, t, s, n) {
    super(e, t, s, n), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: el, endingEnd: el };
  }
  intervalChanged_(e, t, s) {
    const n = this.parameterPositions;
    let i = e - 2, r = e + 1, a = n[i], c = n[r];
    if (a === void 0)
      switch (this.getSettings_().endingStart) {
        case tl:
          i = e, a = 2 * t - s;
          break;
        case cf:
          i = n.length - 2, a = t + n[i] - n[i + 1];
          break;
        default:
          i = e, a = s;
      }
    if (c === void 0)
      switch (this.getSettings_().endingEnd) {
        case tl:
          r = e, c = 2 * s - t;
          break;
        case cf:
          r = 1, c = s + n[1] - n[0];
          break;
        default:
          r = e - 1, c = t;
      }
    const l = (s - t) * 0.5, u = this.valueSize;
    this._weightPrev = l / (t - a), this._weightNext = l / (c - s), this._offsetPrev = i * u, this._offsetNext = r * u;
  }
  interpolate_(e, t, s, n) {
    const i = this.resultBuffer, r = this.sampleValues, a = this.valueSize, c = e * a, l = c - a, u = this._offsetPrev, h = this._offsetNext, d = this._weightPrev, p = this._weightNext, f = (s - t) / (n - t), m = f * f, g = m * f, y = -d * g + 2 * d * m - d * f, x = (1 + d) * g + (-1.5 - 2 * d) * m + (-0.5 + d) * f + 1, v = (-1 - p) * g + (1.5 + p) * m + 0.5 * f, w = p * g - p * m;
    for (let S = 0; S !== a; ++S)
      i[S] = y * r[u + S] + x * r[l + S] + v * r[c + S] + w * r[h + S];
    return i;
  }
}
class T_ extends zl {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
  interpolate_(e, t, s, n) {
    const i = this.resultBuffer, r = this.sampleValues, a = this.valueSize, c = e * a, l = c - a, u = (s - t) / (n - t), h = 1 - u;
    for (let d = 0; d !== a; ++d) i[d] = r[l + d] * h + r[c + d] * u;
    return i;
  }
}
class VN extends zl {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}
class GN extends zl {
  interpolate_(e, t, s, n) {
    const i = this.resultBuffer, r = this.sampleValues, a = this.valueSize, c = e * a, l = c - a, u = this.settings || this.DefaultSettings_, h = u.inTangents, d = u.outTangents;
    if (!h || !d) {
      const m = (s - t) / (n - t), g = 1 - m;
      for (let y = 0; y !== a; ++y) i[y] = r[l + y] * g + r[c + y] * m;
      return i;
    }
    const p = a * 2, f = e - 1;
    for (let m = 0; m !== a; ++m) {
      const g = r[l + m], y = r[c + m], x = f * p + m * 2, v = d[x], w = d[x + 1], S = e * p + m * 2, T = h[S], M = h[S + 1];
      let b = (s - t) / (n - t), R, N, C, B, E;
      for (let P = 0; P < 8; P++) {
        R = b * b, N = R * b, C = 1 - b, B = C * C, E = B * C;
        const V = E * t + 3 * B * b * v + 3 * C * R * T + N * n - s;
        if (Math.abs(V) < 1e-10) break;
        const X = 3 * B * (v - t) + 6 * C * b * (T - v) + 3 * R * (n - T);
        if (Math.abs(X) < 1e-10) break;
        b = b - V / X, b = Math.max(0, Math.min(1, b));
      }
      i[m] = E * g + 3 * B * b * w + 3 * C * R * M + N * y;
    }
    return i;
  }
}
class Qi {
  constructor(e, t, s, n) {
    if (e === void 0)
      throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0)
      throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = rd(t, this.TimeBufferType), this.values = rd(s, this.ValueBufferType), this.setInterpolation(n || this.DefaultInterpolation);
  }
  static toJSON(e) {
    const t = e.constructor;
    let s;
    if (t.toJSON !== this.toJSON) s = t.toJSON(e);
    else {
      s = {
        name: e.name,
        times: rd(e.times, Array),
        values: rd(e.values, Array)
      };
      const n = e.getInterpolation();
      n !== e.DefaultInterpolation && (s.interpolation = n);
    }
    return s.type = e.ValueTypeName, s;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new VN(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new T_(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new ON(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    const t = new GN(this.times, this.values, this.getValueSize(), e);
    return this.settings && (t.settings = this.settings), t;
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case nh:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case ih:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case V0:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case Cx:
        t = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (t === void 0) {
      const s = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0)
        if (e !== this.DefaultInterpolation)
          this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(s);
      return Te("KeyframeTrack:", s), this;
    }
    return this.createInterpolant = t, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return nh;
      case this.InterpolantFactoryMethodLinear:
        return ih;
      case this.InterpolantFactoryMethodSmooth:
        return V0;
      case this.InterpolantFactoryMethodBezier:
        return Cx;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      const t = this.times;
      for (let s = 0, n = t.length; s !== n; ++s) t[s] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      const t = this.times;
      for (let s = 0, n = t.length; s !== n; ++s) t[s] *= e;
    }
    return this;
  }
  trim(e, t) {
    const s = this.times, n = s.length;
    let i = 0, r = n - 1;
    for (; i !== n && s[i] < e; ) ++i;
    for (; r !== -1 && s[r] > t; ) --r;
    if (++r, i !== 0 || r !== n) {
      i >= r && (r = Math.max(r, 1), i = r - 1);
      const a = this.getValueSize();
      this.times = s.slice(i, r), this.values = this.values.slice(i * a, r * a);
    }
    return this;
  }
  validate() {
    let e = true;
    const t = this.getValueSize();
    t - Math.floor(t) !== 0 && (ge("KeyframeTrack: Invalid value size in track.", this), e = false);
    const s = this.times, n = this.values, i = s.length;
    i === 0 && (ge("KeyframeTrack: Track is empty.", this), e = false);
    let r = null;
    for (let a = 0; a !== i; a++) {
      const c = s[a];
      if (typeof c == "number" && isNaN(c)) {
        ge("KeyframeTrack: Time is not a valid number.", this, a, c), e = false;
        break;
      }
      if (r !== null && r > c) {
        ge("KeyframeTrack: Out of order keys.", this, a, c, r), e = false;
        break;
      }
      r = c;
    }
    if (n !== void 0 && rh(n))
      for (let a = 0, c = n.length; a !== c; ++a) {
        const l = n[a];
        if (isNaN(l)) {
          ge("KeyframeTrack: Value is not a valid number.", this, a, l), e = false;
          break;
        }
      }
    return e;
  }
  optimize() {
    const e = this.times.slice(), t = this.values.slice(), s = this.getValueSize(), n = this.getInterpolation() === V0, i = e.length - 1;
    let r = 1;
    for (let a = 1; a < i; ++a) {
      let c = false;
      const l = e[a], u = e[a + 1];
      if (l !== u && (a !== 1 || l !== e[0]))
        if (n) c = true;
        else {
          const h = a * s, d = h - s, p = h + s;
          for (let f = 0; f !== s; ++f) {
            const m = t[h + f];
            if (m !== t[d + f] || m !== t[p + f]) {
              c = true;
              break;
            }
          }
        }
      if (c) {
        if (a !== r) {
          e[r] = e[a];
          const h = a * s, d = r * s;
          for (let p = 0; p !== s; ++p) t[d + p] = t[h + p];
        }
        ++r;
      }
    }
    if (i > 0) {
      e[r] = e[i];
      for (let a = i * s, c = r * s, l = 0; l !== s; ++l) t[c + l] = t[a + l];
      ++r;
    }
    return r !== e.length ? (this.times = e.slice(0, r), this.values = t.slice(0, r * s)) : (this.times = e, this.values = t), this;
  }
  clone() {
    const e = this.times.slice(), t = this.values.slice(), s = this.constructor, n = new s(this.name, e, t);
    return n.createInterpolant = this.createInterpolant, n;
  }
}
Qi.prototype.ValueTypeName = "";
Qi.prototype.TimeBufferType = Float32Array;
Qi.prototype.ValueBufferType = Float32Array;
Qi.prototype.DefaultInterpolation = ih;
class Ul extends Qi {
  constructor(e, t, s) {
    super(e, t, s);
  }
}
Ul.prototype.ValueTypeName = "bool";
Ul.prototype.ValueBufferType = Array;
Ul.prototype.DefaultInterpolation = nh;
Ul.prototype.InterpolantFactoryMethodLinear = void 0;
Ul.prototype.InterpolantFactoryMethodSmooth = void 0;
class M_ extends Qi {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
}
M_.prototype.ValueTypeName = "color";
class Tl extends Qi {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
}
Tl.prototype.ValueTypeName = "number";
class $N extends zl {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
  interpolate_(e, t, s, n) {
    const i = this.resultBuffer, r = this.sampleValues, a = this.valueSize, c = (s - t) / (n - t);
    let l = e * a;
    for (let u = l + a; l !== u; l += 4) gt.slerpFlat(i, 0, r, l - a, r, l, c);
    return i;
  }
}
class Ml extends Qi {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
  InterpolantFactoryMethodLinear(e) {
    return new $N(this.times, this.values, this.getValueSize(), e);
  }
}
Ml.prototype.ValueTypeName = "quaternion";
Ml.prototype.InterpolantFactoryMethodSmooth = void 0;
class Ol extends Qi {
  constructor(e, t, s) {
    super(e, t, s);
  }
}
Ol.prototype.ValueTypeName = "string";
Ol.prototype.ValueBufferType = Array;
Ol.prototype.DefaultInterpolation = nh;
Ol.prototype.InterpolantFactoryMethodLinear = void 0;
Ol.prototype.InterpolantFactoryMethodSmooth = void 0;
class Sl extends Qi {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
}
Sl.prototype.ValueTypeName = "vector";
class Bg {
  constructor(e = "", t = -1, s = [], n = R1) {
    this.name = e, this.tracks = s, this.duration = t, this.blendMode = n, this.uuid = Vi(), this.userData = {}, this.duration < 0 && this.resetDuration();
  }
  static parse(e) {
    const t = [], s = e.tracks, n = 1 / (e.fps || 1);
    for (let r = 0, a = s.length; r !== a; ++r) t.push(HN(s[r]).scale(n));
    const i = new this(e.name, e.duration, t, e.blendMode);
    return i.uuid = e.uuid, i.userData = JSON.parse(e.userData || "{}"), i;
  }
  static toJSON(e) {
    const t = [], s = e.tracks, n = {
      name: e.name,
      duration: e.duration,
      tracks: t,
      uuid: e.uuid,
      blendMode: e.blendMode,
      userData: JSON.stringify(e.userData)
    };
    for (let i = 0, r = s.length; i !== r; ++i) t.push(Qi.toJSON(s[i]));
    return n;
  }
  static CreateFromMorphTargetSequence(e, t, s, n) {
    const i = t.length, r = [];
    for (let a = 0; a < i; a++) {
      let c = [], l = [];
      c.push((a + i - 1) % i, a, (a + 1) % i), l.push(0, 1, 0);
      const u = UN(c);
      c = rb(c, 1, u), l = rb(l, 1, u), !n && c[0] === 0 && (c.push(i), l.push(l[0])), r.push(
        new Tl(".morphTargetInfluences[" + t[a].name + "]", c, l).scale(
          1 / s
        )
      );
    }
    return new this(e, -1, r);
  }
  static findByName(e, t) {
    let s = e;
    if (!Array.isArray(e)) {
      const n = e;
      s = n.geometry && n.geometry.animations || n.animations;
    }
    for (let n = 0; n < s.length; n++) if (s[n].name === t) return s[n];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(e, t, s) {
    const n = {}, i = /^([\w-]*?)([\d]+)$/;
    for (let a = 0, c = e.length; a < c; a++) {
      const l = e[a], u = l.name.match(i);
      if (u && u.length > 1) {
        const h = u[1];
        let d = n[h];
        d || (n[h] = d = []), d.push(l);
      }
    }
    const r = [];
    for (const a in n)
      r.push(this.CreateFromMorphTargetSequence(a, n[a], t, s));
    return r;
  }
  static parseAnimation(e, t) {
    if (Te(
      "AnimationClip: parseAnimation() is deprecated and will be removed with r185"
    ), !e)
      return ge("AnimationClip: No animation in JSONLoader data."), null;
    const s = function(h, d, p, f, m) {
      if (p.length !== 0) {
        const g = [], y = [];
        __(p, g, y, f), g.length !== 0 && m.push(new h(d, g, y));
      }
    }, n = [], i = e.name || "default", r = e.fps || 30, a = e.blendMode;
    let c = e.length || -1;
    const l = e.hierarchy || [];
    for (let h = 0; h < l.length; h++) {
      const d = l[h].keys;
      if (!(!d || d.length === 0))
        if (d[0].morphTargets) {
          const p = {};
          let f;
          for (f = 0; f < d.length; f++)
            if (d[f].morphTargets)
              for (let m = 0; m < d[f].morphTargets.length; m++)
                p[d[f].morphTargets[m]] = -1;
          for (const m in p) {
            const g = [], y = [];
            for (let x = 0; x !== d[f].morphTargets.length; ++x) {
              const v = d[f];
              g.push(v.time), y.push(v.morphTarget === m ? 1 : 0);
            }
            n.push(new Tl(".morphTargetInfluence[" + m + "]", g, y));
          }
          c = p.length * r;
        } else {
          const p = ".bones[" + t[h].name + "]";
          s(Sl, p + ".position", d, "pos", n), s(Ml, p + ".quaternion", d, "rot", n), s(Sl, p + ".scale", d, "scl", n);
        }
    }
    return n.length === 0 ? null : new this(i, c, n, a);
  }
  resetDuration() {
    const e = this.tracks;
    let t = 0;
    for (let s = 0, n = e.length; s !== n; ++s) {
      const i = this.tracks[s];
      t = Math.max(t, i.times[i.times.length - 1]);
    }
    return this.duration = t, this;
  }
  trim() {
    for (let e = 0; e < this.tracks.length; e++)
      this.tracks[e].trim(0, this.duration);
    return this;
  }
  validate() {
    let e = true;
    for (let t = 0; t < this.tracks.length; t++)
      e = e && this.tracks[t].validate();
    return e;
  }
  optimize() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
    return this;
  }
  clone() {
    const e = [];
    for (let s = 0; s < this.tracks.length; s++) e.push(this.tracks[s].clone());
    const t = new this.constructor(this.name, this.duration, e, this.blendMode);
    return t.userData = JSON.parse(JSON.stringify(this.userData)), t;
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
}
function WN(o) {
  switch (o.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return Tl;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return Sl;
    case "color":
      return M_;
    case "quaternion":
      return Ml;
    case "bool":
    case "boolean":
      return Ul;
    case "string":
      return Ol;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + o);
}
function HN(o) {
  if (o.type === void 0)
    throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  const e = WN(o.type);
  if (o.times === void 0) {
    const t = [], s = [];
    __(o.keys, t, s, "value"), o.times = t, o.values = s;
  }
  return e.parse !== void 0 ? e.parse(o) : new e(o.name, o.times, o.values, o.interpolation);
}
const to = {
  enabled: false,
  files: {},
  add: function(o, e) {
    this.enabled !== false && (ob(o) || (this.files[o] = e));
  },
  get: function(o) {
    if (this.enabled !== false && !ob(o)) return this.files[o];
  },
  remove: function(o) {
    delete this.files[o];
  },
  clear: function() {
    this.files = {};
  }
};
function ob(o) {
  try {
    const e = o.slice(o.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return false;
  }
}
class qN {
  constructor(e, t, s) {
    const n = this;
    let i = false, r = 0, a = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = s, this._abortController = null, this.itemStart = function(u) {
      a++, i === false && n.onStart !== void 0 && n.onStart(u, r, a), i = true;
    }, this.itemEnd = function(u) {
      r++, n.onProgress !== void 0 && n.onProgress(u, r, a), r === a && (i = false, n.onLoad !== void 0 && n.onLoad());
    }, this.itemError = function(u) {
      n.onError !== void 0 && n.onError(u);
    }, this.resolveURL = function(u) {
      return c ? c(u) : u;
    }, this.setURLModifier = function(u) {
      return c = u, this;
    }, this.addHandler = function(u, h) {
      return l.push(u, h), this;
    }, this.removeHandler = function(u) {
      const h = l.indexOf(u);
      return h !== -1 && l.splice(h, 2), this;
    }, this.getHandler = function(u) {
      for (let h = 0, d = l.length; h < d; h += 2) {
        const p = l[h], f = l[h + 1];
        if (p.global && (p.lastIndex = 0), p.test(u)) return f;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
}
const jN = new qN();
class Vl {
  constructor(e) {
    this.manager = e !== void 0 ? e : jN, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(
      new CustomEvent("observe", { detail: this })
    );
  }
  load() {
  }
  loadAsync(e, t) {
    const s = this;
    return new Promise(function(n, i) {
      s.load(e, n, t, i);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  abort() {
    return this;
  }
}
Vl.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Hr = {};
class XN extends Error {
  constructor(e, t) {
    super(e), this.response = t;
  }
}
class S_ extends Vl {
  constructor(e) {
    super(e), this.mimeType = "", this.responseType = "", this._abortController = new AbortController();
  }
  load(e, t, s, n) {
    e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const i = to.get(`file:${e}`);
    if (i !== void 0) {
      this.manager.itemStart(e), setTimeout(() => {
        t && t(i), this.manager.itemEnd(e);
      }, 0);
      return;
    }
    if (Hr[e] !== void 0) {
      Hr[e].push({ onLoad: t, onProgress: s, onError: n });
      return;
    }
    Hr[e] = [], Hr[e].push({ onLoad: t, onProgress: s, onError: n });
    const r = new Request(e, {
      headers: new Headers(this.requestHeader),
      credentials: this.withCredentials ? "include" : "same-origin",
      signal: typeof AbortSignal.any == "function" ? AbortSignal.any([
        this._abortController.signal,
        this.manager.abortController.signal
      ]) : this._abortController.signal
    }), a = this.mimeType, c = this.responseType;
    fetch(r).then((l) => {
      if (l.status === 200 || l.status === 0) {
        if (l.status === 0 && Te("FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || l.body === void 0 || l.body.getReader === void 0)
          return l;
        const u = Hr[e], h = l.body.getReader(), d = l.headers.get("X-File-Size") || l.headers.get("Content-Length"), p = d ? parseInt(d) : 0, f = p !== 0;
        let m = 0;
        const g = new ReadableStream({
          start(y) {
            x();
            function x() {
              h.read().then(
                ({ done: v, value: w }) => {
                  if (v) y.close();
                  else {
                    m += w.byteLength;
                    const S = new ProgressEvent("progress", {
                      lengthComputable: f,
                      loaded: m,
                      total: p
                    });
                    for (let T = 0, M = u.length; T < M; T++) {
                      const b = u[T];
                      b.onProgress && b.onProgress(S);
                    }
                    y.enqueue(w), x();
                  }
                },
                (v) => {
                  y.error(v);
                }
              );
            }
          }
        });
        return new Response(g);
      } else
        throw new XN(
          `fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,
          l
        );
    }).then((l) => {
      switch (c) {
        case "arraybuffer":
          return l.arrayBuffer();
        case "blob":
          return l.blob();
        case "document":
          return l.text().then((u) => new DOMParser().parseFromString(u, a));
        case "json":
          return l.json();
        default:
          if (a === "") return l.text();
          {
            const h = /charset="?([^;"\s]*)"?/i.exec(a), d = h && h[1] ? h[1].toLowerCase() : void 0, p = new TextDecoder(d);
            return l.arrayBuffer().then((f) => p.decode(f));
          }
      }
    }).then((l) => {
      to.add(`file:${e}`, l);
      const u = Hr[e];
      delete Hr[e];
      for (let h = 0, d = u.length; h < d; h++) {
        const p = u[h];
        p.onLoad && p.onLoad(l);
      }
    }).catch((l) => {
      const u = Hr[e];
      if (u === void 0) throw this.manager.itemError(e), l;
      delete Hr[e];
      for (let h = 0, d = u.length; h < d; h++) {
        const p = u[h];
        p.onError && p.onError(l);
      }
      this.manager.itemError(e);
    }).finally(() => {
      this.manager.itemEnd(e);
    }), this.manager.itemStart(e);
  }
  setResponseType(e) {
    return this.responseType = e, this;
  }
  setMimeType(e) {
    return this.mimeType = e, this;
  }
  abort() {
    return this._abortController.abort(), this._abortController = new AbortController(), this;
  }
}
const Ec = /* @__PURE__ */ new WeakMap();
class YN extends Vl {
  constructor(e) {
    super(e);
  }
  load(e, t, s, n) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const i = this, r = to.get(`image:${e}`);
    if (r !== void 0) {
      if (r.complete === true)
        i.manager.itemStart(e), setTimeout(function() {
          t && t(r), i.manager.itemEnd(e);
        }, 0);
      else {
        let h = Ec.get(r);
        h === void 0 && (h = [], Ec.set(r, h)), h.push({ onLoad: t, onError: n });
      }
      return r;
    }
    const a = hf("img");
    function c() {
      u(), t && t(this);
      const h = Ec.get(this) || [];
      for (let d = 0; d < h.length; d++) {
        const p = h[d];
        p.onLoad && p.onLoad(this);
      }
      Ec.delete(this), i.manager.itemEnd(e);
    }
    function l(h) {
      u(), n && n(h), to.remove(`image:${e}`);
      const d = Ec.get(this) || [];
      for (let p = 0; p < d.length; p++) {
        const f = d[p];
        f.onError && f.onError(h);
      }
      Ec.delete(this), i.manager.itemError(e), i.manager.itemEnd(e);
    }
    function u() {
      a.removeEventListener("load", c, false), a.removeEventListener("error", l, false);
    }
    return a.addEventListener("load", c, false), a.addEventListener("error", l, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), to.add(`image:${e}`, a), i.manager.itemStart(e), a.src = e, a;
  }
}
class U1 extends Vl {
  constructor(e) {
    super(e);
  }
  load(e, t, s, n) {
    const i = new hs(), r = new YN(this.manager);
    return r.setCrossOrigin(this.crossOrigin), r.setPath(this.path), r.load(
      e,
      function(a) {
        i.image = a, i.needsUpdate = true, t !== void 0 && t(i);
      },
      s,
      n
    ), i;
  }
}
class ic extends Ht {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Ae(e), this.intensity = t;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
  }
}
const pm = new we();
const ab = new A();
const cb = new A();
class O1 {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new qe(512, 512), this.mapType = Zs, this.map = null, this.mapPass = null, this.matrix = new we(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Zf(), this._frameExtents = new qe(1, 1), this._viewportCount = 1, this._viewports = [new ot(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera, s = this.matrix;
    ab.setFromMatrixPosition(e.matrixWorld), t.position.copy(ab), cb.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(cb), t.updateMatrixWorld(), pm.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(
      pm,
      t.coordinateSystem,
      t.reversedDepth
    ), t.coordinateSystem === xi || t.reversedDepth ? s.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : s.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), s.multiply(pm);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.biasNode = e.biasNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
  }
}
const od = new A();
const ad = new gt();
const rr = new A();
class A_ extends Ht {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new we(), this.projectionMatrix = new we(), this.projectionMatrixInverse = new we(), this.coordinateSystem = jn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(od, ad, rr), rr.x === 1 && rr.y === 1 && rr.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(od, ad, rr.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorld.decompose(od, ad, rr), rr.x === 1 && rr.y === 1 && rr.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(od, ad, rr.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const So = new A();
const lb = new qe();
const ub = new qe();
class yn extends A_ {
  constructor(e = 50, t = 1, s = 0.1, n = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = s, this.far = n, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = wl * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(Du * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return wl * 2 * Math.atan(Math.tan(Du * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, s) {
    So.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(So.x, So.y).multiplyScalar(-e / So.z), So.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), s.set(So.x, So.y).multiplyScalar(-e / So.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, lb, ub), t.subVectors(ub, lb);
  }
  setViewOffset(e, t, s, n, i, r) {
    this.aspect = e / t, this.view === null && (this.view = {
      enabled: true,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = s, this.view.offsetY = n, this.view.width = i, this.view.height = r, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Du * 0.5 * this.fov) / this.zoom, s = 2 * t, n = this.aspect * s, i = -0.5 * n;
    const r = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = r.fullWidth, l = r.fullHeight;
      i += r.offsetX * n / c, t -= r.offsetY * s / l, n *= r.width / c, s *= r.height / l;
    }
    const a = this.filmOffset;
    a !== 0 && (i += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(
      i,
      i + n,
      t,
      t - s,
      e,
      this.far,
      this.coordinateSystem,
      this.reversedDepth
    ), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class KN extends O1 {
  constructor() {
    super(new yn(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1, this.aspect = 1;
  }
  updateMatrices(e) {
    const t = this.camera, s = wl * 2 * e.angle * this.focus, n = this.mapSize.width / this.mapSize.height * this.aspect, i = e.distance || t.far;
    (s !== t.fov || n !== t.aspect || i !== t.far) && (t.fov = s, t.aspect = n, t.far = i, t.updateProjectionMatrix()), super.updateMatrices(e);
  }
  copy(e) {
    return super.copy(e), this.focus = e.focus, this;
  }
}
class s0 extends ic {
  constructor(e, t, s = 0, n = Math.PI / 3, i = 0, r = 2) {
    super(e, t), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(Ht.DEFAULT_UP), this.updateMatrix(), this.target = new Ht(), this.distance = s, this.angle = n, this.penumbra = i, this.decay = r, this.map = null, this.shadow = new KN();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(e) {
    this.intensity = e / Math.PI;
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.map = e.map, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.angle = this.angle, t.object.decay = this.decay, t.object.penumbra = this.penumbra, t.object.target = this.target.uuid, this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid), t.object.shadow = this.shadow.toJSON(), t;
  }
}
class ZN extends O1 {
  constructor() {
    super(new yn(90, 1, 0.5, 500)), this.isPointLightShadow = true;
  }
}
class Rn extends ic {
  constructor(e, t, s = 0, n = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = s, this.decay = n, this.shadow = new ZN();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.decay = this.decay, t.object.shadow = this.shadow.toJSON(), t;
  }
}
class Gl extends A_ {
  constructor(e = -1, t = 1, s = 1, n = -1, i = 0.1, r = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = s, this.bottom = n, this.near = i, this.far = r, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, s, n, i, r) {
    this.view === null && (this.view = {
      enabled: true,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = s, this.view.offsetY = n, this.view.width = i, this.view.height = r, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), s = (this.right + this.left) / 2, n = (this.top + this.bottom) / 2;
    let i = s - e, r = s + e, a = n + t, c = n - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      i += l * this.view.offsetX, r = i + l * this.view.width, a -= u * this.view.offsetY, c = a - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(
      i,
      r,
      a,
      c,
      this.near,
      this.far,
      this.coordinateSystem,
      this.reversedDepth
    ), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class QN extends O1 {
  constructor() {
    super(new Gl(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}
class mf extends ic {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Ht.DEFAULT_UP), this.updateMatrix(), this.target = new Ht(), this.shadow = new QN();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
  }
}
class Uu {
  static extractUrlBase(e) {
    const t = e.lastIndexOf("/");
    return t === -1 ? "./" : e.slice(0, t + 1);
  }
  static resolveURL(e, t) {
    return typeof e != "string" || e === "" ? "" : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
  }
}
const fm = /* @__PURE__ */ new WeakMap();
class n5 extends Vl {
  constructor(e) {
    super(e), this.isImageBitmapLoader = true, typeof createImageBitmap > "u" && Te("ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && Te("ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" }, this._abortController = new AbortController();
  }
  setOptions(e) {
    return this.options = e, this;
  }
  load(e, t, s, n) {
    e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const i = this, r = to.get(`image-bitmap:${e}`);
    if (r !== void 0) {
      if (i.manager.itemStart(e), r.then) {
        r.then((l) => {
          fm.has(r) === true ? (n && n(fm.get(r)), i.manager.itemError(e), i.manager.itemEnd(e)) : (t && t(l), i.manager.itemEnd(e));
        });
        return;
      }
      setTimeout(function() {
        t && t(r), i.manager.itemEnd(e);
      }, 0);
      return;
    }
    const a = {};
    a.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", a.headers = this.requestHeader, a.signal = typeof AbortSignal.any == "function" ? AbortSignal.any([
      this._abortController.signal,
      this.manager.abortController.signal
    ]) : this._abortController.signal;
    const c = fetch(e, a).then(function(l) {
      return l.blob();
    }).then(function(l) {
      return createImageBitmap(
        l,
        Object.assign(i.options, { colorSpaceConversion: "none" })
      );
    }).then(function(l) {
      to.add(`image-bitmap:${e}`, l), t && t(l), i.manager.itemEnd(e);
    }).catch(function(l) {
      n && n(l), fm.set(c, l), to.remove(`image-bitmap:${e}`), i.manager.itemError(e), i.manager.itemEnd(e);
    });
    to.add(`image-bitmap:${e}`, c), i.manager.itemStart(e);
  }
  abort() {
    return this._abortController.abort(), this._abortController = new AbortController(), this;
  }
}
const Bc = -90;
const Fc = 1;
class i5 extends Ht {
  constructor(e, t, s) {
    super(), this.type = "CubeCamera", this.renderTarget = s, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const n = new yn(Bc, Fc, e, t);
    n.layers = this.layers, this.add(n);
    const i = new yn(Bc, Fc, e, t);
    i.layers = this.layers, this.add(i);
    const r = new yn(Bc, Fc, e, t);
    r.layers = this.layers, this.add(r);
    const a = new yn(Bc, Fc, e, t);
    a.layers = this.layers, this.add(a);
    const c = new yn(Bc, Fc, e, t);
    c.layers = this.layers, this.add(c);
    const l = new yn(Bc, Fc, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [s, n, i, r, a, c] = t;
    for (const l of t) this.remove(l);
    if (e === jn)
      s.up.set(0, 1, 0), s.lookAt(1, 0, 0), n.up.set(0, 1, 0), n.lookAt(-1, 0, 0), i.up.set(0, 0, -1), i.lookAt(0, 1, 0), r.up.set(0, 0, 1), r.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === xi)
      s.up.set(0, -1, 0), s.lookAt(-1, 0, 0), n.up.set(0, -1, 0), n.lookAt(1, 0, 0), i.up.set(0, 0, 1), i.lookAt(0, 1, 0), r.up.set(0, 0, -1), r.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error(
        "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e
      );
    for (const l of t) this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: s, activeMipmapLevel: n } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [i, r, a, c, l, u] = this.children, h = e.getRenderTarget(), d = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), f = e.xr.enabled;
    e.xr.enabled = false;
    const m = s.texture.generateMipmaps;
    s.texture.generateMipmaps = false;
    let g = false;
    e.isWebGLRenderer === true ? g = e.state.buffers.depth.getReversed() : g = e.reversedDepthBuffer, e.setRenderTarget(s, 0, n), g && e.autoClear === false && e.clearDepth(), e.render(t, i), e.setRenderTarget(s, 1, n), g && e.autoClear === false && e.clearDepth(), e.render(t, r), e.setRenderTarget(s, 2, n), g && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(s, 3, n), g && e.autoClear === false && e.clearDepth(), e.render(t, c), e.setRenderTarget(s, 4, n), g && e.autoClear === false && e.clearDepth(), e.render(t, l), s.texture.generateMipmaps = m, e.setRenderTarget(s, 5, n), g && e.autoClear === false && e.clearDepth(), e.render(t, u), e.setRenderTarget(h, d, p), e.xr.enabled = f, s.texture.needsPMREMUpdate = true;
  }
}
const V1 = "\\[\\]\\.:\\/";
const a5 = new RegExp("[" + V1 + "]", "g");
const G1 = "[^" + V1 + "]";
const c5 = "[^" + V1.replace("\\.", "") + "]";
const l5 = /((?:WC+[\/:])*)/.source.replace("WC", G1);
const u5 = /(WCOD+)?/.source.replace("WCOD", c5);
const h5 = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", G1);
const d5 = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", G1);
const p5 = new RegExp("^" + l5 + u5 + h5 + d5 + "$");
const f5 = ["material", "materials", "bones", "map"];
class m5 {
  constructor(e, t, s) {
    const n = s || Rt.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, n);
  }
  getValue(e, t) {
    this.bind();
    const s = this._targetGroup.nCachedObjects_, n = this._bindings[s];
    n !== void 0 && n.getValue(e, t);
  }
  setValue(e, t) {
    const s = this._bindings;
    for (let n = this._targetGroup.nCachedObjects_, i = s.length; n !== i; ++n)
      s[n].setValue(e, t);
  }
  bind() {
    const e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, s = e.length; t !== s; ++t)
      e[t].bind();
  }
  unbind() {
    const e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, s = e.length; t !== s; ++t)
      e[t].unbind();
  }
}
class Rt {
  constructor(e, t, s) {
    this.path = t, this.parsedPath = s || Rt.parseTrackName(t), this.node = Rt.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(e, t, s) {
    return e && e.isAnimationObjectGroup ? new Rt.Composite(e, t, s) : new Rt(e, t, s);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(a5, "");
  }
  static parseTrackName(e) {
    const t = p5.exec(e);
    if (t === null)
      throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    const s = {
      nodeName: t[2],
      objectName: t[3],
      objectIndex: t[4],
      propertyName: t[5],
      propertyIndex: t[6]
    }, n = s.nodeName && s.nodeName.lastIndexOf(".");
    if (n !== void 0 && n !== -1) {
      const i = s.nodeName.substring(n + 1);
      f5.indexOf(i) !== -1 && (s.nodeName = s.nodeName.substring(0, n), s.objectName = i);
    }
    if (s.propertyName === null || s.propertyName.length === 0)
      throw new Error(
        "PropertyBinding: can not parse propertyName from trackName: " + e
      );
    return s;
  }
  static findNode(e, t) {
    if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid)
      return e;
    if (e.skeleton) {
      const s = e.skeleton.getBoneByName(t);
      if (s !== void 0) return s;
    }
    if (e.children) {
      const s = function(i) {
        for (let r = 0; r < i.length; r++) {
          const a = i[r];
          if (a.name === t || a.uuid === t) return a;
          const c = s(a.children);
          if (c) return c;
        }
        return null;
      }, n = s(e.children);
      if (n) return n;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e, t) {
    e[t] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, t) {
    const s = this.resolvedProperty;
    for (let n = 0, i = s.length; n !== i; ++n) e[t++] = s[n];
  }
  _getValue_arrayElement(e, t) {
    e[t] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, t) {
    this.resolvedProperty.toArray(e, t);
  }
  _setValue_direct(e, t) {
    this.targetObject[this.propertyName] = e[t];
  }
  _setValue_direct_setNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(e, t) {
    const s = this.resolvedProperty;
    for (let n = 0, i = s.length; n !== i; ++n) s[n] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    const s = this.resolvedProperty;
    for (let n = 0, i = s.length; n !== i; ++n) s[n] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    const s = this.resolvedProperty;
    for (let n = 0, i = s.length; n !== i; ++n) s[n] = e[t++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t];
  }
  _setValue_arrayElement_setNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(e, t) {
    this.resolvedProperty.fromArray(e, t);
  }
  _setValue_fromArray_setNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(e, t) {
    this.bind(), this.getValue(e, t);
  }
  _setValue_unbound(e, t) {
    this.bind(), this.setValue(e, t);
  }
  bind() {
    let e = this.node;
    const t = this.parsedPath, s = t.objectName, n = t.propertyName;
    let i = t.propertyIndex;
    if (e || (e = Rt.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
      Te("PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (s) {
      let l = t.objectIndex;
      switch (s) {
        case "materials":
          if (!e.material) {
            ge(
              "PropertyBinding: Can not bind to material as node does not have a material.",
              this
            );
            return;
          }
          if (!e.material.materials) {
            ge(
              "PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
              this
            );
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            ge(
              "PropertyBinding: Can not bind to bones as node does not have a skeleton.",
              this
            );
            return;
          }
          e = e.skeleton.bones;
          for (let u = 0; u < e.length; u++)
            if (e[u].name === l) {
              l = u;
              break;
            }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            ge(
              "PropertyBinding: Can not bind to material as node does not have a material.",
              this
            );
            return;
          }
          if (!e.material.map) {
            ge(
              "PropertyBinding: Can not bind to material.map as node.material does not have a map.",
              this
            );
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[s] === void 0) {
            ge(
              "PropertyBinding: Can not bind to objectName of node undefined.",
              this
            );
            return;
          }
          e = e[s];
      }
      if (l !== void 0) {
        if (e[l] === void 0) {
          ge(
            "PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
            this,
            e
          );
          return;
        }
        e = e[l];
      }
    }
    const r = e[n];
    if (r === void 0) {
      const l = t.nodeName;
      ge(
        "PropertyBinding: Trying to update property for track: " + l + "." + n + " but it wasn't found.",
        e
      );
      return;
    }
    let a = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? a = this.Versioning.NeedsUpdate : e.isObject3D === true && (a = this.Versioning.MatrixWorldNeedsUpdate);
    let c = this.BindingType.Direct;
    if (i !== void 0) {
      if (n === "morphTargetInfluences") {
        if (!e.geometry) {
          ge(
            "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
            this
          );
          return;
        }
        if (!e.geometry.morphAttributes) {
          ge(
            "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
            this
          );
          return;
        }
        e.morphTargetDictionary[i] !== void 0 && (i = e.morphTargetDictionary[i]);
      }
      c = this.BindingType.ArrayElement, this.resolvedProperty = r, this.propertyIndex = i;
    } else
      r.fromArray !== void 0 && r.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = r) : Array.isArray(r) ? (c = this.BindingType.EntireArray, this.resolvedProperty = r) : this.propertyName = n;
    this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][a];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
}
Rt.Composite = m5;
Rt.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
};
Rt.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
};
Rt.prototype.GetterByBindingType = [
  Rt.prototype._getValue_direct,
  Rt.prototype._getValue_array,
  Rt.prototype._getValue_arrayElement,
  Rt.prototype._getValue_toArray
];
Rt.prototype.SetterByBindingTypeAndVersioning = [
  [
    Rt.prototype._setValue_direct,
    Rt.prototype._setValue_direct_setNeedsUpdate,
    Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate
  ],
  [
    Rt.prototype._setValue_array,
    Rt.prototype._setValue_array_setNeedsUpdate,
    Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate
  ],
  [
    Rt.prototype._setValue_arrayElement,
    Rt.prototype._setValue_arrayElement_setNeedsUpdate,
    Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
  ],
  [
    Rt.prototype._setValue_fromArray,
    Rt.prototype._setValue_fromArray_setNeedsUpdate,
    Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
  ]
];
const y5 = new Float32Array(1);
class x5 extends F1 {
  constructor(e, t, s = 1) {
    super(e, t), this.isInstancedInterleavedBuffer = true, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  clone(e) {
    const t = super.clone(e);
    return t.meshPerAttribute = this.meshPerAttribute, t;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.isInstancedInterleavedBuffer = true, t.meshPerAttribute = this.meshPerAttribute, t;
  }
}
class i0 {
  static {
    i0.prototype.isMatrix2 = true;
  }
  constructor(e, t, s, n) {
    this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, s, n);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e, t = 0) {
    for (let s = 0; s < 4; s++) this.elements[s] = e[s + t];
    return this;
  }
  set(e, t, s, n) {
    const i = this.elements;
    return i[0] = e, i[2] = t, i[1] = s, i[3] = n, this;
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(
  new CustomEvent("register", { detail: { revision: fh } })
);
typeof window < "u" && (window.__THREE__ ? Te("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = fh);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const _5 = new Ws();
_5.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const T5 = new Ws();
T5.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const M5 = [
  "alphaMap",
  "alphaTest",
  "anisotropy",
  "anisotropyMap",
  "anisotropyRotation",
  "aoMap",
  "aoMapIntensity",
  "attenuationColor",
  "attenuationDistance",
  "bumpMap",
  "clearcoat",
  "clearcoatMap",
  "clearcoatNormalMap",
  "clearcoatNormalScale",
  "clearcoatRoughness",
  "color",
  "dispersion",
  "displacementMap",
  "emissive",
  "emissiveIntensity",
  "emissiveMap",
  "envMap",
  "envMapIntensity",
  "gradientMap",
  "ior",
  "iridescence",
  "iridescenceIOR",
  "iridescenceMap",
  "iridescenceThicknessMap",
  "lightMap",
  "lightMapIntensity",
  "map",
  "matcap",
  "metalness",
  "metalnessMap",
  "normalMap",
  "normalScale",
  "opacity",
  "roughness",
  "roughnessMap",
  "sheen",
  "sheenColor",
  "sheenColorMap",
  "sheenRoughnessMap",
  "shininess",
  "specular",
  "specularColor",
  "specularColorMap",
  "specularIntensity",
  "specularIntensityMap",
  "specularMap",
  "thickness",
  "transmission",
  "transmissionMap"
];
const mm = /* @__PURE__ */ new WeakMap();
const db = /* @__PURE__ */ new WeakMap();
const pb = /* @__PURE__ */ new WeakMap();
class S5 {
  constructor(e) {
    this.renderObjects = /* @__PURE__ */ new WeakMap(), this.hasNode = this.containsNode(e), this.hasAnimation = e.object.isSkinnedMesh === true, this.refreshUniforms = M5, this.renderId = 0;
  }
  firstInitialization(e) {
    return this.renderObjects.has(e) === false ? (this.getRenderObjectData(e), true) : false;
  }
  needsVelocity(e) {
    const t = e.getMRT();
    return t !== null && t.has("velocity");
  }
  getRenderObjectData(e) {
    let t = this.renderObjects.get(e);
    if (t === void 0) {
      const { geometry: s, object: n } = e;
      if (t = { geometryId: s.id, worldMatrix: n.matrixWorld.clone() }, n.center && (t.center = n.center.clone()), n.morphTargetInfluences && (t.morphTargetInfluences = n.morphTargetInfluences.slice()), e.bundle !== null && (t.version = e.bundle.version), e.material.transmission > 0) {
        const { width: i, height: r } = e.context;
        t.bufferWidth = i, t.bufferHeight = r;
      }
      t.lights = this.getLightsData(e.lightsNode.getLights()), this.renderObjects.set(e, t);
    }
    return t;
  }
  getAttributesData(e) {
    const t = {};
    for (const s in e) {
      const n = e[s];
      t[s] = { id: n.id, version: n.version };
    }
    return t;
  }
  containsNode(e) {
    const t = e.material;
    for (const s in t) if (t[s] && t[s].isNode) return true;
    return !!(e.context.modelViewMatrix || e.context.modelNormalViewMatrix || e.context.getAO || e.context.getShadow);
  }
  getGeometryData(e) {
    let t = pb.get(e);
    return t === void 0 && (t = {
      _renderId: -1,
      _equal: false,
      attributes: this.getAttributesData(e.attributes),
      indexId: e.index ? e.index.id : null,
      indexVersion: e.index ? e.index.version : null,
      drawRange: { start: e.drawRange.start, count: e.drawRange.count }
    }, pb.set(e, t)), t;
  }
  getMaterialData(e) {
    let t = db.get(e);
    if (t === void 0) {
      t = { _renderId: -1, _equal: false };
      for (const s of this.refreshUniforms) {
        const n = e[s];
        n != null && (typeof n == "object" && n.clone !== void 0 ? n.isTexture === true ? t[s] = { id: n.id, version: n.version } : t[s] = n.clone() : t[s] = n);
      }
      db.set(e, t);
    }
    return t;
  }
  equals(e, t, s) {
    const { object: n, material: i, geometry: r } = e, a = this.getRenderObjectData(e);
    if (a.worldMatrix.equals(n.matrixWorld) !== true)
      return a.worldMatrix.copy(n.matrixWorld), false;
    const c = this.getMaterialData(e.material);
    if (c._renderId !== s) {
      c._renderId = s;
      for (const u in c) {
        const h = c[u], d = i[u];
        if (u !== "_renderId" && u !== "_equal") {
          if (h.equals !== void 0) {
            if (h.equals(d) === false) return h.copy(d), c._equal = false, false;
          } else if (d.isTexture === true) {
            if (h.id !== d.id || h.version !== d.version)
              return h.id = d.id, h.version = d.version, c._equal = false, false;
          } else if (h !== d) return c[u] = d, c._equal = false, false;
        }
      }
      if (c.transmission > 0) {
        const { width: u, height: h } = e.context;
        if (a.bufferWidth !== u || a.bufferHeight !== h)
          return a.bufferWidth = u, a.bufferHeight = h, c._equal = false, false;
      }
      c._equal = true;
    } else if (c._equal === false) return false;
    if (a.geometryId !== r.id) return a.geometryId = r.id, false;
    const l = this.getGeometryData(e.geometry);
    if (l._renderId !== s) {
      l._renderId = s;
      const u = r.attributes, h = l.attributes;
      let d = 0, p = 0;
      for (const v in u) d++;
      for (const v in h) {
        p++;
        const w = h[v], S = u[v];
        if (S === void 0) return delete h[v], l._equal = false, false;
        if (w.id !== S.id || w.version !== S.version)
          return w.id = S.id, w.version = S.version, l._equal = false, false;
      }
      if (p !== d)
        return l.attributes = this.getAttributesData(u), l._equal = false, false;
      const f = r.index, m = l.indexId, g = l.indexVersion, y = f ? f.id : null, x = f ? f.version : null;
      if (m !== y || g !== x)
        return l.indexId = y, l.indexVersion = x, l._equal = false, false;
      if (l.drawRange.start !== r.drawRange.start || l.drawRange.count !== r.drawRange.count)
        return l.drawRange.start = r.drawRange.start, l.drawRange.count = r.drawRange.count, l._equal = false, false;
      l._equal = true;
    } else if (l._equal === false) return false;
    if (a.morphTargetInfluences) {
      let u = false;
      for (let h = 0; h < a.morphTargetInfluences.length; h++)
        a.morphTargetInfluences[h] !== n.morphTargetInfluences[h] && (a.morphTargetInfluences[h] = n.morphTargetInfluences[h], u = true);
      if (u) return false;
    }
    if (a.lights) {
      for (let u = 0; u < t.length; u++)
        if (a.lights[u].map !== t[u].map) return false;
    }
    return a.center && a.center.equals(n.center) === false ? (a.center.copy(n.center), true) : (e.bundle !== null && (a.version = e.bundle.version), true);
  }
  getLightsData(e) {
    const t = [];
    for (const s of e)
      s.isSpotLight === true && s.map !== null && t.push({ map: s.map.version });
    return t;
  }
  getLights(e, t) {
    if (mm.has(e)) {
      const n = mm.get(e);
      if (n.renderId === t) return n.lightsData;
    }
    const s = this.getLightsData(e.getLights());
    return mm.set(e, { renderId: t, lightsData: s }), s;
  }
  needsRefresh(e, t) {
    if (this.hasNode || this.hasAnimation || this.firstInitialization(e) || this.needsVelocity(t.renderer))
      return true;
    const { renderId: s } = t;
    if (this.renderId !== s) return this.renderId = s, true;
    const n = e.object.static === true, i = e.bundle !== null && e.bundle.static === true && this.getRenderObjectData(e).version === e.bundle.version;
    if (n || i) return false;
    const r = this.getLights(e.lightsNode, s);
    return this.equals(e, r, s) !== true;
  }
}
const v5 = [
  /^StackTrace\.js$/,
  /^TSLCore\.js$/,
  /^.*Node\.js$/,
  /^three\.webgpu.*\.js$/
];
function A5(o) {
  const e = /(?:at\s+(.+?)\s+\()?(?:(.+?)@)?([^@\s()]+):(\d+):(\d+)/;
  return o.split(
    `
`
  ).map((t) => {
    const s = t.match(e);
    if (!s) return null;
    const n = s[1] || s[2] || "", i = s[3].split("?")[0], r = parseInt(s[4], 10), a = parseInt(s[5], 10), c = i.split("/").pop();
    return { fn: n, file: c, line: r, column: a };
  }).filter((t) => t && !v5.some((s) => s.test(t.file)));
}
class os {
  constructor(e = null) {
    this.isStackTrace = true, this.stack = A5(e || new Error().stack);
  }
  getLocation() {
    if (this.stack.length === 0) return "[Unknown location]";
    const e = this.stack[0], t = e.fn;
    return `${t ? `"${t}()" at ` : ""}"${e.file}:${e.line}"`;
  }
  getError(e) {
    if (this.stack.length === 0) return e;
    const t = this.stack.map((s) => {
      const n = `${s.file}:${s.line}:${s.column}`;
      return s.fn ? `    at ${s.fn} (${n})` : `    at ${n}`;
    }).join(`
`);
    return `${e}
${t}`;
  }
}
function $1(o, e = 0) {
  let t = 3735928559 ^ e, s = 1103547991 ^ e;
  if (Array.isArray(o))
    for (let n = 0, i; n < o.length; n++)
      i = o[n], t = Math.imul(t ^ i, 2654435761), s = Math.imul(s ^ i, 1597334677);
  else
    for (let n = 0, i; n < o.length; n++)
      i = o.charCodeAt(n), t = Math.imul(t ^ i, 2654435761), s = Math.imul(s ^ i, 1597334677);
  return t = Math.imul(t ^ t >>> 16, 2246822507), t ^= Math.imul(s ^ s >>> 13, 3266489909), s = Math.imul(s ^ s >>> 16, 2246822507), s ^= Math.imul(t ^ t >>> 13, 3266489909), 4294967296 * (2097151 & s) + (t >>> 0);
}
const $l = (o) => $1(o);
const bh = (o) => $1(o);
const Ou = (...o) => $1(o);
const R5 = /* @__PURE__ */ new Map([
  [1, "float"],
  [2, "vec2"],
  [3, "vec3"],
  [4, "vec4"],
  [9, "mat3"],
  [16, "mat4"]
]);
const fb = /* @__PURE__ */ new WeakMap();
function R_(o) {
  return R5.get(o);
}
function gf(o) {
  if (/[iu]?vec\d/.test(o))
    return o.startsWith("ivec") ? Int32Array : o.startsWith("uvec") ? Uint32Array : Float32Array;
  if (/mat\d/.test(o) || /float/.test(o)) return Float32Array;
  if (/uint/.test(o)) return Uint32Array;
  if (/int/.test(o)) return Int32Array;
  throw new Error(`THREE.NodeUtils: Unsupported type: ${o}`);
}
function N_(o) {
  if (/float|int|uint/.test(o)) return 1;
  if (/vec2/.test(o)) return 2;
  if (/vec3/.test(o)) return 3;
  if (/vec4/.test(o) || /mat2/.test(o)) return 4;
  if (/mat3/.test(o)) return 9;
  if (/mat4/.test(o)) return 16;
  ge(`TSL: Unsupported type: ${o}`, new os());
}
function N5(o) {
  if (/float|int|uint/.test(o)) return 1;
  if (/vec2/.test(o)) return 2;
  if (/vec3/.test(o)) return 3;
  if (/vec4/.test(o) || /mat2/.test(o)) return 4;
  if (/mat3/.test(o)) return 12;
  if (/mat4/.test(o)) return 16;
  ge(`TSL: Unsupported type: ${o}`, new os());
}
function C5(o) {
  if (/float|int|uint/.test(o)) return 4;
  if (/vec2/.test(o)) return 8;
  if (/vec3/.test(o) || /vec4/.test(o)) return 16;
  if (/mat2/.test(o)) return 8;
  if (/mat3/.test(o) || /mat4/.test(o)) return 16;
  ge(`TSL: Unsupported type: ${o}`, new os());
}
function Xo(o) {
  if (o == null) return null;
  const e = typeof o;
  return o.isNode === true ? "node" : e === "number" ? "float" : e === "boolean" ? "bool" : e === "string" ? "string" : e === "function" ? "shader" : o.isVector2 === true ? "vec2" : o.isVector3 === true ? "vec3" : o.isVector4 === true ? "vec4" : o.isMatrix2 === true ? "mat2" : o.isMatrix3 === true ? "mat3" : o.isMatrix4 === true ? "mat4" : o.isColor === true ? "color" : o instanceof ArrayBuffer ? "ArrayBuffer" : null;
}
function W1(o, ...e) {
  const t = o ? o.slice(-4) : void 0;
  return e.length === 1 && (t === "vec2" ? e = [e[0], e[0]] : t === "vec3" ? e = [e[0], e[0], e[0]] : t === "vec4" && (e = [e[0], e[0], e[0], e[0]])), o === "color" ? new Ae(...e) : t === "vec2" ? new qe(...e) : t === "vec3" ? new A(...e) : t === "vec4" ? new ot(...e) : t === "mat2" ? new i0(...e) : t === "mat3" ? new Ws(...e) : t === "mat4" ? new we(...e) : o === "bool" ? e[0] || false : o === "float" || o === "int" || o === "uint" ? e[0] || 0 : o === "string" ? e[0] || "" : o === "ArrayBuffer" ? B5(e[0]) : null;
}
function C_(o) {
  let e = fb.get(o);
  return e === void 0 && (e = {}, fb.set(o, e)), e;
}
function E5(o) {
  let e = "";
  const t = new Uint8Array(o);
  for (let s = 0; s < t.length; s++) e += String.fromCharCode(t[s]);
  return btoa(e);
}
function B5(o) {
  return Uint8Array.from(atob(o), (e) => e.charCodeAt(0)).buffer;
}
const Au = { VERTEX: "vertex", FRAGMENT: "fragment" };
const De = { NONE: "none", FRAME: "frame", RENDER: "render", OBJECT: "object" };
const F5 = {
  BOOLEAN: "bool",
  INTEGER: "int",
  FLOAT: "float",
  VECTOR2: "vec2",
  VECTOR3: "vec3",
  VECTOR4: "vec4",
  MATRIX2: "mat2",
  MATRIX3: "mat3",
  MATRIX4: "mat4"
};
const Qs = {
  READ_ONLY: "readOnly",
  WRITE_ONLY: "writeOnly",
  READ_WRITE: "readWrite"
};
const E_ = ["fragment", "vertex"];
const mp = ["setup", "analyze", "generate"];
const gp = [...E_, "compute"];
const rc = ["x", "y", "z", "w"];
const k5 = { analyze: "setup", generate: "analyze" };
let L5 = 0;
class Be extends Yi {
  static get type() {
    return "Node";
  }
  constructor(e = null) {
    super(), this.nodeType = e, this.updateType = De.NONE, this.updateBeforeType = De.NONE, this.updateAfterType = De.NONE, this.version = 0, this.name = "", this.global = false, this.parents = false, this.isNode = true, this._beforeNodes = null, this._cacheKey = null, this._uuid = null, this._cacheKeyVersion = 0, this.id = L5++, this.stackTrace = null, Be.captureStackTrace === true && (this.stackTrace = new os());
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  get uuid() {
    return this._uuid === null && (this._uuid = Zo.generateUUID()), this._uuid;
  }
  get type() {
    return this.constructor.type;
  }
  onUpdate(e, t) {
    return this.updateType = t, this.update = e.bind(this), this;
  }
  onFrameUpdate(e) {
    return this.onUpdate(e, De.FRAME);
  }
  onRenderUpdate(e) {
    return this.onUpdate(e, De.RENDER);
  }
  onObjectUpdate(e) {
    return this.onUpdate(e, De.OBJECT);
  }
  onReference(e) {
    return this.updateReference = e.bind(this), this;
  }
  updateReference() {
    return this;
  }
  isGlobal() {
    return this.global;
  }
  *getChildren() {
    for (const { childNode: e } of this._getChildren()) yield e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  traverse(e) {
    e(this);
    for (const t of this.getChildren()) t.traverse(e);
  }
  _getChildren(e = /* @__PURE__ */ new Set()) {
    const t = [];
    e.add(this);
    for (const s of Object.getOwnPropertyNames(this)) {
      const n = this[s];
      if (!(s.startsWith("_") === true || e.has(n))) {
        if (Array.isArray(n) === true)
          for (let i = 0; i < n.length; i++) {
            const r = n[i];
            r && r.isNode === true && t.push({ property: s, index: i, childNode: r });
          }
        else if (n && n.isNode === true) t.push({ property: s, childNode: n });
        else if (n && Object.getPrototypeOf(n) === Object.prototype)
          for (const i in n) {
            if (i.startsWith("_") === true) continue;
            const r = n[i];
            r && r.isNode === true && t.push({ property: s, index: i, childNode: r });
          }
      }
    }
    return t;
  }
  getCacheKey(e = false, t = null) {
    if (e = e || this.version !== this._cacheKeyVersion, e === true || this._cacheKey === null) {
      t === null && (t = /* @__PURE__ */ new Set());
      const s = [];
      for (const { property: n, childNode: i } of this._getChildren(t))
        s.push($l(n.slice(0, -4)), i.getCacheKey(e, t));
      this._cacheKey = Ou(bh(s), this.customCacheKey()), this._cacheKeyVersion = this.version;
    }
    return this._cacheKey;
  }
  customCacheKey() {
    return this.id;
  }
  getScope() {
    return this;
  }
  getHash() {
    return String(this.id);
  }
  getUpdateType() {
    return this.updateType;
  }
  getUpdateBeforeType() {
    return this.updateBeforeType;
  }
  getUpdateAfterType() {
    return this.updateAfterType;
  }
  getElementType(e) {
    const t = this.getNodeType(e);
    return e.getElementType(t);
  }
  getMemberType() {
    return "void";
  }
  getNodeType(e, t = null) {
    const s = e.getDataFromNode(this);
    let n;
    return t !== null ? (s.typeFromOutput = s.typeFromOutput || {}, n = s.typeFromOutput[t], n === void 0 && (n = this.generateNodeType(e, t), s.typeFromOutput[t] = n)) : (n = s.type, n === void 0 && (n = this.generateNodeType(e), s.type = n)), n;
  }
  generateNodeType(e, t = null) {
    const s = e.getNodeProperties(this);
    return s.outputNode ? s.outputNode.getNodeType(e, t) : this.nodeType;
  }
  getShared(e) {
    const t = this.getHash(e);
    return e.getNodeFromHash(t) || this;
  }
  getArrayCount() {
    return null;
  }
  setup(e) {
    const t = e.getNodeProperties(this);
    let s = 0;
    for (const n of this.getChildren()) t["node" + s++] = n;
    return t.outputNode || null;
  }
  analyze(e, t = null) {
    const s = e.increaseUsage(this);
    if (this.parents === true) {
      const n = e.getDataFromNode(this, "any");
      n.stages = n.stages || {}, n.stages[e.shaderStage] = n.stages[e.shaderStage] || [], n.stages[e.shaderStage].push(t);
    }
    if (s === 1) {
      const n = e.getNodeProperties(this);
      for (const i of Object.values(n))
        i && i.isNode === true && i.build(e, this);
    }
  }
  generate(e, t) {
    const { outputNode: s } = e.getNodeProperties(this);
    if (s && s.isNode === true) return s.build(e, t);
  }
  updateBefore() {
    Te("Abstract function.");
  }
  updateAfter() {
    Te("Abstract function.");
  }
  update() {
    Te("Abstract function.");
  }
  before(e) {
    return this._beforeNodes === null && (this._beforeNodes = []), this._beforeNodes.push(e), this;
  }
  build(e, t = null) {
    const s = this.getShared(e);
    if (this !== s) return s.build(e, t);
    if (this._beforeNodes !== null) {
      const c = this._beforeNodes;
      this._beforeNodes = null;
      for (const l of c) l.build(e, t);
      this._beforeNodes = c;
    }
    const n = e.getDataFromNode(this);
    n.buildStages = n.buildStages || {}, n.buildStages[e.buildStage] = true;
    const i = k5[e.buildStage];
    if (i && n.buildStages[i] !== true) {
      const c = e.getBuildStage();
      e.setBuildStage(i), this.build(e), e.setBuildStage(c);
    }
    e.addChain(this);
    let r = null;
    const a = e.getBuildStage();
    if (a === "setup") {
      e.addNode(this), this.updateReference(e);
      const c = e.getNodeProperties(this);
      if (c.initialized !== true) {
        c.initialized = true, c.outputNode = this.setup(e) || c.outputNode || null;
        for (const l of Object.values(c))
          if (l && l.isNode === true) {
            if (l.parents === true) {
              const u = e.getNodeProperties(l);
              u.parents = u.parents || [], u.parents.push(this);
            }
            l.build(e);
          }
        e.addSequentialNode(this);
      }
      r = c.outputNode;
    } else if (a === "analyze") this.analyze(e, t);
    else if (a === "generate") {
      if (this.generate.length < 2) {
        const l = this.getNodeType(e), u = e.getDataFromNode(this);
        r = u.snippet, r === void 0 ? u.generated === void 0 ? (u.generated = true, r = this.generate(e) || "", u.snippet = r) : (Te("Node: Recursion detected.", this), r = "/* Recursion detected. */") : u.flowCodes !== void 0 && e.context.nodeBlock !== void 0 && e.addFlowCodeHierarchy(this, e.context.nodeBlock), r = e.format(r, l, t);
      } else r = this.generate(e, t) || "";
      r === "" && t !== null && t !== "void" && t !== "OutputType" && (ge(`TSL: Invalid generated code, expected a "${t}".`), r = e.generateConst(t));
    }
    return e.removeChain(this), r;
  }
  getSerializeChildren() {
    return this._getChildren();
  }
  serialize(e) {
    const t = this.getSerializeChildren(), s = {};
    for (const { property: n, index: i, childNode: r } of t)
      i !== void 0 ? (s[n] === void 0 && (s[n] = Number.isInteger(i) ? [] : {}), s[n][i] = r.toJSON(e.meta).uuid) : s[n] = r.toJSON(e.meta).uuid;
    Object.keys(s).length > 0 && (e.inputNodes = s);
  }
  deserialize(e) {
    if (e.inputNodes !== void 0) {
      const t = e.meta.nodes;
      for (const s in e.inputNodes)
        if (Array.isArray(e.inputNodes[s])) {
          const n = [];
          for (const i of e.inputNodes[s]) n.push(t[i]);
          this[s] = n;
        } else if (typeof e.inputNodes[s] == "object") {
          const n = {};
          for (const i in e.inputNodes[s]) {
            const r = e.inputNodes[s][i];
            n[i] = t[r];
          }
          this[s] = n;
        } else {
          const n = e.inputNodes[s];
          this[s] = t[n];
        }
    }
  }
  toJSON(e) {
    const { uuid: t, type: s } = this, n = e === void 0 || typeof e == "string";
    n && (e = { textures: {}, images: {}, nodes: {} });
    let i = e.nodes[t];
    i === void 0 && (i = {
      uuid: t,
      type: s,
      meta: e,
      metadata: { version: 4.7, type: "Node", generator: "Node.toJSON" }
    }, n !== true && (e.nodes[i.uuid] = i), this.serialize(i), delete i.meta);
    function r(a) {
      const c = [];
      for (const l in a) {
        const u = a[l];
        delete u.metadata, c.push(u);
      }
      return c;
    }
    if (n) {
      const a = r(e.textures), c = r(e.images), l = r(e.nodes);
      a.length > 0 && (i.textures = a), c.length > 0 && (i.images = c), l.length > 0 && (i.nodes = l);
    }
    return i;
  }
}
Be.captureStackTrace = false;
class oc extends Be {
  static get type() {
    return "ArrayElementNode";
  }
  constructor(e, t) {
    super(), this.node = e, this.indexNode = t, this.isArrayElementNode = true;
  }
  generateNodeType(e) {
    return this.node.getElementType(e);
  }
  getMemberType(e, t) {
    return this.node.getMemberType(e, t);
  }
  generate(e) {
    const t = this.indexNode.getNodeType(e), s = this.node.build(e), n = this.indexNode.build(
      e,
      !e.isVector(t) && e.isInteger(t) ? t : "uint"
    );
    return `${s}[ ${n} ]`;
  }
}
class B_ extends Be {
  static get type() {
    return "ConvertNode";
  }
  constructor(e, t) {
    super(), this.node = e, this.convertTo = t;
  }
  generateNodeType(e) {
    const t = this.node.getNodeType(e);
    let s = null;
    for (const n of this.convertTo.split("|"))
      (s === null || e.getTypeLength(t) === e.getTypeLength(n)) && (s = n);
    return s;
  }
  serialize(e) {
    super.serialize(e), e.convertTo = this.convertTo;
  }
  deserialize(e) {
    super.deserialize(e), this.convertTo = e.convertTo;
  }
  generate(e, t) {
    const s = this.node, n = this.getNodeType(e), i = s.build(e, n);
    return e.format(i, n, t);
  }
}
class ns extends Be {
  static get type() {
    return "TempNode";
  }
  constructor(e = null) {
    super(e), this.isTempNode = true;
  }
  hasDependencies(e) {
    return e.getDataFromNode(this).usageCount > 1;
  }
  build(e, t) {
    if (e.getBuildStage() === "generate") {
      const n = e.getVectorType(this.getNodeType(e, t)), i = e.getDataFromNode(this);
      if (i.propertyName !== void 0) return e.format(i.propertyName, n, t);
      if (n !== "void" && t !== "void" && this.hasDependencies(e)) {
        const r = super.build(e, n), a = e.getVarFromNode(this, null, n), c = e.getPropertyName(a);
        return e.addLineFlowCode(`${c} = ${r}`, this), i.snippet = r, i.propertyName = c, e.format(i.propertyName, n, t);
      }
    }
    return super.build(e, t);
  }
}
class P5 extends ns {
  static get type() {
    return "JoinNode";
  }
  constructor(e = [], t = null) {
    super(t), this.nodes = e;
  }
  generateNodeType(e) {
    return this.nodeType !== null ? e.getVectorType(this.nodeType) : e.getTypeFromLength(
      this.nodes.reduce((t, s) => t + e.getTypeLength(s.getNodeType(e)), 0)
    );
  }
  generate(e, t) {
    const s = this.getNodeType(e), n = e.getTypeLength(s), i = this.nodes, r = e.getComponentType(s), a = [];
    let c = 0;
    for (const u of i) {
      if (c >= n) {
        ge(
          `TSL: Length of parameters exceeds maximum length of function '${s}()' type.`,
          this.stackTrace
        );
        break;
      }
      let h = u.getNodeType(e), d = e.getTypeLength(h), p;
      if (c + d > n && (ge(
        `TSL: Length of '${s}()' data exceeds maximum length of output type.`,
        this.stackTrace
      ), d = n - c, h = e.getTypeFromLength(d)), c += d, p = u.build(e, h), e.getComponentType(h) !== r) {
        const m = e.getTypeFromLength(d, r);
        p = e.format(p, h, m);
      }
      a.push(p);
    }
    const l = `${e.getType(s)}( ${a.join(", ")} )`;
    return e.format(l, s, t);
  }
}
const I5 = rc.join("");
class F_ extends Be {
  static get type() {
    return "SplitNode";
  }
  constructor(e, t = "x") {
    super(), this.node = e, this.components = t, this.isSplitNode = true;
  }
  getVectorLength() {
    let e = this.components.length;
    for (const t of this.components) e = Math.max(rc.indexOf(t) + 1, e);
    return e;
  }
  getComponentType(e) {
    return e.getComponentType(this.node.getNodeType(e));
  }
  generateNodeType(e) {
    return e.getTypeFromLength(
      this.components.length,
      this.getComponentType(e)
    );
  }
  getScope() {
    return this.node.getScope();
  }
  generate(e, t) {
    const s = this.node, n = e.getTypeLength(s.getNodeType(e));
    let i = null;
    if (n > 1) {
      let r = null;
      this.getVectorLength() >= n && (r = e.getTypeFromLength(
        this.getVectorLength(),
        this.getComponentType(e)
      ));
      const c = s.build(e, r);
      this.components.length === n && this.components === I5.slice(0, this.components.length) ? i = e.format(c, r, t) : i = e.format(`${c}.${this.components}`, this.getNodeType(e), t);
    } else i = s.build(e, t);
    return i;
  }
  serialize(e) {
    super.serialize(e), e.components = this.components;
  }
  deserialize(e) {
    super.deserialize(e), this.components = e.components;
  }
}
class D5 extends ns {
  static get type() {
    return "SetNode";
  }
  constructor(e, t, s) {
    super(), this.sourceNode = e, this.components = t, this.targetNode = s;
  }
  generateNodeType(e) {
    return this.sourceNode.getNodeType(e);
  }
  generate(e) {
    const { sourceNode: t, components: s, targetNode: n } = this, i = this.getNodeType(e), r = e.getComponentType(n.getNodeType(e)), a = e.getTypeFromLength(s.length, r), c = n.build(e, a), l = t.build(e, i), u = e.getTypeLength(i), h = [];
    for (let d = 0; d < u; d++) {
      const p = rc[d];
      p === s[0] ? (h.push(c), d += s.length - 1) : h.push(l + "." + p);
    }
    return `${e.getType(i)}( ${h.join(", ")} )`;
  }
}
class z5 extends ns {
  static get type() {
    return "FlipNode";
  }
  constructor(e, t) {
    super(), this.sourceNode = e, this.components = t;
  }
  generateNodeType(e) {
    return this.sourceNode.getNodeType(e);
  }
  generate(e) {
    const { components: t, sourceNode: s } = this, n = this.getNodeType(e), i = s.build(e), r = e.getVarFromNode(this), a = e.getPropertyName(r);
    e.addLineFlowCode(a + " = " + i, this);
    const c = e.getTypeLength(n), l = [];
    let u = 0;
    for (let h = 0; h < c; h++) {
      const d = rc[h];
      d === t[u] ? (l.push("1.0 - " + (a + "." + d)), u++) : l.push(a + "." + d);
    }
    return `${e.getType(n)}( ${l.join(", ")} )`;
  }
}
class H1 extends Be {
  static get type() {
    return "InputNode";
  }
  constructor(e, t = null) {
    super(t), this.isInputNode = true, this.value = e, this.precision = null;
  }
  generateNodeType() {
    return this.nodeType === null ? Xo(this.value) : this.nodeType;
  }
  getInputType(e) {
    return this.getNodeType(e);
  }
  setPrecision(e) {
    return this.precision = e, this;
  }
  serialize(e) {
    super.serialize(e), e.value = this.value, this.value && this.value.toArray && (e.value = this.value.toArray()), e.valueType = Xo(this.value), e.nodeType = this.nodeType, e.valueType === "ArrayBuffer" && (e.value = E5(e.value)), e.precision = this.precision;
  }
  deserialize(e) {
    super.deserialize(e), this.nodeType = e.nodeType, this.value = Array.isArray(e.value) ? W1(e.valueType, ...e.value) : e.value, this.precision = e.precision || null, this.value && this.value.fromArray && (this.value = this.value.fromArray(e.value));
  }
  generate() {
    Te("Abstract function.");
  }
}
const mb = /float|u?int/;
class Mi extends H1 {
  static get type() {
    return "ConstNode";
  }
  constructor(e, t = null) {
    super(e, t), this.isConstNode = true;
  }
  generateConst(e) {
    return e.generateConst(this.getNodeType(e), this.value);
  }
  generate(e, t) {
    const s = this.getNodeType(e);
    return mb.test(s) && mb.test(t) ? e.generateConst(t, this.value) : e.format(this.generateConst(e), s, t);
  }
}
class U5 extends Be {
  static get type() {
    return "MemberNode";
  }
  constructor(e, t) {
    super(), this.structNode = e, this.property = t, this.isMemberNode = true;
  }
  hasMember(e) {
    return this.structNode.isMemberNode && this.structNode.hasMember(e) === false ? false : this.structNode.getMemberType(e, this.property) !== "void";
  }
  generateNodeType(e) {
    return this.hasMember(e) === false ? "float" : this.structNode.getMemberType(e, this.property);
  }
  getMemberType(e, t) {
    if (this.hasMember(e) === false) return "float";
    const s = this.getNodeType(e);
    return e.getStructTypeNode(s).getMemberType(e, t);
  }
  generate(e) {
    if (this.hasMember(e) === false) {
      Te(
        `TSL: Member "${this.property}" does not exist in struct.`,
        this.stackTrace
      );
      const s = this.getNodeType(e);
      return e.generateConst(s);
    }
    return this.structNode.build(e) + "." + this.property;
  }
}
let na = null;
const Fg = /* @__PURE__ */ new Map();
function re(o, e) {
  if (Fg.has(o)) {
    Te(`TSL: Redefinition of method chaining '${o}'.`);
    return;
  }
  if (typeof e != "function")
    throw new Error(`THREE.TSL: Node element ${o} is not a function`);
  Fg.set(o, e), o !== "assign" && (Be.prototype[o] = function(...t) {
    return this.isStackNode ? this.addToStack(e(...t)) : e(this, ...t);
  }, Be.prototype[o + "Assign"] = function(...t) {
    return this.isStackNode ? this.assign(t[0], e(...t)) : this.assign(e(this, ...t));
  });
}
const O5 = (o) => o.replace(/r|s/g, "x").replace(/g|t/g, "y").replace(/b|p/g, "z").replace(/a|q/g, "w");
const gb = (o) => O5(o).split("").sort().join("");
Be.prototype.assign = function(...o) {
  if (this.isStackNode !== true)
    return na !== null ? na.assign(this, ...o) : ge(
      "TSL: No stack defined for assign operation. Make sure the assign is inside a Fn().",
      new os()
    ), this;
  {
    const e = Fg.get("assign");
    return this.addToStack(e(...o));
  }
};
Be.prototype.toVarIntent = function() {
  return this;
};
Be.prototype.get = function(o) {
  return new U5(this, o);
};
const Vu = {};
function cd(o, e, t) {
  Vu[o] = Vu[e] = Vu[t] = {
    get() {
      this._cache = this._cache || {};
      let r = this._cache[o];
      return r === void 0 && (r = new F_(this, o), this._cache[o] = r), r;
    },
    set(r) {
      this[o].assign(Ee(r));
    }
  };
  const s = o.toUpperCase(), n = e.toUpperCase(), i = t.toUpperCase();
  Be.prototype["set" + s] = Be.prototype["set" + n] = Be.prototype["set" + i] = function(r) {
    const a = gb(o);
    return new D5(this, a, Ee(r));
  }, Be.prototype["flip" + s] = Be.prototype["flip" + n] = Be.prototype["flip" + i] = function() {
    const r = gb(o);
    return new z5(this, r);
  };
}
const or = ["x", "y", "z", "w"];
const ar = ["r", "g", "b", "a"];
const cr = ["s", "t", "p", "q"];
for (let o = 0; o < 4; o++) {
  let e = or[o], t = ar[o], s = cr[o];
  cd(e, t, s);
  for (let n = 0; n < 4; n++) {
    e = or[o] + or[n], t = ar[o] + ar[n], s = cr[o] + cr[n], cd(e, t, s);
    for (let i = 0; i < 4; i++) {
      e = or[o] + or[n] + or[i], t = ar[o] + ar[n] + ar[i], s = cr[o] + cr[n] + cr[i], cd(e, t, s);
      for (let r = 0; r < 4; r++)
        e = or[o] + or[n] + or[i] + or[r], t = ar[o] + ar[n] + ar[i] + ar[r], s = cr[o] + cr[n] + cr[i] + cr[r], cd(e, t, s);
    }
  }
}
for (let o = 0; o < 32; o++)
  Vu[o] = {
    get() {
      this._cache = this._cache || {};
      let e = this._cache[o];
      return e === void 0 && (e = new oc(this, new Mi(o, "uint")), this._cache[o] = e), e;
    },
    set(e) {
      this[o].assign(Ee(e));
    }
  };
Object.defineProperties(Be.prototype, Vu);
const yb = /* @__PURE__ */ new WeakMap();
const V5 = function(o, e = null) {
  const t = Xo(o);
  return t === "node" ? o : e === null && (t === "float" || t === "boolean") || t && t !== "shader" && t !== "string" ? Ee(kg(o, e)) : t === "shader" ? o.isFn ? o : j(o) : o;
};
const G5 = function(o, e = null) {
  for (const t in o) o[t] = Ee(o[t], e);
  return o;
};
const $5 = function(o, e = null) {
  const t = o.length;
  for (let s = 0; s < t; s++) o[s] = Ee(o[s], e);
  return o;
};
const k_ = function(o, e = null, t = null, s = null) {
  function n(u) {
    return s !== null ? (u = Ee(Object.assign(u, s)), s.intent === true && (u = u.toVarIntent())) : u = Ee(u), u;
  }
  let i, r = e, a, c;
  function l(u) {
    let h;
    return r ? h = /[a-z]/i.test(r) ? r + "()" : r : h = o.type, a !== void 0 && u.length < a ? (ge(
      `TSL: "${h}" parameter length is less than minimum required.`,
      new os()
    ), u.concat(new Array(a - u.length).fill(0))) : c !== void 0 && u.length > c ? (ge(`TSL: "${h}" parameter length exceeds limit.`, new os()), u.slice(0, c)) : u;
  }
  return e === null ? i = (...u) => n(new o(...Ya(l(u)))) : t !== null ? (t = Ee(t), i = (...u) => n(new o(e, ...Ya(l(u)), t))) : i = (...u) => n(new o(e, ...Ya(l(u)))), i.setParameterLength = (...u) => (u.length === 1 ? a = c = u[0] : u.length === 2 && ([a, c] = u), i), i.setName = (u) => (r = u, i), i;
};
const W5 = function(o, ...e) {
  return new o(...Ya(e));
};
class H5 extends Be {
  constructor(e, t) {
    super(), this.shaderNode = e, this.rawInputs = t, this.isShaderCallNodeInternal = true;
  }
  generateNodeType(e) {
    return this.shaderNode.nodeType || this.getOutputNode(e).getNodeType(e);
  }
  getElementType(e) {
    return this.getOutputNode(e).getElementType(e);
  }
  getMemberType(e, t) {
    return this.getOutputNode(e).getMemberType(e, t);
  }
  call(e) {
    const { shaderNode: t, rawInputs: s } = this, n = e.getNodeProperties(t), i = e.getClosestSubBuild(t.subBuilds) || "", r = i || "default";
    if (n[r]) return n[r];
    const a = e.subBuildFn, c = e.fnCall;
    e.subBuildFn = i, e.fnCall = this;
    let l = null;
    if (t.layout) {
      let u = yb.get(e.constructor);
      u === void 0 && (u = /* @__PURE__ */ new WeakMap(), yb.set(e.constructor, u));
      let h = u.get(t);
      h === void 0 && (h = Ee(e.buildFunctionNode(t)), u.set(t, h)), e.addInclude(h);
      const d = s ? q5(s) : null;
      l = Ee(h.call(d));
    } else {
      const u = new Proxy(e, {
        get: (m, g, y) => {
          let x;
          return Symbol.iterator === g ? x = function* () {
            yield void 0;
          } : x = Reflect.get(m, g, y), x;
        }
      }), h = s ? j5(s) : null, d = Array.isArray(s) ? s.length > 0 : s !== null, p = t.jsFunc, f = d || p.length > 1 ? p(h, u) : p(u);
      l = Ee(f);
    }
    return e.subBuildFn = a, e.fnCall = c, t.once && (n[r] = l), l;
  }
  setupOutput(e) {
    return e.addStack(), e.stack.outputNode = this.call(e), e.removeStack();
  }
  getOutputNode(e) {
    const t = e.getNodeProperties(this), s = e.getSubBuildOutput(this);
    return t[s] = t[s] || this.setupOutput(e), t[s].subBuild = e.getClosestSubBuild(this), t[s];
  }
  build(e, t = null) {
    let s = null;
    const n = e.getBuildStage(), i = e.getNodeProperties(this), r = e.getSubBuildOutput(this), a = this.getOutputNode(e), c = e.fnCall;
    if (e.fnCall = this, n === "setup") {
      const l = e.getSubBuildProperty("initialized", this);
      if (i[l] !== true && (i[l] = true, i[r] = this.getOutputNode(e), i[r].build(e), this.shaderNode.subBuilds))
        for (const u of e.chaining) {
          const h = e.getDataFromNode(u, "any");
          h.subBuilds = h.subBuilds || /* @__PURE__ */ new Set();
          for (const d of this.shaderNode.subBuilds) h.subBuilds.add(d);
        }
      s = i[r];
    } else
      n === "analyze" ? a.build(e, t) : n === "generate" && (s = a.build(e, t) || "");
    return e.fnCall = c, s;
  }
}
function q5(o) {
  let e;
  return a0(o), o[0] && (o[0].isNode || Object.getPrototypeOf(o[0]) !== Object.prototype) ? e = [...o] : e = o[0], e;
}
function j5(o) {
  let e = 0;
  return a0(o), new Proxy(o, {
    get: (t, s, n) => {
      let i;
      if (s === "length") return i = o.length, i;
      if (Symbol.iterator === s)
        i = function* () {
          for (const r of o) yield Ee(r);
        };
      else {
        if (o.length > 0)
          if (Object.getPrototypeOf(o[0]) === Object.prototype) {
            const r = o[0];
            r[s] === void 0 ? i = r[e++] : i = Reflect.get(r, s, n);
          } else
            o[0] instanceof Be && (o[s] === void 0 ? i = o[e++] : i = Reflect.get(o, s, n));
        else i = Reflect.get(t, s, n);
        i = Ee(i);
      }
      return i;
    }
  });
}
class X5 extends Be {
  constructor(e, t) {
    super(t), this.jsFunc = e, this.layout = null, this.global = true, this.once = false;
  }
  setLayout(e) {
    return this.layout = e, this;
  }
  getLayout() {
    return this.layout;
  }
  call(e = null) {
    return new H5(this, e);
  }
  setup() {
    return this.call();
  }
}
const Y5 = [false, true];
const K5 = [0, 1, 2, 3];
const Z5 = [-1, -2];
const L_ = [
  0.5,
  1.5,
  1 / 3,
  1e-6,
  1e6,
  Math.PI,
  Math.PI * 2,
  1 / Math.PI,
  2 / Math.PI,
  1 / (Math.PI * 2),
  Math.PI / 2
];
const q1 = /* @__PURE__ */ new Map();
for (const o of Y5) q1.set(o, new Mi(o));
const j1 = /* @__PURE__ */ new Map();
for (const o of K5) j1.set(o, new Mi(o, "uint"));
const X1 = new Map([...j1].map((o) => new Mi(o.value, "int")));
for (const o of Z5) X1.set(o, new Mi(o, "int"));
const r0 = new Map([...X1].map((o) => new Mi(o.value)));
for (const o of L_) r0.set(o, new Mi(o));
for (const o of L_) r0.set(-o, new Mi(-o));
const o0 = { bool: q1, uint: j1, ints: X1, float: r0 };
const xb = new Map([...q1, ...r0]);
const kg = (o, e) => xb.has(o) ? xb.get(o) : o.isNode === true ? o : new Mi(o, e);
const As = function(o, e = null) {
  return (...t) => {
    for (const n of t)
      if (n === void 0)
        return ge(`TSL: Invalid parameter for the type "${o}".`, new os()), new Mi(0, o);
    if ((t.length === 0 || !["bool", "float", "int", "uint"].includes(o) && t.every((n) => {
      const i = typeof n;
      return i !== "object" && i !== "function";
    })) && (t = [W1(o, ...t)]), t.length === 1 && e !== null && e.has(t[0]))
      return Ru(e.get(t[0]));
    if (t.length === 1) {
      const n = kg(t[0], o);
      return n.nodeType === o ? Ru(n) : Ru(new B_(n, o));
    }
    const s = t.map((n) => kg(n));
    return Ru(new P5(s, o));
  };
};
function vl(o) {
  return o && o.isNode && o.traverse((e) => {
    e.isConstNode && (o = e.value);
  }), !!o;
}
const P_ = (o) => o != null ? o.nodeType || o.convertTo || (typeof o == "string" ? o : null) : null;
function sl(o, e) {
  return new X5(o, e);
}
const Ee = (o, e = null) => V5(o, e);
const Ru = (o, e = null) => Ee(o, e).toVarIntent();
const a0 = (o, e = null) => new G5(o, e);
const Ya = (o, e = null) => new $5(o, e);
const Xe = (o, e = null, t = null, s = null) => new k_(o, e, t, s);
const ve = (o, ...e) => new W5(o, ...e);
const me = (o, e = null, t = null, s = {}) => new k_(o, e, t, { ...s, intent: true });
let Q5 = 0;
class J5 extends Be {
  constructor(e, t = null) {
    super();
    let s = null;
    t !== null && (typeof t == "object" ? s = t.return : (typeof t == "string" ? s = t : ge("TSL: Invalid layout type.", new os()), t = null)), this.shaderNode = new sl(e, s), t !== null && this.setLayout(t), this.isFn = true;
  }
  setLayout(e) {
    const t = this.shaderNode.nodeType;
    if (typeof e.inputs != "object") {
      const s = { name: "fn" + Q5++, type: t, inputs: [] };
      for (const n in e)
        n !== "return" && s.inputs.push({ name: n, type: e[n] });
      e = s;
    }
    return this.shaderNode.setLayout(e), this;
  }
  generateNodeType(e) {
    return this.shaderNode.getNodeType(e) || "float";
  }
  call(...e) {
    const t = this.shaderNode.call(e);
    return this.shaderNode.nodeType === "void" && t.toStack(), t.toVarIntent();
  }
  once(e = null) {
    return this.shaderNode.once = true, this.shaderNode.subBuilds = e, this;
  }
  generate(e) {
    const t = this.getNodeType(e);
    return ge(
      'TSL: "Fn()" was declared but not invoked. Try calling it like "Fn()( ...params )".',
      this.stackTrace
    ), e.generateConst(t);
  }
}
function j(o, e = null) {
  const t = new J5(o, e);
  return new Proxy(() => {
  }, {
    apply(s, n, i) {
      return t.call(...i);
    },
    get(s, n, i) {
      return Reflect.get(t, n, i);
    },
    set(s, n, i, r) {
      return Reflect.set(t, n, i, r);
    }
  });
}
const ah = (o) => {
  na = o;
};
const Y1 = () => na;
const Ie = (...o) => na.If(...o);
const e3 = (...o) => na.Switch(...o);
function c0(o) {
  return na && na.addToStack(o), o;
}
re("toStack", c0);
const I_ = new As("color");
const k = new As("float", o0.float);
const O = new As("int", o0.ints);
const pe = new As("uint", o0.uint);
const Jn = new As("bool", o0.bool);
const xe = new As("vec2");
const _s = new As("ivec2");
const K1 = new As("uvec2");
const D_ = new As("bvec2");
const q = new As("vec3");
const Z1 = new As("ivec3");
const ac = new As("uvec3");
const Q1 = new As("bvec3");
const Le = new As("vec4");
const J1 = new As("ivec4");
const ey = new As("uvec4");
const z_ = new As("bvec4");
const l0 = new As("mat2");
const $s = new As("mat3");
const Qo = new As("mat4");
const t3 = (o = "") => new Mi(o, "string");
const s3 = (o) => new Mi(o, "ArrayBuffer");
re("toColor", I_);
re("toFloat", k);
re("toInt", O);
re("toUint", pe);
re("toBool", Jn);
re("toVec2", xe);
re("toIVec2", _s);
re("toUVec2", K1);
re("toBVec2", D_);
re("toVec3", q);
re("toIVec3", Z1);
re("toUVec3", ac);
re("toBVec3", Q1);
re("toVec4", Le);
re("toIVec4", J1);
re("toUVec4", ey);
re("toBVec4", z_);
re("toMat2", l0);
re("toMat3", $s);
re("toMat4", Qo);
const U_ = Xe(oc).setParameterLength(2);
const O_ = (o, e) => new B_(Ee(o), e);
const n3 = (o, e) => new F_(Ee(o), e);
re("element", U_);
re("convert", O_);
const i3 = (o) => (Te("TSL: append() has been renamed to Stack().", new os()), c0(o));
re(
  "append",
  (o) => (Te("TSL: .append() has been renamed to .toStack().", new os()), c0(o))
);
class yt extends Be {
  static get type() {
    return "PropertyNode";
  }
  constructor(e, t = null, s = false) {
    super(e), this.name = t, this.varying = s, this.isPropertyNode = true, this.global = true;
  }
  customCacheKey() {
    return $l(
      this.type + ":" + (this.name || "") + ":" + (this.varying ? "1" : "0")
    );
  }
  getHash(e) {
    return this.name || super.getHash(e);
  }
  generate(e) {
    let t;
    return this.varying === true ? (t = e.getVaryingFromNode(this, this.name), t.needsInterpolation = true) : t = e.getVarFromNode(this, this.name), e.getPropertyName(t);
  }
}
const co = (o, e) => new yt(o, e);
const ch = (o, e) => new yt(o, e, true);
const Tt = ve(yt, "vec4", "DiffuseColor");
const Da = ve(yt, "vec3", "DiffuseContribution");
const Lg = ve(yt, "vec3", "EmissiveColor");
const br = ve(yt, "float", "Roughness");
const so = ve(yt, "float", "Metalness");
const yf = ve(yt, "float", "Clearcoat");
const ll = ve(yt, "float", "ClearcoatRoughness");
const Gn = ve(yt, "vec3", "Sheen");
const Go = ve(yt, "float", "SheenRoughness");
const u0 = ve(yt, "float", "Iridescence");
const xf = ve(yt, "float", "IridescenceIOR");
const bf = ve(yt, "float", "IridescenceThickness");
const wf = ve(yt, "float", "AlphaT");
const Oo = ve(yt, "float", "Anisotropy");
const Gu = ve(yt, "vec3", "AnisotropyT");
const Ka = ve(yt, "vec3", "AnisotropyB");
const ia = ve(yt, "color", "SpecularColor");
const Va = ve(yt, "color", "SpecularColorBlended");
const Ga = ve(yt, "float", "SpecularF90");
const _f = ve(yt, "float", "Shininess");
const ul = ve(yt, "vec4", "Output");
const yp = ve(yt, "float", "dashSize");
const Pg = ve(yt, "float", "gapSize");
const r3 = ve(yt, "float", "pointWidth");
const $u = ve(yt, "float", "IOR");
const Tf = ve(yt, "float", "Transmission");
const ty = ve(yt, "float", "Thickness");
const sy = ve(yt, "float", "AttenuationDistance");
const ny = ve(yt, "color", "AttenuationColor");
const iy = ve(yt, "float", "Dispersion");
class V_ extends Be {
  static get type() {
    return "UniformGroupNode";
  }
  constructor(e, t = false, s = 1, n = null) {
    super("string"), this.name = e, this.shared = t, this.order = s, this.updateType = n, this.isUniformGroup = true;
  }
  update() {
    this.needsUpdate = true;
  }
  serialize(e) {
    super.serialize(e), e.name = this.name, e.version = this.version, e.shared = this.shared;
  }
  deserialize(e) {
    super.deserialize(e), this.name = e.name, this.version = e.version, this.shared = e.shared;
  }
}
const G_ = (o, e = 1, t = null) => new V_(o, false, e, t);
const h0 = (o, e = 0, t = null) => new V_(o, true, e, t);
const o3 = h0("frame", 0, De.FRAME);
const Pe = h0("render", 0, De.RENDER);
const $_ = G_("object", 1, De.OBJECT);
class wh extends H1 {
  static get type() {
    return "UniformNode";
  }
  constructor(e, t = null) {
    super(e, t), this.isUniformNode = true, this.name = "", this.groupNode = $_;
  }
  setName(e) {
    return this.name = e, this;
  }
  label(e) {
    return Te(
      'TSL: "label()" has been deprecated. Use "setName()" instead.',
      new os()
    ), this.setName(e);
  }
  setGroup(e) {
    return this.groupNode = e, this;
  }
  getGroup() {
    return this.groupNode;
  }
  getUniformHash(e) {
    return this.getHash(e);
  }
  onUpdate(e, t) {
    return e = e.bind(this), super.onUpdate((s) => {
      const n = e(s, this);
      n !== void 0 && (this.value = n);
    }, t);
  }
  getInputType(e) {
    let t = super.getInputType(e);
    return t === "bool" && (t = "uint"), t;
  }
  generate(e, t) {
    const s = this.getNodeType(e), n = this.getUniformHash(e);
    let i = e.getNodeFromHash(n);
    i === void 0 && (e.setHashNode(this, n), i = this);
    const r = i.getInputType(e), a = e.getUniformFromNode(
      i,
      r,
      e.shaderStage,
      this.name || e.context.nodeName
    ), c = e.getPropertyName(a);
    e.context.nodeName !== void 0 && delete e.context.nodeName;
    let l = c;
    if (s === "bool") {
      const u = e.getDataFromNode(this);
      let h = u.propertyName;
      if (h === void 0) {
        const d = e.getVarFromNode(this, null, "bool");
        h = e.getPropertyName(d), u.propertyName = h, l = e.format(c, r, s), e.addLineFlowCode(`${h} = ${l}`, this);
      }
      l = h;
    }
    return e.format(l, s, t);
  }
}
const ke = (o, e) => {
  const t = P_(e || o);
  if (t === o && (o = W1(t)), o && o.isNode === true) {
    let s = o.value;
    o.traverse((n) => {
      n.isConstNode === true && (s = n.value);
    }), o = s;
  }
  return new wh(o, t);
};
class bb extends ns {
  static get type() {
    return "ArrayNode";
  }
  constructor(e, t, s = null) {
    super(e), this.count = t, this.values = s, this.isArrayNode = true;
  }
  getArrayCount() {
    return this.count;
  }
  generateNodeType(e) {
    return this.nodeType === null ? this.values[0].getNodeType(e) : this.nodeType;
  }
  getElementType(e) {
    return this.getNodeType(e);
  }
  getMemberType(e, t) {
    return this.nodeType === null ? this.values[0].getMemberType(e, t) : super.getMemberType(e, t);
  }
  generate(e) {
    const t = this.getNodeType(e);
    return e.generateArray(t, this.count, this.values);
  }
}
const W_ = (...o) => {
  let e;
  if (o.length === 1) {
    const t = o[0];
    e = new bb(null, t.length, t);
  } else {
    const t = o[0], s = o[1];
    e = new bb(t, s);
  }
  return Ee(e);
};
re("toArray", (o, e) => W_(Array(e).fill(o)));
class a3 extends ns {
  static get type() {
    return "AssignNode";
  }
  constructor(e, t) {
    super(), this.targetNode = e, this.sourceNode = t, this.isAssignNode = true;
  }
  hasDependencies() {
    return false;
  }
  generateNodeType(e, t) {
    return t !== "void" ? this.targetNode.getNodeType(e) : "void";
  }
  needsSplitAssign(e) {
    const { targetNode: t } = this;
    if (e.isAvailable("swizzleAssign") === false && t.isSplitNode && t.components.length > 1) {
      const s = e.getTypeLength(t.node.getNodeType(e));
      return rc.join("").slice(0, s) !== t.components;
    }
    return false;
  }
  setup(e) {
    const { targetNode: t, sourceNode: s } = this, n = t.getScope(), i = e.getDataFromNode(n);
    i.assign = true;
    const r = e.getNodeProperties(this);
    r.sourceNode = s, r.targetNode = t.context({ assign: true });
  }
  generate(e, t) {
    const { targetNode: s, sourceNode: n } = e.getNodeProperties(this), i = this.needsSplitAssign(e), r = s.build(e), a = s.getNodeType(e), c = n.build(e, a), l = n.getNodeType(e), u = e.getDataFromNode(this);
    let h;
    if (u.initialized === true) t !== "void" && (h = r);
    else if (i) {
      const d = e.getVarFromNode(this, null, a), p = e.getPropertyName(d);
      e.addLineFlowCode(`${p} = ${c}`, this);
      const f = s.node, g = f.node.context({ assign: true }).build(e);
      for (let y = 0; y < f.components.length; y++) {
        const x = f.components[y];
        e.addLineFlowCode(`${g}.${x} = ${p}[ ${y} ]`, this);
      }
      t !== "void" && (h = r);
    } else
      h = `${r} = ${c}`, (t === "void" || l === "void") && (e.addLineFlowCode(h, this), t !== "void" && (h = r));
    return u.initialized = true, e.format(h, a, t);
  }
}
const H_ = Xe(a3).setParameterLength(2);
re("assign", H_);
class c3 extends ns {
  static get type() {
    return "FunctionCallNode";
  }
  constructor(e = null, t = {}) {
    super(), this.functionNode = e, this.parameters = t;
  }
  setParameters(e) {
    return this.parameters = e, this;
  }
  getParameters() {
    return this.parameters;
  }
  generateNodeType(e) {
    return this.functionNode.getNodeType(e);
  }
  getMemberType(e, t) {
    return this.functionNode.getMemberType(e, t);
  }
  generate(e) {
    const t = [], s = this.functionNode, n = s.getInputs(e), i = this.parameters, r = (c, l) => {
      const u = l.type, h = u === "pointer";
      let d;
      return h ? d = "&" + c.build(e) : d = c.build(e, u), d;
    };
    if (Array.isArray(i)) {
      if (i.length > n.length)
        ge(
          "TSL: The number of provided parameters exceeds the expected number of inputs in 'Fn()'."
        ), i.length = n.length;
      else if (i.length < n.length)
        for (ge(
          "TSL: The number of provided parameters is less than the expected number of inputs in 'Fn()'."
        ); i.length < n.length; )
          i.push(k(0));
      for (let c = 0; c < i.length; c++) t.push(r(i[c], n[c]));
    } else
      for (const c of n) {
        const l = i[c.name];
        l !== void 0 ? t.push(r(l, c)) : (ge(`TSL: Input '${c.name}' not found in 'Fn()'.`), t.push(r(k(0), c)));
      }
    return `${s.build(e, "property")}( ${t.join(", ")} )`;
  }
}
const q_ = (o, ...e) => (e = e.length > 1 || e[0] && e[0].isNode === true ? Ya(e) : a0(e[0]), new c3(Ee(o), e));
re("call", q_);
const l3 = {
  "==": "equal",
  "!=": "notEqual",
  "<": "lessThan",
  ">": "greaterThan",
  "<=": "lessThanEqual",
  ">=": "greaterThanEqual",
  "%": "mod"
};
class Zt extends ns {
  static get type() {
    return "OperatorNode";
  }
  constructor(e, t, s, ...n) {
    if (super(), n.length > 0) {
      let i = new Zt(e, t, s);
      for (let r = 0; r < n.length - 1; r++) i = new Zt(e, i, n[r]);
      t = i, s = n[n.length - 1];
    }
    this.op = e, this.aNode = t, this.bNode = s, this.isOperatorNode = true;
  }
  getOperatorMethod(e, t) {
    return e.getMethod(l3[this.op], t);
  }
  generateNodeType(e, t = null) {
    const s = this.op, n = this.aNode, i = this.bNode, r = n.getNodeType(e), a = i ? i.getNodeType(e) : null;
    if (r === "void" || a === "void") return t || "void";
    if (s === "%") return r;
    if (s === "~" || s === "&" || s === "|" || s === "^" || s === ">>" || s === "<<")
      return e.getIntegerType(r);
    if (s === "!" || s === "&&" || s === "||" || s === "^^") return "bool";
    if (s === "==" || s === "!=" || s === "<" || s === ">" || s === "<=" || s === ">=") {
      const c = Math.max(e.getTypeLength(r), e.getTypeLength(a));
      return c > 1 ? `bvec${c}` : "bool";
    } else {
      if (e.isMatrix(r)) {
        if (a === "float") return r;
        if (e.isVector(a)) return e.getVectorFromMatrix(r);
        if (e.isMatrix(a)) return r;
      } else if (e.isMatrix(a)) {
        if (r === "float") return a;
        if (e.isVector(r)) return e.getVectorFromMatrix(a);
      }
      return e.getTypeLength(a) > e.getTypeLength(r) ? a : r;
    }
  }
  generate(e, t) {
    const s = this.op, { aNode: n, bNode: i } = this, r = this.getNodeType(e, t);
    let a = null, c = null;
    r !== "void" ? (a = n.getNodeType(e), c = i ? i.getNodeType(e) : null, s === "<" || s === ">" || s === "<=" || s === ">=" || s === "==" || s === "!=" ? e.isVector(a) ? c = a : e.isVector(c) ? a = c : a !== c && (a = c = "float") : s === ">>" || s === "<<" ? (a = r, c = e.changeComponentType(c, "uint")) : s === "%" ? (a = r, c = e.isInteger(a) && e.isInteger(c) ? c : a) : e.isMatrix(a) ? c === "float" ? c = "float" : e.isVector(c) ? c = e.getVectorFromMatrix(a) : e.isMatrix(c) || (a = c = r) : e.isMatrix(c) ? a === "float" ? a = "float" : e.isVector(a) ? a = e.getVectorFromMatrix(c) : a = c = r : a = c = r) : a = c = r;
    const l = n.build(e, a), u = i ? i.build(e, c) : null, h = e.getFunctionOperator(s);
    if (t !== "void") {
      const d = e.renderer.coordinateSystem === jn;
      if (s === "==" || s === "!=" || s === "<" || s === ">" || s === "<=" || s === ">=")
        return d ? e.isVector(a) ? e.format(`${this.getOperatorMethod(e, t)}( ${l}, ${u} )`, r, t) : e.format(`( ${l} ${s} ${u} )`, r, t) : e.format(`( ${l} ${s} ${u} )`, r, t);
      if (s === "%")
        return e.isInteger(c) ? e.format(`( ${l} % ${u} )`, r, t) : e.format(`${this.getOperatorMethod(e, r)}( ${l}, ${u} )`, r, t);
      if (s === "!" || s === "~") return e.format(`(${s}${l})`, a, t);
      if (h) return e.format(`${h}( ${l}, ${u} )`, r, t);
      if (e.isMatrix(a) && c === "float")
        return e.format(`( ${u} ${s} ${l} )`, r, t);
      if (a === "float" && e.isMatrix(c))
        return e.format(`${l} ${s} ${u}`, r, t);
      {
        let p = `( ${l} ${s} ${u} )`;
        return !d && r === "bool" && e.isVector(a) && e.isVector(c) && (p = `all${p}`), e.format(p, r, t);
      }
    } else if (a !== "void")
      return h ? e.format(`${h}( ${l}, ${u} )`, r, t) : e.isMatrix(a) && c === "float" ? e.format(`${u} ${s} ${l}`, r, t) : e.format(`${l} ${s} ${u}`, r, t);
  }
  serialize(e) {
    super.serialize(e), e.op = this.op;
  }
  deserialize(e) {
    super.deserialize(e), this.op = e.op;
  }
}
const ds = me(Zt, "+").setParameterLength(2, 1 / 0).setName("add");
const rt = me(Zt, "-").setParameterLength(2, 1 / 0).setName("sub");
const $e = me(Zt, "*").setParameterLength(2, 1 / 0).setName("mul");
const ei = me(Zt, "/").setParameterLength(2, 1 / 0).setName("div");
const _h = me(Zt, "%").setParameterLength(2).setName("mod");
const j_ = me(Zt, "==").setParameterLength(2).setName("equal");
const X_ = me(Zt, "!=").setParameterLength(2).setName("notEqual");
const Y_ = me(Zt, "<").setParameterLength(2).setName("lessThan");
const ry = me(Zt, ">").setParameterLength(2).setName("greaterThan");
const K_ = me(Zt, "<=").setParameterLength(2).setName("lessThanEqual");
const Z_ = me(Zt, ">=").setParameterLength(2).setName("greaterThanEqual");
const Q_ = me(Zt, "&&").setParameterLength(2, 1 / 0).setName("and");
const J_ = me(Zt, "||").setParameterLength(2, 1 / 0).setName("or");
const eT = me(Zt, "!").setParameterLength(1).setName("not");
const tT = me(Zt, "^^").setParameterLength(2).setName("xor");
const sT = me(Zt, "&").setParameterLength(2).setName("bitAnd");
const nT = me(Zt, "~").setParameterLength(1).setName("bitNot");
const iT = me(Zt, "|").setParameterLength(2).setName("bitOr");
const rT = me(Zt, "^").setParameterLength(2).setName("bitXor");
const oT = me(Zt, "<<").setParameterLength(2).setName("shiftLeft");
const aT = me(Zt, ">>").setParameterLength(2).setName("shiftRight");
const cT = j(([o]) => (o.addAssign(1), o));
const lT = j(([o]) => (o.subAssign(1), o));
const uT = j(([o]) => {
  const e = O(o).toConst();
  return o.addAssign(1), e;
});
const hT = j(([o]) => {
  const e = O(o).toConst();
  return o.subAssign(1), e;
});
re("add", ds);
re("sub", rt);
re("mul", $e);
re("div", ei);
re("mod", _h);
re("equal", j_);
re("notEqual", X_);
re("lessThan", Y_);
re("greaterThan", ry);
re("lessThanEqual", K_);
re("greaterThanEqual", Z_);
re("and", Q_);
re("or", J_);
re("not", eT);
re("xor", tT);
re("bitAnd", sT);
re("bitNot", nT);
re("bitOr", iT);
re("bitXor", rT);
re("shiftLeft", oT);
re("shiftRight", aT);
re("incrementBefore", cT);
re("decrementBefore", lT);
re("increment", uT);
re("decrement", hT);
const dT = (o, e) => (Te(
  'TSL: "modInt()" is deprecated. Use "mod( int( ... ) )" instead.',
  new os()
), _h(O(o), O(e)));
re("modInt", dT);
class K extends ns {
  static get type() {
    return "MathNode";
  }
  constructor(e, t, s = null, n = null) {
    if (super(), (e === K.MAX || e === K.MIN) && arguments.length > 3) {
      let i = new K(e, t, s);
      for (let r = 2; r < arguments.length - 1; r++)
        i = new K(e, i, arguments[r]);
      t = i, s = arguments[arguments.length - 1], n = null;
    }
    this.method = e, this.aNode = t, this.bNode = s, this.cNode = n, this.isMathNode = true;
  }
  getInputType(e) {
    const t = this.aNode.getNodeType(e), s = this.bNode ? this.bNode.getNodeType(e) : null, n = this.cNode ? this.cNode.getNodeType(e) : null, i = e.isMatrix(t) ? 0 : e.getTypeLength(t), r = e.isMatrix(s) ? 0 : e.getTypeLength(s), a = e.isMatrix(n) ? 0 : e.getTypeLength(n);
    return i > r && i > a ? t : r > a ? s : a > i ? n : t;
  }
  generateNodeType(e) {
    const t = this.method;
    return t === K.LENGTH || t === K.DISTANCE || t === K.DOT ? "float" : t === K.CROSS ? "vec3" : t === K.ALL || t === K.ANY ? "bool" : t === K.EQUALS ? e.changeComponentType(this.aNode.getNodeType(e), "bool") : this.getInputType(e);
  }
  setup(e) {
    const { aNode: t, bNode: s, method: n } = this;
    let i = null;
    if (n === K.ONE_MINUS) i = rt(1, t);
    else if (n === K.RECIPROCAL) i = ei(1, t);
    else if (n === K.DIFFERENCE) i = It(rt(t, s));
    else if (n === K.TRANSFORM_DIRECTION) {
      let r = t, a = s;
      e.isMatrix(r.getNodeType(e)) ? a = Le(q(a), 0) : r = Le(q(r), 0);
      const c = $e(r, a).xyz;
      i = Fn(c);
    }
    return i !== null ? i : super.setup(e);
  }
  generate(e, t) {
    if (e.getNodeProperties(this).outputNode) return super.generate(e, t);
    let n = this.method;
    const i = this.getNodeType(e), r = this.getInputType(e), a = this.aNode, c = this.bNode, l = this.cNode, u = e.renderer.coordinateSystem;
    if (n === K.NEGATE) return e.format("( - " + a.build(e, r) + " )", i, t);
    {
      const h = [];
      return n === K.CROSS ? h.push(a.build(e, i), c.build(e, i)) : u === jn && n === K.STEP ? h.push(
        a.build(
          e,
          e.getTypeLength(a.getNodeType(e)) === 1 ? "float" : r
        ),
        c.build(e, r)
      ) : u === jn && (n === K.MIN || n === K.MAX) ? h.push(
        a.build(e, r),
        c.build(
          e,
          e.getTypeLength(c.getNodeType(e)) === 1 ? "float" : r
        )
      ) : n === K.REFRACT ? h.push(a.build(e, r), c.build(e, r), l.build(e, "float")) : n === K.MIX ? h.push(
        a.build(e, r),
        c.build(e, r),
        l.build(
          e,
          e.getTypeLength(l.getNodeType(e)) === 1 ? "float" : r
        )
      ) : (u === xi && n === K.ATAN && c !== null && (n = "atan2"), e.shaderStage !== "fragment" && (n === K.DFDX || n === K.DFDY) && (Te(
        `TSL: '${n}' is not supported in the ${e.shaderStage} stage.`,
        this.stackTrace
      ), n = "/*" + n + "*/"), h.push(a.build(e, r)), c !== null && h.push(c.build(e, r)), l !== null && h.push(l.build(e, r))), e.format(`${e.getMethod(n, i)}( ${h.join(", ")} )`, i, t);
    }
  }
  serialize(e) {
    super.serialize(e), e.method = this.method;
  }
  deserialize(e) {
    super.deserialize(e), this.method = e.method;
  }
}
K.ALL = "all";
K.ANY = "any";
K.RADIANS = "radians";
K.DEGREES = "degrees";
K.EXP = "exp";
K.EXP2 = "exp2";
K.LOG = "log";
K.LOG2 = "log2";
K.SQRT = "sqrt";
K.INVERSE_SQRT = "inversesqrt";
K.FLOOR = "floor";
K.CEIL = "ceil";
K.NORMALIZE = "normalize";
K.FRACT = "fract";
K.SIN = "sin";
K.SINH = "sinh";
K.COS = "cos";
K.COSH = "cosh";
K.TAN = "tan";
K.TANH = "tanh";
K.ASIN = "asin";
K.ASINH = "asinh";
K.ACOS = "acos";
K.ACOSH = "acosh";
K.ATAN = "atan";
K.ATANH = "atanh";
K.ABS = "abs";
K.SIGN = "sign";
K.LENGTH = "length";
K.NEGATE = "negate";
K.ONE_MINUS = "oneMinus";
K.DFDX = "dFdx";
K.DFDY = "dFdy";
K.ROUND = "round";
K.RECIPROCAL = "reciprocal";
K.TRUNC = "trunc";
K.FWIDTH = "fwidth";
K.TRANSPOSE = "transpose";
K.DETERMINANT = "determinant";
K.INVERSE = "inverse";
K.EQUALS = "equals";
K.MIN = "min";
K.MAX = "max";
K.STEP = "step";
K.REFLECT = "reflect";
K.DISTANCE = "distance";
K.DIFFERENCE = "difference";
K.DOT = "dot";
K.CROSS = "cross";
K.POW = "pow";
K.TRANSFORM_DIRECTION = "transformDirection";
K.MIX = "mix";
K.CLAMP = "clamp";
K.REFRACT = "refract";
K.SMOOTHSTEP = "smoothstep";
K.FACEFORWARD = "faceforward";
const d0 = k(1e-6);
const u3 = k(1e6);
const Mf = k(Math.PI);
const h3 = k(Math.PI * 2);
const d3 = k(Math.PI * 2);
const p3 = k(Math.PI * 0.5);
const pT = me(K, K.ALL).setParameterLength(1);
const fT = me(K, K.ANY).setParameterLength(1);
const mT = me(K, K.RADIANS).setParameterLength(1);
const gT = me(K, K.DEGREES).setParameterLength(1);
const oy = me(K, K.EXP).setParameterLength(1);
const Al = me(K, K.EXP2).setParameterLength(1);
const p0 = me(K, K.LOG).setParameterLength(1);
const Ar = me(K, K.LOG2).setParameterLength(1);
const Tn = me(K, K.SQRT).setParameterLength(1);
const ay = me(K, K.INVERSE_SQRT).setParameterLength(1);
const Rr = me(K, K.FLOOR).setParameterLength(1);
const f0 = me(K, K.CEIL).setParameterLength(1);
const Fn = me(K, K.NORMALIZE).setParameterLength(1);
const qi = me(K, K.FRACT).setParameterLength(1);
const xn = me(K, K.SIN).setParameterLength(1);
const yT = me(K, K.SINH).setParameterLength(1);
const ki = me(K, K.COS).setParameterLength(1);
const xT = me(K, K.COSH).setParameterLength(1);
const bT = me(K, K.TAN).setParameterLength(1);
const wT = me(K, K.TANH).setParameterLength(1);
const _T = me(K, K.ASIN).setParameterLength(1);
const TT = me(K, K.ASINH).setParameterLength(1);
const cy = me(K, K.ACOS).setParameterLength(1);
const MT = me(K, K.ACOSH).setParameterLength(1);
const ly = me(K, K.ATAN).setParameterLength(1, 2);
const ST = me(K, K.ATANH).setParameterLength(1);
const It = me(K, K.ABS).setParameterLength(1);
const uy = me(K, K.SIGN).setParameterLength(1);
const Nr = me(K, K.LENGTH).setParameterLength(1);
const hy = me(K, K.NEGATE).setParameterLength(1);
const vT = me(K, K.ONE_MINUS).setParameterLength(1);
const dy = me(K, K.DFDX).setParameterLength(1);
const py = me(K, K.DFDY).setParameterLength(1);
const AT = me(K, K.ROUND).setParameterLength(1);
const RT = me(K, K.RECIPROCAL).setParameterLength(1);
const fy = me(K, K.TRUNC).setParameterLength(1);
const my = me(K, K.FWIDTH).setParameterLength(1);
const NT = me(K, K.TRANSPOSE).setParameterLength(1);
const CT = me(K, K.DETERMINANT).setParameterLength(1);
const ET = me(K, K.INVERSE).setParameterLength(1);
const Pn = me(K, K.MIN).setParameterLength(2, 1 / 0);
const Qt = me(K, K.MAX).setParameterLength(2, 1 / 0);
const Ja = me(K, K.STEP).setParameterLength(2);
const BT = me(K, K.REFLECT).setParameterLength(2);
const FT = me(K, K.DISTANCE).setParameterLength(2);
const kT = me(K, K.DIFFERENCE).setParameterLength(2);
const bi = me(K, K.DOT).setParameterLength(2);
const uo = me(K, K.CROSS).setParameterLength(2);
const di = me(K, K.POW).setParameterLength(2);
const gy = (o) => $e(o, o);
const LT = (o) => $e(o, o, o);
const yy = (o) => $e(o, o, o, o);
const PT = me(K, K.TRANSFORM_DIRECTION).setParameterLength(2);
const IT = (o) => $e(uy(o), di(It(o), 1 / 3));
const xy = (o) => bi(o, o);
const tt = me(K, K.MIX).setParameterLength(3);
const ji = (o, e = 0, t = 1) => new K(K.CLAMP, Ee(o), Ee(e), Ee(t));
const m0 = (o) => ji(o);
const by = me(K, K.REFRACT).setParameterLength(3);
const Xi = me(K, K.SMOOTHSTEP).setParameterLength(3);
const wy = me(K, K.FACEFORWARD).setParameterLength(3);
const DT = j(([o]) => {
  const s = 43758.5453, n = bi(o.xy, xe(12.9898, 78.233)), i = _h(n, Mf);
  return qi(xn(i).mul(s));
});
const zT = (o, e, t) => tt(e, t, o);
const UT = (o, e, t) => Xi(e, t, o);
const OT = (o, e) => Ja(e, o);
const f3 = wy;
const m3 = ay;
re("all", pT);
re("any", fT);
re("radians", mT);
re("degrees", gT);
re("exp", oy);
re("exp2", Al);
re("log", p0);
re("log2", Ar);
re("sqrt", Tn);
re("inverseSqrt", ay);
re("floor", Rr);
re("ceil", f0);
re("normalize", Fn);
re("fract", qi);
re("sin", xn);
re("sinh", yT);
re("cos", ki);
re("cosh", xT);
re("tan", bT);
re("tanh", wT);
re("asin", _T);
re("asinh", TT);
re("acos", cy);
re("acosh", MT);
re("atan", ly);
re("atanh", ST);
re("abs", It);
re("sign", uy);
re("length", Nr);
re("lengthSq", xy);
re("negate", hy);
re("oneMinus", vT);
re("dFdx", dy);
re("dFdy", py);
re("round", AT);
re("reciprocal", RT);
re("trunc", fy);
re("fwidth", my);
re("min", Pn);
re("max", Qt);
re("step", OT);
re("reflect", BT);
re("distance", FT);
re("dot", bi);
re("cross", uo);
re("pow", di);
re("pow2", gy);
re("pow3", LT);
re("pow4", yy);
re("transformDirection", PT);
re("mix", zT);
re("clamp", ji);
re("refract", by);
re("smoothstep", UT);
re("faceForward", wy);
re("difference", kT);
re("saturate", m0);
re("cbrt", IT);
re("transpose", NT);
re("determinant", CT);
re("inverse", ET);
re("rand", DT);
class g3 extends Be {
  static get type() {
    return "ConditionalNode";
  }
  constructor(e, t, s = null) {
    super(), this.condNode = e, this.ifNode = t, this.elseNode = s;
  }
  generateNodeType(e) {
    const { ifNode: t, elseNode: s } = e.getNodeProperties(this);
    if (t === void 0)
      return e.flowBuildStage(this, "setup"), this.getNodeType(e);
    const n = t.getNodeType(e);
    if (s !== null) {
      const i = s.getNodeType(e);
      if (e.getTypeLength(i) > e.getTypeLength(n)) return i;
    }
    return n;
  }
  setup(e) {
    const t = this.condNode, s = this.ifNode.isolate(), n = this.elseNode ? this.elseNode.isolate() : null, i = e.context.nodeBlock;
    e.getDataFromNode(s).parentNodeBlock = i, n !== null && (e.getDataFromNode(n).parentNodeBlock = i);
    const r = e.context.uniformFlow, a = e.getNodeProperties(this);
    a.condNode = t, a.ifNode = r ? s : s.context({ nodeBlock: s }), a.elseNode = n ? r ? n : n.context({ nodeBlock: n }) : null;
  }
  generate(e, t) {
    const s = this.getNodeType(e), n = e.getDataFromNode(this);
    if (n.nodeProperty !== void 0) return n.nodeProperty;
    const { condNode: i, ifNode: r, elseNode: a } = e.getNodeProperties(this), c = e.currentFunctionNode, l = t !== "void", u = l ? co(s).build(e) : "";
    n.nodeProperty = u;
    const h = i.build(e, "bool");
    if (e.context.uniformFlow && a !== null) {
      const f = r.build(e, s), m = a.build(e, s), g = e.getTernary(h, f, m);
      return e.format(g, s, t);
    }
    e.addFlowCode(
      `
${e.tab}if ( ${h} ) {

`
    ).addFlowTab();
    let p = r.build(e, s);
    if (p && (l ? p = u + " = " + p + ";" : (p = "return " + p + ";", c === null && (Te(
      "TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.",
      this.stackTrace
    ), p = "// " + p))), e.removeFlowTab().addFlowCode(
      e.tab + "	" + p + `

` + e.tab + "}"
    ), a !== null) {
      e.addFlowCode(
        ` else {

`
      ).addFlowTab();
      let f = a.build(e, s);
      f && (l ? f = u + " = " + f + ";" : (f = "return " + f + ";", c === null && (Te(
        "TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.",
        this.stackTrace
      ), f = "// " + f))), e.removeFlowTab().addFlowCode(
        e.tab + "	" + f + `

` + e.tab + `}

`
      );
    } else
      e.addFlowCode(`

`);
    return e.format(u, s, t);
  }
}
const un = Xe(g3).setParameterLength(2, 3);
re("select", un);
class VT extends Be {
  static get type() {
    return "ContextNode";
  }
  constructor(e = null, t = {}) {
    super(), this.isContextNode = true, this.node = e, this.value = t;
  }
  getScope() {
    return this.node.getScope();
  }
  generateNodeType(e) {
    return this.node.getNodeType(e);
  }
  getFlowContextData() {
    const e = [];
    return this.traverse((t) => {
      t.isContextNode === true && e.push(t.value);
    }), Object.assign({}, ...e);
  }
  getMemberType(e, t) {
    return this.node.getMemberType(e, t);
  }
  analyze(e) {
    const t = e.addContext(this.value);
    this.node.build(e), e.setContext(t);
  }
  setup(e) {
    const t = e.addContext(this.value);
    this.node.build(e), e.setContext(t);
  }
  generate(e, t) {
    const s = e.addContext(this.value), n = this.node.build(e, t);
    return e.setContext(s), n;
  }
}
const po = (o = null, e = {}) => {
  let t = o;
  return (t === null || t.isNode !== true) && (e = t || e, t = null), new VT(t, e);
};
const GT = (o) => po(o, { uniformFlow: true });
const _y = (o, e) => po(o, { nodeName: e });
function $T(o, e, t = null) {
  return po(t, {
    getShadow: ({ light: s, shadowColorNode: n }) => e === s ? n.mul(o) : n
  });
}
function WT(o, e = null) {
  return po(e, {
    getAO: (t, { material: s }) => s.transparent === true ? t : t !== null ? t.mul(o) : o
  });
}
function HT(o, e) {
  return Te('TSL: "label()" has been deprecated. Use "setName()" instead.'), _y(o, e);
}
re("context", po);
re("label", HT);
re("uniformFlow", GT);
re("setName", _y);
re("builtinShadowContext", (o, e, t) => $T(e, t, o));
re("builtinAOContext", (o, e) => WT(e, o));
class xp extends Be {
  static get type() {
    return "VarNode";
  }
  constructor(e, t = null, s = false) {
    super(), this.node = e, this.name = t, this.global = true, this.isVarNode = true, this.readOnly = s, this.parents = true, this.intent = false;
  }
  setIntent(e) {
    return this.intent = e, this;
  }
  isIntent(e) {
    return e.getDataFromNode(this).forceDeclaration === true ? false : this.intent;
  }
  getIntent() {
    return this.intent;
  }
  getMemberType(e, t) {
    return this.node.getMemberType(e, t);
  }
  getElementType(e) {
    return this.node.getElementType(e);
  }
  generateNodeType(e) {
    return this.node.getNodeType(e);
  }
  getArrayCount(e) {
    return this.node.getArrayCount(e);
  }
  isAssign(e) {
    return e.getDataFromNode(this).assign;
  }
  build(...e) {
    const t = e[0];
    if (this._hasStack(t) === false && t.buildStage === "setup" && (t.context.nodeLoop || t.context.nodeBlock)) {
      let s = false;
      if (this.node.isShaderCallNodeInternal && this.node.shaderNode.getLayout() === null && t.fnCall && t.fnCall.shaderNode && t.getDataFromNode(this.node.shaderNode).hasLoop) {
        const r = t.getDataFromNode(this);
        r.forceDeclaration = true, s = true;
      }
      const n = t.getBaseStack();
      s ? n.addToStackBefore(this) : n.addToStack(this);
    }
    return this.isIntent(t) && this.isAssign(t) !== true ? this.node.build(...e) : super.build(...e);
  }
  generate(e) {
    const { node: t, name: s, readOnly: n } = this, { renderer: i } = e, r = i.backend.isWebGPUBackend === true;
    let a = false, c = false;
    n && (a = e.isDeterministic(t), c = r ? n : a);
    const l = this.getNodeType(e);
    if (l == "void")
      return this.isIntent(e) !== true && ge(
        'TSL: ".toVar()" can not be used with void type.',
        this.stackTrace
      ), t.build(e);
    const u = e.getVectorType(l), h = t.build(e, u), d = e.getVarFromNode(this, s, u, void 0, c), p = e.getPropertyName(d);
    let f = p;
    if (c)
      if (r) f = a ? `const ${p}` : `let ${p}`;
      else {
        const m = t.getArrayCount(e);
        f = `const ${e.getVar(d.type, p, m)}`;
      }
    return e.addLineFlowCode(`${f} = ${h}`, this), p;
  }
  _hasStack(e) {
    return e.getDataFromNode(this).stack !== void 0;
  }
}
const Ty = Xe(xp);
const qT = (o, e = null) => Ty(o, e).toStack();
const jT = (o, e = null) => Ty(o, e, true).toStack();
const XT = (o) => Ty(o).setIntent(true).toStack();
re("toVar", qT);
re("toConst", jT);
re("toVarIntent", XT);
class y3 extends Be {
  static get type() {
    return "SubBuild";
  }
  constructor(e, t, s = null) {
    super(s), this.node = e, this.name = t, this.isSubBuildNode = true;
  }
  generateNodeType(e) {
    if (this.nodeType !== null) return this.nodeType;
    e.addSubBuild(this.name);
    const t = this.node.getNodeType(e);
    return e.removeSubBuild(), t;
  }
  build(e, ...t) {
    e.addSubBuild(this.name);
    const s = this.node.build(e, ...t);
    return e.removeSubBuild(), s;
  }
}
const Za = (o, e, t = null) => new y3(Ee(o), e, t);
class x3 extends Be {
  static get type() {
    return "VaryingNode";
  }
  constructor(e, t = null) {
    super(), this.node = Za(e, "VERTEX"), this.name = t, this.isVaryingNode = true, this.interpolationType = null, this.interpolationSampling = null, this.global = true;
  }
  setInterpolation(e, t = null) {
    return this.interpolationType = e, this.interpolationSampling = t, this;
  }
  getHash(e) {
    return this.name || super.getHash(e);
  }
  generateNodeType(e) {
    return this.node.getNodeType(e);
  }
  setupVarying(e) {
    const t = e.getNodeProperties(this);
    let s = t.varying;
    if (s === void 0) {
      const n = this.name, i = this.getNodeType(e), r = this.interpolationType, a = this.interpolationSampling;
      t.varying = s = e.getVaryingFromNode(this, n, i, r, a), t.node = Za(this.node, "VERTEX");
    }
    return s.needsInterpolation || (s.needsInterpolation = e.shaderStage === "fragment"), s;
  }
  setup(e) {
    this.setupVarying(e), e.flowNodeFromShaderStage(Au.VERTEX, this.node);
  }
  analyze(e) {
    this.setupVarying(e), e.flowNodeFromShaderStage(Au.VERTEX, this.node);
  }
  generate(e) {
    const t = e.getSubBuildProperty("property", e.currentStack), s = e.getNodeProperties(this), n = this.setupVarying(e);
    if (s[t] === void 0) {
      const i = this.getNodeType(e), r = e.getPropertyName(n, Au.VERTEX);
      e.flowNodeFromShaderStage(Au.VERTEX, s.node, i, r), s[t] = r;
    }
    return e.getPropertyName(n);
  }
}
const ca = Xe(x3).setParameterLength(1, 2);
const YT = (o) => ca(o);
re("toVarying", ca);
re("toVertexStage", YT);
const KT = j(([o]) => {
  const e = o.mul(0.9478672986).add(0.0521327014).pow(2.4), t = o.mul(0.0773993808), s = o.lessThanEqual(0.04045);
  return tt(e, t, s);
}).setLayout({
  name: "sRGBTransferEOTF",
  type: "vec3",
  inputs: [{ name: "color", type: "vec3" }]
});
const ZT = j(([o]) => {
  const e = o.pow(0.41666).mul(1.055).sub(0.055), t = o.mul(12.92), s = o.lessThanEqual(31308e-7);
  return tt(e, t, s);
}).setLayout({
  name: "sRGBTransferOETF",
  type: "vec3",
  inputs: [{ name: "color", type: "vec3" }]
});
const My = "WorkingColorSpace";
const b3 = "OutputColorSpace";
class Sy extends ns {
  static get type() {
    return "ColorSpaceNode";
  }
  constructor(e, t, s) {
    super("vec4"), this.colorNode = e, this.source = t, this.target = s;
  }
  resolveColorSpace(e, t) {
    return t === My ? lt.workingColorSpace : t === b3 ? e.context.outputColorSpace || e.renderer.outputColorSpace : t;
  }
  setup(e) {
    const { colorNode: t } = this, s = this.resolveColorSpace(e, this.source), n = this.resolveColorSpace(e, this.target);
    let i = t;
    return lt.enabled === false || s === n || !s || !n || (lt.getTransfer(s) === je && (i = Le(KT(i.rgb), i.a)), lt.getPrimaries(s) !== lt.getPrimaries(n) && (i = Le($s(lt._getMatrix(new Ws(), s, n)).mul(i.rgb), i.a)), lt.getTransfer(n) === je && (i = Le(ZT(i.rgb), i.a))), i;
  }
}
const QT = (o, e) => new Sy(Ee(o), My, e);
const g0 = (o, e) => new Sy(Ee(o), e, My);
const w3 = (o, e, t) => new Sy(Ee(o), e, t);
re("workingToColorSpace", QT);
re("colorSpaceToWorking", g0);
let _3 = class extends oc {
  static get type() {
    return "ReferenceElementNode";
  }
  constructor(e, t) {
    super(e, t), this.referenceNode = e, this.isReferenceElementNode = true;
  }
  generateNodeType() {
    return this.referenceNode.uniformType;
  }
  generate(e) {
    const t = super.generate(e), s = this.referenceNode.getNodeType(), n = this.getNodeType();
    return e.format(t, s, n);
  }
};
class JT extends Be {
  static get type() {
    return "ReferenceBaseNode";
  }
  constructor(e, t, s = null, n = null) {
    super(), this.property = e, this.uniformType = t, this.object = s, this.count = n, this.properties = e.split("."), this.reference = s, this.node = null, this.group = null, this.updateType = De.OBJECT;
  }
  setGroup(e) {
    return this.group = e, this;
  }
  element(e) {
    return new _3(this, Ee(e));
  }
  setNodeType(e) {
    const t = ke(null, e);
    this.group !== null && t.setGroup(this.group), this.node = t;
  }
  generateNodeType(e) {
    return this.node === null && (this.updateReference(e), this.updateValue()), this.node.getNodeType(e);
  }
  getValueFromReference(e = this.reference) {
    const { properties: t } = this;
    let s = e[t[0]];
    for (let n = 1; n < t.length; n++) s = s[t[n]];
    return s;
  }
  updateReference(e) {
    return this.reference = this.object !== null ? this.object : e.object, this.reference;
  }
  setup() {
    return this.updateValue(), this.node;
  }
  update() {
    this.updateValue();
  }
  updateValue() {
    this.node === null && this.setNodeType(this.uniformType);
    const e = this.getValueFromReference();
    Array.isArray(e) ? this.node.array = e : this.node.value = e;
  }
}
class M3 extends JT {
  static get type() {
    return "RendererReferenceNode";
  }
  constructor(e, t, s = null) {
    super(e, t, s), this.renderer = s, this.setGroup(Pe);
  }
  updateReference(e) {
    return this.reference = this.renderer !== null ? this.renderer : e.renderer, this.reference;
  }
}
const eM = (o, e, t = null) => new M3(o, e, t);
class S3 extends ns {
  static get type() {
    return "ToneMappingNode";
  }
  constructor(e, t = sM, s = null) {
    super("vec3"), this._toneMapping = e, this.exposureNode = t, this.colorNode = s;
  }
  customCacheKey() {
    return Ou(this._toneMapping);
  }
  setToneMapping(e) {
    return this._toneMapping = e, this;
  }
  getToneMapping() {
    return this._toneMapping;
  }
  setup(e) {
    const t = this.colorNode || e.context.color, s = this._toneMapping;
    if (s === Oa) return t;
    let n = null;
    const i = e.renderer.library.getToneMappingFunction(s);
    return i !== null ? n = Le(i(t.rgb, this.exposureNode), t.a) : (ge("ToneMappingNode: Unsupported Tone Mapping configuration.", s), n = t), n;
  }
}
const tM = (o, e, t) => new S3(o, Ee(e), Ee(t));
const sM = eM("toneMappingExposure", "float");
re("toneMapping", (o, e, t) => tM(e, t, o));
const wb = /* @__PURE__ */ new WeakMap();
function _b(o, e) {
  let t = wb.get(o);
  return t === void 0 && (t = new F1(o, e), wb.set(o, t)), t;
}
class vo extends H1 {
  static get type() {
    return "BufferAttributeNode";
  }
  constructor(e, t = null, s = 0, n = 0) {
    super(e, t), this.isBufferNode = true, this.bufferType = t, this.bufferStride = s, this.bufferOffset = n, this.usage = bl, this.instanced = false, this.attribute = null, this.global = true, e && e.isBufferAttribute === true && e.itemSize <= 4 && (this.attribute = e, this.usage = e.usage, this.instanced = e.isInstancedBufferAttribute);
  }
  getHash(e) {
    let t;
    if (this.bufferStride === 0 && this.bufferOffset === 0) {
      let s = e.globalCache.getData(this.value);
      s === void 0 && (s = { node: this }, e.globalCache.setData(this.value, s)), t = s.node.id;
    } else t = this.id;
    return String(t);
  }
  generateNodeType(e) {
    return this.bufferType === null && (this.bufferType = e.getTypeFromAttribute(this.attribute)), this.bufferType;
  }
  setup(e) {
    if (this.attribute !== null) return;
    const t = this.getNodeType(e), s = e.getTypeLength(t), n = this.value, i = this.bufferStride || s, r = this.bufferOffset;
    let a;
    n.isInterleavedBuffer === true ? a = n : n.isBufferAttribute === true ? a = _b(n.array, i) : a = _b(n, i);
    const c = new Yf(a, s, r);
    a.setUsage(this.usage), this.attribute = c, this.attribute.isInstancedBufferAttribute = this.instanced;
  }
  generate(e) {
    const t = this.getNodeType(e), s = e.getBufferAttributeFromNode(this, t), n = e.getPropertyName(s);
    let i = null;
    return e.shaderStage === "vertex" || e.shaderStage === "compute" ? (this.name = n, i = n) : i = ca(this).build(e, t), i;
  }
  getInputType() {
    return "bufferAttribute";
  }
  setUsage(e) {
    return this.usage = e, this.attribute && this.attribute.isBufferAttribute === true && (this.attribute.usage = e), this;
  }
  setInstanced(e) {
    return this.instanced = e, this;
  }
}
function y0(o, e = null, t = 0, s = 0, n = bl, i = false) {
  return e === "mat3" || e === null && o.itemSize === 9 ? $s(
    new vo(o, "vec3", 9, 0).setUsage(n).setInstanced(i),
    new vo(o, "vec3", 9, 3).setUsage(n).setInstanced(i),
    new vo(o, "vec3", 9, 6).setUsage(n).setInstanced(i)
  ) : e === "mat4" || e === null && o.itemSize === 16 ? Qo(
    new vo(o, "vec4", 16, 0).setUsage(n).setInstanced(i),
    new vo(o, "vec4", 16, 4).setUsage(n).setInstanced(i),
    new vo(o, "vec4", 16, 8).setUsage(n).setInstanced(i),
    new vo(o, "vec4", 16, 12).setUsage(n).setInstanced(i)
  ) : new vo(o, e, t, s).setUsage(n);
}
const vy = (o, e = null, t = 0, s = 0) => y0(o, e, t, s);
const v3 = (o, e = null, t = 0, s = 0) => y0(o, e, t, s, sa);
const Sf = (o, e = null, t = 0, s = 0) => y0(o, e, t, s, bl, true);
const Ig = (o, e = null, t = 0, s = 0) => y0(o, e, t, s, sa, true);
re("toAttribute", (o) => vy(o.value));
class Gt extends Be {
  static get type() {
    return "IndexNode";
  }
  constructor(e) {
    super("uint"), this.scope = e, this.isIndexNode = true;
  }
  generate(e) {
    const t = this.getNodeType(e), s = this.scope;
    let n;
    if (s === Gt.VERTEX) n = e.getVertexIndex();
    else if (s === Gt.INSTANCE) n = e.getInstanceIndex();
    else if (s === Gt.DRAW) n = e.getDrawIndex();
    else if (s === Gt.INVOCATION_LOCAL) n = e.getInvocationLocalIndex();
    else if (s === Gt.INVOCATION_SUBGROUP) n = e.getInvocationSubgroupIndex();
    else if (s === Gt.SUBGROUP) n = e.getSubgroupIndex();
    else throw new Error("THREE.IndexNode: Unknown scope: " + s);
    let i;
    return e.shaderStage === "vertex" || e.shaderStage === "compute" ? i = n : i = ca(this).build(e, t), i;
  }
}
Gt.VERTEX = "vertex";
Gt.INSTANCE = "instance";
Gt.SUBGROUP = "subgroup";
Gt.INVOCATION_LOCAL = "invocationLocal";
Gt.INVOCATION_SUBGROUP = "invocationSubgroup";
Gt.DRAW = "draw";
const nM = ve(Gt, Gt.VERTEX);
const Gi = ve(Gt, Gt.INSTANCE);
const A3 = ve(Gt, Gt.SUBGROUP);
const R3 = ve(Gt, Gt.INVOCATION_SUBGROUP);
const N3 = ve(Gt, Gt.INVOCATION_LOCAL);
const iM = ve(Gt, Gt.DRAW);
class C3 extends Be {
  static get type() {
    return "ComputeNode";
  }
  constructor(e, t) {
    super("void"), this.isComputeNode = true, this.computeNode = e, this.workgroupSize = t, this.count = null, this.dispatchSize = null, this.version = 1, this.name = "", this.updateBeforeType = De.OBJECT, this.onInitFunction = null, this.countNode = null;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  setName(e) {
    return this.name = e, this;
  }
  label(e) {
    return Te(
      'TSL: "label()" has been deprecated. Use "setName()" instead.',
      new os()
    ), this.setName(e);
  }
  onInit(e) {
    return this.onInitFunction = e, this;
  }
  updateBefore({ renderer: e }) {
    e.compute(this);
  }
  setup(e) {
    this.count !== null && this.countNode === null && (this.countNode = ke(this.count, "uint").onObjectUpdate(
      () => this.count
    ));
    const t = this.computeNode.build(e);
    if (t) {
      const s = e.getNodeProperties(this);
      s.outputComputeNode = t.outputNode, t.outputNode = null;
    }
    return t;
  }
  generate(e, t) {
    const { shaderStage: s } = e;
    if (s === "compute") {
      const n = this.computeNode.build(e, "void");
      if (n !== "" && e.addLineFlowCode(n, this), this.count !== null && e.allowEarlyReturns === true) {
        const i = this.countNode.build(e, "uint"), r = Gi.build(e, "uint");
        e.flow.code = `${e.tab}if ( ${r} >= ${i} ) { return; }

${e.flow.code}`;
      }
    } else {
      const i = e.getNodeProperties(this).outputComputeNode;
      if (i) return i.build(e, t);
    }
  }
}
const Ay = (o, e = [64]) => {
  (e.length === 0 || e.length > 3) && ge(
    "TSL: compute() workgroupSize must have 1, 2, or 3 elements",
    new os()
  );
  for (let t = 0; t < e.length; t++) {
    const s = e[t];
    (typeof s != "number" || s <= 0 || !Number.isInteger(s)) && ge(
      `TSL: compute() workgroupSize element at index [ ${t} ] must be a positive integer`,
      new os()
    );
  }
  for (; e.length < 3; ) e.push(1);
  return new C3(Ee(o), e);
};
const rM = (o, e, t) => {
  const s = Ay(o, t);
  return typeof e == "number" ? s.count = e : s.dispatchSize = e, s;
};
re("compute", rM);
re("computeKernel", Ay);
class E3 extends Be {
  static get type() {
    return "IsolateNode";
  }
  constructor(e, t = true) {
    super(), this.node = e, this.parent = t, this.isIsolateNode = true;
  }
  generateNodeType(e) {
    const t = e.getCache(), s = e.getCacheFromNode(this, this.parent);
    e.setCache(s);
    const n = this.node.getNodeType(e);
    return e.setCache(t), n;
  }
  build(e, ...t) {
    const s = e.getCache(), n = e.getCacheFromNode(this, this.parent);
    e.setCache(n);
    const i = this.node.build(e, ...t);
    return e.setCache(s), i;
  }
  setParent(e) {
    return this.parent = e, this;
  }
  getParent() {
    return this.parent;
  }
}
const hl = (o) => new E3(Ee(o));
function oM(o, e = true) {
  return Te('TSL: "cache()" has been deprecated. Use "isolate()" instead.'), hl(o).setParent(e);
}
re("cache", oM);
re("isolate", hl);
class B3 extends Be {
  static get type() {
    return "BypassNode";
  }
  constructor(e, t) {
    super(), this.isBypassNode = true, this.outputNode = e, this.callNode = t;
  }
  generateNodeType(e) {
    return this.outputNode.getNodeType(e);
  }
  generate(e) {
    const t = this.callNode.build(e, "void");
    return t !== "" && e.addLineFlowCode(t, this), this.outputNode.build(e);
  }
}
const aM = Xe(B3).setParameterLength(2);
re("bypass", aM);
const Ry = j(([o, e, t, s = k(0), n = k(1), i = Jn(false)]) => {
  let r = o.sub(e).div(t.sub(e));
  return vl(i) && (r = r.clamp()), r.mul(n.sub(s)).add(s);
});
function cM(o, e, t, s = k(0), n = k(1)) {
  return Ry(o, e, t, s, n, true);
}
re("remap", Ry);
re("remapClamp", cM);
class bp extends Be {
  static get type() {
    return "ExpressionNode";
  }
  constructor(e = "", t = "void") {
    super(t), this.snippet = e;
  }
  generate(e, t) {
    const s = this.getNodeType(e), n = this.snippet;
    if (s === "void") e.addLineFlowCode(n, this);
    else return e.format(n, s, t);
  }
}
const qn = Xe(bp).setParameterLength(1, 2);
const lM = (o) => (o ? un(o, qn("discard")) : qn("discard")).toStack();
const F3 = () => qn("return").toStack();
re("discard", lM);
class k3 extends ns {
  static get type() {
    return "RenderOutputNode";
  }
  constructor(e, t, s) {
    super("vec4"), this.colorNode = e, this._toneMapping = t, this.outputColorSpace = s, this.isRenderOutputNode = true;
  }
  setToneMapping(e) {
    return this._toneMapping = e, this;
  }
  getToneMapping() {
    return this._toneMapping;
  }
  setup({ context: e }) {
    let t = this.colorNode || e.color;
    const s = (this._toneMapping !== null ? this._toneMapping : e.toneMapping) || Oa, n = (this.outputColorSpace !== null ? this.outputColorSpace : e.outputColorSpace) || yi;
    return s !== Oa && (t = t.toneMapping(s)), n !== yi && n !== lt.workingColorSpace && (t = t.workingToColorSpace(n)), t;
  }
}
const Ny = (o, e = null, t = null) => new k3(Ee(o), e, t);
re("renderOutput", Ny);
class L3 extends ns {
  static get type() {
    return "DebugNode";
  }
  constructor(e, t = null) {
    super(), this.node = e, this.callback = t;
  }
  generateNodeType(e) {
    return this.node.getNodeType(e);
  }
  setup(e) {
    return this.node.build(e);
  }
  analyze(e) {
    return this.node.build(e);
  }
  generate(e) {
    const t = this.callback, s = this.node.build(e);
    if (t !== null) t(e, s);
    else {
      const n = "--- TSL debug - " + e.shaderStage + " shader ---", i = "-".repeat(n.length);
      let r = "";
      r += "// #" + n + `#
`, r += e.flow.code.replace(/^\t/gm, "") + `
`, r += "/* ... */ " + s + ` /* ... */
`, r += "// #" + i + `#
`, Cg(r);
    }
    return s;
  }
}
const uM = (o, e = null) => new L3(Ee(o), e).toStack();
re("debug", uM);
class hM extends Yi {
  constructor() {
    super(), this._renderer = null, this.currentFrame = null;
  }
  get nodeFrame() {
    return this._renderer._nodes.nodeFrame;
  }
  setRenderer(e) {
    return this._renderer = e, this;
  }
  getRenderer() {
    return this._renderer;
  }
  init() {
  }
  begin() {
  }
  finish() {
  }
  inspect() {
  }
  computeAsync() {
  }
  beginCompute() {
  }
  finishCompute() {
  }
  beginRender() {
  }
  finishRender() {
  }
  copyTextureToTexture() {
  }
  copyFramebufferToTexture() {
  }
}
class P3 extends Be {
  static get type() {
    return "InspectorNode";
  }
  constructor(e, t = "", s = null) {
    super(), this.node = e, this.name = t, this.callback = s, this.updateType = De.FRAME, this.isInspectorNode = true;
  }
  getName() {
    return this.name || this.node.name;
  }
  update(e) {
    e.renderer.inspector.inspect(this);
  }
  generateNodeType(e) {
    return this.node.getNodeType(e);
  }
  setup(e) {
    let t = this.node;
    return e.context.inspector === true && this.callback !== null && (t = this.callback(t)), e.renderer.backend.isWebGPUBackend !== true && e.renderer.inspector.constructor !== hM && Pt('TSL: ".toInspector()" is only available with WebGPU.'), t;
  }
}
function dM(o, e = "", t = null) {
  return o = Ee(o), o.before(new P3(o, e, t));
}
re("toInspector", dM);
function I3(o) {
  Te(
    "TSL: AddNodeElement has been removed in favor of tree-shaking. Trying add",
    o
  );
}
class pM extends Be {
  static get type() {
    return "AttributeNode";
  }
  constructor(e, t = null) {
    super(t), this.global = true, this._attributeName = e;
  }
  getHash(e) {
    return this.getAttributeName(e);
  }
  generateNodeType(e) {
    let t = this.nodeType;
    if (t === null) {
      const s = this.getAttributeName(e);
      if (e.hasGeometryAttribute(s)) {
        const n = e.geometry.getAttribute(s);
        t = e.getTypeFromAttribute(n);
      } else t = "float";
    }
    return t;
  }
  setAttributeName(e) {
    return this._attributeName = e, this;
  }
  getAttributeName() {
    return this._attributeName;
  }
  generate(e) {
    const t = this.getAttributeName(e), s = this.getNodeType(e);
    if (e.hasGeometryAttribute(t) === true) {
      const i = e.geometry.getAttribute(t), r = e.getTypeFromAttribute(i), a = e.getAttribute(t, r);
      return e.shaderStage === "vertex" ? e.format(a.name, r, s) : ca(this).build(e, s);
    } else
      return Te(`AttributeNode: Vertex attribute "${t}" not found on geometry.`), e.generateConst(s);
  }
  serialize(e) {
    super.serialize(e), e.global = this.global, e._attributeName = this._attributeName;
  }
  deserialize(e) {
    super.deserialize(e), this.global = e.global, this._attributeName = e._attributeName;
  }
}
const ho = (o, e = null) => new pM(o, e);
const Et = (o = 0) => ho("uv" + (o > 0 ? o : ""), "vec2");
class D3 extends Be {
  static get type() {
    return "TextureSizeNode";
  }
  constructor(e, t = null) {
    super("uvec2"), this.isTextureSizeNode = true, this.textureNode = e, this.levelNode = t;
  }
  generate(e, t) {
    const s = this.textureNode.build(e, "property"), n = this.levelNode === null ? "0" : this.levelNode.build(e, "int");
    return e.format(
      `${e.getMethod("textureDimensions")}( ${s}, ${n} )`,
      this.getNodeType(e),
      t
    );
  }
}
const Jo = Xe(D3).setParameterLength(1, 2);
class z3 extends wh {
  static get type() {
    return "MaxMipLevelNode";
  }
  constructor(e) {
    super(0), this._textureNode = e, this.updateType = De.FRAME;
  }
  get textureNode() {
    return this._textureNode;
  }
  get texture() {
    return this._textureNode.value;
  }
  update() {
    const e = this.texture, t = e.images, s = t && t.length > 0 ? t[0] && t[0].image || t[0] : e.image;
    if (s && s.width !== void 0) {
      const { width: n, height: i } = s;
      this.value = Math.log2(Math.max(n, i));
    }
  }
}
const Cy = Xe(z3).setParameterLength(1);
class fM extends Error {
  constructor(e, t = null) {
    super(e), this.name = "NodeError", this.stackTrace = t;
  }
}
const Ey = new hs();
class kr extends wh {
  static get type() {
    return "TextureNode";
  }
  constructor(e = Ey, t = null, s = null, n = null) {
    super(e), this.isTextureNode = true, this.uvNode = t, this.levelNode = s, this.biasNode = n, this.compareNode = null, this.depthNode = null, this.gradNode = null, this.offsetNode = null, this.sampler = true, this.updateMatrix = false, this.updateType = De.NONE, this.referenceNode = null, this._value = e, this._matrixUniform = null, this._flipYUniform = null, this.setUpdateMatrix(t === null);
  }
  set value(e) {
    this.referenceNode ? this.referenceNode.value = e : this._value = e;
  }
  get value() {
    return this.referenceNode ? this.referenceNode.value : this._value;
  }
  getUniformHash() {
    return this.value.uuid;
  }
  generateNodeType() {
    return this.value.isDepthTexture === true ? "float" : this.value.type === Kt ? "uvec4" : this.value.type === Ks ? "ivec4" : "vec4";
  }
  getInputType() {
    return "texture";
  }
  getDefaultUV() {
    return Et(this.value.channel);
  }
  updateReference() {
    return this.value;
  }
  getTransformedUV(e) {
    return this._matrixUniform === null && (this._matrixUniform = ke(this.value.matrix)), this._matrixUniform.mul(q(e, 1)).xy;
  }
  setUpdateMatrix(e) {
    return this.updateMatrix = e, this;
  }
  setupUV(e, t) {
    return e.isFlipY() && (this._flipYUniform === null && (this._flipYUniform = ke(false)), t = t.toVar(), this.sampler ? t = this._flipYUniform.select(t.flipY(), t) : t = this._flipYUniform.select(
      t.setY(O(Jo(this, this.levelNode).y).sub(t.y).sub(1)),
      t
    )), t;
  }
  setup(e) {
    const t = e.getNodeProperties(this);
    t.referenceNode = this.referenceNode;
    const s = this.value;
    if (!s || s.isTexture !== true)
      throw new fM(
        "THREE.TSL: `texture( value )` function expects a valid instance of THREE.Texture().",
        this.stackTrace
      );
    const n = j(() => {
      let c = this.uvNode;
      return (c === null || e.context.forceUVContext === true) && e.context.getUV && (c = e.context.getUV(this, e)), c || (c = this.getDefaultUV()), this.updateMatrix === true && (c = this.getTransformedUV(c)), c = this.setupUV(e, c), this.updateType = this._matrixUniform !== null || this._flipYUniform !== null ? De.OBJECT : De.NONE, c;
    })();
    let i = this.levelNode;
    i === null && e.context.getTextureLevel && (i = e.context.getTextureLevel(this));
    let r = null, a = null;
    if (this.compareNode !== null)
      if (e.renderer.hasCompatibility(sc.TEXTURE_COMPARE)) r = this.compareNode;
      else {
        const c = s.compareFunction;
        c === null || c === N1 || c === Il || c === uf || c === xl ? a = this.compareNode : (r = this.compareNode, Pt(
          'TSL: Only "LessCompare", "LessEqualCompare", "GreaterCompare" and "GreaterEqualCompare" are supported for depth texture comparison fallback.'
        ));
      }
    t.uvNode = n, t.levelNode = i, t.biasNode = this.biasNode, t.compareNode = r, t.compareStepNode = a, t.gradNode = this.gradNode, t.depthNode = this.depthNode, t.offsetNode = this.offsetNode;
  }
  generateUV(e, t) {
    return t.build(e, this.sampler === true ? "vec2" : "ivec2");
  }
  generateOffset(e, t) {
    return t.build(e, "ivec2");
  }
  generateSnippet(e, t, s, n, i, r, a, c, l) {
    const u = this.value;
    let h;
    return i ? h = e.generateTextureBias(u, t, s, i, r, l) : c ? h = e.generateTextureGrad(u, t, s, c, r, l) : a ? h = e.generateTextureCompare(u, t, s, a, r, l) : this.sampler === false ? h = e.generateTextureLoad(u, t, s, n, r, l) : n ? h = e.generateTextureLevel(u, t, s, n, r, l) : h = e.generateTexture(u, t, s, r, l), h;
  }
  generate(e, t) {
    const s = this.value, n = e.getNodeProperties(this), i = super.generate(e, "property");
    if (/^sampler/.test(t)) return i + "_sampler";
    if (e.isReference(t)) return i;
    {
      const r = e.getDataFromNode(this), a = this.getNodeType(e);
      let c = r.propertyName;
      if (c === void 0) {
        const {
          uvNode: u,
          levelNode: h,
          biasNode: d,
          compareNode: p,
          compareStepNode: f,
          depthNode: m,
          gradNode: g,
          offsetNode: y
        } = n, x = this.generateUV(e, u), v = h ? h.build(e, "float") : null, w = d ? d.build(e, "float") : null, S = m ? m.build(e, "int") : null, T = p ? p.build(e, "float") : null, M = f ? f.build(e, "float") : null, b = g ? [g[0].build(e, "vec2"), g[1].build(e, "vec2")] : null, R = y ? this.generateOffset(e, y) : null;
        let N = S;
        N === null && s.isArrayTexture && this.isTexture3DNode !== true && (N = "0");
        const C = e.getVarFromNode(this);
        c = e.getPropertyName(C);
        let B = this.generateSnippet(e, i, x, v, w, N, T, b, R);
        if (M !== null) {
          const E = s.compareFunction;
          E === uf || E === xl ? B = Ja(qn(B, a), qn(M, "float")).build(e, a) : B = Ja(qn(M, "float"), qn(B, a)).build(e, a);
        }
        e.addLineFlowCode(`${c} = ${B}`, this), r.snippet = B, r.propertyName = c;
      }
      let l = c;
      return e.needsToWorkingColorSpace(s) && (l = g0(qn(l, a), s.colorSpace).setup(e).build(e, a)), e.format(l, a, t);
    }
  }
  setSampler(e) {
    return this.sampler = e, this;
  }
  getSampler() {
    return this.sampler;
  }
  sample(e) {
    const t = this.clone();
    return t.uvNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  load(e) {
    return this.sample(e).setSampler(false);
  }
  blur(e) {
    const t = this.clone();
    t.biasNode = Ee(e).mul(Cy(t)), t.referenceNode = this.getBase();
    const s = t.value;
    return t.generateMipmaps === false && (s && s.generateMipmaps === false || s.minFilter === zt || s.magFilter === zt) && (Te(
      "TSL: texture().blur() requires mipmaps and sampling. Use .generateMipmaps=true and .minFilter/.magFilter=THREE.LinearFilter in the Texture."
    ), t.biasNode = null), Ee(t);
  }
  level(e) {
    const t = this.clone();
    return t.levelNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  size(e) {
    return Jo(this, e);
  }
  bias(e) {
    const t = this.clone();
    return t.biasNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  getBase() {
    return this.referenceNode ? this.referenceNode.getBase() : this;
  }
  compare(e) {
    const t = this.clone();
    return t.compareNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  grad(e, t) {
    const s = this.clone();
    return s.gradNode = [Ee(e), Ee(t)], s.referenceNode = this.getBase(), Ee(s);
  }
  depth(e) {
    const t = this.clone();
    return t.depthNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  offset(e) {
    const t = this.clone();
    return t.offsetNode = Ee(e), t.referenceNode = this.getBase(), Ee(t);
  }
  serialize(e) {
    super.serialize(e), e.value = this.value.toJSON(e.meta).uuid, e.sampler = this.sampler, e.updateMatrix = this.updateMatrix, e.updateType = this.updateType;
  }
  deserialize(e) {
    super.deserialize(e), this.value = e.meta.textures[e.value], this.sampler = e.sampler, this.updateMatrix = e.updateMatrix, this.updateType = e.updateType;
  }
  update() {
    const e = this.value, t = this._matrixUniform;
    t !== null && (t.value = e.matrix), e.matrixAutoUpdate === true && e.updateMatrix();
    const s = this._flipYUniform;
    s !== null && (s.value = e.image instanceof ImageBitmap && e.flipY === true || e.isRenderTargetTexture === true || e.isFramebufferTexture === true || e.isDepthTexture === true);
  }
  clone() {
    const e = new this.constructor(
      this.value,
      this.uvNode,
      this.levelNode,
      this.biasNode
    );
    return e.sampler = this.sampler, e.depthNode = this.depthNode, e.compareNode = this.compareNode, e.gradNode = this.gradNode, e.offsetNode = this.offsetNode, e;
  }
}
const U3 = Xe(kr).setParameterLength(1, 4).setName("texture");
const ht = (o = Ey, e = null, t = null, s = null) => {
  let n;
  return o && o.isTextureNode === true ? (n = Ee(o.clone()), n.referenceNode = o.getBase(), e !== null && (n.uvNode = Ee(e)), t !== null && (n.levelNode = Ee(t)), s !== null && (n.biasNode = Ee(s))) : n = U3(o, e, t, s), n;
};
const O3 = (o = Ey) => ht(o);
const es = (...o) => ht(...o).setSampler(false);
const V3 = (o, e, t) => ht(o, e).level(t);
const G3 = (o) => (o.isNode === true ? o : ht(o)).convert("sampler");
const $3 = (o) => (o.isNode === true ? o : ht(o)).convert("samplerComparison");
class By extends wh {
  static get type() {
    return "BufferNode";
  }
  constructor(e, t, s = 0) {
    super(e, t), this.isBufferNode = true, this.bufferType = t, this.bufferCount = s, this.updateRanges = [];
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  getElementType(e) {
    return this.getNodeType(e);
  }
  getInputType() {
    return "buffer";
  }
}
const Th = (o, e, t) => new By(o, e, t);
class W3 extends oc {
  static get type() {
    return "UniformArrayElementNode";
  }
  constructor(e, t) {
    super(e, t), this.isArrayBufferElementNode = true;
  }
  generate(e) {
    const t = super.generate(e), s = this.getNodeType(e), n = this.node.getPaddedType();
    return e.format(t, n, s);
  }
}
class H3 extends By {
  static get type() {
    return "UniformArrayNode";
  }
  constructor(e, t = null) {
    super(null), this.array = e, this.elementType = t === null ? Xo(e[0]) : t, this.paddedType = this.getPaddedType(), this.updateType = De.RENDER, this.isArrayBufferNode = true;
  }
  generateNodeType() {
    return this.paddedType;
  }
  getElementType() {
    return this.elementType;
  }
  getPaddedType() {
    const e = this.elementType;
    let t = "vec4";
    return e === "mat2" ? t = "mat2" : /mat/.test(e) === true ? t = "mat4" : e.charAt(0) === "i" ? t = "ivec4" : e.charAt(0) === "u" && (t = "uvec4"), t;
  }
  update() {
    const { array: e, value: t } = this, s = this.elementType;
    if (s === "float" || s === "int" || s === "uint")
      for (let n = 0; n < e.length; n++) {
        const i = n * 4;
        t[i] = e[n];
      }
    else if (s === "color")
      for (let n = 0; n < e.length; n++) {
        const i = n * 4, r = e[n];
        t[i] = r.r, t[i + 1] = r.g, t[i + 2] = r.b || 0;
      }
    else if (s === "mat2")
      for (let n = 0; n < e.length; n++) {
        const i = n * 4, r = e[n];
        t[i] = r.elements[0], t[i + 1] = r.elements[1], t[i + 2] = r.elements[2], t[i + 3] = r.elements[3];
      }
    else if (s === "mat3")
      for (let n = 0; n < e.length; n++) {
        const i = n * 16, r = e[n];
        t[i] = r.elements[0], t[i + 1] = r.elements[1], t[i + 2] = r.elements[2], t[i + 4] = r.elements[3], t[i + 5] = r.elements[4], t[i + 6] = r.elements[5], t[i + 8] = r.elements[6], t[i + 9] = r.elements[7], t[i + 10] = r.elements[8], t[i + 15] = 1;
      }
    else if (s === "mat4")
      for (let n = 0; n < e.length; n++) {
        const i = n * 16, r = e[n];
        for (let a = 0; a < r.elements.length; a++) t[i + a] = r.elements[a];
      }
    else
      for (let n = 0; n < e.length; n++) {
        const i = n * 4, r = e[n];
        t[i] = r.x, t[i + 1] = r.y, t[i + 2] = r.z || 0, t[i + 3] = r.w || 0;
      }
  }
  setup(e) {
    const t = this.array.length, s = this.elementType;
    let n = Float32Array;
    const i = this.paddedType, r = e.getTypeLength(i);
    return s.charAt(0) === "i" && (n = Int32Array), s.charAt(0) === "u" && (n = Uint32Array), this.value = new n(t * r), this.bufferCount = t, this.bufferType = i, this.update(), super.setup(e);
  }
  element(e) {
    return new W3(this, Ee(e));
  }
}
const ln = (o, e) => new H3(o, e);
class q3 extends Be {
  constructor(e) {
    super("float"), this.name = e, this.isBuiltinNode = true;
  }
  generate() {
    return this.name;
  }
}
const fo = Xe(q3).setParameterLength(1);
let ou;
let au;
class Dt extends Be {
  static get type() {
    return "ScreenNode";
  }
  constructor(e) {
    super(), this.scope = e, this._output = null, this.isViewportNode = true;
  }
  generateNodeType() {
    return this.scope === Dt.DPR ? "float" : this.scope === Dt.VIEWPORT ? "vec4" : "vec2";
  }
  getUpdateType() {
    let e = De.NONE;
    return (this.scope === Dt.SIZE || this.scope === Dt.VIEWPORT || this.scope === Dt.DPR) && (e = De.RENDER), this.updateType = e, e;
  }
  update({ renderer: e }) {
    const t = e.getRenderTarget();
    this.scope === Dt.VIEWPORT ? t !== null ? au.copy(t.viewport) : (e.getViewport(au), au.multiplyScalar(e.getPixelRatio())) : this.scope === Dt.DPR ? this._output.value = e.getPixelRatio() : t !== null ? (ou.width = t.width, ou.height = t.height) : e.getDrawingBufferSize(ou);
  }
  setup() {
    const e = this.scope;
    let t = null;
    return e === Dt.SIZE ? t = ke(ou || (ou = new qe())) : e === Dt.VIEWPORT ? t = ke(au || (au = new ot())) : e === Dt.DPR ? t = ke(1) : t = xe(cc.div(ec)), this._output = t, t;
  }
  generate(e) {
    if (this.scope === Dt.COORDINATE) {
      let t = e.getFragCoord();
      if (e.isFlipY()) {
        const s = e.getNodeProperties(ec).outputNode.build(e);
        t = `${e.getType("vec2")}( ${t}.x, ${s}.y - ${t}.y )`;
      }
      return t;
    }
    return super.generate(e);
  }
}
Dt.COORDINATE = "coordinate";
Dt.VIEWPORT = "viewport";
Dt.SIZE = "size";
Dt.UV = "uv";
Dt.DPR = "dpr";
const mM = ve(Dt, Dt.DPR);
const Cr = ve(Dt, Dt.UV);
const ec = ve(Dt, Dt.SIZE);
const cc = ve(Dt, Dt.COORDINATE);
const Fy = ve(Dt, Dt.VIEWPORT);
const ky = Fy.zw;
const gM = cc.sub(Fy.xy);
const j3 = gM.div(ky);
const X3 = j(
  () => (Te(
    'TSL: "viewportResolution" is deprecated. Use "screenSize" instead.',
    new os()
  ), ec),
  "vec2"
).once()();
let gm = null;
let ld = null;
let ym = null;
let ud = null;
let xm = null;
let hd = null;
let bm = null;
let dd = null;
let wm = null;
let pd = null;
let _m = null;
let fd = null;
let Tm = null;
let md = null;
const la = ke(0, "uint").setName("u_cameraIndex").setGroup(h0("cameraIndex")).toVarying("v_cameraIndex");
const $o = ke("float").setName("cameraNear").setGroup(Pe).onRenderUpdate(({ camera: o }) => o.near);
const Wo = ke("float").setName("cameraFar").setGroup(Pe).onRenderUpdate(({ camera: o }) => o.far);
const lo = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.projectionMatrix);
    ld === null ? ld = ln(t).setGroup(Pe).setName("cameraProjectionMatrices") : ld.array = t, e = ld.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraProjectionMatrix");
  } else
    gm === null && (gm = ke(o.projectionMatrix).setName("cameraProjectionMatrix").setGroup(Pe).onRenderUpdate(({ camera: t }) => t.projectionMatrix)), e = gm;
  return e;
}).once()();
const yM = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.projectionMatrixInverse);
    ud === null ? ud = ln(t).setGroup(Pe).setName("cameraProjectionMatricesInverse") : ud.array = t, e = ud.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraProjectionMatrixInverse");
  } else
    ym === null && (ym = ke(o.projectionMatrixInverse).setName("cameraProjectionMatrixInverse").setGroup(Pe).onRenderUpdate(({ camera: t }) => t.projectionMatrixInverse)), e = ym;
  return e;
}).once()();
const Si = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.matrixWorldInverse);
    hd === null ? hd = ln(t).setGroup(Pe).setName("cameraViewMatrices") : hd.array = t, e = hd.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraViewMatrix");
  } else
    xm === null && (xm = ke(o.matrixWorldInverse).setName("cameraViewMatrix").setGroup(Pe).onRenderUpdate(({ camera: t }) => t.matrixWorldInverse)), e = xm;
  return e;
}).once()();
const Y3 = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.matrixWorld);
    dd === null ? dd = ln(t).setGroup(Pe).setName("cameraWorldMatrices") : dd.array = t, e = dd.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraWorldMatrix");
  } else
    bm === null && (bm = ke(o.matrixWorld).setName("cameraWorldMatrix").setGroup(Pe).onRenderUpdate(({ camera: t }) => t.matrixWorld)), e = bm;
  return e;
}).once()();
const K3 = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.normalMatrix);
    pd === null ? pd = ln(t).setGroup(Pe).setName("cameraNormalMatrices") : pd.array = t, e = pd.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraNormalMatrix");
  } else
    wm === null && (wm = ke(o.normalMatrix).setName("cameraNormalMatrix").setGroup(Pe).onRenderUpdate(({ camera: t }) => t.normalMatrix)), e = wm;
  return e;
}).once()();
const xM = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (let s = 0, n = o.cameras.length; s < n; s++) t.push(new A());
    fd === null ? fd = ln(t).setGroup(Pe).setName("cameraPositions").onRenderUpdate(({ camera: s }, n) => {
      const i = s.cameras, r = n.array;
      for (let a = 0, c = i.length; a < c; a++)
        r[a].setFromMatrixPosition(i[a].matrixWorld);
    }) : fd.array = t, e = fd.element(o.isMultiViewCamera ? fo("gl_ViewID_OVR") : la).toConst("cameraPosition");
  } else
    _m === null && (_m = ke(new A()).setName("cameraPosition").setGroup(Pe).onRenderUpdate(
      ({ camera: t }, s) => s.value.setFromMatrixPosition(t.matrixWorld)
    )), e = _m;
  return e;
}).once()();
const Z3 = j(({ camera: o }) => {
  let e;
  if (o.isArrayCamera && o.cameras.length > 0) {
    const t = [];
    for (const s of o.cameras) t.push(s.viewport);
    md === null ? md = ln(t, "vec4").setGroup(Pe).setName("cameraViewports") : md.array = t, e = md.element(la).toConst("cameraViewport");
  } else
    Tm === null && (Tm = Le(0, 0, ec.x, ec.y).toConst("cameraViewport")), e = Tm;
  return e;
}).once()();
const Tb = new Ti();
class st extends Be {
  static get type() {
    return "Object3DNode";
  }
  constructor(e, t = null) {
    super(), this.scope = e, this.object3d = t, this.updateType = De.OBJECT, this.uniformNode = new wh(null);
  }
  generateNodeType() {
    const e = this.scope;
    if (e === st.WORLD_MATRIX) return "mat4";
    if (e === st.POSITION || e === st.VIEW_POSITION || e === st.DIRECTION || e === st.SCALE)
      return "vec3";
    if (e === st.RADIUS) return "float";
  }
  update(e) {
    const t = this.object3d, s = this.uniformNode, n = this.scope;
    if (n === st.WORLD_MATRIX) s.value = t.matrixWorld;
    else if (n === st.POSITION)
      s.value = s.value || new A(), s.value.setFromMatrixPosition(t.matrixWorld);
    else if (n === st.SCALE)
      s.value = s.value || new A(), s.value.setFromMatrixScale(t.matrixWorld);
    else if (n === st.DIRECTION)
      s.value = s.value || new A(), t.getWorldDirection(s.value);
    else if (n === st.VIEW_POSITION) {
      const i = e.camera;
      s.value = s.value || new A(), s.value.setFromMatrixPosition(t.matrixWorld), s.value.applyMatrix4(i.matrixWorldInverse);
    } else if (n === st.RADIUS) {
      const i = e.object.geometry;
      i.boundingSphere === null && i.computeBoundingSphere(), Tb.copy(i.boundingSphere).applyMatrix4(t.matrixWorld), s.value = Tb.radius;
    }
  }
  generate(e) {
    const t = this.scope;
    return t === st.WORLD_MATRIX ? this.uniformNode.nodeType = "mat4" : t === st.POSITION || t === st.VIEW_POSITION || t === st.DIRECTION || t === st.SCALE ? this.uniformNode.nodeType = "vec3" : t === st.RADIUS && (this.uniformNode.nodeType = "float"), this.uniformNode.build(e);
  }
  serialize(e) {
    super.serialize(e), e.scope = this.scope;
  }
  deserialize(e) {
    super.deserialize(e), this.scope = e.scope;
  }
}
st.WORLD_MATRIX = "worldMatrix";
st.POSITION = "position";
st.SCALE = "scale";
st.VIEW_POSITION = "viewPosition";
st.DIRECTION = "direction";
st.RADIUS = "radius";
const Q3 = Xe(st, st.DIRECTION).setParameterLength(1);
const J3 = Xe(st, st.WORLD_MATRIX).setParameterLength(1);
const eC = Xe(st, st.POSITION).setParameterLength(1);
const tC = Xe(st, st.SCALE).setParameterLength(1);
const sC = Xe(st, st.VIEW_POSITION).setParameterLength(1);
const nC = Xe(st, st.RADIUS).setParameterLength(1);
class wi extends st {
  static get type() {
    return "ModelNode";
  }
  constructor(e) {
    super(e);
  }
  update(e) {
    this.object3d = e.object, super.update(e);
  }
}
const iC = ve(wi, wi.DIRECTION);
const pi = ve(wi, wi.WORLD_MATRIX);
const rC = ve(wi, wi.POSITION);
const oC = ve(wi, wi.SCALE);
const aC = ve(wi, wi.VIEW_POSITION);
const cC = ve(wi, wi.RADIUS);
const bM = ke(new Ws()).onObjectUpdate(
  ({ object: o }, e) => e.value.getNormalMatrix(o.matrixWorld)
);
const lC = ke(new we()).onObjectUpdate(
  ({ object: o }, e) => e.value.copy(o.matrixWorld).invert()
);
const ua = j((o) => o.context.modelViewMatrix || wM).once()().toVar("modelViewMatrix");
const wM = Si.mul(pi);
const Dg = j(
  (o) => (o.context.isHighPrecisionModelViewMatrix = true, ke("mat4").onObjectUpdate(
    ({ object: e, camera: t }) => e.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse, e.matrixWorld)
  ))
).once()().toVar("highpModelViewMatrix");
const zg = j((o) => {
  const e = o.context.isHighPrecisionModelViewMatrix;
  return ke("mat3").onObjectUpdate(
    ({ object: t, camera: s }) => (e !== true && t.modelViewMatrix.multiplyMatrices(
      s.matrixWorldInverse,
      t.matrixWorld
    ), t.normalMatrix.getNormalMatrix(t.modelViewMatrix))
  );
}).once()().toVar("highpModelNormalViewMatrix");
const _M = j(
  (o) => o.shaderStage !== "fragment" ? (Pt("TSL: `clipSpace` is only available in fragment stage."), Le()) : o.context.clipSpace.toVarying("v_clipSpace")
).once()();
const Mh = ho("position", "vec3");
const $t = Mh.toVarying("positionLocal");
const Rl = Mh.toVarying("positionPrevious");
const Er = j(
  (o) => pi.mul($t).xyz.toVarying(o.getSubBuildProperty("v_positionWorld")),
  "vec3"
).once(["POSITION"])();
const Ly = j(
  () => $t.transformDirection(pi).toVarying("v_positionWorldDirection").normalize().toVar("positionWorldDirection"),
  "vec3"
).once(["POSITION"])();
const rs = j((o) => {
  if (o.shaderStage === "fragment" && o.material.vertexNode) {
    const e = yM.mul(_M);
    return e.xyz.div(e.w).toVar("positionView");
  }
  return o.context.setupPositionView().toVarying("v_positionView");
}, "vec3").once(["POSITION", "VERTEX"])();
const Ft = j((o) => {
  let e;
  return o.camera.isOrthographicCamera ? e = q(0, 0, 1) : e = rs.negate().toVarying("v_positionViewDirection").normalize(), e.toVar("positionViewDirection");
}, "vec3").once(["POSITION"])();
class uC extends Be {
  static get type() {
    return "FrontFacingNode";
  }
  constructor() {
    super("bool"), this.isFrontFacingNode = true;
  }
  generate(e) {
    if (e.shaderStage !== "fragment") return "true";
    const { material: t } = e;
    return t.side === Es ? "false" : e.getFrontFacing();
  }
}
const TM = ve(uC);
const Py = k(TM).mul(2).sub(1);
const Wl = j(([o], { material: e }) => {
  const t = e.side;
  return t === Es ? o = o.mul(-1) : t === bt && (o = o.mul(Py)), o;
});
const x0 = ho("normal", "vec3");
const In = j(
  (o) => o.geometry.hasAttribute("normal") === false ? (Te('TSL: Vertex attribute "normal" not found on geometry.'), q(0, 1, 0)) : x0,
  "vec3"
).once()().toVar("normalLocal");
const MM = rs.dFdx().cross(rs.dFdy()).normalize().toVar("normalFlat");
const Nl = j((o) => {
  let e;
  return o.isFlatShading() ? e = MM : e = Iy(In).toVarying("v_normalViewGeometry").normalize(), e;
}, "vec3").once()().toVar("normalViewGeometry");
const SM = j((o) => {
  let e = Nl.transformDirection(Si);
  return o.isFlatShading() !== true && (e = e.toVarying("v_normalWorldGeometry")), e.normalize().toVar("normalWorldGeometry");
}, "vec3").once()();
const ut = j((o) => {
  let e;
  return o.subBuildFn === "NORMAL" || o.subBuildFn === "VERTEX" ? (e = Nl, o.isFlatShading() !== true && (e = Wl(e))) : e = o.context.setupNormal().context({ getUV: null, getTextureLevel: null }), e;
}, "vec3").once(["NORMAL", "VERTEX"])().toVar("normalView");
const ha = ut.transformDirection(Si).toVar("normalWorld");
const Ho = j(({ subBuildFn: o, context: e }) => {
  let t;
  return o === "NORMAL" || o === "VERTEX" ? t = ut : t = e.setupClearcoatNormal().context({ getUV: null, getTextureLevel: null }), t;
}, "vec3").once(["NORMAL", "VERTEX"])().toVar("clearcoatNormalView");
const vM = j(([o, e = pi]) => {
  const t = $s(e), s = o.div(q(t[0].dot(t[0]), t[1].dot(t[1]), t[2].dot(t[2])));
  return t.mul(s).xyz;
});
const Iy = j(([o], e) => {
  const t = e.context.modelNormalViewMatrix;
  if (t) return t.transformDirection(o);
  const s = bM.mul(o);
  return Si.transformDirection(s);
});
const hC = j(
  () => (Te(
    'TSL: "transformedNormalView" is deprecated. Use "normalView" instead.'
  ), ut)
).once(["NORMAL", "VERTEX"])();
const dC = j(
  () => (Te(
    'TSL: "transformedNormalWorld" is deprecated. Use "normalWorld" instead.'
  ), ha)
).once(["NORMAL", "VERTEX"])();
const pC = j(
  () => (Te(
    'TSL: "transformedClearcoatNormalView" is deprecated. Use "clearcoatNormalView" instead.'
  ), Ho)
).once(["NORMAL", "VERTEX"])();
const Mm = new we();
const AM = ke(0).onReference(({ material: o }) => o).onObjectUpdate(({ material: o }) => o.refractionRatio);
const wp = ke(1).onReference(({ material: o }) => o).onObjectUpdate(function({ material: o, scene: e }) {
  return o.envMap ? o.envMapIntensity : e.environmentIntensity;
});
const Dy = ke(new we()).onReference(function(o) {
  return o.material;
}).onObjectUpdate(function({ material: o, scene: e }) {
  const t = e.environment !== null && o.envMap === null ? e.environmentRotation : o.envMapRotation;
  return t ? Mm.makeRotationFromEuler(t).transpose() : Mm.identity(), Mm;
});
const RM = Ft.negate().reflect(ut);
const NM = Ft.negate().refract(ut, AM);
const CM = RM.transformDirection(Si).toVar("reflectVector");
const EM = NM.transformDirection(Si).toVar("reflectVector");
const BM = new Jf();
class fC extends kr {
  static get type() {
    return "CubeTextureNode";
  }
  constructor(e, t = null, s = null, n = null) {
    super(e, t, s, n), this.isCubeTextureNode = true;
  }
  getInputType() {
    return this.value.isDepthTexture === true ? "cubeDepthTexture" : "cubeTexture";
  }
  getDefaultUV() {
    const e = this.value;
    return e.mapping === gl ? CM : e.mapping === Pp ? EM : (ge('CubeTextureNode: Mapping "%s" not supported.', e.mapping), q(0, 0, 0));
  }
  setUpdateMatrix() {
  }
  setupUV(e, t) {
    const s = this.value;
    return s.isDepthTexture === true ? e.renderer.coordinateSystem === xi ? q(t.x, t.y.negate(), t.z) : t : (t = Dy.mul(t), (e.renderer.coordinateSystem === xi || !s.isRenderTargetTexture) && (t = q(t.x.negate(), t.yz)), t);
  }
  generateUV(e, t) {
    return t.build(e, this.sampler === true ? "vec3" : "ivec3");
  }
}
const zy = Xe(fC).setParameterLength(1, 4).setName("cubeTexture");
const wn = (o = BM, e = null, t = null, s = null) => {
  let n;
  return o && o.isCubeTextureNode === true ? (n = Ee(o.clone()), n.referenceNode = o, e !== null && (n.uvNode = Ee(e)), t !== null && (n.levelNode = Ee(t)), s !== null && (n.biasNode = Ee(s))) : n = zy(o, e, t, s), n;
};
const mC = (o = BM) => zy(o);
class gC extends oc {
  static get type() {
    return "ReferenceElementNode";
  }
  constructor(e, t) {
    super(e, t), this.referenceNode = e, this.isReferenceElementNode = true;
  }
  generateNodeType() {
    return this.referenceNode.uniformType;
  }
  generate(e) {
    const t = super.generate(e), s = this.referenceNode.getNodeType(e), n = this.getNodeType(e);
    return e.format(t, s, n);
  }
}
class b0 extends Be {
  static get type() {
    return "ReferenceNode";
  }
  constructor(e, t, s = null, n = null) {
    super(), this.property = e, this.uniformType = t, this.object = s, this.count = n, this.properties = e.split("."), this.reference = s, this.node = null, this.group = null, this.name = null, this.updateType = De.OBJECT;
  }
  element(e) {
    return new gC(this, Ee(e));
  }
  setGroup(e) {
    return this.group = e, this;
  }
  setName(e) {
    return this.name = e, this;
  }
  label(e) {
    return Te('TSL: "label()" has been deprecated. Use "setName()" instead.'), this.setName(e);
  }
  setNodeType(e) {
    let t = null;
    this.count !== null ? t = Th(null, e, this.count) : Array.isArray(this.getValueFromReference()) ? t = ln(null, e) : e === "texture" ? t = ht(null) : e === "cubeTexture" ? t = wn(null) : t = ke(null, e), this.group !== null && t.setGroup(this.group), this.name !== null && t.setName(this.name), this.node = t;
  }
  generateNodeType(e) {
    return this.node === null && (this.updateReference(e), this.updateValue()), this.node.getNodeType(e);
  }
  getValueFromReference(e = this.reference) {
    const { properties: t } = this;
    let s = e[t[0]];
    for (let n = 1; n < t.length; n++) s = s[t[n]];
    return s;
  }
  updateReference(e) {
    return this.reference = this.object !== null ? this.object : e.object, this.reference;
  }
  setup() {
    return this.updateValue(), this.node;
  }
  update() {
    this.updateValue();
  }
  updateValue() {
    this.node === null && this.setNodeType(this.uniformType);
    const e = this.getValueFromReference();
    Array.isArray(e) ? this.node.array = e : this.node.value = e;
  }
}
const Ut = (o, e, t) => new b0(o, e, t);
const Ug = (o, e, t, s) => new b0(o, e, s, t);
class yC extends b0 {
  static get type() {
    return "MaterialReferenceNode";
  }
  constructor(e, t, s = null) {
    super(e, t, s), this.material = s, this.isMaterialReferenceNode = true;
  }
  updateReference(e) {
    return this.reference = this.material !== null ? this.material : e.material, this.reference;
  }
}
const Qr = (o, e, t = null) => new yC(o, e, t);
const FM = Et();
const xC = rs.dFdx();
const bC = rs.dFdy();
const kM = FM.dFdx();
const LM = FM.dFdy();
const PM = ut;
const IM = bC.cross(PM);
const DM = PM.cross(xC);
const Og = IM.mul(kM.x).add(DM.mul(LM.x));
const Vg = IM.mul(kM.y).add(DM.mul(LM.y));
const Mb = Og.dot(Og).max(Vg.dot(Vg));
const zM = Mb.equal(0).select(0, Mb.inverseSqrt());
const wC = Og.mul(zM).toVar("tangentViewFrame");
const _C = Vg.mul(zM).toVar("bitangentViewFrame");
const w0 = ho("tangent", "vec4");
const Cl = w0.xyz.toVar("tangentLocal");
const _0 = j((o) => {
  let e;
  return o.subBuildFn === "VERTEX" || o.geometry.hasAttribute("tangent") ? e = ua.mul(Le(Cl, 0)).xyz.toVarying("v_tangentView").normalize() : e = wC, o.isFlatShading() !== true && (e = Wl(e)), e;
}, "vec3").once(["NORMAL", "VERTEX"])().toVar("tangentView");
const UM = _0.transformDirection(Si).toVarying("v_tangentWorld").normalize().toVar("tangentWorld");
const T0 = j(([o, e], t) => {
  let s = o.mul(w0.w).xyz;
  return t.subBuildFn === "NORMAL" && t.isFlatShading() !== true && (s = s.toVarying(e)), s;
}).once(["NORMAL"]);
const TC = T0(x0.cross(w0), "v_bitangentGeometry").normalize().toVar("bitangentGeometry");
const MC = T0(In.cross(Cl), "v_bitangentLocal").normalize().toVar("bitangentLocal");
const OM = j((o) => {
  let e;
  return o.subBuildFn === "VERTEX" || o.geometry.hasAttribute("tangent") ? e = T0(ut.cross(_0), "v_bitangentView").normalize() : e = _C, o.isFlatShading() !== true && (e = Wl(e)), e;
}, "vec3").once(["NORMAL", "VERTEX"])().toVar("bitangentView");
const SC = T0(ha.cross(UM), "v_bitangentWorld").normalize().toVar("bitangentWorld");
const $a = $s(_0, OM, ut).toVar("TBNViewMatrix");
const VM = Ft.mul($a);
const vC = (o, e) => o.sub(VM.mul(e));
const GM = j(() => {
  let o = Ka.cross(Ft);
  return o = o.cross(Ka).normalize(), o = tt(
    o,
    ut,
    Oo.mul(br.oneMinus()).oneMinus().pow2().pow2()
  ).normalize(), o;
}).once()();
const $M = (o) => Ee(o).mul(0.5).add(0.5);
const AC = (o) => Ee(o).mul(2).sub(1);
const Gg = (o) => q(o, Tn(m0(k(1).sub(bi(o, o)))));
class RC extends ns {
  static get type() {
    return "NormalMapNode";
  }
  constructor(e, t = null) {
    super("vec3"), this.node = e, this.scaleNode = t, this.normalMapType = oo, this.unpackNormalMode = G0;
  }
  setup(e) {
    const { normalMapType: t, scaleNode: s, unpackNormalMode: n } = this;
    let i = this.node.mul(2).sub(1);
    if (t === oo ? n === c_ ? i = Gg(i.xy) : n === _R ? i = Gg(i.yw) : n !== G0 && ge(`THREE.NodeMaterial: Unexpected unpack normal mode: ${n}`) : n !== G0 && ge(
      `THREE.NodeMaterial: Normal map type '${t}' is not compatible with unpack normal mode '${n}'`
    ), s !== null) {
      let a = s;
      e.isFlatShading() === true && (a = Wl(a)), i = q(i.xy.mul(a), i.z);
    }
    let r = null;
    return t === wR ? r = Iy(i) : t === oo ? r = $a.mul(i).normalize() : (ge(`NodeMaterial: Unsupported normal map type: ${t}`), r = ut), r;
  }
}
const $g = Xe(RC).setParameterLength(1, 2);
const NC = j(({ textureNode: o, bumpScale: e }) => {
  const t = (n) => o.isolate().context({ getUV: (i) => n(i.uvNode || Et()), forceUVContext: true }), s = k(t((n) => n));
  return xe(
    k(t((n) => n.add(n.dFdx()))).sub(s),
    k(t((n) => n.add(n.dFdy()))).sub(s)
  ).mul(e);
});
const CC = j((o) => {
  const { surf_pos: e, surf_norm: t, dHdxy: s } = o, n = e.dFdx().normalize(), i = e.dFdy().normalize(), r = t, a = i.cross(r), c = r.cross(n), l = n.dot(a).mul(Py), u = l.sign().mul(s.x.mul(a).add(s.y.mul(c)));
  return l.abs().mul(t).sub(u).normalize();
});
class EC extends ns {
  static get type() {
    return "BumpMapNode";
  }
  constructor(e, t = null) {
    super("vec3"), this.textureNode = e, this.scaleNode = t;
  }
  setup() {
    const e = this.scaleNode !== null ? this.scaleNode : 1, t = NC({ textureNode: this.textureNode, bumpScale: e });
    return CC({ surf_pos: rs, surf_norm: ut, dHdxy: t });
  }
}
const Uy = Xe(EC).setParameterLength(1, 2);
const Sb = /* @__PURE__ */ new Map();
class ce extends Be {
  static get type() {
    return "MaterialNode";
  }
  constructor(e) {
    super(), this.scope = e;
  }
  getCache(e, t) {
    let s = Sb.get(e);
    return s === void 0 && (s = Qr(e, t), Sb.set(e, s)), s;
  }
  getFloat(e) {
    return this.getCache(e, "float");
  }
  getColor(e) {
    return this.getCache(e, "color");
  }
  getTexture(e) {
    return this.getCache(e === "map" ? "map" : e + "Map", "texture");
  }
  setup(e) {
    const t = e.context.material, s = this.scope;
    let n = null;
    if (s === ce.COLOR) {
      const i = t.color !== void 0 ? this.getColor(s) : q();
      t.map && t.map.isTexture === true ? n = i.mul(this.getTexture("map")) : n = i;
    } else if (s === ce.OPACITY) {
      const i = this.getFloat(s);
      t.alphaMap && t.alphaMap.isTexture === true ? n = i.mul(this.getTexture("alpha")) : n = i;
    } else if (s === ce.SPECULAR_STRENGTH)
      t.specularMap && t.specularMap.isTexture === true ? n = this.getTexture("specular").r : n = k(1);
    else if (s === ce.SPECULAR_INTENSITY) {
      const i = this.getFloat(s);
      t.specularIntensityMap && t.specularIntensityMap.isTexture === true ? n = i.mul(this.getTexture(s).a) : n = i;
    } else if (s === ce.SPECULAR_COLOR) {
      const i = this.getColor(s);
      t.specularColorMap && t.specularColorMap.isTexture === true ? n = i.mul(this.getTexture(s).rgb) : n = i;
    } else if (s === ce.ROUGHNESS) {
      const i = this.getFloat(s);
      t.roughnessMap && t.roughnessMap.isTexture === true ? n = i.mul(this.getTexture(s).g) : n = i;
    } else if (s === ce.METALNESS) {
      const i = this.getFloat(s);
      t.metalnessMap && t.metalnessMap.isTexture === true ? n = i.mul(this.getTexture(s).b) : n = i;
    } else if (s === ce.EMISSIVE) {
      const i = this.getFloat("emissiveIntensity"), r = this.getColor(s).mul(i);
      t.emissiveMap && t.emissiveMap.isTexture === true ? n = r.mul(this.getTexture(s)) : n = r;
    } else if (s === ce.NORMAL)
      t.normalMap ? (n = $g(
        this.getTexture("normal"),
        this.getCache("normalScale", "vec2")
      ), n.normalMapType = t.normalMapType, (t.normalMap.format == Di || t.normalMap.format == sh || t.normalMap.format == th) && (n.unpackNormalMode = c_)) : t.bumpMap ? n = Uy(this.getTexture("bump").r, this.getFloat("bumpScale")) : n = ut;
    else if (s === ce.CLEARCOAT) {
      const i = this.getFloat(s);
      t.clearcoatMap && t.clearcoatMap.isTexture === true ? n = i.mul(this.getTexture(s).r) : n = i;
    } else if (s === ce.CLEARCOAT_ROUGHNESS) {
      const i = this.getFloat(s);
      t.clearcoatRoughnessMap && t.clearcoatRoughnessMap.isTexture === true ? n = i.mul(this.getTexture(s).r) : n = i;
    } else if (s === ce.CLEARCOAT_NORMAL)
      t.clearcoatNormalMap ? n = $g(this.getTexture(s), this.getCache(s + "Scale", "vec2")) : n = ut;
    else if (s === ce.SHEEN) {
      const i = this.getColor("sheenColor").mul(this.getFloat("sheen"));
      t.sheenColorMap && t.sheenColorMap.isTexture === true ? n = i.mul(this.getTexture("sheenColor").rgb) : n = i;
    } else if (s === ce.SHEEN_ROUGHNESS) {
      const i = this.getFloat(s);
      t.sheenRoughnessMap && t.sheenRoughnessMap.isTexture === true ? n = i.mul(this.getTexture(s).a) : n = i, n = n.clamp(1e-4, 1);
    } else if (s === ce.ANISOTROPY)
      if (t.anisotropyMap && t.anisotropyMap.isTexture === true) {
        const i = this.getTexture(s);
        n = l0(Xc.x, Xc.y, Xc.y.negate(), Xc.x).mul(
          i.rg.mul(2).sub(xe(1)).normalize().mul(i.b)
        );
      } else n = Xc;
    else if (s === ce.IRIDESCENCE_THICKNESS) {
      const i = Ut("1", "float", t.iridescenceThicknessRange);
      if (t.iridescenceThicknessMap) {
        const r = Ut("0", "float", t.iridescenceThicknessRange);
        n = i.sub(r).mul(this.getTexture(s).g).add(r);
      } else n = i;
    } else if (s === ce.TRANSMISSION) {
      const i = this.getFloat(s);
      t.transmissionMap ? n = i.mul(this.getTexture(s).r) : n = i;
    } else if (s === ce.THICKNESS) {
      const i = this.getFloat(s);
      t.thicknessMap ? n = i.mul(this.getTexture(s).g) : n = i;
    } else if (s === ce.IOR) n = this.getFloat(s);
    else if (s === ce.LIGHT_MAP)
      n = this.getTexture(s).rgb.mul(this.getFloat("lightMapIntensity"));
    else if (s === ce.AO)
      n = this.getTexture(s).r.sub(1).mul(this.getFloat("aoMapIntensity")).add(1);
    else if (s === ce.LINE_DASH_OFFSET)
      n = t.dashOffset ? this.getFloat(s) : k(0);
    else {
      const i = this.getNodeType(e);
      n = this.getCache(s, i);
    }
    return n;
  }
}
ce.ALPHA_TEST = "alphaTest";
ce.COLOR = "color";
ce.OPACITY = "opacity";
ce.SHININESS = "shininess";
ce.SPECULAR = "specular";
ce.SPECULAR_STRENGTH = "specularStrength";
ce.SPECULAR_INTENSITY = "specularIntensity";
ce.SPECULAR_COLOR = "specularColor";
ce.REFLECTIVITY = "reflectivity";
ce.ROUGHNESS = "roughness";
ce.METALNESS = "metalness";
ce.NORMAL = "normal";
ce.CLEARCOAT = "clearcoat";
ce.CLEARCOAT_ROUGHNESS = "clearcoatRoughness";
ce.CLEARCOAT_NORMAL = "clearcoatNormal";
ce.EMISSIVE = "emissive";
ce.ROTATION = "rotation";
ce.SHEEN = "sheen";
ce.SHEEN_ROUGHNESS = "sheenRoughness";
ce.ANISOTROPY = "anisotropy";
ce.IRIDESCENCE = "iridescence";
ce.IRIDESCENCE_IOR = "iridescenceIOR";
ce.IRIDESCENCE_THICKNESS = "iridescenceThickness";
ce.IOR = "ior";
ce.TRANSMISSION = "transmission";
ce.THICKNESS = "thickness";
ce.ATTENUATION_DISTANCE = "attenuationDistance";
ce.ATTENUATION_COLOR = "attenuationColor";
ce.LINE_SCALE = "scale";
ce.LINE_DASH_SIZE = "dashSize";
ce.LINE_GAP_SIZE = "gapSize";
ce.LINE_WIDTH = "linewidth";
ce.LINE_DASH_OFFSET = "dashOffset";
ce.POINT_SIZE = "size";
ce.DISPERSION = "dispersion";
ce.LIGHT_MAP = "light";
ce.AO = "ao";
const WM = ve(ce, ce.ALPHA_TEST);
const HM = ve(ce, ce.COLOR);
const qM = ve(ce, ce.SHININESS);
const jM = ve(ce, ce.EMISSIVE);
const Oy = ve(ce, ce.OPACITY);
const XM = ve(ce, ce.SPECULAR);
const Wg = ve(ce, ce.SPECULAR_INTENSITY);
const YM = ve(ce, ce.SPECULAR_COLOR);
const Wu = ve(ce, ce.SPECULAR_STRENGTH);
const _p = ve(ce, ce.REFLECTIVITY);
const KM = ve(ce, ce.ROUGHNESS);
const ZM = ve(ce, ce.METALNESS);
const QM = ve(ce, ce.NORMAL);
const JM = ve(ce, ce.CLEARCOAT);
const eS = ve(ce, ce.CLEARCOAT_ROUGHNESS);
const tS = ve(ce, ce.CLEARCOAT_NORMAL);
const sS = ve(ce, ce.ROTATION);
const nS = ve(ce, ce.SHEEN);
const iS = ve(ce, ce.SHEEN_ROUGHNESS);
const rS = ve(ce, ce.ANISOTROPY);
const oS = ve(ce, ce.IRIDESCENCE);
const aS = ve(ce, ce.IRIDESCENCE_IOR);
const cS = ve(ce, ce.IRIDESCENCE_THICKNESS);
const lS = ve(ce, ce.TRANSMISSION);
const uS = ve(ce, ce.THICKNESS);
const hS = ve(ce, ce.IOR);
const dS = ve(ce, ce.ATTENUATION_DISTANCE);
const pS = ve(ce, ce.ATTENUATION_COLOR);
const fS = ve(ce, ce.LINE_SCALE);
const mS = ve(ce, ce.LINE_DASH_SIZE);
const gS = ve(ce, ce.LINE_GAP_SIZE);
const BC = ve(ce, ce.LINE_WIDTH);
const yS = ve(ce, ce.LINE_DASH_OFFSET);
const xS = ve(ce, ce.POINT_SIZE);
const bS = ve(ce, ce.DISPERSION);
const Vy = ve(ce, ce.LIGHT_MAP);
const wS = ve(ce, ce.AO);
const Xc = ke(new qe()).onReference(function(o) {
  return o.material;
}).onRenderUpdate(function({ material: o }) {
  this.value.set(
    o.anisotropy * Math.cos(o.anisotropyRotation),
    o.anisotropy * Math.sin(o.anisotropyRotation)
  );
});
const _S = j((o) => o.context.setupModelViewProjection(), "vec4").once()().toVarying("v_modelViewProjection");
class FC extends oc {
  static get type() {
    return "StorageArrayElementNode";
  }
  constructor(e, t) {
    super(e, t), this.isStorageArrayElementNode = true;
  }
  set storageBufferNode(e) {
    this.node = e;
  }
  get storageBufferNode() {
    return this.node;
  }
  getMemberType(e, t) {
    const s = this.storageBufferNode.structTypeNode;
    return s ? s.getMemberType(e, t) : "void";
  }
  setup(e) {
    return e.isAvailable("storageBuffer") === false && this.node.isPBO === true && e.setupPBO(this.node), super.setup(e);
  }
  generate(e, t) {
    let s;
    const n = e.context.assign;
    if (e.isAvailable("storageBuffer") === false ? this.node.isPBO === true && n !== true && (this.node.value.isInstancedBufferAttribute || e.shaderStage !== "compute") ? s = e.generatePBO(this) : s = this.node.build(e) : s = super.generate(e), n !== true) {
      const i = this.getNodeType(e);
      s = e.format(s, i, t);
    }
    return s;
  }
}
const kC = Xe(FC).setParameterLength(2);
class LC extends By {
  static get type() {
    return "StorageBufferNode";
  }
  constructor(e, t = null, s = 0) {
    let n, i = null;
    t && t.isStruct ? (n = "struct", i = t.layout, (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) && (s = e.count)) : t === null && (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) ? (n = R_(e.itemSize), s = e.count) : n = t, super(e, n, s), this.isStorageBufferNode = true, this.structTypeNode = i, this.access = Qs.READ_WRITE, this.isAtomic = false, this.isPBO = false, this._attribute = null, this._varying = null, this.global = true, e.isStorageBufferAttribute !== true && e.isStorageInstancedBufferAttribute !== true && (e.isInstancedBufferAttribute ? e.isStorageInstancedBufferAttribute = true : e.isStorageBufferAttribute = true);
  }
  getHash(e) {
    let t;
    if (this.bufferCount === 0) {
      let s = e.globalCache.getData(this.value);
      s === void 0 && (s = { node: this }, e.globalCache.setData(this.value, s)), t = s.node.id;
    } else t = this.id;
    return String(t);
  }
  getInputType() {
    return this.value.isIndirectStorageBufferAttribute ? "indirectStorageBuffer" : "storageBuffer";
  }
  element(e) {
    return kC(this, e);
  }
  setPBO(e) {
    return this.isPBO = e, this;
  }
  getPBO() {
    return this.isPBO;
  }
  setAccess(e) {
    return this.access = e, this;
  }
  toReadOnly() {
    return this.setAccess(Qs.READ_ONLY);
  }
  setAtomic(e) {
    return this.isAtomic = e, this;
  }
  toAtomic() {
    return this.setAtomic(true);
  }
  getAttributeData() {
    return this._attribute === null && (this._attribute = vy(this.value), this._varying = ca(this._attribute)), { attribute: this._attribute, varying: this._varying };
  }
  generateNodeType(e) {
    if (this.structTypeNode !== null) return this.structTypeNode.getNodeType(e);
    if (e.isAvailable("storageBuffer") || e.isAvailable("indirectStorageBuffer"))
      return super.generateNodeType(e);
    const { attribute: t } = this.getAttributeData();
    return t.getNodeType(e);
  }
  getMemberType(e, t) {
    return this.structTypeNode !== null ? this.structTypeNode.getMemberType(e, t) : "void";
  }
  generate(e) {
    if (this.structTypeNode !== null && this.structTypeNode.build(e), e.isAvailable("storageBuffer") || e.isAvailable("indirectStorageBuffer"))
      return super.generate(e);
    const { attribute: t, varying: s } = this.getAttributeData(), n = s.build(e);
    return e.registerTransform(n, t), n;
  }
}
const ea = (o, e = null, t = 0) => new LC(o, e, t);
class TS extends Be {
  static get type() {
    return "InstanceNode";
  }
  constructor(e, t, s = null) {
    super("void"), this.count = e, this.instanceMatrix = t, this.instanceColor = s, this.instanceMatrixNode = null, this.instanceColorNode = null, this.updateType = De.FRAME, this.buffer = null, this.bufferColor = null, this.previousInstanceMatrixNode = null;
  }
  get isStorageMatrix() {
    const { instanceMatrix: e } = this;
    return e && e.isStorageInstancedBufferAttribute === true;
  }
  get isStorageColor() {
    const { instanceColor: e } = this;
    return e && e.isStorageInstancedBufferAttribute === true;
  }
  setup(e) {
    let { instanceMatrixNode: t, instanceColorNode: s } = this;
    t === null && (t = this._createInstanceMatrixNode(true, e), this.instanceMatrixNode = t);
    const { instanceColor: n, isStorageColor: i } = this;
    if (n && s === null) {
      if (i) s = ea(n, "vec3", Math.max(n.count, 1)).element(Gi);
      else {
        const a = new vs(n.array, 3), c = n.usage === sa ? Ig : Sf;
        this.bufferColor = a, s = q(c(a, "vec3", 3, 0));
      }
      this.instanceColorNode = s;
    }
    const r = t.mul($t).xyz;
    if ($t.assign(r), e.needsPreviousData() && Rl.assign(this.getPreviousInstancedPosition(e)), e.hasGeometryAttribute("normal")) {
      const a = vM(In, t);
      In.assign(a);
    }
    this.instanceColorNode !== null && ch("vec3", "vInstanceColor").assign(this.instanceColorNode);
  }
  update(e) {
    this.buffer !== null && this.isStorageMatrix !== true && (this.buffer.clearUpdateRanges(), this.buffer.updateRanges.push(...this.instanceMatrix.updateRanges), this.instanceMatrix.version !== this.buffer.version && (this.buffer.version = this.instanceMatrix.version)), this.instanceColor && this.bufferColor !== null && this.isStorageColor !== true && (this.bufferColor.clearUpdateRanges(), this.bufferColor.updateRanges.push(...this.instanceColor.updateRanges), this.instanceColor.version !== this.bufferColor.version && (this.bufferColor.version = this.instanceColor.version)), this.previousInstanceMatrixNode !== null && e.object.previousInstanceMatrix.array.set(this.instanceMatrix.array);
  }
  getPreviousInstancedPosition(e) {
    const t = e.object;
    return this.previousInstanceMatrixNode === null && (t.previousInstanceMatrix = this.instanceMatrix.clone(), this.previousInstanceMatrixNode = this._createInstanceMatrixNode(
      false,
      e
    )), this.previousInstanceMatrixNode.mul(Rl).xyz;
  }
  _createInstanceMatrixNode(e, t) {
    let s;
    const { instanceMatrix: n } = this, { count: i } = n;
    if (this.isStorageMatrix) s = ea(n, "mat4", Math.max(i, 1)).element(Gi);
    else if (i * 16 * 4 <= t.getUniformBufferLimit())
      s = Th(n.array, "mat4", Math.max(i, 1)).element(Gi);
    else {
      const a = new x5(n.array, 16, 1);
      e === true && (this.buffer = a);
      const c = n.usage === sa ? Ig : Sf, l = [
        c(a, "vec4", 16, 0),
        c(a, "vec4", 16, 4),
        c(a, "vec4", 16, 8),
        c(a, "vec4", 16, 12)
      ];
      s = Qo(...l);
    }
    return s;
  }
}
const PC = Xe(TS).setParameterLength(2, 3);
class IC extends TS {
  static get type() {
    return "InstancedMeshNode";
  }
  constructor(e) {
    const { count: t, instanceMatrix: s, instanceColor: n } = e;
    super(t, s, n), this.instancedMesh = e;
  }
}
const MS = Xe(IC).setParameterLength(1);
class DC extends Be {
  static get type() {
    return "BatchNode";
  }
  constructor(e) {
    super("void"), this.batchMesh = e, this.batchingIdNode = null;
  }
  setup(e) {
    this.batchingIdNode === null && (e.getDrawIndex() === null ? this.batchingIdNode = Gi : this.batchingIdNode = iM);
    const s = j(([f]) => {
      const m = O(Jo(es(this.batchMesh._indirectTexture), 0).x).toConst(), g = O(f).mod(m).toConst(), y = O(f).div(m).toConst();
      return es(this.batchMesh._indirectTexture, _s(g, y)).x;
    }).setLayout({
      name: "getIndirectIndex",
      type: "uint",
      inputs: [{ name: "id", type: "int" }]
    })(O(this.batchingIdNode)), n = this.batchMesh._matricesTexture, i = O(Jo(es(n), 0).x).toConst(), r = k(s).mul(4).toInt().toConst(), a = r.mod(i).toConst(), c = r.div(i).toConst(), l = Qo(
      es(n, _s(a, c)),
      es(n, _s(a.add(1), c)),
      es(n, _s(a.add(2), c)),
      es(n, _s(a.add(3), c))
    ), u = this.batchMesh._colorsTexture;
    if (u !== null) {
      const m = j(([g]) => {
        const y = O(Jo(es(u), 0).x).toConst(), x = g, v = x.mod(y).toConst(), w = x.div(y).toConst();
        return es(u, _s(v, w)).rgb;
      }).setLayout({
        name: "getBatchingColor",
        type: "vec3",
        inputs: [{ name: "id", type: "int" }]
      })(s);
      ch("vec3", "vBatchColor").assign(m);
    }
    const h = $s(l);
    $t.assign(l.mul($t));
    const d = In.div(q(h[0].dot(h[0]), h[1].dot(h[1]), h[2].dot(h[2]))), p = h.mul(d).xyz;
    In.assign(p), e.hasGeometryAttribute("tangent") && Cl.mulAssign(h);
  }
}
const SS = Xe(DC).setParameterLength(1);
const vb = /* @__PURE__ */ new WeakMap();
class vS extends Be {
  static get type() {
    return "SkinningNode";
  }
  constructor(e) {
    super("void"), this.skinnedMesh = e, this.updateType = De.OBJECT, this.skinIndexNode = ho("skinIndex", "uvec4"), this.skinWeightNode = ho("skinWeight", "vec4"), this.bindMatrixNode = Ut("bindMatrix", "mat4"), this.bindMatrixInverseNode = Ut("bindMatrixInverse", "mat4"), this.boneMatricesNode = Ug(
      "skeleton.boneMatrices",
      "mat4",
      e.skeleton.bones.length
    ), this.positionNode = $t, this.toPositionNode = $t, this.previousBoneMatricesNode = null;
  }
  getSkinnedPosition(e = this.boneMatricesNode, t = this.positionNode) {
    const {
      skinIndexNode: s,
      skinWeightNode: n,
      bindMatrixNode: i,
      bindMatrixInverseNode: r
    } = this, a = e.element(s.x), c = e.element(s.y), l = e.element(s.z), u = e.element(s.w), h = i.mul(t), d = ds(
      a.mul(n.x).mul(h),
      c.mul(n.y).mul(h),
      l.mul(n.z).mul(h),
      u.mul(n.w).mul(h)
    );
    return r.mul(d).xyz;
  }
  getSkinnedNormalAndTangent(e = this.boneMatricesNode, t = In, s = Cl) {
    const {
      skinIndexNode: n,
      skinWeightNode: i,
      bindMatrixNode: r,
      bindMatrixInverseNode: a
    } = this, c = e.element(n.x), l = e.element(n.y), u = e.element(n.z), h = e.element(n.w);
    let d = ds(i.x.mul(c), i.y.mul(l), i.z.mul(u), i.w.mul(h));
    d = a.mul(d).mul(r);
    const p = d.transformDirection(t).xyz, f = d.transformDirection(s).xyz;
    return { skinNormal: p, skinTangent: f };
  }
  getPreviousSkinnedPosition(e) {
    const t = e.object;
    return this.previousBoneMatricesNode === null && (t.skeleton.previousBoneMatrices = new Float32Array(
      t.skeleton.boneMatrices
    ), this.previousBoneMatricesNode = Ug(
      "skeleton.previousBoneMatrices",
      "mat4",
      t.skeleton.bones.length
    )), this.getSkinnedPosition(this.previousBoneMatricesNode, Rl);
  }
  setup(e) {
    e.needsPreviousData() && Rl.assign(this.getPreviousSkinnedPosition(e));
    const t = this.getSkinnedPosition();
    if (this.toPositionNode && this.toPositionNode.assign(t), e.hasGeometryAttribute("normal")) {
      const { skinNormal: s, skinTangent: n } = this.getSkinnedNormalAndTangent();
      In.assign(s), e.hasGeometryAttribute("tangent") && Cl.assign(n);
    }
    return t;
  }
  generate(e, t) {
    if (t !== "void") return super.generate(e, t);
  }
  update(e) {
    const t = e.object && e.object.skeleton ? e.object.skeleton : this.skinnedMesh.skeleton;
    vb.get(t) !== e.frameId && (vb.set(t, e.frameId), this.previousBoneMatricesNode !== null && (t.previousBoneMatrices === null && (t.previousBoneMatrices = new Float32Array(t.boneMatrices)), t.previousBoneMatrices.set(t.boneMatrices)), t.update());
  }
}
const AS = (o) => new vS(o);
const zC = (o, e = null) => {
  const t = new vS(o);
  return t.positionNode = ea(
    new vs(o.geometry.getAttribute("position").array, 3),
    "vec3"
  ).setPBO(true).toReadOnly().element(Gi).toVar(), t.skinIndexNode = ea(
    new vs(new Uint32Array(o.geometry.getAttribute("skinIndex").array), 4),
    "uvec4"
  ).setPBO(true).toReadOnly().element(Gi).toVar(), t.skinWeightNode = ea(
    new vs(o.geometry.getAttribute("skinWeight").array, 4),
    "vec4"
  ).setPBO(true).toReadOnly().element(Gi).toVar(), t.bindMatrixNode = ke(o.bindMatrix, "mat4"), t.bindMatrixInverseNode = ke(o.bindMatrixInverse, "mat4"), t.boneMatricesNode = Th(
    o.skeleton.boneMatrices,
    "mat4",
    o.skeleton.bones.length
  ), t.toPositionNode = e, Ee(t);
};
class UC extends Be {
  static get type() {
    return "LoopNode";
  }
  constructor(e = []) {
    super("void"), this.params = e;
  }
  getVarName(e) {
    return String.fromCharCode(105 + e);
  }
  getProperties(e) {
    const t = e.getNodeProperties(this);
    if (t.stackNode !== void 0) return t;
    const s = {};
    for (let a = 0, c = this.params.length - 1; a < c; a++) {
      const l = this.params[a], u = l.isNode !== true && l.name || this.getVarName(a), h = l.isNode !== true && l.type || "int";
      s[u] = qn(u, h);
    }
    const n = e.addStack(), i = this.params[this.params.length - 1](s);
    t.returnsNode = i.context({ nodeLoop: i }), t.stackNode = n;
    const r = this.params[0];
    if (r.isNode !== true && typeof r.update == "function") {
      const a = j(this.params[0].update)(s);
      t.updateNode = a.context({ nodeLoop: a });
    }
    return e.removeStack(), t;
  }
  setup(e) {
    if (this.getProperties(e), e.fnCall) {
      const t = e.getDataFromNode(e.fnCall.shaderNode);
      t.hasLoop = true;
    }
  }
  generate(e) {
    const t = this.getProperties(e), s = this.params, n = t.stackNode;
    for (let r = 0, a = s.length - 1; r < a; r++) {
      const c = s[r];
      let l = false, u = null, h = null, d = null, p = null, f = null, m = null;
      c.isNode ? c.getNodeType(e) === "bool" ? (l = true, p = "bool", h = c.build(e, p)) : (p = "int", d = this.getVarName(r), u = "0", h = c.build(e, p), f = "<") : (p = c.type || "int", d = c.name || this.getVarName(r), u = c.start, h = c.end, f = c.condition, m = c.update, typeof u == "number" ? u = e.generateConst(p, u) : u && u.isNode && (u = u.build(e, p)), typeof h == "number" ? h = e.generateConst(p, h) : h && h.isNode && (h = h.build(e, p)), u !== void 0 && h === void 0 ? (u = u + " - 1", h = "0", f = ">=") : h !== void 0 && u === void 0 && (u = "0", f = "<"), f === void 0 && (Number(u) > Number(h) ? f = ">=" : f = "<"));
      let g;
      if (l) g = `while ( ${h} )`;
      else {
        const y = { start: u, end: h }, x = y.start, v = y.end;
        let w;
        const S = () => f.includes("<") ? "+=" : "-=";
        if (m != null)
          switch (typeof m) {
            case "function":
              w = e.flowStagesNode(t.updateNode, "void").code.replace(/\t|;/g, "");
              break;
            case "number":
              w = d + " " + S() + " " + e.generateConst(p, m);
              break;
            case "string":
              w = d + " " + m;
              break;
            default:
              m.isNode ? w = d + " " + S() + " " + m.build(e) : (ge(
                "TSL: 'Loop( { update: ... } )' is not a function, string or number.",
                this.stackTrace
              ), w = "break /* invalid update */");
          }
        else
          p === "int" || p === "uint" ? m = f.includes("<") ? "++" : "--" : m = S() + " 1.", w = d + " " + m;
        const T = e.getVar(p, d) + " = " + x, M = d + " " + f + " " + v;
        g = `for ( ${T}; ${M}; ${w} )`;
      }
      e.addFlowCode(
        (r === 0 ? `
` : "") + e.tab + g + ` {

`
      ).addFlowTab();
    }
    const i = n.build(e, "void");
    t.returnsNode.build(e, "void"), e.removeFlowTab().addFlowCode(
      `
` + e.tab + i
    );
    for (let r = 0, a = this.params.length - 1; r < a; r++)
      e.addFlowCode(
        (r === 0 ? "" : e.tab) + `}

`
      ).removeFlowTab();
    e.addFlowTab();
  }
}
const St = (...o) => new UC(Ya(o, "int")).toStack();
const OC = () => qn("continue").toStack();
const RS = () => qn("break").toStack();
const Sm = /* @__PURE__ */ new WeakMap();
const On = new ot();
const Ab = j(
  ({
    bufferMap: o,
    influence: e,
    stride: t,
    width: s,
    depth: n,
    offset: i
  }) => {
    const r = O(nM).mul(t).add(i), a = r.div(s), c = r.sub(a.mul(s));
    return es(o, _s(c, a)).depth(n).xyz.mul(e);
  }
);
function VC(o) {
  const e = o.morphAttributes.position !== void 0, t = o.morphAttributes.normal !== void 0, s = o.morphAttributes.color !== void 0, n = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, i = n !== void 0 ? n.length : 0;
  let r = Sm.get(o);
  if (r === void 0 || r.count !== i) {
    let x = function() {
      g.dispose(), Sm.delete(o), o.removeEventListener("dispose", x);
    };
    var a = x;
    r !== void 0 && r.texture.dispose();
    const c = o.morphAttributes.position || [], l = o.morphAttributes.normal || [], u = o.morphAttributes.color || [];
    let h = 0;
    e === true && (h = 1), t === true && (h = 2), s === true && (h = 3);
    let d = o.attributes.position.count * h, p = 1;
    const f = 4096;
    d > f && (p = Math.ceil(d / f), d = f);
    const m = new Float32Array(d * p * 4 * i), g = new iN(m, d, p, i);
    g.type = Ss, g.needsUpdate = true;
    const y = h * 4;
    for (let v = 0; v < i; v++) {
      const w = c[v], S = l[v], T = u[v], M = d * p * 4 * v;
      for (let b = 0; b < w.count; b++) {
        const R = b * y;
        e === true && (On.fromBufferAttribute(w, b), m[M + R + 0] = On.x, m[M + R + 1] = On.y, m[M + R + 2] = On.z, m[M + R + 3] = 0), t === true && (On.fromBufferAttribute(S, b), m[M + R + 4] = On.x, m[M + R + 5] = On.y, m[M + R + 6] = On.z, m[M + R + 7] = 0), s === true && (On.fromBufferAttribute(T, b), m[M + R + 8] = On.x, m[M + R + 9] = On.y, m[M + R + 10] = On.z, m[M + R + 11] = T.itemSize === 4 ? On.w : 1);
      }
    }
    r = { count: i, texture: g, stride: h, size: new qe(d, p) }, Sm.set(o, r), o.addEventListener("dispose", x);
  }
  return r;
}
class GC extends Be {
  static get type() {
    return "MorphNode";
  }
  constructor(e) {
    super("void"), this.mesh = e, this.morphBaseInfluence = ke(1), this.updateType = De.OBJECT;
  }
  setup(e) {
    const { geometry: t } = e, s = t.morphAttributes.position !== void 0, n = t.hasAttribute("normal") && t.morphAttributes.normal !== void 0, i = t.morphAttributes.position || t.morphAttributes.normal || t.morphAttributes.color, r = i !== void 0 ? i.length : 0, { texture: a, stride: c, size: l } = VC(t);
    s === true && $t.mulAssign(this.morphBaseInfluence), n === true && In.mulAssign(this.morphBaseInfluence);
    const u = O(l.width);
    St(r, ({ i: h }) => {
      const d = k(0).toVar();
      this.mesh.count > 1 && this.mesh.morphTexture !== null && this.mesh.morphTexture !== void 0 ? d.assign(es(this.mesh.morphTexture, _s(O(h).add(1), O(Gi))).r) : d.assign(Ut("morphTargetInfluences", "float").element(h).toVar()), Ie(d.notEqual(0), () => {
        s === true && $t.addAssign(
          Ab({
            bufferMap: a,
            influence: d,
            stride: c,
            width: u,
            depth: h,
            offset: O(0)
          })
        ), n === true && In.addAssign(
          Ab({
            bufferMap: a,
            influence: d,
            stride: c,
            width: u,
            depth: h,
            offset: O(1)
          })
        );
      });
    });
  }
  update() {
    const e = this.morphBaseInfluence;
    this.mesh.geometry.morphTargetsRelative ? e.value = 1 : e.value = 1 - this.mesh.morphTargetInfluences.reduce((t, s) => t + s, 0);
  }
}
const NS = Xe(GC).setParameterLength(1);
class Hl extends Be {
  static get type() {
    return "LightingNode";
  }
  constructor() {
    super("vec3"), this.isLightingNode = true;
  }
}
class $C extends Hl {
  static get type() {
    return "AONode";
  }
  constructor(e = null) {
    super(), this.aoNode = e;
  }
  setup(e) {
    e.context.ambientOcclusion.mulAssign(this.aoNode);
  }
}
class WC extends VT {
  static get type() {
    return "LightingContextNode";
  }
  constructor(e, t = null, s = null, n = null) {
    super(e), this.lightingModel = t, this.backdropNode = s, this.backdropAlphaNode = n, this._value = null;
  }
  getContext() {
    const { backdropNode: e, backdropAlphaNode: t } = this, s = q().toVar("directDiffuse"), n = q().toVar("directSpecular"), i = q().toVar("indirectDiffuse"), r = q().toVar("indirectSpecular"), a = {
      directDiffuse: s,
      directSpecular: n,
      indirectDiffuse: i,
      indirectSpecular: r
    };
    return {
      radiance: q().toVar("radiance"),
      irradiance: q().toVar("irradiance"),
      iblIrradiance: q().toVar("iblIrradiance"),
      ambientOcclusion: k(1).toVar("ambientOcclusion"),
      reflectedLight: a,
      backdrop: e,
      backdropAlpha: t
    };
  }
  setup(e) {
    return this.value = this._value || (this._value = this.getContext()), this.value.lightingModel = this.lightingModel || e.context.lightingModel, super.setup(e);
  }
}
const CS = Xe(WC);
class HC extends Hl {
  static get type() {
    return "IrradianceNode";
  }
  constructor(e) {
    super(), this.node = e;
  }
  setup(e) {
    e.context.irradiance.addAssign(this.node);
  }
}
const Ta = new qe();
class M0 extends kr {
  static get type() {
    return "ViewportTextureNode";
  }
  constructor(e = Cr, t = null, s = null) {
    let n = null;
    s === null ? (n = new D1(), n.minFilter = _n, s = n) : n = s, super(s, e, t), this.generateMipmaps = false, this.defaultFramebuffer = n, this.isOutputTextureNode = true, this.updateBeforeType = De.RENDER, this._cacheTextures = /* @__PURE__ */ new WeakMap();
  }
  getTextureForReference(e = null) {
    let t, s;
    if (this.referenceNode ? (t = this.referenceNode.defaultFramebuffer, s = this.referenceNode._cacheTextures) : (t = this.defaultFramebuffer, s = this._cacheTextures), e === null)
      return t;
    if (s.has(e) === false) {
      const n = t.clone();
      s.set(e, n);
    }
    return s.get(e);
  }
  updateReference(e) {
    const t = e.renderer, s = t.getRenderTarget(), n = t.getCanvasTarget(), i = s || n;
    return this.value = this.getTextureForReference(i), this.value;
  }
  updateBefore(e) {
    const t = e.renderer, s = t.getRenderTarget(), n = t.getCanvasTarget(), i = s || n;
    i === null ? t.getDrawingBufferSize(Ta) : i.getDrawingBufferSize ? i.getDrawingBufferSize(Ta) : Ta.set(i.width, i.height);
    const r = this.getTextureForReference(i);
    (r.image.width !== Ta.width || r.image.height !== Ta.height) && (r.image.width = Ta.width, r.image.height = Ta.height, r.needsUpdate = true);
    const a = r.generateMipmaps;
    r.generateMipmaps = this.generateMipmaps, t.copyFramebufferToTexture(r), r.generateMipmaps = a;
  }
  clone() {
    const e = new this.constructor(this.uvNode, this.levelNode, this.value);
    return e.generateMipmaps = this.generateMipmaps, e;
  }
}
const qC = Xe(M0).setParameterLength(0, 3);
const Gy = Xe(M0, null, null, { generateMipmaps: true }).setParameterLength(0, 3);
const jC = Gy();
const ES = (o = Cr, e = null) => jC.sample(o, e);
let vm = null;
class XC extends M0 {
  static get type() {
    return "ViewportDepthTextureNode";
  }
  constructor(e = Cr, t = null, s = null) {
    s === null && (vm === null && (vm = new Xn()), s = vm), super(e, t, s);
  }
}
const $y = Xe(XC).setParameterLength(0, 3);
class En extends Be {
  static get type() {
    return "ViewportDepthNode";
  }
  constructor(e, t = null) {
    super("float"), this.scope = e, this.valueNode = t, this.isViewportDepthNode = true;
  }
  generate(e) {
    const { scope: t } = this;
    return t === En.DEPTH_BASE ? e.getFragDepth() : super.generate(e);
  }
  setup({ camera: e }) {
    const { scope: t } = this, s = this.valueNode;
    let n = null;
    if (t === En.DEPTH_BASE) s !== null && (n = FS().assign(s));
    else if (t === En.DEPTH)
      e.isPerspectiveCamera ? n = Wy(rs.z, $o, Wo) : n = dl(rs.z, $o, Wo);
    else if (t === En.LINEAR_DEPTH)
      if (s !== null)
        if (e.isPerspectiveCamera) {
          const i = Hy(s, $o, Wo);
          n = dl(i, $o, Wo);
        } else n = s;
      else n = dl(rs.z, $o, Wo);
    return n;
  }
}
En.DEPTH_BASE = "depthBase";
En.DEPTH = "depth";
En.LINEAR_DEPTH = "linearDepth";
const dl = (o, e, t) => o.add(e).div(e.sub(t));
const YC = (o, e, t) => o.add(t).div(t.sub(e));
const KC = j(
  ([o, e, t], s) => s.renderer.reversedDepthBuffer === true ? t.sub(e).mul(o).sub(t) : e.sub(t).mul(o).sub(e)
);
const Wy = (o, e, t) => e.add(o).mul(t).div(t.sub(e).mul(o));
const BS = (o, e, t) => e.mul(o.add(t)).div(o.mul(e.sub(t)));
const Hy = j(
  ([o, e, t], s) => s.renderer.reversedDepthBuffer === true ? e.mul(t).div(e.sub(t).mul(o).sub(e)) : e.mul(t).div(t.sub(e).mul(o).sub(t))
);
const qy = (o, e, t) => {
  e = e.max(1e-6).toVar();
  const s = Ar(o.negate().div(e)), n = Ar(t.div(e));
  return s.div(n);
};
const ZC = (o, e, t) => {
  const s = o.mul(p0(t.div(e)));
  return k(Math.E).pow(s).mul(e).negate();
};
const FS = Xe(En, En.DEPTH_BASE);
const jy = ve(En, En.DEPTH);
const vf = Xe(En, En.LINEAR_DEPTH).setParameterLength(0, 1);
const QC = vf($y());
jy.assign = (o) => FS(o);
class gi extends Be {
  static get type() {
    return "ClippingNode";
  }
  constructor(e = gi.DEFAULT) {
    super(), this.scope = e;
  }
  setup(e) {
    super.setup(e);
    const t = e.clippingContext, { intersectionPlanes: s, unionPlanes: n } = t;
    return this.hardwareClipping = e.material.hardwareClipping, this.scope === gi.ALPHA_TO_COVERAGE ? this.setupAlphaToCoverage(s, n) : this.scope === gi.HARDWARE ? this.setupHardwareClipping(n, e) : this.setupDefault(s, n);
  }
  setupAlphaToCoverage(e, t) {
    return j(() => {
      const s = k().toVar("distanceToPlane"), n = k().toVar("distanceToGradient"), i = k(1).toVar("clipOpacity"), r = t.length;
      if (this.hardwareClipping === false && r > 0) {
        const c = ln(t).setGroup(Pe);
        St(r, ({ i: l }) => {
          const u = c.element(l);
          s.assign(rs.dot(u.xyz).negate().add(u.w)), n.assign(s.fwidth().div(2)), i.mulAssign(Xi(n.negate(), n, s));
        });
      }
      const a = e.length;
      if (a > 0) {
        const c = ln(e).setGroup(Pe), l = k(1).toVar("intersectionClipOpacity");
        St(a, ({ i: u }) => {
          const h = c.element(u);
          s.assign(rs.dot(h.xyz).negate().add(h.w)), n.assign(s.fwidth().div(2)), l.mulAssign(Xi(n.negate(), n, s).oneMinus());
        }), i.mulAssign(l.oneMinus());
      }
      Tt.a.mulAssign(i), Tt.a.equal(0).discard();
    })();
  }
  setupDefault(e, t) {
    return j(() => {
      const s = t.length;
      if (this.hardwareClipping === false && s > 0) {
        const i = ln(t).setGroup(Pe);
        St(s, ({ i: r }) => {
          const a = i.element(r);
          rs.dot(a.xyz).greaterThan(a.w).discard();
        });
      }
      const n = e.length;
      if (n > 0) {
        const i = ln(e).setGroup(Pe), r = Jn(true).toVar("clipped");
        St(n, ({ i: a }) => {
          const c = i.element(a);
          r.assign(rs.dot(c.xyz).greaterThan(c.w).and(r));
        }), r.discard();
      }
    })();
  }
  setupHardwareClipping(e, t) {
    const s = e.length;
    return t.enableHardwareClipping(s), j(() => {
      const n = ln(e).setGroup(Pe), i = fo(t.getClipDistance());
      St(s, ({ i: r }) => {
        const a = n.element(r), c = rs.dot(a.xyz).sub(a.w).negate();
        i.element(r).assign(c);
      });
    })();
  }
}
gi.ALPHA_TO_COVERAGE = "alphaToCoverage";
gi.DEFAULT = "default";
gi.HARDWARE = "hardware";
const JC = () => new gi();
const eE = () => new gi(gi.ALPHA_TO_COVERAGE);
const tE = () => new gi(gi.HARDWARE);
const sE = 0.05;
const Rb = j(
  ([o]) => qi(
    $e(1e4, xn($e(17, o.x).add($e(0.1, o.y)))).mul(
      ds(0.1, It(xn($e(13, o.y).add(o.x))))
    )
  )
);
const Nb = j(([o]) => Rb(xe(Rb(o.xy), o.z)));
const nE = j(([o]) => {
  const e = Qt(Nr(dy(o.xyz)), Nr(py(o.xyz))), t = k(1).div(k(sE).mul(e)).toVar("pixScale"), s = xe(Al(Rr(Ar(t))), Al(f0(Ar(t)))), n = xe(Nb(Rr(s.x.mul(o.xyz))), Nb(Rr(s.y.mul(o.xyz)))), i = qi(Ar(t)), r = ds($e(i.oneMinus(), n.x), $e(i, n.y)), a = Pn(i, i.oneMinus()), c = q(
    r.mul(r).div($e(2, a).mul(rt(1, a))),
    r.sub($e(0.5, a)).div(rt(1, a)),
    rt(
      1,
      rt(1, r).mul(rt(1, r)).div($e(2, a).mul(rt(1, a)))
    )
  ), l = r.lessThan(a.oneMinus()).select(r.lessThan(a).select(c.x, c.y), c.z);
  return ji(l, 1e-6, 1);
}).setLayout({
  name: "getAlphaHashThreshold",
  type: "float",
  inputs: [{ name: "position", type: "vec3" }]
});
class iE extends pM {
  static get type() {
    return "VertexColorNode";
  }
  constructor(e) {
    super(null, "vec4"), this.isVertexColorNode = true, this.index = e;
  }
  getAttributeName() {
    const e = this.index;
    return "color" + (e > 0 ? e : "");
  }
  generate(e) {
    const t = this.getAttributeName(e), s = e.hasGeometryAttribute(t);
    let n;
    return s === true ? n = super.generate(e) : n = e.generateConst(this.nodeType, new ot(1, 1, 1, 1)), n;
  }
  serialize(e) {
    super.serialize(e), e.index = this.index;
  }
  deserialize(e) {
    super.deserialize(e), this.index = e.index;
  }
}
const kS = (o = 0) => new iE(o);
const rE = j(([o, e]) => Pn(1, o.oneMinus().div(e)).oneMinus()).setLayout({
  name: "blendBurn",
  type: "vec3",
  inputs: [
    { name: "base", type: "vec3" },
    { name: "blend", type: "vec3" }
  ]
});
const oE = j(([o, e]) => Pn(o.div(e.oneMinus()), 1)).setLayout({
  name: "blendDodge",
  type: "vec3",
  inputs: [
    { name: "base", type: "vec3" },
    { name: "blend", type: "vec3" }
  ]
});
const aE = j(([o, e]) => o.oneMinus().mul(e.oneMinus()).oneMinus()).setLayout({
  name: "blendScreen",
  type: "vec3",
  inputs: [
    { name: "base", type: "vec3" },
    { name: "blend", type: "vec3" }
  ]
});
const cE = j(
  ([o, e]) => tt(
    o.mul(2).mul(e),
    o.oneMinus().mul(2).mul(e.oneMinus()).oneMinus(),
    Ja(0.5, o)
  )
).setLayout({
  name: "blendOverlay",
  type: "vec3",
  inputs: [
    { name: "base", type: "vec3" },
    { name: "blend", type: "vec3" }
  ]
});
const lE = j(([o, e]) => {
  const t = e.a.add(o.a.mul(e.a.oneMinus()));
  return Le(e.rgb.mul(e.a).add(o.rgb.mul(o.a).mul(e.a.oneMinus())).div(t), t);
}).setLayout({
  name: "blendColor",
  type: "vec4",
  inputs: [
    { name: "base", type: "vec4" },
    { name: "blend", type: "vec4" }
  ]
});
const LS = j(([o]) => Le(o.rgb.mul(o.a), o.a), { color: "vec4", return: "vec4" });
const uE = j(([o]) => (Ie(o.a.equal(0), () => Le(0)), Le(o.rgb.div(o.a), o.a)), {
  color: "vec4",
  return: "vec4"
});
class ss extends hn {
  static get type() {
    return "NodeMaterial";
  }
  get type() {
    return this.constructor.type;
  }
  set type(e) {
  }
  constructor() {
    super(), this.isNodeMaterial = true, this.fog = true, this.lights = false, this.hardwareClipping = false, this.lightsNode = null, this.envNode = null, this.aoNode = null, this.colorNode = null, this.normalNode = null, this.opacityNode = null, this.backdropNode = null, this.backdropAlphaNode = null, this.alphaTestNode = null, this.maskNode = null, this.maskShadowNode = null, this.positionNode = null, this.geometryNode = null, this.depthNode = null, this.receivedShadowPositionNode = null, this.castShadowPositionNode = null, this.receivedShadowNode = null, this.castShadowNode = null, this.outputNode = null, this.mrtNode = null, this.fragmentNode = null, this.vertexNode = null, this.contextNode = null;
  }
  _getNodeChildren() {
    const e = [];
    for (const t of Object.getOwnPropertyNames(this)) {
      if (t.startsWith("_") === true) continue;
      const s = this[t];
      s && s.isNode === true && e.push({ property: t, childNode: s });
    }
    return e;
  }
  customProgramCacheKey() {
    const e = [];
    for (const { property: t, childNode: s } of this._getNodeChildren())
      e.push($l(t.slice(0, -4)), s.getCacheKey());
    return this.type + bh(e);
  }
  build(e) {
    this.setup(e);
  }
  setupObserver(e) {
    return new S5(e);
  }
  setup(e) {
    e.context.setupNormal = () => Za(this.setupNormal(e), "NORMAL", "vec3"), e.context.setupPositionView = () => this.setupPositionView(e), e.context.setupModelViewProjection = () => this.setupModelViewProjection(e);
    const t = e.renderer, s = t.getRenderTarget();
    e.addStack();
    const n = this.setupVertex(e), i = Za(this.vertexNode || n, "VERTEX");
    e.context.clipSpace = i, e.stack.outputNode = i, this.setupHardwareClipping(e), this.geometryNode !== null && (e.stack.outputNode = e.stack.outputNode.bypass(this.geometryNode)), e.addFlow("vertex", e.removeStack()), e.addStack();
    let r;
    const a = this.setupClipping(e);
    if ((this.depthWrite === true || this.depthTest === true) && (s !== null ? s.depthBuffer === true && this.setupDepth(e) : t.depth === true && this.setupDepth(e)), this.fragmentNode === null) {
      this.setupDiffuseColor(e), this.setupVariants(e);
      const c = this.setupLighting(e);
      a !== null && e.stack.addToStack(a);
      const l = Le(c, Tt.a).max(0);
      r = this.setupOutput(e, l), ul.assign(r);
      const u = this.outputNode !== null;
      if (u && (r = this.outputNode), e.context.getOutput && (r = e.context.getOutput(r, e)), s !== null) {
        const h = t.getMRT(), d = this.mrtNode;
        h !== null ? (u && ul.assign(r), r = h, d !== null && (r = h.merge(d))) : d !== null && (r = d);
      }
    } else {
      let c = this.fragmentNode;
      c.isOutputStructNode !== true && (c = Le(c)), r = this.setupOutput(e, c);
    }
    e.stack.outputNode = r, e.addFlow("fragment", e.removeStack()), e.observer = this.setupObserver(e);
  }
  setupClipping(e) {
    if (e.clippingContext === null) return null;
    const { unionPlanes: t, intersectionPlanes: s } = e.clippingContext;
    let n = null;
    if (t.length > 0 || s.length > 0) {
      const i = e.renderer.currentSamples;
      this.alphaToCoverage && i > 1 ? n = eE() : e.stack.addToStack(JC());
    }
    return n;
  }
  setupHardwareClipping(e) {
    if (this.hardwareClipping = false, e.clippingContext === null) return;
    const t = e.clippingContext.unionPlanes.length;
    t > 0 && t <= 8 && e.isAvailable("clipDistance") && (e.stack.addToStack(tE()), this.hardwareClipping = true);
  }
  setupDepth(e) {
    const { renderer: t, camera: s } = e;
    let n = this.depthNode;
    if (n === null) {
      const i = t.getMRT();
      i && i.has("depth") ? n = i.get("depth") : t.logarithmicDepthBuffer === true && (s.isPerspectiveCamera ? n = qy(rs.z, $o, Wo) : n = dl(rs.z, $o, Wo));
    }
    n !== null && jy.assign(n).toStack();
  }
  setupPositionView() {
    return ua.mul($t).xyz;
  }
  setupModelViewProjection() {
    return lo.mul(rs);
  }
  setupVertex(e) {
    return e.addStack(), this.setupPosition(e), e.context.position = e.removeStack(), _S;
  }
  setupPosition(e) {
    const { object: t, geometry: s } = e;
    if ((s.morphAttributes.position || s.morphAttributes.normal || s.morphAttributes.color) && NS(t).toStack(), t.isSkinnedMesh === true && AS(t).toStack(), this.displacementMap) {
      const n = Qr("displacementMap", "texture"), i = Qr("displacementScale", "float"), r = Qr("displacementBias", "float");
      $t.addAssign(In.normalize().mul(n.x.mul(i).add(r)));
    }
    return t.isBatchedMesh && SS(t).toStack(), t.isInstancedMesh && t.instanceMatrix && t.instanceMatrix.isInstancedBufferAttribute === true && MS(t).toStack(), this.positionNode !== null && $t.assign(Za(this.positionNode, "POSITION", "vec3")), $t;
  }
  setupDiffuseColor(e) {
    const { object: t, geometry: s } = e;
    this.maskNode !== null && Jn(this.maskNode).not().discard();
    let n = this.colorNode ? Le(this.colorNode) : HM;
    this.vertexColors === true && s.hasAttribute("color") && (n = n.mul(kS())), t.instanceColor && (n = ch("vec3", "vInstanceColor").mul(n)), t.isBatchedMesh && t._colorsTexture && (n = ch("vec3", "vBatchColor").mul(n)), Tt.assign(n);
    const i = this.opacityNode ? k(this.opacityNode) : Oy;
    Tt.a.assign(Tt.a.mul(i));
    let r = null;
    (this.alphaTestNode !== null || this.alphaTest > 0) && (r = this.alphaTestNode !== null ? k(this.alphaTestNode) : WM, this.alphaToCoverage === true ? (Tt.a = Xi(r, r.add(my(Tt.a)), Tt.a), Tt.a.lessThanEqual(0).discard()) : Tt.a.lessThanEqual(r).discard()), this.alphaHash === true && Tt.a.lessThan(nE($t)).discard(), e.isOpaque() && Tt.a.assign(1);
  }
  setupVariants() {
  }
  setupOutgoingLight() {
    return this.lights === true ? q(0) : Tt.rgb;
  }
  setupNormal() {
    return this.normalNode ? q(this.normalNode) : QM;
  }
  setupEnvironment() {
    let e = null;
    return this.envNode ? e = this.envNode : this.envMap && (e = this.envMap.isCubeTexture ? Qr("envMap", "cubeTexture") : Qr("envMap", "texture")), e;
  }
  setupLightMap(e) {
    let t = null;
    return e.material.lightMap && (t = new HC(Vy)), t;
  }
  setupLights(e) {
    const t = [], s = this.setupEnvironment(e);
    s && s.isLightingNode && t.push(s);
    const n = this.setupLightMap(e);
    n && n.isLightingNode && t.push(n);
    let i = this.aoNode;
    i === null && e.material.aoMap && (i = wS), e.context.getAO && (i = e.context.getAO(i, e)), i && t.push(new $C(i));
    let r = this.lightsNode || e.lightsNode;
    return t.length > 0 && (r = e.renderer.lighting.createNode([...r.getLights(), ...t])), r;
  }
  setupLightingModel() {
  }
  setupLighting(e) {
    const { material: t } = e, { backdropNode: s, backdropAlphaNode: n, emissiveNode: i } = this, a = this.lights === true || this.lightsNode !== null ? this.setupLights(e) : null;
    let c = this.setupOutgoingLight(e);
    if (a && a.getScope().hasLights) {
      const l = this.setupLightingModel(e) || null;
      c = CS(a, l, s, n);
    } else s !== null && (c = q(n !== null ? tt(c, s, n) : s));
    return (i && i.isNode === true || t.emissive && t.emissive.isColor === true) && (Lg.assign(q(i || jM)), c = c.add(Lg)), c;
  }
  setupFog(e, t) {
    const s = e.fogNode;
    return s && (ul.assign(t), t = Le(s.toVar())), t;
  }
  setupPremultipliedAlpha(e, t) {
    return LS(t);
  }
  setupOutput(e, t) {
    return this.fog === true && (t = this.setupFog(e, t)), this.premultipliedAlpha === true && (t = this.setupPremultipliedAlpha(e, t)), t;
  }
  setDefaultValues(e) {
    for (const s in e) {
      const n = e[s];
      this[s] === void 0 && (this[s] = n, n && n.clone && (this[s] = n.clone()));
    }
    const t = Object.getOwnPropertyDescriptors(e.constructor.prototype);
    for (const s in t)
      Object.getOwnPropertyDescriptor(this.constructor.prototype, s) === void 0 && t[s].get !== void 0 && Object.defineProperty(this.constructor.prototype, s, t[s]);
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {}, nodes: {} });
    const s = hn.prototype.toJSON.call(this, e);
    s.inputNodes = {};
    for (const { property: i, childNode: r } of this._getNodeChildren())
      s.inputNodes[i] = r.toJSON(e).uuid;
    function n(i) {
      const r = [];
      for (const a in i) {
        const c = i[a];
        delete c.metadata, r.push(c);
      }
      return r;
    }
    if (t) {
      const i = n(e.textures), r = n(e.images), a = n(e.nodes);
      i.length > 0 && (s.textures = i), r.length > 0 && (s.images = r), a.length > 0 && (s.nodes = a);
    }
    return s;
  }
  copy(e) {
    return this.lightsNode = e.lightsNode, this.envNode = e.envNode, this.aoNode = e.aoNode, this.colorNode = e.colorNode, this.normalNode = e.normalNode, this.opacityNode = e.opacityNode, this.backdropNode = e.backdropNode, this.backdropAlphaNode = e.backdropAlphaNode, this.alphaTestNode = e.alphaTestNode, this.maskNode = e.maskNode, this.maskShadowNode = e.maskShadowNode, this.positionNode = e.positionNode, this.geometryNode = e.geometryNode, this.depthNode = e.depthNode, this.receivedShadowPositionNode = e.receivedShadowPositionNode, this.castShadowPositionNode = e.castShadowPositionNode, this.receivedShadowNode = e.receivedShadowNode, this.castShadowNode = e.castShadowNode, this.outputNode = e.outputNode, this.mrtNode = e.mrtNode, this.fragmentNode = e.fragmentNode, this.vertexNode = e.vertexNode, this.contextNode = e.contextNode, super.copy(e);
  }
}
const hE = new Qf();
const pE = new zN();
const mE = new PN();
const Xy = j(([o = Ly]) => {
  const e = o.z.atan(o.x).mul(1 / (Math.PI * 2)).add(0.5), t = o.y.clamp(-1, 1).asin().mul(1 / Math.PI).add(0.5);
  return xe(e, t);
});
class PS extends Ki {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isCubeRenderTarget = true;
    const s = { width: e, height: e, depth: 1 }, n = [s, s, s, s, s, s];
    this.texture = new Jf(n), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    const s = t.minFilter, n = t.generateMipmaps;
    t.generateMipmaps = true, this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const i = new e0(5, 5, 5), r = Xy(Ly), a = new ss();
    a.colorNode = ht(t, r, 0), a.side = Es, a.blending = io;
    const c = new oe(i, a), l = new _l();
    l.add(c), t.minFilter === _n && (t.minFilter = Xt);
    const u = new i5(1, 10, this), h = e.getMRT();
    return e.setMRT(null), u.update(e, l), e.setMRT(h), t.minFilter = s, t.generateMipmaps = n, c.geometry.dispose(), c.material.dispose(), this;
  }
  clear(e, t = true, s = true, n = true) {
    const i = e.getRenderTarget();
    for (let r = 0; r < 6; r++) e.setRenderTarget(this, r), e.clear(t, s, n);
    e.setRenderTarget(i);
  }
}
const Hu = /* @__PURE__ */ new WeakMap();
class yE extends ns {
  static get type() {
    return "CubeMapNode";
  }
  constructor(e) {
    super("vec3"), this.envNode = e, this._cubeTexture = null, this._cubeTextureNode = wn(null);
    const t = new Jf();
    t.isRenderTargetTexture = true, this._defaultTexture = t, this.updateBeforeType = De.RENDER;
  }
  updateBefore(e) {
    const { renderer: t, material: s } = e, n = this.envNode;
    if (n.isTextureNode || n.isMaterialReferenceNode) {
      const i = n.isTextureNode ? n.value : s[n.property];
      if (i && i.isTexture) {
        const r = i.mapping;
        if (r === _1 || r === T1) {
          if (Hu.has(i)) {
            const a = Hu.get(i);
            Cb(a, i.mapping), this._cubeTexture = a;
          } else {
            const a = i.image;
            if (xE(a)) {
              const c = new PS(a.height);
              c.fromEquirectangularTexture(t, i), Cb(c.texture, i.mapping), this._cubeTexture = c.texture, Hu.set(i, c.texture), i.addEventListener("dispose", IS);
            } else this._cubeTexture = this._defaultTexture;
          }
          this._cubeTextureNode.value = this._cubeTexture;
        } else this._cubeTextureNode = this.envNode;
      }
    }
  }
  setup(e) {
    return this.updateBefore(e), this._cubeTextureNode;
  }
}
function xE(o) {
  return o == null ? false : o.height > 0;
}
function IS(o) {
  const e = o.target;
  e.removeEventListener("dispose", IS);
  const t = Hu.get(e);
  t !== void 0 && (Hu.delete(e), t.dispose());
}
function Cb(o, e) {
  e === _1 ? o.mapping = gl : e === T1 && (o.mapping = Pp);
}
const DS = Xe(yE).setParameterLength(1);
const wE = new Gs();
const El = j(({ f0: o, f90: e, dotVH: t }) => {
  const s = t.mul(-5.55473).sub(6.98316).mul(t).exp2();
  return o.mul(s.oneMinus()).add(e.mul(s));
});
const tc = j((o) => o.diffuseColor.mul(1 / Math.PI));
const _E = () => k(0.25);
const TE = j(
  ({ dotNH: o }) => _f.mul(k(0.5)).add(1).mul(k(1 / Math.PI)).mul(o.pow(_f))
);
const ME = j(({ lightDirection: o }) => {
  const e = o.add(Ft).normalize(), t = ut.dot(e).clamp(), s = Ft.dot(e).clamp(), n = El({ f0: ia, f90: 1, dotVH: s }), i = _E(), r = TE({ dotNH: t });
  return n.mul(i).mul(r);
});
const SE = new IN();
const AE = new kN();
const OS = j((o) => {
  if (o.geometry.hasAttribute("normal") === false) return k(0);
  const e = Nl.dFdx().abs().max(Nl.dFdy().abs());
  return e.x.max(e.y).max(e.z);
});
const Ky = j((o) => {
  const { roughness: e } = o, t = OS();
  let s = e.max(0.0525);
  return s = s.add(t), s = s.min(1), s;
});
const VS = j(({ alpha: o, dotNL: e, dotNV: t }) => {
  const s = o.pow2(), n = e.mul(s.add(s.oneMinus().mul(t.pow2())).sqrt()), i = t.mul(s.add(s.oneMinus().mul(e.pow2())).sqrt());
  return ei(0.5, n.add(i).max(d0));
}).setLayout({
  name: "V_GGX_SmithCorrelated",
  type: "float",
  inputs: [
    { name: "alpha", type: "float" },
    { name: "dotNL", type: "float" },
    { name: "dotNV", type: "float" }
  ]
});
const NE = j(
  ({
    alphaT: o,
    alphaB: e,
    dotTV: t,
    dotBV: s,
    dotTL: n,
    dotBL: i,
    dotNV: r,
    dotNL: a
  }) => {
    const c = a.mul(q(o.mul(t), e.mul(s), r).length()), l = r.mul(q(o.mul(n), e.mul(i), a).length());
    return ei(0.5, c.add(l).max(d0));
  }
).setLayout({
  name: "V_GGX_SmithCorrelated_Anisotropic",
  type: "float",
  inputs: [
    { name: "alphaT", type: "float", qualifier: "in" },
    { name: "alphaB", type: "float", qualifier: "in" },
    { name: "dotTV", type: "float", qualifier: "in" },
    { name: "dotBV", type: "float", qualifier: "in" },
    { name: "dotTL", type: "float", qualifier: "in" },
    { name: "dotBL", type: "float", qualifier: "in" },
    { name: "dotNV", type: "float", qualifier: "in" },
    { name: "dotNL", type: "float", qualifier: "in" }
  ]
});
const GS = j(({ alpha: o, dotNH: e }) => {
  const t = o.pow2(), s = e.pow2().mul(t.oneMinus()).oneMinus();
  return t.div(s.pow2()).mul(1 / Math.PI);
}).setLayout({
  name: "D_GGX",
  type: "float",
  inputs: [
    { name: "alpha", type: "float" },
    { name: "dotNH", type: "float" }
  ]
});
const CE = k(1 / Math.PI);
const EE = j(({ alphaT: o, alphaB: e, dotNH: t, dotTH: s, dotBH: n }) => {
  const i = o.mul(e), r = q(e.mul(s), o.mul(n), i.mul(t)), a = r.dot(r), c = i.div(a);
  return CE.mul(i.mul(c.pow2()));
}).setLayout({
  name: "D_GGX_Anisotropic",
  type: "float",
  inputs: [
    { name: "alphaT", type: "float", qualifier: "in" },
    { name: "alphaB", type: "float", qualifier: "in" },
    { name: "dotNH", type: "float", qualifier: "in" },
    { name: "dotTH", type: "float", qualifier: "in" },
    { name: "dotBH", type: "float", qualifier: "in" }
  ]
});
const Zy = j(
  ({
    lightDirection: o,
    f0: e,
    f90: t,
    roughness: s,
    f: n,
    normalView: i = ut,
    USE_IRIDESCENCE: r,
    USE_ANISOTROPY: a
  }) => {
    const c = s.pow2(), l = o.add(Ft).normalize(), u = i.dot(o).clamp(), h = i.dot(Ft).clamp(), d = i.dot(l).clamp(), p = Ft.dot(l).clamp();
    let f = El({ f0: e, f90: t, dotVH: p }), m, g;
    if (vl(r) && (f = u0.mix(f, n)), vl(a)) {
      const y = Gu.dot(o), x = Gu.dot(Ft), v = Gu.dot(l), w = Ka.dot(o), S = Ka.dot(Ft), T = Ka.dot(l);
      m = NE({
        alphaT: wf,
        alphaB: c,
        dotTV: x,
        dotBV: S,
        dotTL: y,
        dotBL: w,
        dotNV: h,
        dotNL: u
      }), g = EE({ alphaT: wf, alphaB: c, dotNH: d, dotTH: v, dotBH: T });
    } else
      m = VS({ alpha: c, dotNL: u, dotNV: h }), g = GS({ alpha: c, dotNH: d });
    return f.mul(m).mul(g);
  }
);
const BE = new Uint16Array([
  12469,
  15057,
  12620,
  14925,
  13266,
  14620,
  13807,
  14376,
  14323,
  13990,
  14545,
  13625,
  14713,
  13328,
  14840,
  12882,
  14931,
  12528,
  14996,
  12233,
  15039,
  11829,
  15066,
  11525,
  15080,
  11295,
  15085,
  10976,
  15082,
  10705,
  15073,
  10495,
  13880,
  14564,
  13898,
  14542,
  13977,
  14430,
  14158,
  14124,
  14393,
  13732,
  14556,
  13410,
  14702,
  12996,
  14814,
  12596,
  14891,
  12291,
  14937,
  11834,
  14957,
  11489,
  14958,
  11194,
  14943,
  10803,
  14921,
  10506,
  14893,
  10278,
  14858,
  9960,
  14484,
  14039,
  14487,
  14025,
  14499,
  13941,
  14524,
  13740,
  14574,
  13468,
  14654,
  13106,
  14743,
  12678,
  14818,
  12344,
  14867,
  11893,
  14889,
  11509,
  14893,
  11180,
  14881,
  10751,
  14852,
  10428,
  14812,
  10128,
  14765,
  9754,
  14712,
  9466,
  14764,
  13480,
  14764,
  13475,
  14766,
  13440,
  14766,
  13347,
  14769,
  13070,
  14786,
  12713,
  14816,
  12387,
  14844,
  11957,
  14860,
  11549,
  14868,
  11215,
  14855,
  10751,
  14825,
  10403,
  14782,
  10044,
  14729,
  9651,
  14666,
  9352,
  14599,
  9029,
  14967,
  12835,
  14966,
  12831,
  14963,
  12804,
  14954,
  12723,
  14936,
  12564,
  14917,
  12347,
  14900,
  11958,
  14886,
  11569,
  14878,
  11247,
  14859,
  10765,
  14828,
  10401,
  14784,
  10011,
  14727,
  9600,
  14660,
  9289,
  14586,
  8893,
  14508,
  8533,
  15111,
  12234,
  15110,
  12234,
  15104,
  12216,
  15092,
  12156,
  15067,
  12010,
  15028,
  11776,
  14981,
  11500,
  14942,
  11205,
  14902,
  10752,
  14861,
  10393,
  14812,
  9991,
  14752,
  9570,
  14682,
  9252,
  14603,
  8808,
  14519,
  8445,
  14431,
  8145,
  15209,
  11449,
  15208,
  11451,
  15202,
  11451,
  15190,
  11438,
  15163,
  11384,
  15117,
  11274,
  15055,
  10979,
  14994,
  10648,
  14932,
  10343,
  14871,
  9936,
  14803,
  9532,
  14729,
  9218,
  14645,
  8742,
  14556,
  8381,
  14461,
  8020,
  14365,
  7603,
  15273,
  10603,
  15272,
  10607,
  15267,
  10619,
  15256,
  10631,
  15231,
  10614,
  15182,
  10535,
  15118,
  10389,
  15042,
  10167,
  14963,
  9787,
  14883,
  9447,
  14800,
  9115,
  14710,
  8665,
  14615,
  8318,
  14514,
  7911,
  14411,
  7507,
  14279,
  7198,
  15314,
  9675,
  15313,
  9683,
  15309,
  9712,
  15298,
  9759,
  15277,
  9797,
  15229,
  9773,
  15166,
  9668,
  15084,
  9487,
  14995,
  9274,
  14898,
  8910,
  14800,
  8539,
  14697,
  8234,
  14590,
  7790,
  14479,
  7409,
  14367,
  7067,
  14178,
  6621,
  15337,
  8619,
  15337,
  8631,
  15333,
  8677,
  15325,
  8769,
  15305,
  8871,
  15264,
  8940,
  15202,
  8909,
  15119,
  8775,
  15022,
  8565,
  14916,
  8328,
  14804,
  8009,
  14688,
  7614,
  14569,
  7287,
  14448,
  6888,
  14321,
  6483,
  14088,
  6171,
  15350,
  7402,
  15350,
  7419,
  15347,
  7480,
  15340,
  7613,
  15322,
  7804,
  15287,
  7973,
  15229,
  8057,
  15148,
  8012,
  15046,
  7846,
  14933,
  7611,
  14810,
  7357,
  14682,
  7069,
  14552,
  6656,
  14421,
  6316,
  14251,
  5948,
  14007,
  5528,
  15356,
  5942,
  15356,
  5977,
  15353,
  6119,
  15348,
  6294,
  15332,
  6551,
  15302,
  6824,
  15249,
  7044,
  15171,
  7122,
  15070,
  7050,
  14949,
  6861,
  14818,
  6611,
  14679,
  6349,
  14538,
  6067,
  14398,
  5651,
  14189,
  5311,
  13935,
  4958,
  15359,
  4123,
  15359,
  4153,
  15356,
  4296,
  15353,
  4646,
  15338,
  5160,
  15311,
  5508,
  15263,
  5829,
  15188,
  6042,
  15088,
  6094,
  14966,
  6001,
  14826,
  5796,
  14678,
  5543,
  14527,
  5287,
  14377,
  4985,
  14133,
  4586,
  13869,
  4257,
  15360,
  1563,
  15360,
  1642,
  15358,
  2076,
  15354,
  2636,
  15341,
  3350,
  15317,
  4019,
  15273,
  4429,
  15203,
  4732,
  15105,
  4911,
  14981,
  4932,
  14836,
  4818,
  14679,
  4621,
  14517,
  4386,
  14359,
  4156,
  14083,
  3795,
  13808,
  3437,
  15360,
  122,
  15360,
  137,
  15358,
  285,
  15355,
  636,
  15344,
  1274,
  15322,
  2177,
  15281,
  2765,
  15215,
  3223,
  15120,
  3451,
  14995,
  3569,
  14846,
  3567,
  14681,
  3466,
  14511,
  3305,
  14344,
  3121,
  14037,
  2800,
  13753,
  2467,
  15360,
  0,
  15360,
  1,
  15359,
  21,
  15355,
  89,
  15346,
  253,
  15325,
  479,
  15287,
  796,
  15225,
  1148,
  15133,
  1492,
  15008,
  1749,
  14856,
  1882,
  14685,
  1886,
  14506,
  1783,
  14324,
  1608,
  13996,
  1398,
  13702,
  1183
]);
let lr = null;
const lh = j(({ roughness: o, dotNV: e }) => {
  lr === null && (lr = new Dl(BE, 16, 16, Di, Cs), lr.name = "DFG_LUT", lr.minFilter = Xt, lr.magFilter = Xt, lr.wrapS = hi, lr.wrapT = hi, lr.generateMipmaps = false, lr.needsUpdate = true);
  const t = xe(o, e);
  return ht(lr, t).rg;
});
const FE = j(
  ({
    lightDirection: o,
    f0: e,
    f90: t,
    roughness: s,
    f: n,
    USE_IRIDESCENCE: i,
    USE_ANISOTROPY: r
  }) => {
    const a = Zy({
      lightDirection: o,
      f0: e,
      f90: t,
      roughness: s,
      f: n,
      USE_IRIDESCENCE: i,
      USE_ANISOTROPY: r
    }), c = ut.dot(o).clamp(), l = ut.dot(Ft).clamp(), u = lh({ roughness: s, dotNV: l }), h = lh({ roughness: s, dotNV: c }), d = e.mul(u.x).add(t.mul(u.y)), p = e.mul(h.x).add(t.mul(h.y)), f = u.x.add(u.y), m = h.x.add(h.y), g = k(1).sub(f), y = k(1).sub(m), x = e.add(e.oneMinus().mul(0.047619)), v = d.mul(p).mul(x).div(k(1).sub(g.mul(y).mul(x).mul(x)).add(d0)), w = g.mul(y), S = v.mul(w);
    return a.add(S);
  }
);
const $S = j((o) => {
  const { dotNV: e, specularColor: t, specularF90: s, roughness: n } = o, i = lh({ dotNV: e, roughness: n });
  return t.mul(i.x).add(s.mul(i.y));
});
const Hg = j(({ f: o, f90: e, dotVH: t }) => {
  const s = t.oneMinus().saturate(), n = s.mul(s), i = s.mul(n, n).clamp(0, 0.9999);
  return o.sub(q(e).mul(i)).div(i.oneMinus());
}).setLayout({
  name: "Schlick_to_F0",
  type: "vec3",
  inputs: [
    { name: "f", type: "vec3" },
    { name: "f90", type: "float" },
    { name: "dotVH", type: "float" }
  ]
});
const kE = j(({ roughness: o, dotNH: e }) => {
  const t = o.pow2(), s = k(1).div(t), i = e.pow2().oneMinus().max(78125e-7);
  return k(2).add(s).mul(i.pow(s.mul(0.5))).div(2 * Math.PI);
}).setLayout({
  name: "D_Charlie",
  type: "float",
  inputs: [
    { name: "roughness", type: "float" },
    { name: "dotNH", type: "float" }
  ]
});
const LE = j(
  ({ dotNV: o, dotNL: e }) => k(1).div(k(4).mul(e.add(o).sub(e.mul(o))))
).setLayout({
  name: "V_Neubelt",
  type: "float",
  inputs: [
    { name: "dotNV", type: "float" },
    { name: "dotNL", type: "float" }
  ]
});
const PE = j(({ lightDirection: o }) => {
  const e = o.add(Ft).normalize(), t = ut.dot(o).clamp(), s = ut.dot(Ft).clamp(), n = ut.dot(e).clamp(), i = kE({ roughness: Go, dotNH: n }), r = LE({ dotNV: s, dotNL: t });
  return Gn.mul(i).mul(r);
});
const Eb = j(({ N: o, V: e, roughness: t }) => {
  const i = 78125e-7, r = o.dot(e).saturate(), a = xe(t, r.oneMinus().sqrt());
  return a.assign(a.mul(0.984375).add(i)), a;
}).setLayout({
  name: "LTC_Uv",
  type: "vec2",
  inputs: [
    { name: "N", type: "vec3" },
    { name: "V", type: "vec3" },
    { name: "roughness", type: "float" }
  ]
});
const IE = j(({ f: o }) => {
  const e = o.length();
  return Qt(e.mul(e).add(o.z).div(e.add(1)), 0);
}).setLayout({
  name: "LTC_ClippedSphereFormFactor",
  type: "float",
  inputs: [{ name: "f", type: "vec3" }]
});
const gd = j(({ v1: o, v2: e }) => {
  const t = o.dot(e), s = t.abs().toVar(), n = s.mul(0.0145206).add(0.4965155).mul(s).add(0.8543985).toVar(), i = s.add(4.1616724).mul(s).add(3.417594).toVar(), r = n.div(i), a = t.greaterThan(0).select(r, Qt(t.mul(t).oneMinus(), 1e-7).inverseSqrt().mul(0.5).sub(r));
  return o.cross(e).mul(a);
}).setLayout({
  name: "LTC_EdgeVectorFormFactor",
  type: "vec3",
  inputs: [
    { name: "v1", type: "vec3" },
    { name: "v2", type: "vec3" }
  ]
});
const Am = j(({ N: o, V: e, P: t, mInv: s, p0: n, p1: i, p2: r, p3: a }) => {
  const c = i.sub(n).toVar(), l = a.sub(n).toVar(), u = c.cross(l), h = q().toVar();
  return Ie(u.dot(t.sub(n)).greaterThanEqual(0), () => {
    const d = e.sub(o.mul(e.dot(o))).normalize(), p = o.cross(d).negate(), f = s.mul($s(d, p, o).transpose()).toVar(), m = f.mul(n.sub(t)).normalize().toVar(), g = f.mul(i.sub(t)).normalize().toVar(), y = f.mul(r.sub(t)).normalize().toVar(), x = f.mul(a.sub(t)).normalize().toVar(), v = q(0).toVar();
    v.addAssign(gd({ v1: m, v2: g })), v.addAssign(gd({ v1: g, v2: y })), v.addAssign(gd({ v1: y, v2: x })), v.addAssign(gd({ v1: x, v2: m })), h.assign(q(IE({ f: v })));
  }), h;
}).setLayout({
  name: "LTC_Evaluate",
  type: "vec3",
  inputs: [
    { name: "N", type: "vec3" },
    { name: "V", type: "vec3" },
    { name: "P", type: "vec3" },
    { name: "mInv", type: "mat3" },
    { name: "p0", type: "vec3" },
    { name: "p1", type: "vec3" },
    { name: "p2", type: "vec3" },
    { name: "p3", type: "vec3" }
  ]
});
const v0 = 1 / 6;
const WS = (o) => $e(v0, $e(o, $e(o, o.negate().add(3)).sub(3)).add(1));
const qg = (o) => $e(v0, $e(o, $e(o, $e(3, o).sub(6))).add(4));
const HS = (o) => $e(v0, $e(o, $e(o, $e(-3, o).add(3)).add(3)).add(1));
const jg = (o) => $e(v0, di(o, 3));
const Bb = (o) => WS(o).add(qg(o));
const Fb = (o) => HS(o).add(jg(o));
const kb = (o) => ds(-1, qg(o).div(WS(o).add(qg(o))));
const Lb = (o) => ds(1, jg(o).div(HS(o).add(jg(o))));
const Pb = (o, e, t) => {
  const s = o.uvNode, n = $e(s, e.zw).add(0.5), i = Rr(n), r = qi(n), a = Bb(r.x), c = Fb(r.x), l = kb(r.x), u = Lb(r.x), h = kb(r.y), d = Lb(r.y), p = xe(i.x.add(l), i.y.add(h)).sub(0.5).mul(e.xy), f = xe(i.x.add(u), i.y.add(h)).sub(0.5).mul(e.xy), m = xe(i.x.add(l), i.y.add(d)).sub(0.5).mul(e.xy), g = xe(i.x.add(u), i.y.add(d)).sub(0.5).mul(e.xy), y = Bb(r.y).mul(
    ds(a.mul(o.sample(p).level(t)), c.mul(o.sample(f).level(t)))
  ), x = Fb(r.y).mul(
    ds(a.mul(o.sample(m).level(t)), c.mul(o.sample(g).level(t)))
  );
  return y.add(x);
};
const Qy = j(([o, e]) => {
  const t = xe(o.size(O(e))), s = xe(o.size(O(e.add(1)))), n = ei(1, t), i = ei(1, s), r = Pb(o, Le(n, t), Rr(e)), a = Pb(o, Le(i, s), f0(e));
  return qi(e).mix(r, a);
});
const DE = j(([o, e]) => {
  const t = e.mul(Cy(o));
  return Qy(o, t);
});
const Ib = j(([o, e, t, s, n]) => {
  const i = q(by(e.negate(), Fn(o), ei(1, s))), r = q(Nr(n[0].xyz), Nr(n[1].xyz), Nr(n[2].xyz));
  return Fn(i).mul(t.mul(r));
}).setLayout({
  name: "getVolumeTransmissionRay",
  type: "vec3",
  inputs: [
    { name: "n", type: "vec3" },
    { name: "v", type: "vec3" },
    { name: "thickness", type: "float" },
    { name: "ior", type: "float" },
    { name: "modelMatrix", type: "mat4" }
  ]
});
const zE = j(([o, e]) => o.mul(ji(e.mul(2).sub(2), 0, 1))).setLayout({
  name: "applyIorToRoughness",
  type: "float",
  inputs: [
    { name: "roughness", type: "float" },
    { name: "ior", type: "float" }
  ]
});
const UE = Gy();
const OE = ES();
const Db = j(([o, e, t], { material: s }) => {
  const i = (s.side === Es ? UE : OE).sample(o), r = Ar(ec.x).mul(zE(e, t));
  return Qy(i, r);
});
const zb = j(
  ([o, e, t]) => (Ie(t.notEqual(0), () => {
    const s = p0(e).negate().div(t);
    return oy(s.negate().mul(o));
  }), q(1))
).setLayout({
  name: "volumeAttenuation",
  type: "vec3",
  inputs: [
    { name: "transmissionDistance", type: "float" },
    { name: "attenuationColor", type: "vec3" },
    { name: "attenuationDistance", type: "float" }
  ]
});
const VE = j(([o, e, t, s, n, i, r, a, c, l, u, h, d, p, f]) => {
  let m, g;
  if (f) {
    m = Le().toVar(), g = q().toVar();
    const S = u.sub(1).mul(f.mul(0.025)), T = q(u.sub(S), u, u.add(S));
    St({ start: 0, end: 3 }, ({ i: M }) => {
      const b = T.element(M), R = Ib(o, e, h, b, a), N = r.add(R), C = l.mul(c.mul(Le(N, 1))), B = xe(C.xy.div(C.w)).toVar();
      B.addAssign(1), B.divAssign(2), B.assign(xe(B.x, B.y.oneMinus()));
      const E = Db(B, t, b);
      m.element(M).assign(E.element(M)), m.a.addAssign(E.a), g.element(M).assign(s.element(M).mul(zb(Nr(R), d, p).element(M)));
    }), m.a.divAssign(3);
  } else {
    const S = Ib(o, e, h, u, a), T = r.add(S), M = l.mul(c.mul(Le(T, 1))), b = xe(M.xy.div(M.w)).toVar();
    b.addAssign(1), b.divAssign(2), b.assign(xe(b.x, b.y.oneMinus())), m = Db(b, t, u), g = s.mul(zb(Nr(S), d, p));
  }
  const y = g.rgb.mul(m.rgb), x = o.dot(e).clamp(), v = q($S({ dotNV: x, specularColor: n, specularF90: i, roughness: t })), w = g.r.add(g.g, g.b).div(3);
  return Le(v.oneMinus().mul(y), m.a.oneMinus().mul(w).oneMinus());
});
const GE = $s(
  3.2404542,
  -0.969266,
  0.0556434,
  -1.5371385,
  1.8760108,
  -0.2040259,
  -0.4985314,
  0.041556,
  1.0572252
);
const $E = (o) => {
  const e = o.sqrt();
  return q(1).add(e).div(q(1).sub(e));
};
const Ub = (o, e) => o.sub(e).div(o.add(e)).pow2();
const WE = (o, e) => {
  const t = o.mul(2 * Math.PI * 1e-9), s = q(54856e-17, 44201e-17, 52481e-17), n = q(1681e3, 1795300, 2208400), i = q(43278e5, 93046e5, 66121e5), r = k(9747e-17 * Math.sqrt(2 * Math.PI * 45282e5)).mul(t.mul(2239900).add(e.x).cos()).mul(t.pow2().mul(-45282e5).exp());
  let a = s.mul(i.mul(2 * Math.PI).sqrt()).mul(n.mul(t).add(e).cos()).mul(t.pow2().negate().mul(i).exp());
  return a = q(a.x.add(r), a.y, a.z).div(10685e-11), GE.mul(a);
};
const Ob = j(
  ({
    outsideIOR: o,
    eta2: e,
    cosTheta1: t,
    thinFilmThickness: s,
    baseF0: n
  }) => {
    const i = tt(o, e, Xi(0, 0.03, s)), a = o.div(i).pow2().mul(t.pow2().oneMinus()).oneMinus();
    Ie(a.lessThan(0), () => q(1));
    const c = a.sqrt(), l = Ub(i, o), u = El({ f0: l, f90: 1, dotVH: t }), h = u.oneMinus(), d = i.lessThan(o).select(Math.PI, 0), p = k(Math.PI).sub(d), f = $E(n.clamp(0, 0.9999)), m = Ub(f, i.toVec3()), g = El({ f0: m, f90: 1, dotVH: c }), y = q(
      f.x.lessThan(i).select(Math.PI, 0),
      f.y.lessThan(i).select(Math.PI, 0),
      f.z.lessThan(i).select(Math.PI, 0)
    ), x = i.mul(s, c, 2), v = q(p).add(y), w = u.mul(g).clamp(1e-5, 0.9999), S = w.sqrt(), T = h.pow2().mul(g).div(q(1).sub(w)), b = u.add(T).toVar(), R = T.sub(h).toVar();
    return St({ start: 1, end: 2, condition: "<=", name: "m" }, ({ m: N }) => {
      R.mulAssign(S);
      const C = WE(k(N).mul(x), k(N).mul(v)).mul(2);
      b.addAssign(R.mul(C));
    }), b.max(q(0));
  }
).setLayout({
  name: "evalIridescence",
  type: "vec3",
  inputs: [
    { name: "outsideIOR", type: "float" },
    { name: "eta2", type: "float" },
    { name: "cosTheta1", type: "float" },
    { name: "thinFilmThickness", type: "float" },
    { name: "baseF0", type: "vec3" }
  ]
});
const cu = j(({ normal: o, viewDir: e, roughness: t }) => {
  const s = o.dot(e).saturate(), n = t.mul(t), i = t.add(0.1).reciprocal(), r = k(-1.9362).add(t.mul(1.0678)).add(n.mul(0.4573)).sub(i.mul(0.8469)), a = k(-0.6014).add(t.mul(0.5538)).sub(n.mul(0.467)).sub(i.mul(0.1255));
  return r.mul(s).add(a).exp().saturate();
});
const lu = q(0.04);
const yd = k(1);
const Vb = k(1);
const Xg = k(-2);
const xd = k(0.8);
const Rm = k(-1);
const bd = k(0.4);
const Nm = k(2);
const wd = k(0.305);
const Cm = k(3);
const Gb = k(0.21);
const HE = k(4);
const $b = k(4);
const qE = k(16);
const jE = j(([o]) => {
  const e = q(It(o)).toVar(), t = k(-1).toVar();
  return Ie(e.x.greaterThan(e.z), () => {
    Ie(e.x.greaterThan(e.y), () => {
      t.assign(un(o.x.greaterThan(0), 0, 3));
    }).Else(() => {
      t.assign(un(o.y.greaterThan(0), 1, 4));
    });
  }).Else(() => {
    Ie(e.z.greaterThan(e.y), () => {
      t.assign(un(o.z.greaterThan(0), 2, 5));
    }).Else(() => {
      t.assign(un(o.y.greaterThan(0), 1, 4));
    });
  }), t;
}).setLayout({
  name: "getFace",
  type: "float",
  inputs: [{ name: "direction", type: "vec3" }]
});
const XE = j(([o, e]) => {
  const t = xe().toVar();
  return Ie(e.equal(0), () => {
    t.assign(xe(o.z, o.y).div(It(o.x)));
  }).ElseIf(e.equal(1), () => {
    t.assign(xe(o.x.negate(), o.z.negate()).div(It(o.y)));
  }).ElseIf(e.equal(2), () => {
    t.assign(xe(o.x.negate(), o.y).div(It(o.z)));
  }).ElseIf(e.equal(3), () => {
    t.assign(xe(o.z.negate(), o.y).div(It(o.x)));
  }).ElseIf(e.equal(4), () => {
    t.assign(xe(o.x.negate(), o.z).div(It(o.y)));
  }).Else(() => {
    t.assign(xe(o.x, o.y).div(It(o.z)));
  }), $e(0.5, t.add(1));
}).setLayout({
  name: "getUV",
  type: "vec2",
  inputs: [
    { name: "direction", type: "vec3" },
    { name: "face", type: "float" }
  ]
});
const YE = j(([o]) => {
  const e = k(0).toVar();
  return Ie(o.greaterThanEqual(xd), () => {
    e.assign(Vb.sub(o).mul(Rm.sub(Xg)).div(Vb.sub(xd)).add(Xg));
  }).ElseIf(o.greaterThanEqual(bd), () => {
    e.assign(xd.sub(o).mul(Nm.sub(Rm)).div(xd.sub(bd)).add(Rm));
  }).ElseIf(o.greaterThanEqual(wd), () => {
    e.assign(bd.sub(o).mul(Cm.sub(Nm)).div(bd.sub(wd)).add(Nm));
  }).ElseIf(o.greaterThanEqual(Gb), () => {
    e.assign(wd.sub(o).mul(HE.sub(Cm)).div(wd.sub(Gb)).add(Cm));
  }).Else(() => {
    e.assign(k(-2).mul(Ar($e(1.16, o))));
  }), e;
}).setLayout({
  name: "roughnessToMip",
  type: "float",
  inputs: [{ name: "roughness", type: "float" }]
});
const jS = j(([o, e]) => {
  const t = o.toVar();
  t.assign($e(2, t).sub(1));
  const s = q(t, 1).toVar();
  return Ie(e.equal(0), () => {
    s.assign(s.zyx);
  }).ElseIf(e.equal(1), () => {
    s.assign(s.xzy), s.xz.mulAssign(-1);
  }).ElseIf(e.equal(2), () => {
    s.x.mulAssign(-1);
  }).ElseIf(e.equal(3), () => {
    s.assign(s.zyx), s.xz.mulAssign(-1);
  }).ElseIf(e.equal(4), () => {
    s.assign(s.xzy), s.xy.mulAssign(-1);
  }).ElseIf(e.equal(5), () => {
    s.z.mulAssign(-1);
  }), s;
}).setLayout({
  name: "getDirection",
  type: "vec3",
  inputs: [
    { name: "uv", type: "vec2" },
    { name: "face", type: "float" }
  ]
});
const XS = j(([o, e, t, s, n, i]) => {
  const r = k(t), a = q(e), c = ji(YE(r), Xg, i), l = qi(c), u = Rr(c), h = q(uh(o, a, u, s, n, i)).toVar();
  return Ie(l.notEqual(0), () => {
    const d = q(uh(o, a, u.add(1), s, n, i)).toVar();
    h.assign(tt(h, d, l));
  }), h;
});
const uh = j(([o, e, t, s, n, i]) => {
  const r = k(t).toVar(), a = q(e), c = k(jE(a)).toVar(), l = k(Qt($b.sub(r), 0)).toVar();
  r.assign(Qt(r, $b));
  const u = k(Al(r)).toVar(), h = xe(XE(a, c).mul(u.sub(2)).add(1)).toVar();
  return Ie(c.greaterThan(2), () => {
    h.y.addAssign(u), c.subAssign(3);
  }), h.x.addAssign(c.mul(u)), h.x.addAssign(l.mul($e(3, qE))), h.y.addAssign($e(4, Al(i).sub(u))), h.x.mulAssign(s), h.y.mulAssign(n), o.sample(h).grad(xe(), xe());
});
const Em = j(
  ({
    envMap: o,
    mipInt: e,
    outputDirection: t,
    theta: s,
    axis: n,
    CUBEUV_TEXEL_WIDTH: i,
    CUBEUV_TEXEL_HEIGHT: r,
    CUBEUV_MAX_MIP: a
  }) => {
    const c = ki(s), l = t.mul(c).add(n.cross(t).mul(xn(s))).add(n.mul(n.dot(t).mul(c.oneMinus())));
    return uh(o, l, e, i, r, a);
  }
);
const YS = j(
  ({
    n: o,
    latitudinal: e,
    poleAxis: t,
    outputDirection: s,
    weights: n,
    samples: i,
    dTheta: r,
    mipInt: a,
    envMap: c,
    CUBEUV_TEXEL_WIDTH: l,
    CUBEUV_TEXEL_HEIGHT: u,
    CUBEUV_MAX_MIP: h
  }) => {
    const d = q(un(e, t, uo(t, s))).toVar();
    Ie(d.equal(q(0)), () => {
      d.assign(q(s.z, 0, s.x.negate()));
    }), d.assign(Fn(d));
    const p = q().toVar();
    return p.addAssign(
      n.element(0).mul(
        Em({
          theta: 0,
          axis: d,
          outputDirection: s,
          mipInt: a,
          envMap: c,
          CUBEUV_TEXEL_WIDTH: l,
          CUBEUV_TEXEL_HEIGHT: u,
          CUBEUV_MAX_MIP: h
        })
      )
    ), St({ start: O(1), end: o }, ({ i: f }) => {
      Ie(f.greaterThanEqual(i), () => {
        RS();
      });
      const m = k(r.mul(k(f))).toVar();
      p.addAssign(
        n.element(f).mul(
          Em({
            theta: m.mul(-1),
            axis: d,
            outputDirection: s,
            mipInt: a,
            envMap: c,
            CUBEUV_TEXEL_WIDTH: l,
            CUBEUV_TEXEL_HEIGHT: u,
            CUBEUV_MAX_MIP: h
          })
        )
      ), p.addAssign(
        n.element(f).mul(
          Em({
            theta: m,
            axis: d,
            outputDirection: s,
            mipInt: a,
            envMap: c,
            CUBEUV_TEXEL_WIDTH: l,
            CUBEUV_TEXEL_HEIGHT: u,
            CUBEUV_MAX_MIP: h
          })
        )
      );
    }), Le(p, 1);
  }
);
const KE = j(([o]) => {
  const e = pe(o).toVar();
  return e.assign(e.shiftLeft(pe(16)).bitOr(e.shiftRight(pe(16)))), e.assign(
    e.bitAnd(pe(1431655765)).shiftLeft(pe(1)).bitOr(e.bitAnd(pe(2863311530)).shiftRight(pe(1)))
  ), e.assign(
    e.bitAnd(pe(858993459)).shiftLeft(pe(2)).bitOr(e.bitAnd(pe(3435973836)).shiftRight(pe(2)))
  ), e.assign(
    e.bitAnd(pe(252645135)).shiftLeft(pe(4)).bitOr(e.bitAnd(pe(4042322160)).shiftRight(pe(4)))
  ), e.assign(
    e.bitAnd(pe(16711935)).shiftLeft(pe(8)).bitOr(e.bitAnd(pe(4278255360)).shiftRight(pe(8)))
  ), k(e).mul(23283064365386963e-26);
});
const ZE = j(([o, e]) => xe(k(o).div(k(e)), KE(o)));
const QE = j(([o, e, t]) => {
  const s = t.mul(t).toConst(), n = q(1, 0, 0).toConst(), i = uo(e, n).toConst(), r = Tn(o.x).toConst(), a = $e(2, 3.14159265359).mul(o.y).toConst(), c = r.mul(ki(a)).toConst(), l = r.mul(xn(a)).toVar(), u = $e(0.5, e.z.add(1)).toConst();
  l.assign(
    u.oneMinus().mul(Tn(c.mul(c).oneMinus())).add(u.mul(l))
  );
  const h = n.mul(c).add(i.mul(l)).add(e.mul(Tn(Qt(0, c.mul(c).add(l.mul(l)).oneMinus()))));
  return Fn(q(s.mul(h.x), s.mul(h.y), Qt(0, h.z)));
});
const KS = j(
  ({
    roughness: o,
    mipInt: e,
    envMap: t,
    N_immutable: s,
    GGX_SAMPLES: n,
    CUBEUV_TEXEL_WIDTH: i,
    CUBEUV_TEXEL_HEIGHT: r,
    CUBEUV_MAX_MIP: a
  }) => {
    const c = q(s).toVar(), l = q(0).toVar(), u = k(0).toVar();
    return Ie(o.lessThan(1e-3), () => {
      l.assign(uh(t, c, e, i, r, a));
    }).Else(() => {
      const h = un(It(c.z).lessThan(0.999), q(0, 0, 1), q(1, 0, 0)), d = Fn(uo(h, c)).toVar(), p = uo(c, d).toVar();
      St({ start: pe(0), end: n }, ({ i: f }) => {
        const m = ZE(f, n), g = QE(m, q(0, 0, 1), o), y = Fn(d.mul(g.x).add(p.mul(g.y)).add(c.mul(g.z))), x = Fn(y.mul(bi(c, y).mul(2)).sub(c)), v = Qt(bi(c, x), 0);
        Ie(v.greaterThan(0), () => {
          const w = uh(t, x, e, i, r, a);
          l.addAssign(w.mul(v)), u.addAssign(v);
        });
      }), Ie(u.greaterThan(0), () => {
        l.assign(l.div(u));
      });
    }), Le(l, 1);
  }
);
const Yo = 4;
const Wb = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
const za = 20;
const JE = 512;
const uu = new Gl(-1, 1, 1, -1, 0, 1);
const eB = new yn(90, 1);
const Hb = new Ae();
let Bm = null;
let Fm = 0;
let km = 0;
const tB = new A();
const Af = /* @__PURE__ */ new WeakMap();
const sB = [3, 1, 5, 0, 4, 2];
const Lm = jS(Et(), ho("faceIndex")).normalize();
const A0 = q(Lm.x, Lm.y, Lm.z);
class nB {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._blurMaterial = null, this._ggxMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._backgroundBox = null;
  }
  get _hasInitialized() {
    return this._renderer.hasInitialized();
  }
  fromScene(e, t = 0, s = 0.1, n = 100, i = {}) {
    const { size: r = 256, position: a = tB, renderTarget: c = null } = i;
    if (this._setSize(r), this._hasInitialized === false) {
      Te(
        'PMREMGenerator: ".fromScene()" called before the backend is initialized. Try using "await renderer.init()" instead.'
      );
      const u = c || this._allocateTarget();
      return i.renderTarget = u, this.fromSceneAsync(e, t, s, n, i), u;
    }
    Bm = this._renderer.getRenderTarget(), Fm = this._renderer.getActiveCubeFace(), km = this._renderer.getActiveMipmapLevel();
    const l = c || this._allocateTarget();
    return l.depthBuffer = true, this._init(l), this._sceneToCubeUV(e, s, n, l, a), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
  }
  async fromSceneAsync(e, t = 0, s = 0.1, n = 100, i = {}) {
    return Pt(
      'PMREMGenerator: ".fromSceneAsync()" is deprecated. Use "await renderer.init()" instead.'
    ), await this._renderer.init(), this.fromScene(e, t, s, n, i);
  }
  fromEquirectangular(e, t = null) {
    if (this._hasInitialized === false) {
      Te(
        'PMREMGenerator: .fromEquirectangular() called before the backend is initialized. Try using "await renderer.init()" instead.'
      ), this._setSizeFromTexture(e);
      const s = t || this._allocateTarget();
      return this.fromEquirectangularAsync(e, s), s;
    }
    return this._fromTexture(e, t);
  }
  async fromEquirectangularAsync(e, t = null) {
    return Pt(
      'PMREMGenerator: ".fromEquirectangularAsync()" is deprecated. Use "await renderer.init()" instead.'
    ), await this._renderer.init(), this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    if (this._hasInitialized === false) {
      Te(
        "PMREMGenerator: .fromCubemap() called before the backend is initialized. Try using .fromCubemapAsync() instead."
      ), this._setSizeFromTexture(e);
      const s = t || this._allocateTarget();
      return this.fromCubemapAsync(e, t), s;
    }
    return this._fromTexture(e, t);
  }
  async fromCubemapAsync(e, t = null) {
    return Pt(
      'PMREMGenerator: ".fromCubemapAsync()" is deprecated. Use "await renderer.init()" instead.'
    ), await this._renderer.init(), this._fromTexture(e, t);
  }
  async compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = jb(), await this._compileMaterial(this._cubemapMaterial));
  }
  async compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Xb(), await this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
  }
  _setSizeFromTexture(e) {
    e.mapping === gl || e.mapping === Pp ? this._setSize(
      e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width
    ) : this._setSize(e.image.width / 4);
  }
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodMeshes.length; e++)
      this._lodMeshes[e].geometry.dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Bm, Fm, km), e.scissorTest = false, this._setViewport(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    this._setSizeFromTexture(e), Bm = this._renderer.getRenderTarget(), Fm = this._renderer.getActiveCubeFace(), km = this._renderer.getActiveMipmapLevel();
    const s = t || this._allocateTarget();
    return this._init(s), this._textureToCubeUV(e, s), this._applyPMREM(s), this._cleanup(s), s;
  }
  _allocateTarget() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize;
    return qb(e, t);
  }
  _init(e) {
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e.width || this._pingPongRenderTarget.height !== e.height) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = qb(e.width, e.height);
      const { _lodMax: t } = this;
      ({
        lodMeshes: this._lodMeshes,
        sizeLods: this._sizeLods,
        sigmas: this._sigmas
      } = iB(t)), this._blurMaterial = rB(t, e.width, e.height), this._ggxMaterial = oB(t, e.width, e.height);
    }
  }
  async _compileMaterial(e) {
    const t = new oe(new fs(), e);
    await this._renderer.compile(t, uu);
  }
  _sceneToCubeUV(e, t, s, n, i) {
    const r = eB;
    r.near = t, r.far = s;
    const a = [1, 1, 1, 1, -1, 1], c = [1, -1, 1, -1, 1, -1], l = this._renderer, u = l.autoClear;
    l.getClearColor(Hb), l.autoClear = false, this._backgroundBox === null && (this._backgroundBox = new oe(
      new e0(),
      new Gs({
        name: "PMREM.Background",
        side: Es,
        depthWrite: false,
        depthTest: false
      })
    ));
    const h = this._backgroundBox, d = h.material;
    let p = false;
    const f = e.background;
    f ? f.isColor && (d.color.copy(f), e.background = null, p = true) : (d.color.copy(Hb), p = true), l.setRenderTarget(n), l.clear(), p && l.render(h, r);
    for (let m = 0; m < 6; m++) {
      const g = m % 3;
      g === 0 ? (r.up.set(0, a[m], 0), r.position.set(i.x, i.y, i.z), r.lookAt(i.x + c[m], i.y, i.z)) : g === 1 ? (r.up.set(0, 0, a[m]), r.position.set(i.x, i.y, i.z), r.lookAt(i.x, i.y + c[m], i.z)) : (r.up.set(0, a[m], 0), r.position.set(i.x, i.y, i.z), r.lookAt(i.x, i.y, i.z + c[m]));
      const y = this._cubeSize;
      this._setViewport(n, g * y, m > 2 ? y : 0, y, y), l.render(e, r);
    }
    l.autoClear = u, e.background = f;
  }
  _textureToCubeUV(e, t) {
    const s = this._renderer, n = e.mapping === gl || e.mapping === Pp;
    n ? this._cubemapMaterial === null && (this._cubemapMaterial = jb(e)) : this._equirectMaterial === null && (this._equirectMaterial = Xb(e));
    const i = n ? this._cubemapMaterial : this._equirectMaterial;
    i.fragmentNode.value = e;
    const r = this._lodMeshes[0];
    r.material = i;
    const a = this._cubeSize;
    this._setViewport(t, 0, 0, 3 * a, 2 * a), s.setRenderTarget(t), s.render(r, uu);
  }
  _applyPMREM(e) {
    const t = this._renderer, s = t.autoClear;
    t.autoClear = false;
    const n = this._lodMeshes.length;
    for (let i = 1; i < n; i++) this._applyGGXFilter(e, i - 1, i);
    t.autoClear = s;
  }
  _applyGGXFilter(e, t, s) {
    const n = this._renderer, i = this._pingPongRenderTarget, r = this._ggxMaterial, a = this._lodMeshes[s];
    a.material = r;
    const c = Af.get(r), l = s / (this._lodMeshes.length - 1), u = t / (this._lodMeshes.length - 1), h = Math.sqrt(l * l - u * u), d = 0 + l * 1.25, p = h * d, { _lodMax: f } = this, m = this._sizeLods[s], g = 3 * m * (s > f - Yo ? s - f + Yo : 0), y = 4 * (this._cubeSize - m);
    e.texture.frame = (e.texture.frame || 0) + 1, c.envMap.value = e.texture, c.roughness.value = p, c.mipInt.value = f - t, this._setViewport(i, g, y, 3 * m, 2 * m), n.setRenderTarget(i), n.render(a, uu), i.texture.frame = (i.texture.frame || 0) + 1, c.envMap.value = i.texture, c.roughness.value = 0, c.mipInt.value = f - s, this._setViewport(e, g, y, 3 * m, 2 * m), n.setRenderTarget(e), n.render(a, uu);
  }
  _blur(e, t, s, n, i) {
    const r = this._pingPongRenderTarget;
    this._halfBlur(e, r, t, s, n, "latitudinal", i), this._halfBlur(r, e, s, s, n, "longitudinal", i);
  }
  _halfBlur(e, t, s, n, i, r, a) {
    const c = this._renderer, l = this._blurMaterial;
    r !== "latitudinal" && r !== "longitudinal" && ge("blur direction must be either latitudinal or longitudinal!");
    const u = 3, h = this._lodMeshes[n];
    h.material = l;
    const d = Af.get(l), p = this._sizeLods[s] - 1, f = isFinite(i) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * za - 1), m = i / f, g = isFinite(i) ? 1 + Math.floor(u * m) : za;
    g > za && Te(
      `sigmaRadians, ${i}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${za}`
    );
    const y = [];
    let x = 0;
    for (let M = 0; M < za; ++M) {
      const b = M / m, R = Math.exp(-b * b / 2);
      y.push(R), M === 0 ? x += R : M < g && (x += 2 * R);
    }
    for (let M = 0; M < y.length; M++) y[M] = y[M] / x;
    e.texture.frame = (e.texture.frame || 0) + 1, d.envMap.value = e.texture, d.samples.value = g, d.weights.array = y, d.latitudinal.value = r === "latitudinal" ? 1 : 0, a && (d.poleAxis.value = a);
    const { _lodMax: v } = this;
    d.dTheta.value = f, d.mipInt.value = v - s;
    const w = this._sizeLods[n], S = 3 * w * (n > v - Yo ? n - v + Yo : 0), T = 4 * (this._cubeSize - w);
    this._setViewport(t, S, T, 3 * w, 2 * w), c.setRenderTarget(t), c.render(h, uu);
  }
  _setViewport(e, t, s, n, i) {
    this._renderer.isWebGLRenderer ? (e.viewport.set(t, e.height - i - s, n, i), e.scissor.set(t, e.height - i - s, n, i)) : (e.viewport.set(t, s, n, i), e.scissor.set(t, s, n, i));
  }
}
function iB(o) {
  const e = [], t = [], s = [];
  let n = o;
  const i = o - Yo + 1 + Wb.length;
  for (let r = 0; r < i; r++) {
    const a = Math.pow(2, n);
    e.push(a);
    let c = 1 / a;
    r > o - Yo ? c = Wb[r - o + Yo - 1] : r === 0 && (c = 0), t.push(c);
    const l = 1 / (a - 2), u = -l, h = 1 + l, d = [u, u, h, u, h, h, u, u, h, h, u, h], p = 6, f = 6, m = 3, g = 2, y = 1, x = new Float32Array(m * f * p), v = new Float32Array(g * f * p), w = new Float32Array(y * f * p);
    for (let T = 0; T < p; T++) {
      const M = T % 3 * 2 / 3 - 1, b = T > 2 ? 0 : -1, R = [
        M,
        b,
        0,
        M + 2 / 3,
        b,
        0,
        M + 2 / 3,
        b + 1,
        0,
        M,
        b,
        0,
        M + 2 / 3,
        b + 1,
        0,
        M,
        b + 1,
        0
      ], N = sB[T];
      x.set(R, m * f * N), v.set(d, g * f * N);
      const C = [N, N, N, N, N, N];
      w.set(C, y * f * N);
    }
    const S = new fs();
    S.setAttribute("position", new Ke(x, m)), S.setAttribute("uv", new Ke(v, g)), S.setAttribute("faceIndex", new Ke(w, y)), s.push(new oe(S, null)), n > Yo && n--;
  }
  return { lodMeshes: s, sizeLods: e, sigmas: t };
}
function qb(o, e) {
  const t = {
    magFilter: Xt,
    minFilter: Xt,
    generateMipmaps: false,
    type: Cs,
    format: Cn,
    colorSpace: Kn
  }, s = new Ki(o, e, t);
  return s.texture.mapping = _g, s.texture.name = "PMREM.cubeUv", s.texture.isPMREMTexture = true, s.scissorTest = true, s;
}
function R0(o) {
  const e = new ss();
  return e.depthTest = false, e.depthWrite = false, e.blending = io, e.name = `PMREM_${o}`, e;
}
function rB(o, e, t) {
  const s = ln(new Array(za).fill(0)), n = ke(new A(0, 1, 0)), i = ke(0), r = k(za), a = ke(0), c = ke(1), l = ht(), u = ke(0), h = k(1 / e), d = k(1 / t), p = k(o), f = {
    n: r,
    latitudinal: a,
    weights: s,
    poleAxis: n,
    outputDirection: A0,
    dTheta: i,
    samples: c,
    envMap: l,
    mipInt: u,
    CUBEUV_TEXEL_WIDTH: h,
    CUBEUV_TEXEL_HEIGHT: d,
    CUBEUV_MAX_MIP: p
  }, m = R0("blur");
  return m.fragmentNode = YS({ ...f, latitudinal: a.equal(1) }), Af.set(m, f), m;
}
function oB(o, e, t) {
  const s = ht(), n = ke(0), i = ke(0), r = k(1 / e), a = k(1 / t), c = k(o), l = {
    envMap: s,
    roughness: n,
    mipInt: i,
    CUBEUV_TEXEL_WIDTH: r,
    CUBEUV_TEXEL_HEIGHT: a,
    CUBEUV_MAX_MIP: c
  }, u = R0("ggx");
  return u.fragmentNode = KS({ ...l, N_immutable: A0, GGX_SAMPLES: pe(JE) }), Af.set(u, l), u;
}
function jb(o) {
  const e = R0("cubemap");
  return e.fragmentNode = wn(o, A0), e;
}
function Xb(o) {
  const e = R0("equirect");
  return e.fragmentNode = ht(o, Xy(A0), 0), e;
}
const Yb = /* @__PURE__ */ new WeakMap();
function aB(o) {
  const e = Math.log2(o) - 2, t = 1 / o;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
    texelHeight: t,
    maxMip: e
  };
}
function cB(o, e, t) {
  const s = lB(e);
  let n = s.get(o);
  if ((n !== void 0 ? n.pmremVersion : -1) !== o.pmremVersion) {
    const r = o.image;
    if (o.isCubeTexture)
      if (hB(r)) n = t.fromCubemap(o, n);
      else return null;
    else if (dB(r)) n = t.fromEquirectangular(o, n);
    else return null;
    n.pmremVersion = o.pmremVersion, s.set(o, n);
  }
  return n.texture;
}
function lB(o) {
  let e = Yb.get(o);
  return e === void 0 && (e = /* @__PURE__ */ new WeakMap(), Yb.set(o, e)), e;
}
class uB extends ns {
  static get type() {
    return "PMREMNode";
  }
  constructor(e, t = null, s = null) {
    super("vec3"), this._value = e, this._pmrem = null, this.uvNode = t, this.levelNode = s, this._generator = null;
    const n = new hs();
    n.isRenderTargetTexture = true, this._texture = ht(n), this._width = ke(0), this._height = ke(0), this._maxMip = ke(0), this.updateBeforeType = De.RENDER;
  }
  set value(e) {
    this._value = e, this._pmrem = null;
  }
  get value() {
    return this._value;
  }
  updateFromTexture(e) {
    const t = aB(e.image.height);
    this._texture.value = e, this._width.value = t.texelWidth, this._height.value = t.texelHeight, this._maxMip.value = t.maxMip;
  }
  updateBefore(e) {
    let t = this._pmrem;
    const s = t ? t.pmremVersion : -1, n = this._value;
    s !== n.pmremVersion && (n.isPMREMTexture === true ? t = n : t = cB(n, e.renderer, this._generator), t !== null && (this._pmrem = t, this.updateFromTexture(t)));
  }
  setup(e) {
    this._generator === null && (this._generator = new nB(e.renderer)), this.updateBefore(e);
    let t = this.uvNode;
    t === null && e.context.getUV && (t = e.context.getUV(this, e)), t = Dy.mul(q(t.x, t.y.negate(), t.z));
    let s = this.levelNode;
    return s === null && e.context.getTextureLevel && (s = e.context.getTextureLevel(this)), XS(this._texture, t, s, this._width, this._height, this._maxMip);
  }
  dispose() {
    super.dispose(), this._generator !== null && this._generator.dispose();
  }
}
function hB(o) {
  if (o == null) return false;
  let e = 0;
  const t = 6;
  for (let s = 0; s < t; s++) o[s] !== void 0 && e++;
  return e === t;
}
function dB(o) {
  return o == null ? false : o.height > 0;
}
const Jy = Xe(uB).setParameterLength(1, 3);
const mB = new t0();
const gB = new Zi();
const yB = j(({ normal: o, lightDirection: e, builder: t }) => {
  const s = o.dot(e), n = xe(s.mul(0.5).add(0.5), 0);
  if (t.material.gradientMap) {
    const i = Qr("gradientMap", "texture").context({ getUV: () => n });
    return q(i.r);
  } else {
    const i = n.fwidth().mul(0.5);
    return tt(q(0.7), q(1), Xi(k(0.7).sub(i.x), k(0.7).add(i.x), n.x));
  }
});
const bB = new LN();
const ZS = j(() => {
  const o = q(Ft.z, 0, Ft.x.negate()).normalize(), e = Ft.cross(o);
  return xe(o.dot(ut), e.dot(ut)).mul(0.495).add(0.5);
}).once(["NORMAL", "VERTEX"])().toVar("matcapUV");
const _B = new DN();
class MB extends ns {
  static get type() {
    return "RotateNode";
  }
  constructor(e, t) {
    super(), this.positionNode = e, this.rotationNode = t;
  }
  generateNodeType(e) {
    return this.positionNode.getNodeType(e);
  }
  setup(e) {
    const { rotationNode: t, positionNode: s } = this;
    if (this.getNodeType(e) === "vec2") {
      const i = t.cos(), r = t.sin();
      return l0(i, r, r.negate(), i).mul(s);
    } else {
      const i = t, r = Qo(
        Le(1, 0, 0, 0),
        Le(0, ki(i.x), xn(i.x).negate(), 0),
        Le(0, xn(i.x), ki(i.x), 0),
        Le(0, 0, 0, 1)
      ), a = Qo(
        Le(ki(i.y), 0, xn(i.y), 0),
        Le(0, 1, 0, 0),
        Le(xn(i.y).negate(), 0, ki(i.y), 0),
        Le(0, 0, 0, 1)
      ), c = Qo(
        Le(ki(i.z), xn(i.z).negate(), 0, 0),
        Le(xn(i.z), ki(i.z), 0, 0),
        Le(0, 0, 1, 0),
        Le(0, 0, 0, 1)
      );
      return r.mul(a).mul(c).mul(Le(s, 1)).xyz;
    }
  }
}
const Sh = Xe(MB).setParameterLength(2);
const SB = new bN();
const vB = new I1();
const AB = new qe();
const RB = ke(1).onFrameUpdate(function({ renderer: o }) {
  const e = o.getSize(AB);
  this.value = 0.5 * e.y;
});
const CB = new FN();
co("vec3");
co("vec3");
co("vec3");
class ra {
  constructor() {
    this.weakMaps = {};
  }
  _getWeakMap(e) {
    const t = e.length;
    let s = this.weakMaps[t];
    return s === void 0 && (s = /* @__PURE__ */ new WeakMap(), this.weakMaps[t] = s), s;
  }
  get(e) {
    let t = this._getWeakMap(e);
    for (let s = 0; s < e.length - 1; s++)
      if (t = t.get(e[s]), t === void 0) return;
    return t.get(e[e.length - 1]);
  }
  set(e, t) {
    let s = this._getWeakMap(e);
    for (let n = 0; n < e.length - 1; n++) {
      const i = e[n];
      s.has(i) === false && s.set(i, /* @__PURE__ */ new WeakMap()), s = s.get(i);
    }
    return s.set(e[e.length - 1], t), this;
  }
  delete(e) {
    let t = this._getWeakMap(e);
    for (let s = 0; s < e.length - 1; s++)
      if (t = t.get(e[s]), t === void 0) return false;
    return t.delete(e[e.length - 1]);
  }
}
const QB = new A();
class tx extends Ae {
  constructor(e, t, s, n = 1) {
    super(e, t, s), this.a = n;
  }
  set(e, t, s, n = 1) {
    return this.a = n, super.set(e, t, s);
  }
  copy(e) {
    return e.a !== void 0 && (this.a = e.a), super.copy(e);
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b, this.a);
  }
}
class nv extends yt {
  static get type() {
    return "ParameterNode";
  }
  constructor(e, t = null) {
    super(e, t), this.isParameterNode = true;
  }
  getMemberType(e, t) {
    const s = this.getNodeType(e), n = e.getStructTypeNode(s);
    let i;
    return n !== null ? i = n.getMemberType(e, t) : (ge(`TSL: Member "${t}" not found in struct "${s}".`, new os()), i = "float"), i;
  }
  getHash() {
    return String(this.id);
  }
  generate() {
    return this.name;
  }
}
const eF = (o, e) => new nv(o, e);
class tF extends Be {
  static get type() {
    return "StackNode";
  }
  constructor(e = null) {
    super(), this.nodes = [], this.outputNode = null, this.parent = e, this._currentCond = null, this._expressionNode = null, this._currentNode = null, this.isStackNode = true;
  }
  getElementType(e) {
    return this.hasOutput(e) ? this.outputNode.getElementType(e) : "void";
  }
  generateNodeType(e) {
    return this.hasOutput(e) ? this.outputNode.getNodeType(e) : "void";
  }
  getMemberType(e, t) {
    return this.hasOutput(e) ? this.outputNode.getMemberType(e, t) : "void";
  }
  addToStack(e, t = this.nodes.length) {
    return e.isNode !== true ? (ge("TSL: Invalid node added to stack.", new os()), this) : (this.nodes.splice(t, 0, e), this);
  }
  addToStackBefore(e) {
    const t = this._currentNode ? this.nodes.indexOf(this._currentNode) : 0;
    return this.addToStack(e, t);
  }
  If(e, t) {
    const s = new sl(t);
    return this._currentCond = un(e, s), this.addToStack(this._currentCond);
  }
  ElseIf(e, t) {
    const s = new sl(t), n = un(e, s);
    return this._currentCond.elseNode = n, this._currentCond = n, this;
  }
  Else(e) {
    return this._currentCond.elseNode = new sl(e), this;
  }
  Switch(e) {
    return this._expressionNode = Ee(e), this;
  }
  Case(...e) {
    const t = [];
    if (e.length >= 2)
      for (let a = 0; a < e.length - 1; a++)
        t.push(this._expressionNode.equal(Ee(e[a])));
    else
      ge(
        "TSL: Invalid parameter length. Case() requires at least two parameters.",
        new os()
      );
    const s = e[e.length - 1], n = new sl(s);
    let i = t[0];
    for (let a = 1; a < t.length; a++) i = i.or(t[a]);
    const r = un(i, n);
    return this._currentCond === null ? (this._currentCond = r, this.addToStack(this._currentCond)) : (this._currentCond.elseNode = r, this._currentCond = r, this);
  }
  Default(e) {
    return this.Else(e), this;
  }
  setup(e) {
    const t = e.getNodeProperties(this);
    let s = 0;
    for (const n of this.getChildren())
      n.isVarNode && n.isIntent(e) && n.isAssign(e) !== true || (t["node" + s++] = n);
    return t.outputNode || null;
  }
  hasOutput(e) {
    return this.outputNode && this.outputNode.isNode && this.outputNode.getNodeType(e) !== "void";
  }
  build(e, ...t) {
    const s = Y1(), n = e.buildStage;
    ah(this), e.setActiveStack(this);
    const i = (l) => {
      if (this._currentNode = l, !(l.isVarNode && l.isIntent(e) && l.isAssign(e) !== true)) {
        if (n === "setup") l.build(e);
        else if (n === "analyze") l.build(e, this);
        else if (n === "generate") {
          const u = e.getDataFromNode(l, "any").stages, h = u && u[e.shaderStage];
          if (l.isVarNode && h && h.length === 1 && h[0] && h[0].isStackNode)
            return;
          l.build(e, "void");
        }
      }
    }, r = [...this.nodes];
    for (const l of r) i(l);
    this._currentNode = null;
    const a = this.nodes.filter((l) => r.indexOf(l) === -1);
    for (const l of a) i(l);
    let c;
    return this.hasOutput(e) ? c = this.outputNode.build(e, ...t) : c = super.build(e, ...t), ah(s), e.removeActiveStack(this), c;
  }
}
const Tp = Xe(tF).setParameterLength(0, 1);
function sF(o) {
  return Object.entries(o).map(
    ([e, t]) => typeof t == "string" ? { name: e, type: t, atomic: false } : { name: e, type: t.type, atomic: t.atomic || false }
  );
}
class nF extends Be {
  static get type() {
    return "StructTypeNode";
  }
  constructor(e, t = null) {
    super("struct"), this.membersLayout = sF(e), this.name = t, this.isStructLayoutNode = true;
  }
  getLength() {
    const e = Float32Array.BYTES_PER_ELEMENT;
    let t = 1, s = 0;
    for (const n of this.membersLayout) {
      const i = n.type, r = N5(i), a = C5(i) / e;
      t = Math.max(t, a);
      const l = s % t % a;
      l !== 0 && (s += a - l), s += r;
    }
    return Math.ceil(s / t) * t;
  }
  getMemberType(e, t) {
    const s = this.membersLayout.find((n) => n.name === t);
    return s ? s.type : "void";
  }
  generateNodeType(e) {
    return e.getStructTypeFromNode(this, this.membersLayout, this.name).name;
  }
  setup(e) {
    e.getStructTypeFromNode(this, this.membersLayout, this.name), e.addInclude(this);
  }
  generate(e) {
    return this.getNodeType(e);
  }
}
class iF extends Be {
  static get type() {
    return "StructNode";
  }
  constructor(e, t) {
    super("vec3"), this.structTypeNode = e, this.values = t, this.isStructNode = true;
  }
  generateNodeType(e) {
    return this.structTypeNode.getNodeType(e);
  }
  getMemberType(e, t) {
    return this.structTypeNode.getMemberType(e, t);
  }
  _getChildren() {
    const e = super._getChildren(), t = e.find((s) => s.childNode === this.structTypeNode);
    return e.splice(e.indexOf(t), 1), e.push(t), e;
  }
  generate(e) {
    const t = e.getVarFromNode(this), s = t.type, n = e.getPropertyName(t);
    return e.addLineFlowCode(
      `${n} = ${e.generateStruct(s, this.structTypeNode.membersLayout, this.values)}`,
      this
    ), t.name;
  }
}
const rF = (o, e = null) => {
  const t = new nF(o, e), s = (...n) => {
    let i = null;
    if (n.length > 0)
      if (n[0].isNode) {
        i = {};
        const r = Object.keys(o);
        for (let a = 0; a < n.length; a++) i[r[a]] = n[a];
      } else i = n[0];
    return new iF(t, i);
  };
  return s.layout = t, s.isStruct = true, s;
};
class iv extends Be {
  static get type() {
    return "OutputStructNode";
  }
  constructor(...e) {
    super(), this.members = e, this.isOutputStructNode = true;
  }
  generateNodeType() {
    return "OutputType";
  }
  generate(e) {
    const t = e.getDataFromNode(this);
    if (t.membersLayout === void 0) {
      const r = this.members, a = [];
      for (let c = 0; c < r.length; c++) {
        const l = "m" + c, u = r[c].getNodeType(e);
        a.push({ name: l, type: u, index: c });
      }
      t.membersLayout = a, t.structType = e.getOutputStructTypeFromNode(this, t.membersLayout);
    }
    const s = e.getOutputStructName(), n = this.members, i = s !== "" ? s + "." : "";
    for (let r = 0; r < n.length; r++) {
      const a = n[r].build(e);
      e.addLineFlowCode(`${i}m${r} = ${a}`, this);
    }
    return s;
  }
}
const oF = Xe(iv);
class rv {
  constructor(e = Hn) {
    this.blending = e, this.blendSrc = Ju, this.blendDst = eh, this.blendEquation = ui, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.premultiplyAlpha = false;
  }
  copy(e) {
    return this.blending = e.blending, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.premultiplyAlpha = e.premultiplyAlpha, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const aF = new rv(io);
const cF = new rv(b1);
function ov(o, e) {
  for (let t = 0; t < o.length; t++) if (o[t].name === e) return t;
  return -1;
}
class lF extends iv {
  static get type() {
    return "MRTNode";
  }
  constructor(e) {
    super(), this.outputNodes = e, this.blendModes = { output: cF }, this.isMRTNode = true;
  }
  setBlendMode(e, t) {
    return this.blendModes[e] = t, this;
  }
  getBlendMode(e) {
    return this.blendModes[e] || aF;
  }
  has(e) {
    return this.outputNodes[e] !== void 0;
  }
  get(e) {
    return this.outputNodes[e];
  }
  merge(e) {
    const t = { ...this.outputNodes, ...e.outputNodes }, s = { ...this.blendModes, ...e.blendModes }, n = av(t);
    return n.blendings = s, n;
  }
  setup(e) {
    const t = this.outputNodes, s = e.renderer.getRenderTarget(), n = [], i = s.textures;
    for (const r in t) {
      const a = ov(i, r);
      n[a] = Le(t[r]);
    }
    return this.members = n, super.setup(e);
  }
}
const av = Xe(lF);
class vh extends ns {
  static get type() {
    return "BitcastNode";
  }
  constructor(e, t, s = null) {
    super(), this.valueNode = e, this.conversionType = t, this.inputType = s, this.isBitcastNode = true;
  }
  generateNodeType(e) {
    if (this.inputType !== null) {
      const t = this.valueNode.getNodeType(e), s = e.getTypeLength(t);
      return e.getTypeFromLength(s, this.conversionType);
    }
    return this.conversionType;
  }
  generate(e) {
    const t = this.getNodeType(e);
    let s = "";
    if (this.inputType !== null) {
      const n = this.valueNode.getNodeType(e);
      s = e.getTypeLength(n) === 1 ? this.inputType : e.changeComponentType(n, this.inputType);
    } else s = this.valueNode.getNodeType(e);
    return `${e.getBitcastMethod(t, s)}( ${this.valueNode.build(e, s)} )`;
  }
}
const cv = me(vh).setParameterLength(2);
const uF = (o) => new vh(o, "int", "float");
const lv = (o) => new vh(o, "uint", "float");
const hF = (o) => new vh(o, "float", "int");
const dF = (o) => new vh(o, "float", "uint");
const _d = {};
class Yn extends K {
  static get type() {
    return "BitcountNode";
  }
  constructor(e, t) {
    super(e, t), this.isBitcountNode = true;
  }
  _resolveElementType(e, t, s) {
    s === "int" ? t.assign(cv(e, "uint")) : t.assign(e);
  }
  _returnDataNode(e) {
    switch (e) {
      case "uint":
        return pe;
      case "int":
        return O;
      case "uvec2":
        return K1;
      case "uvec3":
        return ac;
      case "uvec4":
        return ey;
      case "ivec2":
        return _s;
      case "ivec3":
        return Z1;
      case "ivec4":
        return J1;
    }
  }
  _createTrailingZerosBaseLayout(e, t) {
    const s = this._returnDataNode(t);
    return j(([i]) => {
      const r = pe(0);
      this._resolveElementType(i, r, t);
      const a = k(r.bitAnd(hy(r))), l = lv(a).shiftRight(23).sub(127);
      return s(l);
    }).setLayout({ name: e, type: t, inputs: [{ name: "value", type: t }] });
  }
  _createLeadingZerosBaseLayout(e, t) {
    const s = this._returnDataNode(t);
    return j(([i]) => {
      Ie(i.equal(pe(0)), () => pe(32));
      const r = pe(0), a = pe(0);
      return this._resolveElementType(i, r, t), Ie(r.shiftRight(16).equal(0), () => {
        a.addAssign(16), r.shiftLeftAssign(16);
      }), Ie(r.shiftRight(24).equal(0), () => {
        a.addAssign(8), r.shiftLeftAssign(8);
      }), Ie(r.shiftRight(28).equal(0), () => {
        a.addAssign(4), r.shiftLeftAssign(4);
      }), Ie(r.shiftRight(30).equal(0), () => {
        a.addAssign(2), r.shiftLeftAssign(2);
      }), Ie(r.shiftRight(31).equal(0), () => {
        a.addAssign(1);
      }), s(a);
    }).setLayout({ name: e, type: t, inputs: [{ name: "value", type: t }] });
  }
  _createOneBitsBaseLayout(e, t) {
    const s = this._returnDataNode(t);
    return j(([i]) => {
      const r = pe(0);
      this._resolveElementType(i, r, t), r.assign(r.sub(r.shiftRight(pe(1)).bitAnd(pe(1431655765)))), r.assign(
        r.bitAnd(pe(858993459)).add(r.shiftRight(pe(2)).bitAnd(pe(858993459)))
      );
      const a = r.add(r.shiftRight(pe(4))).bitAnd(pe(252645135)).mul(pe(16843009)).shiftRight(pe(24));
      return s(a);
    }).setLayout({ name: e, type: t, inputs: [{ name: "value", type: t }] });
  }
  _createMainLayout(e, t, s, n) {
    const i = this._returnDataNode(t);
    return j(([a]) => {
      if (s === 1) return i(n(a));
      {
        const c = i(0), l = ["x", "y", "z", "w"];
        for (let u = 0; u < s; u++) {
          const h = l[u];
          c[h].assign(n(a[h]));
        }
        return c;
      }
    }).setLayout({ name: e, type: t, inputs: [{ name: "value", type: t }] });
  }
  setup(e) {
    const { method: t, aNode: s } = this, { renderer: n } = e;
    if (n.backend.isWebGPUBackend) return super.setup(e);
    const i = this.getInputType(e), r = e.getElementType(i), a = e.getTypeLength(i), c = `${t}_base_${r}`, l = `${t}_${i}`;
    let u = _d[c];
    if (u === void 0) {
      switch (t) {
        case Yn.COUNT_LEADING_ZEROS: {
          u = this._createLeadingZerosBaseLayout(c, r);
          break;
        }
        case Yn.COUNT_TRAILING_ZEROS: {
          u = this._createTrailingZerosBaseLayout(c, r);
          break;
        }
        case Yn.COUNT_ONE_BITS: {
          u = this._createOneBitsBaseLayout(c, r);
          break;
        }
      }
      _d[c] = u;
    }
    let h = _d[l];
    return h === void 0 && (h = this._createMainLayout(l, i, a, u), _d[l] = h), j(() => h(s))();
  }
}
Yn.COUNT_TRAILING_ZEROS = "countTrailingZeros";
Yn.COUNT_LEADING_ZEROS = "countLeadingZeros";
Yn.COUNT_ONE_BITS = "countOneBits";
const pF = me(Yn, Yn.COUNT_TRAILING_ZEROS).setParameterLength(1);
const fF = me(Yn, Yn.COUNT_LEADING_ZEROS).setParameterLength(1);
const mF = me(Yn, Yn.COUNT_ONE_BITS).setParameterLength(1);
const gF = j(([o]) => {
  const e = o.toUint().mul(747796405).add(2891336453), t = e.shiftRight(e.shiftRight(28).add(4)).bitXor(e).mul(277803737);
  return t.shiftRight(22).bitXor(t).toFloat().mul(1 / 2 ** 32);
});
const Yg = (o, e) => di($e(4, o.mul(rt(1, o))), e);
const yF = (o, e) => o.lessThan(0.5) ? Yg(o.mul(2), e).div(2) : rt(1, Yg($e(rt(1, o), 2), e).div(2));
const xF = (o, e, t) => di(ei(di(o, e), ds(di(o, e), di(rt(1, o), t))), 1 / e);
const bF = (o, e) => xn(Mf.mul(e.mul(o).sub(1))).div(Mf.mul(e.mul(o).sub(1)));
class sx extends ns {
  static get type() {
    return "PackFloatNode";
  }
  constructor(e, t) {
    super(), this.vectorNode = t, this.encoding = e, this.isPackFloatNode = true;
  }
  generateNodeType() {
    return "uint";
  }
  generate(e) {
    const t = this.vectorNode.getNodeType(e);
    return `${e.getFloatPackingMethod(this.encoding)}(${this.vectorNode.build(e, t)})`;
  }
}
const wF = me(sx, "snorm").setParameterLength(1);
const _F = me(sx, "unorm").setParameterLength(1);
const TF = me(sx, "float16").setParameterLength(1);
class nx extends ns {
  static get type() {
    return "UnpackFloatNode";
  }
  constructor(e, t) {
    super(), this.uintNode = t, this.encoding = e, this.isUnpackFloatNode = true;
  }
  generateNodeType() {
    return "vec2";
  }
  generate(e) {
    const t = this.uintNode.getNodeType(e);
    return `${e.getFloatUnpackingMethod(this.encoding)}(${this.uintNode.build(e, t)})`;
  }
}
const MF = me(nx, "snorm").setParameterLength(1);
const SF = me(nx, "unorm").setParameterLength(1);
const vF = me(nx, "float16").setParameterLength(1);
const Kr = j(([o]) => o.fract().sub(0.5).abs()).setLayout({
  name: "tri",
  type: "float",
  inputs: [{ name: "x", type: "float" }]
});
const AF = j(
  ([o]) => q(
    Kr(o.z.add(Kr(o.y.mul(1)))),
    Kr(o.z.add(Kr(o.x.mul(1)))),
    Kr(o.y.add(Kr(o.x.mul(1))))
  )
).setLayout({
  name: "tri3",
  type: "vec3",
  inputs: [{ name: "p", type: "vec3" }]
});
const RF = j(([o, e, t]) => {
  const s = q(o).toVar(), n = k(1.4).toVar(), i = k(0).toVar(), r = q(s).toVar();
  return St({ start: k(0), end: k(3), type: "float", condition: "<=" }, () => {
    const a = q(AF(r.mul(2))).toVar();
    s.addAssign(a.add(t.mul(k(0.1).mul(e)))), r.mulAssign(1.8), n.mulAssign(1.5), s.mulAssign(1.2);
    const c = k(Kr(s.z.add(Kr(s.x.add(Kr(s.y)))))).toVar();
    i.addAssign(c.div(n)), r.addAssign(0.14);
  }), i;
}).setLayout({
  name: "triNoise3D",
  type: "float",
  inputs: [
    { name: "position", type: "vec3" },
    { name: "speed", type: "float" },
    { name: "time", type: "float" }
  ]
});
class NF extends Be {
  static get type() {
    return "FunctionOverloadingNode";
  }
  constructor(e = [], ...t) {
    super(), this.functionNodes = e, this.parametersNodes = t, this._candidateFn = null, this.global = true;
  }
  generateNodeType(e) {
    return this.getCandidateFn(e).shaderNode.layout.type;
  }
  getCandidateFn(e) {
    const t = this.parametersNodes;
    let s = this._candidateFn;
    if (s === null) {
      let n = null, i = -1;
      for (const r of this.functionNodes) {
        const c = r.shaderNode.layout;
        if (c === null)
          throw new Error(
            "FunctionOverloadingNode: FunctionNode must be a layout."
          );
        const l = c.inputs;
        if (t.length === l.length) {
          let u = 0;
          for (let h = 0; h < t.length; h++) {
            const d = t[h], p = l[h];
            d.getNodeType(e) === p.type && u++;
          }
          u > i && (n = r, i = u);
        }
      }
      this._candidateFn = s = n;
    }
    return s;
  }
  setup(e) {
    return this.getCandidateFn(e)(...this.parametersNodes);
  }
}
const CF = Xe(NF);
const en = (o) => (...e) => CF(o, ...e);
const ql = ke(0).setGroup(Pe).onRenderUpdate((o) => o.time);
const EF = ke(0).setGroup(Pe).onRenderUpdate((o) => o.deltaTime);
const uv = ke(0, "uint").setGroup(Pe).onRenderUpdate((o) => o.frameId);
const BF = (o = ql) => o.add(0.75).mul(Math.PI * 2).sin().mul(0.5).add(0.5);
const FF = (o = ql) => o.fract().round();
const kF = (o = ql) => o.add(0.5).fract().mul(2).sub(1).abs();
const LF = (o = ql) => o.fract();
function PF(o, e = null) {
  return po(e, { getUV: typeof o == "function" ? o : () => o });
}
const IF = j(([o, e, t = xe(0.5)]) => Sh(o.sub(t), e).add(t));
const DF = j(([o, e, t = xe(0.5)]) => {
  const s = o.sub(t), n = s.dot(s), r = n.mul(n).mul(e);
  return o.add(s.mul(r));
});
const zF = j(({ position: o = null, horizontal: e = true, vertical: t = false }) => {
  let s;
  o !== null ? (s = pi.toVar(), s[3][0] = o.x, s[3][1] = o.y, s[3][2] = o.z) : s = pi;
  const n = Si.mul(s);
  return vl(e) && (n[0][0] = pi[0].length(), n[0][1] = 0, n[0][2] = 0), vl(t) && (n[1][0] = 0, n[1][1] = pi[1].length(), n[1][2] = 0), n[2][0] = 0, n[2][1] = 0, n[2][2] = 1, lo.mul(n).mul($t);
});
const UF = j(([o = null]) => {
  const e = vf();
  return vf($y(o)).sub(e).lessThan(0).select(Cr, o);
});
const OF = j(([o, e = Et(), t = k(0)]) => {
  const s = o.x, n = o.y, i = t.mod(s.mul(n)).floor(), r = i.mod(s), a = n.sub(i.add(1).div(s).ceil()), c = o.reciprocal(), l = xe(r, a);
  return e.add(l).mul(c);
});
const hv = j(([o, e = null, t = null, s = k(1), n = $t, i = In]) => {
  let r = i.abs().normalize();
  r = r.div(r.dot(q(1)));
  const a = n.yz.mul(s), c = n.zx.mul(s), l = n.xy.mul(s), u = o.value, h = e !== null ? e.value : u, d = t !== null ? t.value : u, p = ht(u, a).mul(r.x), f = ht(h, c).mul(r.y), m = ht(d, l).mul(r.z);
  return ds(p, f, m);
});
const VF = (...o) => hv(...o);
const Lc = new Uo();
const Ma = new A();
const Pc = new A();
const Im = new A();
const hu = new we();
const Td = new A(0, 0, -1);
const hr = new ot();
const du = new A();
const Md = new A();
const pu = new ot();
const Sd = new qe();
const Rf = new Ki();
const GF = Cr.flipX();
Rf.depthTexture = new Xn(1, 1);
let vd = false;
class ix extends kr {
  static get type() {
    return "ReflectorNode";
  }
  constructor(e = {}) {
    super(e.defaultTexture || Rf.texture, GF), this._reflectorBaseNode = e.reflector || new $F(this, e), this._depthNode = null, this.setUpdateMatrix(false);
  }
  get reflector() {
    return this._reflectorBaseNode;
  }
  get target() {
    return this._reflectorBaseNode.target;
  }
  getDepthNode() {
    if (this._depthNode === null) {
      if (this._reflectorBaseNode.depth !== true)
        throw new Error(
          "THREE.ReflectorNode: Depth node can only be requested when the reflector is created with { depth: true }. "
        );
      this._depthNode = new ix({
        defaultTexture: Rf.depthTexture,
        reflector: this._reflectorBaseNode
      });
    }
    return this._depthNode;
  }
  setup(e) {
    return e.object.isQuadMesh || this._reflectorBaseNode.build(e), super.setup(e);
  }
  clone() {
    const e = new this.constructor(this.reflectorNode);
    return e.uvNode = this.uvNode, e.levelNode = this.levelNode, e.biasNode = this.biasNode, e.sampler = this.sampler, e.depthNode = this.depthNode, e.compareNode = this.compareNode, e.gradNode = this.gradNode, e.offsetNode = this.offsetNode, e._reflectorBaseNode = this._reflectorBaseNode, e;
  }
  dispose() {
    super.dispose(), this._reflectorBaseNode.dispose();
  }
}
class $F extends Be {
  static get type() {
    return "ReflectorBaseNode";
  }
  constructor(e, t = {}) {
    super();
    const {
      target: s = new Ht(),
      resolutionScale: n = 1,
      generateMipmaps: i = false,
      bounces: r = true,
      depth: a = false,
      samples: c = 0
    } = t;
    this.textureNode = e, this.target = s, this.resolutionScale = n, t.resolution !== void 0 && (Pt(
      'ReflectorNode: The "resolution" parameter has been renamed to "resolutionScale".'
    ), this.resolutionScale = t.resolution), this.generateMipmaps = i, this.bounces = r, this.depth = a, this.samples = c, this.updateBeforeType = r ? De.RENDER : De.FRAME, this.virtualCameras = /* @__PURE__ */ new WeakMap(), this.renderTargets = /* @__PURE__ */ new Map(), this.forceUpdate = false, this.hasOutput = false;
  }
  _updateResolution(e, t) {
    const s = this.resolutionScale;
    t.getDrawingBufferSize(Sd), e.setSize(Math.round(Sd.width * s), Math.round(Sd.height * s));
  }
  setup(e) {
    return this._updateResolution(Rf, e.renderer), super.setup(e);
  }
  dispose() {
    super.dispose();
    for (const e of this.renderTargets.values()) e.dispose();
  }
  getVirtualCamera(e) {
    let t = this.virtualCameras.get(e);
    return t === void 0 && (t = e.clone(), this.virtualCameras.set(e, t)), t;
  }
  getRenderTarget(e) {
    let t = this.renderTargets.get(e);
    return t === void 0 && (t = new Ki(0, 0, { type: Cs, samples: this.samples }), this.generateMipmaps === true && (t.texture.minFilter = pR, t.texture.generateMipmaps = true), this.depth === true && (t.depthTexture = new Xn()), this.renderTargets.set(e, t)), t;
  }
  updateBefore(e) {
    if (this.bounces === false && vd) return false;
    vd = true;
    const { scene: t, camera: s, renderer: n, material: i } = e, { target: r } = this, a = this.getVirtualCamera(s), c = this.getRenderTarget(a);
    n.getDrawingBufferSize(Sd), this._updateResolution(c, n), Pc.setFromMatrixPosition(r.matrixWorld), Im.setFromMatrixPosition(s.matrixWorld), hu.extractRotation(r.matrixWorld), Ma.set(0, 0, 1), Ma.applyMatrix4(hu), du.subVectors(Pc, Im);
    const l = du.dot(Ma) > 0;
    let u = false;
    if (l === true && this.forceUpdate === false) {
      if (this.hasOutput === false) {
        vd = false;
        return;
      }
      u = true;
    }
    du.reflect(Ma).negate(), du.add(Pc), hu.extractRotation(s.matrixWorld), Td.set(0, 0, -1), Td.applyMatrix4(hu), Td.add(Im), Md.subVectors(Pc, Td), Md.reflect(Ma).negate(), Md.add(Pc), a.coordinateSystem = s.coordinateSystem, a.position.copy(du), a.up.set(0, 1, 0), a.up.applyMatrix4(hu), a.up.reflect(Ma), a.lookAt(Md), a.near = s.near, a.far = s.far, a.updateMatrixWorld(), a.projectionMatrix.copy(s.projectionMatrix), Lc.setFromNormalAndCoplanarPoint(Ma, Pc), Lc.applyMatrix4(a.matrixWorldInverse), hr.set(Lc.normal.x, Lc.normal.y, Lc.normal.z, Lc.constant);
    const h = a.projectionMatrix;
    pu.x = (Math.sign(hr.x) + h.elements[8]) / h.elements[0], pu.y = (Math.sign(hr.y) + h.elements[9]) / h.elements[5], pu.z = -1, pu.w = (1 + h.elements[10]) / h.elements[14], hr.multiplyScalar(1 / hr.dot(pu));
    const d = 0;
    h.elements[2] = hr.x, h.elements[6] = hr.y, h.elements[10] = n.coordinateSystem === xi ? hr.z - d : hr.z + 1 - d, h.elements[14] = hr.w, this.textureNode.value = c.texture, this.depth === true && (this.textureNode.getDepthNode().value = c.depthTexture), i.visible = false;
    const p = n.getRenderTarget(), f = n.getMRT(), m = n.autoClear;
    n.setMRT(null), n.setRenderTarget(c), n.autoClear = true;
    const g = t.name;
    t.name = (t.name || "Scene") + " [ Reflector ]", u ? (n.clear(), this.hasOutput = false) : (n.render(t, a), this.hasOutput = true), t.name = g, n.setMRT(f), n.setRenderTarget(p), n.autoClear = m, i.visible = true, vd = false, this.forceUpdate = false;
  }
  get resolution() {
    return Pt(
      'ReflectorNode: The "resolution" property has been renamed to "resolutionScale".'
    ), this.resolutionScale;
  }
  set resolution(e) {
    Pt(
      'ReflectorNode: The "resolution" property has been renamed to "resolutionScale".'
    ), this.resolutionScale = e;
  }
}
const WF = (o) => new ix(o);
const Dm = new Gl(-1, 1, 1, -1, 0, 1);
class HF extends fs {
  constructor(e = false) {
    super();
    const t = e === false ? [0, -1, 0, 1, 2, 1] : [0, 2, 0, 0, 2, 0];
    this.setAttribute("position", new ts([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ts(t, 2));
  }
}
const qF = new HF();
class rx extends oe {
  constructor(e = null) {
    super(qF, e), this.camera = Dm, this.isQuadMesh = true;
  }
  async renderAsync(e) {
    Pt(
      'QuadMesh: "renderAsync()" has been deprecated. Use "render()" and "await renderer.init();" when creating the renderer.'
    ), await e.init(), e.render(this, Dm);
  }
  render(e) {
    e.render(this, Dm);
  }
}
const jF = new qe();
class XF extends kr {
  static get type() {
    return "RTTNode";
  }
  constructor(e, t = null, s = null, n = { type: Cs }) {
    const i = new Ki(t, s, n);
    super(i.texture, Et()), this.isRTTNode = true, this.node = e, this.width = t, this.height = s, this.pixelRatio = 1, this.renderTarget = i, this.textureNeedsUpdate = true, this.autoUpdate = true, this._rttNode = null, this._quadMesh = new rx(new ss()), this.updateBeforeType = De.RENDER;
  }
  get autoResize() {
    return this.width === null;
  }
  setup(e) {
    return this._rttNode = this.node.context(e.getSharedContext()), this._quadMesh.material.name = "RTT", this._quadMesh.material.needsUpdate = true, super.setup(e);
  }
  setSize(e, t) {
    this.width = e, this.height = t;
    const s = e * this.pixelRatio, n = t * this.pixelRatio;
    this.renderTarget.setSize(s, n), this.textureNeedsUpdate = true;
  }
  setPixelRatio(e) {
    this.pixelRatio = e, this.setSize(this.width, this.height);
  }
  updateBefore({ renderer: e }) {
    if (this.textureNeedsUpdate === false && this.autoUpdate === false) return;
    if (this.textureNeedsUpdate = false, this.autoResize === true) {
      const n = e.getPixelRatio(), i = e.getSize(jF), r = Math.floor(i.width * n), a = Math.floor(i.height * n);
      (r !== this.renderTarget.width || a !== this.renderTarget.height) && (this.renderTarget.setSize(r, a), this.textureNeedsUpdate = true);
    }
    let t = "RTT";
    this.node.name && (t = this.node.name + " [ " + t + " ]"), this._quadMesh.material.fragmentNode = this._rttNode, this._quadMesh.name = t;
    const s = e.getRenderTarget();
    e.setRenderTarget(this.renderTarget), this._quadMesh.render(e), e.setRenderTarget(s);
  }
  clone() {
    const e = new kr(this.value, this.uvNode, this.levelNode);
    return e.sampler = this.sampler, e.referenceNode = this, e;
  }
}
const dv = (o, ...e) => new XF(Ee(o), ...e);
const YF = (o, ...e) => o.isSampleNode || o.isTextureNode ? o : o.isPassNode ? o.getTextureNode() : dv(o, ...e);
const Yc = j(([o, e, t], s) => {
  let n;
  s.renderer.coordinateSystem === xi ? (o = xe(o.x, o.y.oneMinus()).mul(2).sub(1), n = Le(q(o, e), 1)) : n = Le(q(o.x, o.y.oneMinus(), e).mul(2).sub(1), 1);
  const i = Le(t.mul(n));
  return i.xyz.div(i.w);
});
const KF = j(([o, e]) => {
  const t = e.mul(Le(o, 1)), s = t.xy.div(t.w).mul(0.5).add(0.5).toVar();
  return xe(s.x, s.y.oneMinus());
});
const ZF = j(([o, e, t]) => {
  const s = Jo(es(e)), n = _s(o.mul(s)).toVar(), i = es(e, n).toVar(), r = es(e, n.sub(_s(2, 0))).toVar(), a = es(e, n.sub(_s(1, 0))).toVar(), c = es(e, n.add(_s(1, 0))).toVar(), l = es(e, n.add(_s(2, 0))).toVar(), u = es(e, n.add(_s(0, 2))).toVar(), h = es(e, n.add(_s(0, 1))).toVar(), d = es(e, n.sub(_s(0, 1))).toVar(), p = es(e, n.sub(_s(0, 2))).toVar(), f = It(rt(k(2).mul(a).sub(r), i)).toVar(), m = It(rt(k(2).mul(c).sub(l), i)).toVar(), g = It(rt(k(2).mul(h).sub(u), i)).toVar(), y = It(rt(k(2).mul(d).sub(p), i)).toVar(), x = Yc(o, i, t).toVar(), v = f.lessThan(m).select(
    x.sub(Yc(o.sub(xe(k(1).div(s.x), 0)), a, t)),
    x.negate().add(Yc(o.add(xe(k(1).div(s.x), 0)), c, t))
  ), w = g.lessThan(y).select(
    x.sub(Yc(o.add(xe(0, k(1).div(s.y))), h, t)),
    x.negate().add(Yc(o.sub(xe(0, k(1).div(s.y))), d, t))
  );
  return Fn(uo(v, w));
});
const ox = j(
  ([o]) => qi(k(52.9829189).mul(qi(bi(o, xe(0.06711056, 583715e-8)))))
).setLayout({
  name: "interleavedGradientNoise",
  type: "float",
  inputs: [{ name: "position", type: "vec2" }]
});
const Ii = j(([o, e, t]) => {
  const s = k(2.399963229728653), n = Tn(k(o).add(0.5).div(k(e))), i = k(o).mul(s).add(t);
  return xe(ki(i), xn(i)).mul(n);
}).setLayout({
  name: "vogelDiskSample",
  type: "vec2",
  inputs: [
    { name: "sampleIndex", type: "int" },
    { name: "samplesCount", type: "int" },
    { name: "phi", type: "float" }
  ]
});
class QF extends Be {
  static get type() {
    return "SampleNode";
  }
  constructor(e, t = null) {
    super(), this.callback = e, this.uvNode = t, this.isSampleNode = true;
  }
  setup() {
    return this.sample(Et());
  }
  sample(e) {
    return this.callback(e);
  }
}
const JF = (o, e = null) => new QF(o, Ee(e));
class Ms extends Be {
  static get type() {
    return "EventNode";
  }
  constructor(e, t) {
    super("void"), this.eventType = e, this.callback = t, e === Ms.OBJECT ? this.updateType = De.OBJECT : e === Ms.MATERIAL ? this.updateType = De.RENDER : e === Ms.FRAME ? this.updateType = De.FRAME : e === Ms.BEFORE_OBJECT ? this.updateBeforeType = De.OBJECT : e === Ms.BEFORE_MATERIAL ? this.updateBeforeType = De.RENDER : e === Ms.BEFORE_FRAME && (this.updateBeforeType = De.FRAME);
  }
  update(e) {
    this.callback(e);
  }
  updateBefore(e) {
    this.callback(e);
  }
}
Ms.OBJECT = "object";
Ms.MATERIAL = "material";
Ms.FRAME = "frame";
Ms.BEFORE_OBJECT = "beforeObject";
Ms.BEFORE_MATERIAL = "beforeMaterial";
Ms.BEFORE_FRAME = "beforeFrame";
const jl = (o, e) => new Ms(o, e).toStack();
const ek = (o) => jl(Ms.OBJECT, o);
const tk = (o) => jl(Ms.MATERIAL, o);
const sk = (o) => jl(Ms.FRAME, o);
const nk = (o) => jl(Ms.BEFORE_OBJECT, o);
const ik = (o) => jl(Ms.BEFORE_MATERIAL, o);
const rk = (o) => jl(Ms.BEFORE_FRAME, o);
class ok extends vs {
  constructor(e, t, s = Float32Array) {
    const n = ArrayBuffer.isView(e) ? e : new s(e * t);
    super(n, t), this.isStorageInstancedBufferAttribute = true;
  }
}
class ak extends Ke {
  constructor(e, t, s = Float32Array) {
    const n = ArrayBuffer.isView(e) ? e : new s(e * t);
    super(n, t), this.isStorageBufferAttribute = true;
  }
}
const ck = (o, e = "float") => {
  let t, s;
  e.isStruct === true ? (t = e.layout.getLength(), s = gf("float")) : (t = N_(e), s = gf(e));
  const n = new ak(o, t, s);
  return ea(n, e, o);
};
const lk = (o, e = "float") => {
  let t, s;
  e.isStruct === true ? (t = e.layout.getLength(), s = gf("float")) : (t = N_(e), s = gf(e));
  const n = new ok(o, t, s);
  return ea(n, e, n.count);
};
class uk extends Be {
  static get type() {
    return "PointUVNode";
  }
  constructor() {
    super("vec2"), this.isPointUVNode = true;
  }
  generate() {
    return "vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y )";
  }
}
const hk = ve(uk);
const zm = new we();
const pv = ke(0).setGroup(Pe).onRenderUpdate(({ scene: o }) => o.backgroundBlurriness);
const Kg = ke(1).setGroup(Pe).onRenderUpdate(({ scene: o }) => o.backgroundIntensity);
const fv = ke(new we()).setGroup(Pe).onRenderUpdate(({ scene: o }) => {
  const e = o.background;
  return e !== null && e.isTexture && e.mapping !== w1 ? zm.makeRotationFromEuler(o.backgroundRotation).transpose() : zm.identity(), zm;
});
class dk extends kr {
  static get type() {
    return "StorageTextureNode";
  }
  constructor(e, t, s = null) {
    super(e, t), this.storeNode = s, this.mipLevel = 0, this.isStorageTextureNode = true, this.access = Qs.WRITE_ONLY;
  }
  getInputType() {
    return "storageTexture";
  }
  setup(e) {
    super.setup(e);
    const t = e.getNodeProperties(this);
    return t.storeNode = this.storeNode, t;
  }
  setAccess(e) {
    return this.access = e, this;
  }
  setMipLevel(e) {
    return this.mipLevel = e, this;
  }
  generate(e, t) {
    return this.storeNode !== null ? (this.generateStore(e), "") : super.generate(e, t);
  }
  generateSnippet(e, t, s, n, i, r, a, c, l) {
    const u = this.value;
    return e.generateStorageTextureLoad(u, t, s, n, r, l);
  }
  toReadWrite() {
    return this.setAccess(Qs.READ_WRITE);
  }
  toReadOnly() {
    return this.setAccess(Qs.READ_ONLY);
  }
  toWriteOnly() {
    return this.setAccess(Qs.WRITE_ONLY);
  }
  generateStore(e) {
    const t = e.getNodeProperties(this), { uvNode: s, storeNode: n, depthNode: i } = t, r = super.generate(e, "property"), a = s.build(e, this.value.is3DTexture === true ? "uvec3" : "uvec2"), c = n.build(e, "vec4"), l = i ? i.build(e, "int") : null, u = e.generateTextureStore(this.value, r, a, l, c);
    e.addLineFlowCode(u, this);
  }
  clone() {
    const e = super.clone();
    return e.storeNode = this.storeNode, e.mipLevel = this.mipLevel, e.access = this.access, e;
  }
}
const mv = Xe(dk).setParameterLength(1, 3);
const pk = (o, e, t) => {
  let s;
  return o.isStorageTextureNode === true ? (s = o.clone(), s.uvNode = e, s.storeNode = t) : s = mv(o, e, t), t !== null && s.toStack(), s;
};
const fk = j(({ texture: o, uv: e }) => {
  const s = q().toVar();
  return Ie(e.x.lessThan(1e-4), () => {
    s.assign(q(1, 0, 0));
  }).ElseIf(e.y.lessThan(1e-4), () => {
    s.assign(q(0, 1, 0));
  }).ElseIf(e.z.lessThan(1e-4), () => {
    s.assign(q(0, 0, 1));
  }).ElseIf(e.x.greaterThan(1 - 1e-4), () => {
    s.assign(q(-1, 0, 0));
  }).ElseIf(e.y.greaterThan(1 - 1e-4), () => {
    s.assign(q(0, -1, 0));
  }).ElseIf(e.z.greaterThan(1 - 1e-4), () => {
    s.assign(q(0, 0, -1));
  }).Else(() => {
    const i = o.sample(e.add(q(-0.01, 0, 0))).r.sub(o.sample(e.add(q(0.01, 0, 0))).r), r = o.sample(e.add(q(0, -0.01, 0))).r.sub(o.sample(e.add(q(0, 0.01, 0))).r), a = o.sample(e.add(q(0, 0, -0.01))).r.sub(o.sample(e.add(q(0, 0, 0.01))).r);
    s.assign(q(i, r, a));
  }), s.normalize();
});
class mk extends kr {
  static get type() {
    return "Texture3DNode";
  }
  constructor(e, t = null, s = null) {
    super(e, t, s), this.isTexture3DNode = true;
  }
  getInputType() {
    return "texture3D";
  }
  getDefaultUV() {
    return q(0.5, 0.5, 0.5);
  }
  setUpdateMatrix() {
  }
  generateUV(e, t) {
    return t.build(e, this.sampler === true ? "vec3" : "ivec3");
  }
  generateOffset(e, t) {
    return t.build(e, "ivec3");
  }
  normal(e) {
    return fk({ texture: this, uv: e });
  }
}
const ax = Xe(mk).setParameterLength(1, 3);
const gk = (...o) => ax(...o).setSampler(false);
const yk = (o, e, t) => ax(o, e).level(t);
class xk extends b0 {
  static get type() {
    return "UserDataNode";
  }
  constructor(e, t, s = null) {
    super(e, t, s), this.userData = s;
  }
  updateReference(e) {
    return this.reference = this.userData !== null ? this.userData : e.object.userData, this.reference;
  }
}
const bk = (o, e, t) => new xk(o, e, t);
const tw = /* @__PURE__ */ new WeakMap();
class wk extends ns {
  static get type() {
    return "VelocityNode";
  }
  constructor() {
    super("vec2"), this.projectionMatrix = null, this.updateType = De.OBJECT, this.updateAfterType = De.OBJECT, this.previousModelWorldMatrix = ke(new we()), this.previousProjectionMatrix = ke(new we()).setGroup(Pe), this.previousCameraViewMatrix = ke(new we());
  }
  setProjectionMatrix(e) {
    this.projectionMatrix = e;
  }
  update({ frameId: e, camera: t, object: s }) {
    const n = sw(s);
    this.previousModelWorldMatrix.value.copy(n);
    const i = gv(t);
    i.frameId !== e && (i.frameId = e, i.previousProjectionMatrix === void 0 ? (i.previousProjectionMatrix = new we(), i.previousCameraViewMatrix = new we(), i.currentProjectionMatrix = new we(), i.currentCameraViewMatrix = new we(), i.previousProjectionMatrix.copy(
      this.projectionMatrix || t.projectionMatrix
    ), i.previousCameraViewMatrix.copy(t.matrixWorldInverse)) : (i.previousProjectionMatrix.copy(i.currentProjectionMatrix), i.previousCameraViewMatrix.copy(i.currentCameraViewMatrix)), i.currentProjectionMatrix.copy(
      this.projectionMatrix || t.projectionMatrix
    ), i.currentCameraViewMatrix.copy(t.matrixWorldInverse), this.previousProjectionMatrix.value.copy(i.previousProjectionMatrix), this.previousCameraViewMatrix.value.copy(i.previousCameraViewMatrix));
  }
  updateAfter({ object: e }) {
    sw(e).copy(e.matrixWorld);
  }
  setup() {
    const e = this.projectionMatrix === null ? lo : ke(this.projectionMatrix), t = this.previousCameraViewMatrix.mul(this.previousModelWorldMatrix), s = e.mul(ua).mul($t), n = this.previousProjectionMatrix.mul(t).mul(Rl), i = s.xy.div(s.w), r = n.xy.div(n.w);
    return rt(i, r);
  }
}
function gv(o) {
  let e = tw.get(o);
  return e === void 0 && (e = {}, tw.set(o, e)), e;
}
function sw(o, e = 0) {
  const t = gv(o);
  let s = t[e];
  return s === void 0 && (t[e] = s = new we(), t[e].copy(o.matrixWorld)), s;
}
const _k = ve(wk);
const Tk = j(([o]) => cx(o.rgb));
const Mk = j(([o, e = k(1)]) => e.mix(cx(o.rgb), o.rgb));
const Sk = j(([o, e = k(1)]) => {
  const t = ds(o.r, o.g, o.b).div(3), s = o.r.max(o.g.max(o.b)), n = s.sub(t).mul(e).mul(-3);
  return tt(o.rgb, s, n);
});
const vk = j(([o, e = k(1)]) => {
  const t = q(0.57735, 0.57735, 0.57735), s = e.cos();
  return q(
    o.rgb.mul(s).add(
      t.cross(o.rgb).mul(e.sin()).add(t.mul(bi(t, o.rgb).mul(s.oneMinus())))
    )
  );
});
const cx = (o, e = q(lt.getLuminanceCoefficients(new A()))) => bi(o, e);
const Ak = j(
  ([
    o,
    e = q(1),
    t = q(0),
    s = q(1),
    n = k(1),
    i = q(lt.getLuminanceCoefficients(new A(), Kn))
  ]) => {
    const r = o.rgb.dot(q(i)), a = Qt(o.rgb.mul(e).add(t), 0).toVar(), c = a.pow(s).toVar();
    return Ie(a.r.greaterThan(0), () => {
      a.r.assign(c.r);
    }), Ie(a.g.greaterThan(0), () => {
      a.g.assign(c.g);
    }), Ie(a.b.greaterThan(0), () => {
      a.b.assign(c.b);
    }), a.assign(r.add(a.sub(r).mul(n))), Le(a.rgb, o.a);
  }
);
const Rk = j(([o, e]) => o.mul(e).floor().div(e));
let Ad = null;
class Nk extends M0 {
  static get type() {
    return "ViewportSharedTextureNode";
  }
  constructor(e = Cr, t = null) {
    Ad === null && (Ad = new D1()), super(e, t, Ad);
  }
  getTextureForReference() {
    return Ad;
  }
  updateReference() {
    return this;
  }
}
const Ck = Xe(Nk).setParameterLength(0, 2);
const Rd = new qe();
class yv extends kr {
  static get type() {
    return "PassTextureNode";
  }
  constructor(e, t) {
    super(t), this.passNode = e, this.isPassTextureNode = true, this.setUpdateMatrix(false);
  }
  setup(e) {
    const t = e.getNodeProperties(this);
    return t.passNode = this.passNode, super.setup(e);
  }
  clone() {
    return new this.constructor(this.passNode, this.value);
  }
}
class nw extends yv {
  static get type() {
    return "PassMultipleTextureNode";
  }
  constructor(e, t, s = false) {
    super(e, null), this.textureName = t, this.previousTexture = s, this.isPassMultipleTextureNode = true;
  }
  updateTexture() {
    this.value = this.previousTexture ? this.passNode.getPreviousTexture(this.textureName) : this.passNode.getTexture(this.textureName);
  }
  setup(e) {
    return this.updateTexture(), super.setup(e);
  }
  clone() {
    const e = new this.constructor(
      this.passNode,
      this.textureName,
      this.previousTexture
    );
    return e.uvNode = this.uvNode, e.levelNode = this.levelNode, e.biasNode = this.biasNode, e.sampler = this.sampler, e.depthNode = this.depthNode, e.compareNode = this.compareNode, e.gradNode = this.gradNode, e.offsetNode = this.offsetNode, e;
  }
}
class Lr extends ns {
  static get type() {
    return "PassNode";
  }
  constructor(e, t, s, n = {}) {
    super("vec4"), this.scope = e, this.scene = t, this.camera = s, this.options = n, this._pixelRatio = 1, this._width = 1, this._height = 1;
    const i = new Xn();
    i.isRenderTargetTexture = true, i.name = "depth";
    const r = new Ki(
      this._width * this._pixelRatio,
      this._height * this._pixelRatio,
      { type: Cs, ...n }
    );
    r.texture.name = "output", r.depthTexture = i, this.renderTarget = r, this.overrideMaterial = null, this.transparent = true, this.opaque = true, this.contextNode = null, this._contextNodeCache = null, this._textures = { output: r.texture, depth: i }, this._textureNodes = {}, this._linearDepthNodes = {}, this._viewZNodes = {}, this._previousTextures = {}, this._previousTextureNodes = {}, this._cameraNear = ke(0), this._cameraFar = ke(0), this._mrt = null, this._layers = null, this._resolutionScale = 1, this._viewport = null, this._scissor = null, this.isPassNode = true, this.updateBeforeType = De.FRAME, this.global = true;
  }
  setResolutionScale(e) {
    return this._resolutionScale = e, this;
  }
  getResolutionScale() {
    return this._resolutionScale;
  }
  setResolution(e) {
    return Te(
      "PassNode: .setResolution() is deprecated. Use .setResolutionScale() instead."
    ), this.setResolutionScale(e);
  }
  getResolution() {
    return Te(
      "PassNode: .getResolution() is deprecated. Use .getResolutionScale() instead."
    ), this.getResolutionScale();
  }
  setLayers(e) {
    return this._layers = e, this;
  }
  getLayers() {
    return this._layers;
  }
  setMRT(e) {
    return this._mrt = e, this;
  }
  getMRT() {
    return this._mrt;
  }
  getTexture(e) {
    let t = this._textures[e];
    return t === void 0 && (t = this.renderTarget.texture.clone(), t.name = e, this._textures[e] = t, this.renderTarget.textures.push(t)), t;
  }
  getPreviousTexture(e) {
    let t = this._previousTextures[e];
    return t === void 0 && (t = this.getTexture(e).clone(), this._previousTextures[e] = t), t;
  }
  toggleTexture(e) {
    const t = this._previousTextures[e];
    if (t !== void 0) {
      const s = this._textures[e], n = this.renderTarget.textures.indexOf(s);
      this.renderTarget.textures[n] = t, this._textures[e] = t, this._previousTextures[e] = s, this._textureNodes[e].updateTexture(), this._previousTextureNodes[e].updateTexture();
    }
  }
  getTextureNode(e = "output") {
    let t = this._textureNodes[e];
    return t === void 0 && (t = new nw(this, e), t.updateTexture(), this._textureNodes[e] = t), t;
  }
  getPreviousTextureNode(e = "output") {
    let t = this._previousTextureNodes[e];
    return t === void 0 && (this._textureNodes[e] === void 0 && this.getTextureNode(e), t = new nw(this, e, true), t.updateTexture(), this._previousTextureNodes[e] = t), t;
  }
  getViewZNode(e = "depth") {
    let t = this._viewZNodes[e];
    if (t === void 0) {
      const s = this._cameraNear, n = this._cameraFar;
      this._viewZNodes[e] = t = Hy(this.getTextureNode(e), s, n);
    }
    return t;
  }
  getLinearDepthNode(e = "depth") {
    let t = this._linearDepthNodes[e];
    if (t === void 0) {
      const s = this._cameraNear, n = this._cameraFar, i = this.getViewZNode(e);
      this._linearDepthNodes[e] = t = dl(i, s, n);
    }
    return t;
  }
  async compileAsync(e) {
    const t = e.getRenderTarget(), s = e.getMRT();
    e.setRenderTarget(this.renderTarget), e.setMRT(this._mrt), await e.compileAsync(this.scene, this.camera), e.setRenderTarget(t), e.setMRT(s);
  }
  setup({ renderer: e }) {
    return this.renderTarget.samples = this.options.samples === void 0 ? e.samples : this.options.samples, this.renderTarget.texture.type = e.getOutputBufferType(), e.reversedDepthBuffer === true && (this.renderTarget.depthTexture.type = Ss), this.scope === Lr.COLOR ? this.getTextureNode() : this.getLinearDepthNode();
  }
  updateBefore(e) {
    const { renderer: t } = e, { scene: s } = this;
    let n, i;
    const r = t.getOutputRenderTarget();
    r && r.isXRRenderTarget === true ? (i = 1, n = t.xr.getCamera(), t.xr.updateCamera(n), Rd.set(r.width, r.height)) : (n = this.camera, i = t.getPixelRatio(), t.getSize(Rd)), this._pixelRatio = i, this.setSize(Rd.width, Rd.height);
    const a = t.getRenderTarget(), c = t.getMRT(), l = t.autoClear, u = t.transparent, h = t.opaque, d = n.layers.mask, p = t.contextNode, f = s.overrideMaterial;
    this._cameraNear.value = n.near, this._cameraFar.value = n.far, this._layers !== null && (n.layers.mask = this._layers.mask);
    for (const g in this._previousTextures) this.toggleTexture(g);
    this.overrideMaterial !== null && (s.overrideMaterial = this.overrideMaterial), t.setRenderTarget(this.renderTarget), t.setMRT(this._mrt), t.autoClear = true, t.transparent = this.transparent, t.opaque = this.opaque, this.contextNode !== null && ((this._contextNodeCache === null || this._contextNodeCache.version !== this.version) && (this._contextNodeCache = {
      version: this.version,
      context: po({
        ...t.contextNode.getFlowContextData(),
        ...this.contextNode.getFlowContextData()
      })
    }), t.contextNode = this._contextNodeCache.context);
    const m = s.name;
    s.name = this.name ? this.name : s.name, t.render(s, n), s.name = m, s.overrideMaterial = f, t.setRenderTarget(a), t.setMRT(c), t.autoClear = l, t.transparent = u, t.opaque = h, t.contextNode = p, n.layers.mask = d;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    const s = Math.floor(
      this._width * this._pixelRatio * this._resolutionScale
    ), n = Math.floor(this._height * this._pixelRatio * this._resolutionScale);
    this.renderTarget.setSize(s, n), this._scissor !== null ? (this.renderTarget.scissor.copy(this._scissor).multiplyScalar(this._pixelRatio * this._resolutionScale).floor(), this.renderTarget.scissorTest = true) : this.renderTarget.scissorTest = false, this._viewport !== null && this.renderTarget.viewport.copy(this._viewport).multiplyScalar(this._pixelRatio * this._resolutionScale).floor();
  }
  setScissor(e, t, s, n) {
    e === null ? this._scissor = null : (this._scissor === null && (this._scissor = new ot()), e.isVector4 ? this._scissor.copy(e) : this._scissor.set(e, t, s, n));
  }
  setViewport(e, t, s, n) {
    e === null ? this._viewport = null : (this._viewport === null && (this._viewport = new ot()), e.isVector4 ? this._viewport.copy(e) : this._viewport.set(e, t, s, n));
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget.dispose();
  }
}
Lr.COLOR = "color";
Lr.DEPTH = "depth";
const Ek = (o, e, t) => new Lr(Lr.COLOR, o, e, t);
const Bk = (o, e) => new yv(o, e);
const Fk = (o, e, t) => new Lr(Lr.DEPTH, o, e, t);
class kk extends Lr {
  static get type() {
    return "ToonOutlinePassNode";
  }
  constructor(e, t, s, n, i) {
    super(Lr.COLOR, e, t), this.colorNode = s, this.thicknessNode = n, this.alphaNode = i, this._materialCache = /* @__PURE__ */ new WeakMap(), this.name = "Outline Pass";
  }
  updateBefore(e) {
    const { renderer: t } = e, s = t.getRenderObjectFunction();
    t.setRenderObjectFunction((n, i, r, a, c, l, u, h) => {
      if ((c.isMeshToonMaterial || c.isMeshToonNodeMaterial) && c.wireframe === false) {
        const d = this._getOutlineMaterial(c);
        t.renderObject(n, i, r, a, d, l, u, h);
      }
      t.renderObject(n, i, r, a, c, l, u, h);
    }), super.updateBefore(e), t.setRenderObjectFunction(s);
  }
  _createMaterial() {
    const e = new ss();
    e.isMeshToonOutlineMaterial = true, e.name = "Toon_Outline", e.side = Es;
    const t = In.negate(), s = lo.mul(ua), n = k(1), i = s.mul(Le($t, 1)), r = s.mul(Le($t.add(t), 1)), a = Fn(i.sub(r));
    return e.vertexNode = i.add(a.mul(this.thicknessNode).mul(i.w).mul(n)), e.colorNode = Le(this.colorNode, this.alphaNode), e;
  }
  _getOutlineMaterial(e) {
    let t = this._materialCache.get(e);
    return t === void 0 && (t = this._createMaterial(), this._materialCache.set(e, t)), t;
  }
}
const Lk = (o, e, t = new Ae(0, 0, 0), s = 3e-3, n = 1) => new kk(o, e, Ee(t), Ee(s), Ee(n));
const xv = j(([o, e]) => o.mul(e).clamp()).setLayout({
  name: "linearToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
const bv = j(([o, e]) => (o = o.mul(e), o.div(o.add(1)).clamp())).setLayout({
  name: "reinhardToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
const wv = j(([o, e]) => {
  o = o.mul(e), o = o.sub(4e-3).max(0);
  const t = o.mul(o.mul(6.2).add(0.5)), s = o.mul(o.mul(6.2).add(1.7)).add(0.06);
  return t.div(s).pow(2.2);
}).setLayout({
  name: "cineonToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
const Pk = j(([o]) => {
  const e = o.mul(o.add(0.0245786)).sub(90537e-9), t = o.mul(o.add(0.432951).mul(0.983729)).add(0.238081);
  return e.div(t);
});
const _v = j(([o, e]) => {
  const t = $s(
    0.59719,
    0.35458,
    0.04823,
    0.076,
    0.90834,
    0.01566,
    0.0284,
    0.13383,
    0.83777
  ), s = $s(
    1.60475,
    -0.53108,
    -0.07367,
    -0.10208,
    1.10813,
    -605e-5,
    -327e-5,
    -0.07276,
    1.07602
  );
  return o = o.mul(e).div(0.6), o = t.mul(o), o = Pk(o), o = s.mul(o), o.clamp();
}).setLayout({
  name: "acesFilmicToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
const Ik = $s(
  q(1.6605, -0.1246, -0.0182),
  q(-0.5876, 1.1329, -0.1006),
  q(-0.0728, -83e-4, 1.1187)
);
const Dk = $s(
  q(0.6274, 0.0691, 0.0164),
  q(0.3293, 0.9195, 0.088),
  q(0.0433, 0.0113, 0.8956)
);
const zk = j(([o]) => {
  const e = q(o).toVar(), t = q(e.mul(e)).toVar(), s = q(t.mul(t)).toVar();
  return k(15.5).mul(s.mul(t)).sub($e(40.14, s.mul(e))).add(
    $e(31.96, s).sub($e(6.868, t.mul(e))).add($e(0.4298, t).add($e(0.1191, e).sub(232e-5)))
  );
});
const Tv = j(([o, e]) => {
  const t = q(o).toVar(), s = $s(
    q(0.856627153315983, 0.137318972929847, 0.11189821299995),
    q(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    q(0.0482516061458583, 0.101439036467562, 0.811302368396859)
  ), n = $s(
    q(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    q(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    q(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
  ), i = k(-12.47393), r = k(4.026069);
  return t.mulAssign(e), t.assign(Dk.mul(t)), t.assign(s.mul(t)), t.assign(Qt(t, 1e-10)), t.assign(Ar(t)), t.assign(t.sub(i).div(r.sub(i))), t.assign(ji(t, 0, 1)), t.assign(zk(t)), t.assign(n.mul(t)), t.assign(di(Qt(q(0), t), q(2.2))), t.assign(Ik.mul(t)), t.assign(ji(t, 0, 1)), t;
}).setLayout({
  name: "agxToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
const Mv = j(([o, e]) => {
  const t = k(0.76), s = k(0.15);
  o = o.mul(e);
  const n = Pn(o.r, Pn(o.g, o.b)), i = un(n.lessThan(0.08), n.sub($e(6.25, n.mul(n))), 0.04);
  o.subAssign(i);
  const r = Qt(o.r, Qt(o.g, o.b));
  Ie(r.lessThan(t), () => o);
  const a = rt(1, t), c = rt(1, a.mul(a).div(r.add(a.sub(t))));
  o.mulAssign(c.div(r));
  const l = rt(1, ei(1, s.mul(r.sub(c)).add(1)));
  return tt(o, q(c), l);
}).setLayout({
  name: "neutralToneMapping",
  type: "vec3",
  inputs: [
    { name: "color", type: "vec3" },
    { name: "exposure", type: "float" }
  ]
});
class Ns extends Be {
  static get type() {
    return "CodeNode";
  }
  constructor(e = "", t = [], s = "") {
    super("code"), this.isCodeNode = true, this.global = true, this.code = e, this.includes = t, this.language = s;
  }
  setIncludes(e) {
    return this.includes = e, this;
  }
  getIncludes() {
    return this.includes;
  }
  generate(e) {
    const t = this.getIncludes(e);
    for (const n of t) n.build(e);
    const s = e.getCodeFromNode(this, this.getNodeType(e));
    return s.code = this.code, s.code;
  }
  serialize(e) {
    super.serialize(e), e.code = this.code, e.language = this.language;
  }
  deserialize(e) {
    super.deserialize(e), this.code = e.code, this.language = e.language;
  }
}
const C0 = Xe(Ns).setParameterLength(1, 3);
const Uk = (o, e) => C0(o, e, "js");
const Ok = (o, e) => C0(o, e, "wgsl");
const Vk = (o, e) => C0(o, e, "glsl");
class Sv extends Ns {
  static get type() {
    return "FunctionNode";
  }
  constructor(e = "", t = [], s = "") {
    super(e, t, s);
  }
  generateNodeType(e) {
    return this.getNodeFunction(e).type;
  }
  getMemberType(e, t) {
    const s = this.getNodeType(e);
    return e.getStructTypeNode(s).getMemberType(e, t);
  }
  getInputs(e) {
    return this.getNodeFunction(e).inputs;
  }
  getNodeFunction(e) {
    const t = e.getDataFromNode(this);
    let s = t.nodeFunction;
    return s === void 0 && (s = e.parser.parseFunction(this.code), t.nodeFunction = s), s;
  }
  generate(e, t) {
    super.generate(e);
    const s = this.getNodeFunction(e), n = s.name, i = s.type, r = e.getCodeFromNode(this, i);
    n !== "" && (r.name = n);
    const a = e.getPropertyName(r), c = this.getNodeFunction(e).getCode(a);
    return r.code = c + `
`, t === "property" ? a : e.format(`${a}()`, i, t);
  }
}
const vv = (o, e = [], t = "") => {
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    typeof r == "function" && (e[i] = r.functionNode);
  }
  const s = new Sv(o, e, t), n = (...i) => s.call(...i);
  return n.functionNode = s, n;
};
const Gk = (o, e) => vv(o, e, "glsl");
const $k = (o, e) => vv(o, e, "wgsl");
function lx(o) {
  let e;
  const t = o.context.getViewZ;
  return t !== void 0 && (e = t(this)), (e || rs.z).negate();
}
const Av = j(([o, e], t) => {
  const s = lx(t);
  return Xi(o, e, s);
});
const Rv = j(([o], e) => {
  const t = lx(e);
  return o.mul(o, t, t).negate().exp().oneMinus();
});
const Wk = j(([o, e], t) => {
  const s = lx(t), i = e.sub(Er.y).max(0).toConst().mul(s).toConst();
  return o.mul(o, i, i).negate().exp().oneMinus();
});
const Zg = j(([o, e]) => Le(e.toFloat().mix(ul.rgb, o.toVec3()), ul.a));
let Sa = null;
let va = null;
class Hk extends Be {
  static get type() {
    return "RangeNode";
  }
  constructor(e = k(), t = k()) {
    super(), this.minNode = e, this.maxNode = t;
  }
  getVectorLength(e) {
    const t = this.getConstNode(this.minNode), s = this.getConstNode(this.maxNode), n = e.getTypeLength(Xo(t.value)), i = e.getTypeLength(Xo(s.value));
    return n > i ? n : i;
  }
  generateNodeType(e) {
    return e.object.count > 1 ? e.getTypeFromLength(this.getVectorLength(e)) : "float";
  }
  getConstNode(e) {
    let t = null;
    if (e.traverse((s) => {
      s.isConstNode === true && (t = s);
    }), t === null)
      throw new fM(
        'THREE.TSL: No "ConstNode" found in node graph.',
        this.stackTrace
      );
    return t;
  }
  setup(e) {
    const t = e.object;
    let s = null;
    if (t.count > 1) {
      const n = this.getConstNode(this.minNode), i = this.getConstNode(this.maxNode), r = n.value, a = i.value, c = e.getTypeLength(Xo(r)), l = e.getTypeLength(Xo(a));
      Sa = Sa || new ot(), va = va || new ot(), Sa.setScalar(0), va.setScalar(0), c === 1 ? Sa.setScalar(r) : r.isColor ? Sa.set(r.r, r.g, r.b, 1) : Sa.set(r.x, r.y, r.z || 0, r.w || 0), l === 1 ? va.setScalar(a) : a.isColor ? va.set(a.r, a.g, a.b, 1) : va.set(a.x, a.y, a.z || 0, a.w || 0);
      const u = 4, h = u * t.count, d = new Float32Array(h);
      for (let m = 0; m < h; m++) {
        const g = m % u, y = Sa.getComponent(g), x = va.getComponent(g);
        d[m] = Zo.lerp(y, x, Math.random());
      }
      const p = this.getNodeType(e);
      if (t.count * 4 * 4 <= e.getUniformBufferLimit())
        s = Th(d, "vec4", t.count).element(Gi).convert(p);
      else {
        const m = new vs(d, 4);
        e.geometry.setAttribute("__range" + this.id, m), s = Sf(m).convert(p);
      }
    } else s = k(0);
    return s;
  }
}
const qk = Xe(Hk).setParameterLength(2);
class jk extends Be {
  static get type() {
    return "ComputeBuiltinNode";
  }
  constructor(e, t) {
    super(t), this._builtinName = e;
  }
  getHash(e) {
    return this.getBuiltinName(e);
  }
  generateNodeType() {
    return this.nodeType;
  }
  setBuiltinName(e) {
    return this._builtinName = e, this;
  }
  getBuiltinName() {
    return this._builtinName;
  }
  hasBuiltin(e) {
    return e.hasBuiltin(this._builtinName);
  }
  generate(e, t) {
    const s = this.getBuiltinName(e), n = this.getNodeType(e);
    return e.shaderStage === "compute" ? e.format(s, n, t) : (Te(
      `ComputeBuiltinNode: Compute built-in value ${s} can not be accessed in the ${e.shaderStage} stage`
    ), e.generateConst(n));
  }
  serialize(e) {
    super.serialize(e), e.global = this.global, e._builtinName = this._builtinName;
  }
  deserialize(e) {
    super.deserialize(e), this.global = e.global, this._builtinName = e._builtinName;
  }
}
const Ah = (o, e) => new jk(o, e);
const Xk = Ah("numWorkgroups", "uvec3");
const Yk = Ah("workgroupId", "uvec3");
const Kk = Ah("globalId", "uvec3");
const Zk = Ah("localId", "uvec3");
const Qk = Ah("subgroupSize", "uint");
class Jk extends Be {
  constructor(e) {
    super(), this.scope = e, this.isBarrierNode = true;
  }
  setup(e) {
    e.allowEarlyReturns = false, e.allowGlobalVariables = false;
  }
  generate(e) {
    const { scope: t } = this, { renderer: s } = e;
    s.backend.isWebGLBackend === true ? e.addFlowCode(`	// ${t}Barrier 
`) : e.addLineFlowCode(`${t}Barrier()`, this);
  }
}
const ux = Xe(Jk);
const eL = () => ux("workgroup").toStack();
const tL = () => ux("storage").toStack();
const sL = () => ux("texture").toStack();
class nL extends oc {
  constructor(e, t) {
    super(e, t), this.isWorkgroupInfoElementNode = true;
  }
  generate(e, t) {
    let s;
    const n = e.context.assign;
    if (s = super.generate(e), n !== true) {
      const i = this.getNodeType(e);
      s = e.format(s, i, t);
    }
    return s;
  }
}
class iL extends Be {
  constructor(e, t, s = 0) {
    super(t), this.bufferType = t, this.bufferCount = s, this.isWorkgroupInfoNode = true, this.elementType = t, this.scope = e, this.name = "";
  }
  setName(e) {
    return this.name = e, this;
  }
  label(e) {
    return Te(
      'TSL: "label()" has been deprecated. Use "setName()" instead.',
      new os()
    ), this.setName(e);
  }
  setScope(e) {
    return this.scope = e, this;
  }
  getElementType() {
    return this.elementType;
  }
  getInputType() {
    return `${this.scope}Array`;
  }
  element(e) {
    return new nL(this, e);
  }
  generate(e) {
    const t = this.name !== "" ? this.name : `${this.scope}Array_${this.id}`;
    return e.getScopedArray(
      t,
      this.scope.toLowerCase(),
      this.bufferType,
      this.bufferCount
    );
  }
}
const rL = (o, e) => new iL("Workgroup", o, e);
class Bs extends Be {
  static get type() {
    return "AtomicFunctionNode";
  }
  constructor(e, t, s) {
    super("uint"), this.method = e, this.pointerNode = t, this.valueNode = s, this.parents = true;
  }
  getInputType(e) {
    return this.pointerNode.getNodeType(e);
  }
  generateNodeType(e) {
    return this.getInputType(e);
  }
  generate(e) {
    const t = e.getNodeProperties(this), s = t.parents, n = this.method, i = this.getNodeType(e), r = this.getInputType(e), a = this.pointerNode, c = this.valueNode, l = [];
    l.push(`&${a.build(e, r)}`), c !== null && l.push(c.build(e, r));
    const u = `${e.getMethod(n, i)}( ${l.join(", ")} )`;
    if (s ? s.length === 1 && s[0].isStackNode === true : false)
      e.addLineFlowCode(u, this);
    else
      return t.constNode === void 0 && (t.constNode = qn(u, i).toConst()), t.constNode.build(e);
  }
}
Bs.ATOMIC_LOAD = "atomicLoad";
Bs.ATOMIC_STORE = "atomicStore";
Bs.ATOMIC_ADD = "atomicAdd";
Bs.ATOMIC_SUB = "atomicSub";
Bs.ATOMIC_MAX = "atomicMax";
Bs.ATOMIC_MIN = "atomicMin";
Bs.ATOMIC_AND = "atomicAnd";
Bs.ATOMIC_OR = "atomicOr";
Bs.ATOMIC_XOR = "atomicXor";
const oL = Xe(Bs);
const Pr = (o, e, t) => oL(o, e, t).toStack();
const aL = (o) => Pr(Bs.ATOMIC_LOAD, o, null);
const cL = (o, e) => Pr(Bs.ATOMIC_STORE, o, e);
const lL = (o, e) => Pr(Bs.ATOMIC_ADD, o, e);
const uL = (o, e) => Pr(Bs.ATOMIC_SUB, o, e);
const hL = (o, e) => Pr(Bs.ATOMIC_MAX, o, e);
const dL = (o, e) => Pr(Bs.ATOMIC_MIN, o, e);
const pL = (o, e) => Pr(Bs.ATOMIC_AND, o, e);
const fL = (o, e) => Pr(Bs.ATOMIC_OR, o, e);
const mL = (o, e) => Pr(Bs.ATOMIC_XOR, o, e);
class Ne extends ns {
  static get type() {
    return "SubgroupFunctionNode";
  }
  constructor(e, t = null, s = null) {
    super(), this.method = e, this.aNode = t, this.bNode = s;
  }
  getInputType(e) {
    const t = this.aNode ? this.aNode.getNodeType(e) : null, s = this.bNode ? this.bNode.getNodeType(e) : null, n = e.isMatrix(t) ? 0 : e.getTypeLength(t), i = e.isMatrix(s) ? 0 : e.getTypeLength(s);
    return n > i ? t : s;
  }
  generateNodeType(e) {
    const t = this.method;
    return t === Ne.SUBGROUP_ELECT ? "bool" : t === Ne.SUBGROUP_BALLOT ? "uvec4" : this.getInputType(e);
  }
  generate(e, t) {
    const s = this.method, n = this.getNodeType(e), i = this.getInputType(e), r = this.aNode, a = this.bNode, c = [];
    if (s === Ne.SUBGROUP_BROADCAST || s === Ne.SUBGROUP_SHUFFLE || s === Ne.QUAD_BROADCAST) {
      const u = a.getNodeType(e);
      c.push(r.build(e, n), a.build(e, u === "float" ? "int" : n));
    } else
      s === Ne.SUBGROUP_SHUFFLE_XOR || s === Ne.SUBGROUP_SHUFFLE_DOWN || s === Ne.SUBGROUP_SHUFFLE_UP ? c.push(r.build(e, n), a.build(e, "uint")) : (r !== null && c.push(r.build(e, i)), a !== null && c.push(a.build(e, i)));
    const l = c.length === 0 ? "()" : `( ${c.join(", ")} )`;
    return e.format(`${e.getMethod(s, n)}${l}`, n, t);
  }
  serialize(e) {
    super.serialize(e), e.method = this.method;
  }
  deserialize(e) {
    super.deserialize(e), this.method = e.method;
  }
}
Ne.SUBGROUP_ELECT = "subgroupElect";
Ne.SUBGROUP_BALLOT = "subgroupBallot";
Ne.SUBGROUP_ADD = "subgroupAdd";
Ne.SUBGROUP_INCLUSIVE_ADD = "subgroupInclusiveAdd";
Ne.SUBGROUP_EXCLUSIVE_AND = "subgroupExclusiveAdd";
Ne.SUBGROUP_MUL = "subgroupMul";
Ne.SUBGROUP_INCLUSIVE_MUL = "subgroupInclusiveMul";
Ne.SUBGROUP_EXCLUSIVE_MUL = "subgroupExclusiveMul";
Ne.SUBGROUP_AND = "subgroupAnd";
Ne.SUBGROUP_OR = "subgroupOr";
Ne.SUBGROUP_XOR = "subgroupXor";
Ne.SUBGROUP_MIN = "subgroupMin";
Ne.SUBGROUP_MAX = "subgroupMax";
Ne.SUBGROUP_ALL = "subgroupAll";
Ne.SUBGROUP_ANY = "subgroupAny";
Ne.SUBGROUP_BROADCAST_FIRST = "subgroupBroadcastFirst";
Ne.QUAD_SWAP_X = "quadSwapX";
Ne.QUAD_SWAP_Y = "quadSwapY";
Ne.QUAD_SWAP_DIAGONAL = "quadSwapDiagonal";
Ne.SUBGROUP_BROADCAST = "subgroupBroadcast";
Ne.SUBGROUP_SHUFFLE = "subgroupShuffle";
Ne.SUBGROUP_SHUFFLE_XOR = "subgroupShuffleXor";
Ne.SUBGROUP_SHUFFLE_UP = "subgroupShuffleUp";
Ne.SUBGROUP_SHUFFLE_DOWN = "subgroupShuffleDown";
Ne.QUAD_BROADCAST = "quadBroadcast";
const gL = me(Ne, Ne.SUBGROUP_ELECT).setParameterLength(0);
const yL = me(Ne, Ne.SUBGROUP_BALLOT).setParameterLength(1);
const xL = me(Ne, Ne.SUBGROUP_ADD).setParameterLength(1);
const bL = me(Ne, Ne.SUBGROUP_INCLUSIVE_ADD).setParameterLength(1);
const wL = me(Ne, Ne.SUBGROUP_EXCLUSIVE_AND).setParameterLength(1);
const _L = me(Ne, Ne.SUBGROUP_MUL).setParameterLength(1);
const TL = me(Ne, Ne.SUBGROUP_INCLUSIVE_MUL).setParameterLength(1);
const ML = me(Ne, Ne.SUBGROUP_EXCLUSIVE_MUL).setParameterLength(1);
const SL = me(Ne, Ne.SUBGROUP_AND).setParameterLength(1);
const vL = me(Ne, Ne.SUBGROUP_OR).setParameterLength(1);
const AL = me(Ne, Ne.SUBGROUP_XOR).setParameterLength(1);
const RL = me(Ne, Ne.SUBGROUP_MIN).setParameterLength(1);
const NL = me(Ne, Ne.SUBGROUP_MAX).setParameterLength(1);
const CL = me(Ne, Ne.SUBGROUP_ALL).setParameterLength(0);
const EL = me(Ne, Ne.SUBGROUP_ANY).setParameterLength(0);
const BL = me(Ne, Ne.SUBGROUP_BROADCAST_FIRST).setParameterLength(2);
const FL = me(Ne, Ne.QUAD_SWAP_X).setParameterLength(1);
const kL = me(Ne, Ne.QUAD_SWAP_Y).setParameterLength(1);
const LL = me(Ne, Ne.QUAD_SWAP_DIAGONAL).setParameterLength(1);
const PL = me(Ne, Ne.SUBGROUP_BROADCAST).setParameterLength(2);
const IL = me(Ne, Ne.SUBGROUP_SHUFFLE).setParameterLength(2);
const DL = me(Ne, Ne.SUBGROUP_SHUFFLE_XOR).setParameterLength(2);
const zL = me(Ne, Ne.SUBGROUP_SHUFFLE_UP).setParameterLength(2);
const UL = me(Ne, Ne.SUBGROUP_SHUFFLE_DOWN).setParameterLength(2);
const OL = me(Ne, Ne.QUAD_BROADCAST).setParameterLength(1);
let Nd;
function E0(o) {
  Nd = Nd || /* @__PURE__ */ new WeakMap();
  let e = Nd.get(o);
  return e === void 0 && Nd.set(o, e = {}), e;
}
function B0(o) {
  const e = E0(o);
  return e.shadowMatrix || (e.shadowMatrix = ke("mat4").setGroup(Pe).onRenderUpdate(
    (t) => ((o.castShadow !== true || t.renderer.shadowMap.enabled === false) && (o.shadow.camera.coordinateSystem !== t.camera.coordinateSystem && (o.shadow.camera.coordinateSystem = t.camera.coordinateSystem, o.shadow.camera.updateProjectionMatrix()), o.shadow.updateMatrices(o)), o.shadow.matrix)
  ));
}
function Nv(o, e = Er) {
  const t = B0(o).mul(e);
  return t.xyz.div(t.w);
}
function hx(o) {
  const e = E0(o);
  return e.position || (e.position = ke(new A()).setGroup(Pe).onRenderUpdate((t, s) => s.value.setFromMatrixPosition(o.matrixWorld)));
}
function Cv(o) {
  const e = E0(o);
  return e.targetPosition || (e.targetPosition = ke(new A()).setGroup(Pe).onRenderUpdate(
    (t, s) => s.value.setFromMatrixPosition(o.target.matrixWorld)
  ));
}
function dx(o) {
  const e = E0(o);
  return e.viewPosition || (e.viewPosition = ke(new A()).setGroup(Pe).onRenderUpdate(({ camera: t }, s) => {
    s.value = s.value || new A(), s.value.setFromMatrixPosition(o.matrixWorld), s.value.applyMatrix4(t.matrixWorldInverse);
  }));
}
const px = (o) => Si.transformDirection(hx(o).sub(Cv(o)));
const VL = (o) => o.sort((e, t) => e.id - t.id);
const GL = (o, e) => {
  for (const t of e) if (t.isAnalyticLightNode && t.light.id === o) return t;
  return null;
};
const Um = /* @__PURE__ */ new WeakMap();
const fu = [];
class fx extends Be {
  static get type() {
    return "LightsNode";
  }
  constructor() {
    super("vec3"), this.totalDiffuseNode = co("vec3", "totalDiffuse"), this.totalSpecularNode = co("vec3", "totalSpecular"), this.outgoingLightNode = co("vec3", "outgoingLight"), this._lights = [], this._lightNodes = null, this._lightNodesHash = null, this.global = true;
  }
  customCacheKey() {
    const e = this._lights;
    for (let s = 0; s < e.length; s++) {
      const n = e[s];
      if (fu.push(n.id), fu.push(n.castShadow ? 1 : 0), n.isSpotLight === true) {
        const i = n.map !== null ? n.map.id : -1, r = n.colorNode ? n.colorNode.getCacheKey() : -1;
        fu.push(i, r);
      }
    }
    const t = bh(fu);
    return fu.length = 0, t;
  }
  getHash(e) {
    if (this._lightNodesHash === null) {
      this._lightNodes === null && this.setupLightsNode(e);
      const t = [];
      for (const s of this._lightNodes) t.push(s.getHash());
      this._lightNodesHash = "lights-" + t.join(",");
    }
    return this._lightNodesHash;
  }
  analyze(e) {
    const t = e.getNodeProperties(this);
    for (const s of t.nodes) s.build(e);
    t.outputNode.build(e);
  }
  setupLightsNode(e) {
    const t = [], s = this._lightNodes, n = VL(this._lights), i = e.renderer.library;
    for (const r of n)
      if (r.isNode) t.push(Ee(r));
      else {
        let a = null;
        if (s !== null && (a = GL(r.id, s)), a === null) {
          const c = i.getLightNodeClass(r.constructor);
          if (c === null) {
            Te(
              `LightsNode.setupNodeLights: Light node not found for ${r.constructor.name}`
            );
            continue;
          }
          Um.has(r) === false && Um.set(r, new c(r)), a = Um.get(r);
        }
        t.push(a);
      }
    this._lightNodes = t;
  }
  setupDirectLight(e, t, s) {
    const { lightingModel: n, reflectedLight: i } = e.context;
    n.direct({ ...s, lightNode: t, reflectedLight: i }, e);
  }
  setupDirectRectAreaLight(e, t, s) {
    const { lightingModel: n, reflectedLight: i } = e.context;
    n.directRectArea({ ...s, lightNode: t, reflectedLight: i }, e);
  }
  setupLights(e, t) {
    for (const s of t) s.build(e);
  }
  getLightNodes(e) {
    return this._lightNodes === null && this.setupLightsNode(e), this._lightNodes;
  }
  setup(e) {
    const t = e.lightsNode;
    e.lightsNode = this;
    let s = this.outgoingLightNode;
    const n = e.context, i = n.lightingModel, r = e.getNodeProperties(this);
    if (i) {
      const { totalDiffuseNode: a, totalSpecularNode: c } = this;
      n.outgoingLight = s;
      const l = e.addStack();
      r.nodes = l.nodes, i.start(e);
      const { backdrop: u, backdropAlpha: h } = n, {
        directDiffuse: d,
        directSpecular: p,
        indirectDiffuse: f,
        indirectSpecular: m
      } = n.reflectedLight;
      let g = d.add(f);
      u !== null && (h !== null ? g = q(h.mix(g, u)) : g = q(u)), a.assign(g), c.assign(p.add(m)), s.assign(a.add(c)), i.finish(e), s = s.bypass(e.removeStack());
    } else r.nodes = [];
    return e.lightsNode = t, s;
  }
  setLights(e) {
    return this._lights = e, this._lightNodes = null, this._lightNodesHash = null, this;
  }
  getLights() {
    return this._lights;
  }
  get hasLights() {
    return this._lights.length > 0;
  }
}
const $L = (o = []) => new fx().setLights(o);
class WL extends Be {
  static get type() {
    return "ShadowBaseNode";
  }
  constructor(e) {
    super(), this.light = e, this.updateBeforeType = De.RENDER, this.isShadowBaseNode = true;
  }
  setupShadowPosition({ context: e, material: t }) {
    mx.assign(t.receivedShadowPositionNode || e.shadowPositionWorld || Er);
  }
}
const mx = co("vec3", "shadowPositionWorld");
function HL(o, e = {}) {
  return e.toneMapping = o.toneMapping, e.toneMappingExposure = o.toneMappingExposure, e.outputColorSpace = o.outputColorSpace, e.renderTarget = o.getRenderTarget(), e.activeCubeFace = o.getActiveCubeFace(), e.activeMipmapLevel = o.getActiveMipmapLevel(), e.renderObjectFunction = o.getRenderObjectFunction(), e.pixelRatio = o.getPixelRatio(), e.mrt = o.getMRT(), e.clearColor = o.getClearColor(e.clearColor || new Ae()), e.clearAlpha = o.getClearAlpha(), e.autoClear = o.autoClear, e.scissorTest = o.getScissorTest(), e;
}
function qL(o, e) {
  return e = HL(o, e), o.setMRT(null), o.setRenderObjectFunction(null), o.setClearColor(0, 1), o.autoClear = true, e;
}
function jL(o, e) {
  o.toneMapping = e.toneMapping, o.toneMappingExposure = e.toneMappingExposure, o.outputColorSpace = e.outputColorSpace, o.setRenderTarget(e.renderTarget, e.activeCubeFace, e.activeMipmapLevel), o.setRenderObjectFunction(e.renderObjectFunction), o.setPixelRatio(e.pixelRatio), o.setMRT(e.mrt), o.setClearColor(e.clearColor, e.clearAlpha), o.autoClear = e.autoClear, o.setScissorTest(e.scissorTest);
}
function XL(o, e = {}) {
  return e.background = o.background, e.backgroundNode = o.backgroundNode, e.overrideMaterial = o.overrideMaterial, e;
}
function YL(o, e) {
  return e = XL(o, e), o.background = null, o.backgroundNode = null, o.overrideMaterial = null, e;
}
function KL(o, e) {
  o.background = e.background, o.backgroundNode = e.backgroundNode, o.overrideMaterial = e.overrideMaterial;
}
function ZL(o, e, t) {
  return t = qL(o, t), t = YL(e, t), t;
}
function QL(o, e, t) {
  jL(o, t), KL(e, t);
}
const Nf = /* @__PURE__ */ new WeakMap();
const Ev = j(({ depthTexture: o, shadowCoord: e, depthLayer: t }) => {
  let s = ht(o, e.xy).setName("t_basic");
  return o.isArrayTexture && (s = s.depth(t)), s.compare(e.z);
});
const Bv = j(({ depthTexture: o, shadowCoord: e, shadow: t, depthLayer: s }) => {
  const n = (u, h) => {
    let d = ht(o, u);
    return o.isArrayTexture && (d = d.depth(s)), d.compare(h);
  }, i = Ut("mapSize", "vec2", t).setGroup(Pe), r = Ut("radius", "float", t).setGroup(Pe), a = xe(1).div(i), c = r.mul(a.x), l = ox(cc.xy).mul(6.28318530718);
  return ds(
    n(e.xy.add(Ii(0, 5, l).mul(c)), e.z),
    n(e.xy.add(Ii(1, 5, l).mul(c)), e.z),
    n(e.xy.add(Ii(2, 5, l).mul(c)), e.z),
    n(e.xy.add(Ii(3, 5, l).mul(c)), e.z),
    n(e.xy.add(Ii(4, 5, l).mul(c)), e.z)
  ).mul(1 / 5);
});
const Fv = j(({ depthTexture: o, shadowCoord: e, shadow: t, depthLayer: s }) => {
  const n = (h, d) => {
    let p = ht(o, h);
    return o.isArrayTexture && (p = p.depth(s)), p.compare(d);
  }, i = Ut("mapSize", "vec2", t).setGroup(Pe), r = xe(1).div(i), a = r.x, c = r.y, l = e.xy, u = qi(l.mul(i).add(0.5));
  return l.subAssign(u.mul(r)), ds(
    n(l, e.z),
    n(l.add(xe(a, 0)), e.z),
    n(l.add(xe(0, c)), e.z),
    n(l.add(r), e.z),
    tt(
      n(l.add(xe(a.negate(), 0)), e.z),
      n(l.add(xe(a.mul(2), 0)), e.z),
      u.x
    ),
    tt(
      n(l.add(xe(a.negate(), c)), e.z),
      n(l.add(xe(a.mul(2), c)), e.z),
      u.x
    ),
    tt(
      n(l.add(xe(0, c.negate())), e.z),
      n(l.add(xe(0, c.mul(2))), e.z),
      u.y
    ),
    tt(
      n(l.add(xe(a, c.negate())), e.z),
      n(l.add(xe(a, c.mul(2))), e.z),
      u.y
    ),
    tt(
      tt(
        n(l.add(xe(a.negate(), c.negate())), e.z),
        n(l.add(xe(a.mul(2), c.negate())), e.z),
        u.x
      ),
      tt(
        n(l.add(xe(a.negate(), c.mul(2))), e.z),
        n(l.add(xe(a.mul(2), c.mul(2))), e.z),
        u.x
      ),
      u.y
    )
  ).mul(1 / 9);
});
const kv = j(({ depthTexture: o, shadowCoord: e, depthLayer: t }, s) => {
  let n = ht(o).sample(e.xy);
  o.isArrayTexture && (n = n.depth(t)), n = n.rg;
  const i = n.x, r = Qt(1e-7, n.y.mul(n.y)), a = s.renderer.reversedDepthBuffer ? Ja(i, e.z) : Ja(e.z, i), c = k(1).toVar();
  return Ie(a.notEqual(1), () => {
    const l = e.z.sub(i);
    let u = r.div(r.add(l.mul(l)));
    u = ji(rt(u, 0.3).div(0.65)), c.assign(Qt(a, u));
  }), c;
});
const Lv = (o) => {
  let e = Nf.get(o);
  return e === void 0 && (e = new ss(), e.colorNode = Le(0, 0, 0, 1), e.isShadowPassMaterial = true, e.name = "ShadowMaterial", e.blending = io, e.fog = false, Nf.set(o, e)), e;
};
const Pv = (o) => {
  const e = Nf.get(o);
  e !== void 0 && (e.dispose(), Nf.delete(o));
};
const iw = new ra();
const Ic = [];
const Iv = (o, e, t, s) => {
  Ic[0] = o, Ic[1] = e;
  let n = iw.get(Ic);
  return (n === void 0 || n.shadowType !== t || n.useVelocity !== s) && (n = (i, r, a, c, l, u, ...h) => {
    (i.castShadow === true || i.receiveShadow && t === Fu) && (s && (C_(i).useVelocity = true), i.onBeforeShadow(o, i, a, e.camera, c, r.overrideMaterial, u), o.renderObject(i, r, a, c, l, u, ...h), i.onAfterShadow(o, i, a, e.camera, c, r.overrideMaterial, u));
  }, n.shadowType = t, n.useVelocity = s, iw.set(Ic, n)), Ic[0] = null, Ic[1] = null, n;
};
const JL = j(({ samples: o, radius: e, size: t, shadowPass: s, depthLayer: n }) => {
  const i = k(0).toVar("meanVertical"), r = k(0).toVar("squareMeanVertical"), a = o.lessThanEqual(k(1)).select(k(0), k(2).div(o.sub(1))), c = o.lessThanEqual(k(1)).select(k(0), k(-1));
  St({ start: O(0), end: O(o), type: "int", condition: "<" }, ({ i: u }) => {
    const h = c.add(k(u).mul(a));
    let d = s.sample(ds(cc.xy, xe(0, h).mul(e)).div(t));
    s.value.isArrayTexture && (d = d.depth(n)), d = d.x, i.addAssign(d), r.addAssign(d.mul(d));
  }), i.divAssign(o), r.divAssign(o);
  const l = Tn(r.sub(i.mul(i)).max(0));
  return xe(i, l);
});
const eP = j(({ samples: o, radius: e, size: t, shadowPass: s, depthLayer: n }) => {
  const i = k(0).toVar("meanHorizontal"), r = k(0).toVar("squareMeanHorizontal"), a = o.lessThanEqual(k(1)).select(k(0), k(2).div(o.sub(1))), c = o.lessThanEqual(k(1)).select(k(0), k(-1));
  St({ start: O(0), end: O(o), type: "int", condition: "<" }, ({ i: u }) => {
    const h = c.add(k(u).mul(a));
    let d = s.sample(ds(cc.xy, xe(h, 0).mul(e)).div(t));
    s.value.isArrayTexture && (d = d.depth(n)), i.addAssign(d.x), r.addAssign(ds(d.y.mul(d.y), d.x.mul(d.x)));
  }), i.divAssign(o), r.divAssign(o);
  const l = Tn(r.sub(i.mul(i)).max(0));
  return xe(i, l);
});
const tP = [Ev, Bv, Fv, kv];
let Om;
const Cd = new rx();
class Dv extends WL {
  static get type() {
    return "ShadowNode";
  }
  constructor(e, t = null) {
    super(e), this.shadow = t || e.shadow, this.shadowMap = null, this.vsmShadowMapVertical = null, this.vsmShadowMapHorizontal = null, this.vsmMaterialVertical = null, this.vsmMaterialHorizontal = null, this._node = null, this._currentShadowType = null, this._cameraFrameId = /* @__PURE__ */ new WeakMap(), this.isShadowNode = true, this.depthLayer = 0;
  }
  setupShadowFilter(e, { filterFn: t, depthTexture: s, shadowCoord: n, shadow: i, depthLayer: r }) {
    const a = n.x.greaterThanEqual(0).and(n.x.lessThanEqual(1)).and(n.y.greaterThanEqual(0)).and(n.y.lessThanEqual(1)).and(n.z.lessThanEqual(1)), c = t({ depthTexture: s, shadowCoord: n, shadow: i, depthLayer: r });
    return a.select(c, k(1));
  }
  setupShadowCoord(e, t) {
    const { shadow: s } = this, { renderer: n } = e, i = s.biasNode || Ut("bias", "float", s).setGroup(Pe);
    let r = t, a;
    if (s.camera.isOrthographicCamera || n.logarithmicDepthBuffer !== true)
      r = r.xyz.div(r.w), a = r.z;
    else {
      const c = r.w;
      r = r.xy.div(c);
      const l = Ut("near", "float", s.camera).setGroup(Pe), u = Ut("far", "float", s.camera).setGroup(Pe);
      a = qy(c.negate(), l, u);
    }
    return r = q(r.x, r.y.oneMinus(), n.reversedDepthBuffer ? a.sub(i) : a.add(i)), r;
  }
  getShadowFilterFn(e) {
    return tP[e];
  }
  setupRenderTarget(e, t) {
    const s = new Xn(e.mapSize.width, e.mapSize.height);
    s.name = "ShadowDepthTexture", s.compareFunction = t.renderer.reversedDepthBuffer ? xl : Il;
    const n = t.createRenderTarget(e.mapSize.width, e.mapSize.height);
    return n.texture.name = "ShadowMap", n.texture.type = e.mapType, n.depthTexture = s, { shadowMap: n, depthTexture: s };
  }
  setupShadow(e) {
    const { renderer: t, camera: s } = e, { light: n, shadow: i } = this, { depthTexture: r, shadowMap: a } = this.setupRenderTarget(i, e), c = t.shadowMap.type, l = t.hasCompatibility(sc.TEXTURE_COMPARE);
    if ((c === X2 || c === sR) && l ? (r.minFilter = Xt, r.magFilter = Xt) : (r.minFilter = zt, r.magFilter = zt), i.camera.coordinateSystem = s.coordinateSystem, i.camera.updateProjectionMatrix(), c === Fu && i.isPointLightShadow !== true) {
      r.compareFunction = null, a.depth > 1 ? (a._vsmShadowMapVertical || (a._vsmShadowMapVertical = e.createRenderTarget(
        i.mapSize.width,
        i.mapSize.height,
        { format: Di, type: Cs, depth: a.depth, depthBuffer: false }
      ), a._vsmShadowMapVertical.texture.name = "VSMVertical"), this.vsmShadowMapVertical = a._vsmShadowMapVertical, a._vsmShadowMapHorizontal || (a._vsmShadowMapHorizontal = e.createRenderTarget(
        i.mapSize.width,
        i.mapSize.height,
        { format: Di, type: Cs, depth: a.depth, depthBuffer: false }
      ), a._vsmShadowMapHorizontal.texture.name = "VSMHorizontal"), this.vsmShadowMapHorizontal = a._vsmShadowMapHorizontal) : (this.vsmShadowMapVertical = e.createRenderTarget(
        i.mapSize.width,
        i.mapSize.height,
        { format: Di, type: Cs, depthBuffer: false }
      ), this.vsmShadowMapHorizontal = e.createRenderTarget(
        i.mapSize.width,
        i.mapSize.height,
        { format: Di, type: Cs, depthBuffer: false }
      ));
      let T = ht(r);
      r.isArrayTexture && (T = T.depth(this.depthLayer));
      let M = ht(this.vsmShadowMapVertical.texture);
      r.isArrayTexture && (M = M.depth(this.depthLayer));
      const b = Ut("blurSamples", "float", i).setGroup(Pe), R = Ut("radius", "float", i).setGroup(Pe), N = Ut("mapSize", "vec2", i).setGroup(Pe);
      let C = this.vsmMaterialVertical || (this.vsmMaterialVertical = new ss());
      C.fragmentNode = JL({
        samples: b,
        radius: R,
        size: N,
        shadowPass: T,
        depthLayer: this.depthLayer
      }).context(e.getSharedContext()), C.name = "VSMVertical", C = this.vsmMaterialHorizontal || (this.vsmMaterialHorizontal = new ss()), C.fragmentNode = eP({
        samples: b,
        radius: R,
        size: N,
        shadowPass: M,
        depthLayer: this.depthLayer
      }).context(e.getSharedContext()), C.name = "VSMHorizontal";
    }
    const u = Ut("intensity", "float", i).setGroup(Pe), h = Ut("normalBias", "float", i).setGroup(Pe), d = B0(n), p = ha.mul(h);
    let f;
    !t.highPrecision || e.material.receivedShadowPositionNode || e.context.shadowPositionWorld ? f = d.mul(mx.add(p)) : f = ke("mat4").onObjectUpdate(
      ({ object: M }, b) => b.value.multiplyMatrices(d.value, M.matrixWorld)
    ).mul($t).add(d.mul(Le(p, 0)));
    const m = this.setupShadowCoord(e, f), g = i.filterNode || this.getShadowFilterFn(t.shadowMap.type) || null;
    if (g === null)
      throw new Error(
        "THREE.WebGPURenderer: Shadow map type not supported yet."
      );
    const y = c === Fu && i.isPointLightShadow !== true ? this.vsmShadowMapHorizontal.texture : r, x = this.setupShadowFilter(e, {
      filterFn: g,
      shadowTexture: a.texture,
      depthTexture: y,
      shadowCoord: m,
      shadow: i,
      depthLayer: this.depthLayer
    });
    let v;
    t.shadowMap.transmitted === true && (a.texture.isCubeTexture ? v = wn(a.texture, m.xyz) : (v = ht(a.texture, m), r.isArrayTexture && (v = v.depth(this.depthLayer))));
    let w;
    v ? w = tt(1, x.rgb.mix(v, 1), u.mul(v.a)).toVar() : w = tt(1, x, u).toVar(), this.shadowMap = a, this.shadow.map = a;
    const S = `${this.light.type} Shadow [ ${this.light.name || "ID: " + this.light.id} ]`;
    return v && w.toInspector(
      `${S} / Color`,
      () => this.shadowMap.texture.isCubeTexture ? wn(this.shadowMap.texture) : ht(this.shadowMap.texture)
    ), w.toInspector(
      `${S} / Depth`,
      () => this.shadowMap.texture.isCubeTexture ? wn(this.shadowMap.texture).r.oneMinus() : es(
        this.shadowMap.depthTexture,
        Et().mul(Jo(ht(this.shadowMap.depthTexture)))
      ).r.oneMinus()
    );
  }
  setup(e) {
    if (e.renderer.shadowMap.enabled !== false)
      return j(() => {
        const t = e.renderer.shadowMap.type;
        this._currentShadowType !== t && (this._reset(), this._node = null);
        let s = this._node;
        return this.setupShadowPosition(e), s === null && (this._node = s = this.setupShadow(e), this._currentShadowType = t), e.material.receivedShadowNode && (s = e.material.receivedShadowNode(s)), s;
      })();
  }
  renderShadow(e) {
    const { shadow: t, shadowMap: s, light: n } = this, { renderer: i, scene: r } = e;
    t.updateMatrices(n), s.setSize(t.mapSize.width, t.mapSize.height, s.depth);
    const a = r.name;
    r.name = `Shadow Map [ ${n.name || "ID: " + n.id} ]`, i.render(r, t.camera), r.name = a;
  }
  updateShadow(e) {
    const { shadowMap: t, light: s, shadow: n } = this, { renderer: i, scene: r, camera: a } = e, c = i.shadowMap.type, l = t.depthTexture.version;
    this._depthVersionCached = l;
    const u = n.camera.layers.mask;
    (n.camera.layers.mask & 4294967294) === 0 && (n.camera.layers.mask = a.layers.mask);
    const h = i.getRenderObjectFunction(), d = i.getMRT(), p = d ? d.has("velocity") : false;
    Om = ZL(i, r, Om), r.overrideMaterial = Lv(s), i.setRenderObjectFunction(Iv(i, n, c, p)), i.setClearColor(0, 0), i.setRenderTarget(t), this.renderShadow(e), i.setRenderObjectFunction(h), c === Fu && n.isPointLightShadow !== true && this.vsmPass(i), n.camera.layers.mask = u, QL(i, r, Om);
  }
  vsmPass(e) {
    const { shadow: t } = this, s = this.shadowMap.depth;
    this.vsmShadowMapVertical.setSize(t.mapSize.width, t.mapSize.height, s), this.vsmShadowMapHorizontal.setSize(t.mapSize.width, t.mapSize.height, s), e.setRenderTarget(this.vsmShadowMapVertical), Cd.material = this.vsmMaterialVertical, Cd.render(e), e.setRenderTarget(this.vsmShadowMapHorizontal), Cd.material = this.vsmMaterialHorizontal, Cd.render(e);
  }
  dispose() {
    this._reset(), super.dispose();
  }
  _reset() {
    this._currentShadowType = null, Pv(this.light), this.shadowMap && (this.shadowMap.dispose(), this.shadowMap = null), this.vsmShadowMapVertical !== null && (this.vsmShadowMapVertical.dispose(), this.vsmShadowMapVertical = null, this.vsmMaterialVertical.dispose(), this.vsmMaterialVertical = null), this.vsmShadowMapHorizontal !== null && (this.vsmShadowMapHorizontal.dispose(), this.vsmShadowMapHorizontal = null, this.vsmMaterialHorizontal.dispose(), this.vsmMaterialHorizontal = null);
  }
  updateBefore(e) {
    const { shadow: t } = this;
    let s = t.needsUpdate || t.autoUpdate;
    s && (this._cameraFrameId[e.camera] === e.frameId && (s = false), this._cameraFrameId[e.camera] = e.frameId), s && (this.updateShadow(e), this.shadowMap.depthTexture.version === this._depthVersionCached && (t.needsUpdate = false));
  }
}
const zv = (o, e) => new Dv(o, e);
const sP = new Ae();
const rw = new we();
const mu = new A();
const Vm = new A();
const nP = [
  new A(1, 0, 0),
  new A(-1, 0, 0),
  new A(0, -1, 0),
  new A(0, 1, 0),
  new A(0, 0, 1),
  new A(0, 0, -1)
];
const iP = [
  new A(0, -1, 0),
  new A(0, -1, 0),
  new A(0, 0, -1),
  new A(0, 0, 1),
  new A(0, -1, 0),
  new A(0, -1, 0)
];
const rP = [
  new A(1, 0, 0),
  new A(-1, 0, 0),
  new A(0, 1, 0),
  new A(0, -1, 0),
  new A(0, 0, 1),
  new A(0, 0, -1)
];
const oP = [
  new A(0, -1, 0),
  new A(0, -1, 0),
  new A(0, 0, 1),
  new A(0, 0, -1),
  new A(0, -1, 0),
  new A(0, -1, 0)
];
const Uv = j(({ depthTexture: o, bd3D: e, dp: t }) => wn(o, e).compare(t));
const Ov = j(({ depthTexture: o, bd3D: e, dp: t, shadow: s }) => {
  const n = Ut("radius", "float", s).setGroup(Pe), i = Ut("mapSize", "vec2", s).setGroup(Pe), r = n.div(i.x), a = It(e), c = Fn(uo(e, a.x.greaterThan(a.z).select(q(0, 1, 0), q(1, 0, 0)))), l = uo(e, c), u = ox(cc.xy).mul(6.28318530718), h = Ii(0, 5, u), d = Ii(1, 5, u), p = Ii(2, 5, u), f = Ii(3, 5, u), m = Ii(4, 5, u);
  return wn(o, e.add(c.mul(h.x).add(l.mul(h.y)).mul(r))).compare(t).add(wn(o, e.add(c.mul(d.x).add(l.mul(d.y)).mul(r))).compare(t)).add(wn(o, e.add(c.mul(p.x).add(l.mul(p.y)).mul(r))).compare(t)).add(wn(o, e.add(c.mul(f.x).add(l.mul(f.y)).mul(r))).compare(t)).add(wn(o, e.add(c.mul(m.x).add(l.mul(m.y)).mul(r))).compare(t)).mul(1 / 5);
});
const aP = j(({ filterFn: o, depthTexture: e, shadowCoord: t, shadow: s }, n) => {
  const i = t.xyz.toConst(), r = i.abs().toConst(), a = r.x.max(r.y).max(r.z), c = ke("float").setGroup(Pe).onRenderUpdate(() => s.camera.near), l = ke("float").setGroup(Pe).onRenderUpdate(() => s.camera.far), u = Ut("bias", "float", s).setGroup(Pe), h = k(1).toVar();
  return Ie(a.sub(l).lessThanEqual(0).and(a.sub(c).greaterThanEqual(0)), () => {
    let d;
    n.renderer.reversedDepthBuffer ? (d = BS(a.negate(), c, l), d.subAssign(u)) : (d = Wy(a.negate(), c, l), d.addAssign(u));
    const p = i.normalize();
    h.assign(o({ depthTexture: e, bd3D: p, dp: d, shadow: s }));
  }), h;
});
class cP extends Dv {
  static get type() {
    return "PointShadowNode";
  }
  constructor(e, t = null) {
    super(e, t);
  }
  getShadowFilterFn(e) {
    return e === tR ? Uv : Ov;
  }
  setupShadowCoord(e, t) {
    return t;
  }
  setupShadowFilter(e, { filterFn: t, depthTexture: s, shadowCoord: n, shadow: i }) {
    return aP({ filterFn: t, depthTexture: s, shadowCoord: n, shadow: i });
  }
  setupRenderTarget(e, t) {
    const s = new BN(e.mapSize.width);
    s.name = "PointShadowDepthTexture", s.compareFunction = t.renderer.reversedDepthBuffer ? xl : Il;
    const n = t.createCubeRenderTarget(e.mapSize.width);
    return n.texture.name = "PointShadowMap", n.depthTexture = s, { shadowMap: n, depthTexture: s };
  }
  renderShadow(e) {
    const { shadow: t, shadowMap: s, light: n } = this, { renderer: i, scene: r } = e, a = t.camera, c = t.matrix, l = i.coordinateSystem === xi, u = l ? nP : rP, h = l ? iP : oP;
    s.setSize(t.mapSize.width, t.mapSize.width);
    const d = i.autoClear, p = i.getClearColor(sP), f = i.getClearAlpha();
    i.autoClear = false, i.setClearColor(t.clearColor, t.clearAlpha);
    for (let m = 0; m < 6; m++) {
      i.setRenderTarget(s, m), i.clear();
      const g = n.distance || a.far;
      g !== a.far && (a.far = g, a.updateProjectionMatrix()), mu.setFromMatrixPosition(n.matrixWorld), a.position.copy(mu), Vm.copy(a.position), Vm.add(u[m]), a.up.copy(h[m]), a.lookAt(Vm), a.updateMatrixWorld(), c.makeTranslation(-mu.x, -mu.y, -mu.z), rw.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse), t._frustum.setFromProjectionMatrix(
        rw,
        a.coordinateSystem,
        a.reversedDepth
      );
      const y = r.name;
      r.name = `Point Light Shadow [ ${n.name || "ID: " + n.id} ] - Face ${m + 1}`, i.render(r, a), r.name = y;
    }
    i.autoClear = d, i.setClearColor(p, f);
  }
}
const Vv = (o, e) => new cP(o, e);
const gx = j(({ lightDistance: o, cutoffDistance: e, decayExponent: t }) => {
  const s = o.pow(t).max(0.01).reciprocal();
  return e.greaterThan(0).select(s.mul(o.div(e).pow4().oneMinus().clamp().pow2()), s);
});
const Gv = ({ color: o, lightVector: e, cutoffDistance: t, decayExponent: s }) => {
  const n = e.normalize(), i = e.length(), r = gx({ lightDistance: i, cutoffDistance: t, decayExponent: s }), a = o.mul(r);
  return { lightDirection: n, lightColor: a };
};
const uP = j(([o = Et()]) => {
  const e = o.mul(2), t = e.x.floor(), s = e.y.floor();
  return t.add(s).mod(2).sign();
});
const hP = j(([o = Et()], { renderer: e, material: t }) => {
  const s = xy(o.mul(2).sub(1));
  let n;
  if (t.alphaToCoverage && e.currentSamples > 0) {
    const i = k(s.fwidth()).toVar();
    n = Xi(i.oneMinus(), i.add(1), s).oneMinus();
  } else n = un(s.greaterThan(1), 0, 1);
  return n;
});
const qu = j(([o, e, t]) => {
  const s = k(t).toVar(), n = k(e).toVar(), i = Jn(o).toVar();
  return un(i, n, s);
}).setLayout({
  name: "mx_select",
  type: "float",
  inputs: [
    { name: "b", type: "bool" },
    { name: "t", type: "float" },
    { name: "f", type: "float" }
  ]
});
const Cf = j(([o, e]) => {
  const t = Jn(e).toVar(), s = k(o).toVar();
  return un(t, s.negate(), s);
}).setLayout({
  name: "mx_negate_if",
  type: "float",
  inputs: [
    { name: "val", type: "float" },
    { name: "b", type: "bool" }
  ]
});
const ls = j(([o]) => {
  const e = k(o).toVar();
  return O(Rr(e));
}).setLayout({
  name: "mx_floor",
  type: "int",
  inputs: [{ name: "x", type: "float" }]
});
const qt = j(([o, e]) => {
  const t = k(o).toVar();
  return e.assign(ls(t)), t.sub(k(e));
});
const dP = j(([o, e, t, s, n, i]) => {
  const r = k(i).toVar(), a = k(n).toVar(), c = k(s).toVar(), l = k(t).toVar(), u = k(e).toVar(), h = k(o).toVar(), d = k(rt(1, a)).toVar();
  return rt(1, r).mul(h.mul(d).add(u.mul(a))).add(r.mul(l.mul(d).add(c.mul(a))));
}).setLayout({
  name: "mx_bilerp_0",
  type: "float",
  inputs: [
    { name: "v0", type: "float" },
    { name: "v1", type: "float" },
    { name: "v2", type: "float" },
    { name: "v3", type: "float" },
    { name: "s", type: "float" },
    { name: "t", type: "float" }
  ]
});
const pP = j(([o, e, t, s, n, i]) => {
  const r = k(i).toVar(), a = k(n).toVar(), c = q(s).toVar(), l = q(t).toVar(), u = q(e).toVar(), h = q(o).toVar(), d = k(rt(1, a)).toVar();
  return rt(1, r).mul(h.mul(d).add(u.mul(a))).add(r.mul(l.mul(d).add(c.mul(a))));
}).setLayout({
  name: "mx_bilerp_1",
  type: "vec3",
  inputs: [
    { name: "v0", type: "vec3" },
    { name: "v1", type: "vec3" },
    { name: "v2", type: "vec3" },
    { name: "v3", type: "vec3" },
    { name: "s", type: "float" },
    { name: "t", type: "float" }
  ]
});
const $v = en([dP, pP]);
const fP = j(([o, e, t, s, n, i, r, a, c, l, u]) => {
  const h = k(u).toVar(), d = k(l).toVar(), p = k(c).toVar(), f = k(a).toVar(), m = k(r).toVar(), g = k(i).toVar(), y = k(n).toVar(), x = k(s).toVar(), v = k(t).toVar(), w = k(e).toVar(), S = k(o).toVar(), T = k(rt(1, p)).toVar(), M = k(rt(1, d)).toVar();
  return k(rt(1, h)).toVar().mul(M.mul(S.mul(T).add(w.mul(p))).add(d.mul(v.mul(T).add(x.mul(p))))).add(
    h.mul(M.mul(y.mul(T).add(g.mul(p))).add(d.mul(m.mul(T).add(f.mul(p)))))
  );
}).setLayout({
  name: "mx_trilerp_0",
  type: "float",
  inputs: [
    { name: "v0", type: "float" },
    { name: "v1", type: "float" },
    { name: "v2", type: "float" },
    { name: "v3", type: "float" },
    { name: "v4", type: "float" },
    { name: "v5", type: "float" },
    { name: "v6", type: "float" },
    { name: "v7", type: "float" },
    { name: "s", type: "float" },
    { name: "t", type: "float" },
    { name: "r", type: "float" }
  ]
});
const mP = j(([o, e, t, s, n, i, r, a, c, l, u]) => {
  const h = k(u).toVar(), d = k(l).toVar(), p = k(c).toVar(), f = q(a).toVar(), m = q(r).toVar(), g = q(i).toVar(), y = q(n).toVar(), x = q(s).toVar(), v = q(t).toVar(), w = q(e).toVar(), S = q(o).toVar(), T = k(rt(1, p)).toVar(), M = k(rt(1, d)).toVar();
  return k(rt(1, h)).toVar().mul(M.mul(S.mul(T).add(w.mul(p))).add(d.mul(v.mul(T).add(x.mul(p))))).add(
    h.mul(M.mul(y.mul(T).add(g.mul(p))).add(d.mul(m.mul(T).add(f.mul(p)))))
  );
}).setLayout({
  name: "mx_trilerp_1",
  type: "vec3",
  inputs: [
    { name: "v0", type: "vec3" },
    { name: "v1", type: "vec3" },
    { name: "v2", type: "vec3" },
    { name: "v3", type: "vec3" },
    { name: "v4", type: "vec3" },
    { name: "v5", type: "vec3" },
    { name: "v6", type: "vec3" },
    { name: "v7", type: "vec3" },
    { name: "s", type: "float" },
    { name: "t", type: "float" },
    { name: "r", type: "float" }
  ]
});
const Wv = en([fP, mP]);
const gP = j(([o, e, t]) => {
  const s = k(t).toVar(), n = k(e).toVar(), i = pe(o).toVar(), r = pe(i.bitAnd(pe(7))).toVar(), a = k(qu(r.lessThan(pe(4)), n, s)).toVar(), c = k($e(2, qu(r.lessThan(pe(4)), s, n))).toVar();
  return Cf(a, Jn(r.bitAnd(pe(1)))).add(Cf(c, Jn(r.bitAnd(pe(2)))));
}).setLayout({
  name: "mx_gradient_float_0",
  type: "float",
  inputs: [
    { name: "hash", type: "uint" },
    { name: "x", type: "float" },
    { name: "y", type: "float" }
  ]
});
const yP = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = k(e).toVar(), a = pe(o).toVar(), c = pe(a.bitAnd(pe(15))).toVar(), l = k(qu(c.lessThan(pe(8)), r, i)).toVar(), u = k(
    qu(c.lessThan(pe(4)), i, qu(c.equal(pe(12)).or(c.equal(pe(14))), r, n))
  ).toVar();
  return Cf(l, Jn(c.bitAnd(pe(1)))).add(Cf(u, Jn(c.bitAnd(pe(2)))));
}).setLayout({
  name: "mx_gradient_float_1",
  type: "float",
  inputs: [
    { name: "hash", type: "uint" },
    { name: "x", type: "float" },
    { name: "y", type: "float" },
    { name: "z", type: "float" }
  ]
});
const Vs = en([gP, yP]);
const xP = j(([o, e, t]) => {
  const s = k(t).toVar(), n = k(e).toVar(), i = ac(o).toVar();
  return q(Vs(i.x, n, s), Vs(i.y, n, s), Vs(i.z, n, s));
}).setLayout({
  name: "mx_gradient_vec3_0",
  type: "vec3",
  inputs: [
    { name: "hash", type: "uvec3" },
    { name: "x", type: "float" },
    { name: "y", type: "float" }
  ]
});
const bP = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = k(e).toVar(), a = ac(o).toVar();
  return q(Vs(a.x, r, i, n), Vs(a.y, r, i, n), Vs(a.z, r, i, n));
}).setLayout({
  name: "mx_gradient_vec3_1",
  type: "vec3",
  inputs: [
    { name: "hash", type: "uvec3" },
    { name: "x", type: "float" },
    { name: "y", type: "float" },
    { name: "z", type: "float" }
  ]
});
const ci = en([xP, bP]);
const wP = j(([o]) => {
  const e = k(o).toVar();
  return $e(0.6616, e);
}).setLayout({
  name: "mx_gradient_scale2d_0",
  type: "float",
  inputs: [{ name: "v", type: "float" }]
});
const _P = j(([o]) => {
  const e = k(o).toVar();
  return $e(0.982, e);
}).setLayout({
  name: "mx_gradient_scale3d_0",
  type: "float",
  inputs: [{ name: "v", type: "float" }]
});
const TP = j(([o]) => {
  const e = q(o).toVar();
  return $e(0.6616, e);
}).setLayout({
  name: "mx_gradient_scale2d_1",
  type: "vec3",
  inputs: [{ name: "v", type: "vec3" }]
});
const Hv = en([wP, TP]);
const MP = j(([o]) => {
  const e = q(o).toVar();
  return $e(0.982, e);
}).setLayout({
  name: "mx_gradient_scale3d_1",
  type: "vec3",
  inputs: [{ name: "v", type: "vec3" }]
});
const qv = en([_P, MP]);
const Wn = j(([o, e]) => {
  const t = O(e).toVar(), s = pe(o).toVar();
  return s.shiftLeft(t).bitOr(s.shiftRight(O(32).sub(t)));
}).setLayout({
  name: "mx_rotl32",
  type: "uint",
  inputs: [
    { name: "x", type: "uint" },
    { name: "k", type: "int" }
  ]
});
const jv = j(([o, e, t]) => {
  o.subAssign(t), o.bitXorAssign(Wn(t, O(4))), t.addAssign(e), e.subAssign(o), e.bitXorAssign(Wn(o, O(6))), o.addAssign(t), t.subAssign(e), t.bitXorAssign(Wn(e, O(8))), e.addAssign(o), o.subAssign(t), o.bitXorAssign(Wn(t, O(16))), t.addAssign(e), e.subAssign(o), e.bitXorAssign(Wn(o, O(19))), o.addAssign(t), t.subAssign(e), t.bitXorAssign(Wn(e, O(4))), e.addAssign(o);
});
const Rh = j(([o, e, t]) => {
  const s = pe(t).toVar(), n = pe(e).toVar(), i = pe(o).toVar();
  return s.bitXorAssign(n), s.subAssign(Wn(n, O(14))), i.bitXorAssign(s), i.subAssign(Wn(s, O(11))), n.bitXorAssign(i), n.subAssign(Wn(i, O(25))), s.bitXorAssign(n), s.subAssign(Wn(n, O(16))), i.bitXorAssign(s), i.subAssign(Wn(s, O(4))), n.bitXorAssign(i), n.subAssign(Wn(i, O(14))), s.bitXorAssign(n), s.subAssign(Wn(n, O(24))), s;
}).setLayout({
  name: "mx_bjfinal",
  type: "uint",
  inputs: [
    { name: "a", type: "uint" },
    { name: "b", type: "uint" },
    { name: "c", type: "uint" }
  ]
});
const dn = j(([o]) => {
  const e = pe(o).toVar();
  return k(e).div(k(pe(O(4294967295))));
}).setLayout({
  name: "mx_bits_to_01",
  type: "float",
  inputs: [{ name: "bits", type: "uint" }]
});
const Br = j(([o]) => {
  const e = k(o).toVar();
  return e.mul(e).mul(e).mul(e.mul(e.mul(6).sub(15)).add(10));
}).setLayout({
  name: "mx_fade",
  type: "float",
  inputs: [{ name: "t", type: "float" }]
});
const SP = j(([o]) => {
  const e = O(o).toVar(), t = pe(pe(1)).toVar(), s = pe(
    pe(O(3735928559)).add(t.shiftLeft(pe(2))).add(pe(13))
  ).toVar();
  return Rh(s.add(pe(e)), s, s);
}).setLayout({
  name: "mx_hash_int_0",
  type: "uint",
  inputs: [{ name: "x", type: "int" }]
});
const vP = j(([o, e]) => {
  const t = O(e).toVar(), s = O(o).toVar(), n = pe(pe(2)).toVar(), i = pe().toVar(), r = pe().toVar(), a = pe().toVar();
  return i.assign(
    r.assign(
      a.assign(
        pe(O(3735928559)).add(n.shiftLeft(pe(2))).add(pe(13))
      )
    )
  ), i.addAssign(pe(s)), r.addAssign(pe(t)), Rh(i, r, a);
}).setLayout({
  name: "mx_hash_int_1",
  type: "uint",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" }
  ]
});
const AP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = O(e).toVar(), i = O(o).toVar(), r = pe(pe(3)).toVar(), a = pe().toVar(), c = pe().toVar(), l = pe().toVar();
  return a.assign(
    c.assign(
      l.assign(
        pe(O(3735928559)).add(r.shiftLeft(pe(2))).add(pe(13))
      )
    )
  ), a.addAssign(pe(i)), c.addAssign(pe(n)), l.addAssign(pe(s)), Rh(a, c, l);
}).setLayout({
  name: "mx_hash_int_2",
  type: "uint",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "z", type: "int" }
  ]
});
const RP = j(([o, e, t, s]) => {
  const n = O(s).toVar(), i = O(t).toVar(), r = O(e).toVar(), a = O(o).toVar(), c = pe(pe(4)).toVar(), l = pe().toVar(), u = pe().toVar(), h = pe().toVar();
  return l.assign(
    u.assign(
      h.assign(
        pe(O(3735928559)).add(c.shiftLeft(pe(2))).add(pe(13))
      )
    )
  ), l.addAssign(pe(a)), u.addAssign(pe(r)), h.addAssign(pe(i)), jv(l, u, h), l.addAssign(pe(n)), Rh(l, u, h);
}).setLayout({
  name: "mx_hash_int_3",
  type: "uint",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "z", type: "int" },
    { name: "xx", type: "int" }
  ]
});
const NP = j(([o, e, t, s, n]) => {
  const i = O(n).toVar(), r = O(s).toVar(), a = O(t).toVar(), c = O(e).toVar(), l = O(o).toVar(), u = pe(pe(5)).toVar(), h = pe().toVar(), d = pe().toVar(), p = pe().toVar();
  return h.assign(
    d.assign(
      p.assign(
        pe(O(3735928559)).add(u.shiftLeft(pe(2))).add(pe(13))
      )
    )
  ), h.addAssign(pe(l)), d.addAssign(pe(c)), p.addAssign(pe(a)), jv(h, d, p), h.addAssign(pe(r)), d.addAssign(pe(i)), Rh(h, d, p);
}).setLayout({
  name: "mx_hash_int_4",
  type: "uint",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "z", type: "int" },
    { name: "xx", type: "int" },
    { name: "yy", type: "int" }
  ]
});
const Nt = en([SP, vP, AP, RP, NP]);
const CP = j(([o, e]) => {
  const t = O(e).toVar(), s = O(o).toVar(), n = pe(Nt(s, t)).toVar(), i = ac().toVar();
  return i.x.assign(n.bitAnd(O(255))), i.y.assign(n.shiftRight(O(8)).bitAnd(O(255))), i.z.assign(n.shiftRight(O(16)).bitAnd(O(255))), i;
}).setLayout({
  name: "mx_hash_vec3_0",
  type: "uvec3",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" }
  ]
});
const EP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = O(e).toVar(), i = O(o).toVar(), r = pe(Nt(i, n, s)).toVar(), a = ac().toVar();
  return a.x.assign(r.bitAnd(O(255))), a.y.assign(r.shiftRight(O(8)).bitAnd(O(255))), a.z.assign(r.shiftRight(O(16)).bitAnd(O(255))), a;
}).setLayout({
  name: "mx_hash_vec3_1",
  type: "uvec3",
  inputs: [
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "z", type: "int" }
  ]
});
const li = en([CP, EP]);
const BP = j(([o]) => {
  const e = xe(o).toVar(), t = O().toVar(), s = O().toVar(), n = k(qt(e.x, t)).toVar(), i = k(qt(e.y, s)).toVar(), r = k(Br(n)).toVar(), a = k(Br(i)).toVar(), c = k(
    $v(
      Vs(Nt(t, s), n, i),
      Vs(Nt(t.add(O(1)), s), n.sub(1), i),
      Vs(Nt(t, s.add(O(1))), n, i.sub(1)),
      Vs(Nt(t.add(O(1)), s.add(O(1))), n.sub(1), i.sub(1)),
      r,
      a
    )
  ).toVar();
  return Hv(c);
}).setLayout({
  name: "mx_perlin_noise_float_0",
  type: "float",
  inputs: [{ name: "p", type: "vec2" }]
});
const FP = j(([o]) => {
  const e = q(o).toVar(), t = O().toVar(), s = O().toVar(), n = O().toVar(), i = k(qt(e.x, t)).toVar(), r = k(qt(e.y, s)).toVar(), a = k(qt(e.z, n)).toVar(), c = k(Br(i)).toVar(), l = k(Br(r)).toVar(), u = k(Br(a)).toVar(), h = k(
    Wv(
      Vs(Nt(t, s, n), i, r, a),
      Vs(Nt(t.add(O(1)), s, n), i.sub(1), r, a),
      Vs(Nt(t, s.add(O(1)), n), i, r.sub(1), a),
      Vs(Nt(t.add(O(1)), s.add(O(1)), n), i.sub(1), r.sub(1), a),
      Vs(Nt(t, s, n.add(O(1))), i, r, a.sub(1)),
      Vs(Nt(t.add(O(1)), s, n.add(O(1))), i.sub(1), r, a.sub(1)),
      Vs(Nt(t, s.add(O(1)), n.add(O(1))), i, r.sub(1), a.sub(1)),
      Vs(
        Nt(t.add(O(1)), s.add(O(1)), n.add(O(1))),
        i.sub(1),
        r.sub(1),
        a.sub(1)
      ),
      c,
      l,
      u
    )
  ).toVar();
  return qv(h);
}).setLayout({
  name: "mx_perlin_noise_float_1",
  type: "float",
  inputs: [{ name: "p", type: "vec3" }]
});
const yx = en([BP, FP]);
const kP = j(([o]) => {
  const e = xe(o).toVar(), t = O().toVar(), s = O().toVar(), n = k(qt(e.x, t)).toVar(), i = k(qt(e.y, s)).toVar(), r = k(Br(n)).toVar(), a = k(Br(i)).toVar(), c = q(
    $v(
      ci(li(t, s), n, i),
      ci(li(t.add(O(1)), s), n.sub(1), i),
      ci(li(t, s.add(O(1))), n, i.sub(1)),
      ci(li(t.add(O(1)), s.add(O(1))), n.sub(1), i.sub(1)),
      r,
      a
    )
  ).toVar();
  return Hv(c);
}).setLayout({
  name: "mx_perlin_noise_vec3_0",
  type: "vec3",
  inputs: [{ name: "p", type: "vec2" }]
});
const LP = j(([o]) => {
  const e = q(o).toVar(), t = O().toVar(), s = O().toVar(), n = O().toVar(), i = k(qt(e.x, t)).toVar(), r = k(qt(e.y, s)).toVar(), a = k(qt(e.z, n)).toVar(), c = k(Br(i)).toVar(), l = k(Br(r)).toVar(), u = k(Br(a)).toVar(), h = q(
    Wv(
      ci(li(t, s, n), i, r, a),
      ci(li(t.add(O(1)), s, n), i.sub(1), r, a),
      ci(li(t, s.add(O(1)), n), i, r.sub(1), a),
      ci(li(t.add(O(1)), s.add(O(1)), n), i.sub(1), r.sub(1), a),
      ci(li(t, s, n.add(O(1))), i, r, a.sub(1)),
      ci(li(t.add(O(1)), s, n.add(O(1))), i.sub(1), r, a.sub(1)),
      ci(li(t, s.add(O(1)), n.add(O(1))), i, r.sub(1), a.sub(1)),
      ci(
        li(t.add(O(1)), s.add(O(1)), n.add(O(1))),
        i.sub(1),
        r.sub(1),
        a.sub(1)
      ),
      c,
      l,
      u
    )
  ).toVar();
  return qv(h);
}).setLayout({
  name: "mx_perlin_noise_vec3_1",
  type: "vec3",
  inputs: [{ name: "p", type: "vec3" }]
});
const Nh = en([kP, LP]);
const PP = j(([o]) => {
  const e = k(o).toVar(), t = O(ls(e)).toVar();
  return dn(Nt(t));
}).setLayout({
  name: "mx_cell_noise_float_0",
  type: "float",
  inputs: [{ name: "p", type: "float" }]
});
const IP = j(([o]) => {
  const e = xe(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar();
  return dn(Nt(t, s));
}).setLayout({
  name: "mx_cell_noise_float_1",
  type: "float",
  inputs: [{ name: "p", type: "vec2" }]
});
const DP = j(([o]) => {
  const e = q(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar(), n = O(ls(e.z)).toVar();
  return dn(Nt(t, s, n));
}).setLayout({
  name: "mx_cell_noise_float_2",
  type: "float",
  inputs: [{ name: "p", type: "vec3" }]
});
const zP = j(([o]) => {
  const e = Le(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar(), n = O(ls(e.z)).toVar(), i = O(ls(e.w)).toVar();
  return dn(Nt(t, s, n, i));
}).setLayout({
  name: "mx_cell_noise_float_3",
  type: "float",
  inputs: [{ name: "p", type: "vec4" }]
});
const UP = en([PP, IP, DP, zP]);
const OP = j(([o]) => {
  const e = k(o).toVar(), t = O(ls(e)).toVar();
  return q(dn(Nt(t, O(0))), dn(Nt(t, O(1))), dn(Nt(t, O(2))));
}).setLayout({
  name: "mx_cell_noise_vec3_0",
  type: "vec3",
  inputs: [{ name: "p", type: "float" }]
});
const VP = j(([o]) => {
  const e = xe(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar();
  return q(dn(Nt(t, s, O(0))), dn(Nt(t, s, O(1))), dn(Nt(t, s, O(2))));
}).setLayout({
  name: "mx_cell_noise_vec3_1",
  type: "vec3",
  inputs: [{ name: "p", type: "vec2" }]
});
const GP = j(([o]) => {
  const e = q(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar(), n = O(ls(e.z)).toVar();
  return q(
    dn(Nt(t, s, n, O(0))),
    dn(Nt(t, s, n, O(1))),
    dn(Nt(t, s, n, O(2)))
  );
}).setLayout({
  name: "mx_cell_noise_vec3_2",
  type: "vec3",
  inputs: [{ name: "p", type: "vec3" }]
});
const $P = j(([o]) => {
  const e = Le(o).toVar(), t = O(ls(e.x)).toVar(), s = O(ls(e.y)).toVar(), n = O(ls(e.z)).toVar(), i = O(ls(e.w)).toVar();
  return q(
    dn(Nt(t, s, n, i, O(0))),
    dn(Nt(t, s, n, i, O(1))),
    dn(Nt(t, s, n, i, O(2)))
  );
}).setLayout({
  name: "mx_cell_noise_vec3_3",
  type: "vec3",
  inputs: [{ name: "p", type: "vec4" }]
});
const F0 = en([OP, VP, GP, $P]);
const Ef = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = O(e).toVar(), a = q(o).toVar(), c = k(0).toVar(), l = k(1).toVar();
  return St(r, () => {
    c.addAssign(l.mul(yx(a))), l.mulAssign(n), a.mulAssign(i);
  }), c;
}).setLayout({
  name: "mx_fractal_noise_float",
  type: "float",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const k0 = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = O(e).toVar(), a = q(o).toVar(), c = q(0).toVar(), l = k(1).toVar();
  return St(r, () => {
    c.addAssign(l.mul(Nh(a))), l.mulAssign(n), a.mulAssign(i);
  }), c;
}).setLayout({
  name: "mx_fractal_noise_vec3",
  type: "vec3",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const WP = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = O(e).toVar(), a = q(o).toVar();
  return xe(Ef(a, r, i, n), Ef(a.add(q(O(19), O(193), O(17))), r, i, n));
}).setLayout({
  name: "mx_fractal_noise_vec2",
  type: "vec2",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const HP = j(([o, e, t, s]) => {
  const n = k(s).toVar(), i = k(t).toVar(), r = O(e).toVar(), a = q(o).toVar(), c = q(k0(a, r, i, n)).toVar(), l = k(Ef(a.add(q(O(19), O(193), O(17))), r, i, n)).toVar();
  return Le(c, l);
}).setLayout({
  name: "mx_fractal_noise_vec4",
  type: "vec4",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const qP = j(([o, e, t, s, n, i, r]) => {
  const a = O(r).toVar(), c = k(i).toVar(), l = O(n).toVar(), u = O(s).toVar(), h = O(t).toVar(), d = O(e).toVar(), p = xe(o).toVar(), f = q(F0(xe(d.add(u), h.add(l)))).toVar(), m = xe(f.x, f.y).toVar();
  m.subAssign(0.5), m.mulAssign(c), m.addAssign(0.5);
  const g = xe(xe(k(d), k(h)).add(m)).toVar(), y = xe(g.sub(p)).toVar();
  return Ie(a.equal(O(2)), () => It(y.x).add(It(y.y))), Ie(a.equal(O(3)), () => Qt(It(y.x), It(y.y))), bi(y, y);
}).setLayout({
  name: "mx_worley_distance_0",
  type: "float",
  inputs: [
    { name: "p", type: "vec2" },
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "xoff", type: "int" },
    { name: "yoff", type: "int" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const jP = j(([o, e, t, s, n, i, r, a, c]) => {
  const l = O(c).toVar(), u = k(a).toVar(), h = O(r).toVar(), d = O(i).toVar(), p = O(n).toVar(), f = O(s).toVar(), m = O(t).toVar(), g = O(e).toVar(), y = q(o).toVar(), x = q(F0(q(g.add(p), m.add(d), f.add(h)))).toVar();
  x.subAssign(0.5), x.mulAssign(u), x.addAssign(0.5);
  const v = q(q(k(g), k(m), k(f)).add(x)).toVar(), w = q(v.sub(y)).toVar();
  return Ie(l.equal(O(2)), () => It(w.x).add(It(w.y)).add(It(w.z))), Ie(l.equal(O(3)), () => Qt(It(w.x), It(w.y), It(w.z))), bi(w, w);
}).setLayout({
  name: "mx_worley_distance_1",
  type: "float",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "x", type: "int" },
    { name: "y", type: "int" },
    { name: "z", type: "int" },
    { name: "xoff", type: "int" },
    { name: "yoff", type: "int" },
    { name: "zoff", type: "int" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const Xl = en([qP, jP]);
const XP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = xe(o).toVar(), r = O().toVar(), a = O().toVar(), c = xe(qt(i.x, r), qt(i.y, a)).toVar(), l = k(1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: u }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: h }) => {
      const d = k(Xl(c, u, h, r, a, n, s)).toVar();
      l.assign(Pn(l, d));
    });
  }), Ie(s.equal(O(0)), () => {
    l.assign(Tn(l));
  }), l;
}).setLayout({
  name: "mx_worley_noise_float_0",
  type: "float",
  inputs: [
    { name: "p", type: "vec2" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const YP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = xe(o).toVar(), r = O().toVar(), a = O().toVar(), c = xe(qt(i.x, r), qt(i.y, a)).toVar(), l = xe(1e6, 1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: u }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: h }) => {
      const d = k(Xl(c, u, h, r, a, n, s)).toVar();
      Ie(d.lessThan(l.x), () => {
        l.y.assign(l.x), l.x.assign(d);
      }).ElseIf(d.lessThan(l.y), () => {
        l.y.assign(d);
      });
    });
  }), Ie(s.equal(O(0)), () => {
    l.assign(Tn(l));
  }), l;
}).setLayout({
  name: "mx_worley_noise_vec2_0",
  type: "vec2",
  inputs: [
    { name: "p", type: "vec2" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const KP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = xe(o).toVar(), r = O().toVar(), a = O().toVar(), c = xe(qt(i.x, r), qt(i.y, a)).toVar(), l = q(1e6, 1e6, 1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: u }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: h }) => {
      const d = k(Xl(c, u, h, r, a, n, s)).toVar();
      Ie(d.lessThan(l.x), () => {
        l.z.assign(l.y), l.y.assign(l.x), l.x.assign(d);
      }).ElseIf(d.lessThan(l.y), () => {
        l.z.assign(l.y), l.y.assign(d);
      }).ElseIf(d.lessThan(l.z), () => {
        l.z.assign(d);
      });
    });
  }), Ie(s.equal(O(0)), () => {
    l.assign(Tn(l));
  }), l;
}).setLayout({
  name: "mx_worley_noise_vec3_0",
  type: "vec3",
  inputs: [
    { name: "p", type: "vec2" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const ZP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = q(o).toVar(), r = O().toVar(), a = O().toVar(), c = O().toVar(), l = q(qt(i.x, r), qt(i.y, a), qt(i.z, c)).toVar(), u = k(1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: h }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: d }) => {
      St(
        { start: -1, end: O(1), name: "z", condition: "<=" },
        ({ z: p }) => {
          const f = k(Xl(l, h, d, p, r, a, c, n, s)).toVar();
          u.assign(Pn(u, f));
        }
      );
    });
  }), Ie(s.equal(O(0)), () => {
    u.assign(Tn(u));
  }), u;
}).setLayout({
  name: "mx_worley_noise_float_1",
  type: "float",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const QP = en([XP, ZP]);
const JP = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = q(o).toVar(), r = O().toVar(), a = O().toVar(), c = O().toVar(), l = q(qt(i.x, r), qt(i.y, a), qt(i.z, c)).toVar(), u = xe(1e6, 1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: h }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: d }) => {
      St(
        { start: -1, end: O(1), name: "z", condition: "<=" },
        ({ z: p }) => {
          const f = k(Xl(l, h, d, p, r, a, c, n, s)).toVar();
          Ie(f.lessThan(u.x), () => {
            u.y.assign(u.x), u.x.assign(f);
          }).ElseIf(f.lessThan(u.y), () => {
            u.y.assign(f);
          });
        }
      );
    });
  }), Ie(s.equal(O(0)), () => {
    u.assign(Tn(u));
  }), u;
}).setLayout({
  name: "mx_worley_noise_vec2_1",
  type: "vec2",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const eI = en([YP, JP]);
const tI = j(([o, e, t]) => {
  const s = O(t).toVar(), n = k(e).toVar(), i = q(o).toVar(), r = O().toVar(), a = O().toVar(), c = O().toVar(), l = q(qt(i.x, r), qt(i.y, a), qt(i.z, c)).toVar(), u = q(1e6, 1e6, 1e6).toVar();
  return St({ start: -1, end: O(1), name: "x", condition: "<=" }, ({ x: h }) => {
    St({ start: -1, end: O(1), name: "y", condition: "<=" }, ({ y: d }) => {
      St(
        { start: -1, end: O(1), name: "z", condition: "<=" },
        ({ z: p }) => {
          const f = k(Xl(l, h, d, p, r, a, c, n, s)).toVar();
          Ie(f.lessThan(u.x), () => {
            u.z.assign(u.y), u.y.assign(u.x), u.x.assign(f);
          }).ElseIf(f.lessThan(u.y), () => {
            u.z.assign(u.y), u.y.assign(f);
          }).ElseIf(f.lessThan(u.z), () => {
            u.z.assign(f);
          });
        }
      );
    });
  }), Ie(s.equal(O(0)), () => {
    u.assign(Tn(u));
  }), u;
}).setLayout({
  name: "mx_worley_noise_vec3_1",
  type: "vec3",
  inputs: [
    { name: "p", type: "vec3" },
    { name: "jitter", type: "float" },
    { name: "metric", type: "int" }
  ]
});
const xx = en([KP, tI]);
const sI = j(([o, e, t, s, n, i, r, a, c, l, u]) => {
  const h = O(o).toVar(), d = xe(e).toVar(), p = xe(t).toVar(), f = xe(s).toVar(), m = k(n).toVar(), g = k(i).toVar(), y = k(r).toVar(), x = Jn(a).toVar(), v = O(c).toVar(), w = k(l).toVar(), S = k(u).toVar(), T = d.mul(p).add(f), M = k(0).toVar();
  return Ie(h.equal(O(0)), () => {
    M.assign(Nh(T));
  }), Ie(h.equal(O(1)), () => {
    M.assign(F0(T));
  }), Ie(h.equal(O(2)), () => {
    M.assign(xx(T, m, O(0)));
  }), Ie(h.equal(O(3)), () => {
    M.assign(k0(q(T, 0), v, w, S));
  }), M.assign(M.mul(y.sub(g)).add(g)), Ie(x, () => {
    M.assign(ji(M, g, y));
  }), M;
}).setLayout({
  name: "mx_unifiednoise2d",
  type: "float",
  inputs: [
    { name: "noiseType", type: "int" },
    { name: "texcoord", type: "vec2" },
    { name: "freq", type: "vec2" },
    { name: "offset", type: "vec2" },
    { name: "jitter", type: "float" },
    { name: "outmin", type: "float" },
    { name: "outmax", type: "float" },
    { name: "clampoutput", type: "bool" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const nI = j(([o, e, t, s, n, i, r, a, c, l, u]) => {
  const h = O(o).toVar(), d = q(e).toVar(), p = q(t).toVar(), f = q(s).toVar(), m = k(n).toVar(), g = k(i).toVar(), y = k(r).toVar(), x = Jn(a).toVar(), v = O(c).toVar(), w = k(l).toVar(), S = k(u).toVar(), T = d.mul(p).add(f), M = k(0).toVar();
  return Ie(h.equal(O(0)), () => {
    M.assign(Nh(T));
  }), Ie(h.equal(O(1)), () => {
    M.assign(F0(T));
  }), Ie(h.equal(O(2)), () => {
    M.assign(xx(T, m, O(0)));
  }), Ie(h.equal(O(3)), () => {
    M.assign(k0(T, v, w, S));
  }), M.assign(M.mul(y.sub(g)).add(g)), Ie(x, () => {
    M.assign(ji(M, g, y));
  }), M;
}).setLayout({
  name: "mx_unifiednoise3d",
  type: "float",
  inputs: [
    { name: "noiseType", type: "int" },
    { name: "position", type: "vec3" },
    { name: "freq", type: "vec3" },
    { name: "offset", type: "vec3" },
    { name: "jitter", type: "float" },
    { name: "outmin", type: "float" },
    { name: "outmax", type: "float" },
    { name: "clampoutput", type: "bool" },
    { name: "octaves", type: "int" },
    { name: "lacunarity", type: "float" },
    { name: "diminish", type: "float" }
  ]
});
const iI = j(([o]) => {
  const e = o.y, t = o.z, s = q().toVar();
  return Ie(e.lessThan(1e-4), () => {
    s.assign(q(t, t, t));
  }).Else(() => {
    let n = o.x;
    n = n.sub(Rr(n)).mul(6).toVar();
    const i = O(fy(n)), r = n.sub(k(i)), a = t.mul(e.oneMinus()), c = t.mul(e.mul(r).oneMinus()), l = t.mul(e.mul(r.oneMinus()).oneMinus());
    Ie(i.equal(O(0)), () => {
      s.assign(q(t, l, a));
    }).ElseIf(i.equal(O(1)), () => {
      s.assign(q(c, t, a));
    }).ElseIf(i.equal(O(2)), () => {
      s.assign(q(a, t, l));
    }).ElseIf(i.equal(O(3)), () => {
      s.assign(q(a, c, t));
    }).ElseIf(i.equal(O(4)), () => {
      s.assign(q(l, a, t));
    }).Else(() => {
      s.assign(q(t, a, c));
    });
  }), s;
}).setLayout({
  name: "mx_hsvtorgb",
  type: "vec3",
  inputs: [{ name: "hsv", type: "vec3" }]
});
const rI = j(([o]) => {
  const e = q(o).toVar(), t = k(e.x).toVar(), s = k(e.y).toVar(), n = k(e.z).toVar(), i = k(Pn(t, Pn(s, n))).toVar(), r = k(Qt(t, Qt(s, n))).toVar(), a = k(r.sub(i)).toVar(), c = k().toVar(), l = k().toVar(), u = k().toVar();
  return u.assign(r), Ie(r.greaterThan(0), () => {
    l.assign(a.div(r));
  }).Else(() => {
    l.assign(0);
  }), Ie(l.lessThanEqual(0), () => {
    c.assign(0);
  }).Else(() => {
    Ie(t.greaterThanEqual(r), () => {
      c.assign(s.sub(n).div(a));
    }).ElseIf(s.greaterThanEqual(r), () => {
      c.assign(ds(2, n.sub(t).div(a)));
    }).Else(() => {
      c.assign(ds(4, t.sub(s).div(a)));
    }), c.mulAssign(1 / 6), Ie(c.lessThan(0), () => {
      c.addAssign(1);
    });
  }), q(c, l, u);
}).setLayout({
  name: "mx_rgbtohsv",
  type: "vec3",
  inputs: [{ name: "c", type: "vec3" }]
});
const oI = j(([o]) => {
  const e = q(o).toVar(), t = Q1(ry(e, q(0.04045))).toVar(), s = q(e.div(12.92)).toVar(), n = q(di(Qt(e.add(q(0.055)), q(0)).div(1.055), q(2.4))).toVar();
  return tt(s, n, t);
}).setLayout({
  name: "mx_srgb_texture_to_lin_rec709",
  type: "vec3",
  inputs: [{ name: "color", type: "vec3" }]
});
const Xv = (o, e) => {
  o = k(o), e = k(e);
  const t = xe(e.dFdx(), e.dFdy()).length().mul(0.7071067811865476);
  return Xi(o.sub(t), o.add(t), e);
};
const Yv = (o, e, t, s) => tt(o, e, t[s].clamp());
const aI = (o, e, t = Et()) => Yv(o, e, t, "x");
const cI = (o, e, t = Et()) => Yv(o, e, t, "y");
const lI = (o, e, t, s, n = Et()) => {
  const i = n.x.clamp(), r = n.y.clamp(), a = tt(o, e, i), c = tt(t, s, i);
  return tt(a, c, r);
};
const Kv = (o, e, t, s, n) => tt(o, e, Xv(t, s[n]));
const uI = (o, e, t, s = Et()) => Kv(o, e, t, s, "x");
const hI = (o, e, t, s = Et()) => Kv(o, e, t, s, "y");
const dI = (o = 1, e = 0, t = Et()) => t.mul(o).add(e);
const pI = (o, e = 1) => (o = k(o), o.abs().pow(e).mul(o.sign()));
const fI = (o, e = 1, t = 0.5) => k(o).sub(t).mul(e).add(t);
const mI = (o = Et(), e = 1, t = 0) => yx(o.convert("vec2|vec3")).mul(e).add(t);
const gI = (o = Et(), e = 1, t = 0) => Nh(o.convert("vec2|vec3")).mul(e).add(t);
const yI = (o = Et(), e = 1, t = 0) => (o = o.convert("vec2|vec3"), Le(Nh(o), yx(o.add(xe(19, 73)))).mul(e).add(t));
const xI = (o, e = Et(), t = xe(1, 1), s = xe(0, 0), n = 1, i = 0, r = 1, a = false, c = 1, l = 2, u = 0.5) => sI(o, e.convert("vec2|vec3"), t, s, n, i, r, a, c, l, u);
const bI = (o, e = Et(), t = xe(1, 1), s = xe(0, 0), n = 1, i = 0, r = 1, a = false, c = 1, l = 2, u = 0.5) => nI(o, e.convert("vec2|vec3"), t, s, n, i, r, a, c, l, u);
const wI = (o = Et(), e = 1) => QP(o.convert("vec2|vec3"), e, O(1));
const _I = (o = Et(), e = 1) => eI(o.convert("vec2|vec3"), e, O(1));
const TI = (o = Et(), e = 1) => xx(o.convert("vec2|vec3"), e, O(1));
const MI = (o = Et()) => UP(o.convert("vec2|vec3"));
const SI = (o = Et(), e = 3, t = 2, s = 0.5, n = 1) => Ef(o, O(e), t, s).mul(n);
const vI = (o = Et(), e = 3, t = 2, s = 0.5, n = 1) => WP(o, O(e), t, s).mul(n);
const AI = (o = Et(), e = 3, t = 2, s = 0.5, n = 1) => k0(o, O(e), t, s).mul(n);
const RI = (o = Et(), e = 3, t = 2, s = 0.5, n = 1) => HP(o, O(e), t, s).mul(n);
const NI = (o, e = k(0)) => ds(o, e);
const CI = (o, e = k(0)) => rt(o, e);
const EI = (o, e = k(1)) => $e(o, e);
const BI = (o, e = k(1)) => ei(o, e);
const FI = (o, e = k(1)) => _h(o, e);
const kI = (o, e = k(1)) => di(o, e);
const LI = (o = k(0), e = k(1)) => ly(o, e);
const PI = () => ql;
const II = () => uv;
const DI = (o, e = k(1)) => rt(e, o);
const zI = (o, e, t, s) => o.greaterThan(e).mix(t, s);
const UI = (o, e, t, s) => o.greaterThanEqual(e).mix(t, s);
const OI = (o, e, t, s) => o.equal(e).mix(t, s);
const VI = (o, e = null) => {
  if (typeof e == "string") {
    const t = { x: 0, r: 0, y: 1, g: 1, z: 2, b: 2, w: 3, a: 3 }, s = e.replace(/^out/, "").toLowerCase();
    if (t[s] !== void 0) return o.element(t[s]);
  }
  if (typeof e == "number") return o.element(e);
  if (typeof e == "string" && e.length === 1) {
    const t = { x: 0, r: 0, y: 1, g: 1, z: 2, b: 2, w: 3, a: 3 };
    if (t[e] !== void 0) return o.element(t[e]);
  }
  return o;
};
const GI = (o, e = xe(0.5, 0.5), t = xe(1, 1), s = k(0), n = xe(0, 0)) => {
  let i = o;
  if (e && (i = i.sub(e)), t && (i = i.mul(t)), s) {
    const r = s.mul(Math.PI / 180), a = r.cos(), c = r.sin();
    i = xe(i.x.mul(a).sub(i.y.mul(c)), i.x.mul(c).add(i.y.mul(a)));
  }
  return e && (i = i.add(e)), n && (i = i.add(n)), i;
};
const $I = (o, e) => {
  o = xe(o), e = k(e);
  const t = e.mul(Math.PI / 180);
  return Sh(o, t);
};
const WI = (o, e, t) => {
  o = q(o), e = k(e), t = q(t);
  const s = e.mul(Math.PI / 180), n = t.normalize(), i = s.cos(), r = s.sin(), a = k(1).sub(i);
  return o.mul(i).add(n.cross(o).mul(r)).add(n.mul(n.dot(o)).mul(a));
};
const HI = (o, e) => (o = q(o), e = k(e), Uy(o, e));
const qI = j(([o, e, t]) => {
  const s = Fn(o).toVar(), n = rt(k(0.5).mul(e.sub(t)), Er).div(s).toVar(), i = rt(k(-0.5).mul(e.sub(t)), Er).div(s).toVar(), r = q().toVar();
  r.x = s.x.greaterThan(k(0)).select(n.x, i.x), r.y = s.y.greaterThan(k(0)).select(n.y, i.y), r.z = s.z.greaterThan(k(0)).select(n.z, i.z);
  const a = Pn(r.x, r.y, r.z).toVar();
  return Er.add(s.mul(a)).toVar().sub(t);
});
const Zv = j(([o, e]) => {
  const t = o.x, s = o.y, n = o.z;
  let i = e.element(0).mul(0.886227);
  return i = i.add(
    e.element(1).mul(2 * 0.511664).mul(s)
  ), i = i.add(
    e.element(2).mul(2 * 0.511664).mul(n)
  ), i = i.add(
    e.element(3).mul(2 * 0.511664).mul(t)
  ), i = i.add(
    e.element(4).mul(2 * 0.429043).mul(t).mul(s)
  ), i = i.add(
    e.element(5).mul(2 * 0.429043).mul(s).mul(n)
  ), i = i.add(e.element(6).mul(n.mul(n).mul(0.743125).sub(0.247708))), i = i.add(
    e.element(7).mul(2 * 0.429043).mul(t).mul(n)
  ), i = i.add(
    e.element(8).mul(0.429043).mul($e(t, t).sub($e(s, s)))
  ), i;
});
var _ = Object.freeze({
  __proto__: null,
  BRDF_GGX: Zy,
  BRDF_Lambert: tc,
  BasicPointShadowFilter: Uv,
  BasicShadowFilter: Ev,
  Break: RS,
  Const: jT,
  Continue: OC,
  DFGLUT: lh,
  D_GGX: GS,
  Discard: lM,
  EPSILON: d0,
  F_Schlick: El,
  Fn: j,
  HALF_PI: p3,
  INFINITY: u3,
  If: Ie,
  Loop: St,
  NodeAccess: Qs,
  NodeShaderStage: Au,
  NodeType: F5,
  NodeUpdateType: De,
  OnBeforeFrameUpdate: rk,
  OnBeforeMaterialUpdate: ik,
  OnBeforeObjectUpdate: nk,
  OnFrameUpdate: sk,
  OnMaterialUpdate: tk,
  OnObjectUpdate: ek,
  PCFShadowFilter: Bv,
  PCFSoftShadowFilter: Fv,
  PI: Mf,
  PI2: h3,
  PointShadowFilter: Ov,
  Return: F3,
  Schlick_to_F0: Hg,
  ShaderNode: sl,
  Stack: c0,
  Switch: e3,
  TBNViewMatrix: $a,
  TWO_PI: d3,
  VSMShadowFilter: kv,
  V_GGX_SmithCorrelated: VS,
  Var: qT,
  VarIntent: XT,
  abs: It,
  acesFilmicToneMapping: _v,
  acos: cy,
  acosh: MT,
  add: ds,
  addMethodChaining: re,
  addNodeElement: I3,
  agxToneMapping: Tv,
  all: pT,
  alphaT: wf,
  and: Q_,
  anisotropy: Oo,
  anisotropyB: Ka,
  anisotropyT: Gu,
  any: fT,
  append: i3,
  array: W_,
  arrayBuffer: s3,
  asin: _T,
  asinh: TT,
  assign: H_,
  atan: ly,
  atanh: ST,
  atomicAdd: lL,
  atomicAnd: pL,
  atomicFunc: Pr,
  atomicLoad: aL,
  atomicMax: hL,
  atomicMin: dL,
  atomicOr: fL,
  atomicStore: cL,
  atomicSub: uL,
  atomicXor: mL,
  attenuationColor: ny,
  attenuationDistance: sy,
  attribute: ho,
  attributeArray: ck,
  backgroundBlurriness: pv,
  backgroundIntensity: Kg,
  backgroundRotation: fv,
  batch: SS,
  bentNormalView: GM,
  billboarding: zF,
  bitAnd: sT,
  bitNot: nT,
  bitOr: iT,
  bitXor: rT,
  bitangentGeometry: TC,
  bitangentLocal: MC,
  bitangentView: OM,
  bitangentWorld: SC,
  bitcast: cv,
  blendBurn: rE,
  blendColor: lE,
  blendDodge: oE,
  blendOverlay: cE,
  blendScreen: aE,
  blur: YS,
  bool: Jn,
  buffer: Th,
  bufferAttribute: vy,
  builtin: fo,
  builtinAOContext: WT,
  builtinShadowContext: $T,
  bumpMap: Uy,
  bvec2: D_,
  bvec3: Q1,
  bvec4: z_,
  bypass: aM,
  cache: oM,
  call: q_,
  cameraFar: Wo,
  cameraIndex: la,
  cameraNear: $o,
  cameraNormalMatrix: K3,
  cameraPosition: xM,
  cameraProjectionMatrix: lo,
  cameraProjectionMatrixInverse: yM,
  cameraViewMatrix: Si,
  cameraViewport: Z3,
  cameraWorldMatrix: Y3,
  cbrt: IT,
  cdl: Ak,
  ceil: f0,
  checker: uP,
  cineonToneMapping: wv,
  clamp: ji,
  clearcoat: yf,
  clearcoatNormalView: Ho,
  clearcoatRoughness: ll,
  clipSpace: _M,
  code: C0,
  color: I_,
  colorSpaceToWorking: g0,
  colorToDirection: AC,
  compute: rM,
  computeKernel: Ay,
  computeSkinning: zC,
  context: po,
  convert: O_,
  convertColorSpace: w3,
  convertToTexture: YF,
  cos: ki,
  cosh: xT,
  countLeadingZeros: fF,
  countOneBits: mF,
  countTrailingZeros: pF,
  cross: uo,
  cubeTexture: wn,
  cubeTextureBase: zy,
  dFdx: dy,
  dFdy: py,
  dashSize: yp,
  debug: uM,
  decrement: hT,
  decrementBefore: lT,
  defaultBuildStages: mp,
  defaultShaderStages: E_,
  defined: vl,
  degrees: gT,
  deltaTime: EF,
  densityFogFactor: Rv,
  depth: jy,
  depthPass: Fk,
  determinant: CT,
  difference: kT,
  diffuseColor: Tt,
  diffuseContribution: Da,
  directPointLight: Gv,
  directionToColor: $M,
  directionToFaceDirection: Wl,
  dispersion: iy,
  disposeShadowMaterial: Pv,
  distance: FT,
  div: ei,
  dot: bi,
  drawIndex: iM,
  dynamicBufferAttribute: v3,
  element: U_,
  emissive: Lg,
  equal: j_,
  equirectUV: Xy,
  exp: oy,
  exp2: Al,
  exponentialHeightFogFactor: Wk,
  expression: qn,
  faceDirection: Py,
  faceForward: wy,
  faceforward: f3,
  float: k,
  floatBitsToInt: uF,
  floatBitsToUint: lv,
  floor: Rr,
  fog: Zg,
  fract: qi,
  frameGroup: o3,
  frameId: uv,
  frontFacing: TM,
  fwidth: my,
  gain: yF,
  gapSize: Pg,
  getConstNodeType: P_,
  getCurrentStack: Y1,
  getDirection: jS,
  getDistanceAttenuation: gx,
  getGeometryRoughness: OS,
  getNormalFromDepth: ZF,
  getParallaxCorrectNormal: qI,
  getRoughness: Ky,
  getScreenPosition: KF,
  getShIrradianceAt: Zv,
  getShadowMaterial: Lv,
  getShadowRenderObjectFunction: Iv,
  getTextureIndex: ov,
  getViewPosition: Yc,
  ggxConvolution: KS,
  globalId: Kk,
  glsl: Vk,
  glslFn: Gk,
  grayscale: Tk,
  greaterThan: ry,
  greaterThanEqual: Z_,
  hash: gF,
  highpModelNormalViewMatrix: zg,
  highpModelViewMatrix: Dg,
  hue: vk,
  increment: uT,
  incrementBefore: cT,
  inspector: dM,
  instance: PC,
  instanceIndex: Gi,
  instancedArray: lk,
  instancedBufferAttribute: Sf,
  instancedDynamicBufferAttribute: Ig,
  instancedMesh: MS,
  int: O,
  intBitsToFloat: hF,
  interleavedGradientNoise: ox,
  inverse: ET,
  inverseSqrt: ay,
  inversesqrt: m3,
  invocationLocalIndex: N3,
  invocationSubgroupIndex: R3,
  ior: $u,
  iridescence: u0,
  iridescenceIOR: xf,
  iridescenceThickness: bf,
  isolate: hl,
  ivec2: _s,
  ivec3: Z1,
  ivec4: J1,
  js: Uk,
  label: HT,
  length: Nr,
  lengthSq: xy,
  lessThan: Y_,
  lessThanEqual: K_,
  lightPosition: hx,
  lightProjectionUV: Nv,
  lightShadowMatrix: B0,
  lightTargetDirection: px,
  lightTargetPosition: Cv,
  lightViewPosition: dx,
  lightingContext: CS,
  lights: $L,
  linearDepth: vf,
  linearToneMapping: xv,
  localId: Zk,
  log: p0,
  log2: Ar,
  logarithmicDepthToViewZ: ZC,
  luminance: cx,
  mat2: l0,
  mat3: $s,
  mat4: Qo,
  matcapUV: ZS,
  materialAO: wS,
  materialAlphaTest: WM,
  materialAnisotropy: rS,
  materialAnisotropyVector: Xc,
  materialAttenuationColor: pS,
  materialAttenuationDistance: dS,
  materialClearcoat: JM,
  materialClearcoatNormal: tS,
  materialClearcoatRoughness: eS,
  materialColor: HM,
  materialDispersion: bS,
  materialEmissive: jM,
  materialEnvIntensity: wp,
  materialEnvRotation: Dy,
  materialIOR: hS,
  materialIridescence: oS,
  materialIridescenceIOR: aS,
  materialIridescenceThickness: cS,
  materialLightMap: Vy,
  materialLineDashOffset: yS,
  materialLineDashSize: mS,
  materialLineGapSize: gS,
  materialLineScale: fS,
  materialLineWidth: BC,
  materialMetalness: ZM,
  materialNormal: QM,
  materialOpacity: Oy,
  materialPointSize: xS,
  materialReference: Qr,
  materialReflectivity: _p,
  materialRefractionRatio: AM,
  materialRotation: sS,
  materialRoughness: KM,
  materialSheen: nS,
  materialSheenRoughness: iS,
  materialShininess: qM,
  materialSpecular: XM,
  materialSpecularColor: YM,
  materialSpecularIntensity: Wg,
  materialSpecularStrength: Wu,
  materialThickness: uS,
  materialTransmission: lS,
  max: Qt,
  maxMipLevel: Cy,
  mediumpModelViewMatrix: wM,
  metalness: so,
  min: Pn,
  mix: tt,
  mixElement: zT,
  mod: _h,
  modInt: dT,
  modelDirection: iC,
  modelNormalMatrix: bM,
  modelPosition: rC,
  modelRadius: cC,
  modelScale: oC,
  modelViewMatrix: ua,
  modelViewPosition: aC,
  modelViewProjection: _S,
  modelWorldMatrix: pi,
  modelWorldMatrixInverse: lC,
  morphReference: NS,
  mrt: av,
  mul: $e,
  mx_aastep: Xv,
  mx_add: NI,
  mx_atan2: LI,
  mx_cell_noise_float: MI,
  mx_contrast: fI,
  mx_divide: BI,
  mx_fractal_noise_float: SI,
  mx_fractal_noise_vec2: vI,
  mx_fractal_noise_vec3: AI,
  mx_fractal_noise_vec4: RI,
  mx_frame: II,
  mx_heighttonormal: HI,
  mx_hsvtorgb: iI,
  mx_ifequal: OI,
  mx_ifgreater: zI,
  mx_ifgreatereq: UI,
  mx_invert: DI,
  mx_modulo: FI,
  mx_multiply: EI,
  mx_noise_float: mI,
  mx_noise_vec3: gI,
  mx_noise_vec4: yI,
  mx_place2d: GI,
  mx_power: kI,
  mx_ramp4: lI,
  mx_ramplr: aI,
  mx_ramptb: cI,
  mx_rgbtohsv: rI,
  mx_rotate2d: $I,
  mx_rotate3d: WI,
  mx_safepower: pI,
  mx_separate: VI,
  mx_splitlr: uI,
  mx_splittb: hI,
  mx_srgb_texture_to_lin_rec709: oI,
  mx_subtract: CI,
  mx_timer: PI,
  mx_transform_uv: dI,
  mx_unifiednoise2d: xI,
  mx_unifiednoise3d: bI,
  mx_worley_noise_float: wI,
  mx_worley_noise_vec2: _I,
  mx_worley_noise_vec3: TI,
  negate: hy,
  neutralToneMapping: Mv,
  nodeArray: Ya,
  nodeImmutable: ve,
  nodeObject: Ee,
  nodeObjectIntent: Ru,
  nodeObjects: a0,
  nodeProxy: Xe,
  nodeProxyIntent: me,
  normalFlat: MM,
  normalGeometry: x0,
  normalLocal: In,
  normalMap: $g,
  normalView: ut,
  normalViewGeometry: Nl,
  normalWorld: ha,
  normalWorldGeometry: SM,
  normalize: Fn,
  not: eT,
  notEqual: X_,
  numWorkgroups: Xk,
  objectDirection: Q3,
  objectGroup: $_,
  objectPosition: eC,
  objectRadius: nC,
  objectScale: tC,
  objectViewPosition: sC,
  objectWorldMatrix: J3,
  oneMinus: vT,
  or: J_,
  orthographicDepthToViewZ: KC,
  oscSawtooth: LF,
  oscSine: BF,
  oscSquare: FF,
  oscTriangle: kF,
  output: ul,
  outputStruct: oF,
  overloadingFn: en,
  packHalf2x16: TF,
  packSnorm2x16: wF,
  packUnorm2x16: _F,
  parabola: Yg,
  parallaxDirection: VM,
  parallaxUV: vC,
  parameter: eF,
  pass: Ek,
  passTexture: Bk,
  pcurve: xF,
  perspectiveDepthToViewZ: Hy,
  pmremTexture: Jy,
  pointShadow: Vv,
  pointUV: hk,
  pointWidth: r3,
  positionGeometry: Mh,
  positionLocal: $t,
  positionPrevious: Rl,
  positionView: rs,
  positionViewDirection: Ft,
  positionWorld: Er,
  positionWorldDirection: Ly,
  posterize: Rk,
  pow: di,
  pow2: gy,
  pow3: LT,
  pow4: yy,
  premultiplyAlpha: LS,
  property: co,
  quadBroadcast: OL,
  quadSwapDiagonal: LL,
  quadSwapX: FL,
  quadSwapY: kL,
  radians: mT,
  rand: DT,
  range: qk,
  rangeFogFactor: Av,
  reciprocal: RT,
  reference: Ut,
  referenceBuffer: Ug,
  reflect: BT,
  reflectVector: CM,
  reflectView: RM,
  reflector: WF,
  refract: by,
  refractVector: EM,
  refractView: NM,
  reinhardToneMapping: bv,
  remap: Ry,
  remapClamp: cM,
  renderGroup: Pe,
  renderOutput: Ny,
  rendererReference: eM,
  replaceDefaultUV: PF,
  rotate: Sh,
  rotateUV: IF,
  roughness: br,
  round: AT,
  rtt: dv,
  sRGBTransferEOTF: KT,
  sRGBTransferOETF: ZT,
  sample: JF,
  sampler: G3,
  samplerComparison: $3,
  saturate: m0,
  saturation: Mk,
  screenCoordinate: cc,
  screenDPR: mM,
  screenSize: ec,
  screenUV: Cr,
  select: un,
  setCurrentStack: ah,
  setName: _y,
  shaderStages: gp,
  shadow: zv,
  shadowPositionWorld: mx,
  shapeCircle: hP,
  sharedUniformGroup: h0,
  sheen: Gn,
  sheenRoughness: Go,
  shiftLeft: oT,
  shiftRight: aT,
  shininess: _f,
  sign: uy,
  sin: xn,
  sinc: bF,
  sinh: yT,
  skinning: AS,
  smoothstep: Xi,
  smoothstepElement: UT,
  specularColor: ia,
  specularColorBlended: Va,
  specularF90: Ga,
  spherizeUV: DF,
  split: n3,
  spritesheetUV: OF,
  sqrt: Tn,
  stack: Tp,
  step: Ja,
  stepElement: OT,
  storage: ea,
  storageBarrier: tL,
  storageTexture: mv,
  string: t3,
  struct: rF,
  sub: rt,
  subBuild: Za,
  subgroupAdd: xL,
  subgroupAll: CL,
  subgroupAnd: SL,
  subgroupAny: EL,
  subgroupBallot: yL,
  subgroupBroadcast: PL,
  subgroupBroadcastFirst: BL,
  subgroupElect: gL,
  subgroupExclusiveAdd: wL,
  subgroupExclusiveMul: ML,
  subgroupInclusiveAdd: bL,
  subgroupInclusiveMul: TL,
  subgroupIndex: A3,
  subgroupMax: NL,
  subgroupMin: RL,
  subgroupMul: _L,
  subgroupOr: vL,
  subgroupShuffle: IL,
  subgroupShuffleDown: UL,
  subgroupShuffleUp: zL,
  subgroupShuffleXor: DL,
  subgroupSize: Qk,
  subgroupXor: AL,
  tan: bT,
  tangentGeometry: w0,
  tangentLocal: Cl,
  tangentView: _0,
  tangentWorld: UM,
  tanh: wT,
  texture: ht,
  texture3D: ax,
  texture3DLevel: yk,
  texture3DLoad: gk,
  textureBarrier: sL,
  textureBicubic: DE,
  textureBicubicLevel: Qy,
  textureCubeUV: XS,
  textureLevel: V3,
  textureLoad: es,
  textureSize: Jo,
  textureStore: pk,
  thickness: ty,
  time: ql,
  toneMapping: tM,
  toneMappingExposure: sM,
  toonOutlinePass: Lk,
  transformDirection: PT,
  transformNormal: vM,
  transformNormalToView: Iy,
  transformedClearcoatNormalView: pC,
  transformedNormalView: hC,
  transformedNormalWorld: dC,
  transmission: Tf,
  transpose: NT,
  triNoise3D: RF,
  triplanarTexture: VF,
  triplanarTextures: hv,
  trunc: fy,
  uint: pe,
  uintBitsToFloat: dF,
  uniform: ke,
  uniformArray: ln,
  uniformCubeTexture: mC,
  uniformFlow: GT,
  uniformGroup: G_,
  uniformTexture: O3,
  unpackHalf2x16: vF,
  unpackNormal: Gg,
  unpackSnorm2x16: MF,
  unpackUnorm2x16: SF,
  unpremultiplyAlpha: uE,
  userData: bk,
  uv: Et,
  uvec2: K1,
  uvec3: ac,
  uvec4: ey,
  varying: ca,
  varyingProperty: ch,
  vec2: xe,
  vec3: q,
  vec4: Le,
  vectorComponents: rc,
  velocity: _k,
  vertexColor: kS,
  vertexIndex: nM,
  vertexStage: YT,
  vibrance: Sk,
  viewZToLogarithmicDepth: qy,
  viewZToOrthographicDepth: dl,
  viewZToPerspectiveDepth: Wy,
  viewZToReversedOrthographicDepth: YC,
  viewZToReversedPerspectiveDepth: BS,
  viewport: Fy,
  viewportCoordinate: gM,
  viewportDepthTexture: $y,
  viewportLinearDepth: QC,
  viewportMipTexture: Gy,
  viewportOpaqueMipTexture: ES,
  viewportResolution: X3,
  viewportSafeUV: UF,
  viewportSharedTexture: Ck,
  viewportSize: ky,
  viewportTexture: qC,
  viewportUV: j3,
  vogelDiskSample: Ii,
  wgsl: Ok,
  wgslFn: $k,
  workgroupArray: rL,
  workgroupBarrier: eL,
  workgroupId: Yk,
  workingToColorSpace: QT,
  xor: tT
});
const Ni = new tx();
class bx {
  constructor(e, t, s = null, n = "", i = false) {
    this.type = e, this.name = t, this.count = s, this.qualifier = n, this.isConst = i;
  }
}
bx.isNodeFunctionInput = true;
const v4 = j(([o, e]) => {
  const t = o.abs().sub(e);
  return Nr(Qt(t, 0)).add(Pn(Qt(t.x, t.y), 0));
});
const $m = new we();
const Bd = new we();
class _x {
  constructor(e, t, s = "", n = "") {
    this.type = e, this.inputs = t, this.name = s, this.precision = n;
  }
  getCode() {
    Te("Abstract function.");
  }
}
_x.isNodeFunction = true;
const Wm = new Uo();
const I4 = new fx();
const hw = new A();
const dw = new A();
const mw = new _l();
const Dc = new qe();
const Hm = new ot();
const qm = new Zf();
const jm = new L1();
const Fd = new we();
const qr = new ot();
const j4 = { [Oi]: Es, [Es]: Oi, [bt]: bt };
const gw = {
  bitcast_int_uint: new Ns(
    "uint tsl_bitcast_int_to_uint ( int x ) { return floatBitsToUint( intBitsToFloat ( x ) ); }"
  ),
  bitcast_uint_int: new Ns(
    "uint tsl_bitcast_uint_to_int ( uint x ) { return floatBitsToInt( uintBitsToFloat ( x ) ); }"
  )
};
const Tr = typeof self < "u" && self.GPUShaderStage ? self.GPUShaderStage : { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
const _D = {
  [l_]: "never",
  [N1]: "less",
  [u_]: "equal",
  [Il]: "less-equal",
  [uf]: "greater",
  [xl]: "greater-equal",
  [d_]: "always",
  [h_]: "not-equal"
};
const CD = {
  [Qs.READ_ONLY]: "read",
  [Qs.WRITE_ONLY]: "write",
  [Qs.READ_WRITE]: "read_write"
};
const kw = { [Mn]: "repeat", [hi]: "clamp", [Qa]: "mirror" };
const Jm = { vertex: Tr.VERTEX, fragment: Tr.FRAGMENT, compute: Tr.COMPUTE };
const xu = {
  tsl_xor: new Ns(
    "fn tsl_xor( a : bool, b : bool ) -> bool { return ( a || b ) && !( a && b ); }"
  ),
  mod_float: new Ns(
    "fn tsl_mod_float( x : f32, y : f32 ) -> f32 { return x - y * floor( x / y ); }"
  ),
  mod_vec2: new Ns(
    "fn tsl_mod_vec2( x : vec2f, y : vec2f ) -> vec2f { return x - y * floor( x / y ); }"
  ),
  mod_vec3: new Ns(
    "fn tsl_mod_vec3( x : vec3f, y : vec3f ) -> vec3f { return x - y * floor( x / y ); }"
  ),
  mod_vec4: new Ns(
    "fn tsl_mod_vec4( x : vec4f, y : vec4f ) -> vec4f { return x - y * floor( x / y ); }"
  ),
  equals_bool: new Ns(
    "fn tsl_equals_bool( a : bool, b : bool ) -> bool { return a == b; }"
  ),
  equals_bvec2: new Ns(
    "fn tsl_equals_bvec2( a : vec2f, b : vec2f ) -> vec2<bool> { return vec2<bool>( a.x == b.x, a.y == b.y ); }"
  ),
  equals_bvec3: new Ns(
    "fn tsl_equals_bvec3( a : vec3f, b : vec3f ) -> vec3<bool> { return vec3<bool>( a.x == b.x, a.y == b.y, a.z == b.z ); }"
  ),
  equals_bvec4: new Ns(
    "fn tsl_equals_bvec4( a : vec4f, b : vec4f ) -> vec4<bool> { return vec4<bool>( a.x == b.x, a.y == b.y, a.z == b.z, a.w == b.w ); }"
  ),
  repeatWrapping_float: new Ns(
    "fn tsl_repeatWrapping_float( coord: f32 ) -> f32 { return fract( coord ); }"
  ),
  mirrorWrapping_float: new Ns(
    "fn tsl_mirrorWrapping_float( coord: f32 ) -> f32 { let mirrored = fract( coord * 0.5 ) * 2.0; return 1.0 - abs( 1.0 - mirrored ); }"
  ),
  clampWrapping_float: new Ns(
    "fn tsl_clampWrapping_float( coord: f32 ) -> f32 { return clamp( coord, 0.0, 1.0 ); }"
  ),
  biquadraticTexture: new Ns(`
fn tsl_biquadraticTexture( map : texture_2d<f32>, coord : vec2f, iRes : vec2u, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`),
  biquadraticTextureArray: new Ns(`
fn tsl_biquadraticTexture_array( map : texture_2d_array<f32>, coord : vec2f, iRes : vec2u, layer : u32, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, layer, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, layer, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, layer, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, layer, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`)
};
let hA = "";
(typeof navigator < "u" && /Firefox|Deno/g.test(navigator.userAgent)) !== true && (hA += `diagnostic( off, derivative_uniformity );
`);
const dA = /* @__PURE__ */ new Map([
  [Int8Array, ["sint8", "snorm8"]],
  [Uint8Array, ["uint8", "unorm8"]],
  [Int16Array, ["sint16", "snorm16"]],
  [Uint16Array, ["uint16", "unorm16"]],
  [Int32Array, ["sint32", "snorm32"]],
  [Uint32Array, ["uint32", "unorm32"]],
  [Float32Array, ["float32"]]
]);
typeof Float16Array < "u" && dA.set(Float16Array, ["float16"]);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
_.BRDF_GGX;
_.BRDF_Lambert;
_.BasicPointShadowFilter;
_.BasicShadowFilter;
const pA = _.Break;
_.Const;
_.Continue;
_.DFGLUT;
_.D_GGX;
_.Discard;
_.EPSILON;
_.F_Schlick;
const Ch = _.Fn;
_.INFINITY;
const nl = _.If;
const fA = _.Loop;
_.NodeAccess;
_.NodeShaderStage;
_.NodeType;
_.NodeUpdateType;
_.PCFShadowFilter;
_.PCFSoftShadowFilter;
_.PI;
_.PI2;
_.TWO_PI;
_.HALF_PI;
_.PointShadowFilter;
_.Return;
_.Schlick_to_F0;
_.ShaderNode;
_.Stack;
_.Switch;
_.TBNViewMatrix;
_.VSMShadowFilter;
_.V_GGX_SmithCorrelated;
_.Var;
_.VarIntent;
_.abs;
_.acesFilmicToneMapping;
_.acos;
_.acosh;
_.add;
_.addMethodChaining;
_.addNodeElement;
_.agxToneMapping;
_.all;
_.alphaT;
_.and;
_.anisotropy;
_.anisotropyB;
_.anisotropyT;
_.any;
_.append;
_.array;
_.arrayBuffer;
_.asin;
_.asinh;
_.assign;
const XD = _.atan;
_.atanh;
_.atomicAdd;
_.atomicAnd;
_.atomicFunc;
_.atomicLoad;
_.atomicMax;
_.atomicMin;
_.atomicOr;
_.atomicStore;
_.atomicSub;
_.atomicXor;
_.attenuationColor;
_.attenuationDistance;
const cs = _.attribute;
_.attributeArray;
_.backgroundBlurriness;
_.backgroundIntensity;
_.backgroundRotation;
_.batch;
_.bentNormalView;
_.billboarding;
_.bitAnd;
_.bitNot;
_.bitOr;
_.bitXor;
_.bitangentGeometry;
_.bitangentLocal;
_.bitangentView;
_.bitangentWorld;
_.bitcast;
_.blendBurn;
_.blendColor;
_.blendDodge;
_.blendOverlay;
_.blendScreen;
_.blur;
_.bool;
_.buffer;
_.bufferAttribute;
_.bumpMap;
_.builtin;
_.builtinAOContext;
_.builtinShadowContext;
_.bvec2;
_.bvec3;
_.bvec4;
_.bypass;
_.cache;
_.call;
_.cameraFar;
_.cameraIndex;
_.cameraNear;
_.cameraNormalMatrix;
const Bn = _.cameraPosition;
_.cameraProjectionMatrix;
_.cameraProjectionMatrixInverse;
const YD = _.cameraViewMatrix;
_.cameraViewport;
_.cameraWorldMatrix;
_.cbrt;
_.cdl;
_.ceil;
_.checker;
_.cineonToneMapping;
const ju = _.clamp;
_.clearcoat;
_.clearcoatNormalView;
_.clearcoatRoughness;
_.clipSpace;
_.code;
_.color;
_.colorSpaceToWorking;
_.colorToDirection;
_.compute;
_.computeKernel;
_.computeSkinning;
_.context;
_.convert;
_.convertColorSpace;
_.convertToTexture;
_.countLeadingZeros;
_.countOneBits;
_.countTrailingZeros;
const KD = _.cos;
_.cosh;
_.cross;
_.cubeTexture;
_.cubeTextureBase;
_.dFdx;
_.dFdy;
_.dashSize;
_.debug;
_.decrement;
_.decrementBefore;
_.defaultBuildStages;
_.defaultShaderStages;
_.defined;
_.degrees;
_.deltaTime;
_.densityFog;
_.densityFogFactor;
_.depth;
_.depthPass;
_.determinant;
_.difference;
_.diffuseColor;
_.directPointLight;
_.directionToColor;
_.directionToFaceDirection;
_.dispersion;
_.distance;
_.div;
const ZD = _.dot;
_.drawIndex;
_.dynamicBufferAttribute;
_.element;
_.emissive;
_.equal;
_.equirectUV;
const Xu = _.exp;
_.exp2;
_.exponentialHeightFogFactor;
_.expression;
_.faceDirection;
_.faceForward;
_.faceforward;
const te = _.float;
_.floatBitsToInt;
_.floatBitsToUint;
_.floor;
_.fog;
const Mr = _.fract;
_.frameGroup;
_.frameId;
_.frontFacing;
_.fwidth;
_.gain;
_.gapSize;
_.getConstNodeType;
_.getCurrentStack;
_.getDirection;
_.getDistanceAttenuation;
_.getGeometryRoughness;
_.getNormalFromDepth;
const mA = _.interleavedGradientNoise;
const QD = _.vogelDiskSample;
_.getParallaxCorrectNormal;
_.getRoughness;
_.getScreenPosition;
_.getShIrradianceAt;
_.getShadowMaterial;
_.getShadowRenderObjectFunction;
_.getTextureIndex;
_.getViewPosition;
_.globalId;
_.glsl;
_.glslFn;
_.grayscale;
_.greaterThan;
_.greaterThanEqual;
const kn = _.hash;
_.highpModelNormalViewMatrix;
_.highpModelViewMatrix;
_.hue;
_.increment;
_.incrementBefore;
_.instance;
const Js = _.instanceIndex;
_.instancedArray;
_.instancedBufferAttribute;
_.instancedDynamicBufferAttribute;
_.instancedMesh;
const Sr = _.int;
_.intBitsToFloat;
_.inverse;
_.inverseSqrt;
_.inversesqrt;
_.invocationLocalIndex;
_.invocationSubgroupIndex;
_.ior;
_.iridescence;
_.iridescenceIOR;
_.iridescenceThickness;
const Bl = _.ivec2;
_.ivec3;
_.ivec4;
_.js;
_.label;
_.length;
_.lengthSq;
_.lessThan;
_.lessThanEqual;
_.lightPosition;
_.lightProjectionUV;
const JD = _.lightShadowMatrix;
_.lightTargetDirection;
_.lightTargetPosition;
_.lightViewPosition;
_.lightingContext;
_.lights;
_.linearDepth;
_.linearToneMapping;
_.localId;
_.log;
_.log2;
_.logarithmicDepthToViewZ;
_.luminance;
_.mat2;
const ez = _.mat3;
_.mat4;
_.matcapUV;
_.materialAO;
_.materialAlphaTest;
_.materialAnisotropy;
_.materialAnisotropyVector;
_.materialAttenuationColor;
_.materialAttenuationDistance;
_.materialClearcoat;
_.materialClearcoatNormal;
_.materialClearcoatRoughness;
_.materialColor;
_.materialDispersion;
_.materialEmissive;
_.materialEnvIntensity;
_.materialEnvRotation;
_.materialIOR;
_.materialIridescence;
_.materialIridescenceIOR;
_.materialIridescenceThickness;
_.materialLightMap;
_.materialLineDashOffset;
_.materialLineDashSize;
_.materialLineGapSize;
_.materialLineScale;
_.materialLineWidth;
_.materialMetalness;
_.materialNormal;
_.materialOpacity;
_.materialPointSize;
_.materialReference;
_.materialReflectivity;
_.materialRefractionRatio;
_.materialRotation;
_.materialRoughness;
_.materialSheen;
_.materialSheenRoughness;
_.materialShininess;
_.materialSpecular;
_.materialSpecularColor;
_.materialSpecularIntensity;
_.materialSpecularStrength;
_.materialThickness;
_.materialTransmission;
const t1 = _.max;
_.maxMipLevel;
_.mediumpModelViewMatrix;
_.metalness;
const tz = _.min;
const _e = _.mix;
_.mixElement;
_.mod;
_.modInt;
_.modelDirection;
_.modelNormalMatrix;
_.modelPosition;
_.modelRadius;
_.modelScale;
_.modelViewMatrix;
_.modelViewPosition;
_.modelViewProjection;
_.modelWorldMatrix;
_.modelWorldMatrixInverse;
_.morphReference;
_.mrt;
_.mul;
_.mx_aastep;
_.mx_add;
_.mx_atan2;
_.mx_cell_noise_float;
_.mx_contrast;
_.mx_divide;
_.mx_fractal_noise_float;
_.mx_fractal_noise_vec2;
_.mx_fractal_noise_vec3;
_.mx_fractal_noise_vec4;
_.mx_frame;
_.mx_heighttonormal;
_.mx_hsvtorgb;
_.mx_ifequal;
_.mx_ifgreater;
_.mx_ifgreatereq;
_.mx_invert;
_.mx_modulo;
_.mx_multiply;
const Co = _.mx_noise_float;
_.mx_noise_vec3;
_.mx_noise_vec4;
_.mx_place2d;
_.mx_power;
_.mx_ramp4;
_.mx_ramplr;
_.mx_ramptb;
_.mx_rgbtohsv;
_.mx_rotate2d;
_.mx_rotate3d;
_.mx_safepower;
_.mx_separate;
_.mx_splitlr;
_.mx_splittb;
_.mx_srgb_texture_to_lin_rec709;
_.mx_subtract;
_.mx_timer;
_.mx_transform_uv;
_.mx_unifiednoise2d;
_.mx_unifiednoise3d;
_.mx_worley_noise_float;
_.mx_worley_noise_vec2;
_.mx_worley_noise_vec3;
_.negate;
_.neutralToneMapping;
_.nodeArray;
_.nodeImmutable;
_.nodeObject;
_.nodeObjectIntent;
_.nodeObjects;
_.nodeProxy;
_.nodeProxyIntent;
_.normalFlat;
_.normalGeometry;
_.normalLocal;
const Mx = _.normalMap;
_.normalView;
_.normalViewGeometry;
const Ko = _.normalWorld;
const sz = _.normalWorldGeometry;
_.normalize;
_.not;
_.notEqual;
_.numWorkgroups;
_.objectDirection;
_.objectGroup;
_.objectPosition;
_.objectRadius;
_.objectScale;
_.objectViewPosition;
_.objectWorldMatrix;
_.OnBeforeObjectUpdate;
_.OnBeforeMaterialUpdate;
_.OnObjectUpdate;
_.OnMaterialUpdate;
_.oneMinus;
_.or;
_.orthographicDepthToViewZ;
_.oscSawtooth;
_.oscSine;
_.oscSquare;
_.oscTriangle;
_.output;
_.outputStruct;
_.overloadingFn;
_.packHalf2x16;
_.packSnorm2x16;
_.packUnorm2x16;
_.parabola;
_.parallaxDirection;
_.parallaxUV;
_.parameter;
_.pass;
_.passTexture;
_.pcurve;
_.perspectiveDepthToViewZ;
_.pmremTexture;
_.pointShadow;
_.pointUV;
_.pointWidth;
_.positionGeometry;
const $i = _.positionLocal;
_.positionPrevious;
_.positionView;
_.positionViewDirection;
const Jt = _.positionWorld;
_.positionWorldDirection;
_.posterize;
_.pow;
_.pow2;
_.pow3;
_.pow4;
_.premultiplyAlpha;
_.property;
_.radians;
_.rand;
_.range;
_.rangeFog;
_.rangeFogFactor;
_.reciprocal;
const eg = _.reference;
_.referenceBuffer;
_.reflect;
_.reflectVector;
_.reflectView;
const nz = _.reflector;
_.refract;
_.refractVector;
_.refractView;
_.reinhardToneMapping;
_.remap;
_.remapClamp;
const tg = _.renderGroup;
_.renderOutput;
_.rendererReference;
_.replaceDefaultUV;
_.rotate;
_.rotateUV;
_.roughness;
_.round;
_.rtt;
_.sRGBTransferEOTF;
_.sRGBTransferOETF;
_.sample;
_.sampler;
_.samplerComparison;
_.saturate;
_.saturation;
_.screen;
const gA = _.screenCoordinate;
_.screenDPR;
_.screenSize;
_.screenUV;
_.select;
_.setCurrentStack;
_.setName;
_.shaderStages;
_.shadow;
_.shadowPositionWorld;
_.shapeCircle;
_.sharedUniformGroup;
_.sheen;
_.sheenRoughness;
_.shiftLeft;
_.shiftRight;
_.shininess;
_.sign;
const Vt = _.sin;
_.sinh;
_.sinc;
_.skinning;
const be = _.smoothstep;
_.smoothstepElement;
_.specularColor;
_.specularF90;
_.spherizeUV;
_.split;
_.spritesheetUV;
const Yu = _.sqrt;
_.stack;
const Ku = _.step;
_.stepElement;
_.storage;
_.storageBarrier;
_.storageTexture;
_.string;
_.struct;
_.sub;
_.subgroupAdd;
_.subgroupAll;
_.subgroupAnd;
_.subgroupAny;
_.subgroupBallot;
_.subgroupBroadcast;
_.subgroupBroadcastFirst;
_.subBuild;
_.subgroupElect;
_.subgroupExclusiveAdd;
_.subgroupExclusiveMul;
_.subgroupInclusiveAdd;
_.subgroupInclusiveMul;
_.subgroupIndex;
_.subgroupMax;
_.subgroupMin;
_.subgroupMul;
_.subgroupOr;
_.subgroupShuffle;
_.subgroupShuffleDown;
_.subgroupShuffleUp;
_.subgroupShuffleXor;
_.subgroupSize;
_.subgroupXor;
_.tan;
_.tanh;
_.tangentGeometry;
_.tangentLocal;
_.tangentView;
_.tangentWorld;
const mt = _.texture;
_.texture3D;
_.textureBarrier;
_.textureBicubic;
_.textureBicubicLevel;
_.textureCubeUV;
_.textureLoad;
_.textureSize;
_.textureLevel;
const hh = _.textureStore;
_.thickness;
_.time;
_.toneMapping;
_.toneMappingExposure;
_.toonOutlinePass;
_.transformDirection;
_.transformNormal;
const P0 = _.transformNormalToView;
_.transformedClearcoatNormalView;
_.transformedNormalView;
_.transformedNormalWorld;
_.transmission;
_.transpose;
_.triNoise3D;
_.triplanarTexture;
_.triplanarTextures;
_.trunc;
const Fl = _.uint;
_.uintBitsToFloat;
const Mt = _.uniform;
_.uniformArray;
_.uniformCubeTexture;
_.uniformGroup;
_.uniformFlow;
_.uniformTexture;
_.unpackHalf2x16;
_.unpackSnorm2x16;
_.unpackUnorm2x16;
_.unpremultiplyAlpha;
_.userData;
const jt = _.uv;
_.uvec2;
_.uvec3;
_.uvec4;
const ta = _.varying;
_.varyingProperty;
const fe = _.vec2;
const se = _.vec3;
const Wi = _.vec4;
_.vectorComponents;
_.velocity;
_.vertexColor;
_.vertexIndex;
_.vertexStage;
_.vibrance;
_.viewZToLogarithmicDepth;
_.viewZToOrthographicDepth;
_.viewZToPerspectiveDepth;
_.viewZToReversedOrthographicDepth;
_.viewZToReversedPerspectiveDepth;
_.viewport;
_.viewportCoordinate;
_.viewportDepthTexture;
_.viewportLinearDepth;
_.viewportMipTexture;
_.viewportOpaqueMipTexture;
_.viewportResolution;
_.viewportSafeUV;
_.viewportSharedTexture;
_.viewportSize;
_.viewportTexture;
_.viewportUV;
_.wgsl;
_.wgslFn;
_.workgroupArray;
_.workgroupBarrier;
_.workgroupId;
_.workingToColorSpace;
_.xor;
const zw = new Ws();
const zd = new A();
const Ud = new A();
const Eo = new A();
const Bo = new we();
const bz = new A(0, 1, 0);
const wz = new A(1, 0, 0);
const Vn = new A();
const bu = new A();
const Vd = new A();
const Ei = new A();
const ii = new A();
const ig = new A();
new we();
const Tz = new A(0, -1, 0);
const bs = new we();
const Ca = new we();
const $d = new we();
const $w = new we();
const Ww = new we();
const Fo = new we();
const Xr = new Uint8Array(512);
const Cu = new Float32Array(256);
const Eu = new Float32Array(256);
{
  let o = 1337;
  const e = () => {
    o |= 0, o = o + 1831565813 | 0;
    let s = Math.imul(o ^ o >>> 15, 1 | o);
    return s = s + Math.imul(s ^ s >>> 7, 61 | s) ^ s, ((s ^ s >>> 14) >>> 0) / 4294967296;
  }, t = new Uint8Array(256);
  for (let s = 0; s < 256; s++) t[s] = s;
  for (let s = 255; s > 0; s--) {
    const n = e() * (s + 1) | 0, i = t[s];
    t[s] = t[n], t[n] = i;
  }
  for (let s = 0; s < 512; s++) Xr[s] = t[s & 255];
  for (let s = 0; s < 256; s++) {
    const n = s / 256 * Math.PI * 2;
    Cu[s] = Math.cos(n), Eu[s] = Math.sin(n);
  }
}
const Xw = Math.cos(0.35 - Math.PI / 2);
const Yw = Math.sin(0.35 - Math.PI / 2);
const Lz = new A(0, 1, 0);
const Pz = new A(1, 0, 0);
const Iz = new A(1, 1, 1);
const jd = new A();
const Xd = new A();
const Pf = new we();
const Kw = new gt();
const Zw = new gt();
const Qw = new gt();
const Jw = new A();
const Uz = new A(0, 1, 0);
const Oz = new A(1, 0, 0);
const _u = new A();
const Ha = new we();
const Yd = new A();
const Kd = new A();
const $z = new A(1, 1, 1);
const e2 = new gt();
const t2 = new gt();
const Oc = new gt();
const Zd = new gt();
const Qd = new A();
const a1 = new A(0, 0, 1);
const s2 = new A(1, 0, 0);
const SA = Mt(new A());
const c2 = new we();
const Jd = new A();
const l2 = new we();
const eU = 0.5 * 0.5;
const tU = Math.cos(0.5 * Math.PI / 180);
const l1 = {};
function Fs(o) {
  return l1[o.id] = o, o;
}
Fs({
  id: "lodgepole_pine",
  name: "Lodgepole Pine",
  kind: "conifer",
  height: [20, 30],
  trunkRadiusK: 0.014,
  crown: "column",
  asym: 0.15,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 8e-3,
      gravitropism: 0.06,
      droop: 0,
      tipCurl: 0,
      taper: 1.15
    },
    {
      density: 3.5,
      whorl: 4,
      childStart: 0.3,
      childEnd: 0.985,
      angleBase: 1.72,
      angleTip: 0.75,
      lenRatio: 0.17,
      lenJitter: 0.3,
      radRatio: 0.3,
      segs: 5,
      wander: 0.05,
      gravitropism: 0,
      droop: 0.25,
      tipCurl: 0.35,
      taper: 1
    },
    {
      density: 5,
      whorl: 0,
      childStart: 0.1,
      childEnd: 1,
      angleBase: 0.95,
      angleTip: 0.6,
      lenRatio: 0.3,
      lenJitter: 0.4,
      radRatio: 0.45,
      segs: 3,
      wander: 0.1,
      gravitropism: 0.03,
      droop: 0.15,
      tipCurl: 0.18,
      taper: 0.85,
      planar: 0.6
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.13,
    tStart: 0.05,
    scale: [0.2, 0.32],
    tilt: 0.55,
    cluster: [1, 1],
    planarLeaves: true,
    normalBend: 0.6,
    blade: {
      len: 0.07,
      width: 0.014,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 80,
      brush: 0.5
    },
    card: { mode: "cross", sizeK: 2.2, bend: 0.4 }
  },
  flare: { amp: 0.3, height: 0.8, lobes: 4 },
  bark: { base: [0.3, 0.19, 0.1], top: [0.42, 0.3, 0.18] },
  barkRecipe: {
    plates: [7, 9],
    warp: 0.35,
    fissureW: 0.42,
    fissureDepth: 1,
    plateRound: 0.55,
    micro: 0.22,
    vertCrack: 0.1,
    lenticels: 0,
    deep: [0.05, 0.027, 0.016],
    high: [0.3, 0.155, 0.075],
    mottle: 0.35,
    roughBase: 0.88,
    roughVar: 0.1,
    normalK: 3,
    uRep: 4
  },
  color: [0.22, 0.3, 0.1],
  autumn: [0.86, 0.42, 0.06],
  hueVar: 0.15,
  evergreen: true,
  needleDrop: 0.4,
  brokenTop: 0,
  stubChance: 0.03
});
Fs({
  id: "quaking_aspen",
  name: "Quaking Aspen",
  kind: "broadleaf",
  height: [12, 18],
  trunkRadiusK: 0.013,
  crown: "column",
  asym: 0.12,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 12,
      wander: 0.015,
      gravitropism: 0.09,
      droop: 0,
      tipCurl: 0,
      taper: 0.95
    },
    {
      density: 2.6,
      whorl: 0,
      childStart: 0.42,
      childEnd: 0.98,
      angleBase: 1.15,
      angleTip: 0.45,
      lenRatio: 0.2,
      lenJitter: 0.35,
      radRatio: 0.32,
      segs: 5,
      wander: 0.07,
      gravitropism: 0.06,
      droop: 0.08,
      tipCurl: 0.12,
      taper: 0.9
    },
    {
      density: 3,
      whorl: 0,
      childStart: 0.08,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.38,
      lenJitter: 0.45,
      radRatio: 0.5,
      segs: 2,
      wander: 0.14,
      gravitropism: 0.02,
      droop: 0.2,
      tipCurl: 0.05,
      taper: 0.8
    },
    {
      density: 8,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.8,
      angleTip: 0.5,
      lenRatio: 0.4,
      lenJitter: 0.45,
      radRatio: 0.55,
      segs: 2,
      wander: 0.15,
      gravitropism: 0,
      droop: 0.25,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.5
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.11,
    tStart: 0.05,
    scale: [0.16, 0.24],
    tilt: 0.9,
    cluster: [3, 5],
    planarLeaves: true,
    normalBend: 0.72,
    blade: {
      len: 0.7,
      width: 0.64,
      shapePow: 1.6,
      fold: 0.15,
      curl: 0.3,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.9 }
  },
  flare: { amp: 0.15, height: 0.5, lobes: 3 },
  bark: { base: [0.82, 0.81, 0.76], top: [0.95, 0.96, 0.92] },
  barkRecipe: {
    plates: [4, 3],
    warp: 0.3,
    fissureW: 0.9,
    fissureDepth: 0.06,
    plateRound: 0.05,
    micro: 0.1,
    vertCrack: 0,
    lenticels: 1,
    deep: [0.46, 0.44, 0.42],
    high: [0.8, 0.79, 0.76],
    mottle: 0.22,
    roughBase: 0.62,
    roughVar: 0.18,
    normalK: 0.7,
    uRep: 3
  },
  color: [0.3, 0.44, 0.12],
  autumn: [0.86, 0.75, 0.34],
  hueVar: 0.12,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.01
});
Fs({
  id: "engelmann_spruce",
  name: "Engelmann Spruce",
  kind: "conifer",
  height: [20, 30],
  trunkRadiusK: 0.017,
  crown: "cone",
  clearTrunk: 3.3,
  asym: 0.18,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 0.01,
      gravitropism: 0.05,
      droop: 0,
      tipCurl: 0,
      taper: 1.05
    },
    {
      density: 6,
      whorl: 4,
      childStart: 0.06,
      childEnd: 0.99,
      angleBase: 1.75,
      angleTip: 0.6,
      lenRatio: 0.2,
      lenJitter: 0.2,
      radRatio: 0.32,
      segs: 6,
      wander: 0.05,
      gravitropism: -0.02,
      droop: 0.3,
      tipCurl: 0.25,
      taper: 1
    },
    {
      density: 6.5,
      whorl: 0,
      childStart: 0.1,
      childEnd: 0.98,
      angleBase: 1,
      angleTip: 0.75,
      lenRatio: 0.25,
      lenJitter: 0.35,
      radRatio: 0.4,
      segs: 3,
      wander: 0.07,
      gravitropism: -0.05,
      droop: 0.4,
      tipCurl: 0.1,
      taper: 0.9,
      planar: 1
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.13,
    tStart: 0.05,
    scale: [0.26, 0.38],
    tilt: 0.5,
    cluster: [1, 1],
    planarLeaves: true,
    normalBend: 0.62,
    blade: {
      len: 0.05,
      width: 0.011,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 80,
      brush: 0
    },
    card: { mode: "lying", sizeK: 2.6, bend: 0.5 }
  },
  flare: { amp: 0.4, height: 0.9, lobes: 5 },
  bark: { base: [0.26, 0.22, 0.18], top: [0.38, 0.33, 0.28] },
  barkRecipe: {
    plates: [16, 4],
    warp: 0.5,
    fissureW: 0.34,
    fissureDepth: 0.85,
    plateRound: 0.25,
    micro: 0.3,
    vertCrack: 0.55,
    lenticels: 0,
    deep: [0.045, 0.032, 0.026],
    high: [0.21, 0.155, 0.115],
    mottle: 0.25,
    roughBase: 0.92,
    roughVar: 0.07,
    normalK: 2.6,
    uRep: 5
  },
  color: [0.16, 0.26, 0.22],
  autumn: [0.5, 0.56, 0.36],
  hueVar: 0.14,
  evergreen: true,
  needleDrop: 0.1,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "subalpine_fir",
  name: "Subalpine Fir",
  kind: "conifer",
  height: [15, 25],
  trunkRadiusK: 0.016,
  crown: "cone",
  clearTrunk: 2.2,
  asym: 0.12,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 8e-3,
      gravitropism: 0.06,
      droop: 0,
      tipCurl: 0,
      taper: 1
    },
    {
      density: 6.5,
      whorl: 4,
      childStart: 0.05,
      childEnd: 0.99,
      angleBase: 1.35,
      angleTip: 0.45,
      lenRatio: 0.14,
      lenJitter: 0.2,
      radRatio: 0.3,
      segs: 5,
      wander: 0.04,
      gravitropism: 0.05,
      droop: 0.1,
      tipCurl: 0.35,
      taper: 1
    },
    {
      density: 7,
      whorl: 0,
      childStart: 0.1,
      childEnd: 0.98,
      angleBase: 0.9,
      angleTip: 0.6,
      lenRatio: 0.22,
      lenJitter: 0.3,
      radRatio: 0.4,
      segs: 3,
      wander: 0.06,
      gravitropism: 0.02,
      droop: 0.2,
      tipCurl: 0.15,
      taper: 0.9,
      planar: 1
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.12,
    tStart: 0.05,
    scale: [0.2, 0.3],
    tilt: 0.45,
    cluster: [1, 1],
    planarLeaves: true,
    normalBend: 0.66,
    blade: {
      len: 0.045,
      width: 0.011,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 70,
      brush: 0
    },
    card: { mode: "lying", sizeK: 2.6, bend: 0.5 }
  },
  flare: { amp: 0.35, height: 0.8, lobes: 4 },
  bark: { base: [0.34, 0.33, 0.3], top: [0.46, 0.45, 0.42] },
  barkRecipe: {
    plates: [14, 4],
    warp: 0.5,
    fissureW: 0.4,
    fissureDepth: 0.6,
    plateRound: 0.25,
    micro: 0.25,
    vertCrack: 0.4,
    lenticels: 0,
    deep: [0.06, 0.055, 0.05],
    high: [0.28, 0.26, 0.24],
    mottle: 0.25,
    roughBase: 0.9,
    roughVar: 0.07,
    normalK: 2.2,
    uRep: 5
  },
  color: [0.12, 0.22, 0.2],
  autumn: [0.42, 0.49, 0.32],
  hueVar: 0.12,
  evergreen: true,
  needleDrop: 0.1,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "douglas_fir",
  name: "Douglas Fir",
  kind: "conifer",
  height: [20, 35],
  trunkRadiusK: 0.024,
  crown: "cone",
  asym: 0.35,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 0.02,
      gravitropism: 0.04,
      droop: 0,
      tipCurl: 0,
      taper: 0.9
    },
    {
      density: 4,
      whorl: 5,
      childStart: 0.1,
      childEnd: 0.98,
      angleBase: 1.7,
      angleTip: 0.65,
      lenRatio: 0.28,
      lenJitter: 0.3,
      radRatio: 0.34,
      segs: 7,
      wander: 0.08,
      gravitropism: -0.03,
      droop: 0.5,
      tipCurl: 0.4,
      taper: 0.95
    },
    {
      density: 5.5,
      whorl: 0,
      childStart: 0.1,
      childEnd: 1,
      angleBase: 1,
      angleTip: 0.7,
      lenRatio: 0.3,
      lenJitter: 0.4,
      radRatio: 0.45,
      segs: 4,
      wander: 0.1,
      gravitropism: -0.02,
      droop: 0.35,
      tipCurl: 0.2,
      taper: 0.9,
      planar: 0.4
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.12,
    tStart: 0.05,
    scale: [0.28, 0.42],
    tilt: 0.6,
    cluster: [1, 1],
    planarLeaves: false,
    normalBend: 0.58,
    blade: {
      len: 0.06,
      width: 0.012,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 85,
      brush: 0.15
    },
    card: { mode: "lying", sizeK: 2.4, bend: 0.6 }
  },
  flare: { amp: 0.55, height: 1.4, lobes: 6 },
  bark: { base: [0.18, 0.12, 0.08], top: [0.32, 0.22, 0.14] },
  barkRecipe: {
    plates: [6, 8],
    warp: 0.4,
    fissureW: 0.42,
    fissureDepth: 1,
    plateRound: 0.5,
    micro: 0.25,
    vertCrack: 0.4,
    lenticels: 0,
    deep: [0.05, 0.028, 0.017],
    high: [0.28, 0.15, 0.08],
    mottle: 0.3,
    roughBase: 0.9,
    roughVar: 0.08,
    normalK: 3.2,
    uRep: 4
  },
  color: [0.17, 0.27, 0.18],
  autumn: [0.85, 0.41, 0.06],
  hueVar: 0.16,
  evergreen: true,
  needleDrop: 0.35,
  brokenTop: 0,
  stubChance: 0.04
});
Fs({
  id: "whitebark_pine",
  name: "Whitebark Pine",
  kind: "conifer",
  height: [8, 15],
  trunkRadiusK: 0.022,
  crown: "irregular",
  asym: 0.3,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 10,
      wander: 0.12,
      gravitropism: 0.03,
      droop: 0,
      tipCurl: 0,
      taper: 0.85
    },
    {
      density: 2.6,
      whorl: 3,
      childStart: 0.25,
      childEnd: 0.98,
      angleBase: 1.2,
      angleTip: 0.6,
      lenRatio: 0.35,
      lenJitter: 0.4,
      radRatio: 0.4,
      segs: 6,
      wander: 0.18,
      gravitropism: 0.08,
      droop: 0.15,
      tipCurl: 0.3,
      taper: 0.8
    },
    {
      density: 3.5,
      whorl: 0,
      childStart: 0.3,
      childEnd: 1,
      angleBase: 0.8,
      angleTip: 0.5,
      lenRatio: 0.4,
      lenJitter: 0.45,
      radRatio: 0.5,
      segs: 3,
      wander: 0.2,
      gravitropism: 0.1,
      droop: 0.1,
      tipCurl: 0.2,
      taper: 0.8
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.14,
    tStart: 0.2,
    scale: [0.3, 0.45],
    tilt: 0.5,
    cluster: [1, 1],
    planarLeaves: false,
    normalBend: 0.6,
    blade: {
      len: 0.085,
      width: 0.015,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 100,
      brush: 1
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.4 }
  },
  flare: { amp: 0.45, height: 0.7, lobes: 4 },
  bark: { base: [0.42, 0.41, 0.38], top: [0.58, 0.57, 0.53] },
  barkRecipe: {
    plates: [7, 9],
    warp: 0.35,
    fissureW: 0.42,
    fissureDepth: 0.9,
    plateRound: 0.5,
    micro: 0.22,
    vertCrack: 0.15,
    lenticels: 0,
    deep: [0.09, 0.085, 0.075],
    high: [0.34, 0.31, 0.27],
    mottle: 0.3,
    roughBase: 0.88,
    roughVar: 0.1,
    normalK: 2.8,
    uRep: 4
  },
  color: [0.24, 0.32, 0.12],
  autumn: null,
  hueVar: 0.14,
  evergreen: true,
  needleDrop: 0.4,
  brokenTop: 0,
  stubChance: 0.1
});
Fs({
  id: "limber_pine",
  name: "Limber Pine",
  kind: "conifer",
  height: [8, 14],
  trunkRadiusK: 0.028,
  crown: "dome",
  asym: 0.4,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 8,
      wander: 0.1,
      gravitropism: 0.02,
      droop: 0,
      tipCurl: 0,
      taper: 0.8
    },
    {
      density: 3,
      whorl: 3,
      childStart: 0.12,
      childEnd: 0.95,
      angleBase: 1.15,
      angleTip: 0.5,
      lenRatio: 0.45,
      lenJitter: 0.4,
      radRatio: 0.45,
      segs: 7,
      wander: 0.14,
      gravitropism: 0.12,
      droop: 0.2,
      tipCurl: 0.35,
      taper: 0.75
    },
    {
      density: 3.2,
      whorl: 0,
      childStart: 0.35,
      childEnd: 1,
      angleBase: 0.75,
      angleTip: 0.5,
      lenRatio: 0.45,
      lenJitter: 0.4,
      radRatio: 0.5,
      segs: 3,
      wander: 0.15,
      gravitropism: 0.1,
      droop: 0.1,
      tipCurl: 0.2,
      taper: 0.8
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.13,
    tStart: 0.1,
    scale: [0.28, 0.42],
    tilt: 0.5,
    cluster: [1, 1],
    planarLeaves: false,
    normalBend: 0.62,
    blade: {
      len: 0.09,
      width: 0.015,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 100,
      brush: 1
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.5 }
  },
  flare: { amp: 0.4, height: 0.6, lobes: 4 },
  bark: { base: [0.3, 0.22, 0.15], top: [0.45, 0.38, 0.3] },
  barkRecipe: {
    plates: [7, 9],
    warp: 0.35,
    fissureW: 0.42,
    fissureDepth: 1,
    plateRound: 0.55,
    micro: 0.22,
    vertCrack: 0.1,
    lenticels: 0,
    deep: [0.05, 0.027, 0.016],
    high: [0.3, 0.155, 0.075],
    mottle: 0.35,
    roughBase: 0.88,
    roughVar: 0.1,
    normalK: 3,
    uRep: 4
  },
  color: [0.22, 0.31, 0.11],
  autumn: null,
  hueVar: 0.15,
  evergreen: true,
  needleDrop: 0.4,
  brokenTop: 0,
  stubChance: 0.06
});
Fs({
  id: "rm_juniper",
  name: "Rocky Mountain Juniper",
  kind: "conifer",
  height: [5, 10],
  trunkRadiusK: 0.035,
  crown: "irregular",
  asym: 0.35,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 9,
      wander: 0.18,
      gravitropism: 0.04,
      droop: 0,
      tipCurl: 0,
      taper: 0.75
    },
    {
      density: 2.8,
      whorl: 0,
      childStart: 0.15,
      childEnd: 0.98,
      angleBase: 1.3,
      angleTip: 0.55,
      lenRatio: 0.4,
      lenJitter: 0.5,
      radRatio: 0.42,
      segs: 6,
      wander: 0.22,
      gravitropism: 0.05,
      droop: 0.25,
      tipCurl: 0.2,
      taper: 0.8
    },
    {
      density: 6,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.6,
      lenRatio: 0.35,
      lenJitter: 0.5,
      radRatio: 0.5,
      segs: 3,
      wander: 0.25,
      gravitropism: 0,
      droop: 0.3,
      tipCurl: 0.1,
      taper: 0.8,
      planar: 0.3
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.08,
    tStart: 0.05,
    scale: [0.1, 0.16],
    tilt: 0.5,
    cluster: [1, 1],
    planarLeaves: false,
    normalBend: 0.68,
    blade: {
      len: 0.025,
      width: 0.02,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 120,
      brush: 1
    },
    card: { mode: "cross", sizeK: 2.2, bend: 0.5 }
  },
  flare: { amp: 0.5, height: 0.6, lobes: 5 },
  bark: { base: [0.32, 0.19, 0.12], top: [0.45, 0.3, 0.2] },
  barkRecipe: {
    plates: [16, 4],
    warp: 0.5,
    fissureW: 0.34,
    fissureDepth: 0.8,
    plateRound: 0.25,
    micro: 0.3,
    vertCrack: 0.6,
    lenticels: 0,
    deep: [0.06, 0.038, 0.028],
    high: [0.24, 0.15, 0.1],
    mottle: 0.25,
    roughBase: 0.92,
    roughVar: 0.07,
    normalK: 2.6,
    uRep: 5
  },
  color: [0.22, 0.28, 0.2],
  autumn: [0.46, 0.52, 0.33],
  hueVar: 0.14,
  evergreen: true,
  winterBronze: [0.45, 0.3, 0.18],
  brokenTop: 0,
  stubChance: 0.08
});
Fs({
  id: "snag",
  name: "Snag",
  kind: "dead",
  height: [8, 20],
  trunkRadiusK: 0.02,
  crown: "irregular",
  asym: 0.2,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 10,
      wander: 0.03,
      gravitropism: 0.02,
      droop: 0,
      tipCurl: 0,
      taper: 0.9
    },
    {
      density: 2,
      whorl: 3,
      childStart: 0.2,
      childEnd: 0.95,
      angleBase: 1.5,
      angleTip: 0.7,
      lenRatio: 0.3,
      lenJitter: 0.5,
      radRatio: 0.35,
      segs: 4,
      wander: 0.1,
      gravitropism: -0.02,
      droop: 0.4,
      tipCurl: 0.05,
      taper: 1.1
    }
  ],
  foliage: null,
  flare: { amp: 0.35, height: 0.8, lobes: 4 },
  bark: { base: [0.4, 0.37, 0.33], top: [0.52, 0.5, 0.46] },
  barkRecipe: {
    plates: [11, 2],
    warp: 0.4,
    fissureW: 0.3,
    fissureDepth: 0.7,
    plateRound: 0.15,
    micro: 0.26,
    vertCrack: 0.8,
    lenticels: 0,
    deep: [0.07, 0.065, 0.06],
    high: [0.26, 0.25, 0.23],
    mottle: 0.2,
    roughBase: 0.9,
    roughVar: 0.06,
    normalK: 2.2,
    uRep: 4
  },
  color: [0.4, 0.38, 0.34],
  autumn: null,
  hueVar: 0.1,
  evergreen: true,
  brokenTop: 0.55,
  stubChance: 0.45
});
Fs({
  id: "spruce",
  name: "Spruce",
  kind: "conifer",
  height: [19, 27],
  trunkRadiusK: 0.017,
  crown: "cone",
  clearTrunk: 2,
  asym: 0.22,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 16,
      wander: 0.015,
      gravitropism: 0.05,
      droop: 0,
      tipCurl: 0,
      taper: 1
    },
    {
      density: 5,
      whorl: 4,
      childStart: 0.09,
      childEnd: 0.985,
      angleBase: 1.78,
      angleTip: 0.55,
      lenRatio: 0.19,
      lenJitter: 0.2,
      radRatio: 0.32,
      segs: 6,
      wander: 0.06,
      gravitropism: -0.03,
      droop: 0.3,
      tipCurl: 0.28,
      taper: 1.05
    },
    {
      density: 5.5,
      whorl: 0,
      childStart: 0.12,
      childEnd: 0.98,
      angleBase: 1.05,
      angleTip: 0.8,
      lenRatio: 0.24,
      lenJitter: 0.35,
      radRatio: 0.4,
      segs: 3,
      wander: 0.08,
      gravitropism: -0.05,
      droop: 0.45,
      tipCurl: 0.12,
      taper: 0.9,
      planar: 1
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 2,
    spacing: 0.16,
    tStart: 0.05,
    scale: [0.22, 0.35],
    tilt: 0.5,
    cluster: [1, 1],
    planarLeaves: true,
    normalBend: 0.62,
    blade: {
      len: 0.1,
      width: 0.024,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 30,
      brush: 0
    },
    card: { mode: "lying", sizeK: 2.6, bend: 0 }
  },
  flare: { amp: 0.5, height: 1, lobes: 5 },
  bark: { base: [0.26, 0.22, 0.18], top: [0.38, 0.33, 0.28] },
  barkRecipe: {
    plates: [16, 4],
    warp: 0.5,
    fissureW: 0.34,
    fissureDepth: 0.85,
    plateRound: 0.25,
    micro: 0.3,
    vertCrack: 0.55,
    lenticels: 0,
    deep: [0.045, 0.032, 0.026],
    high: [0.21, 0.155, 0.115],
    mottle: 0.25,
    roughBase: 0.92,
    roughVar: 0.07,
    normalK: 2.6,
    uRep: 5
  },
  color: [0.14, 0.3, 0.15],
  autumn: null,
  hueVar: 0.24,
  evergreen: true,
  needleDrop: 0.1,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "pine",
  name: "Pine",
  kind: "conifer",
  height: [12, 19],
  trunkRadiusK: 0.021,
  crown: "dome",
  asym: 0.34,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 12,
      wander: 0.06,
      gravitropism: 0.03,
      droop: 0,
      tipCurl: 0,
      taper: 0.92
    },
    {
      density: 1.8,
      whorl: 3,
      childStart: 0.42,
      childEnd: 0.97,
      angleBase: 1.5,
      angleTip: 0.55,
      lenRatio: 0.45,
      lenJitter: 0.32,
      radRatio: 0.4,
      segs: 8,
      wander: 0.14,
      gravitropism: 0.08,
      droop: 0.3,
      tipCurl: 0.32,
      taper: 0.85
    },
    {
      density: 2.6,
      whorl: 0,
      childStart: 0.35,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.55,
      lenRatio: 0.32,
      lenJitter: 0.34,
      radRatio: 0.45,
      segs: 4,
      wander: 0.13,
      gravitropism: 0.06,
      droop: 0.16,
      tipCurl: 0.22,
      taper: 0.85
    },
    {
      density: 4.2,
      whorl: 0,
      childStart: 0.4,
      childEnd: 1,
      angleBase: 0.8,
      angleTip: 0.5,
      lenRatio: 0.4,
      lenJitter: 0.4,
      radRatio: 0.5,
      segs: 2,
      wander: 0.15,
      gravitropism: 0.1,
      droop: 0.1,
      tipCurl: 0.15,
      taper: 0.8
    }
  ],
  foliage: {
    type: "needles",
    anchorLevel: 3,
    spacing: 0.11,
    tStart: 0.3,
    scale: [0.26, 0.42],
    tilt: 0.55,
    cluster: [1, 1],
    planarLeaves: false,
    normalBend: 0.66,
    blade: {
      len: 0.21,
      width: 0.018,
      shapePow: 1,
      fold: 0,
      curl: 0,
      needleCount: 88,
      brush: 1
    },
    card: { mode: "cross", sizeK: 2.2, bend: 0 }
  },
  flare: { amp: 0.42, height: 0.8, lobes: 4 },
  bark: { base: [0.3, 0.19, 0.1], top: [0.42, 0.3, 0.18] },
  barkRecipe: {
    plates: [7, 9],
    warp: 0.35,
    fissureW: 0.42,
    fissureDepth: 1,
    plateRound: 0.55,
    micro: 0.22,
    vertCrack: 0.1,
    lenticels: 0,
    deep: [0.05, 0.027, 0.016],
    high: [0.3, 0.155, 0.075],
    mottle: 0.35,
    roughBase: 0.88,
    roughVar: 0.1,
    normalK: 3,
    uRep: 4
  },
  color: [0.12, 0.28, 0.14],
  autumn: null,
  hueVar: 0.22,
  evergreen: true,
  needleDrop: 0.4,
  brokenTop: 0,
  stubChance: 0.04
});
Fs({
  id: "beech",
  name: "Beech",
  kind: "broadleaf",
  height: [13, 20],
  trunkRadiusK: 0.024,
  crown: "ellipsoid",
  asym: 0.3,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 9,
      wander: 0.05,
      gravitropism: 0.04,
      droop: 0,
      tipCurl: 0,
      taper: 1.25
    },
    {
      density: 1.5,
      whorl: 0,
      childStart: 0.32,
      childEnd: 0.94,
      angleBase: 1.05,
      angleTip: 0.5,
      lenRatio: 0.56,
      lenJitter: 0.26,
      radRatio: 0.5,
      segs: 8,
      wander: 0.1,
      gravitropism: 0.085,
      droop: 0.22,
      tipCurl: 0.12,
      taper: 0.95
    },
    {
      density: 2.3,
      whorl: 0,
      childStart: 0.25,
      childEnd: 0.97,
      angleBase: 0.92,
      angleTip: 0.55,
      lenRatio: 0.46,
      lenJitter: 0.3,
      radRatio: 0.52,
      segs: 5,
      wander: 0.13,
      gravitropism: 0.05,
      droop: 0.3,
      tipCurl: 0.08,
      taper: 0.9
    },
    {
      density: 8,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.6,
      lenRatio: 0.28,
      lenJitter: 0.35,
      radRatio: 0.55,
      segs: 3,
      wander: 0.1,
      gravitropism: -0.02,
      droop: 0.15,
      tipCurl: 0.04,
      taper: 0.85,
      planar: 1
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.13,
    tStart: 0.1,
    scale: [0.16, 0.24],
    tilt: 1,
    cluster: [2, 3],
    planarLeaves: true,
    normalBend: 0.7,
    blade: {
      len: 1,
      width: 0.42,
      shapePow: 1.15,
      fold: 0.32,
      curl: 0.22,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.3, bend: 0 }
  },
  flare: { amp: 0.55, height: 1.2, lobes: 6 },
  bark: { base: [0.9, 0.88, 0.83], top: [1, 0.97, 0.92] },
  barkRecipe: {
    plates: [5, 5],
    warp: 0.6,
    fissureW: 0.85,
    fissureDepth: 0.12,
    plateRound: 0.1,
    micro: 0.12,
    vertCrack: 0,
    lenticels: 0,
    deep: [0.16, 0.15, 0.135],
    high: [0.3, 0.285, 0.25],
    mottle: 0.5,
    roughBase: 0.78,
    roughVar: 0.08,
    normalK: 0.9,
    uRep: 4
  },
  color: [0.18, 0.44, 0.11],
  autumn: [0.85, 0.45, 0.06],
  hueVar: 0.3,
  evergreen: false,
  marcescent: true,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "birch",
  name: "Birch",
  kind: "broadleaf",
  height: [9, 15],
  trunkRadiusK: 0.015,
  crown: "column",
  asym: 0.26,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 11,
      wander: 0.05,
      gravitropism: 0.045,
      droop: 0,
      tipCurl: 0,
      taper: 1.1
    },
    {
      density: 2.2,
      whorl: 0,
      childStart: 0.3,
      childEnd: 0.96,
      angleBase: 0.95,
      angleTip: 0.45,
      lenRatio: 0.4,
      lenJitter: 0.3,
      radRatio: 0.42,
      segs: 7,
      wander: 0.11,
      gravitropism: 0.02,
      droop: 0.4,
      tipCurl: -0.04,
      taper: 0.95
    },
    {
      density: 3.8,
      whorl: 0,
      childStart: 0.3,
      childEnd: 1,
      angleBase: 0.8,
      angleTip: 0.5,
      lenRatio: 0.42,
      lenJitter: 0.34,
      radRatio: 0.5,
      segs: 4,
      wander: 0.14,
      gravitropism: -0.1,
      droop: 0.5,
      tipCurl: -0.05,
      taper: 0.9
    },
    {
      density: 6,
      whorl: 0,
      childStart: 0.3,
      childEnd: 1,
      angleBase: 0.7,
      angleTip: 0.45,
      lenRatio: 0.35,
      lenJitter: 0.4,
      radRatio: 0.5,
      segs: 3,
      wander: 0.12,
      gravitropism: -0.3,
      droop: 0.7,
      tipCurl: -0.05,
      taper: 0.85,
      planar: 0.5
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.11,
    tStart: 0.15,
    scale: [0.1, 0.16],
    tilt: 0.9,
    cluster: [2, 3],
    planarLeaves: true,
    normalBend: 0.66,
    blade: {
      len: 1,
      width: 0.55,
      shapePow: 1.4,
      fold: 0.22,
      curl: 0.3,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.3, bend: 0 }
  },
  flare: { amp: 0.32, height: 0.7, lobes: 4 },
  bark: { base: [0.82, 0.81, 0.76], top: [0.95, 0.96, 0.92] },
  barkRecipe: {
    plates: [4, 3],
    warp: 0.3,
    fissureW: 0.9,
    fissureDepth: 0.06,
    plateRound: 0.05,
    micro: 0.1,
    vertCrack: 0,
    lenticels: 1,
    deep: [0.46, 0.44, 0.42],
    high: [0.8, 0.79, 0.76],
    mottle: 0.22,
    roughBase: 0.62,
    roughVar: 0.18,
    normalK: 0.7,
    uRep: 3
  },
  color: [0.22, 0.45, 0.09],
  autumn: [0.95, 0.75, 0.08],
  hueVar: 0.34,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.03
});
Fs({
  id: "karst",
  name: "Karst Gnarl",
  kind: "broadleaf",
  height: [3.5, 6.5],
  trunkRadiusK: 0.045,
  crown: "irregular",
  clearTrunk: 0.8,
  asym: 0.5,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 9,
      wander: 0.34,
      gravitropism: -0.05,
      droop: 0,
      tipCurl: 0.1,
      taper: 0.8
    },
    {
      density: 2.6,
      whorl: 0,
      childStart: 0.15,
      childEnd: 0.95,
      angleBase: 1.35,
      angleTip: 0.7,
      lenRatio: 0.62,
      lenJitter: 0.45,
      radRatio: 0.55,
      segs: 7,
      wander: 0.3,
      gravitropism: 0.06,
      droop: 0.35,
      tipCurl: 0.18,
      taper: 0.8
    },
    {
      density: 3.8,
      whorl: 0,
      childStart: 0.2,
      childEnd: 1,
      angleBase: 1,
      angleTip: 0.6,
      lenRatio: 0.42,
      lenJitter: 0.4,
      radRatio: 0.55,
      segs: 4,
      wander: 0.3,
      gravitropism: 0.05,
      droop: 0.25,
      tipCurl: 0.1,
      taper: 0.85
    },
    {
      density: 5,
      whorl: 0,
      childStart: 0.25,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.4,
      lenJitter: 0.45,
      radRatio: 0.5,
      segs: 2,
      wander: 0.25,
      gravitropism: 0.04,
      droop: 0.2,
      tipCurl: 0.1,
      taper: 0.85,
      planar: 0.4
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.055,
    tStart: 0.12,
    scale: [0.11, 0.16],
    tilt: 0.9,
    cluster: [2, 4],
    planarLeaves: true,
    normalBend: 0.66,
    blade: {
      len: 1,
      width: 0.5,
      shapePow: 1.2,
      fold: 0.3,
      curl: 0.24,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.2, bend: 0 }
  },
  flare: { amp: 0.9, height: 0.7, lobes: 6 },
  bark: { base: [0.5, 0.46, 0.4], top: [0.62, 0.57, 0.5] },
  barkRecipe: {
    plates: [9, 3],
    warp: 1.4,
    fissureW: 0.5,
    fissureDepth: 0.9,
    plateRound: 0.3,
    micro: 0.34,
    vertCrack: 0.3,
    lenticels: 0,
    deep: [0.05, 0.043, 0.036],
    high: [0.205, 0.18, 0.15],
    mottle: 0.3,
    roughBase: 0.93,
    roughVar: 0.05,
    normalK: 2.8,
    uRep: 3
  },
  color: [0.15, 0.36, 0.12],
  autumn: [0.55, 0.35, 0.08],
  hueVar: 0.24,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.1
});
Fs({
  id: "red_maple",
  name: "Red Maple",
  kind: "broadleaf",
  height: [12, 18],
  trunkRadiusK: 0.02,
  crown: "ellipsoid",
  asym: 0.2,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 10,
      wander: 0.03,
      gravitropism: 0.05,
      droop: 0,
      tipCurl: 0,
      taper: 1
    },
    {
      density: 1.6,
      whorl: 0,
      childStart: 0.35,
      childEnd: 0.95,
      angleBase: 1.1,
      angleTip: 0.5,
      lenRatio: 0.45,
      lenJitter: 0.3,
      radRatio: 0.45,
      segs: 7,
      wander: 0.1,
      gravitropism: 0.08,
      droop: 0.15,
      tipCurl: 0.1,
      taper: 0.9
    },
    {
      density: 2.2,
      whorl: 0,
      childStart: 0.2,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.55,
      lenRatio: 0.4,
      lenJitter: 0.35,
      radRatio: 0.5,
      segs: 4,
      wander: 0.12,
      gravitropism: 0.04,
      droop: 0.2,
      tipCurl: 0.05,
      taper: 0.85
    },
    {
      density: 4.5,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.35,
      lenJitter: 0.4,
      radRatio: 0.55,
      segs: 2,
      wander: 0.15,
      gravitropism: 0,
      droop: 0.15,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.4
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.12,
    tStart: 0.1,
    scale: [0.14, 0.22],
    tilt: 0.9,
    cluster: [2, 4],
    planarLeaves: true,
    normalBend: 0.7,
    blade: {
      len: 1,
      width: 0.8,
      shapePow: 1.1,
      fold: 0.2,
      curl: 0.25,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.3, bend: 0.4 }
  },
  flare: { amp: 0.4, height: 0.9, lobes: 5 },
  bark: { base: [0.7, 0.69, 0.66], top: [0.85, 0.84, 0.81] },
  barkRecipe: {
    plates: [8, 6],
    warp: 0.5,
    fissureW: 0.6,
    fissureDepth: 0.3,
    plateRound: 0.15,
    micro: 0.15,
    vertCrack: 0.2,
    lenticels: 0,
    deep: [0.1, 0.095, 0.085],
    high: [0.32, 0.31, 0.29],
    mottle: 0.3,
    roughBase: 0.8,
    roughVar: 0.1,
    normalK: 1.2,
    uRep: 4
  },
  color: [0.28, 0.42, 0.12],
  autumn: [0.97, 0.72, 0.06],
  hueVar: 0.16,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "black_tupelo",
  name: "Black Tupelo",
  kind: "broadleaf",
  height: [10, 18],
  trunkRadiusK: 0.018,
  crown: "column",
  asym: 0.18,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 12,
      wander: 0.015,
      gravitropism: 0.06,
      droop: 0,
      tipCurl: 0,
      taper: 1.05
    },
    {
      density: 2.4,
      whorl: 3,
      childStart: 0.2,
      childEnd: 0.97,
      angleBase: 1.65,
      angleTip: 0.8,
      lenRatio: 0.25,
      lenJitter: 0.25,
      radRatio: 0.35,
      segs: 6,
      wander: 0.07,
      gravitropism: 0.02,
      droop: 0.2,
      tipCurl: 0.15,
      taper: 0.95
    },
    {
      density: 3.5,
      whorl: 0,
      childStart: 0.1,
      childEnd: 1,
      angleBase: 0.95,
      angleTip: 0.65,
      lenRatio: 0.3,
      lenJitter: 0.35,
      radRatio: 0.45,
      segs: 3,
      wander: 0.1,
      gravitropism: 0,
      droop: 0.2,
      tipCurl: 0.05,
      taper: 0.85,
      planar: 0.5
    },
    {
      density: 5,
      whorl: 0,
      childStart: 0.1,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.3,
      lenJitter: 0.4,
      radRatio: 0.5,
      segs: 2,
      wander: 0.12,
      gravitropism: 0,
      droop: 0.2,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.6
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.11,
    tStart: 0.08,
    scale: [0.12, 0.19],
    tilt: 0.85,
    cluster: [1, 2],
    planarLeaves: true,
    normalBend: 0.7,
    blade: {
      len: 1,
      width: 0.5,
      shapePow: 1,
      fold: 0.1,
      curl: 0.15,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.6 }
  },
  flare: { amp: 0.35, height: 0.8, lobes: 4 },
  bark: { base: [0.4, 0.37, 0.34], top: [0.55, 0.52, 0.48] },
  barkRecipe: {
    plates: [10, 5],
    warp: 0.45,
    fissureW: 0.35,
    fissureDepth: 0.8,
    plateRound: 0.4,
    micro: 0.25,
    vertCrack: 0.3,
    lenticels: 0,
    deep: [0.035, 0.03, 0.028],
    high: [0.16, 0.14, 0.125],
    mottle: 0.2,
    roughBase: 0.92,
    roughVar: 0.06,
    normalK: 2.6,
    uRep: 5
  },
  color: [0.26, 0.4, 0.1],
  autumn: [0.95, 0.58, 0.04],
  hueVar: 0.14,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.03
});
Fs({
  id: "red_oak",
  name: "Red Oak",
  kind: "broadleaf",
  height: [18, 28],
  trunkRadiusK: 0.028,
  crown: "dome",
  asym: 0.3,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 12,
      wander: 0.02,
      gravitropism: 0.05,
      droop: 0,
      tipCurl: 0,
      taper: 0.95
    },
    {
      density: 1.5,
      whorl: 0,
      childStart: 0.35,
      childEnd: 0.96,
      angleBase: 1.25,
      angleTip: 0.6,
      lenRatio: 0.4,
      lenJitter: 0.3,
      radRatio: 0.45,
      segs: 7,
      wander: 0.1,
      gravitropism: 0.06,
      droop: 0.25,
      tipCurl: 0.12,
      taper: 0.85
    },
    {
      density: 2.2,
      whorl: 0,
      childStart: 0.2,
      childEnd: 1,
      angleBase: 0.95,
      angleTip: 0.6,
      lenRatio: 0.38,
      lenJitter: 0.35,
      radRatio: 0.5,
      segs: 5,
      wander: 0.12,
      gravitropism: 0.03,
      droop: 0.3,
      tipCurl: 0.08,
      taper: 0.85
    },
    {
      density: 4,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.32,
      lenJitter: 0.4,
      radRatio: 0.55,
      segs: 3,
      wander: 0.14,
      gravitropism: 0,
      droop: 0.2,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.3
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.14,
    tStart: 0.1,
    scale: [0.15, 0.23],
    tilt: 0.9,
    cluster: [2, 3],
    planarLeaves: true,
    normalBend: 0.68,
    blade: {
      len: 1,
      width: 0.6,
      shapePow: 1.3,
      fold: 0.25,
      curl: 0.2,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.3, bend: 0.5 }
  },
  flare: { amp: 0.55, height: 1.2, lobes: 6 },
  bark: { base: [0.45, 0.42, 0.38], top: [0.6, 0.57, 0.52] },
  barkRecipe: {
    plates: [7, 3],
    warp: 0.4,
    fissureW: 0.4,
    fissureDepth: 0.7,
    plateRound: 0.35,
    micro: 0.25,
    vertCrack: 0.45,
    lenticels: 0,
    deep: [0.05, 0.04, 0.035],
    high: [0.22, 0.19, 0.16],
    mottle: 0.25,
    roughBase: 0.9,
    roughVar: 0.08,
    normalK: 2.4,
    uRep: 5
  },
  color: [0.24, 0.38, 0.1],
  autumn: [0.8, 0.4, 0.04],
  hueVar: 0.14,
  evergreen: false,
  marcescent: true,
  brokenTop: 0,
  stubChance: 0.04
});
Fs({
  id: "ginkgo",
  name: "Ginkgo",
  kind: "broadleaf",
  height: [20, 30],
  trunkRadiusK: 0.018,
  crown: "column",
  asym: 0.15,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 0.01,
      gravitropism: 0.06,
      droop: 0,
      tipCurl: 0,
      taper: 1.05
    },
    {
      density: 1.4,
      whorl: 0,
      childStart: 0.25,
      childEnd: 0.98,
      angleBase: 1.3,
      angleTip: 0.55,
      lenRatio: 0.3,
      lenJitter: 0.35,
      radRatio: 0.35,
      segs: 6,
      wander: 0.08,
      gravitropism: 0.06,
      droop: 0.2,
      tipCurl: 0.2,
      taper: 0.9
    },
    {
      density: 2.2,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.6,
      lenRatio: 0.35,
      lenJitter: 0.4,
      radRatio: 0.45,
      segs: 3,
      wander: 0.1,
      gravitropism: 0.02,
      droop: 0.25,
      tipCurl: 0.1,
      taper: 0.85
    },
    {
      density: 3.2,
      whorl: 0,
      childStart: 0.2,
      childEnd: 1,
      angleBase: 0.8,
      angleTip: 0.5,
      lenRatio: 0.25,
      lenJitter: 0.45,
      radRatio: 0.5,
      segs: 2,
      wander: 0.12,
      gravitropism: 0,
      droop: 0.1,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.3
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.15,
    tStart: 0.05,
    scale: [0.08, 0.13],
    tilt: 0.8,
    cluster: [2, 3],
    planarLeaves: false,
    normalBend: 0.65,
    blade: {
      len: 1,
      width: 1.1,
      shapePow: 0.7,
      fold: 0.05,
      curl: 0.1,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.5 }
  },
  flare: { amp: 0.4, height: 1, lobes: 5 },
  bark: { base: [0.55, 0.52, 0.47], top: [0.7, 0.67, 0.62] },
  barkRecipe: {
    plates: [9, 5],
    warp: 0.5,
    fissureW: 0.45,
    fissureDepth: 0.6,
    plateRound: 0.3,
    micro: 0.2,
    vertCrack: 0.35,
    lenticels: 0,
    deep: [0.06, 0.05, 0.045],
    high: [0.26, 0.235, 0.2],
    mottle: 0.25,
    roughBase: 0.85,
    roughVar: 0.1,
    normalK: 1.8,
    uRep: 4
  },
  color: [0.32, 0.46, 0.14],
  autumn: [0.98, 0.68, 0.02],
  hueVar: 0.08,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.02
});
Fs({
  id: "tulip_tree",
  name: "Tulip Tree",
  kind: "broadleaf",
  height: [25, 35],
  trunkRadiusK: 0.016,
  crown: "column",
  asym: 0.15,
  levels: [
    {
      density: 0,
      whorl: 0,
      childStart: 0,
      childEnd: 0,
      angleBase: 0,
      angleTip: 0,
      lenRatio: 0,
      lenJitter: 0,
      radRatio: 0,
      segs: 14,
      wander: 8e-3,
      gravitropism: 0.07,
      droop: 0,
      tipCurl: 0,
      taper: 1.1
    },
    {
      density: 1.8,
      whorl: 0,
      childStart: 0.45,
      childEnd: 0.99,
      angleBase: 1.2,
      angleTip: 0.5,
      lenRatio: 0.22,
      lenJitter: 0.3,
      radRatio: 0.32,
      segs: 6,
      wander: 0.06,
      gravitropism: 0.07,
      droop: 0.15,
      tipCurl: 0.2,
      taper: 0.95
    },
    {
      density: 2.5,
      whorl: 0,
      childStart: 0.15,
      childEnd: 1,
      angleBase: 0.9,
      angleTip: 0.55,
      lenRatio: 0.35,
      lenJitter: 0.4,
      radRatio: 0.45,
      segs: 4,
      wander: 0.1,
      gravitropism: 0.03,
      droop: 0.2,
      tipCurl: 0.1,
      taper: 0.85
    },
    {
      density: 3.8,
      whorl: 0,
      childStart: 0.1,
      childEnd: 1,
      angleBase: 0.85,
      angleTip: 0.55,
      lenRatio: 0.32,
      lenJitter: 0.4,
      radRatio: 0.5,
      segs: 2,
      wander: 0.12,
      gravitropism: 0,
      droop: 0.15,
      tipCurl: 0.05,
      taper: 0.8,
      planar: 0.4
    }
  ],
  foliage: {
    type: "leaves",
    anchorLevel: 3,
    spacing: 0.15,
    tStart: 0.08,
    scale: [0.14, 0.22],
    tilt: 0.9,
    cluster: [1, 2],
    planarLeaves: true,
    normalBend: 0.7,
    blade: {
      len: 1,
      width: 0.75,
      shapePow: 0.9,
      fold: 0.2,
      curl: 0.2,
      needleCount: 0,
      brush: 0
    },
    card: { mode: "cross", sizeK: 2.4, bend: 0.5 }
  },
  flare: { amp: 0.5, height: 1.2, lobes: 5 },
  bark: { base: [0.5, 0.47, 0.43], top: [0.66, 0.63, 0.58] },
  barkRecipe: {
    plates: [10, 4],
    warp: 0.45,
    fissureW: 0.35,
    fissureDepth: 0.75,
    plateRound: 0.3,
    micro: 0.25,
    vertCrack: 0.5,
    lenticels: 0,
    deep: [0.05, 0.045, 0.04],
    high: [0.24, 0.22, 0.195],
    mottle: 0.22,
    roughBase: 0.9,
    roughVar: 0.08,
    normalK: 2.2,
    uRep: 5
  },
  color: [0.3, 0.44, 0.12],
  autumn: [0.96, 0.7, 0.04],
  hueVar: 0.12,
  evergreen: false,
  brokenTop: 0,
  stubChance: 0.02
});
const Gf = new A(0, 1, 0);
const vA = new A(1, 0, 0);
const rU = new A(0, 0, 1);
const u1 = Math.PI * (3 - Math.sqrt(5));
const Ea = new Ae();
const u2 = new Ae();
const ep = new Ae();
const h1 = [
  "quaking_aspen",
  "red_maple",
  "black_tupelo",
  "red_oak",
  "ginkgo",
  "tulip_tree",
  "engelmann_spruce",
  "subalpine_fir",
  "douglas_fir",
  "lodgepole_pine",
  "rm_juniper",
  "snag"
];
const fU = h1.length - 1;
const ip = new gt();
const rp = new A();
const Po = new A();
const d2 = new A(0, 1, 0);
const pn = Mt(0);
const _i = Mt(0);
const oa = Mt(new A(0.8, 0, 0.6).normalize());
const I0 = Mt(0.55);
const At = 1.5;
const Us = {
  twostory: { x: -12.9, z: -9, r: 3.7 * At, yaw: 0.82 },
  tower: { x: 12.7, z: -6.7, r: 2.6 * At, yaw: -0.95 },
  haypen: { x: 11.6, z: 6.8, r: 2.8 * At, yaw: -0.5 },
  stable: { x: 17.4, z: 14.6, r: 4.3 * At, yaw: -1.57 },
  stableyard: { x: 10.3, z: 14.6, r: 3.6 * At, yaw: -1.57 },
  inn: { x: -24.9, z: -4.3, r: 4.2 * At, yaw: 1.4 },
  hall: { x: 10.5, z: -21.2, r: 4.8 * At, yaw: -0.46 },
  school: { x: -16.4, z: 17.9, r: 4.2 * At, yaw: 2.4 },
  hospital: { x: 23.6, z: -0.7, r: 4.4 * At, yaw: -1.541 },
  smithy: { x: 22, z: -16.3, r: 3.2 * At, yaw: -0.4 },
  barn: { x: -5.4, z: -21.5, r: 4.4 * At, yaw: 0.246 },
  granary: { x: -19.1, z: 7.9, r: 2.4 * At, yaw: 1.963 }
};
new we();
const f2 = new gt();
const m2 = new A();
const g2 = new A();
const _U = new A(0, 1, 0);
function kU() {
  const o = [1, 0.8, 0.48], e = [0, 0.4, 0.74], t = [];
  for (let s = 0; s < 3; s++) t.push(-0.5 * o[s], e[s], 0, 0.5 * o[s], e[s], 0);
  return t.push(0, 1, 0), {
    position: new Float32Array(t),
    index: [0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6]
  };
}
const LU = kU();
const PU = {
  position: new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0, 1, 0]),
  index: [0, 1, 2]
};
const ws = new A();
const Fr = new A();
const aa = new Ws();
const w2 = new gt();
const _2 = new A();
const T2 = new A();
const WU = new A(0, 1, 0);
const mr = new we();
const Mu = new gt();
const M2 = new Zn();
const op = new A();
const ap = new A();
const S2 = new A(0, 1, 0);
const v2 = new we();
const Vc = new gt();
const Gc = new A();
const $c = new A();
const pg = new A(0, 1, 0);
const rO = new A(-0.33, 0.3, -0.89).normalize();
const N2 = new A();
const aO = new Ae(0.32, 0.4, 0.62);
const cO = new Ae(0.045, 0.06, 0.11);
const lO = new Ae(0.05, 0.06, 0.09);
const uO = new Ae(0.028, 0.04, 0.085);
const hO = new Ae(1.72, 0.98, 0.24);
const dO = new Ae(0.98, 0.64, 0.27);
const pO = new Ae(0.13, 0.13, 0.26);
const fO = new Ae(0.34, 0.18, 0.14);
function C2(o, e) {
  if (e === bR)
    return console.warn(
      "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."
    ), o;
  if (e === Rg || e === a_) {
    let t = o.getIndex();
    if (t === null) {
      const r = [], a = o.getAttribute("position");
      if (a !== void 0) {
        for (let c = 0; c < a.count; c++) r.push(c);
        o.setIndex(r), t = o.getIndex();
      } else
        return console.error(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."
        ), o;
    }
    const s = t.count - 2, n = [];
    if (e === Rg)
      for (let r = 1; r <= s; r++)
        n.push(t.getX(0)), n.push(t.getX(r)), n.push(t.getX(r + 1));
    else
      for (let r = 0; r < s; r++)
        r % 2 === 0 ? (n.push(t.getX(r)), n.push(t.getX(r + 1)), n.push(t.getX(r + 2))) : (n.push(t.getX(r + 2)), n.push(t.getX(r + 1)), n.push(t.getX(r)));
    n.length / 3 !== s && console.error(
      "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."
    );
    const i = o.clone();
    return i.setIndex(n), i.clearGroups(), i;
  } else
    return console.error(
      "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",
      e
    ), o;
}
function gO(o) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), s = o.clone();
  return XA(o, s, function(n, i) {
    e.set(i, n), t.set(n, i);
  }), s.traverse(function(n) {
    if (!n.isSkinnedMesh) return;
    const i = n, r = e.get(n), a = r.skeleton.bones;
    i.skeleton = r.skeleton.clone(), i.bindMatrix.copy(r.bindMatrix), i.skeleton.bones = a.map(function(c) {
      return t.get(c);
    }), i.bind(i.skeleton, i.bindMatrix);
  }), s;
}
function XA(o, e, t) {
  t(o, e);
  for (let s = 0; s < o.children.length; s++)
    XA(o.children[s], e.children[s], t);
}
class yO extends Vl {
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
      return new TO(t);
    }), this.register(function(t) {
      return new MO(t);
    }), this.register(function(t) {
      return new FO(t);
    }), this.register(function(t) {
      return new kO(t);
    }), this.register(function(t) {
      return new LO(t);
    }), this.register(function(t) {
      return new vO(t);
    }), this.register(function(t) {
      return new AO(t);
    }), this.register(function(t) {
      return new RO(t);
    }), this.register(function(t) {
      return new NO(t);
    }), this.register(function(t) {
      return new _O(t);
    }), this.register(function(t) {
      return new CO(t);
    }), this.register(function(t) {
      return new SO(t);
    }), this.register(function(t) {
      return new BO(t);
    }), this.register(function(t) {
      return new EO(t);
    }), this.register(function(t) {
      return new bO(t);
    }), this.register(function(t) {
      return new E2(t, it.EXT_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new E2(t, it.KHR_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new PO(t);
    });
  }
  load(e, t, s, n) {
    const i = this;
    let r;
    if (this.resourcePath !== "") r = this.resourcePath;
    else if (this.path !== "") {
      const l = Uu.extractUrlBase(e);
      r = Uu.resolveURL(l, this.path);
    } else r = Uu.extractUrlBase(e);
    this.manager.itemStart(e);
    const a = function(l) {
      n ? n(l) : console.error(l), i.manager.itemError(e), i.manager.itemEnd(e);
    }, c = new S_(this.manager);
    c.setPath(this.path), c.setResponseType("arraybuffer"), c.setRequestHeader(this.requestHeader), c.setWithCredentials(this.withCredentials), c.load(
      e,
      function(l) {
        try {
          i.parse(
            l,
            r,
            function(u) {
              t(u), i.manager.itemEnd(e);
            },
            a
          );
        } catch (u) {
          a(u);
        }
      },
      s,
      a
    );
  }
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  parse(e, t, s, n) {
    let i;
    const r = {}, a = {}, c = new TextDecoder();
    if (typeof e == "string") i = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (c.decode(new Uint8Array(e, 0, 4)) === YA) {
        try {
          r[it.KHR_BINARY_GLTF] = new IO(e);
        } catch (h) {
          n && n(h);
          return;
        }
        i = JSON.parse(r[it.KHR_BINARY_GLTF].content);
      } else i = JSON.parse(c.decode(e));
    else i = e;
    if (i.asset === void 0 || i.asset.version[0] < 2) {
      n && n(
        new Error(
          "THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."
        )
      );
      return;
    }
    const l = new YO(i, {
      path: t || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    l.fileLoader.setRequestHeader(this.requestHeader);
    for (let u = 0; u < this.pluginCallbacks.length; u++) {
      const h = this.pluginCallbacks[u](l);
      h.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), a[h.name] = h, r[h.name] = true;
    }
    if (i.extensionsUsed)
      for (let u = 0; u < i.extensionsUsed.length; ++u) {
        const h = i.extensionsUsed[u], d = i.extensionsRequired || [];
        switch (h) {
          case it.KHR_MATERIALS_UNLIT:
            r[h] = new wO();
            break;
          case it.KHR_DRACO_MESH_COMPRESSION:
            r[h] = new DO(i, this.dracoLoader);
            break;
          case it.KHR_TEXTURE_TRANSFORM:
            r[h] = new zO();
            break;
          case it.KHR_MESH_QUANTIZATION:
            r[h] = new UO();
            break;
          default:
            d.indexOf(h) >= 0 && a[h] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + h + '".');
        }
      }
    l.setExtensions(r), l.setPlugins(a), l.parse(s, n);
  }
  parseAsync(e, t) {
    const s = this;
    return new Promise(function(n, i) {
      s.parse(e, t, n, i);
    });
  }
}
function xO() {
  let o = {};
  return {
    get: function(e) {
      return o[e];
    },
    add: function(e, t) {
      o[e] = t;
    },
    remove: function(e) {
      delete o[e];
    },
    removeAll: function() {
      o = {};
    }
  };
}
function ps(o, e, t) {
  const s = o.json.materials[e];
  return s.extensions && s.extensions[t] ? s.extensions[t] : null;
}
const it = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class bO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const e = this.parser, t = this.parser.json.nodes || [];
    for (let s = 0, n = t.length; s < n; s++) {
      const i = t[s];
      i.extensions && i.extensions[this.name] && i.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, i.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const t = this.parser, s = "light:" + e;
    let n = t.cache.get(s);
    if (n) return n;
    const i = t.json, c = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e];
    let l;
    const u = new Ae(16777215);
    c.color !== void 0 && u.setRGB(c.color[0], c.color[1], c.color[2], Kn);
    const h = c.range !== void 0 ? c.range : 0;
    switch (c.type) {
      case "directional":
        l = new mf(u), l.target.position.set(0, 0, -1), l.add(l.target);
        break;
      case "point":
        l = new Rn(u), l.distance = h;
        break;
      case "spot":
        l = new s0(u), l.distance = h, c.spot = c.spot || {}, c.spot.innerConeAngle = c.spot.innerConeAngle !== void 0 ? c.spot.innerConeAngle : 0, c.spot.outerConeAngle = c.spot.outerConeAngle !== void 0 ? c.spot.outerConeAngle : Math.PI / 4, l.angle = c.spot.outerConeAngle, l.penumbra = 1 - c.spot.innerConeAngle / c.spot.outerConeAngle, l.target.position.set(0, 0, -1), l.add(l.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + c.type);
    }
    return l.position.set(0, 0, 0), yr(l, c), c.intensity !== void 0 && (l.intensity = c.intensity), l.name = t.createUniqueName(c.name || "light_" + e), n = Promise.resolve(l), t.cache.add(s, n), n;
  }
  getDependency(e, t) {
    if (e === "light") return this._loadLight(t);
  }
  createNodeAttachment(e) {
    const t = this, s = this.parser, i = s.json.nodes[e], a = (i.extensions && i.extensions[this.name] || {}).light;
    return a === void 0 ? null : this._loadLight(a).then(function(c) {
      return s._getNodeRef(t.cache, a, c);
    });
  }
}
class wO {
  constructor() {
    this.name = it.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return Gs;
  }
  extendParams(e, t, s) {
    const n = [];
    e.color = new Ae(1, 1, 1), e.opacity = 1;
    const i = t.pbrMetallicRoughness;
    if (i) {
      if (Array.isArray(i.baseColorFactor)) {
        const r = i.baseColorFactor;
        e.color.setRGB(r[0], r[1], r[2], Kn), e.opacity = r[3];
      }
      i.baseColorTexture !== void 0 && n.push(s.assignTexture(e, "map", i.baseColorTexture, Ot));
    }
    return Promise.all(n);
  }
}
class _O {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    return s === null || s.emissiveStrength !== void 0 && (t.emissiveIntensity = s.emissiveStrength), Promise.resolve();
  }
}
class TO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    if (s.clearcoatFactor !== void 0 && (t.clearcoat = s.clearcoatFactor), s.clearcoatTexture !== void 0 && n.push(
      this.parser.assignTexture(t, "clearcoatMap", s.clearcoatTexture)
    ), s.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = s.clearcoatRoughnessFactor), s.clearcoatRoughnessTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "clearcoatRoughnessMap",
        s.clearcoatRoughnessTexture
      )
    ), s.clearcoatNormalTexture !== void 0 && (n.push(
      this.parser.assignTexture(
        t,
        "clearcoatNormalMap",
        s.clearcoatNormalTexture
      )
    ), s.clearcoatNormalTexture.scale !== void 0)) {
      const i = s.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new qe(i, i);
    }
    return Promise.all(n);
  }
}
class MO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    return s === null || (t.dispersion = s.dispersion !== void 0 ? s.dispersion : 0), Promise.resolve();
  }
}
class SO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    return s.iridescenceFactor !== void 0 && (t.iridescence = s.iridescenceFactor), s.iridescenceTexture !== void 0 && n.push(
      this.parser.assignTexture(t, "iridescenceMap", s.iridescenceTexture)
    ), s.iridescenceIor !== void 0 && (t.iridescenceIOR = s.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), s.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = s.iridescenceThicknessMinimum), s.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = s.iridescenceThicknessMaximum), s.iridescenceThicknessTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "iridescenceThicknessMap",
        s.iridescenceThicknessTexture
      )
    ), Promise.all(n);
  }
}
class vO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    if (t.sheenColor = new Ae(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1, s.sheenColorFactor !== void 0) {
      const i = s.sheenColorFactor;
      t.sheenColor.setRGB(i[0], i[1], i[2], Kn);
    }
    return s.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = s.sheenRoughnessFactor), s.sheenColorTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "sheenColorMap",
        s.sheenColorTexture,
        Ot
      )
    ), s.sheenRoughnessTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "sheenRoughnessMap",
        s.sheenRoughnessTexture
      )
    ), Promise.all(n);
  }
}
class AO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    return s.transmissionFactor !== void 0 && (t.transmission = s.transmissionFactor), s.transmissionTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "transmissionMap",
        s.transmissionTexture
      )
    ), Promise.all(n);
  }
}
class RO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    t.thickness = s.thicknessFactor !== void 0 ? s.thicknessFactor : 0, s.thicknessTexture !== void 0 && n.push(
      this.parser.assignTexture(t, "thicknessMap", s.thicknessTexture)
    ), t.attenuationDistance = s.attenuationDistance || 1 / 0;
    const i = s.attenuationColor || [1, 1, 1];
    return t.attenuationColor = new Ae().setRGB(i[0], i[1], i[2], Kn), Promise.all(n);
  }
}
class NO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_IOR;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    return s === null || (t.ior = s.ior !== void 0 ? s.ior : 1.5, t.ior === 0 && (t.ior = 1e3)), Promise.resolve();
  }
}
class CO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    t.specularIntensity = s.specularFactor !== void 0 ? s.specularFactor : 1, s.specularTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "specularIntensityMap",
        s.specularTexture
      )
    );
    const i = s.specularColorFactor || [1, 1, 1];
    return t.specularColor = new Ae().setRGB(i[0], i[1], i[2], Kn), s.specularColorTexture !== void 0 && n.push(
      this.parser.assignTexture(
        t,
        "specularColorMap",
        s.specularColorTexture,
        Ot
      )
    ), Promise.all(n);
  }
}
class EO {
  constructor(e) {
    this.parser = e, this.name = it.EXT_MATERIALS_BUMP;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    return t.bumpScale = s.bumpFactor !== void 0 ? s.bumpFactor : 1, s.bumpTexture !== void 0 && n.push(this.parser.assignTexture(t, "bumpMap", s.bumpTexture)), Promise.all(n);
  }
}
class BO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(e) {
    return ps(this.parser, e, this.name) !== null ? Zi : null;
  }
  extendMaterialParams(e, t) {
    const s = ps(this.parser, e, this.name);
    if (s === null) return Promise.resolve();
    const n = [];
    return s.anisotropyStrength !== void 0 && (t.anisotropy = s.anisotropyStrength), s.anisotropyRotation !== void 0 && (t.anisotropyRotation = s.anisotropyRotation), s.anisotropyTexture !== void 0 && n.push(
      this.parser.assignTexture(t, "anisotropyMap", s.anisotropyTexture)
    ), Promise.all(n);
  }
}
class FO {
  constructor(e) {
    this.parser = e, this.name = it.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    const t = this.parser, s = t.json, n = s.textures[e];
    if (!n.extensions || !n.extensions[this.name]) return null;
    const i = n.extensions[this.name], r = t.options.ktx2Loader;
    if (!r) {
      if (s.extensionsRequired && s.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error(
          "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures"
        );
      return null;
    }
    return t.loadTextureImage(e, i.source, r);
  }
}
class kO {
  constructor(e) {
    this.parser = e, this.name = it.EXT_TEXTURE_WEBP;
  }
  loadTexture(e) {
    const t = this.name, s = this.parser, n = s.json, i = n.textures[e];
    if (!i.extensions || !i.extensions[t]) return null;
    const r = i.extensions[t], a = n.images[r.source];
    let c = s.textureLoader;
    if (a.uri) {
      const l = s.options.manager.getHandler(a.uri);
      l !== null && (c = l);
    }
    return s.loadTextureImage(e, r.source, c);
  }
}
class LO {
  constructor(e) {
    this.parser = e, this.name = it.EXT_TEXTURE_AVIF;
  }
  loadTexture(e) {
    const t = this.name, s = this.parser, n = s.json, i = n.textures[e];
    if (!i.extensions || !i.extensions[t]) return null;
    const r = i.extensions[t], a = n.images[r.source];
    let c = s.textureLoader;
    if (a.uri) {
      const l = s.options.manager.getHandler(a.uri);
      l !== null && (c = l);
    }
    return s.loadTextureImage(e, r.source, c);
  }
}
class E2 {
  constructor(e, t) {
    this.name = t, this.parser = e;
  }
  loadBufferView(e) {
    const t = this.parser.json, s = t.bufferViews[e];
    if (s.extensions && s.extensions[this.name]) {
      const n = s.extensions[this.name], i = this.parser.getDependency("buffer", n.buffer), r = this.parser.options.meshoptDecoder;
      if (!r || !r.supported) {
        if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error(
            "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files"
          );
        return null;
      }
      return i.then(function(a) {
        const c = n.byteOffset || 0, l = n.byteLength || 0, u = n.count, h = n.byteStride, d = new Uint8Array(a, c, l);
        return r.decodeGltfBufferAsync ? r.decodeGltfBufferAsync(u, h, d, n.mode, n.filter).then(function(p) {
          return p.buffer;
        }) : r.ready.then(function() {
          const p = new ArrayBuffer(u * h);
          return r.decodeGltfBuffer(
            new Uint8Array(p),
            u,
            h,
            d,
            n.mode,
            n.filter
          ), p;
        });
      });
    } else return null;
  }
}
class PO {
  constructor(e) {
    this.name = it.EXT_MESH_GPU_INSTANCING, this.parser = e;
  }
  createNodeMesh(e) {
    const t = this.parser.json, s = t.nodes[e];
    if (!s.extensions || !s.extensions[this.name] || s.mesh === void 0)
      return null;
    const n = t.meshes[s.mesh];
    for (const l of n.primitives)
      if (l.mode !== ai.TRIANGLES && l.mode !== ai.TRIANGLE_STRIP && l.mode !== ai.TRIANGLE_FAN && l.mode !== void 0)
        return null;
    const r = s.extensions[this.name].attributes, a = [], c = {};
    for (const l in r)
      a.push(
        this.parser.getDependency("accessor", r[l]).then((u) => (c[l] = u, c[l]))
      );
    return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((l) => {
      const u = l.pop(), h = u.isGroup ? u.children : [u], d = l[0].count, p = [];
      for (const f of h) {
        const m = new we(), g = new A(), y = new gt(), x = new A(1, 1, 1), v = new Hi(f.geometry, f.material, d);
        for (let w = 0; w < d; w++)
          c.TRANSLATION && g.fromBufferAttribute(c.TRANSLATION, w), c.ROTATION && y.fromBufferAttribute(c.ROTATION, w), c.SCALE && x.fromBufferAttribute(c.SCALE, w), v.setMatrixAt(w, m.compose(g, y, x));
        for (const w in c)
          if (w === "_COLOR_0") {
            const S = c[w];
            v.instanceColor = new vs(S.array, S.itemSize, S.normalized);
          } else
            w !== "TRANSLATION" && w !== "ROTATION" && w !== "SCALE" && f.geometry.setAttribute(w, c[w]);
        Ht.prototype.copy.call(v, f), this.parser.assignFinalMaterial(v), p.push(v);
      }
      return u.isGroup ? (u.clear(), u.add(...p), u) : p[0];
    }));
  }
}
const YA = "glTF";
const Su = 12;
const B2 = { JSON: 1313821514, BIN: 5130562 };
class IO {
  constructor(e) {
    this.name = it.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const t = new DataView(e, 0, Su), s = new TextDecoder();
    if (this.header = {
      magic: s.decode(new Uint8Array(e.slice(0, 4))),
      version: t.getUint32(4, true),
      length: t.getUint32(8, true)
    }, this.header.magic !== YA)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const n = this.header.length - Su, i = new DataView(e, Su);
    let r = 0;
    for (; r < n; ) {
      const a = i.getUint32(r, true);
      r += 4;
      const c = i.getUint32(r, true);
      if (r += 4, c === B2.JSON) {
        const l = new Uint8Array(e, Su + r, a);
        this.content = s.decode(l);
      } else if (c === B2.BIN) {
        const l = Su + r;
        this.body = e.slice(l, l + a);
      }
      r += a;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class DO {
  constructor(e, t) {
    if (!t)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = it.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
  }
  decodePrimitive(e, t) {
    const s = this.json, n = this.dracoLoader, i = e.extensions[this.name].bufferView, r = e.extensions[this.name].attributes, a = {}, c = {}, l = {};
    for (const u in r) {
      const h = m1[u] || u.toLowerCase();
      a[h] = r[u];
    }
    for (const u in e.attributes) {
      const h = m1[u] || u.toLowerCase();
      if (r[u] !== void 0) {
        const d = s.accessors[e.attributes[u]], p = fl[d.componentType];
        l[h] = p.name, c[h] = d.normalized === true;
      }
    }
    return t.getDependency("bufferView", i).then(function(u) {
      return new Promise(function(h, d) {
        n.decodeDracoFile(
          u,
          function(p) {
            for (const f in p.attributes) {
              const m = p.attributes[f], g = c[f];
              g !== void 0 && (m.normalized = g);
            }
            h(p);
          },
          a,
          l,
          Kn,
          d
        );
      });
    });
  }
}
class zO {
  constructor() {
    this.name = it.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, t) {
    return (t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 || (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = true), e;
  }
}
class UO {
  constructor() {
    this.name = it.KHR_MESH_QUANTIZATION;
  }
}
class KA extends zl {
  constructor(e, t, s, n) {
    super(e, t, s, n);
  }
  copySampleValue_(e) {
    const t = this.resultBuffer, s = this.sampleValues, n = this.valueSize, i = e * n * 3 + n;
    for (let r = 0; r !== n; r++) t[r] = s[i + r];
    return t;
  }
  interpolate_(e, t, s, n) {
    const i = this.resultBuffer, r = this.sampleValues, a = this.valueSize, c = a * 2, l = a * 3, u = n - t, h = (s - t) / u, d = h * h, p = d * h, f = e * l, m = f - l, g = -2 * p + 3 * d, y = p - d, x = 1 - g, v = y - d + h;
    for (let w = 0; w !== a; w++) {
      const S = r[m + w + a], T = r[m + w + c] * u, M = r[f + w + a], b = r[f + w] * u;
      i[w] = x * S + v * T + g * M + y * b;
    }
    return i;
  }
}
const OO = new gt();
class VO extends KA {
  interpolate_(e, t, s, n) {
    const i = super.interpolate_(e, t, s, n);
    return OO.fromArray(i).normalize().toArray(i), i;
  }
}
const ai = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
};
const fl = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
};
const F2 = { 9728: zt, 9729: Xt, 9984: M1, 9985: Ip, 9986: yl, 9987: _n };
const k2 = { 33071: hi, 33648: Qa, 10497: Mn };
const fg = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
const m1 = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
};
const Io = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
};
const GO = { CUBICSPLINE: void 0, LINEAR: ih, STEP: nh };
const mg = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function $O(o) {
  return o.DefaultMaterial === void 0 && (o.DefaultMaterial = new t0({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: false,
    depthTest: true,
    side: Oi
  })), o.DefaultMaterial;
}
function Fa(o, e, t) {
  for (const s in t.extensions)
    o[s] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[s] = t.extensions[s]);
}
function yr(o, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(o.userData, e.extras) : console.warn(
    "THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras
  ));
}
function WO(o, e, t) {
  let s = false, n = false, i = false;
  for (let l = 0, u = e.length; l < u; l++) {
    const h = e[l];
    if (h.POSITION !== void 0 && (s = true), h.NORMAL !== void 0 && (n = true), h.COLOR_0 !== void 0 && (i = true), s && n && i)
      break;
  }
  if (!s && !n && !i) return Promise.resolve(o);
  const r = [], a = [], c = [];
  for (let l = 0, u = e.length; l < u; l++) {
    const h = e[l];
    if (s) {
      const d = h.POSITION !== void 0 ? t.getDependency("accessor", h.POSITION) : o.attributes.position;
      r.push(d);
    }
    if (n) {
      const d = h.NORMAL !== void 0 ? t.getDependency("accessor", h.NORMAL) : o.attributes.normal;
      a.push(d);
    }
    if (i) {
      const d = h.COLOR_0 !== void 0 ? t.getDependency("accessor", h.COLOR_0) : o.attributes.color;
      c.push(d);
    }
  }
  return Promise.all([Promise.all(r), Promise.all(a), Promise.all(c)]).then(
    function(l) {
      const u = l[0], h = l[1], d = l[2];
      return s && (o.morphAttributes.position = u), n && (o.morphAttributes.normal = h), i && (o.morphAttributes.color = d), o.morphTargetsRelative = true, o;
    }
  );
}
function HO(o, e) {
  if (o.updateMorphTargets(), e.weights !== void 0)
    for (let t = 0, s = e.weights.length; t < s; t++)
      o.morphTargetInfluences[t] = e.weights[t];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const t = e.extras.targetNames;
    if (o.morphTargetInfluences.length === t.length) {
      o.morphTargetDictionary = {};
      for (let s = 0, n = t.length; s < n; s++)
        o.morphTargetDictionary[t[s]] = s;
    } else
      console.warn(
        "THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names."
      );
  }
}
function qO(o) {
  let e;
  const t = o.extensions && o.extensions[it.KHR_DRACO_MESH_COMPRESSION];
  if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + gg(t.attributes) : e = o.indices + ":" + gg(o.attributes) + ":" + o.mode, o.targets !== void 0)
    for (let s = 0, n = o.targets.length; s < n; s++)
      e += ":" + gg(o.targets[s]);
  return e;
}
function gg(o) {
  let e = "";
  const t = Object.keys(o).sort();
  for (let s = 0, n = t.length; s < n; s++) e += t[s] + ":" + o[t[s]] + ";";
  return e;
}
function g1(o) {
  switch (o) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error(
        "THREE.GLTFLoader: Unsupported normalized accessor component type."
      );
  }
}
function jO(o) {
  return o.search(/\.jpe?g($|\?)/i) > 0 || o.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : o.search(/\.webp($|\?)/i) > 0 || o.search(/^data\:image\/webp/) === 0 ? "image/webp" : o.search(/\.ktx2($|\?)/i) > 0 || o.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
const XO = new we();
class YO {
  constructor(e = {}, t = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new xO(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let s = false, n = -1, i = false, r = -1;
    if (typeof navigator < "u" && typeof navigator.userAgent < "u") {
      const a = navigator.userAgent;
      s = /^((?!chrome|android).)*safari/i.test(a) === true;
      const c = a.match(/Version\/(\d+)/);
      n = s && c ? parseInt(c[1], 10) : -1, i = a.indexOf("Firefox") > -1, r = i ? a.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || s && n < 17 || i && r < 98 ? this.textureLoader = new U1(this.options.manager) : this.textureLoader = new n5(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new S_(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(true);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, t) {
    const s = this, n = this.json, i = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(r) {
      return r._markDefs && r._markDefs();
    }), Promise.all(
      this._invokeAll(function(r) {
        return r.beforeRoot && r.beforeRoot();
      })
    ).then(function() {
      return Promise.all([
        s.getDependencies("scene"),
        s.getDependencies("animation"),
        s.getDependencies("camera")
      ]);
    }).then(function(r) {
      const a = {
        scene: r[0][n.scene || 0],
        scenes: r[0],
        animations: r[1],
        cameras: r[2],
        asset: n.asset,
        parser: s,
        userData: {}
      };
      return Fa(i, a, n), yr(a, n), Promise.all(
        s._invokeAll(function(c) {
          return c.afterRoot && c.afterRoot(a);
        })
      ).then(function() {
        for (const c of a.scenes) c.updateMatrixWorld();
        e(a);
      });
    }).catch(t);
  }
  _markDefs() {
    const e = this.json.nodes || [], t = this.json.skins || [], s = this.json.meshes || [];
    for (let n = 0, i = t.length; n < i; n++) {
      const r = t[n].joints;
      for (let a = 0, c = r.length; a < c; a++) e[r[a]].isBone = true;
    }
    for (let n = 0, i = e.length; n < i; n++) {
      const r = e[n];
      r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (s[r.mesh].isSkinnedMesh = true)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
    }
  }
  _addNodeRef(e, t) {
    t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
  }
  _getNodeRef(e, t, s) {
    if (e.refs[t] <= 1) return s;
    const n = s.clone(), i = (r, a) => {
      const c = this.associations.get(r);
      c != null && this.associations.set(a, c);
      for (const [l, u] of r.children.entries()) i(u, a.children[l]);
    };
    return i(s, n), n.name += "_instance_" + e.uses[t]++, n;
  }
  _invokeOne(e) {
    const t = Object.values(this.plugins);
    t.push(this);
    for (let s = 0; s < t.length; s++) {
      const n = e(t[s]);
      if (n) return n;
    }
    return null;
  }
  _invokeAll(e) {
    const t = Object.values(this.plugins);
    t.unshift(this);
    const s = [];
    for (let n = 0; n < t.length; n++) {
      const i = e(t[n]);
      i && s.push(i);
    }
    return s;
  }
  getDependency(e, t) {
    const s = e + ":" + t;
    let n = this.cache.get(s);
    if (!n) {
      switch (e) {
        case "scene":
          n = this.loadScene(t);
          break;
        case "node":
          n = this._invokeOne(function(i) {
            return i.loadNode && i.loadNode(t);
          });
          break;
        case "mesh":
          n = this._invokeOne(function(i) {
            return i.loadMesh && i.loadMesh(t);
          });
          break;
        case "accessor":
          n = this.loadAccessor(t);
          break;
        case "bufferView":
          n = this._invokeOne(function(i) {
            return i.loadBufferView && i.loadBufferView(t);
          });
          break;
        case "buffer":
          n = this.loadBuffer(t);
          break;
        case "material":
          n = this._invokeOne(function(i) {
            return i.loadMaterial && i.loadMaterial(t);
          });
          break;
        case "texture":
          n = this._invokeOne(function(i) {
            return i.loadTexture && i.loadTexture(t);
          });
          break;
        case "skin":
          n = this.loadSkin(t);
          break;
        case "animation":
          n = this._invokeOne(function(i) {
            return i.loadAnimation && i.loadAnimation(t);
          });
          break;
        case "camera":
          n = this.loadCamera(t);
          break;
        default:
          if (n = this._invokeOne(function(i) {
            return i != this && i.getDependency && i.getDependency(e, t);
          }), !n)
            throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(s, n);
    }
    return n;
  }
  getDependencies(e) {
    let t = this.cache.get(e);
    if (!t) {
      const s = this, n = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      t = Promise.all(
        n.map(function(i, r) {
          return s.getDependency(e, r);
        })
      ), this.cache.add(e, t);
    }
    return t;
  }
  loadBuffer(e) {
    const t = this.json.buffers[e], s = this.fileLoader;
    if (t.type && t.type !== "arraybuffer")
      throw new Error(
        "THREE.GLTFLoader: " + t.type + " buffer type is not supported."
      );
    if (t.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);
    const n = this.options;
    return new Promise(function(i, r) {
      s.load(Uu.resolveURL(t.uri, n.path), i, void 0, function() {
        r(
          new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".')
        );
      });
    });
  }
  loadBufferView(e) {
    const t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then(function(s) {
      const n = t.byteLength || 0, i = t.byteOffset || 0;
      return s.slice(i, i + n);
    });
  }
  loadAccessor(e) {
    const t = this, s = this.json, n = this.json.accessors[e];
    if (n.bufferView === void 0 && n.sparse === void 0) {
      const r = fg[n.type], a = fl[n.componentType], c = n.normalized === true, l = new a(n.count * r);
      return Promise.resolve(new Ke(l, r, c));
    }
    const i = [];
    return n.bufferView !== void 0 ? i.push(this.getDependency("bufferView", n.bufferView)) : i.push(null), n.sparse !== void 0 && (i.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(i).then(function(r) {
      const a = r[0], c = fg[n.type], l = fl[n.componentType], u = l.BYTES_PER_ELEMENT, h = u * c, d = n.byteOffset || 0, p = n.bufferView !== void 0 ? s.bufferViews[n.bufferView].byteStride : void 0, f = n.normalized === true;
      let m, g;
      if (p && p !== h) {
        const y = Math.floor(d / p), x = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + y + ":" + n.count;
        let v = t.cache.get(x);
        v || (m = new l(a, y * p, n.count * p / u), v = new F1(m, p / u), t.cache.add(x, v)), g = new Yf(v, c, d % p / u, f);
      } else
        a === null ? m = new l(n.count * c) : m = new l(a, d, n.count * c), g = new Ke(m, c, f);
      if (n.sparse !== void 0) {
        const y = fg.SCALAR, x = fl[n.sparse.indices.componentType], v = n.sparse.indices.byteOffset || 0, w = n.sparse.values.byteOffset || 0, S = new x(r[1], v, n.sparse.count * y), T = new l(r[2], w, n.sparse.count * c);
        a !== null && (g = new Ke(g.array.slice(), g.itemSize, g.normalized)), g.normalized = false;
        for (let M = 0, b = S.length; M < b; M++) {
          const R = S[M];
          if (g.setX(R, T[M * c]), c >= 2 && g.setY(R, T[M * c + 1]), c >= 3 && g.setZ(R, T[M * c + 2]), c >= 4 && g.setW(R, T[M * c + 3]), c >= 5)
            throw new Error(
              "THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute."
            );
        }
        g.normalized = f;
      }
      return g;
    });
  }
  loadTexture(e) {
    const t = this.json, s = this.options, i = t.textures[e].source, r = t.images[i];
    let a = this.textureLoader;
    if (r.uri) {
      const c = s.manager.getHandler(r.uri);
      c !== null && (a = c);
    }
    return this.loadTextureImage(e, i, a);
  }
  loadTextureImage(e, t, s) {
    const n = this, i = this.json, r = i.textures[e], a = i.images[t], c = (a.uri || a.bufferView) + ":" + r.sampler;
    if (this.textureCache[c]) return this.textureCache[c];
    const l = this.loadImageSource(t, s).then(function(u) {
      u.flipY = false, u.name = r.name || a.name || "", u.name === "" && typeof a.uri == "string" && a.uri.startsWith("data:image/") === false && (u.name = a.uri);
      const d = (i.samplers || {})[r.sampler] || {};
      return u.magFilter = F2[d.magFilter] || Xt, u.minFilter = F2[d.minFilter] || _n, u.wrapS = k2[d.wrapS] || Mn, u.wrapT = k2[d.wrapT] || Mn, u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== zt && u.minFilter !== Xt, n.associations.set(u, { textures: e }), u;
    }).catch(function() {
      return null;
    });
    return this.textureCache[c] = l, l;
  }
  loadImageSource(e, t) {
    const s = this, n = this.json, i = this.options;
    if (this.sourceCache[e] !== void 0)
      return this.sourceCache[e].then((h) => h.clone());
    const r = n.images[e], a = self.URL || self.webkitURL;
    let c = r.uri || "", l = false;
    if (r.bufferView !== void 0)
      c = s.getDependency("bufferView", r.bufferView).then(function(h) {
        l = true;
        const d = new Blob([h], { type: r.mimeType });
        return c = a.createObjectURL(d), c;
      });
    else if (r.uri === void 0)
      throw new Error(
        "THREE.GLTFLoader: Image " + e + " is missing URI and bufferView"
      );
    const u = Promise.resolve(c).then(function(h) {
      return new Promise(function(d, p) {
        let f = d;
        t.isImageBitmapLoader === true && (f = function(m) {
          const g = new hs(m);
          g.needsUpdate = true, d(g);
        }), t.load(Uu.resolveURL(h, i.path), f, void 0, p);
      });
    }).then(function(h) {
      return l === true && a.revokeObjectURL(c), yr(h, r), h.userData.mimeType = r.mimeType || jO(r.uri), h;
    }).catch(function(h) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", c), h;
    });
    return this.sourceCache[e] = u, u;
  }
  assignTexture(e, t, s, n) {
    const i = this;
    return this.getDependency("texture", s.index).then(function(r) {
      if (!r) return null;
      if (s.texCoord !== void 0 && s.texCoord > 0 && (r = r.clone(), r.channel = s.texCoord), i.extensions[it.KHR_TEXTURE_TRANSFORM]) {
        const a = s.extensions !== void 0 ? s.extensions[it.KHR_TEXTURE_TRANSFORM] : void 0;
        if (a) {
          const c = i.associations.get(r);
          r = i.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(r, a), i.associations.set(r, c);
        }
      }
      return n !== void 0 && (r.colorSpace = n), e[t] = r, r;
    });
  }
  assignFinalMaterial(e) {
    const t = e.geometry;
    let s = e.material;
    const n = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, r = t.attributes.normal === void 0;
    if (e.isPoints) {
      const a = "PointsMaterial:" + s.uuid;
      let c = this.cache.get(a);
      c || (c = new I1(), hn.prototype.copy.call(c, s), c.color.copy(s.color), c.map = s.map, c.sizeAttenuation = false, this.cache.add(a, c)), s = c;
    } else if (e.isLine) {
      const a = "LineBasicMaterial:" + s.uuid;
      let c = this.cache.get(a);
      c || (c = new Qf(), hn.prototype.copy.call(c, s), c.color.copy(s.color), c.map = s.map, this.cache.add(a, c)), s = c;
    }
    if (n || i || r) {
      let a = "ClonedMaterial:" + s.uuid + ":";
      n && (a += "derivative-tangents:"), i && (a += "vertex-colors:"), r && (a += "flat-shading:");
      let c = this.cache.get(a);
      c || (c = s.clone(), i && (c.vertexColors = true), r && (c.flatShading = true), n && (c.normalScale && (c.normalScale.y *= -1), c.clearcoatNormalScale && (c.clearcoatNormalScale.y *= -1)), this.cache.add(a, c), this.associations.set(c, this.associations.get(s))), s = c;
    }
    e.material = s;
  }
  getMaterialType() {
    return t0;
  }
  loadMaterial(e) {
    const t = this, s = this.json, n = this.extensions, i = s.materials[e];
    let r;
    const a = {}, c = i.extensions || {}, l = [];
    if (c[it.KHR_MATERIALS_UNLIT]) {
      const h = n[it.KHR_MATERIALS_UNLIT];
      r = h.getMaterialType(), l.push(h.extendParams(a, i, t));
    } else {
      const h = i.pbrMetallicRoughness || {};
      if (a.color = new Ae(1, 1, 1), a.opacity = 1, Array.isArray(h.baseColorFactor)) {
        const d = h.baseColorFactor;
        a.color.setRGB(d[0], d[1], d[2], Kn), a.opacity = d[3];
      }
      h.baseColorTexture !== void 0 && l.push(t.assignTexture(a, "map", h.baseColorTexture, Ot)), a.metalness = h.metallicFactor !== void 0 ? h.metallicFactor : 1, a.roughness = h.roughnessFactor !== void 0 ? h.roughnessFactor : 1, h.metallicRoughnessTexture !== void 0 && (l.push(
        t.assignTexture(a, "metalnessMap", h.metallicRoughnessTexture)
      ), l.push(
        t.assignTexture(a, "roughnessMap", h.metallicRoughnessTexture)
      )), r = this._invokeOne(function(d) {
        return d.getMaterialType && d.getMaterialType(e);
      }), l.push(
        Promise.all(
          this._invokeAll(function(d) {
            return d.extendMaterialParams && d.extendMaterialParams(e, a);
          })
        )
      );
    }
    i.doubleSided === true && (a.side = bt);
    const u = i.alphaMode || mg.OPAQUE;
    if (u === mg.BLEND ? (a.transparent = true, a.depthWrite = false) : (a.transparent = false, u === mg.MASK && (a.alphaTest = i.alphaCutoff !== void 0 ? i.alphaCutoff : 0.5)), i.normalTexture !== void 0 && r !== Gs && (l.push(t.assignTexture(a, "normalMap", i.normalTexture)), a.normalScale = new qe(1, 1), i.normalTexture.scale !== void 0)) {
      const h = i.normalTexture.scale;
      a.normalScale.set(h, h);
    }
    if (i.occlusionTexture !== void 0 && r !== Gs && (l.push(t.assignTexture(a, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (a.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && r !== Gs) {
      const h = i.emissiveFactor;
      a.emissive = new Ae().setRGB(h[0], h[1], h[2], Kn);
    }
    return i.emissiveTexture !== void 0 && r !== Gs && l.push(t.assignTexture(a, "emissiveMap", i.emissiveTexture, Ot)), Promise.all(l).then(function() {
      const h = new r(a);
      return i.name && (h.name = i.name), yr(h, i), t.associations.set(h, { materials: e }), i.extensions && Fa(n, h, i), h;
    });
  }
  createUniqueName(e) {
    const t = Rt.sanitizeNodeName(e || "");
    return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
  }
  loadGeometries(e) {
    const t = this, s = this.extensions, n = this.primitiveCache;
    function i(a) {
      return s[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a, t).then(function(c) {
        return L2(c, a, t);
      });
    }
    const r = [];
    for (let a = 0, c = e.length; a < c; a++) {
      const l = e[a], u = qO(l), h = n[u];
      if (h) r.push(h.promise);
      else {
        let d;
        l.extensions && l.extensions[it.KHR_DRACO_MESH_COMPRESSION] ? d = i(l) : d = L2(new fs(), l, t), n[u] = { primitive: l, promise: d }, r.push(d);
      }
    }
    return Promise.all(r);
  }
  loadMesh(e) {
    const t = this, s = this.json, n = this.extensions, i = s.meshes[e], r = i.primitives, a = [];
    for (let c = 0, l = r.length; c < l; c++) {
      const u = r[c].material === void 0 ? $O(this.cache) : this.getDependency("material", r[c].material);
      a.push(u);
    }
    return a.push(t.loadGeometries(r)), Promise.all(a).then(function(c) {
      const l = c.slice(0, c.length - 1), u = c[c.length - 1], h = [];
      for (let p = 0, f = u.length; p < f; p++) {
        const m = u[p], g = r[p];
        let y;
        const x = l[p];
        if (g.mode === ai.TRIANGLES || g.mode === ai.TRIANGLE_STRIP || g.mode === ai.TRIANGLE_FAN || g.mode === void 0)
          y = i.isSkinnedMesh === true ? new TN(m, x) : new oe(m, x), y.isSkinnedMesh === true && y.normalizeSkinWeights(), g.mode === ai.TRIANGLE_STRIP ? y.geometry = C2(y.geometry, a_) : g.mode === ai.TRIANGLE_FAN && (y.geometry = C2(y.geometry, Rg));
        else if (g.mode === ai.LINES) y = new NN(m, x);
        else if (g.mode === ai.LINE_STRIP) y = new P1(m, x);
        else if (g.mode === ai.LINE_LOOP) y = new CN(m, x);
        else if (g.mode === ai.POINTS) y = new EN(m, x);
        else
          throw new Error(
            "THREE.GLTFLoader: Primitive mode unsupported: " + g.mode
          );
        Object.keys(y.geometry.morphAttributes).length > 0 && HO(y, i), y.name = t.createUniqueName(i.name || "mesh_" + e), yr(y, i), g.extensions && Fa(n, y, g), t.assignFinalMaterial(y), h.push(y);
      }
      for (let p = 0, f = h.length; p < f; p++)
        t.associations.set(h[p], { meshes: e, primitives: p });
      if (h.length === 1) return i.extensions && Fa(n, h[0], i), h[0];
      const d = new Ze();
      i.extensions && Fa(n, d, i), t.associations.set(d, { meshes: e });
      for (let p = 0, f = h.length; p < f; p++) d.add(h[p]);
      return d;
    });
  }
  loadCamera(e) {
    let t;
    const s = this.json.cameras[e], n = s[s.type];
    if (!n) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return s.type === "perspective" ? t = new yn(
      Zo.radToDeg(n.yfov),
      n.aspectRatio || 1,
      n.znear || 1,
      n.zfar || 2e6
    ) : s.type === "orthographic" && (t = new Gl(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), s.name && (t.name = this.createUniqueName(s.name)), yr(t, s), Promise.resolve(t);
  }
  loadSkin(e) {
    const t = this.json.skins[e], s = [];
    for (let n = 0, i = t.joints.length; n < i; n++)
      s.push(this._loadNodeShallow(t.joints[n]));
    return t.inverseBindMatrices !== void 0 ? s.push(this.getDependency("accessor", t.inverseBindMatrices)) : s.push(null), Promise.all(s).then(function(n) {
      const i = n.pop(), r = n, a = [], c = [];
      for (let l = 0, u = r.length; l < u; l++) {
        const h = r[l];
        if (h) {
          a.push(h);
          const d = new we();
          i !== null && d.fromArray(i.array, l * 16), c.push(d);
        } else
          console.warn(
            'THREE.GLTFLoader: Joint "%s" could not be found.',
            t.joints[l]
          );
      }
      return new k1(a, c);
    });
  }
  loadAnimation(e) {
    const t = this.json, s = this, n = t.animations[e], i = n.name ? n.name : "animation_" + e, r = [], a = [], c = [], l = [], u = [];
    for (let h = 0, d = n.channels.length; h < d; h++) {
      const p = n.channels[h], f = n.samplers[p.sampler], m = p.target, g = m.node, y = n.parameters !== void 0 ? n.parameters[f.input] : f.input, x = n.parameters !== void 0 ? n.parameters[f.output] : f.output;
      m.node !== void 0 && (r.push(this.getDependency("node", g)), a.push(this.getDependency("accessor", y)), c.push(this.getDependency("accessor", x)), l.push(f), u.push(m));
    }
    return Promise.all([
      Promise.all(r),
      Promise.all(a),
      Promise.all(c),
      Promise.all(l),
      Promise.all(u)
    ]).then(function(h) {
      const d = h[0], p = h[1], f = h[2], m = h[3], g = h[4], y = [];
      for (let v = 0, w = d.length; v < w; v++) {
        const S = d[v], T = p[v], M = f[v], b = m[v], R = g[v];
        if (S === void 0) continue;
        S.updateMatrix && S.updateMatrix();
        const N = s._createAnimationTracks(S, T, M, b, R);
        if (N) for (let C = 0; C < N.length; C++) y.push(N[C]);
      }
      const x = new Bg(i, void 0, y);
      return yr(x, n), x;
    });
  }
  createNodeMesh(e) {
    const t = this.json, s = this, n = t.nodes[e];
    return n.mesh === void 0 ? null : s.getDependency("mesh", n.mesh).then(function(i) {
      const r = s._getNodeRef(s.meshCache, n.mesh, i);
      return n.weights !== void 0 && r.traverse(function(a) {
        if (a.isMesh)
          for (let c = 0, l = n.weights.length; c < l; c++)
            a.morphTargetInfluences[c] = n.weights[c];
      }), r;
    });
  }
  loadNode(e) {
    const t = this.json, s = this, n = t.nodes[e], i = s._loadNodeShallow(e), r = [], a = n.children || [];
    for (let l = 0, u = a.length; l < u; l++)
      r.push(s.getDependency("node", a[l]));
    const c = n.skin === void 0 ? Promise.resolve(null) : s.getDependency("skin", n.skin);
    return Promise.all([i, Promise.all(r), c]).then(function(l) {
      const u = l[0], h = l[1], d = l[2];
      d !== null && u.traverse(function(p) {
        p.isSkinnedMesh && p.bind(d, XO);
      });
      for (let p = 0, f = h.length; p < f; p++) u.add(h[p]);
      if (u.userData.pivot !== void 0 && h.length > 0) {
        const p = u.userData.pivot, f = h[0];
        u.pivot = new A().fromArray(p), u.position.x -= p[0], u.position.y -= p[1], u.position.z -= p[2], f.position.set(0, 0, 0), delete u.userData.pivot;
      }
      return u;
    });
  }
  _loadNodeShallow(e) {
    const t = this.json, s = this.extensions, n = this;
    if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
    const i = t.nodes[e], r = i.name ? n.createUniqueName(i.name) : "", a = [], c = n._invokeOne(function(l) {
      return l.createNodeMesh && l.createNodeMesh(e);
    });
    return c && a.push(c), i.camera !== void 0 && a.push(
      n.getDependency("camera", i.camera).then(function(l) {
        return n._getNodeRef(n.cameraCache, i.camera, l);
      })
    ), n._invokeAll(function(l) {
      return l.createNodeAttachment && l.createNodeAttachment(e);
    }).forEach(function(l) {
      a.push(l);
    }), this.nodeCache[e] = Promise.all(a).then(function(l) {
      let u;
      if (i.isBone === true ? u = new w_() : l.length > 1 ? u = new Ze() : l.length === 1 ? u = l[0] : u = new Ht(), u !== l[0])
        for (let h = 0, d = l.length; h < d; h++) u.add(l[h]);
      if (i.name && (u.userData.name = i.name, u.name = r), yr(u, i), i.extensions && Fa(s, u, i), i.matrix !== void 0) {
        const h = new we();
        h.fromArray(i.matrix), u.applyMatrix4(h);
      } else
        i.translation !== void 0 && u.position.fromArray(i.translation), i.rotation !== void 0 && u.quaternion.fromArray(i.rotation), i.scale !== void 0 && u.scale.fromArray(i.scale);
      if (!n.associations.has(u)) n.associations.set(u, {});
      else if (i.mesh !== void 0 && n.meshCache.refs[i.mesh] > 1) {
        const h = n.associations.get(u);
        n.associations.set(u, { ...h });
      }
      return n.associations.get(u).nodes = e, u;
    }), this.nodeCache[e];
  }
  loadScene(e) {
    const t = this.extensions, s = this.json.scenes[e], n = this, i = new Ze();
    s.name && (i.name = n.createUniqueName(s.name)), yr(i, s), s.extensions && Fa(t, i, s);
    const r = s.nodes || [], a = [];
    for (let c = 0, l = r.length; c < l; c++)
      a.push(n.getDependency("node", r[c]));
    return Promise.all(a).then(function(c) {
      for (let u = 0, h = c.length; u < h; u++) {
        const d = c[u];
        d.parent !== null ? i.add(gO(d)) : i.add(d);
      }
      const l = (u) => {
        const h = /* @__PURE__ */ new Map();
        for (const [d, p] of n.associations)
          (d instanceof hn || d instanceof hs) && h.set(d, p);
        return u.traverse((d) => {
          const p = n.associations.get(d);
          p != null && h.set(d, p);
        }), h;
      };
      return n.associations = l(i), i;
    });
  }
  _createAnimationTracks(e, t, s, n, i) {
    const r = [], a = e.name ? e.name : e.uuid, c = [];
    function l(p) {
      p.morphTargetInfluences && c.push(p.name ? p.name : p.uuid);
    }
    Io[i.path] === Io.weights ? (l(e), e.isGroup && e.children.forEach(l)) : c.push(a);
    let u;
    switch (Io[i.path]) {
      case Io.weights:
        u = Tl;
        break;
      case Io.rotation:
        u = Ml;
        break;
      case Io.translation:
      case Io.scale:
        u = Sl;
        break;
      default:
        switch (s.itemSize) {
          case 1:
            u = Tl;
            break;
          case 2:
          case 3:
          default:
            u = Sl;
            break;
        }
        break;
    }
    const h = n.interpolation !== void 0 ? GO[n.interpolation] : ih, d = this._getArrayFromAccessor(s);
    for (let p = 0, f = c.length; p < f; p++) {
      const m = new u(c[p] + "." + Io[i.path], t.array, d, h);
      n.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(m), r.push(m);
    }
    return r;
  }
  _getArrayFromAccessor(e) {
    let t = e.array;
    if (e.normalized) {
      const s = g1(t.constructor), n = new Float32Array(t.length);
      for (let i = 0, r = t.length; i < r; i++) n[i] = t[i] * s;
      t = n;
    }
    return t;
  }
  _createCubicSplineTrackInterpolant(e) {
    e.createInterpolant = function(s) {
      const n = this instanceof Ml ? VO : KA;
      return new n(this.times, this.values, this.getValueSize() / 3, s);
    }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
  }
}
function KO(o, e, t) {
  const s = e.attributes, n = new Qn();
  if (s.POSITION !== void 0) {
    const a = t.json.accessors[s.POSITION], c = a.min, l = a.max;
    if (c !== void 0 && l !== void 0) {
      if (n.set(new A(c[0], c[1], c[2]), new A(l[0], l[1], l[2])), a.normalized) {
        const u = g1(fl[a.componentType]);
        n.min.multiplyScalar(u), n.max.multiplyScalar(u);
      }
    } else {
      console.warn(
        "THREE.GLTFLoader: Missing min/max properties for accessor POSITION."
      );
      return;
    }
  } else return;
  const i = e.targets;
  if (i !== void 0) {
    const a = new A(), c = new A();
    for (let l = 0, u = i.length; l < u; l++) {
      const h = i[l];
      if (h.POSITION !== void 0) {
        const d = t.json.accessors[h.POSITION], p = d.min, f = d.max;
        if (p !== void 0 && f !== void 0) {
          if (c.setX(Math.max(Math.abs(p[0]), Math.abs(f[0]))), c.setY(Math.max(Math.abs(p[1]), Math.abs(f[1]))), c.setZ(Math.max(Math.abs(p[2]), Math.abs(f[2]))), d.normalized) {
            const m = g1(fl[d.componentType]);
            c.multiplyScalar(m);
          }
          a.max(c);
        } else
          console.warn(
            "THREE.GLTFLoader: Missing min/max properties for accessor POSITION."
          );
      }
    }
    n.expandByVector(a);
  }
  o.boundingBox = n;
  const r = new Ti();
  n.getCenter(r.center), r.radius = n.min.distanceTo(n.max) / 2, o.boundingSphere = r;
}
function L2(o, e, t) {
  const s = e.attributes, n = [];
  function i(r, a) {
    return t.getDependency("accessor", r).then(function(c) {
      o.setAttribute(a, c);
    });
  }
  for (const r in s) {
    const a = m1[r] || r.toLowerCase();
    a in o.attributes || n.push(i(s[r], a));
  }
  if (e.indices !== void 0 && !o.index) {
    const r = t.getDependency("accessor", e.indices).then(function(a) {
      o.setIndex(a);
    });
    n.push(r);
  }
  return lt.workingColorSpace !== Kn && "COLOR_0" in s && console.warn(
    `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`
  ), yr(o, e), KO(o, e, t), Promise.all(n).then(function() {
    return e.targets !== void 0 ? WO(o, e.targets, t) : o;
  });
}
const ys = {
  maxSpeed: 14,
  accel: 8,
  brake: 14,
  turnRate: 1.7,
  horseHeight: 2.05,
  riderHeight: 1.66,
  seatOffset: new A(0, 0.33, -0.05),
  gaits: [
    { name: "idle", max: 0.3 },
    { name: "walk", max: 3 },
    { name: "trot", max: 6.5 },
    { name: "canter", max: 10.5 },
    { name: "gallop", max: -1 }
  ],
  camera: { height: 3.2, lookHeight: 1.6, lerp: 4 },
  torch: { color: 16752973, distance: 26, decay: 1.6, intensity: 45 },
  frontFill: { color: 16757598, distance: 13, decay: 1.7, intensity: 11 }
};
const s6 = new yO();
const Qu = Mt(1);
const ft = new we();
const Fi = new gt();
const Wc = new A();
const Hc = new A(1, 1, 1);
const vu = new A(0, 1, 0);
const b6 = ez(0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
const v6 = 55 * Math.PI / 180;
const A6 = 95 * Math.PI / 180;
const W2 = Math.atan2(-0.2, -0.98);
const Pa = new we();
const H2 = new we();
const dr = new we();
const dp = new we();
const pp = new we();
const Ds = new we();
const wg = new we();
const qc = new we();
const pr = new we();
const ri = new we();
const vn = new we();
const xs = new we();
const An = new we();
const zs = new we();
const oi = new we();
const fr = new we();
class i8 {
  hintEl;
  sliderEl;
  clockEl;
  weatherBox;
  reflBox;
  container;
  timeInputCbs = [];
  autoToggleCbs = [];
  weatherToggleCbs = [];
  reflToggleCbs = [];
  constructor(e) {
    const t = document.createElement("div");
    t.id = "bottombar";
    const s = document.createElement("span");
    s.id = "hint";
    const n = (m, g) => {
      const y = document.createElement("label");
      y.className = "tgl";
      const x = document.createElement("input");
      return x.type = "checkbox", x.id = m, y.appendChild(x), y.appendChild(document.createTextNode(` ${g}`)), [y, x];
    }, [i, r] = n("auto-time", "Cycle"), [a, c] = n("weather", "Rain"), [l, u] = n("lake-refl", "Refl"), h = document.createElement("span");
    h.id = "timewrap";
    const d = document.createElement("input");
    d.type = "range", d.id = "time-slider", d.min = "0", d.max = "24", d.step = "0.1", d.value = String(e);
    const p = document.createElement("span");
    p.id = "clock", h.appendChild(document.createTextNode("\u{1F319} ")), h.appendChild(d), h.appendChild(document.createTextNode(" \u2600\uFE0F ")), h.appendChild(p), t.appendChild(s), t.appendChild(i), t.appendChild(a), t.appendChild(l), t.appendChild(h), document.body.appendChild(t);
    const f = () => {
      r.checked = false;
      for (const m of this.autoToggleCbs) m(false);
    };
    d.addEventListener("input", () => {
      f(), this.setClock(Number(d.value));
      for (const m of this.timeInputCbs) m(Number(d.value));
    }), r.addEventListener("change", () => {
      for (const m of this.autoToggleCbs) m(r.checked);
    }), c.addEventListener("change", () => {
      for (const m of this.weatherToggleCbs) m(c.checked);
    }), u.addEventListener("change", () => {
      for (const m of this.reflToggleCbs) m(u.checked);
    }), this.container = t, this.hintEl = s, this.sliderEl = d, this.clockEl = p, this.weatherBox = c, this.reflBox = u, this.setClock(e);
  }
  onTimeInput(e) {
    this.timeInputCbs.push(e);
  }
  onAutoToggle(e) {
    this.autoToggleCbs.push(e);
  }
  onWeatherToggle(e) {
    this.weatherToggleCbs.push(e);
  }
  onReflToggle(e) {
    this.reflToggleCbs.push(e);
  }
  setHint(e) {
    this.hintEl.innerHTML = e;
  }
  get time() {
    return Number(this.sliderEl.value);
  }
  reflectTime(e) {
    this.sliderEl.value = String(Math.round(e * 10) / 10), this.setClock(e);
  }
  reflectWeather(e) {
    this.weatherBox.checked = e;
  }
  reflectRefl(e) {
    this.reflBox.checked = e;
  }
  setClock(e) {
    const t = Math.floor(e) % 24, s = Math.floor((e - Math.floor(e)) * 60);
    this.clockEl.textContent = `${String(t).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  dispose() {
    this.container.remove(), this.timeInputCbs = [], this.autoToggleCbs = [], this.weatherToggleCbs = [], this.reflToggleCbs = [];
  }
}
const u8 = [
  {
    name: "\u2460 Golden Alley",
    pos: new A(0.2, 10.4, -54),
    tgt: new A(-3.4, 5, -110),
    T: 19.9
  },
  {
    name: "\u2461 Alpenglow Summit",
    pos: new A(-2, 2.7, -143),
    tgt: new A(0, 80, -600),
    T: 19.9
  },
  {
    name: "\u2462 Starry Night",
    pos: new A(-4.5, 2.7, -146),
    tgt: new A(2, 30, -400),
    T: 22.4
  }
];
const h8 = [
  {
    name: "\u2460 Golden Hour",
    pos: new A(9.8, 3.4, 11.6),
    tgt: new A(-0.5, 1.7, 0),
    T: 18.4
  },
  {
    name: "\u2461 Front Path",
    pos: new A(1.5, 1.3, 10.6),
    tgt: new A(0.4, 1.9, 1.2),
    T: 15.4
  },
  {
    name: "\u2462 Campfire Night",
    pos: new A(5.6, 1.5, 8.1),
    tgt: new A(2.2, 0.9, 3.9),
    T: 21.3
  },
  {
    name: "\u2463 Chimney Sunset",
    pos: new A(8.8, 2.1, 3.4),
    tgt: new A(1.6, 2.3, -0.3),
    T: 16.9
  },
  {
    name: "\u2464 Dusk Lights",
    pos: new A(-6.4, 2.1, 9.8),
    tgt: new A(0.4, 1.9, 1),
    T: 20.9
  },
  {
    name: "\u2465 Two-Story Cabin",
    pos: new A(-2.6, 3.2, -3.8),
    tgt: new A(-9.6, 2.3, -7.2),
    T: 17.4
  },
  {
    name: "\u2466 Watchtower",
    pos: new A(-6, 8.5, -0.5),
    tgt: new A(9.9, 7.5, -5.6),
    T: 18.2
  },
  {
    name: "\u2467 Hay Pen",
    pos: new A(4.6, 1.6, 8.2),
    tgt: new A(9, 1.1, 4.8),
    T: 15.8
  },
  {
    name: "\u2468 Stable Yard",
    pos: new A(1, 2.4, 13.2),
    tgt: new A(10.2, 1.7, 10.6),
    T: 17
  },
  {
    name: "\u2469 The Inn",
    pos: new A(-7.8, 4.2, 1.5),
    tgt: new A(-19, 2.8, -3.8),
    T: 17.5
  },
  {
    name: "\u246A The Hall",
    pos: new A(-1.1, 3.6, -6.9),
    tgt: new A(8.2, 2, -16.8),
    T: 16.8
  },
  {
    name: "\u246B School",
    pos: new A(-8.4, 3, 6.1),
    tgt: new A(-12.5, 2, 13.3),
    T: 15.8
  },
  {
    name: "\u246C Hospital",
    pos: new A(9.2, 3.2, -2.5),
    tgt: new A(18.3, 2.2, -1),
    T: 17.2
  },
  {
    name: "\u246D Smithy",
    pos: new A(13, 3.4, -6),
    tgt: new A(16.8, 0.8, -12.2),
    T: 16.5
  },
  {
    name: "\u246E Barn",
    pos: new A(-3.2, 3, -6.9),
    tgt: new A(-4, 2.2, -17),
    T: 17
  },
  {
    name: "\u246F Granary",
    pos: new A(-8.6, 2.4, 1.7),
    tgt: new A(-14.6, 1.8, 5.6),
    T: 18
  }
];
const __UI_CSS = ':root{color-scheme:dark}*{margin:0;padding:0;box-sizing:border-box}html,body{width:100%;height:100%;overflow:hidden;background:#0e1410;font-family:ui-monospace,Menlo,monospace}canvas{display:block}#bottombar{position:fixed;left:0;right:0;bottom:0;z-index:12;pointer-events:none;display:flex;align-items:center;justify-content:center;gap:24px;padding:7px 16px;color:#f2ecda;font-family:EB Garamond,Georgia,serif;font-size:13px;letter-spacing:.02em;text-shadow:0 1px 3px #000d,0 0 7px #0009;white-space:nowrap}#bottombar #timewrap{pointer-events:auto;display:flex;align-items:center;gap:8px;font-size:15px}#bottombar #clock{font-size:13px;opacity:.92;min-width:40px}#bottombar input[type=range]{width:130px;height:16px;accent-color:#d8a24a;cursor:pointer;vertical-align:middle}#bottombar .tgl{pointer-events:auto;display:flex;align-items:center;gap:5px;cursor:pointer}#bottombar .tgl input{accent-color:#d8a24a;cursor:pointer;margin:0}#loading{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;transition:opacity .6s;font-size:14px;background:radial-gradient(ellipse at center,#20160a,#0a0703);color:#e7d3a3;font-family:EB Garamond,Georgia,serif}#loading h2{font-family:Cinzel,Georgia,serif;font-size:19px;letter-spacing:.12em;text-shadow:0 1px 3px #000a}#ltext{font-size:13px;opacity:.85;font-style:italic}#bar{width:320px;height:6px;border-radius:3px;overflow:hidden;border:1px solid #6e4f27;background:#0004}#bar>i{display:block;height:100%;width:0%;background:linear-gradient(90deg,#7a3410,#d8a24a);transition:width .2s}#loading.hidden{opacity:0;pointer-events:none}#gpugate{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;padding:0 24px;text-align:center;background:radial-gradient(ellipse at center,#20160a,#0a0703);color:#e7d3a3;font-family:EB Garamond,Georgia,serif}#gpugate h2{font-family:Cinzel,Georgia,serif;font-size:20px;letter-spacing:.12em;text-shadow:0 1px 3px #000a;color:#d8a24a}#gpugate .why{font-size:14px;opacity:.9;white-space:pre-wrap;max-width:560px}#gpugate .hint{font-size:13px;opacity:.7;font-style:italic;white-space:pre-wrap;max-width:560px}#select{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#1a1208e0,#08060399)}#select.show{display:flex}#select .panel{position:relative;font-family:Cinzel,Georgia,serif;color:#3a2614;width:min(460px,92vw);padding:32px 40px 30px;border-radius:6px;border:2px solid #6e4f27;background:repeating-linear-gradient(0deg,#00000006 0 3px,#ffffff05 3px 6px),radial-gradient(135% 120% at 50% 0%,#f4e7c6,#e7d3a3 55%,#d3b985);box-shadow:0 30px 90px #000c,inset 0 0 70px #9c7637aa,inset 0 0 0 4px #efe1bd}#select .panel:before{content:"";position:absolute;inset:0;border-radius:6px;pointer-events:none;box-shadow:inset 0 0 46px 10px #5b3c1455}#select h1{font-size:23px;letter-spacing:.14em;color:#5a2c0c;text-align:center;text-shadow:0 1px 0 #fff6df}#select .sub{text-align:center;color:#6b4e2a;font-style:italic;font-size:13px;margin:8px 0 6px;font-family:EB Garamond,serif}#select .rule{height:0;border:0;border-top:2px solid #8a6a3577;margin:16px 10%}#select button.primary{display:block;margin:4px auto 0;padding:13px 46px;border-radius:4px;cursor:pointer;font-family:Cinzel,serif;font-size:15px;letter-spacing:.08em;color:#f6ead0;border:1.5px solid #4f2107;background:linear-gradient(#9a4a14,#7a3410);box-shadow:0 3px 10px #0008,inset 0 1px #fff3;transition:all .15s}#select button.primary:hover{background:linear-gradient(#a85518,#8a3c12)}#quest{position:fixed;top:14px;left:16px;z-index:12;max-width:min(340px,70vw);color:#f2ecda;font-family:EB Garamond,Georgia,serif;font-size:14.5px;line-height:1.4;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,1px 1px 0 #000c,-1px 1px 0 #000c,1px -1px 0 #000c,-1px -1px 0 #000c,0 0 6px #000e,0 0 12px #000c;opacity:0;transform:translateY(-6px);transition:opacity .45s,transform .45s;pointer-events:none}#quest.on{opacity:1;transform:none}#quest b{display:block;font-family:Cinzel,Georgia,serif;font-size:11.5px;letter-spacing:.16em;color:#ffd98a;margin-bottom:2px}#prompt{position:fixed;left:50%;bottom:46px;transform:translate(-50%) translateY(6px);z-index:12;padding:4px 8px;color:#f2e5c4;font-family:EB Garamond,Georgia,serif;font-size:15px;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,1px 1px 0 #000c,-1px 1px 0 #000c,1px -1px 0 #000c,-1px -1px 0 #000c,0 0 6px #000e,0 0 12px #000c;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}#prompt.on{opacity:1;transform:translate(-50%)}#prompt kbd{display:inline-block;padding:0 6px;margin-right:7px;border-radius:3px;border:1px solid #d8a24a;color:#ffd98a;font-family:ui-monospace,Menlo,monospace;font-size:13px;font-weight:700}#note{position:fixed;inset:0;z-index:32;display:flex;align-items:center;justify-content:center;background:#08060366}#note .panel{position:relative;font-family:Cinzel,Georgia,serif;color:#3a2614;width:min(430px,90vw);padding:26px 34px;border-radius:6px;border:2px solid #6e4f27;background:repeating-linear-gradient(0deg,#00000006 0 3px,#ffffff05 3px 6px),radial-gradient(135% 120% at 50% 0%,#f4e7c6,#e7d3a3 55%,#d3b985);box-shadow:0 30px 90px #000c,inset 0 0 70px #9c7637aa,inset 0 0 0 4px #efe1bd}#note h2{font-size:17px;letter-spacing:.1em;color:#5a2c0c;text-align:center;text-shadow:0 1px 0 #fff6df}#note p{margin:12px 2px 18px;font-family:EB Garamond,Georgia,serif;font-size:14.5px;line-height:1.55;color:#54401f;font-style:italic}#note button.primary{display:block;margin:0 auto;padding:10px 34px;border-radius:4px;cursor:pointer;font-family:Cinzel,serif;font-size:13.5px;letter-spacing:.08em;color:#f6ead0;border:1.5px solid #4f2107;background:linear-gradient(#9a4a14,#7a3410);box-shadow:0 3px 10px #0008,inset 0 1px #fff3;transition:all .15s}#note button.primary:hover{background:linear-gradient(#a85518,#8a3c12)}#toasts{position:fixed;top:16px;left:50%;transform:translate(-50%);z-index:34;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}#toasts .toast{padding:2px 8px;color:#f2e5c4;font-family:EB Garamond,Georgia,serif;font-size:16.5px;text-shadow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,1px 1px 0 #000c,-1px 1px 0 #000c,1px -1px 0 #000c,-1px -1px 0 #000c,0 0 6px #000e,0 0 12px #000c;opacity:0;transform:translateY(-8px);transition:opacity .35s,transform .35s}#toasts .toast.on{opacity:1;transform:none}#fade{position:fixed;inset:0;z-index:40;background:#060402;opacity:0;pointer-events:none;transition:opacity .7s ease}#fade.on{opacity:1;pointer-events:auto}\n';
function __ensureUIStyle() {
  if (!document.querySelector("style[data-catoo-ui]")) {
    const s = document.createElement("style");
    s.dataset.catooUi = "";
    s.textContent = __UI_CSS;
    document.head.appendChild(s);
  }
}
function createBottomControlBar(params = {}) {
  const {
    container = document.body,
    /*! Packaging mount; original used body. */
    hour = 16.3
    /*! Original initial hour. */
  } = params;
  __ensureUIStyle();
  const b = new i8(hour);
  if (container !== document.body) container.appendChild(b.container);
  return b;
}
export {
  createBottomControlBar
};
