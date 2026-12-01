import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function batchModelParts(root) {
  // Keep the animation pivots, but combine the plates and details within each rigid part.
  const groups = [];
  root.traverse(object => { if (object.isGroup) groups.push(object); });
  for (const group of groups) {
    const buckets = new Map();
    for (const child of [...group.children]) {
      if (!child.isMesh) continue;
      child.updateMatrix();
      const geometry = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry.clone();
      geometry.applyMatrix4(child.matrix);
      if (!geometry.attributes.uv) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count * 2), 2));
      if (!buckets.has(child.material)) buckets.set(child.material, []);
      buckets.get(child.material).push(geometry);
      group.remove(child); child.geometry.dispose();
    }
    for (const [material, geometries] of buckets) {
      const geometry = mergeGeometries(geometries, false);
      if (geometry) mesh(geometry, material, group);
      geometries.forEach(g => g.dispose());
    }
  }
}

export function random(seed = 68) {
  let a = seed;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function paperTexture(seed = 1, size = 256) {
  const rng = random(seed);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c8c5b7'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < size * size * 0.65; i++) {
    const shade = Math.floor(100 + rng() * 130);
    ctx.fillStyle = `rgba(${shade},${shade},${shade - 8},${0.035 + rng() * 0.11})`;
    ctx.fillRect(rng() * size, rng() * size, 1 + rng() * 2, 1 + rng() * 4);
  }
  for (let i = 0; i < 180; i++) {
    ctx.strokeStyle = `rgba(33,38,31,${rng() * 0.055})`;
    ctx.lineWidth = rng() * 2;
    ctx.beginPath();
    const x = rng() * size, y = rng() * size;
    ctx.moveTo(x, y); ctx.lineTo(x + rng() * 10 - 5, y + 10 + rng() * 45); ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const palette = {
  ink: '#282d28', bark: '#4e6170', stone: '#818477', lightStone: '#aba999', paper: '#ebe7da',
  gold: '#b39858', red: '#8a6d3e', cloth: '#334f65', fur: '#867249', ivory: '#c5b798',
};

function pineNeedleTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d'), rng = random(427);
  // Hundreds of individual dry-brush needles make the canopy's edge dissolve naturally.
  for (let branch = 0; branch < 29; branch++) {
    const t = branch / 28;
    const x = 40 + t * 424, y = 137 + Math.sin(t * 5) * 15 + (rng() - 0.5) * 45;
    const r = Math.sin(t * Math.PI) * 0.65 + 0.48;
    ctx.fillStyle = `rgba(72,83,62,${0.06 + rng() * 0.1})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath(); ctx.ellipse(x + (rng() - 0.5) * 48, y - rng() * 23, (14 + rng() * 23) * r, (9 + rng() * 14) * r, rng(), 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#303a2e'; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(x - 17, y + 17); ctx.quadraticCurveTo(x + 2, y + 10, x + 8, y - 10); ctx.stroke();
    for (let needle = 0; needle < 70; needle++) {
      const sx = x + (rng() - 0.5) * 38 * r, sy = y + (rng() - 0.5) * 21;
      const a = -Math.PI * (0.06 + rng() * 0.92), length = (10 + rng() * 40) * r;
      const shade = Math.floor(50 + rng() * 38);
      ctx.strokeStyle = `rgba(${shade},${shade + 7},${shade - 1},${0.45 + rng() * 0.52})`; ctx.lineWidth = 0.7 + rng() * 1.2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * length, sy + Math.sin(a) * length); ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
  return texture;
}

function barkTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 512;
  const ctx = canvas.getContext('2d'), rng = random(975);
  ctx.fillStyle = '#858476'; ctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 180; i++) {
    const x = rng() * 256, y = rng() * 512;
    ctx.strokeStyle = `rgba(37,43,32,${0.1 + rng() * 0.4})`; ctx.lineWidth = 0.5 + rng() * 4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + rng() * 9, y + 17, x - rng() * 8, y + 33, x + rng() * 8, y + 55 + rng() * 80); ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas); texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function makeMaterials() {
  const texture = paperTexture(68);
  const make = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.98, metalness: 0, map: texture, ...extra });
  return {
    ink: make(palette.ink), bark: make('#696b55', { map: barkTexture() }), stone: make(palette.stone), lightStone: make(palette.lightStone),
    gold: make('#b79b5e', { metalness: 0.24, roughness: 0.6, map: null }), red: make(palette.red), cloth: make(palette.cloth),
    fur: make(palette.fur), ivory: make(palette.ivory), darkFur: make('#373c35'), moss: make('#4a6873'),
    roof: make('#3b4943'), wood: make('#5c5140'), eyes: new THREE.MeshBasicMaterial({ color: '#d9ae59' }),
    glow: new THREE.MeshBasicMaterial({ color: '#ffcf72', transparent: true, opacity: 0.7 }),
    needles: new THREE.MeshBasicMaterial({ map: pineNeedleTexture(), alphaTest: 0.32, side: THREE.DoubleSide, color: '#90a9b3' }),
  };
}

export function mesh(geometry, material, parent, position = [0, 0, 0], scale = [1, 1, 1]) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position); object.scale.set(...scale);
  object.castShadow = true; object.receiveShadow = true;
  if (parent) parent.add(object);
  return object;
}

export function sphere(parent, material, position, scale, detail = 12) {
  return mesh(new THREE.SphereGeometry(1, detail, Math.max(6, detail / 2)), material, parent, position, scale);
}

export function cylinderBetween(a, b, radiusA, radiusB, material, parent, segments = 7) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const delta = end.clone().sub(start);
  const object = mesh(new THREE.CylinderGeometry(radiusB, radiusA, delta.length(), segments), material, parent);
  object.position.copy(start).add(end).multiplyScalar(0.5);
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  return object;
}

export function curveTube(points, radius, material, parent, segments = 20) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, segments, radius, 6, false), material, parent);
}

export function createHero(mat) {
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);
 const bronze=new THREE.MeshStandardMaterial({color:'#977340',metalness:.72,roughness:.48}),patina=new THREE.MeshStandardMaterial({color:'#477a91',metalness:.42,roughness:.63}),stone=new THREE.MeshStandardMaterial({color:'#e1dbbd',roughness:.85});
 // A hollow bell housing, offset rain channels, and mechanical pivots define the pilgrim.
 mesh(new THREE.CylinderGeometry(.37,.52,.8,12),bronze,body,[0,1.59,0],[1,1,.77]);
 for(let i=0;i<10;i++){const a=i*Math.PI/5;mesh(new THREE.BoxGeometry(.055,.6,.06),patina,body,[Math.sin(a)*.42,1.62,Math.cos(a)*.32]);}
 mesh(new THREE.TorusGeometry(.43,.05,6,24),stone,body,[0,1.22,0]).rotation.x=Math.PI/2;
 const head=new THREE.Group();head.position.set(0,2.16,0);body.add(head);
 const profile=[new THREE.Vector2(.17,.42),new THREE.Vector2(.25,.34),new THREE.Vector2(.29,.1),new THREE.Vector2(.32,-.18),new THREE.Vector2(.43,-.3),new THREE.Vector2(.43,-.35),new THREE.Vector2(.32,-.35),new THREE.Vector2(.24,-.19),new THREE.Vector2(.21,.24)];
 mesh(new THREE.LatheGeometry(profile,20),bronze,head);
 mesh(new THREE.TorusGeometry(.37,.042,6,24),patina,head,[0,-.28,0]).rotation.x=Math.PI/2;
 mesh(new THREE.BoxGeometry(.24,.055,.03),mat.eyes,head,[0,.03,-.294]);
 mesh(new THREE.BoxGeometry(.055,.13,.035),patina,head,[0,-.09,-.311]);
 sphere(head,stone,[0,-.34,0],[.075,.12,.075]);
 for(const side of [-1,1])mesh(new THREE.BoxGeometry(.04,.21,.034),stone,head,[side*.18,.12,-.239]);
 const arms=[],legs=[];
 for(const side of [-1,1]){const arm=new THREE.Group();arm.position.set(side*.52,1.9,0);body.add(arm);sphere(arm,patina,[0,0,0],[.18,.18,.18]);cylinderBetween([0,-.1,0],[side*.06,-.5,0],.11,.11,bronze,arm);sphere(arm,stone,[side*.06,-.48,0],[.13,.13,.13]);cylinderBetween([side*.06,-.48,0],[side*.1,-.79,-.03],.12,.08,patina,arm);for(let i=0;i<3;i++)mesh(new THREE.BoxGeometry(.035,.17,.05),bronze,arm,[side*.1+(i-1)*.045,-.87,-.04]);arms.push(arm);const leg=new THREE.Group();leg.position.set(side*.25,1.02,0);root.add(leg);cylinderBetween([0,0,0],[0,-.41,0],.12,.1,bronze,leg);sphere(leg,patina,[0,-.42,0],[.14,.14,.14]);cylinderBetween([0,-.44,0],[0,-.85,0],.1,.1,bronze,leg);mesh(new THREE.BoxGeometry(.3,.16,.42),patina,leg,[0,-.91,-.11]);for(let i=0;i<3;i++)mesh(new THREE.BoxGeometry(.055,.04,.14),stone,leg,[(i-1)*.08,-.83,-.2]);legs.push(leg);}
 const staff=new THREE.Group();arms[1].add(staff);staff.position.set(.1,-.78,-.06);staff.rotation.z=-.34;
 mesh(new THREE.BoxGeometry(.075,3.15,.095),patina,staff);
 // An asymmetrical measuring crook with suspended chimes replaces the banded pole.
 curveTube([[0,1.5,0],[.05,1.9,0],[.4,2,0],[.65,1.79,0],[.65,1.52,0]],.055,bronze,staff,16);
 for(let i=0;i<3;i++){cylinderBetween([.18+i*.17,1.84,0],[.18+i*.17,1.45-i*.12,0],.008,.008,stone,staff);mesh(new THREE.CylinderGeometry(.035,.065,.21,8),bronze,staff,[.18+i*.17,1.35-i*.12,0]);}
 for(let i=0;i<7;i++)mesh(new THREE.BoxGeometry(.12,.018,.12),stone,staff,[0,-1.2+i*.18,0]);
 const scarf=new THREE.Group();body.add(scarf);scarf.position.set(.22,1.5,.27);mesh(new THREE.BoxGeometry(.17,.55,.035),patina,scarf,[0,-.2,0]);
 const skirt=mesh(new THREE.CylinderGeometry(.38,.48,.34,10,1,true),bronze,body,[0,1.05,0],[1,1,.8]);
 mesh(new THREE.BoxGeometry(.47,.59,.31),patina,body,[0,1.61,.4]);for(let i=0;i<3;i++)mesh(new THREE.CylinderGeometry(.055,.055,.43,8),bronze,body,[(i-1)*.13,1.7,.59]);
 batchModelParts(root);return{root,body,head,arms,legs,staff,scarf,skirt};
}
export function createEnemy(mat,boss=false){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);root.scale.setScalar(boss?1.85:1);
 const cloud=new THREE.MeshStandardMaterial({color:boss?'#344e71':'#668899',roughness:.47,metalness:.25}),rim=new THREE.MeshStandardMaterial({color:'#b39b71',metalness:.62,roughness:.4});
 mesh(new THREE.OctahedronGeometry(.6,0),cloud,body,[0,1.55,0],[1,1.2,.65]);
 const head=new THREE.Group();body.add(head);head.position.set(0,2.27,0);mesh(new THREE.IcosahedronGeometry(.35,0),cloud,head);
 for(let i=0;i<3;i++)mesh(new THREE.TorusGeometry(.43+i*.055,.026,4,20),rim,head).rotation.set(Math.PI/2+i*.27,0,i*.7);
 mesh(new THREE.BoxGeometry(.18,.045,.05),mat.eyes,head,[0,0,-.33]);
 const arms=[],legs=[];for(const side of [-1,1]){const a=new THREE.Group();a.position.set(side*.5,1.9,0);body.add(a);for(let j=0;j<3;j++)mesh(new THREE.OctahedronGeometry(.19-j*.025),cloud,a,[side*j*.06,-j*.27,0]);arms.push(a);const l=new THREE.Group();l.position.set(side*.23,1.02,0);root.add(l);cylinderBetween([0,0,0],[side*.07,-.72,0],.085,.045,rim,l);mesh(new THREE.OctahedronGeometry(.2),cloud,l,[side*.07,-.83,-.08],[1,.6,1.6]);legs.push(l);}
 const weapon=new THREE.Group();arms[1].add(weapon);weapon.position.set(.1,-.72,0);mesh(new THREE.BoxGeometry(.09,2.8,.09),rim,weapon);mesh(new THREE.TorusGeometry(boss?.45:.25,.06,6,12),cloud,weapon,[0,1.2,0]);if(boss)for(let i=0;i<5;i++)mesh(new THREE.OctahedronGeometry(.15),rim,body,[Math.sin(i*1.25)*.61,1.6,Math.cos(i*1.25)*.55]);
 batchModelParts(root);return{root,body,head,arms,legs,weapon};
}

export function makePine(mat, seed, size = 1) {
  const rng = random(seed);
  const group = new THREE.Group(); group.scale.setScalar(size);
  const bend = (rng() - 0.5) * 3.3, h = 5.5 + rng() * 3.6;
  const leanZ = (rng() - 0.5) * 1.2;
  const trunk = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; trunk.push([bend * t + Math.sin(t * 8 + seed) * t * 0.35, h * t, leanZ * t + Math.sin(t * 5) * 0.12]); }
  for (let i = 0; i < 8; i++) cylinderBetween(trunk[i], trunk[i + 1], 0.32 * (1 - i / 9) + 0.025, 0.32 * (1 - (i + 1) / 9) + 0.025, mat.bark, group, 9);
  for (let i = 0; i < 5; i++) {
    const angle = i / 5 * Math.PI * 2 + rng() * 0.3;
    const rootEnd = [Math.cos(angle) * (0.8 + rng() * 0.5), 0.025, Math.sin(angle) * (0.8 + rng() * 0.5)];
    cylinderBetween([0, 0.3, 0], rootEnd, 0.18, 0.025, mat.bark, group, 6);
  }
  for (let i = 0; i < 8; i++) {
    const t = 0.35 + i * 0.082, y = h * t;
    const angle = i * 2.39 + rng() * 0.7;
    const length = (2.5 - i * 0.17) * (0.85 + rng() * 0.5);
    const start = [bend * t, y - 0.18, leanZ * t];
    const mid = [start[0] + Math.cos(angle) * length * 0.5, y - 0.14, start[2] + Math.sin(angle) * length * 0.5];
    const end = [start[0] + Math.cos(angle) * length, y + 0.5 + rng() * 0.35, start[2] + Math.sin(angle) * length];
    cylinderBetween(start, mid, 0.14 * (1 - i / 12), 0.075, mat.bark, group, 6);
    cylinderBetween(mid, end, 0.075, 0.028, mat.bark, group, 6);
    for (let twig = 0; twig < 3; twig++) {
      const a = angle + (twig - 1) * 0.72;
      const tx = end[0] + Math.cos(a) * (0.48 + rng() * 0.65), ty = end[1] + rng() * 0.5, tz = end[2] + Math.sin(a) * (0.48 + rng() * 0.65);
      cylinderBetween(mid, [tx, ty, tz], 0.037, 0.009, mat.bark, group, 5);
      for (let card = 0; card < 2; card++) {
        const foliage = mesh(new THREE.PlaneGeometry(1.8 + rng() * 0.6, 0.9 + rng() * 0.35), mat.needles, group, [tx, ty + 0.1, tz]);
        foliage.rotation.y = card * Math.PI / 2 + angle * 0.2;
        foliage.rotation.x = -0.12 + rng() * 0.45; foliage.rotation.z = (rng() - 0.5) * 0.4;
      }
    }
  }
  return group;
}

export function makeLantern(mat) {
  const root = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.75, 0.14, 0.75), mat.stone, root, [0, 0.07, 0]);
  mesh(new THREE.BoxGeometry(0.54, 0.18, 0.54), mat.lightStone, root, [0, 0.22, 0]);
  mesh(new THREE.CylinderGeometry(0.13, 0.19, 0.85, 6), mat.stone, root, [0, 0.73, 0]);
  mesh(new THREE.BoxGeometry(0.6, 0.1, 0.6), mat.lightStone, root, [0, 1.13, 0]);
  mesh(new THREE.BoxGeometry(0.39, 0.45, 0.39), mat.wood, root, [0, 1.4, 0]);
  mesh(new THREE.BoxGeometry(0.3, 0.32, 0.405), mat.glow, root, [0, 1.4, 0]);
  for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) mesh(new THREE.BoxGeometry(0.07, 0.48, 0.07), mat.stone, root, [x, 1.4, z]);
  const roof = mesh(new THREE.ConeGeometry(0.6, 0.35, 4), mat.ink, root, [0, 1.78, 0]); roof.rotation.y = Math.PI / 4;
  sphere(root, mat.stone, [0, 2.01, 0], [0.1, 0.11, 0.1]);
  return root;
}

function roofGeometry(width, depth, rise) {
  const vertices = [], indices = [];
  const rows = 12, cols = 20;
  for (let z = 0; z <= rows; z++) {
    const v = z / rows * 2 - 1;
    for (let x = 0; x <= cols; x++) {
      const u = x / cols * 2 - 1;
      const y = rise * (1 - Math.pow(Math.abs(v), 0.62)) + 0.6 * Math.pow(Math.abs(u), 5) + 0.28 * Math.pow(Math.abs(v), 8);
      vertices.push(u * width / 2, y, v * depth / 2);
    }
  }
  for (let z = 0; z < rows; z++) for (let x = 0; x < cols; x++) {
    const a = z * (cols + 1) + x, b = a + cols + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); geometry.setIndex(indices); geometry.computeVertexNormals();
  return geometry;
}

export function makeTemple(mat, floors = 2) {
  const group = new THREE.Group();
  mesh(new THREE.BoxGeometry(10.6, 0.5, 8), mat.stone, group, [0, 0.25, 0]);
  mesh(new THREE.BoxGeometry(9.8, 0.3, 7.5), mat.lightStone, group, [0, 0.65, 0]);
  const roofMat = mat.roof.clone(); roofMat.side = THREE.DoubleSide;
  for (let floor = 0; floor < floors; floor++) {
    const s = Math.pow(0.7, floor), y = 0.8 + floor * 3.6;
    mesh(new THREE.BoxGeometry(7.7 * s, 2.6, 5.4 * s), mat.wood, group, [0, y + 1.3, 0]);
    mesh(new THREE.BoxGeometry(7.8 * s, 0.17, 5.5 * s), mat.red, group, [0, y + 0.4, 0]);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 1.75 * s;
        mesh(new THREE.CylinderGeometry(0.13 * s, 0.18 * s, 2.7, 8), mat.red, group, [x, y + 1.35, side * 3 * s]);
        if (i < 4) {
          mesh(new THREE.BoxGeometry(1.2 * s, 1.5, 0.05), mat.ink, group, [x + 0.8 * s, y + 1.5, side * 2.73 * s]);
          for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.035, 1.4, 0.075), mat.gold, group, [x + (0.34 + k * 0.3) * s, y + 1.5, side * 2.77 * s]);
          for (const yy of [1.05, 1.75]) mesh(new THREE.BoxGeometry(1.17 * s, 0.035, 0.075), mat.gold, group, [x + 0.8 * s, y + yy, side * 2.77 * s]);
        }
      }
      mesh(new THREE.BoxGeometry(8.4 * s, 0.26, 0.25), mat.red, group, [0, y + 2.67, side * 3 * s]);
    }
    mesh(roofGeometry(11.6 * s, 8.3 * s, 1.8), roofMat, group, [0, y + 2.75, 0]);
    for (const side of [-1, 1]) {
      const points = [];
      for (let i = 0; i <= 20; i++) {
        const u = i / 20 * 2 - 1;
        points.push([u * 5.8 * s, y + 3.05 + 0.6 * Math.pow(Math.abs(u), 5), side * 4.15 * s]);
      }
      curveTube(points, 0.09 * s, mat.ink, group, 20);
      for (let i = -12; i <= 12; i++) {
        const u = i / 12;
        const pts = [];
        for (let j = 0; j <= 8; j++) {
          const v = j / 8;
          pts.push([u * 5.8 * s, y + 2.77 + 1.8 * (1 - Math.pow(v, 0.62)) + 0.6 * Math.pow(Math.abs(u), 5) + 0.28 * Math.pow(v, 8), side * v * 4.15 * s]);
        }
        curveTube(pts, 0.025, mat.stone, group, 8);
      }
    }
    cylinderBetween([-5.8 * s, y + 5.15, 0], [5.8 * s, y + 5.15, 0], 0.08, 0.08, mat.ink, group);
  }
  const topY = 0.8 + (floors - 1) * 3.6 + 5.3;
  mesh(new THREE.ConeGeometry(0.17, 1.1, 8), mat.gold, group, [0, topY + 0.4, 0]);
  return group;
}

export function makeGate(mat) {
  const root = new THREE.Group();
  for (const side of [-1, 1]) {
    mesh(new THREE.BoxGeometry(1.2, 0.5, 1.2), mat.stone, root, [side * 3.9, 0.25, 0]);
    mesh(new THREE.CylinderGeometry(0.3, 0.38, 6.1, 10), mat.red, root, [side * 3.9, 3.3, 0]);
    mesh(new THREE.BoxGeometry(0.85, 0.25, 1.2), mat.wood, root, [side * 3.9, 5.7, 0]);
  }
  mesh(new THREE.BoxGeometry(9.7, 0.48, 0.63), mat.wood, root, [0, 5.8, 0]);
  mesh(new THREE.BoxGeometry(8.5, 0.32, 0.4), mat.red, root, [0, 4.8, 0]);
  const roofMat = mat.roof.clone(); roofMat.side = THREE.DoubleSide;
  mesh(roofGeometry(11, 3, 1), roofMat, root, [0, 6.06, 0]);
  const plaque = mesh(new THREE.BoxGeometry(1.9, 0.8, 0.14), mat.ink, root, [0, 5.5, 0.42]);
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 112;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#272d29'; ctx.fillRect(0, 0, 256, 112); ctx.strokeStyle = '#aa9568'; ctx.strokeRect(8, 8, 240, 96); ctx.font = '52px serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#c5b895'; ctx.fillText('听雨岭', 128, 75);
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
  mesh(new THREE.PlaneGeometry(1.8, 0.78), new THREE.MeshBasicMaterial({ map: tex }), root, [0, 5.5, 0.5]);
  return root;
}
