/**
 * AshTree — extracted from the world-building template.
 * Standalone source-preserving asset; generated 2026-12-02.
 * Preview dependency: Three.js 0.180.0 from jsDelivr.
 */
// .tmp/extract/entries/AshTree.js
import * as THREE2 from "three";

// output/app/world/ash/tree-system.js
import * as THREE from "three/webgpu";
var SeededRandom = class {
  constructor(seed) {
    this.w = 123456789 + seed | 0;
    this.z = 987654321 - seed | 0;
  }
  value(max = 1, min = 0) {
    this.z = 36969 * (this.z & 65535) + (this.z >> 16) | 0;
    this.w = 18e3 * (this.w & 65535) + (this.w >> 16) | 0;
    const normalized = ((this.z << 16) + (this.w & 65535) >>> 0) / 4294967296;
    return min + (max - min) * normalized;
  }
  shuffledIndices(count) {
    const values = Array.from({ length: count }, (_, index) => index);
    for (let index = count - 1; index > 0; index -= 1) {
      const swap = Math.floor(this.value() * (index + 1));
      [values[index], values[swap]] = [values[swap], values[index]];
    }
    return values;
  }
};
function interpolateSection(sections, normalizedDistance) {
  const scaled = normalizedDistance * (sections.length - 1);
  const indexA = Math.min(Math.floor(scaled), sections.length - 1);
  const indexB = Math.min(indexA + 1, sections.length - 1);
  const alpha = scaled - indexA;
  const sectionA = sections[indexA];
  const sectionB = sections[indexB];
  const qA = new THREE.Quaternion().setFromEuler(sectionA.orientation);
  const qB = new THREE.Quaternion().setFromEuler(sectionB.orientation);
  return {
    origin: new THREE.Vector3().lerpVectors(sectionA.origin, sectionB.origin, alpha),
    radius: THREE.MathUtils.lerp(sectionA.radius, sectionB.radius, alpha),
    orientation: new THREE.Euler().setFromQuaternion(qB.slerp(qA, alpha))
  };
}
function growAsh(preset, { height = 16 } = {}) {
  const random = new SeededRandom(preset.seed);
  const forceDirection = new THREE.Vector3(...preset.branch.forceDirection).normalize();
  const positions = [], normals = [], uvs = [], winds = [], surfs = [], indices = [];
  const leafOrigins = [];
  const leafVertexStart = [];
  const jobs = [{
    origin: new THREE.Vector3(),
    orientation: new THREE.Euler(),
    length: preset.branch.length[0],
    radius: preset.branch.radius[0],
    level: 0,
    sectionCount: preset.branch.sections[0],
    segmentCount: preset.branch.segments[0],
    continuation: true
  }];
  const push = (p, n, u, v, wind, surf) => {
    positions.push(p.x, p.y, p.z);
    normals.push(n.x, n.y, n.z);
    uvs.push(u, v);
    winds.push(wind[0], wind[1], wind[2], wind[3]);
    surfs.push(surf[0], surf[1]);
    return positions.length / 3 - 1;
  };
  function emitLeaf(origin, orientation, level) {
    const size = preset.leaves.size * (1 + random.value(preset.leaves.sizeVariance, -preset.leaves.sizeVariance));
    const rand = random.value();
    leafOrigins.push(origin.clone());
    leafVertexStart.push(positions.length / 3);
    for (const cardRotation of [0, Math.PI * 0.5]) {
      const base = positions.length / 3;
      const localVertices = [
        new THREE.Vector3(-size * 0.5, size, 0),
        new THREE.Vector3(-size * 0.5, 0, 0),
        new THREE.Vector3(size * 0.5, 0, 0),
        new THREE.Vector3(size * 0.5, size, 0)
      ];
      const uv = [[0, 1], [0, 0], [1, 0], [1, 1]];
      const cardNormal = new THREE.Vector3(0, 0, 1).applyEuler(orientation).normalize();
      for (let vertexIndex = 0; vertexIndex < 4; vertexIndex++) {
        const vertex = localVertices[vertexIndex].applyAxisAngle(new THREE.Vector3(0, 1, 0), cardRotation).applyEuler(orientation).add(origin);
        const roundedNormal = cardNormal.clone().add(vertex.clone().sub(origin)).normalize();
        push(
          vertex,
          roundedNormal,
          uv[vertexIndex][0],
          uv[vertexIndex][1],
          [vertex.y, preset.branchLevels, uv[vertexIndex][1], 1],
          [rand, 0]
        );
      }
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  function emitLeavesAlongFinalBranch(sections, level) {
    const count = preset.leaves.count;
    const radialOffset = random.value();
    const angularSlots = random.shuffledIndices(count);
    const step = (1 - preset.leaves.start) / count;
    for (let slot = 0; slot < count; slot++) {
      const along = preset.leaves.start + (slot + random.value()) * step;
      const parent = interpolateSection(sections, along);
      const azimuth = Math.PI * 2 * (radialOffset + (angularSlots[slot] + random.value(0.5, -0.5)) / count);
      const localTilt = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        THREE.MathUtils.degToRad(preset.leaves.angle)
      );
      const localAzimuth = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), azimuth);
      const parentQuaternion = new THREE.Quaternion().setFromEuler(parent.orientation);
      const orientation = new THREE.Euler().setFromQuaternion(
        parentQuaternion.multiply(localAzimuth.multiply(localTilt))
      );
      emitLeaf(parent.origin, orientation, level);
    }
  }
  function enqueueLateralChildren(parentLevel, sections) {
    const level = parentLevel + 1;
    const count = preset.branch.children[parentLevel];
    const start = preset.branch.start[level];
    const radialOffset = random.value();
    const angularSlots = random.shuffledIndices(count);
    const step = (1 - start) / count;
    for (let slot = 0; slot < count; slot++) {
      const along = start + (slot + random.value()) * step;
      const parent = interpolateSection(sections, along);
      const azimuth = Math.PI * 2 * (radialOffset + (angularSlots[slot] + random.value(0.5, -0.5)) / count);
      const localTilt = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        THREE.MathUtils.degToRad(preset.branch.angle[level])
      );
      const localAzimuth = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), azimuth);
      const parentQuaternion = new THREE.Quaternion().setFromEuler(parent.orientation);
      const orientation = new THREE.Euler().setFromQuaternion(
        parentQuaternion.multiply(localAzimuth.multiply(localTilt))
      );
      jobs.push({
        origin: parent.origin,
        orientation,
        // 侧生子的半径是物种系数乘以它离开处*父枝的
        // 插值*半径——粗细跟随萌发高度，
        // 而不是逐级一个常数
        length: preset.branch.length[level],
        radius: preset.branch.radius[level] * parent.radius,
        level,
        sectionCount: preset.branch.sections[level],
        segmentCount: preset.branch.segments[level],
        continuation: false
      });
    }
  }
  while (jobs.length > 0) {
    const branch = jobs.shift();
    const indexOffset = positions.length / 3;
    const orientation = branch.orientation.clone();
    const origin = branch.origin.clone();
    const sectionLength = branch.length / branch.sectionCount;
    const sections = [];
    const wrapsX = Math.max(1, Math.round(branch.radius * preset.bark.textureScaleX));
    for (let sectionIndex = 0; sectionIndex <= branch.sectionCount; sectionIndex++) {
      let sectionRadius = branch.radius * (1 - preset.branch.taper[branch.level] * (sectionIndex / branch.sectionCount));
      if (sectionIndex === branch.sectionCount && branch.level === preset.branchLevels) {
        sectionRadius = 1e-3;
      }
      const along = sectionIndex * sectionLength;
      const circumference = 2 * Math.PI * Math.max(sectionRadius, 0.02);
      let firstVertex, firstNormal;
      for (let radialIndex = 0; radialIndex < branch.segmentCount; radialIndex++) {
        const angle = Math.PI * 2 * radialIndex / branch.segmentCount;
        const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
        const vertex = radial.clone().multiplyScalar(sectionRadius).applyEuler(orientation).add(origin);
        const normal = radial.clone().applyEuler(orientation).normalize();
        if (radialIndex === 0) {
          firstVertex = vertex.clone();
          firstNormal = normal.clone();
        }
        push(
          vertex,
          normal,
          radialIndex / branch.segmentCount * wrapsX,
          sectionIndex % 2 === 0 ? 0 : 1,
          [vertex.y, branch.level, 0, 0],
          [along, radialIndex / branch.segmentCount * circumference]
        );
      }
      push(
        firstVertex,
        firstNormal,
        wrapsX,
        sectionIndex % 2 === 0 ? 0 : 1,
        [firstVertex.y, branch.level, 0, 0],
        [along, circumference]
      );
      sections.push({ origin: origin.clone(), orientation: orientation.clone(), radius: sectionRadius });
      origin.add(new THREE.Vector3(0, sectionLength, 0).applyEuler(orientation));
      const safeRadius = Math.max(sectionRadius, 1e-3);
      const gnarliness = Math.max(1, 1 / Math.sqrt(safeRadius)) * preset.branch.gnarliness[branch.level];
      orientation.x += random.value(gnarliness, -gnarliness);
      orientation.z += random.value(gnarliness, -gnarliness);
      const sectionQuaternion = new THREE.Quaternion().setFromEuler(orientation);
      sectionQuaternion.multiply(new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        preset.branch.twist[branch.level]
      ));
      const sectionUp = new THREE.Vector3(0, 1, 0).applyQuaternion(sectionQuaternion);
      const forceAxis = new THREE.Vector3().crossVectors(sectionUp, forceDirection);
      const sine = forceAxis.length();
      if (sine > 1e-6) {
        forceAxis.divideScalar(sine);
        const fullAngle = Math.atan2(sine, sectionUp.dot(forceDirection));
        const step = preset.branch.forceStrength / safeRadius;
        sectionQuaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(
          forceAxis,
          THREE.MathUtils.clamp(step, -fullAngle, fullAngle)
        ));
      }
      orientation.setFromQuaternion(sectionQuaternion);
    }
    const ringSize = branch.segmentCount + 1;
    for (let sectionIndex = 0; sectionIndex < branch.sectionCount; sectionIndex++) {
      for (let radialIndex = 0; radialIndex < branch.segmentCount; radialIndex++) {
        const a = indexOffset + sectionIndex * ringSize + radialIndex;
        const b = a + 1, c = a + ringSize, d = b + ringSize;
        indices.push(a, c, b, b, c, d);
      }
    }
    const finalSection = sections.at(-1);
    if (branch.level < preset.branchLevels) {
      jobs.push({
        origin: finalSection.origin,
        orientation: finalSection.orientation,
        length: preset.branch.length[branch.level + 1],
        radius: finalSection.radius,
        level: branch.level + 1,
        sectionCount: branch.sectionCount,
        segmentCount: branch.segmentCount,
        continuation: true
      });
      enqueueLateralChildren(branch.level, sections);
    } else {
      emitLeaf(finalSection.origin, finalSection.orientation, branch.level);
      emitLeavesAlongFinalBranch(sections, branch.level);
    }
  }
  let maxY = 0;
  for (let i = 1; i < positions.length; i += 3) if (positions[i] > maxY) maxY = positions[i];
  const k = height / maxY;
  for (let i = 0; i < positions.length; i++) positions[i] *= k;
  for (let i = 0; i < surfs.length; i++) surfs[i] *= k;
  const crown = new THREE.Vector3();
  for (const o of leafOrigins) crown.add(o);
  if (leafOrigins.length) crown.multiplyScalar(1 / leafOrigins.length);
  let crownR = 0;
  for (const o of leafOrigins) crownR = Math.max(crownR, o.distanceTo(crown));
  crown.multiplyScalar(k);
  crownR = Math.max(crownR * k, 1e-3);
  for (let li = 0; li < leafOrigins.length; li++) {
    const o = leafOrigins[li].multiplyScalar(k);
    const outward = Math.min(1, o.distanceTo(crown) / crownR);
    const start = leafVertexStart[li];
    for (let v = start; v < start + 8; v++) {
      surfs[v * 2] /= k;
      surfs[v * 2 + 1] = outward;
    }
  }
  for (let v = 0; v < winds.length / 4; v++) {
    const hFrac = Math.min(1, Math.max(0, winds[v * 4] * k / height));
    const order = winds[v * 4 + 1];
    winds[v * 4] = hFrac * hFrac * (0.26 + order * 0.13);
    winds[v * 4 + 1] = 0;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("aWind", new THREE.Float32BufferAttribute(winds, 4));
  geometry.setAttribute("aSurf", new THREE.Float32BufferAttribute(surfs, 2));
  geometry.setIndex(indices);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return {
    geometry,
    triangles: indices.length / 3,
    leaves: leafOrigins.length,
    crown: { x: crown.x, y: crown.y, z: crown.z, r: crownR },
    height
  };
}

// output/app/world/ash/preset.js
var ashMedium = {
  seed: 36330,
  branchLevels: 3,
  bark: { tint: 13552830, textureScaleX: 0.5, textureScaleY: 5 },
  branch: {
    angle: [0, 48, 75, 60],
    children: [7, 4, 3, 0],
    forceDirection: [0, 1, 0],
    forceStrength: 0.01,
    gnarliness: [0.03, 0.25, 0.2, 0.09],
    length: [43.47, 27.14, 9.51, 4.6],
    radius: [2, 0.63, 0.76, 0.7],
    sections: [12, 8, 6, 4],
    segments: [12, 6, 4, 3],
    start: [0, 0.23, 0.33, 0],
    taper: [0.7, 0.7, 0.7, 0.7],
    twist: [0.09, -0.07, 0, 0]
  },
  leaves: { angle: 55, count: 16, start: 0, size: 2.67, sizeVariance: 0.72, alphaTest: 0.5 }
};
var woodLeaves = { ...ashMedium.leaves };
var woodVariants = [
  { seed: 36330, height: 19.5 },
  { seed: 51207, height: 16 },
  { seed: 8891, height: 14.2 },
  { seed: 74413, height: 17.8 },
  { seed: 22056, height: 12.6 }
].map((v) => ({
  height: v.height,
  preset: { ...ashMedium, seed: v.seed, leaves: woodLeaves }
}));

// .tmp/extract/entries/AshTree.js
function createAshTree(params = {}) {
  const preset = params.preset ?? clone(ashMedium);
  const height = params.height ?? 16;
  return growAsh(preset, { height });
}
var clone = (value) => JSON.parse(JSON.stringify(value));
export {
  createAshTree
};
