import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { random, mesh, sphere, cylinderBetween, makePine, makeTemple, makeGate, makeLantern } from './art.js';

export const SHRINE = { x: -5.5, z: 4.2 };
export const RELIC = { x: 5.4, z: -34.5 };
export const BOSS_HOME = { x: 0, z: -49 };

export function pathCenter(z) { return Math.sin(z * 0.074) * 2.5; }
export function heightAt(x, z) {
  const rise = Math.max(0, Math.min(1, (-z - 4) / 28)) * 3.7;
  const wave = Math.sin(z * 0.19) * 0.13 + Math.sin(x * 0.35) * 0.06;
  const side = Math.max(0, Math.abs(x - pathCenter(z)) - 6);
  const natural = rise + wave + Math.sin(z * 0.18 + x * 0.25) * side * 0.09;
  const courtyard = Math.max(0, 1 - Math.max(0, Math.hypot(x, z + 50) - 7.8) / 1.6);
  return natural * (1 - courtyard) + 3.83 * courtyard;
}

function mountainGeometry(seed, radius, height, depth) {
  const rng = random(seed), segments = 30, levels = 28;
  const positions = [], colors = [], indices = [];
  const uvs = [];
  const angles = Array.from({ length: segments }, () => 0.68 + rng() * 0.45);
  const offsetX = rng() * radius * 0.7, offsetZ = rng() * radius * 0.3;
  const far = clampDepth(depth);
  const base = new THREE.Color('#71836c').lerp(new THREE.Color('#c6cebb'), far), dark = new THREE.Color('#3d5b48').lerp(new THREE.Color('#9cab91'), far);
  for (let y = 0; y <= levels; y++) {
    const t = y / levels;
    const taper = Math.pow(1 - t, 0.53) * (0.87 + Math.sin(t * 10 + seed) * 0.09);
    for (let s = 0; s <= segments; s++) {
      const a = s / segments * Math.PI * 2;
      const r = radius * taper * angles[s % segments] * (0.93 + rng() * 0.14);
      positions.push(Math.cos(a) * r + offsetX * t * t, t * height - (t < 0.99 ? rng() * height * 0.025 : 0), Math.sin(a) * r + offsetZ * t);
      uvs.push(s / segments, t);
      const amount = Math.min(0.95, Math.max(0, (0.48 + Math.cos(a * 7 + Math.sin(t * 6) * 0.5) * 0.19 + rng() * 0.18) * (0.6 + t * 0.25)));
      const c = base.clone().lerp(dark, amount).lerp(new THREE.Color('#e2e1d2'), Math.pow(1 - t, 2) * 0.8);
      colors.push(c.r, c.g, c.b);
    }
  }
  for (let y = 0; y < levels; y++) for (let s = 0; s < segments; s++) {
    const a = y * (segments + 1) + s, b = a + segments + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geo.setIndex(indices); geo.computeVertexNormals();
  return geo;
}

function cliffWashTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 1024;
  const ctx = canvas.getContext('2d'), rng = random(809);
  ctx.fillStyle = '#f0f0e4'; ctx.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 220; i++) {
    const x = rng() * 512, y = rng() * 1000, length = 70 + rng() * 390;
    const gradient = ctx.createLinearGradient(x, y, x + 9, y + length);
    gradient.addColorStop(0, 'rgba(67,82,60,0)'); gradient.addColorStop(0.17, `rgba(67,82,60,${0.09 + rng() * 0.21})`); gradient.addColorStop(1, 'rgba(67,82,60,0)');
    ctx.strokeStyle = gradient; ctx.lineWidth = 1 + rng() * 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 11 + rng() * 8, y + length * 0.27, x - 12 + rng() * 6, y + length * 0.56, x + rng() * 10, y + length); ctx.stroke();
  }
  for (let i = 0; i < 16000; i++) {
    const x = rng() * 512, y = rng() * 1024;
    ctx.fillStyle = `rgba(58,76,52,${0.03 + rng() * 0.12})`; ctx.fillRect(x, y, 0.5 + rng() * 2, 1 + rng() * 5);
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function clampDepth(depth) { return Math.max(0, Math.min(1, (-depth - 45) / 110)); }

function washMaterial(material, amount = 0.25) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vInkPos;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vInkPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = `varying vec3 vInkPos;
      float inkHash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      float inkNoise(vec3 p){ vec3 i=floor(p);vec3 f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(inkHash(i),inkHash(i+vec3(1,0,0)),f.x),mix(inkHash(i+vec3(0,1,0)),inkHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(inkHash(i+vec3(0,0,1)),inkHash(i+vec3(1,0,1)),f.x),mix(inkHash(i+vec3(0,1,1)),inkHash(i+vec3(1,1,1)),f.x),f.y),f.z); }
    ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float wash = inkNoise(vInkPos*1.8)*0.5+inkNoise(vInkPos*5.0)*0.28+inkNoise(vInkPos*17.0)*0.22;
      float strokes = smoothstep(0.88,1.0,sin(vInkPos.y*13.0+vInkPos.x*4.0+inkNoise(vInkPos*1.3)*16.0));
      diffuseColor.rgb *= 1.0 - ${amount.toFixed(2)} + wash * ${amount.toFixed(2)} * 1.5 - strokes*0.045;
    `);
  };
  material.customProgramCacheKey = () => `inkwash-${amount}`;
  return material;
}

function groundGeometry() {
  const cols = 70, rows = 130, vertices = [], colors = [], indices = [];
  const rng = random(799);
  const light = new THREE.Color('#8f997b'), dark = new THREE.Color('#636f51');
  for (let j = 0; j <= rows; j++) {
    const z = 25 - j / rows * 96;
    const width = 16 + Math.sin(z * 0.17) * 2 + Math.cos(z * 0.1) * 1.8;
    for (let i = 0; i <= cols; i++) {
      const u = i / cols * 2 - 1;
      const x = pathCenter(z) + u * width;
      let y = heightAt(x, z);
      if (Math.abs(u) > 0.87) y -= Math.pow((Math.abs(u) - 0.87) / 0.13, 1.8) * 7;
      vertices.push(x, y, z);
      const col = light.clone().lerp(dark, Math.min(1, Math.abs(u) * 0.5 + rng() * 0.15 + (Math.sin(z * 0.9 + x) + 1) * 0.07));
      colors.push(col.r, col.g, col.b);
    }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + cols + 1; indices.push(a, a + 1, b, a + 1, b + 1, b); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); geo.setIndex(indices); geo.computeVertexNormals();
  return geo;
}

function bakeStatic(root) {
  root.updateMatrixWorld(true);
  const buckets = new Map();
  root.traverse(object => {
    if (!object.isMesh || Array.isArray(object.material)) return;
    const material = object.material;
    const key = material.uuid;
    if (!buckets.has(key)) buckets.set(key, { material, geometries: [] });
    const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
    geometry.applyMatrix4(object.matrixWorld);
    if (!geometry.getAttribute('uv')) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geometry.getAttribute('position').count * 2), 2));
    if (!material.vertexColors && geometry.getAttribute('color')) geometry.deleteAttribute('color');
    buckets.get(key).geometries.push(geometry);
  });
  const output = new THREE.Group();
  for (const { material, geometries } of buckets.values()) {
    const geo = mergeGeometries(geometries, false);
    if (geo) { const combined = new THREE.Mesh(geo, material); combined.castShadow = true; combined.receiveShadow = true; output.add(combined); }
    geometries.forEach(g => g.dispose());
  }
  // Original geometries are no longer rendered; materials remain shared with the baked world.
  const originals = new Set(); root.traverse(o => { if (o.isMesh) originals.add(o.geometry); }); originals.forEach(g => g.dispose());
  return output;
}

function cloudTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const gradient = ctx.createRadialGradient(128, 64, 0, 128, 64, 110);
  gradient.addColorStop(0, 'rgba(232,229,215,0.65)'); gradient.addColorStop(0.45, 'rgba(232,229,215,0.26)'); gradient.addColorStop(1, 'rgba(232,229,215,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 256, 128);
  return new THREE.CanvasTexture(c);
}

export function createWorld(scene, mat) {
  const rng = random(68);
  const colliders = [];
  const staticRoot = new THREE.Group();
  const terrainMat = washMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }), 0.2);
  washMaterial(mat.stone, 0.3); washMaterial(mat.lightStone, 0.16); washMaterial(mat.moss, 0.2);
  mesh(groundGeometry(), terrainMat, staticRoot);
  const stoneGeometries = [new THREE.DodecahedronGeometry(1, 0), new THREE.IcosahedronGeometry(1, 0), new THREE.IcosahedronGeometry(1, 1)];
  // Broken sandstone paving follows the route from the rain gauge shrine to the old hall.
  for (let row = 0; row < 95; row++) {
    const z = 19 - row * 0.85;
    for (let col = 0; col < 5; col++) {
      if (rng() < 0.12) continue;
      const x = pathCenter(z) + (col - 2) * 0.91 + (rng() - 0.5) * 0.22;
      const tile = mesh(new THREE.BoxGeometry(0.68 + rng() * 0.24, 0.08 + rng() * 0.07, 0.57 + rng() * 0.25), rng() > 0.4 ? mat.lightStone : mat.stone, staticRoot, [x, heightAt(x, z) + 0.065, z]);
      tile.rotation.y = (rng() - 0.5) * 0.22; tile.rotation.z = (rng() - 0.5) * 0.04;
    }
  }
  // Angular outcrops frame the soft wash of the distance.
  for (let i = 0; i < 120; i++) {
    const z = 24 - rng() * 93;
    const side = i % 2 ? 1 : -1;
    const x = pathCenter(z) + side * (7.5 + rng() * 10);
    const size = 0.45 + rng() * rng() * 3.1;
    const rock = mesh(stoneGeometries[i % 3], i % 4 === 0 ? mat.moss : mat.stone, staticRoot,
      [x, heightAt(x, z) - size * 0.18, z], [size * (1 + rng()), size * (0.7 + rng() * 1.3), size * (0.7 + rng())]);
    rock.rotation.set(rng(), rng() * 6, rng() * 0.4);
    if (size > 0.9) colliders.push({ x, z, radius: size * 0.8 });
  }
  // Ground cover is deliberately sparse; negative space keeps the trail legible.
  const grassMat = new THREE.MeshStandardMaterial({ color: '#767b59', side: THREE.DoubleSide, roughness: 1 });
  const grassVertices = [];
  for (let i = 0; i < 1700; i++) {
    const z = 24 - rng() * 92, x = pathCenter(z) + (rng() - 0.5) * 29;
    if (Math.abs(x - pathCenter(z)) < 2.7 || Math.abs(x) < 5 && z < -43) continue;
    const y = heightAt(x, z) + 0.03, h = 0.13 + rng() * 0.45;
    const angle = rng() * 6.28, w = 0.06 + rng() * 0.035;
    const dx = Math.cos(angle) * w, dz = Math.sin(angle) * w;
    grassVertices.push(x - dx, y, z - dz, x + dx, y, z + dz, x + h * 0.25, y + h, z + h * 0.12);
  }
  const grassGeo = new THREE.BufferGeometry(); grassGeo.setAttribute('position', new THREE.Float32BufferAttribute(grassVertices, 3)); grassGeo.computeVertexNormals(); mesh(grassGeo, grassMat, staticRoot);
  const trees = [
    [-16, 6, 1.4, 25], [-16, -3, 1.3, 9], [16, 0, 1.45, 44], [17, -13, 1.15, 8], [-12, -21, 0.95, 21],
    [16, -28, 1.2, 88], [-15, -36, 1.3, 95], [15, -48, 1.05, 11], [-16, -54, 1.3, 29], [-12, -66, 1.05, 77], [14, -66, 1.3, 20],
  ];
  for (const [x, z, s, seed] of trees) { const pine = makePine(mat, seed, s); pine.position.set(x, heightAt(x, z), z); staticRoot.add(pine); }
  // A crooked foreground bough hangs across the mountain vista like a brush stroke.
  const oldPine = makePine(mat, 148, 1.85); oldPine.position.set(-22, -0.7, 9); oldPine.rotation.z = -0.18; staticRoot.add(oldPine);
  const rightPine = makePine(mat, 215, 1.45); rightPine.position.set(22, -0.6, 15); rightPine.rotation.z = 0.12; staticRoot.add(rightPine);
  const temple = makeTemple(mat, 2); temple.position.set(6.5, heightAt(6.5, -36) + 0.25, -37.5); temple.rotation.y = -0.12; staticRoot.add(temple);
  const gate = makeGate(mat); gate.position.set(pathCenter(-22), heightAt(0, -22), -22); staticRoot.add(gate);
  for (const side of [-1, 1]) colliders.push({ x: pathCenter(-22) + side * 3.9, z: -22, radius: 0.55 });
  // Short ceremonial stairs just before the gate.
  for (let i = 0; i < 8; i++) {
    const z = -19 - i * 0.43;
    mesh(new THREE.BoxGeometry(7.2, 0.15, 0.49), i % 2 ? mat.stone : mat.lightStone, staticRoot, [pathCenter(z), heightAt(0, z) + 0.08, z]);
  }
  for (const z of [9, -7, -19, -29, -43, -56]) for (const side of [-1, 1]) {
    const x = pathCenter(z) + side * (z === -29 ? 5.6 : 4.4);
    const lantern = makeLantern(mat); lantern.position.set(x, heightAt(x, z), z); staticRoot.add(lantern);
    colliders.push({ x, z, radius: 0.43 });
  }
  // Stone railing at the cliff edge, with enough gaps to retain the overgrown feeling.
  for (let i = 0; i < 14; i++) {
    const z = 18 - i * 2.7, x = 8.4 + pathCenter(z);
    if (i === 4 || i === 9) continue;
    const y = heightAt(x, z);
    mesh(new THREE.BoxGeometry(0.28, 1.1, 0.32), mat.stone, staticRoot, [x, y + 0.5, z]);
    sphere(staticRoot, mat.lightStone, [x, y + 1.1, z], [0.24, 0.13, 0.23], 8);
    if (i < 13 && i !== 3 && i !== 8) {
      const zz = z - 2.7, xx = 8.4 + pathCenter(zz);
      cylinderBetween([x, y + 0.75, z], [xx, heightAt(xx, zz) + 0.75, zz], 0.11, 0.11, mat.stone, staticRoot, 4);
    }
  }
  const shrine = new THREE.Group(); shrine.position.set(SHRINE.x, heightAt(SHRINE.x, SHRINE.z), SHRINE.z);
  mesh(new THREE.BoxGeometry(2, 0.32, 1.5), mat.stone, shrine, [0, 0.16, 0]);
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.8, 7), mat.wood, shrine, [s * 0.73, 1.14, 0]);
  mesh(new THREE.BoxGeometry(1.7, 0.16, 0.25), mat.wood, shrine, [0, 2.04, 0]);
  const sr = mesh(new THREE.ConeGeometry(1.43, 0.72, 4), mat.roof, shrine, [0, 2.47, 0]); sr.rotation.y = Math.PI / 4; sr.scale.z = 0.68;
  sphere(shrine, mat.gold, [0, 0.68, 0.17], [0.38, 0.22, 0.27]);
  for (let i = 0; i < 3; i++) cylinderBetween([(i - 1) * 0.11, 0.72, 0.13], [(i - 1) * 0.14, 1.32, 0.13], 0.012, 0.008, mat.red, shrine, 4);
  staticRoot.add(shrine);
  colliders.push({ x: SHRINE.x, z: SHRINE.z, radius: 0.82 });
  // A circular practice and boss arena beyond the hall.
  const arena = mesh(new THREE.CylinderGeometry(8.4, 8.8, 0.3, 48), mat.lightStone, staticRoot, [0, heightAt(0, -50) - 0.08, -50]);
  const circleMat = mat.stone;
  for (const radius of [4.8, 7.8]) { const ring = mesh(new THREE.TorusGeometry(radius, 0.045, 4, 80), circleMat, staticRoot, [0, heightAt(0, -50) + 0.1, -50]); ring.rotation.x = Math.PI / 2; }
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    mesh(new THREE.BoxGeometry(0.8, 0.03, 0.09), circleMat, staticRoot, [Math.sin(a) * 6.5, heightAt(0, -50) + 0.1, -50 + Math.cos(a) * 6.5]).rotation.y = a;
  }
  // The relic's stone reliquary sits in an alcove beside the temple.
  mesh(new THREE.CylinderGeometry(0.85, 1, 0.38, 8), mat.stone, staticRoot, [RELIC.x, heightAt(RELIC.x, RELIC.z) + 0.19, RELIC.z]);
  mesh(new THREE.CylinderGeometry(0.46, 0.6, 0.7, 8), mat.lightStone, staticRoot, [RELIC.x, heightAt(RELIC.x, RELIC.z) + 0.7, RELIC.z]);
  colliders.push({ x: RELIC.x, z: RELIC.z, radius: 0.8 });
  const baked = bakeStatic(staticRoot); scene.add(baked);
  // Pale, towering karst silhouettes are true geometry and retain depth as the camera moves.
  const mountains = new THREE.Group();
  const mountainMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, map: cliffWashTexture() });
  const specs = [
    [-84, -123, 19, 70, 3], [-47, -146, 23, 71, 18], [-13, -158, 22, 83, 67], [27, -154, 25, 74, 61], [62, -145, 20, 62, 8], [93, -132, 21, 74, 98],
    [-70, -85, 17, 62, 46], [-35, -100, 15, 65, 42], [22, -116, 13, 60, 32], [47, -86, 17, 63, 99], [-72, -38, 19, 64, 66], [75, -40, 21, 59, 146],
  ];
  for (const [x, z, radius, h, seed] of specs) {
    const mount = mesh(mountainGeometry(seed, radius, h, z), mountainMat, mountains, [x, -25, z]); mount.castShadow = false;
    if (seed % 2 === 0) {
      const p = makePine(mat, seed, 0.32); p.position.set(x + radius * 0.2, h - 27, z); mountains.add(p);
    }
  }
  const mountainBatch = bakeStatic(mountains); mountainBatch.traverse(o => { if (o.isMesh) o.castShadow = false; }); scene.add(mountainBatch);
  // Soft, transparent mist bands drift through the valleys.
  const clouds = new THREE.Group(); const cloudMap = cloudTexture();
  for (let i = 0; i < 20; i++) {
    const cloud = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudMap, transparent: true, opacity: 0.25 + rng() * 0.3, depthWrite: false, fog: false }));
    cloud.position.set((rng() - 0.5) * 180, -4 + rng() * 22, -40 - rng() * 105); cloud.scale.set(70 + rng() * 90, 11 + rng() * 12, 1); cloud.userData.speed = (rng() - 0.5) * 0.2; clouds.add(cloud);
  }
  scene.add(clouds);
  const sea = mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshBasicMaterial({ color: '#e0dfd0' }), scene, [0, -20, -60]); sea.rotation.x = -Math.PI / 2; sea.castShadow = false;
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ color: '#b99170', transparent: true, opacity: 0.5, map: makeSunTexture(), fog: false, depthWrite: false })); sun.position.set(38, 45, -175); sun.scale.set(15, 15, 1); scene.add(sun);
  const leavesGeo = new THREE.BufferGeometry(), leavesPositions = new Float32Array(80 * 3), velocities = [];
  for (let i = 0; i < 80; i++) { leavesPositions.set([(rng() - 0.5) * 42, rng() * 14 + 2, 22 - rng() * 85], i * 3); velocities.push(0.2 + rng() * 0.7); }
  leavesGeo.setAttribute('position', new THREE.BufferAttribute(leavesPositions, 3));
  const leaves = new THREE.Points(leavesGeo, new THREE.PointsMaterial({ color: '#854d37', size: 0.075, transparent: true, opacity: 0.68, depthWrite: false })); scene.add(leaves);
  const relic = new THREE.Group(); relic.position.set(RELIC.x, heightAt(RELIC.x, RELIC.z) + 1.5, RELIC.z);
  mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 24), mat.gold, relic);
  mesh(new THREE.OctahedronGeometry(0.15), mat.glow, relic);
  const halo = mesh(new THREE.TorusGeometry(0.5, 0.013, 6, 48), mat.gold, relic); halo.rotation.x = Math.PI / 2; scene.add(relic);
  const beacon = mesh(new THREE.CylinderGeometry(0.07, 0.35, 6, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#c9b079', transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false }), scene, [RELIC.x, heightAt(RELIC.x, RELIC.z) + 3.1, RELIC.z]);
  return {
    relic, beacon, shrine, baked, colliders,
    update(time, dt) {
      relic.rotation.y = time * 0.65; relic.position.y = heightAt(RELIC.x, RELIC.z) + 1.6 + Math.sin(time * 1.5) * 0.13;
      const pos = leaves.geometry.attributes.position;
      for (let i = 0; i < 80; i++) {
        pos.array[i * 3] += dt * (0.5 + Math.sin(time + i) * 0.3); pos.array[i * 3 + 1] -= dt * velocities[i];
        if (pos.array[i * 3 + 1] < heightAt(pos.array[i * 3], pos.array[i * 3 + 2])) { pos.array[i * 3 + 1] = 12 + (i % 7); pos.array[i * 3] = -19 + i % 38; }
      }
      pos.needsUpdate = true;
      for (const cloud of clouds.children) cloud.position.x += cloud.userData.speed * dt;
    },
  };
}

function makeSunTexture() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d'); const rng = random(74);
  const gradient = ctx.createRadialGradient(128, 128, 70, 128, 128, 124);
  gradient.addColorStop(0, 'rgba(255,255,255,0.92)'); gradient.addColorStop(0.9, 'rgba(255,255,255,0.86)'); gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(128, 128, 124, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 2500; i++) { ctx.fillStyle = `rgba(100,92,75,${rng() * 0.09})`; ctx.fillRect(rng() * 256, rng() * 256, 1, 1); }
  return new THREE.CanvasTexture(canvas);
}
