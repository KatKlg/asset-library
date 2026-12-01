import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createHero, createEnemy, makeMaterials } from './art.js';
import { createWorld, heightAt, SHRINE, RELIC, BOSS_HOME, pathCenter } from './world.js';
import { Soundscape } from './audio.js';

const SAVE_KEY = 'rainbound-journey-v1';
const SETTINGS_KEY = 'rainbound-settings-v1';
const clamp = THREE.MathUtils.clamp;
const smoothAngle = (a, b, factor) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * Math.min(1, factor);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const SAFE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyJ', 'KeyK', 'KeyF', 'KeyE', 'KeyH', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Tab']);

export function readSave() {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!data || data.version !== 1 || !data.player || !Array.isArray(data.deadIds) || !data.player.upgrades) return null;
    const upgrades = Object.fromEntries(['staff', 'vitality', 'spirit'].map(key => [key, clamp(Math.floor(Number(data.player.upgrades[key]) || 0), 0, 2)]));
    let deadIds = [...new Set(data.deadIds.filter(id => Number.isInteger(id) && id >= 0 && id <= 3))];
    const kills = deadIds.filter(id => id < 3).length, relic = !!data.relic && kills === 3;
    if (!relic) deadIds = deadIds.filter(id => id !== 3);
    const maxHp = 100 + upgrades.vitality * 20, maxMana = 100 + upgrades.spirit * 15;
    const bounded = (value, min, max, fallback) => Number.isFinite(value) ? clamp(value, min, max) : fallback;
    return {
      ...data, deadIds, kills, relic, won: relic && deadIds.includes(3), elapsed: bounded(data.elapsed, 0, 86400, 0), deaths: bounded(data.deaths, 0, 9999, 0),
      player: { x: bounded(data.player.x, -12, 12, -3), z: bounded(data.player.z, -59, 20, 5), hp: maxHp, mana: maxMana, stamina: 100, focus: bounded(data.player.focus, 0, 3, 0), gourds: 3,
        will: Math.floor(bounded(data.player.will, 0, 1000000, 0)), level: 1 + kills, sparks: Math.max(0, kills - Object.values(upgrades).reduce((sum, n) => sum + n, 0)), upgrades, maxHp, maxMana },
      stats: { hits: bounded(data.stats?.hits, 0, 100000, 0), dodges: bounded(data.stats?.dodges, 0, 100000, 0), spells: bounded(data.stats?.spells, 0, 100000, 0) },
    };
  } catch { return null; }
}
export function readSettings() {
  const defaults = { sound: true, difficulty: 'pilgrim', quality: 'high', reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches };
  try {
    const data = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') || {};
    return { sound: typeof data.sound === 'boolean' ? data.sound : defaults.sound, difficulty: data.difficulty === 'tempest' ? 'tempest' : 'pilgrim', quality: data.quality === 'low' ? 'low' : 'high', reducedMotion: typeof data.reducedMotion === 'boolean' ? data.reducedMotion : defaults.reducedMotion };
  } catch { return defaults; }
}

const InkShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, strength: { value: 0.006 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float strength;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float luminance = dot(col, vec3(0.299,0.587,0.114));
      col = mix(vec3(luminance), col, 0.69);
      col *= vec3(1.038, 1.018, 0.953);
      float grain = hash(vUv * vec2(1567.0, 973.0));
      col += (grain - 0.5) * strength;
      float vignette = smoothstep(0.88, 0.22, distance(vUv, vec2(0.51, 0.53)));
      col *= 0.94 + vignette * 0.06;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export class InkboundGame {
  constructor(container, onState, onEvent) {
    this.container = container; this.onState = onState; this.onEvent = onEvent;
    this.disposed = false; this.paused = false; this.photoMode = false; this.keys = new Set(); this.settings = readSettings();
    this.sound = new Soundscape(); this.sound.enabled = this.settings.sound;
    this.time = 0; this.lastFrame = performance.now(); this.snapshotTimer = 0; this.effects = []; this.floating = []; this.framesRendered = 0;
    this.enemyId = 0; this.attackTimer = 0; this.attackLength = 0; this.combo = 0; this.comboReset = 0; this.attackHit = false;
    this.attackQueued = false; this.dodgeTimer = 0; this.invincible = 0; this.hurtTimer = 0; this.cloudTimer = 0; this.shake = 0;
    this.cooldowns = { immobilize: 0, cloud: 0, heal: 0, heavy: 0 }; this.actionMessageCooldown = 0;
    this.cameraYaw = 0.26; this.cameraPitch = 0.22; this.cameraDistance = 16; this.dragging = false; this.lockedId = null;
    this.started = false; this.kills = 0; this.relic = false; this.won = false; this.deaths = 0; this.elapsed = 0; this.stats = { hits: 0, dodges: 0, spells: 0 };
    this.player = { x: 0, z: 10, hp: 100, mana: 100, stamina: 100, focus: 0, gourds: 3, will: 0, level: 1, sparks: 0, upgrades: { staff: 0, vitality: 0, spirit: 0 }, maxHp: 100, maxMana: 100 };
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#bdccd5'); this.scene.fog = new THREE.Fog('#9cafbf', 30, 165);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.settings.quality === 'high' ? 1.5 : 1));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = this.settings.quality === 'high'; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.15;
    this.renderer.domElement.setAttribute('aria-label', 'Three-dimensional ink-wash mountain world. Use WASD to move and J to attack.');
    this.renderer.domElement.setAttribute('role', 'img'); this.renderer.domElement.tabIndex = -1;
    container.appendChild(this.renderer.domElement);
    this.camera = new THREE.PerspectiveCamera(47, container.clientWidth / container.clientHeight, 0.1, 450);
    this.scene.add(new THREE.HemisphereLight('#dce8f1', '#395870', 1.5));
    this.sunlight = new THREE.DirectionalLight('#d6e6f6', 1.8); this.sunlight.position.set(-20, 38, 12); this.sunlight.castShadow = true;
    this.sunlight.shadow.mapSize.set(2048, 2048); this.sunlight.shadow.camera.left = -24; this.sunlight.shadow.camera.right = 24; this.sunlight.shadow.camera.top = 24; this.sunlight.shadow.camera.bottom = -24; this.sunlight.shadow.camera.near = 1; this.sunlight.shadow.camera.far = 100; this.sunlight.shadow.bias = -0.0007; this.sunlight.shadow.normalBias = 0.035; this.sunlight.shadow.radius = 3;
    this.scene.add(this.sunlight); this.scene.add(this.sunlight.target);
    const fill = new THREE.DirectionalLight('#81acbf', 0.7); fill.position.set(12, 15, -25); this.scene.add(fill);
    const rainPositions=[];for(let i=0;i<620;i++){const x=(i*17.77%90)-45,z=(i*29.73%110)-85,y=(i*3.19%24)+1;rainPositions.push(x,y,z,x-.18,y-1.2,z);}
    const rainGeometry=new THREE.BufferGeometry();rainGeometry.setAttribute('position',new THREE.Float32BufferAttribute(rainPositions,3));this.scene.add(new THREE.LineSegments(rainGeometry,new THREE.LineBasicMaterial({color:'#b9dfef',transparent:true,opacity:.3})));
    this.materials = makeMaterials(); this.world = createWorld(this.scene, this.materials);
    this.hero = createHero(this.materials); this.hero.root.scale.setScalar(1.1); this.scene.add(this.hero.root);
    const heroMaterialMap = new Map(); this.heroMaterials = [];
    this.hero.root.traverse(object => {
      if (!object.isMesh) return;
      if (!heroMaterialMap.has(object.material)) { const material = object.material.clone(); material.transparent = true; material.forceSinglePass = true; heroMaterialMap.set(object.material, material); this.heroMaterials.push(material); }
      object.material = heroMaterialMap.get(object.material);
    });
    this.decoyModel = this.hero.root.clone(true); this.decoyModel.visible = false;
    const decoyMaterials = new Map();
    this.decoyModel.traverse(object => {
      if (!object.isMesh) return;
      if (!decoyMaterials.has(object.material)) decoyMaterials.set(object.material, new THREE.MeshBasicMaterial({ color: '#a7b198', transparent: true, opacity: 0.28, depthWrite: false }));
      object.material = decoyMaterials.get(object.material); object.castShadow = false;
    });
    this.scene.add(this.decoyModel);
    this.hero.root.position.set(this.player.x, heightAt(this.player.x, this.player.z) + 0.08, this.player.z);
    this.playerShadow = this.makeShadow(0.67); this.scene.add(this.playerShadow);
    this.enemies = [];
    this.spawnEnemy('Hailglass Scout', -1.6, -6, false, 76);
    this.spawnEnemy('Storm Prong', 2.4, -17.5, false, 92);
    this.spawnEnemy('Sluice Keeper', -3.5, -29.5, false, 104);
    this.spawnEnemy('Thunder Reservoir', BOSS_HOME.x, BOSS_HOME.z, true, 460);
    this.composer = new EffectComposer(this.renderer); this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.inkPass = new ShaderPass(InkShader); this.composer.addPass(this.inkPass); this.composer.addPass(new OutputPass());
    this.renderer.info.autoReset = false;
    this.projector = new THREE.Vector3(); this.cameraTarget = new THREE.Vector3(this.player.x, heightAt(this.player.x, this.player.z) + 1.8, this.player.z - 3.5);
    this.updateCamera(1, true);
    this.bindEvents();
    if (readSave()) this.restart(true); else this.publish();
    this.frame = requestAnimationFrame(t => this.tick(t));
  }

  makeShadow(radius) {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d'), gradient = ctx.createRadialGradient(32, 32, 3, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(24,30,22,0.33)'); gradient.addColorStop(0.5, 'rgba(24,30,22,0.16)'); gradient.addColorStop(1, 'rgba(24,30,22,0)'); ctx.fillStyle = gradient; ctx.fillRect(0, 0, 64, 64);
    const object = new THREE.Mesh(new THREE.PlaneGeometry(radius * 3, radius * 3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false })); object.rotation.x = -Math.PI / 2;
    return object;
  }

  spawnEnemy(name, x, z, boss, hp) {
    const model = createEnemy(this.materials, boss); model.root.position.set(x, heightAt(x, z) + 0.08, z); model.root.rotation.y = Math.PI;
    this.scene.add(model.root);
    const shadow = this.makeShadow(boss ? 1.1 : 0.6); this.scene.add(shadow);
    const indicator = new THREE.Mesh(new THREE.RingGeometry(boss ? 1.3 : 0.65, boss ? 1.38 : 0.72, 48), new THREE.MeshBasicMaterial({ color: '#9e432b', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); indicator.rotation.x = -Math.PI / 2; this.scene.add(indicator);
    const enemy = { id: this.enemyId++, name, x, z, homeX: x, homeZ: z, model, shadow, indicator, boss, hp, maxHp: hp, state: 'idle', timer: 0, cooldown: boss ? 1.8 : 1, frozen: 0, hitFlash: 0, dead: false, active: false, phase: 1 };
    this.enemies.push(enemy); return enemy;
  }

  bindEvents() {
    this.handleKeyDown = event => {
      if (event.code === 'Escape') { event.preventDefault(); this.onEvent({ type: 'menu', menu: 'pause' }); return; }
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return;
      if (event.code === 'KeyM') { event.preventDefault(); this.onEvent({ type: 'menu', menu: 'map' }); return; }
      if (event.code === 'KeyC') { event.preventDefault(); this.onEvent({ type: 'menu', menu: 'journal' }); return; }
      if (this.paused || this.photoMode || this.player.hp <= 0 || this.won) return;
      if (event.code === 'Tab' && event.shiftKey) { event.preventDefault(); this.onEvent({ type: 'menu', menu: 'pause' }); return; }
      if (SAFE_KEYS.has(event.code)) event.preventDefault();
      this.keys.add(event.code); this.sound.start();
      if (event.repeat) return;
      const actions = { Space: 'dodge', KeyJ: 'attack', KeyK: 'heavy', KeyF: 'heavy', KeyE: 'interact', KeyH: 'heal', Digit1: 'immobilize', Digit2: 'cloud', Digit3: 'heavy', Digit4: 'heal', Tab: 'lock' };
      if (actions[event.code]) this.action(actions[event.code]);
    };
    this.handleKeyUp = event => this.keys.delete(event.code);
    this.handleBlur = () => { this.keys.clear(); this.dragging = false; if (!this.paused && this.started && !this.won && this.player.hp > 0) this.onEvent({ type: 'menu', menu: 'pause' }); };
    this.handlePointerDown = event => { this.sound.start(); if (this.paused) return; if (event.button === 0 && !this.photoMode) this.action('attack'); if (event.button === 2 || this.photoMode && event.pointerType === 'touch') { this.dragging = true; this.lastPointer = { x: event.clientX, y: event.clientY }; try { this.renderer.domElement.setPointerCapture(event.pointerId); } catch { /* Pointer may have ended during a resize. */ } } };
    this.handlePointerMove = event => { if (!this.dragging || this.paused) return; this.cameraYaw -= (event.clientX - this.lastPointer.x) * 0.005; this.cameraPitch = clamp(this.cameraPitch + (event.clientY - this.lastPointer.y) * 0.003, 0.18, 0.72); this.lastPointer = { x: event.clientX, y: event.clientY }; };
    this.handlePointerUp = () => { this.dragging = false; };
    this.handleContextMenu = event => event.preventDefault();
    this.handleWheel = event => { if (this.paused) return; event.preventDefault(); this.cameraDistance = clamp(this.cameraDistance + event.deltaY * 0.007, 10.5, 23); };
    this.handleResize = () => { if (this.disposed) return; const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h); this.composer.setSize(w, h); };
    this.handleVisibility = () => { if (document.hidden) this.handleBlur(); this.lastFrame = performance.now(); };
    window.addEventListener('keydown', this.handleKeyDown); window.addEventListener('keyup', this.handleKeyUp); window.addEventListener('blur', this.handleBlur); window.addEventListener('pointerup', this.handlePointerUp); window.addEventListener('resize', this.handleResize); document.addEventListener('visibilitychange', this.handleVisibility);
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown); this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove); this.renderer.domElement.addEventListener('contextmenu', this.handleContextMenu); this.renderer.domElement.addEventListener('wheel', this.handleWheel, { passive: false });
    this.resizeObserver = new ResizeObserver(this.handleResize); this.resizeObserver.observe(this.container);
  }

  setPaused(value) { this.paused = value; this.keys.clear(); this.dragging = false; this.lastFrame = performance.now(); this.sound.setPaused(value); this.publish(); }
  setPhotoMode(value) { this.photoMode = value; this.keys.clear(); this.dragging = false; }
  setKey(code, pressed) { if (pressed && !this.paused && !this.photoMode && this.player.hp > 0 && !this.won) { this.keys.add(code); this.sound.start(); } else this.keys.delete(code); }

  applySettings(settings) {
    this.settings = { ...this.settings, ...settings };
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* Gameplay remains available if storage is disabled. */ }
    this.sound.setEnabled(this.settings.sound); this.renderer.shadowMap.enabled = this.settings.quality === 'high';
    this.sound.setPaused(this.paused);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.settings.quality === 'high' ? 1.5 : 1)); this.handleResize(); this.publish();
  }

  notify(text, kind = 'info') {
    this.onEvent({ type: 'toast', text, kind });
  }

  unavailable(text) { if (this.actionMessageCooldown <= 0) { this.notify(text); this.actionMessageCooldown = 1.5; } }

  action(name) {
    if (this.paused || this.photoMode || this.player.hp <= 0 || this.won) return;
    this.sound.start();
    const p = this.player;
    if (name === 'attack' || name === 'heavy') {
      if (this.dodgeTimer > 0.13) return;
      if (this.attackTimer > 0) { if (name === 'attack') this.attackQueued = true; return; }
      const heavy = name === 'heavy';
      if (heavy && p.focus < 1) { this.unavailable('Build Focus with staff strikes before using Resolute Strike.'); return; }
      const cost = heavy ? 22 : 11;
      if (p.stamina < cost) { this.unavailable('Catch your breath. Stamina is recovering.'); return; }
      p.stamina -= cost; this.started = true; this.combo = heavy ? 4 : this.comboReset > 0 ? this.combo % 3 + 1 : 1; this.comboReset = 1.4;
      this.heavyFocus = heavy ? Math.floor(p.focus) : 0; if (heavy) p.focus -= this.heavyFocus;
      this.attackLength = heavy ? 0.76 : this.combo === 3 ? 0.55 : 0.42; this.attackTimer = this.attackLength; this.attackHit = false; this.attackQueued = false;
      const target = this.getNearest(heavy ? 7 : 5.8);
      if (target) { this.hero.root.rotation.y = Math.atan2(-(target.x - p.x), -(target.z - p.z)); this.attackTarget = target.id; } else this.attackTarget = null;
      this.sound.play('attack');
      if (heavy) this.notify('Resolute Strike', 'combat');
    } else if (name === 'dodge') {
      if (this.dodgeTimer > 0 || p.stamina < 22) { if (p.stamina < 22) this.unavailable('Not enough stamina to dodge.'); return; }
      p.stamina -= 22; this.dodgeTimer = 0.55; this.invincible = 0.62; this.attackTimer = 0; this.attackQueued = false; this.started = true; this.stats.dodges++;
      const direction = this.movementDirection();
      if (direction.lengthSq() < 0.1) direction.set(-Math.sin(this.hero.root.rotation.y), 0, -Math.cos(this.hero.root.rotation.y));
      this.dodgeDirection = direction.normalize(); this.sound.play('dodge'); this.addRing(p.x, p.z, '#e9dfba', 0.8, 0.42);
    } else if (name === 'immobilize') {
      if (this.cooldowns.immobilize > 0) { this.unavailable('Resonant Clamp is recovering.'); return; }
      if (p.mana < 30) { this.unavailable('Not enough mana. Rest at an rain gauge shrine.'); return; }
      const target = this.getNearest(13);
      if (!target) { this.unavailable('Move closer to a guardian to bind it.'); return; }
      p.mana -= 30; this.cooldowns.immobilize = 14; target.frozen = target.boss ? 4 : 5.5; target.state = 'idle'; target.timer = 0; this.stats.spells++; this.started = true;
      this.sound.play('spell'); this.addBurst(target.x, target.z, '#cbae62', 38, 1.7); this.addRing(target.x, target.z, '#c2a04e', 2, 0.7);
      this.notify('Resonant Clamp · the moment stands still', 'spell');
    } else if (name === 'cloud') {
      if (this.cooldowns.cloud > 0) { this.unavailable('Pressure Shift is recovering.'); return; }
      if (p.mana < 25) { this.unavailable('Not enough mana. Rest at an rain gauge shrine.'); return; }
      p.mana -= 25; this.cooldowns.cloud = 18; this.cloudTimer = 4; this.invincible = 1.3; this.decoy = { x: p.x, z: p.z, timer: 4 }; this.stats.spells++; this.started = true;
      this.decoyModel.position.copy(this.hero.root.position); this.decoyModel.rotation.copy(this.hero.root.rotation); this.decoyModel.visible = true;
      this.sound.play('spell'); this.addBurst(p.x, p.z, '#dfdcd0', 38, 2); this.notify('Pressure Shift · unseen, unbound', 'spell');
    } else if (name === 'heal') {
      if (p.gourds < 1) { this.unavailable('The reservoir is empty. Refill it at the rain gauge shrine.'); return; }
      if (p.hp >= p.maxHp) { this.unavailable('Your vitality is already full.'); return; }
      if (this.cooldowns.heal > 0) return;
      p.gourds--; p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.48); this.cooldowns.heal = 1.8; this.sound.play('heal'); this.addBurst(p.x, p.z, '#97a471', 22, 1.2); this.notify('A moment of renewal. Vitality restored.', 'heal');
    } else if (name === 'interact') {
      if (distance(p, SHRINE) < 4.2) {
        if (this.enemies.some(e => !e.dead && e.active && distance(p, e) < 9)) { this.unavailable('Find stillness first. A guardian is nearby.'); return; }
        p.hp = p.maxHp; p.mana = p.maxMana; p.stamina = 100; p.gourds = 3; const saved = this.save(); this.sound.play('bell'); this.addBurst(SHRINE.x, SHRINE.z, '#ceb374', 25, 2); this.notify(saved ? 'Incense offered. Journey saved. Vitality and reservoir restored.' : 'Vitality and reservoir restored. Browser storage is unavailable; this journey could not be saved.', saved ? 'saved' : 'info');
      } else if (!this.relic && distance(p, RELIC) < 4) {
        if (this.kills < 3) { this.unavailable('The seal holds. Defeat all three path guardians.'); return; }
        this.relic = true; this.world.relic.visible = false; this.world.beacon.visible = false; p.mana = p.maxMana; p.hp = p.maxHp; p.gourds = Math.max(p.gourds, 2); p.will += 150; this.sound.play('bell'); this.addBurst(RELIC.x, RELIC.z, '#d3b368', 46, 2.5); this.notify('Relic awakened · The Thunder Reservoir stirs.', 'relic'); this.save();
        this.onEvent({ type: 'chapter', title: 'An old promise awakens', subtitle: 'Cross the temple grounds. Face the Thunder Reservoir.' });
      } else {
        this.unavailable(this.kills < 3 ? 'Follow the stone path. Three guardians stand before the relic.' : !this.relic ? 'The ancient relic waits beside the temple.' : 'The Sentinel awaits in the courtyard beyond the temple.');
      }
    } else if (name === 'lock') {
      if (this.lockedId !== null) { this.lockedId = null; this.notify('Target released.'); }
      else { const target = this.getNearest(18); if (target) { this.lockedId = target.id; this.notify(`Locked on · ${target.name}`); } else this.unavailable('No guardian within sight.'); }
    }
    this.publish();
  }

  getNearest(range = Infinity) {
    if (this.lockedId !== null) { const locked = this.enemies.find(e => e.id === this.lockedId && !e.dead && (!e.boss || this.relic)); if (locked && distance(this.player, locked) < range) return locked; }
    let best = null, nearest = range;
    for (const e of this.enemies) { if (e.dead || e.boss && !this.relic) continue; const d = distance(this.player, e); if (d < nearest) { best = e; nearest = d; } }
    return best;
  }

  movementDirection() {
    let x = 0, z = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) z -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) z += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    return new THREE.Vector3(x * Math.cos(this.cameraYaw) + z * Math.sin(this.cameraYaw), 0, -x * Math.sin(this.cameraYaw) + z * Math.cos(this.cameraYaw)).normalize();
  }

  tick(now) {
    if (this.disposed) return;
    const dt = Math.min(0.05, Math.max(0, (now - this.lastFrame) / 1000)); this.lastFrame = now;
    if (!this.paused) {
      this.time += dt; this.world.update(this.time, dt);
      if (!this.photoMode) {
        if (this.player.hp > 0 && !this.won) { this.updatePlayer(dt); this.updateEnemies(dt); if (this.started) this.elapsed += dt; }
        this.updateDeaths(dt); this.updateEffects(dt);
      }
      this.updateCamera(dt);
    }
    this.inkPass.uniforms.time.value = this.time; this.renderer.info.reset(); this.composer.render(); this.framesRendered++;
    this.snapshotTimer -= dt;
    if (this.snapshotTimer <= 0) { this.publish(); this.snapshotTimer = 0.1; }
    this.frame = requestAnimationFrame(t => this.tick(t));
  }

  updatePlayer(dt) {
    const p = this.player;
    this.invincible = Math.max(0, this.invincible - dt); this.hurtTimer = Math.max(0, this.hurtTimer - dt); this.cloudTimer = Math.max(0, this.cloudTimer - dt); this.actionMessageCooldown -= dt;
    this.comboReset -= dt; this.shake = Math.max(0, this.shake - dt * 1.8);
    for (const key of Object.keys(this.cooldowns)) this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
    if (this.decoy) { this.decoy.timer -= dt; if (this.decoy.timer <= 0) { this.decoy = null; this.decoyModel.visible = false; } }
    const direction = this.movementDirection(); const moving = direction.lengthSq() > 0.1;
    const sprinting = moving && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) && p.stamina > 1;
    let speed = this.cloudTimer > 0 ? 8.2 : sprinting ? 7.8 : 5.5;
    if (this.attackTimer > 0) speed *= 0.22;
    if (this.hurtTimer > 0.15) speed *= 0.55;
    if (moving && this.dodgeTimer <= 0) {
      this.started = true; p.x += direction.x * speed * dt; p.z += direction.z * speed * dt;
      if (this.attackTimer <= 0) this.hero.root.rotation.y = smoothAngle(this.hero.root.rotation.y, Math.atan2(-direction.x, -direction.z), dt * 14);
      if (sprinting) p.stamina = Math.max(0, p.stamina - dt * 13);
    }
    if (this.dodgeTimer > 0) { this.dodgeTimer -= dt; p.x += this.dodgeDirection.x * dt * 12.5; p.z += this.dodgeDirection.z * dt * 12.5; }
    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      const progress = 1 - this.attackTimer / this.attackLength;
      const target = this.enemies.find(e => e.id === this.attackTarget && !e.dead);
      if (target && progress < 0.36 && distance(p, target) > (target.boss ? 2.6 : 1.8)) {
        const d = distance(p, target); p.x += (target.x - p.x) / d * dt * 6; p.z += (target.z - p.z) / d * dt * 6;
      }
      if (!this.attackHit && progress > (this.combo === 4 ? 0.48 : 0.33)) { this.attackHit = true; this.strike(); }
      if (this.attackTimer <= 0 && this.attackQueued) { this.attackTimer = 0; this.action('attack'); }
    }
    p.z = clamp(p.z, -59, 20); p.x = clamp(p.x, pathCenter(p.z) - 11.5, pathCenter(p.z) + 11.5);
    // The temple hall is solid. Its courtyard and relic remain accessible on the west side.
    const templeMinX = 2.2, templeMaxX = 10.6, templeMinZ = -41.4, templeMaxZ = -35.3;
    if (p.x > templeMinX && p.x < templeMaxX && p.z > templeMinZ && p.z < templeMaxZ) {
      const edges = [{ d: p.x - templeMinX, axis: 'x', value: templeMinX }, { d: templeMaxX - p.x, axis: 'x', value: templeMaxX }, { d: p.z - templeMinZ, axis: 'z', value: templeMinZ }, { d: templeMaxZ - p.z, axis: 'z', value: templeMaxZ }].sort((a, b) => a.d - b.d); p[edges[0].axis] = edges[0].value;
    }
    for (const obstacle of this.world.colliders) {
      const d = distance(p, obstacle), radius = obstacle.radius + 0.28;
      if (d < radius) { const dx = d > 0.001 ? (p.x - obstacle.x) / d : 1, dz = d > 0.001 ? (p.z - obstacle.z) / d : 0; p.x = obstacle.x + dx * radius; p.z = obstacle.z + dz * radius; }
    }
    if (this.dodgeTimer <= 0) for (const enemy of this.enemies) {
      if (enemy.dead) continue;
      const d = distance(p, enemy), radius = enemy.boss ? 1.25 : 0.75;
      if (d < radius) { const dx = d > 0.001 ? (p.x - enemy.x) / d : 1, dz = d > 0.001 ? (p.z - enemy.z) / d : 0; p.x = enemy.x + dx * radius; p.z = enemy.z + dz * radius; }
    }
    if (!sprinting && this.attackTimer <= 0 && this.dodgeTimer <= 0) p.stamina = Math.min(100, p.stamina + dt * 22);
    p.mana = Math.min(p.maxMana, p.mana + dt * (this.player.upgrades.spirit ? 1.25 : 0.72));
    const y = heightAt(p.x, p.z) + 0.08;
    this.hero.root.position.set(p.x, y, p.z);
    const stride = Math.sin(this.time * (sprinting ? 13 : 10)); const blend = moving && this.dodgeTimer <= 0 ? 1 : 0;
    this.hero.legs[0].rotation.x = stride * 0.66 * blend; this.hero.legs[1].rotation.x = -stride * 0.66 * blend;
    this.hero.body.position.y = moving ? Math.abs(stride) * 0.06 : Math.sin(this.time * 2) * 0.018;
    this.hero.body.rotation.x = this.dodgeTimer > 0 ? -0.9 : moving ? 0.1 : 0;
    this.hero.body.rotation.z = 0; this.hero.body.rotation.y = 0;
    this.hero.arms[0].rotation.x = -stride * 0.5 * blend; this.hero.arms[1].rotation.x = stride * 0.35 * blend;
    this.hero.arms[0].rotation.z = -0.16; this.hero.arms[1].rotation.z = 0.17;
    this.hero.staff.rotation.z = -0.34; this.hero.staff.rotation.x = -0.22;
    if (this.attackTimer > 0) {
      const phase = 1 - this.attackTimer / this.attackLength;
      const swing = Math.sin(phase * Math.PI);
      this.hero.body.rotation.y = this.combo === 4 ? -swing * 0.35 : Math.sin(phase * Math.PI * 2 - 0.8) * 0.75;
      this.hero.arms[1].rotation.x = this.combo === 4 ? -swing * 2.8 : -swing * 1.7;
      this.hero.arms[1].rotation.z = this.combo === 4 ? swing * 0.25 : -swing * 1.25;
      this.hero.arms[0].rotation.x = -swing * 1.3; this.hero.staff.rotation.z = this.combo === 4 ? swing * 0.2 : -swing * 1.7;
      this.hero.staff.rotation.x = -swing * 0.9;
    }
    if (this.dodgeTimer > 0) { this.hero.body.position.y = -0.42; this.hero.legs[0].rotation.x = -0.85; this.hero.legs[1].rotation.x = 0.9; }
    if (this.hurtTimer > 0.16) this.hero.body.rotation.z = Math.sin(this.hurtTimer * 25) * 0.16;
    this.hero.scarf.rotation.y = Math.sin(this.time * 2.4) * 0.25 + (moving ? 0.6 : 0.15); this.hero.scarf.rotation.x = Math.sin(this.time * 3) * 0.13;
    this.hero.root.visible = true;
    for (const material of this.heroMaterials) { material.opacity = this.cloudTimer > 0 ? 0.28 : 1; material.depthWrite = this.cloudTimer <= 0; }
    this.playerShadow.position.set(p.x, y + 0.01, p.z);
  }

  strike() {
    const heavy = this.combo === 4, range = heavy ? 4.7 : 3.4;
    const damage = (heavy ? 48 + this.heavyFocus * 28 : this.combo === 3 ? 33 : 22) + this.player.upgrades.staff * 7;
    const p = this.player;
    this.addSlash(p.x, p.z, this.hero.root.rotation.y, heavy);
    let hit = false;
    for (const enemy of this.enemies) {
      if (enemy.dead || enemy.boss && !this.relic || distance(p, enemy) > range + (enemy.boss ? 0.7 : 0)) continue;
      const dealt = Math.round(damage * (enemy.frozen > 0 ? 1.18 : 1));
      enemy.hp = Math.max(0, enemy.hp - dealt); enemy.hitFlash = 0.28; enemy.active = true; enemy.cooldown = Math.max(enemy.cooldown, 0.55);
      if (heavy || enemy.frozen <= 0 && !enemy.boss) { enemy.state = 'stagger'; enemy.timer = heavy ? 0.7 : 0.33; }
      const d = Math.max(0.01, distance(p, enemy)); if (!enemy.boss) { enemy.x += (enemy.x - p.x) / d * (heavy ? 0.9 : 0.25); enemy.z += (enemy.z - p.z) / d * (heavy ? 0.9 : 0.25); }
      this.addBurst(enemy.x, enemy.z, enemy.frozen > 0 ? '#d0ab54' : '#c5b184', heavy ? 25 : 14, 0.55);
      this.floating.push({ id: `${this.time}-${enemy.id}`, text: `${dealt}`, x: enemy.x, y: heightAt(enemy.x, enemy.z) + (enemy.boss ? 4 : 2.8), z: enemy.z, life: 1, heavy });
      hit = true; this.stats.hits++; this.player.focus = Math.min(3, this.player.focus + (heavy ? 0 : this.combo === 3 ? 0.45 : 0.27));
      if (enemy.hp <= 0) this.defeatEnemy(enemy);
    }
    if (hit) { this.sound.play('hit'); this.shake = this.settings.reducedMotion ? 0 : heavy ? 0.18 : 0.07; }
  }

  defeatEnemy(enemy) {
    enemy.dead = true; enemy.state = 'dead'; enemy.timer = 1.3; enemy.indicator.visible = false; enemy.shadow.visible = false;
    if (this.lockedId === enemy.id) this.lockedId = null;
    if (enemy.boss) {
      this.player.will += 500; this.won = true; this.hero.root.visible = true; this.sound.play('win'); this.addBurst(enemy.x, enemy.z, '#cfb067', 60, 3); this.save();
      this.onEvent({ type: 'victory' });
    } else {
      this.kills++; this.player.will += 100 + this.kills * 25; this.player.sparks++; this.player.level = 1 + this.kills; this.player.mana = Math.min(this.player.maxMana, this.player.mana + 18); this.player.hp = Math.min(this.player.maxHp, this.player.hp + 12);
      this.notify(`${enemy.name} defeated · +1 Spark · +${100 + this.kills * 25} Will`, 'victory');
      if (this.kills === 3) this.onEvent({ type: 'chapter', title: 'The way is open', subtitle: 'Find the golden relic beside the temple. Press E to awaken it.' });
    }
    this.publish();
  }

  updateEnemies(dt) {
    const p = this.player;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = distance(p, e); e.hitFlash = Math.max(0, e.hitFlash - dt); e.cooldown -= dt;
      e.frozen = Math.max(0, e.frozen - dt);
      if (!e.active && this.started && d < (e.boss ? 16 : 11) && (!e.boss || this.relic)) { e.active = true; if (e.boss) { this.sound.play('bell'); this.onEvent({ type: 'chapter', title: 'Thunder Reservoir', subtitle: '“Some promises outlive the ones who made them.”' }); } }
      if (e.boss && e.hp < e.maxHp * 0.5 && e.phase === 1) { e.phase = 2; e.cooldown = 0.8; this.notify('The reservoir gathers static charge. Watch for its sweeping conductor.', 'danger'); this.addRing(e.x, e.z, '#84382c', 5, 1); }
      const target = this.decoy || p;
      const targetDist = distance(target, e);
      let walking = false;
      if (e.active && e.frozen <= 0) {
        const range = e.boss ? e.phase === 2 ? 4.8 : 3.4 : 2.2;
        if (e.state === 'windup') {
          e.timer -= dt;
          if (e.timer <= 0) {
            e.state = 'attack'; e.timer = 0.44; e.cooldown = e.boss ? e.phase === 2 ? 1.15 : 1.7 : 1.8;
            const hitRange = e.boss ? e.phase === 2 ? 5.5 : 4.1 : 2.9;
            this.addSlash(e.x, e.z, e.model.root.rotation.y, e.boss, true);
            if (distance(p, e) < hitRange && this.invincible <= 0 && this.cloudTimer <= 0) this.hurt(e.boss ? e.phase === 2 ? 25 : 22 : 14, e);
            else if (distance(p, e) < hitRange + 2 && this.dodgeTimer > 0) { this.player.focus = Math.min(3, this.player.focus + 0.25); this.notify('Perfect evasion · Focus gained', 'combat'); }
          }
        } else if (e.state === 'attack' || e.state === 'stagger') { e.timer -= dt; if (e.timer <= 0) e.state = 'idle'; }
        else if (targetDist > range) {
          const speed = e.boss ? e.phase === 2 ? 3.9 : 3.1 : 2.75;
          e.x += (target.x - e.x) / Math.max(targetDist, 0.01) * dt * speed; e.z += (target.z - e.z) / Math.max(targetDist, 0.01) * dt * speed; walking = true;
          e.model.root.rotation.y = smoothAngle(e.model.root.rotation.y, Math.atan2(-(target.x - e.x), -(target.z - e.z)), dt * 8);
        } else if (e.cooldown <= 0) {
          e.state = 'windup'; e.timer = e.boss ? e.phase === 2 ? 0.88 : 1.03 : 0.87; e.windupLength = e.timer;
          e.model.root.rotation.y = Math.atan2(-(target.x - e.x), -(target.z - e.z));
        }
        if (d > 25 && !e.boss) { e.active = false; e.state = 'idle'; }
      }
      e.model.root.position.set(e.x, heightAt(e.x, e.z) + 0.08, e.z);
      e.shadow.position.set(e.x, heightAt(e.x, e.z) + 0.09, e.z);
      const stride = Math.sin(this.time * 8 + e.id);
      e.model.legs[0].rotation.x = walking ? stride * 0.5 : 0; e.model.legs[1].rotation.x = walking ? -stride * 0.5 : 0;
      e.model.body.position.y = walking ? Math.abs(stride) * 0.05 : Math.sin(this.time * 2 + e.id) * 0.02;
      e.model.body.rotation.z = e.hitFlash > 0 ? Math.sin(e.hitFlash * 35) * 0.12 : 0;
      e.model.arms[1].rotation.x = e.state === 'windup' ? -2.3 : e.state === 'attack' ? 0.5 : walking ? stride * 0.3 : -0.12;
      e.model.arms[0].rotation.x = e.state === 'windup' ? -1.4 : walking ? -stride * 0.3 : -0.1;
      e.indicator.position.set(e.x, heightAt(e.x, e.z) + 0.14, e.z);
      if (e.state === 'windup' && e.frozen <= 0) { const progress = 1 - e.timer / e.windupLength; e.indicator.material.opacity = 0.45 + progress * 0.4; e.indicator.material.color.set('#a74a2e'); e.indicator.scale.setScalar((e.boss ? 3.7 : 3.3) * (0.5 + progress * 0.5)); }
      else if (e.frozen > 0) { e.indicator.material.opacity = 0.75; e.indicator.material.color.set('#be9e52'); e.indicator.scale.setScalar(1.35 + Math.sin(this.time * 3) * 0.08); e.model.arms[1].rotation.x = -0.6; }
      else if (this.lockedId === e.id) { e.indicator.material.opacity = 0.55; e.indicator.material.color.set('#bca16b'); e.indicator.scale.setScalar(1.3); }
      else e.indicator.material.opacity = 0;
    }
  }

  updateDeaths(dt) {
    for (const enemy of this.enemies) {
      if (!enemy.dead || !enemy.model.root.visible) continue;
      enemy.timer -= dt; enemy.model.root.rotation.z = Math.min(1.4, (1.3 - enemy.timer) * 1.8);
      if (enemy.timer <= 0) enemy.model.root.visible = false;
    }
  }

  hurt(amount, enemy) {
    if (this.player.hp <= 0) return;
    const multiplier = this.settings.difficulty === 'pilgrim' ? 0.7 : 1;
    this.player.hp = Math.max(0, this.player.hp - Math.round(amount * multiplier)); this.hurtTimer = 0.45; this.invincible = 0.9; this.shake = this.settings.reducedMotion ? 0 : 0.15; this.sound.play('hurt');
    this.onEvent({ type: 'hurt' });
    const d = Math.max(0.1, distance(this.player, enemy)); this.player.x += (this.player.x - enemy.x) / d * 0.45; this.player.z += (this.player.z - enemy.z) / d * 0.45;
    if (this.player.hp <= 0) { this.deaths++; this.hero.body.rotation.z = -1.2; this.hero.root.visible = true; this.keys.clear(); this.onEvent({ type: 'death' }); }
  }

  addRing(x, z, color, radius, duration) {
    const object = new THREE.Mesh(new THREE.RingGeometry(radius * 0.9, radius, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false })); object.rotation.x = -Math.PI / 2; object.position.set(x, heightAt(x, z) + 0.17, z); this.scene.add(object); this.effects.push({ object, life: duration, maxLife: duration, type: 'ring' });
  }

  addSlash(x, z, rotation, heavy, hostile = false) {
    const geo = new THREE.TorusGeometry(heavy ? 3.1 : 2.1, heavy ? 0.075 : 0.04, 4, 38, Math.PI * 1.45);
    const object = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: hostile ? '#8e4635' : heavy ? '#e0bf72' : '#e3dbc1', transparent: true, opacity: 0.88, depthWrite: false, side: THREE.DoubleSide }));
    object.position.set(x, heightAt(x, z) + 1.35, z); object.rotation.set(Math.PI / 2 + 0.14, 0, rotation + 0.8); this.scene.add(object); this.effects.push({ object, life: 0.24, maxLife: 0.24, type: 'slash' });
    if (heavy) this.addRing(x, z, hostile ? '#8e4635' : '#c0a065', 3.5, 0.48);
  }

  addBurst(x, z, color, count, duration) {
    const geo = new THREE.BufferGeometry(), positions = new Float32Array(count * 3), velocities = [];
    const y = heightAt(x, z);
    for (let i = 0; i < count; i++) { positions.set([x + (Math.random() - 0.5) * 0.4, y + 1.2 + Math.random(), z + (Math.random() - 0.5) * 0.4], i * 3); const a = Math.random() * Math.PI * 2, speed = 1 + Math.random() * 3; velocities.push(new THREE.Vector3(Math.cos(a) * speed, 1 + Math.random() * 3, Math.sin(a) * speed)); }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3)); const object = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.07, transparent: true, opacity: 0.9, depthWrite: false })); this.scene.add(object); this.effects.push({ object, life: duration, maxLife: duration, type: 'burst', velocities });
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i]; e.life -= dt;
      if (e.life <= 0) { this.scene.remove(e.object); e.object.geometry.dispose(); e.object.material.dispose(); this.effects.splice(i, 1); continue; }
      e.object.material.opacity = e.life / e.maxLife * 0.85;
      if (e.type === 'ring') e.object.scale.setScalar(1 + (1 - e.life / e.maxLife) * 1.2);
      if (e.type === 'slash') { e.object.rotation.z += dt * 7; e.object.scale.setScalar(1 + (1 - e.life / e.maxLife) * 0.25); }
      if (e.type === 'burst') { const pos = e.object.geometry.attributes.position; for (let j = 0; j < e.velocities.length; j++) { const v = e.velocities[j]; v.y -= dt * 4; pos.array[j * 3] += v.x * dt; pos.array[j * 3 + 1] += v.y * dt; pos.array[j * 3 + 2] += v.z * dt; } pos.needsUpdate = true; }
    }
    for (let i = this.floating.length - 1; i >= 0; i--) { this.floating[i].life -= dt; this.floating[i].y += dt * 1.4; if (this.floating[i].life <= 0) this.floating.splice(i, 1); }
  }

  updateCamera(dt, immediate = false) {
    const p = this.player;
    const target = new THREE.Vector3(p.x - Math.sin(this.cameraYaw) * 3, heightAt(p.x, p.z) + 3.25, p.z - Math.cos(this.cameraYaw) * 3);
    const factor = immediate ? 1 : 1 - Math.exp(-dt * 5);
    this.cameraTarget.lerp(target, factor);
    const horizontal = this.cameraDistance * Math.cos(this.cameraPitch);
    const pos = new THREE.Vector3(p.x + Math.sin(this.cameraYaw) * horizontal, heightAt(p.x, p.z) + this.cameraDistance * Math.sin(this.cameraPitch) + 2, p.z + Math.cos(this.cameraYaw) * horizontal);
    this.camera.position.lerp(pos, factor);
    if (this.shake > 0 && !this.settings.reducedMotion) { this.camera.position.x += (Math.random() - 0.5) * this.shake; this.camera.position.y += (Math.random() - 0.5) * this.shake; }
    this.camera.lookAt(this.cameraTarget);
    this.sunlight.position.set(p.x - 20, 38, p.z + 12); this.sunlight.target.position.set(p.x, 0, p.z - 5);
  }

  project(x, y, z) {
    this.projector.set(x, y, z).project(this.camera);
    return { x: (this.projector.x * 0.5 + 0.5) * 100, y: (-this.projector.y * 0.5 + 0.5) * 100, visible: this.projector.z < 1 && this.projector.z > -1 && Math.abs(this.projector.x) < 1.2 && Math.abs(this.projector.y) < 1.2 };
  }

  publish() {
    if (this.disposed) return;
    const p = this.player;
    const nearby = distance(p, SHRINE) < 4.2 ? { label: 'Offer rain gauge', detail: 'Rest & save your journey', key: 'E' } : !this.relic && distance(p, RELIC) < 4 ? { label: this.kills < 3 ? 'A sealed relic' : 'Awaken the relic', detail: this.kills < 3 ? 'Defeat the three path guardians' : 'An ancient promise waits within', key: 'E' } : null;
    const boss = this.enemies.find(e => e.boss && e.active && !e.dead);
    const enemyLabels = this.enemies.filter(e => !e.dead && !e.boss && (e.active || distance(p, e) < 16)).map(e => ({ id: e.id, name: e.name, hp: e.hp, maxHp: e.maxHp, frozen: e.frozen, state: e.state, ...this.project(e.x, heightAt(e.x, e.z) + 3.1, e.z) }));
    const markerPos = !this.relic && this.kills >= 3 ? this.project(RELIC.x, heightAt(RELIC.x, RELIC.z) + 3, RELIC.z) : null;
    this.onState({
      ...p, upgrades: { ...p.upgrades }, hp: Math.round(p.hp), mana: Math.round(p.mana), stamina: Math.round(p.stamina), focus: Math.round(p.focus * 100) / 100,
      kills: this.kills, relic: this.relic, won: this.won, started: this.started, paused: this.paused, elapsed: this.elapsed, deaths: this.deaths,
      cooldowns: { ...this.cooldowns }, cloud: this.cloudTimer, nearby, boss: boss ? { name: boss.name, hp: boss.hp, maxHp: boss.maxHp, phase: boss.phase, frozen: boss.frozen, state: boss.state } : null,
      enemyLabels, floating: this.floating.map(f => ({ ...f, ...this.project(f.x, f.y, f.z) })), markerPos, settings: { ...this.settings }, lockedId: this.lockedId,
      enemies: this.enemies.map(e => ({ id: e.id, x: e.x, z: e.z, dead: e.dead, boss: e.boss })), zone: p.z < -40 ? 'THE SILENT COURTYARD' : p.z < -20 ? 'RAINBELL FOUNDRY' : 'MINERAL STEPS',
      objective: this.won ? 'The mountain remembers' : this.relic ? 'Face the Thunder Reservoir' : this.kills >= 3 ? 'Awaken the ancient relic' : 'Find the path to Rainbell Foundry',
      stats: { ...this.stats }, cameraYaw: this.cameraYaw,
    });
  }

  upgrade(type) {
    if (!['staff', 'vitality', 'spirit'].includes(type) || this.player.sparks <= 0 || this.player.upgrades[type] >= 2) return false;
    this.player.sparks--; this.player.upgrades[type]++;
    if (type === 'vitality') { this.player.maxHp += 20; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 20); }
    if (type === 'spirit') { this.player.maxMana += 15; this.player.mana = Math.min(this.player.maxMana, this.player.mana + 15); }
    this.sound.play('bell'); this.notify('A Spark becomes understanding.', 'saved'); this.publish(); return true;
  }

  save() {
    const data = { version: 1, player: { ...this.player, upgrades: { ...this.player.upgrades } }, kills: this.kills, deadIds: this.enemies.filter(e => e.dead).map(e => e.id), relic: this.relic, won: this.won, elapsed: this.elapsed, deaths: this.deaths, stats: { ...this.stats }, savedAt: new Date().toISOString() };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); return true; } catch { return false; }
  }

  restart(continueJourney = false) {
    const deathCount = this.deaths;
    const data = continueJourney ? readSave() : null;
    this.player = { x: 0, z: 10, hp: 100, mana: 100, stamina: 100, focus: 0, gourds: 3, will: 0, level: 1, sparks: 0, upgrades: { staff: 0, vitality: 0, spirit: 0 }, maxHp: 100, maxMana: 100 };
    this.kills = 0; this.relic = false; this.won = false; this.elapsed = 0; this.deaths = 0; this.stats = { hits: 0, dodges: 0, spells: 0 };
    if (data?.version === 1) {
      this.player = { ...this.player, ...data.player, x: data.relic ? 0 : -3, z: data.relic ? -31 : 5 };
      this.player.hp = this.player.maxHp; this.player.mana = this.player.maxMana; this.player.stamina = 100; this.player.gourds = 3;
      this.kills = data.kills; this.relic = data.relic; this.won = data.won; this.elapsed = data.elapsed || 0; this.deaths = Math.max(deathCount, data.deaths || 0); this.stats = data.stats || this.stats;
    }
    for (const enemy of this.enemies) { enemy.x = enemy.homeX; enemy.z = enemy.homeZ; enemy.hp = enemy.maxHp; enemy.active = false; enemy.dead = data?.deadIds?.includes(enemy.id) || false; enemy.state = enemy.dead ? 'dead' : 'idle'; enemy.timer = 0; enemy.cooldown = 1.5; enemy.frozen = 0; enemy.hitFlash = 0; enemy.phase = 1; enemy.model.root.visible = !enemy.dead; enemy.model.root.rotation.set(0, Math.PI, 0); enemy.shadow.visible = !enemy.dead; enemy.indicator.visible = true; enemy.indicator.material.opacity = 0; enemy.model.root.position.set(enemy.x, heightAt(enemy.x, enemy.z) + 0.08, enemy.z); }
    this.world.relic.visible = !this.relic; this.world.beacon.visible = !this.relic; this.hero.root.visible = true; this.hero.root.rotation.set(0, 0, 0); this.hero.body.rotation.set(0, 0, 0);
    this.attackTimer = 0; this.attackQueued = false; this.dodgeTimer = 0; this.invincible = 2; this.cloudTimer = 0; this.hurtTimer = 0; this.lockedId = null; this.decoy = null; this.decoyModel.visible = false; this.started = false; this.combo = 0; this.comboReset = 0; this.photoMode = false;
    for (const material of this.heroMaterials) { material.opacity = 1; material.depthWrite = true; }
    this.cooldowns = { immobilize: 0, cloud: 0, heal: 0, heavy: 0 }; this.keys.clear(); this.floating = [];
    for (const e of this.effects) { this.scene.remove(e.object); e.object.geometry.dispose(); e.object.material.dispose(); } this.effects = [];
    this.cameraYaw = 0.26; this.cameraPitch = 0.22; this.cameraDistance = 16; this.updateCamera(1, true); this.setPaused(false); this.publish();
    if (!continueJourney) { try { localStorage.removeItem(SAVE_KEY); } catch { /* Optional storage. */ } }
    if (this.won) this.onEvent({ type: 'victory' });
  }

  dispose() {
    this.disposed = true; cancelAnimationFrame(this.frame); this.resizeObserver?.disconnect();
    window.removeEventListener('keydown', this.handleKeyDown); window.removeEventListener('keyup', this.handleKeyUp); window.removeEventListener('blur', this.handleBlur); window.removeEventListener('pointerup', this.handlePointerUp); window.removeEventListener('resize', this.handleResize); document.removeEventListener('visibilitychange', this.handleVisibility);
    const canvas = this.renderer.domElement; canvas.removeEventListener('pointerdown', this.handlePointerDown); canvas.removeEventListener('pointermove', this.handlePointerMove); canvas.removeEventListener('contextmenu', this.handleContextMenu); canvas.removeEventListener('wheel', this.handleWheel);
    const geometries = new Set(), materials = new Set(), textures = new Set();
    this.scene.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.material) { for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m); } });
    for (const m of materials) { for (const val of Object.values(m)) if (val?.isTexture) textures.add(val); m.dispose(); }
    for (const g of geometries) g.dispose(); for (const t of textures) t.dispose();
    for (const pass of this.composer.passes) pass.dispose?.(); this.composer.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); this.sound.dispose(); canvas.remove();
  }
}
