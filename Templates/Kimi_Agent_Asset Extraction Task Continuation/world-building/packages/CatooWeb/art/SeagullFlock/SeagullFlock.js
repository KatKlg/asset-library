/**
 * SeagullFlock — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/SeagullFlock.js
import * as THREE2 from "three/webgpu";
import { uniform, vec3 as vec32 } from "three/tsl";

// output/app/world/birds.js
import * as THREE from "three/webgpu";
import {
  Fn,
  attribute,
  varying,
  texture,
  float,
  vec3,
  normalize,
  cross,
  dot,
  mix,
  smoothstep,
  max,
  abs,
  clamp,
  sign,
  sin,
  cos,
  pow,
  positionGeometry,
  normalGeometry,
  positionWorld,
  cameraPosition
} from "three/tsl";
var SPAN_STATIONS = 7;
function appendGull(g, out) {
  const { positions, normals, shapes, orbits, flights, drifts, indices } = out;
  const vert = (px, py, pz, nx, ny, nz, side, span, part) => {
    positions.push(px, py, pz);
    normals.push(nx, ny, nz);
    shapes.push(side, span, part);
    orbits.push(g.cx, g.cz, g.radius, g.alt);
    flights.push(g.omega, g.phase, g.flapOff, g.scale);
    drifts.push(g.driftR, g.driftW, g.driftP, g.bob);
    return positions.length / 3 - 1;
  };
  const RINGS = [
    // u,     z,      r
    [0, -0.34, 0.01],
    [0.14, -0.26, 0.038],
    [0.32, -0.14, 0.064],
    [0.5, -0.02, 0.074],
    [0.66, 0.09, 0.068],
    [0.8, 0.18, 0.05],
    [0.91, 0.25, 0.038],
    [1, 0.32, 0.012]
  ];
  const SIDES = 7;
  const ringStart = [];
  for (const [, z, r] of RINGS) {
    const base = positions.length / 3;
    ringStart.push(base);
    for (let s = 0; s < SIDES; s++) {
      const a = s / SIDES * Math.PI * 2;
      const cx = Math.cos(a), sy = Math.sin(a);
      vert(cx * r * 1.15, sy * r * 0.86 - 0.012, z, cx, sy, 0, 0, 0, 0);
    }
  }
  for (let i = 0; i < RINGS.length - 1; i++) {
    const a = ringStart[i], b = ringStart[i + 1];
    for (let s = 0; s < SIDES; s++) {
      const s2 = (s + 1) % SIDES;
      indices.push(a + s, b + s, a + s2, a + s2, b + s, b + s2);
    }
  }
  for (const side of [-1, 1]) {
    const le = [], te = [];
    for (let i = 0; i < SPAN_STATIONS; i++) {
      const t = i / (SPAN_STATIONS - 1);
      const x = side * (0.055 + 0.945 * Math.pow(t, 0.98));
      const leZ = 0.115 - 0.3 * Math.pow(t, 1.35);
      const chord = 0.245 * (1 - 0.8 * Math.pow(t, 1.25));
      const y = 0.026 * (1 - t);
      le.push(vert(x, y, leZ, 0, 1, 0, side, t, 1));
      te.push(vert(x, y, leZ - chord, 0, 1, 0, side, t, 1));
    }
    for (let i = 0; i < SPAN_STATIONS - 1; i++) {
      if (side > 0) indices.push(le[i], te[i], le[i + 1], le[i + 1], te[i], te[i + 1]);
      else indices.push(le[i], le[i + 1], te[i], te[i], le[i + 1], te[i + 1]);
    }
  }
  const tRoot = vert(0, -6e-3, -0.28, 0, 1, 0, 0, 0, 2);
  const tL = vert(-0.085, -6e-3, -0.53, 0, 1, 0, 0, 0, 2);
  const tR = vert(0.085, -6e-3, -0.53, 0, 1, 0, 0, 0, 2);
  const tM = vert(0, -6e-3, -0.56, 0, 1, 0, 0, 0, 2);
  indices.push(tRoot, tL, tM, tRoot, tM, tR);
}
function makeGulls(terrain, rig, atmosphere, shadow, land, opening, cfg) {
  const eye = opening.eye;
  const view = Math.atan2(opening.dir.y, opening.dir.x);
  const srgb = (r, g, b) => {
    const c = new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
    return vec3(c.r, c.g, c.b);
  };
  let seed = 20260818;
  const rand = () => (seed = seed * 48271 % 2147483647) / 2147483647;
  const rng = (a, b) => a + rand() * (b - a);
  const centres = [];
  const wanted = Math.max(2, Math.round(cfg.groups));
  const near = (r0, r1) => {
    for (let guard = 0; guard < 600; guard++) {
      const a = view + rng(-0.96, 0.96), r = rng(r0, r1);
      const x = eye.x + Math.cos(a) * r, z = eye.z + Math.sin(a) * r;
      const dS = terrain.shoreAt(x, z);
      if (dS > 130 || dS < -160) continue;
      return { x, z };
    }
    return null;
  };
  for (const [r0, r1] of [[20, 42], [70, 140]]) {
    const c = near(r0, r1);
    if (c) centres.push(c);
  }
  for (let guard = 0; guard < 6e3 && centres.length < wanted; guard++) {
    const x = rng(-820, 820), z = rng(-820, 820);
    const dS = terrain.shoreAt(x, z);
    if (dS > 50 || dS < -170) continue;
    if (centres.some((c) => (c.x - x) ** 2 + (c.z - z) ** 2 < 140 * 140)) continue;
    centres.push({ x, z });
  }
  if (centres.length === 0) centres.push({ x: eye.x, z: eye.z });
  const out = { positions: [], normals: [], shapes: [], orbits: [], flights: [], drifts: [], indices: [] };
  const bag = [];
  centres.forEach((c, i) => bag.push(i, ...i < 2 ? [i] : []));
  for (let i = 0; i < cfg.count; i++) {
    const gi = bag[i % bag.length];
    const c = centres[gi];
    const home = gi < 2;
    const sgn2 = rand() < 0.5 ? -1 : 1;
    const radius = home ? rng(8, 19) : rng(16, 62);
    const speed = rng(8.5, 13);
    const jit = home ? 10 : 26;
    appendGull({
      cx: c.x + rng(-jit, jit),
      cz: c.z + rng(-jit, jit),
      radius,
      // 与眼睛同高的鸥，背景是海——白鸟叠在白碎浪上
      // 就消失了。六米高是天空的下沿。
      alt: Math.max(0, terrain.heightAt(c.x, c.z)) + (home ? rng(6, 21) : rng(7, 46)),
      omega: sgn2 * speed / radius,
      // v = ωr，转弯保持能飞
      phase: rng(0, Math.PI * 2),
      flapOff: rng(0, 1),
      // 局部翼展 ±1，所以这是半翼展：1.24–1.56 米，
      // 精确到厘米的银鸥。鸟读起来小时很想往上作弊；
      // 信天翁那么大的鸥，在第一次穿过棕榈时就会露馅。
      scale: rng(0.62, 0.78),
      driftR: rng(8, 34),
      driftW: rng(0.02, 0.055) * (rand() < 0.5 ? -1 : 1),
      driftP: rng(0, Math.PI * 2),
      bob: rng(0.8, 3.4)
    }, out);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(out.positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(out.normals, 3));
  geometry.setAttribute("aShape", new THREE.Float32BufferAttribute(out.shapes, 3));
  geometry.setAttribute("aOrbit", new THREE.Float32BufferAttribute(out.orbits, 4));
  geometry.setAttribute("aFlight", new THREE.Float32BufferAttribute(out.flights, 4));
  geometry.setAttribute("aDrift", new THREE.Float32BufferAttribute(out.drifts, 4));
  geometry.setIndex(out.indices);
  const material = new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide });
  const shape = attribute("aShape", "vec3");
  const orbit = attribute("aOrbit", "vec4");
  const flight = attribute("aFlight", "vec4");
  const drift = attribute("aDrift", "vec4");
  const timeU = rig.time;
  const side = shape.x, span = shape.y;
  const omega = flight.x, phase = flight.y, flapOff = flight.z, scale = flight.w;
  const cx = orbit.x.add(drift.x.mul(cos(drift.y.mul(timeU).add(drift.z))));
  const cz = orbit.y.add(drift.x.mul(sin(drift.y.mul(timeU).mul(0.83).add(drift.z.mul(1.7)))));
  const R = orbit.z.mul(sin(timeU.mul(0.11).add(phase)).mul(0.18).add(1));
  const ang = phase.add(omega.mul(timeU));
  const ca = cos(ang), sa = sin(ang);
  const bobPh = timeU.mul(0.37).add(phase.mul(2.1));
  const alt = orbit.w.add(drift.w.mul(sin(bobPh))).add(sin(timeU.mul(0.13).add(phase)).mul(0.6));
  const centre = vec3(cx.add(R.mul(ca)), alt, cz.add(R.mul(sa)));
  const sgn = clamp(omega.mul(1e4), -1, 1);
  const climb = drift.w.mul(0.37).mul(cos(bobPh)).div(max(abs(omega).mul(R), 0.5));
  const fwd = normalize(vec3(sa.negate().mul(sgn), climb, ca.mul(sgn)));
  const right0 = normalize(cross(vec3(0, 1, 0), fwd));
  const up0 = cross(fwd, right0);
  const bank = sgn.mul(sin(timeU.mul(0.29).add(phase)).mul(0.13).add(0.4));
  const cb = cos(bank), sb = sin(bank);
  const right = right0.mul(cb).add(up0.mul(sb));
  const up = up0.mul(cb).sub(right0.mul(sb));
  const burst = smoothstep(
    0.52,
    0.86,
    sin(timeU.mul(0.21).add(flapOff.mul(6.3))).mul(0.5).add(0.5)
  );
  const beat = timeU.mul(17).add(flapOff.mul(11)).sub(span.mul(1.5));
  const flapA = float(0.13).sub(span.mul(span).mul(0.3)).add(burst.mul(0.62).mul(sin(beat))).mul(side);
  const twistA = burst.mul(0.34).mul(cos(beat)).mul(span).negate();
  const deform = (v) => {
    const cw = cos(twistA), sw = sin(twistA);
    const y1 = v.y.mul(cw).sub(v.z.mul(sw));
    const z1 = v.y.mul(sw).add(v.z.mul(cw));
    const cf = cos(flapA), sf = sin(flapA);
    return vec3(v.x.mul(cf).sub(y1.mul(sf)), v.x.mul(sf).add(y1.mul(cf)), z1);
  };
  const toWorld = (d) => right.mul(d.x).add(up.mul(d.y)).add(fwd.mul(d.z));
  material.positionNode = centre.add(toWorld(deform(positionGeometry)).mul(scale));
  const vN = varying(normalize(toWorld(deform(normalGeometry))));
  const vShape = varying(shape);
  material.colorNode = Fn(() => {
    const part = vShape.z, sp = vShape.y;
    const white = srgb(0.92, 0.92, 0.9);
    const mantle = srgb(0.58, 0.62, 0.66);
    const tip = srgb(0.1, 0.1, 0.11);
    const wing = mix(white, mantle, smoothstep(0.1, 0.55, sp)).toVar();
    wing.assign(mix(wing, tip, smoothstep(0.76, 0.9, sp)));
    const isWing = smoothstep(0.5, 1, part).mul(smoothstep(1.5, 1.2, part));
    const albedo = mix(white, wing, isWing).toVar();
    const V = normalize(cameraPosition.sub(positionWorld));
    const N = normalize(vN).mul(sign(dot(normalize(vN), V))).toVar();
    const L = rig.sunDir;
    const ndl = dot(N, L);
    const diffuse = max(ndl, 0).add(max(ndl.negate(), 0).mul(0.3));
    const lit = shadow ? texture(shadow.tex, positionWorld.xz.div(land.worldScale)).level(0).x : float(1);
    const sunRad = rig.sunColor.mul(rig.sunStrength).toVar();
    const skyRad = atmosphere.inscatter(vec3(0, 1, 0)).mul(rig.skyStrength).add(rig.moonFill).toVar();
    const groundRad = skyRad.mul(0.26).toVar();
    const ambient = mix(groundRad, skyRad, N.y.mul(0.5).add(0.5));
    const through = pow(clamp(dot(V.negate(), L), 0, 1), 4).mul(isWing).mul(0.7).mul(lit);
    const shaded = albedo.mul(sunRad.mul(diffuse.mul(lit).add(0.05)).add(ambient)).add(albedo.mul(sunRad).mul(through));
    return atmosphere.aerial(shaded, positionWorld, cameraPosition);
  })();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  return { mesh, material };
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

// .tmp/extract/entries/SeagullFlock.js
function defaultRig() {
  return {
    time: uniform(0),
    sunDir: uniform(new THREE2.Vector3(0.4, 0.55, 0.6).normalize()),
    sunColor: uniform(new THREE2.Color(1, 0.79, 0.58)),
    sunStrength: uniform(2),
    skyStrength: uniform(0.45),
    moonFill: uniform(new THREE2.Color(0, 0, 0)),
    moonDir: uniform(new THREE2.Vector3(-0.4, 0.55, -0.6).normalize()),
    moonRad: uniform(new THREE2.Color(0, 0, 0))
  };
}
function defaultAtmosphere() {
  return {
    inscatter: () => vec32(0.42, 0.52, 0.65),
    aerial: (color) => color,
    sample: () => vec32(0.42, 0.52, 0.65)
  };
}
var clone = (value) => JSON.parse(JSON.stringify(value));
function createSeagullFlock(params = {}) {
  const terrain = params.terrain ?? { shoreAt: () => 0, heightAt: () => 0 };
  const rig = params.rig ?? defaultRig();
  const atmosphere = params.atmosphere ?? defaultAtmosphere();
  const shadow = params.shadow ?? null;
  const land = params.land ?? clone(world.land);
  const opening = params.opening ?? { eye: { x: 0, y: 0 }, dir: { x: 1, y: 0 } };
  const config = params.config ?? clone(world.birds);
  const result = makeGulls(terrain, rig, atmosphere, shadow, land, opening, config);
  return { ...result, update(t) {
    rig.time.value = t;
  } };
}
export {
  createSeagullFlock
};
