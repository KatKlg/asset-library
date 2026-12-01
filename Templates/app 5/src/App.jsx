import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen, Check, ChevronRight, CircleHelp, Eye, Flame, Leaf, Map, Menu, Mountain, RotateCcw, Settings2, Shield, Swords, Volume2, VolumeX, Wind, X } from 'lucide-react';
import { InkboundGame, readSave, readSettings } from './game/engine.js';
import { SHRINE, RELIC, pathCenter } from './game/world.js';

const INITIAL = { hp: 100, maxHp: 100, mana: 100, maxMana: 100, stamina: 100, focus: 0, gourds: 3, will: 0, level: 1, sparks: 0, upgrades: { staff: 0, vitality: 0, spirit: 0 }, kills: 0, relic: false, won: false, started: false, x: 0, z: 10, cooldowns: {}, enemyLabels: [], floating: [], enemies: [], zone: 'MINERAL STEPS', objective: 'Find the path to Rainbell Foundry', settings: readSettings(), stats: { hits: 0, dodges: 0, spells: 0 } };
const fmtTime = seconds => `${Math.floor((seconds || 0) / 60)}:${String(Math.floor((seconds || 0) % 60)).padStart(2, '0')}`;

function Seal({ small = false }) { return <span className={`seal ${small ? 'seal-small' : ''}`} aria-hidden="true"><span>铜</span><span>雨</span></span>; }
function Diamond({ filled = false, className = '' }) { return <span className={`diamond ${filled ? 'filled' : ''} ${className}`} aria-hidden="true" />; }
function Key({ children, wide = false }) { return <kbd className={wide ? 'key-wide' : ''}>{children}</kbd>; }
function GourdIcon({ size = 24, ...props }) { return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" {...props}><path d="M14 4h4l-1 5c4 2 4 6 1 8 9 4 8 13-2 13S5 21 14 17c-3-2-3-6 1-8l-1-5Z"/><path d="M12 17h8M13 19h6M15 1l3 3M18 9c4-2 7 0 6 3"/></svg>; }
function StaffIcon({ size = 24, ...props }) { return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><path d="m6 27 21-22M4 26l3 3M25 3l4 4M7 23l3 3M23 7l3 3"/><path d="M10 5c-5 7-4 15 3 21M18 3c10 4 14 14 8 23" strokeWidth=".8" opacity=".5"/></svg>; }
function BellPortrait(){return <svg viewBox="0 0 80 80" className="bell-portrait" aria-label="Bell-faced bronze automaton"><circle cx="40" cy="40" r="38" fill="#365b72"/><path d="M15 76V61l15-9h20l15 9v15" fill="#967747"/><path d="M25 48c6-9 5-20 7-29 3-8 13-8 16 0 2 9 1 20 7 29l6 7H19z" fill="#bc9b64" stroke="#334b60" strokeWidth="3"/><path d="M29 37h22" stroke="#bce4e6" strokeWidth="5"/><path d="M20 54h40M35 62v11m10-11v11" stroke="#3e748b" strokeWidth="5"/><circle cx="40" cy="56" r="4" fill="#e5dfc7"/></svg>;}

function WorldMap({ state, large = false }) {
  const mapX = x => 100 + x * 4;
  const mapY = z => 174 - (12 - z) * 1.92;
  const route = Array.from({ length: 31 }, (_, i) => { const z = 15 - i * 2.3; return `${i ? 'L' : 'M'}${mapX(pathCenter(z))},${mapY(z)}`; }).join(' ');
  return <svg className={`world-map ${large ? 'large-map' : ''}`} viewBox="0 0 200 200" role="img" aria-label={`Map of Bellweather Rise. You are in ${state.zone.toLowerCase()}.`}>
    <defs><clipPath id={large ? 'map-clip-large' : 'map-clip-small'}><circle cx="100" cy="100" r="92"/></clipPath><pattern id={large ? 'map-hatch-large' : 'map-hatch-small'} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 0v5" stroke="#678b9f" strokeWidth=".4" opacity=".25"/></pattern></defs>
    <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".45"/><circle cx="100" cy="100" r="93.5" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".3"/>
    <g clipPath={`url(#${large ? 'map-clip-large' : 'map-clip-small'})`}>
      <circle cx="100" cy="100" r="92" fill="#cadce3" fillOpacity=".78"/>
      <path d="M-5 147 16 110 9 96 32 62 30 21 64 10 71 39 56 67 65 97 48 128 53 157 15 186ZM135-9l-4 30 22 24-11 23 26 30-11 28 32 40 25-17V-5Z" fill="#7a99ac" opacity=".35"/>
      <path d="m-5 130 27-21-5-24 17-29 5-35M5 152l25-29 6-29 18-24-3-31M29 172l12-30 11-17M151 2l-3 33 22 26-7 33 30 38m-55-87 7 30-13 12 23 32-2 20 29 39" fill="none" stroke="#526f84" strokeWidth=".7" opacity=".48"/>
      <path d="M8 7h184v188H8Z" fill={`url(#${large ? 'map-hatch-large' : 'map-hatch-small'})`}/>
      <path d={route} fill="none" stroke="#eee8d1" strokeWidth="11" opacity=".75"/><path d={route} fill="none" stroke="#8b876c" strokeWidth="1" strokeDasharray="2 3"/>
      <path d="M91 83h22v5H91m26-8h29v20h-29zm-26-58a17 17 0 1 1 0 34 17 17 0 0 1 0-34" fill="#85876e" fillOpacity=".35" stroke="#737960" strokeWidth=".8"/>
      <path d={`M${mapX(SHRINE.x)} ${mapY(SHRINE.z) - 4}l4 4-4 4-4-4Z`} fill="#928258"/>
      <path d={`M${mapX(RELIC.x)} ${mapY(RELIC.z) - 4}l4 4-4 4-4-4Z`} fill={state.relic ? '#73795e' : '#aa743e'}/>
      {state.enemies.filter(e => !e.dead).map(e => <circle key={e.id} cx={mapX(e.x)} cy={mapY(e.z)} r={e.boss ? 3.4 : 2.2} fill="#934b39" opacity=".9"/>)}
      <g transform={`translate(${mapX(state.x)} ${mapY(state.z)}) rotate(${-(state.cameraYaw || 0) * 180 / Math.PI})`}><circle r="8.5" fill="#e9e4d2" opacity=".8"/><path d="m0-6 4.5 10L0 2l-4.5 2Z" fill="#903f2e"/></g>
    </g>
    <path d="M100 0v6m0 188v6M0 100h6m188 0h6" stroke="currentColor" strokeWidth="1" opacity=".6"/>
  </svg>;
}

function Ability({ number, label, detail, icon, action, state, onAction, onHover }) {
  const cooldown = state.cooldowns[action] || 0;
  const unavailable = cooldown > 0 || action === 'heavy' && state.focus < 1 || action === 'heal' && state.gourds === 0;
  return <button className={`ability ${unavailable ? 'is-unavailable' : ''} ${action === 'cloud' && state.cloud > 0 ? 'is-active' : ''}`} onClick={() => onAction(action)} aria-label={`${label}. ${detail}${cooldown > 0 ? ` Cooldown ${Math.ceil(cooldown)} seconds.` : ''}`} onMouseEnter={() => onHover({ label, detail })} onMouseLeave={() => onHover(null)} onFocus={() => onHover({ label, detail })} onBlur={() => onHover(null)}>
    <span className="ability-tile"><span className="ability-corner top-left"/><span className="ability-corner bottom-right"/>{icon}{cooldown > 0 && <span className="cooldown">{Math.ceil(cooldown)}</span>}{action === 'heal' && <span className="reservoir-count">{state.gourds}</span>}<span className="ability-key">{number}</span></span>
    <span className="ability-name">{label}</span>
  </button>;
}

const JOURNAL_ENTRIES = [
 {id:'journey',category:'RAINBELL FOUNDRY',title:'A vessel for rain',chinese:'听雨',text:'The bell pilgrim was cast to read the pressure of distant storms. Its hollow face records the sound of water, and its measuring crook carries three tuned chimes. Reopen the sluices above Bellweather Rise.',quote:'“Measure the rain before you name the storm.”',unlock:0},
 {id:'scout',category:'STORM SPIRIT',title:'Hailglass Scout',chinese:'冰响',text:'A cluster of hail suspended around a copper frame. Its rotating halo warns of changes in the upper air. Stay outside its measured strike, then close the distance.',quote:'“A clear ring announces a clear sky.”',unlock:1},
 {id:'spearman',category:'STORM SPIRIT',title:'Storm Prong',chinese:'雨叉',text:'A rain gauge split by lightning. It strides on narrow metal legs and draws charge into a ring-shaped conductor.',quote:'“Every discharge leaves a moment of silence.”',unlock:2},
 {id:'keeper',category:'SLUICE CONSTRUCT',title:'Sluice Keeper',chinese:'水门',text:'An old regulator built from slate facets. The keeper still follows a pressure schedule that no longer matches the valley. Reset it by testing its timing.',quote:'“The water asks for room.”',unlock:3},
 {id:'sentinel',category:'RESERVOIR SPIRIT',title:'Thunder Reservoir',chinese:'雷库',text:'The largest pressure vessel has gathered a storm inside its orbiting rings. Break the overload, restore the foundry lens, and give the stored rain a path to the lowlands.',quote:'“Open the gate when the final bell settles.”',unlock:4}
];

function App() {
  const canvasHost = useRef(null), engine = useRef(null), timers = useRef(new Set());
  const [state, setState] = useState(INITIAL), [ready, setReady] = useState(false), [error, setError] = useState(null);
  const [panel, setPanel] = useState(null), panelRef = useRef(null), [toast, setToast] = useState(null), [chapter, setChapter] = useState(null), [damage, setDamage] = useState(false), [photo, setPhoto] = useState(false);
  const [hoverAbility, setHoverAbility] = useState(null), [journalId, setJournalId] = useState('journey'), [newJourneyConfirm, setNewJourneyConfirm] = useState(false);
  const toastTimer = useRef(null), chapterTimer = useRef(null), modalRef = useRef(null), lastFocused = useRef(null);
  const openPanel = next => {
    const value = panelRef.current === next ? null : next;
    panelRef.current = value; setPanel(value); setNewJourneyConfirm(false); engine.current?.setPaused(!!value); engine.current?.sound.play('select');
  };
  const closePanel = () => { panelRef.current = null; setPanel(null); setNewJourneyConfirm(false); engine.current?.setPaused(false); };
  const later = (fn, ms) => { const id = window.setTimeout(() => { timers.current.delete(id); fn(); }, ms); timers.current.add(id); return id; };
  const handleEvent = event => {
    if (event.type === 'toast') { if (toastTimer.current) clearTimeout(toastTimer.current); setToast({ ...event, id: Date.now() }); toastTimer.current = later(() => setToast(null), 4000); }
    if (event.type === 'menu') {
      if (panelRef.current === 'death' || panelRef.current === 'victory') return;
      if (event.menu === 'pause' && panelRef.current) closePanel(); else openPanel(event.menu);
    }
    if (event.type === 'chapter') { if (chapterTimer.current) clearTimeout(chapterTimer.current); setChapter(event); chapterTimer.current = later(() => setChapter(null), 4900); }
    if (event.type === 'hurt') { setDamage(true); later(() => setDamage(false), 350); }
    if (event.type === 'death' || event.type === 'victory') { later(() => { panelRef.current = event.type; setPanel(event.type); engine.current?.setPaused(true); }, event.type === 'victory' ? 1800 : 850); }
  };

  useEffect(() => {
    let disposed = false;
    const timer = window.setTimeout(() => {
      if (disposed || !canvasHost.current) return;
      try {
        const instance = new InkboundGame(canvasHost.current, setState, handleEvent); engine.current = instance; setReady(true);
        // A read-only diagnostic surface supports browser validation without altering gameplay.
        window.__BRONZERAIN__ = { snapshot: () => ({ player: { ...instance.player, upgrades: { ...instance.player.upgrades } }, kills: instance.kills, relic: instance.relic, won: instance.won, paused: instance.paused, photoMode: instance.photoMode, lockedId: instance.lockedId, cooldowns: { ...instance.cooldowns }, cloud: instance.cloudTimer, enemies: instance.enemies.map(e => ({ name: e.name, hp: e.hp, maxHp: e.maxHp, x: e.x, z: e.z, state: e.state, active: e.active, frozen: e.frozen, dead: e.dead })), renderedFrames: instance.framesRendered, drawCalls: instance.renderer.info.render.calls, triangles: instance.renderer.info.render.triangles }) };
      } catch (err) { console.error('The mountain could not be rendered:', err); setError(err.message); }
    }, 40);
    return () => { disposed = true; clearTimeout(timer); timers.current.forEach(clearTimeout); engine.current?.dispose(); delete window.__BRONZERAIN__; };
  }, []);

  useEffect(() => {
    if (!panel) { lastFocused.current?.focus?.({ preventScroll: true }); return; }
    lastFocused.current = document.activeElement;
    const timeout = setTimeout(() => modalRef.current?.querySelector('button, input, select')?.focus({ preventScroll: true }), 50);
    const trapFocus = event => {
      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = [...modalRef.current.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trapFocus);
    return () => { clearTimeout(timeout); document.removeEventListener('keydown', trapFocus); };
  }, [panel]);

  useEffect(() => {
    const handle = event => { if (event.code === 'KeyP' && !panelRef.current && !['INPUT', 'SELECT'].includes(event.target?.tagName)) { setPhoto(value => !value); } };
    window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle);
  }, []);

  useEffect(() => { engine.current?.setPhotoMode(photo); }, [photo]);

  const act = name => engine.current?.action(name);
  const startAgain = saved => { closePanel(); setPhoto(false); setChapter(null); setToast(null); if (chapterTimer.current) clearTimeout(chapterTimer.current); engine.current?.restart(saved); };
  const changeSettings = settings => engine.current?.applySettings(settings);
  const accessibleEntries = state.won ? 4 : state.kills;
  const journalEntry = JOURNAL_ENTRIES.find(e => e.id === journalId && e.unlock <= accessibleEntries) || JOURNAL_ENTRIES[0];

  return <div className={`app ${photo ? 'photo-mode' : ''} ${state.started ? 'journey-active' : ''} ${state.boss ? 'boss-active' : ''} ${state.settings.reducedMotion ? 'reduced-motion' : ''}`}>
    <header className="topbar">
      <button className="brand" aria-label="Bronze Rain Pilgrim — Journey home" onClick={closePanel}><Seal/><span className="brand-type"><span className="brand-eyebrow">BRONZE RAIN</span><span className="brand-name">BRONZE RAIN PILGRIM</span><span className="brand-subtitle">THE RAINBOUND PATH</span></span></button>
      <nav className="main-nav" aria-label="Main navigation">
        <button className={!panel || ['pause', 'map', 'settings', 'controls'].includes(panel) ? 'active' : ''} onClick={closePanel}>Journey<span className="nav-dot"/></button>
        <button className={panel === 'journal' ? 'active' : ''} onClick={() => openPanel('journal')}>Journal<span className="nav-dot"/>{state.kills > 0 && <span className="nav-count">{state.kills}</span>}</button>
        <button className={panel === 'mastery' ? 'active' : ''} onClick={() => openPanel('mastery')}>Mastery<span className="nav-dot"/>{state.sparks > 0 && <span className="nav-count">{state.sparks}</span>}</button>
        <button className={panel === 'equipment' ? 'active' : ''} onClick={() => openPanel('equipment')}>Equipment<span className="nav-dot"/></button>
      </nav>
      <div className="header-right"><span className="chapter-tag"><span>CHAPTER I</span><strong>Bellweather Rise</strong></span><span className="header-divider"/><button className="icon-button menu-button" onClick={() => openPanel('pause')} aria-label="Open journey menu"><Menu size={21}/></button></div>
    </header>

    <main className="game-shell">
      <div ref={canvasHost} className="world-canvas"/>
      <div className="paper-grain" aria-hidden="true"/>
      <div className="scene-wash" aria-hidden="true"/>
      {damage && <div className="damage-vignette" aria-hidden="true"/>}

      <div className="hud">
        <section className="location-panel" aria-label="Current journey">
          <div className="eyebrow chapter-eyebrow"><span className="small-line"/> CHAPTER ONE <span className="tiny-seal">壹</span></div>
          <div className="location-heading"><h1>Bellweather<br/>Rise</h1><span className="location-chinese" lang="zh">听雨岭</span></div>
          <p className="location-poem">Where the journey begins.</p>
          <div className="quest-card"><div className="quest-title"><Diamond filled/><span>THE RESERVOIR ROUTE</span></div><p>{state.objective}</p><div className="quest-progress">{state.relic ? <><Check size={12}/><span>Reservoir regulator restored</span></> : <><span>Path guardians</span><span className="progress-diamonds">{[0, 1, 2].map(i => <Diamond key={i} filled={i < state.kills}/>)}</span><span className="quest-count">{state.kills} / 3</span></>}</div></div>
          <button className="text-button journal-link" onClick={() => openPanel('journal')}><BookOpen size={13}/> View journal <Key>C</Key></button>
        </section>

        <aside className="map-panel"><span className="map-north">N</span><button className="minimap-button" onClick={() => openPanel('map')} aria-label="Open mountain map"><WorldMap state={state}/></button><span className="map-zone">{state.zone}</span><span className="map-coordinates"><Diamond/> Bellweather Rise</span></aside>

        <aside className="quick-actions" aria-label="World tools"><button onClick={() => openPanel('map')} aria-label="Map (M)" title="Map · M"><Map size={17}/></button><button onClick={() => setPhoto(true)} aria-label="Hide interface for photo mode (P)" title="Photo mode · P"><Eye size={17}/></button><button onClick={() => changeSettings({ sound: !state.settings.sound })} aria-label={state.settings.sound ? 'Mute sound' : 'Enable sound'} title={state.settings.sound ? 'Mute sound' : 'Enable sound'}>{state.settings.sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button></aside>

        {!state.started && ready && !panel && <div className="first-step"><span className="first-step-rule"/><span>A hollow bell remembers every storm.</span><div><Key>W</Key><Key>A</Key><Key>S</Key><Key>D</Key><span>to walk</span><button className="pilgrim-begin" onClick={()=>{engine.current.started=true;engine.current.publish();}}>Enter the rain gate →</button></div></div>}

        {state.enemyLabels.filter(e => e.visible).map(e => <div key={e.id} className={`enemy-label ${e.frozen > 0 ? 'frozen' : ''}`} style={{ left: `${e.x}%`, top: `${e.y}%` }}><span>{e.frozen > 0 ? '定 · IMMOBILIZED' : e.name}</span><div><i style={{ width: `${e.hp / e.maxHp * 100}%` }}/></div>{e.state === 'windup' && e.frozen <= 0 && <b>DODGE <Key>SPACE</Key></b>}</div>)}
        {state.floating.filter(f => f.visible).map(f => <span key={f.id} className={`damage-number ${f.heavy ? 'heavy' : ''}`} style={{ left: `${f.x}%`, top: `${f.y}%`, opacity: f.life }}>{f.text}</span>)}
        {state.markerPos?.visible && <div className="relic-marker" style={{ left: `${state.markerPos.x}%`, top: `${state.markerPos.y}%` }}><Diamond filled/><span>REGULATOR CORE</span></div>}

        {state.nearby && <button className="interaction-prompt" onClick={() => act('interact')}><Key>{state.nearby.key}</Key><span><strong>{state.nearby.label}</strong><small>{state.nearby.detail}</small></span></button>}

        {state.boss && <div className="boss-health"><div className="boss-title"><span className="boss-flourish">☙</span><span>{state.boss.name}</span><span className="boss-flourish">❧</span></div><div className="boss-bar"><i style={{ width: `${state.boss.hp / state.boss.maxHp * 100}%` }}/></div><span className="boss-phase">{state.boss.frozen > 0 ? 'IMMOBILIZED' : state.boss.state === 'windup' ? 'A STRIKE APPROACHES · DODGE' : state.boss.phase === 2 ? 'THE RESERVOIR OVERLOADS' : 'KEEPER OF THE LAST PROMISE'}</span></div>}

        <section className="player-hud" aria-label="Player status"><div className="portrait-wrap"><BellPortrait/><span className="player-level">{String(state.level).padStart(2, '0')}</span></div><div className="vitals"><div className="player-name">THE BELL PILGRIM<span className="vitality-number">{state.hp}<span> / {state.maxHp}</span></span></div><div className="vital-bar health" role="meter" aria-label="Vitality" aria-valuenow={state.hp} aria-valuemin={0} aria-valuemax={state.maxHp}><i style={{ width: `${state.hp / state.maxHp * 100}%` }}/><span/></div><div className="vital-bar mana" role="meter" aria-label="Mana" aria-valuenow={state.mana} aria-valuemin={0} aria-valuemax={state.maxMana}><i style={{ width: `${state.mana / state.maxMana * 100}%` }}/></div><div className="vital-bar stamina" role="meter" aria-label="Stamina" aria-valuenow={state.stamina} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${state.stamina}%` }}/></div><div className="will-row"><span className="will-symbol">◈</span><strong>{state.will.toLocaleString()}</strong><span>WILL</span>{state.sparks > 0 && <button onClick={() => openPanel('mastery')}><Flame size={11}/> {state.sparks} Spark{state.sparks !== 1 ? 's' : ''}</button>}</div></div></section>

        <section className="stance-hud" aria-label="Gauge stance and charge"><div className="stance-symbol"><span/><StaffIcon size={28}/><span/></div><span className="stance-name">GAUGE STANCE</span><div className="focus-pips">{[0, 1, 2].map(i => <span key={i} className={`focus-pip ${state.focus >= i + 1 ? 'charged' : ''}`} style={{ '--fill': `${Math.max(0, Math.min(1, state.focus - i)) * 100}%` }}><i/></span>)}</div><span className="focus-label">FOCUS</span></section>

        <section className="abilities-hud" aria-label="Spells and abilities">{hoverAbility && <div className="ability-tooltip"><strong>{hoverAbility.label}</strong><span>{hoverAbility.detail}</span></div>}<div className="abilities-title"><span/> INSTRUMENTS <span/></div><div className="abilities-row"><Ability number="1" label="Resonant Clamp" detail="Bind the nearest enemy. 30 mana · 14s cooldown." icon={<span className="spell-glyph">定</span>} action="immobilize" state={state} onAction={act} onHover={setHoverAbility}/><Ability number="2" label="Pressure Shift" detail="Vanish for 4 seconds and leave a decoy. 25 mana." icon={<Wind size={31} strokeWidth={1}/>} action="cloud" state={state} onAction={act} onHover={setHoverAbility}/><Ability number="3" label="Resolute Strike" detail="Spend Focus on a powerful staff strike. Build Focus by attacking." icon={<StaffIcon size={33}/>} action="heavy" state={state} onAction={act} onHover={setHoverAbility}/><span className="ability-divider"/><Ability number="4" label="Healing Reservoir" detail="Restore 48% vitality. Refill at an rain gauge shrine." icon={<GourdIcon size={33}/>} action="heal" state={state} onAction={act} onHover={setHoverAbility}/></div></section>

        <div className="touch-controls"><div className="touch-direction">{[['KeyW', <ArrowUp/>, 'Move forward'], ['KeyA', <ArrowLeft/>, 'Move left'], ['KeyS', <ArrowDown/>, 'Move back'], ['KeyD', <ArrowRight/>, 'Move right']].map(([code, icon, label]) => <button key={code} className={code} aria-label={label} onPointerDown={e => { e.preventDefault(); engine.current?.setKey(code, true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* An ended touch must never block movement. */ } }} onPointerUp={() => engine.current?.setKey(code, false)} onPointerCancel={() => engine.current?.setKey(code, false)} onLostPointerCapture={() => engine.current?.setKey(code, false)}>{icon}</button>)}</div><div className="touch-combat"><button onClick={() => act('dodge')} aria-label="Dodge"><Wind size={22}/></button><button onClick={() => act('attack')} aria-label="Staff attack"><Swords size={26}/></button></div></div>

        {toast && <div className={`toast toast-${toast.kind}`} role="status" key={toast.id}><Diamond filled/>{toast.text}</div>}
        {chapter && <div className="chapter-announcement"><span className="announcement-rule"/><h2>{chapter.title}</h2><p>{chapter.subtitle}</p><span className="announcement-rule"/></div>}
      </div>
      {photo && <button className="photo-exit" onClick={() => setPhoto(false)}><Eye size={15}/> Return to journey <Key>P</Key></button>}
      {!ready && !error && <div className="loading-screen"><Seal/><h2>The mountain awakens</h2><span className="loading-line"/><p>Grinding ink. Gathering clouds.</p></div>}
      {error && <div className="loading-screen"><Mountain size={40}/><h2>The mountain is hidden</h2><p>Your browser could not start the 3D scene.</p><p className="error-detail">{error}</p><button className="primary-button" onClick={() => window.location.reload()}>Try again <RotateCcw size={15}/></button></div>}
    </main>

    <footer className="bottom-bar"><div className="control-hints"><span><span className="wasd">W A S D</span> Move</span><span><span className="mouse-icon"/> / <Key>J</Key> Attack</span><span><Key wide>SPACE</Key> Dodge</span><span><Key>E</Key> Interact</span><button onClick={() => openPanel('controls')}><CircleHelp size={13}/> All controls</button></div><span className="footer-motto"><span/> An unwritten legend. Your path to walk.</span><button className="footer-pause" onClick={() => openPanel('pause')}><Key>ESC</Key> Pause</button></footer>

    {panel && <div className={`modal-backdrop ${['death', 'victory'].includes(panel) ? `ending-backdrop ${panel}` : ''}`} onMouseDown={e => { if (e.target === e.currentTarget && !['death', 'victory'].includes(panel)) closePanel(); }}><section className={`modal modal-${panel}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={modalRef}>
      {!['death', 'victory'].includes(panel) && <button className="modal-close icon-button" onClick={closePanel} aria-label="Close menu"><X size={20}/></button>}

      {panel === 'pause' && <><div className="modal-eyebrow"><span/> A MOMENT OF STILLNESS <span/></div><h2 id="modal-title">The journey can wait.</h2><p className="modal-intro">Even the longest path allows a little rest.</p><div className="pause-menu"><button className="primary-button" onClick={closePanel}>Continue journey <ArrowRight size={17}/></button><button onClick={() => openPanel('map')}><Map size={17}/> Mountain map <Key>M</Key></button><button onClick={() => openPanel('settings')}><Settings2 size={17}/> Settings <ChevronRight size={15}/></button><button onClick={() => openPanel('controls')}><CircleHelp size={17}/> The art of the journey <ChevronRight size={15}/></button>{readSave() && <button onClick={() => startAgain(true)}><RotateCcw size={17}/> Return to saved shrine <ChevronRight size={15}/></button>}{!newJourneyConfirm ? <button className="subtle-menu-button" onClick={() => setNewJourneyConfirm(true)}>Begin a new journey</button> : <div className="new-journey-confirm"><p>A new journey replaces your saved progress.</p><button onClick={() => startAgain(false)}>Begin again</button><button onClick={() => setNewJourneyConfirm(false)}>Keep walking</button></div>}</div><div className="pause-footer"><Seal small/><span>CHAPTER I · BELLWEATHER RISE</span></div></>}

      {panel === 'controls' && <><div className="modal-eyebrow">THE ART OF THE JOURNEY</div><h2 id="modal-title">A gauge. A bell. A steady hand.</h2><p className="modal-intro">Read your enemy. Strike with purpose. Leave room to breathe.</p><div className="controls-grid">{[
        ['W A S D', 'Move', 'Arrow keys also work. Hold Shift to sprint.'], ['J / CLICK', 'Staff combo', 'Chain three strikes. Successful hits build Focus.'], ['SPACE', 'Dodge', 'Evade through an attack. A perfect dodge grants Focus.'], ['1', 'Resonant Clamp', 'Freeze the nearest foe. Bound enemies take more damage.'], ['2', 'Pressure Shift', 'Vanish and leave a decoy. Move quickly to reposition.'], ['3 / K', 'Resolute Strike', 'Spend one or more Focus points on a crushing blow.'], ['4 / H', 'Healing Reservoir', 'Restore vitality. You carry three sips.'], ['E', 'Interact', 'Offer rain gauge to heal and save. Awaken the temple relic.'], ['TAB', 'Lock on', 'Prioritize a nearby enemy. Press again to release.'], ['RIGHT DRAG', 'Look around', 'Hold the right mouse button to orbit. Scroll to zoom.'], ['M / C', 'Map / Journal', 'Explore the mountain and the stories of its guardians.'], ['ESC / P', 'Pause / Photo', 'Take a breath, or hide the interface for a quiet view.'],
      ].map(([key, title, text]) => <div className="control-entry" key={key}><Key wide>{key}</Key><div><strong>{title}</strong><p>{text}</p></div></div>)}</div><div className="tip-strip"><Flame size={18}/><p>Red rings announce an enemy attack. Dodge as the ring expands, then punish the opening. Spend earned Sparks in <strong>Mastery</strong>.</p></div><button className="primary-button" onClick={closePanel}>Walk the path <ArrowRight size={17}/></button></>}

      {panel === 'settings' && <><div className="modal-eyebrow">MAKE THE PATH YOUR OWN</div><h2 id="modal-title">A quieter kind of balance.</h2><p className="modal-intro">Your preferences are remembered on this device.</p><div className="settings-list"><div className="setting-row"><label htmlFor="difficulty"><strong>The challenge</strong><span>Pilgrim softens incoming damage. Tempest asks for mastery.</span></label><select id="difficulty" value={state.settings.difficulty} onChange={e => changeSettings({ difficulty: e.target.value })}><option value="pilgrim">Pilgrim · Balanced</option><option value="tempest">Tempest · Challenging</option></select></div><div className="setting-row"><label htmlFor="quality"><strong>Ink & shadow</strong><span>Choose fine shadows or a lighter rendering load.</span></label><select id="quality" value={state.settings.quality} onChange={e => changeSettings({ quality: e.target.value })}><option value="high">Fine detail</option><option value="low">Performance</option></select></div><div className="setting-row"><label htmlFor="sound"><strong>Sound of the mountain</strong><span>Wind, bells, and the rhythm of your staff.</span></label><button id="sound" className={`toggle ${state.settings.sound ? 'on' : ''}`} role="switch" aria-checked={state.settings.sound} onClick={() => changeSettings({ sound: !state.settings.sound })}><span/></button></div><div className="setting-row"><label htmlFor="motion"><strong>Gentle motion</strong><span>Remove camera shake and interface animations.</span></label><button id="motion" className={`toggle ${state.settings.reducedMotion ? 'on' : ''}`} role="switch" aria-checked={state.settings.reducedMotion} onClick={() => changeSettings({ reducedMotion: !state.settings.reducedMotion })}><span/></button></div></div><button className="primary-button" onClick={closePanel}>Return to the mountain <ArrowRight size={17}/></button></>}

      {panel === 'map' && <><div className="modal-eyebrow">A LAND OF VAST WONDERS</div><h2 id="modal-title">Bellweather Rise</h2><div className="expanded-map-layout"><div className="expanded-map"><span className="expanded-north">N</span><WorldMap state={state} large/><span className="map-calligraphy">山行</span></div><div className="map-itinerary"><span className="eyebrow">YOUR PILGRIMAGE</span><div className="itinerary-stop"><span className="stop-dot done"/><div><h3>Mineral Steps</h3><p>The old path, an rain gauge shrine, and a promise of trouble.</p><small>{state.kills} / 3 PATH GUARDIANS DEFEATED</small></div></div><div className="itinerary-stop"><span className={`stop-dot ${state.relic ? 'done' : ''}`}/><div><h3>Rainbell Foundry</h3><p>A golden relic waits in the alcove before the old hall.</p><small>{state.relic ? 'RELIC AWAKENED' : 'AWAKEN THE RELIC WITH E'}</small></div></div><div className="itinerary-stop"><span className={`stop-dot ${state.won ? 'done' : ''}`}/><div><h3>The Silent Courtyard</h3><p>Beyond the temple, the Thunder Reservoir keeps his vigil.</p><small>{state.won ? 'THE PROMISE FULFILLED' : state.relic ? 'THE SENTINEL AWAITS' : 'FOLLOW THE STONE PATH NORTH'}</small></div></div><div className="map-legend"><span><i className="legend-player"/>You</span><span><i className="legend-shrine"/>Shrine / relic</span><span><i className="legend-enemy"/>Guardian</span></div></div></div><button className="primary-button" onClick={closePanel}>Continue exploring <ArrowRight size={17}/></button></>}

      {panel === 'journal' && <><div className="modal-eyebrow">BEHIND EVERY FACADE, A STORY</div><h2 id="modal-title">The pilgrim’s journal</h2><div className="journal-layout"><aside className="journal-list">{JOURNAL_ENTRIES.map(entry => <button key={entry.id} className={journalId === entry.id ? 'selected' : ''} disabled={entry.unlock > accessibleEntries} onClick={() => setJournalId(entry.id)}><span>{entry.unlock > accessibleEntries ? '未' : entry.chinese.slice(0, 1)}</span><div><small>{entry.category}</small><strong>{entry.unlock > accessibleEntries ? 'An untold story' : entry.title}</strong></div>{entry.unlock <= accessibleEntries && <ChevronRight size={14}/>}</button>)}</aside><article className="journal-article"><div className="journal-calligraphy">{journalEntry.chinese}</div><span className="eyebrow">{journalEntry.category}</span><h3>{journalEntry.title}</h3><p>{journalEntry.text}</p><blockquote>{journalEntry.quote}</blockquote><span className="journal-page">{String(JOURNAL_ENTRIES.indexOf(journalEntry) + 1).padStart(2, '0')} / 05 <Seal small/></span></article></div><div className="journal-note"><BookOpen size={14}/>{accessibleEntries + 1} of 5 stories discovered. Defeat guardians to uncover their past.</div></>}

      {panel === 'mastery' && <><div className="modal-eyebrow">UNDERSTANDING COMES THROUGH PRACTICE</div><h2 id="modal-title">Temper your spirit.</h2><p className="modal-intro">Every guardian overcome offers a Spark. Make its lesson your own.</p><div className="sparks-available"><Flame size={22}/><strong>{state.sparks}</strong><span>SPARK{state.sparks !== 1 ? 'S' : ''} AVAILABLE</span></div><div className="mastery-grid">{[
        { type: 'staff', icon: <StaffIcon size={51}/>, name: 'Reinforced Striker', category: 'GAUGE CALIBRATION', description: 'The staff becomes an extension of your intent.', benefit: '+7 damage to every staff strike per rank.' },
        { type: 'vitality', icon: <Leaf size={45} strokeWidth={1}/>, name: 'Roots of Endurance', category: 'FOUNDATION', description: 'Bend with the wind. Remain like the mountain.', benefit: '+20 maximum vitality per rank. Heal on learning.' },
        { type: 'spirit', icon: <Wind size={49} strokeWidth={1}/>, name: 'An Unclouded Mind', category: 'RESONANCE CIRCUITS', description: 'In stillness, the unseen world becomes clear.', benefit: '+15 maximum mana per rank. Faster mana recovery.' },
      ].map(skill => <article className="mastery-card" key={skill.type}><div className="mastery-icon">{skill.icon}</div><span className="eyebrow">{skill.category}</span><h3>{skill.name}</h3><p>{skill.description}</p><div className="mastery-ranks">{[0, 1].map(i => <Diamond key={i} filled={state.upgrades[skill.type] > i}/>)}</div><small>{skill.benefit}</small><button disabled={state.sparks < 1 || state.upgrades[skill.type] >= 2} onClick={() => engine.current?.upgrade(skill.type)}>{state.upgrades[skill.type] >= 2 ? <><Check size={15}/> Mastered</> : <><Flame size={14}/> Learn · 1 Spark</>}</button></article>)}</div></>}

      {panel === 'equipment' && <><div className="modal-eyebrow">A PILGRIM CARRIES ONLY WHAT MATTERS</div><h2 id="modal-title">Companions of the road.</h2><div className="equipment-layout"><div className="equipment-staff-art"><span className="equipment-ink-circle"/><div className="painted-staff"><i/><i/></div><span className="equipment-calligraphy">听雨</span><span className="eyebrow">A WEIGHT THAT FEELS LIKE HOME</span></div><div className="equipment-details"><span className="eyebrow">EQUIPPED · STAFF</span><h3>Rain Gauge Crook</h3><p>An iron-bound length of ancient willow. The grain follows no earthly tree. In your hands, it remembers the sky.</p><div className="equipment-stat"><span>Light strike</span><strong>{22 + state.upgrades.staff * 7}</strong></div><div className="equipment-stat"><span>Combo finisher</span><strong>{33 + state.upgrades.staff * 7}</strong></div><div className="equipment-stat"><span>Resolute Strike</span><strong>{76 + state.upgrades.staff * 7}–{132 + state.upgrades.staff * 7}</strong></div><div className="equipment-stat"><span>Mastery</span><strong>{state.upgrades.staff} / 2</strong></div><div className="equipment-item"><GourdIcon size={30}/><div><strong>Old Pilgrim’s Reservoir</strong><span>{state.gourds} / 3 sips · Restores 48% vitality</span></div><Check size={16}/></div><div className="equipment-item"><Shield size={29} strokeWidth={1}/><div><strong>Wayfarer’s Lamellar</strong><span>{state.maxHp} vitality · {state.maxMana} mana</span></div><Check size={16}/></div><button className="text-button" onClick={() => openPanel('mastery')}>Deepen your mastery <ArrowRight size={14}/></button></div></div></>}

      {panel === 'death' && <><span className="ending-calligraphy">再起</span><div className="modal-eyebrow">THE BRONZE STILL RINGS</div><h2 id="modal-title">Rise, Bell Pilgrim.</h2><p className="modal-intro">A fallen leaf returns to the roots.<br/>A fallen warrior returns to the path.</p><div className="ending-stats"><span><strong>{state.kills}</strong>GUARDIANS OVERCOME</span><span><strong>{fmtTime(state.elapsed)}</strong>TIME ON THE PATH</span></div><button className="primary-button" onClick={() => startAgain(!!readSave())}>Rise at the {readSave() ? 'saved shrine' : 'forest path'} <ArrowRight size={17}/></button><p className="ending-tip">Watch the red attack rings. A well-timed dodge turns the tide.</p></>}

      {panel === 'victory' && <><span className="ending-calligraphy victory-calligraphy">铜</span><div className="modal-eyebrow">CHAPTER ONE · COMPLETE</div><h2 id="modal-title">The mountain remembers.</h2><p className="modal-intro">The wind falls quiet. The promise is fulfilled.<br/>And somewhere beyond the clouds, another story begins.</p><div className="victory-seal"><Seal/></div><div className="ending-stats"><span><strong>4</strong>GUARDIANS RELEASED</span><span><strong>{fmtTime(state.elapsed)}</strong>YOUR JOURNEY</span><span><strong>{state.will}</strong>WILL GATHERED</span></div><blockquote>“The path is not found. It is walked.”</blockquote><button className="primary-button" onClick={() => startAgain(false)}>Walk the path again <ArrowRight size={17}/></button><button className="text-button ending-journal" onClick={() => { setJournalId('sentinel'); openPanel('journal'); }}>Read the Sentinel’s story <BookOpen size={14}/></button><p className="ending-tip">An original ink-wash tale inspired by Journey to the West.</p></>}
    </section></div>}
  </div>;
}

export default App;

