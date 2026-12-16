// The grid as a scene for the deck framework (framework/docs/contract.md): generators, the source substation
// and its protections, the one outgoing line, the street, the control desk. docs/model.md is the model;
// src/layout.js places it; each part is a module in src/engine/ answering its own state keys.
import * as THREE from "three";
import { defineScene } from "../../../framework/scene/scene.js";
import { orbit, aside } from "../../../framework/scene/shots.js";
import { showLabels } from "../../../framework/scene/labels.js";
import { focusTargets, applyFocus, energize, charge } from "../../../framework/scene/parts.js";
import { list } from "../../../framework/core/stops.js";
import { patch, readEdition, pageLang } from "../../../framework/data/lists.js";
import { SECTIONS, QUESTIONS, MENTION, NAMES } from "./lists.js";
import { LAYOUT, defaultState, v } from "./layout.js";
import { buildGenerators } from "./engine/generators.js";
import { buildNuclear } from "./engine/nuclear.js";
import { buildSubstation } from "./engine/substation.js";
import { buildProtection } from "./engine/protection.js";
import { buildLine } from "./engine/line.js";
import { buildStreet } from "./engine/street.js";
import { buildDesk } from "./engine/desk.js";
import { buildRegulator } from "./engine/regulator.js";
import { buildCapacitors } from "./engine/capacitors.js";
import { buildHarness } from "./engine/harness.js";
import { buildRelay } from "./engine/relay.js";
import { demoScreen } from "./demo.js";

const BUILDERS = [buildNuclear, buildGenerators, buildSubstation, buildRegulator, buildCapacitors, buildRelay, buildProtection, buildLine, buildStreet, buildDesk, buildHarness];
const NAMED = NAMES.filter((n) => n.text).map((n) => n.id);
const GENERATORS = ["nuclear", "turbine", "solar"];
const SCREENS = ["term", "map"];

// The lists the HUD shows and the names on the drawing; an edition may patch them
const base = () => ({ sections: structuredClone(SECTIONS), questions: structuredClone(QUESTIONS), mention: MENTION, names: structuredClone(NAMES) });
const listsFor = (edition) => {
  const L = base();
  patch(L.sections, edition?.sections);
  patch(L.questions, edition?.questions);
  patch(L.names, edition?.names);
  if (edition?.mention) L.mention = edition.mention;
  return L;
};
const LISTS = listsFor(readEdition());

const num = (value, fallback) => (value === undefined || value === "" ? fallback : Number(value));
const isNum = (x) => x !== "" && Number.isFinite(Number(x));
const within = (lo, hi) => (x) => isNum(x) && Number(x) >= lo && Number(x) <= hi;
const unit = within(0, 1);
const among = (ids) => (x) => list(x).every((i) => ids.includes(i));

// A stop's (or a beat's) state from its data-* attributes; what it leaves out keeps the default
function stateOf(data) {
  const s = defaultState();
  if (data.gen !== undefined) GENERATORS.forEach((g) => (s.gen[g] = list(data.gen).includes(g) ? 1 : 0));
  if (data.run !== undefined) GENERATORS.forEach((g) => (s.run[g] = list(data.run).includes(g) ? 1 : 0));
  if (data.screens !== undefined) SCREENS.forEach((k) => (s.screens[k] = list(data.screens).includes(k) ? 1 : 0));
  for (const k of ["sag", "sparks", "queue", "plan", "bank", "fence", "gate", "trip", "bench", "windows", "flicker", "backup", "needle", "selector", "pulse"]) {
    s[k] = num(data[k === "pulse" ? "pulseAt" : k], s[k]);
  }
  return s;
}

function createEngine(threeScene, { buildSets }) {
  const root = new THREE.Group();
  threeScene.add(root);
  // Built in order; a module may hand on cable routes (its centrelines) to the ones built after it (the pulse)
  const routes = {};
  const parts = BUILDERS.map((build) => {
    const part = build({ routes });
    Object.entries(part.routes || {}).forEach(([k, pts]) => (routes[k] = [...(routes[k] || []), ...pts]));
    return part;
  });
  parts.forEach((p) => root.add(p.group));
  const points = Object.assign({}, ...parts.map((p) => p.points || {}));
  // The s12 recording, played on the desk's left screen
  const demo = demoScreen(root, points);
  const sets = buildSets ? buildSets(root) : null;
  if (sets) root.add(sets.group);

  const meshes = [];
  root.traverse((o) => o.isMesh && o.material.uniforms?.dim && meshes.push(o));
  // The generators a stop calls in (s03: the plant, then the solar field) rise once the camera has landed, in
  // view, their lines fading in as they rise: a reveal (0–1) caps each one's gen value. Ambient time, so it plays
  // after the move; with reduced motion (and in print and the checks' shots) it is complete at once
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const REVEAL = { nuclear: [1.9, 1.3], solar: [2.8, 1.3] }; // [delay, duration] in seconds from the move's start
  const reveal = { nuclear: 1, solar: 1 };
  const timers = { nuclear: 0, solar: 0 };
  const fading = {};
  parts.forEach((p) =>
    Object.entries(p.fades || {}).forEach(([k, objs]) => {
      fading[k] = [];
      objs.forEach((o) => o.traverse((m) => m.isMesh && m.material.uniforms?.dim && fading[k].push(m)));
    }),
  );
  const reveals = (state, dt, reduced) => {
    let changed = false;
    let running = false;
    for (const k of Object.keys(REVEAL)) {
      if (state.gen[k] < 0.001) {
        reveal[k] = 0;
        timers[k] = 0;
        continue;
      }
      if (reveal[k] >= 1) continue;
      const [delay, length] = REVEAL[k];
      timers[k] += dt;
      const r = reduced ? 1 : clamp01((timers[k] - delay) / length);
      if (r === reveal[k]) {
        running = true;
        continue;
      }
      reveal[k] = r;
      changed = true;
      running = running || r < 1;
      const e = r * r * (3 - 2 * r);
      fading[k]?.forEach((m) => (m.material.uniforms.dim.value = 1 - e));
    }
    return { changed, running };
  };
  let current = defaultState();
  let key = null;
  let targets = null;
  const apply = (state) => {
    const g = state.gen;
    const s = { ...state, gen: { ...g, nuclear: Math.min(g.nuclear, reveal.nuclear), solar: Math.min(g.solar, reveal.solar) } };
    parts.forEach((p) => p.apply(s));
    demo.set(s.screens.term);
    return { points };
  };
  apply(current);
  return {
    root,
    sets,
    points,
    // Ambient motion: each part that runs (the turbine's rotor, a flickering window) advances by dt; the reveals
    // run in either case, complete at once with reduced motion
    tick: (dt, state, reduced) => {
      const r = reveals(state, dt, reduced);
      if (r.changed) apply(state);
      if (reduced) return false;
      return parts.reduce((moving, p) => (p.tick ? p.tick(dt, state) || moving : moving), r.running);
    },
    get state() {
      return current;
    },
    set(s) {
      current = s;
      return apply(s);
    },
    layout: () => ({ points }),
    focus(tags, t, context) {
      if (`${tags}|${context}` !== key) {
        key = `${tags}|${context}`;
        targets = focusTargets(meshes, tags, context);
      }
      return applyFocus(meshes, targets, t);
    },
    align() {},
    relayout() {},
    energize: (tags) => energize(root, tags),
    charge: (tags, lags) => charge(root, tags, lags),
    // "all" shows every named part; a part whose name is empty (no meaning of its own) never shows
    labels: (groups) =>
      showLabels(root, (Array.isArray(groups) ? groups : list(groups)).flatMap((g) => (g === "all" ? NAMED : [g])).filter((g) => NAMED.includes(g))),
  };
}

// Shots, one per board (docs/boards.json): orbit(azimuth clockwise from -z, elevation, distance, target, roll).
// The camera stands on the audience's side (+z); aside() moves the subject off centre to leave the card room
const shot = (az, elev, dist, at, k = 0, roll = 0) => orbit(az, elev, dist, at.clone().add(aside(az, k)), roll);
const L = LAYOUT;
// Shots on the desk, written in the desk's own frame (operator on local +z, screens towards local -z) and turned
// and scaled with it, so they follow LAYOUT.desk wherever it stands
const DESK_YAW = (() => {
  const d = L.desk.facing.clone().sub(L.desk.at).normalize();
  return Math.atan2(-d.x, -d.z);
})();
const deskShot = (azLocal, elev, dist, local, k = 0) => {
  const s = L.desk.scale ?? 1;
  const p = local.clone().multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), DESK_YAW).add(L.desk.at);
  p.y += 0.12 * s; // the platform
  return shot(azLocal - (DESK_YAW * 180) / Math.PI, elev, dist * s, p, k * s);
};
const SHOTS = {
  wide: shot(222, 30, 300, v(6, 4, -22), -30, 4), // s01, s20: the whole grid
  meter: shot(165, 8, 4.5, v(54.45, 2.0, 9.0), -0.8), // s02, s18: one house's wall meter
  generators: shot(205, 18, 165, v(-36, 9, -22), -24, 4), // s03: the three generators
  line: shot(170, 18, 52, v(30, 7, 0), -8, 3), // s04: the outgoing line
  losses: shot(170, 18, 56, v(24, 7, 0), -16, 3), // s15: the line's length, its first spans clear of the card
  spark: shot(170, 16, 30, v(33, 7.5, 0), -6, 2), // s05: close on the line
  ride: shot(222, 22, 64, v(-24, 8, 0), 12, 3), // s06: a pulse leaves a generator
  harness: shot(200, 26, 80, v(-6, 3, 0), 12, 2), // s06 beat 2: the substation floor, the harness, in focus
  substation: shot(190, 24, 30, v(-6, 3, 2), 6, 3), // s19: the substation
  regulator: shot(186, 15, 15, v(-5.7, 2.2, 4.9), 2.1, 2), // s07: the regulator kiosk, door open
  bank: shot(200, 30, 16, v(-11.3, 2.1, 2.9), 2.3, 2), // s08: the capacitor bank, its three steps across the frame
  forbid: shot(155, 38, 46, v(-8, 1.2, 6.5), 6.5, 3), // s09: the fence, the gate's hasp
  modules: shot(188, 30, 8, v(-9.2, 1.6, 5.5), 1.4, 1), // s09 beat 2: over the fence into the relay cabinet, its extensions rack
  breakers: shot(180, 6, 3.9, v(-1.5, 1.72, 2.6), -0.5), // s10: the breakers on their rail
  bench: shot(162, 45, 9, v(0.3, 1.3, 5.5), -1.4), // s11: the test bench
  screen: deskShot(169.34, 3, 2.76, v(-0.6461, 1.637, -0.1885), 0.3), // s12: square on the desk's left screen, filling the frame left of the card
  desk: shot(160, 14, 115, v(-24, 13, 4), 12, 3), // s13: side three-quarter, desk and generators clear
  selector: deskShot(171.34, 45, 4.2, v(0.6, 1.05, 0.25), -0.59), // s14: the selector
  queue: shot(170, 16, 34, v(42, 5, 0), -6, 2), // s16: before the transformer
  blackout: shot(222, 30, 300, v(6, 4, -22), -30, 4), // s17: the whole grid, dark
  standby: shot(148, 14, 29, v(69.4, 2.3, 6.8), -5.6, 2), // s17 beat 2: the far front house and its standby generator
  street: shot(220, 15, 38, v(62, 3, 4), -4, 2), // s18: the street, one wall meter in front
};

export default defineScene({
  name: "grid",
  // Lit windows, sparks, waiting pulses and the drained wire's red carry energy; the glow round an overloaded
  // line is soft; conductors draw as parts until a stop's data-energize lights them
  roles: { energy: "energy", lit: "energy", spark: "energy", glow: "soft", soft: "soft", accent: "accent", ink: "ink" },
  camera: () => ({ fov: 22, near: 0.1, far: 600 }),
  create: createEngine,
  defaults: defaultState,
  stopState: stateOf,
  // A beat may change any part of the state
  beatState: (to, shown) => stateOf(shown),
  shots: SHOTS,
  defaultShot: "wide",
  anchor: (name, layout) => layout?.points?.[name] ?? v(0, 0, 0),
  motion(engine) {
    return {
      tick: (dt, stop, reduced) => engine.tick(dt, engine.state, reduced),
      reset() {},
    };
  },
  lists: () => LISTS,
  pageLists: (lang, edition) => listsFor(edition),
  schema: {
    shotNames: () => Object.keys(SHOTS),
    anchor: () => (name) => name === "screen" || /^[a-z]+(:[a-z0-9-]+)?$/.test(name),
    attributes: () => ({
      "data-gen": { check: among(GENERATORS), beat: true, doc: "generators in place: nuclear, turbine, solar (default all)" },
      "data-run": { check: among(GENERATORS), beat: true, doc: "generators running (default all): the turbine turns" },
      "data-sag": { check: unit, beat: true, doc: "0–1: the line overloaded, deeper sag and glow" },
      "data-sparks": { check: unit, beat: true, doc: "0–1: small sparks on the line" },
      "data-queue": { check: unit, beat: true, doc: "0–1: pulses waiting before the transformer" },
      "data-plan": { check: unit, beat: true, doc: "0–1: the regulator kiosk's switching programme lights (the plan)" },
      "data-bank": { check: within(1, 3), beat: true, doc: "1–3: capacitor steps switched in (default 1, the base step); 3 glows (the cost)" },
      "data-fence": { check: unit, beat: true, doc: "0–1: the fence risen (default 1)" },
      "data-gate": { check: unit, beat: true, doc: "0 open, 1 closed (default 1)" },
      "data-trip": { check: unit, beat: true, doc: "0–1: the faulty breaker tripped, its wire drained" },
      "data-bench": { check: unit, beat: true, doc: "0–1: the test bench reading the pulse" },
      "data-windows": { check: within(0, LAYOUT.street.windows), beat: true, doc: `0–${LAYOUT.street.windows}: windows lit, in order (default all)` },
      "data-backup": { check: unit, beat: true, doc: "0–1: the standby generator runs and its house's two windows light, whatever data-windows says (s17 beat 2)" },
      "data-flicker": { check: unit, beat: true, doc: "0–1: one window flickers" },
      "data-needle": { check: unit, beat: true, doc: "0–1: the wall meter's needle (what you feel)" },
      "data-selector": { check: within(0, 4), beat: true, doc: "0–4: human, assisted, executed, autonomous, never delegated" },
      "data-pulse-at": { check: within(-1, 1), beat: true, doc: "-1 hidden, 0–1: the one pulse along its path, turbine → substation → line → street" },
      "data-demo": { check: (v) => v === "take-02", doc: "on a card: the recording its stop plays on the desk's left screen (src/demo.js)" },
      "data-screens": { check: among(SCREENS), beat: true, doc: "desk screens on: term (the replay), map (the grid map)" },
    }),
  },
  debug: { lang: pageLang(), LAYOUT },
});
