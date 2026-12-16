// The control desk (docs/model.md: Control desk, Selector): a curved top on two pedestals, two screens on stands,
// the selector between them. The operator stands on the desk's open side and looks past the screens towards the
// generators (LAYOUT.desk.facing). Left screen: the terminal replay (s12, stage 3 pins a flat HTML replay over its
// face, exported as term:tl/tr/bl/br). Right screen: the grid map in ink lines (s13 on, empty at s17).
// Built in a local frame (operator towards +z, screens towards -z, y up) on a pivot placed at LAYOUT.desk.at and
// turned towards LAYOUT.desk.facing; the group itself stays at the origin.
import * as THREE from "three";
import { at, box, plate, roundRect, arcShape, bake, merge, crease, joinGeometries, clipY, seeded, WHITE, INK } from "../../../../framework/scene/kit.js";
import { extrude, polar, RAD } from "../../../../framework/scene/math.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT } from "../layout.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Desk top: an annular sector round a centre on the operator's side
const TOP_Y = 1.0; // top surface (symbolic units, a little above a real desk so the wide shots read it)
const TOP_T = 0.07;
const R_IN = 2.7;
const R_OUT = 3.8;
const CZ = 3.2; // the curve's centre on local z: the front edge's middle at z 0.5, the back's at -0.6
const HALF = 26; // half the sweep, degrees

// Pedestals
const PW = 0.62;
const PD = R_OUT - R_IN - 0.12;
const PH = TOP_Y - TOP_T;
const PED_A = 19;
const PED_R = (R_IN + R_OUT) / 2;

// Screens: face W × H (16:10), centre SCY above the desk top, the face at z FACE in the monitor's frame
const W = 1.12;
const H = 0.7;
const SCY = 0.62;
const FACE = 0.03;
const SCR_R = 3.48;
const SCR_A = 10.8;

// Selector: on the top's middle, towards the operator
const SEL_Z = 0.15;
const TICK = (i) => -90 + 45 * i; // five positions, left (human) to right (never delegated), as the operator sees it

const DESK = ["desk"];
const SCREEN = ["desk", "screen"];
const TERM = ["desk", "screen", "screen:term"];
const MAP = ["desk", "screen", "screen:map"];
const MAP_LINES = ["desk", "screen", "screen:map", "map"];
const SELECTOR = ["desk", "selector"];
const KNOB = ["desk", "selector", "knob"];

// A flat arc band round the desk's centre, its top at y
function arcBand(rIn, rOut, a0, a1, depth, y, tags, chamfer = 0.012, steps = 96) {
  const m = mesh(extrude(arcShape(rIn, rOut, a0, a1, steps), depth, chamfer), WHITE, tags);
  m.position.set(0, y, CZ);
  return m;
}

// A pedestal standing radially at angle a (degrees, clockwise from -z round the centre); its +z face is the front
function pedestal(side) {
  const a = side * PED_A;
  const g = new THREE.Group();
  const p = polar(PED_R, a);
  g.position.set(p.x, 0, p.z + CZ);
  g.rotation.y = -a * RAD;
  const tags = [...DESK, "desk:pedestal"];
  const toe = 0.08;
  g.add(at(box(PW, PH - toe, PD, tags), 0, toe + (PH - toe) / 2, 0));
  // Recessed toe kick
  g.add(at(box(PW - 0.08, toe, PD - 0.08, tags), 0, toe / 2, 0));
  // Front door: a framed panel, a handle on the knee side, vent slots low down
  const dh = PH - toe - 0.14;
  const dy = toe + 0.07 + dh / 2;
  const frame = plate(PW - 0.1, dh, 0.014, 0.02, tags, { border: 0.028 });
  frame.position.set(0, dy, PD / 2);
  const leaf = plate(PW - 0.17, dh - 0.07, 0.008, 0.015, tags);
  leaf.position.set(0, dy, PD / 2);
  g.add(frame, leaf);
  const knee = -side; // the knee space is towards the desk's middle
  g.add(at(box(0.024, 0.18, 0.03, tags), knee * (PW / 2 - 0.1), dy + dh / 2 - 0.16, PD / 2 + 0.015));
  const slots = [];
  for (let i = 0; i < 4; i++) {
    const y = toe + 0.13 + i * 0.045;
    slots.push(crease(V(-0.14, y, PD / 2 + 0.012), V(0.14, y, PD / 2 + 0.012), 0.018));
  }
  // Vent slots on the outer end face
  const ex = -knee * (PW / 2 + 0.006);
  for (let i = 0; i < 5; i++) {
    const y = PH - 0.16 - i * 0.045;
    slots.push(crease(V(ex, y, -0.25), V(ex, y, 0.25), 0.018));
  }
  g.add(mesh(joinGeometries(slots), WHITE, tags));
  return g;
}

// A monitor on its stand at angle a round the centre, turned to face the centre (the operator)
function monitor(a, tags) {
  const g = new THREE.Group();
  const p = polar(SCR_R, a);
  g.position.set(p.x, TOP_Y, p.z + CZ);
  g.rotation.y = -a * RAD;
  // Foot, collar, post (with its cable groove), VESA block
  const foot = mesh(extrude(roundRect(0.44, 0.28, 0.05), 0.03, 0.008), WHITE, tags);
  foot.position.set(0, 0.03, -0.07);
  const collar = box(0.15, 0.05, 0.08, tags);
  collar.position.set(0, 0.055, -0.115);
  const postH = SCY - 0.03;
  const post = box(0.1, postH, 0.05, tags);
  post.position.set(0, 0.03 + postH / 2, -0.115);
  const vesa = box(0.32, 0.26, 0.05, tags);
  vesa.position.set(0, SCY, -0.055);
  g.add(foot, collar, post, vesa);
  // Body, bezel frame, glass: the glass fills the bezel's opening exactly, W × H, its face at z = FACE
  const body = plate(W + 0.1, H + 0.1, 0.05, 0.04, tags);
  body.position.set(0, SCY, -0.03);
  const bezel = plate(W + 0.1, H + 0.1, 0.02, 0.04, tags, { border: 0.05 });
  bezel.position.set(0, SCY, 0.02);
  const glass = box(W - 0.004, H - 0.004, 0.01, tags);
  glass.position.set(0, SCY, FACE - 0.005);
  g.add(body, bezel, glass);
  // Detail: three buttons and a lamp on the bottom bezel, vent slots on the back, the groove down the post
  const bits = [];
  for (let i = 0; i < 3; i++) bits.push(new THREE.BoxGeometry(0.032, 0.012, 0.01).translate(W / 2 - 0.05 - i * 0.05, SCY - H / 2 - 0.025, 0.045));
  bits.push(new THREE.CylinderGeometry(0.009, 0.009, 0.01, 12).rotateX(Math.PI / 2).translate(-W / 2 + 0.04, SCY - H / 2 - 0.025, 0.045));
  for (let i = 0; i < 6; i++) {
    const y = SCY + 0.2 + i * 0.022;
    bits.push(crease(V(-0.3, y, -0.036), V(0.3, y, -0.036), 0.012));
  }
  bits.push(crease(V(0, 0.14, -0.089), V(0, SCY - 0.2, -0.089), 0.016));
  g.add(mesh(joinGeometries(bits), WHITE, tags));
  return { g, bezel };
}

// The terminal: a window bar, prompts (a chevron and a command), output lines of varying length, a cursor.
// Ink traces on the glass, left-aligned, no lettering
function terminalLines() {
  const r = seeded(12);
  const z = FACE + 0.008;
  const top = SCY + H / 2;
  const x0 = -W / 2 + 0.06;
  const right = W / 2 - 0.06;
  const w = 0.009;
  const geos = [];
  geos.push(crease(V(-W / 2 + 0.025, top - 0.052, z), V(W / 2 - 0.025, top - 0.052, z), 0.01));
  for (let i = 0; i < 3; i++) geos.push(new THREE.CylinderGeometry(0.011, 0.011, 0.01, 16).rotateX(Math.PI / 2).translate(x0 + i * 0.034, top - 0.026, z));
  const rows = "poooopoobpoop";
  const pitch = (H - 0.12) / rows.length;
  rows.split("").forEach((kind, i) => {
    const y = top - 0.095 - i * pitch;
    if (kind === "b") return;
    if (kind === "p") {
      geos.push(crease(V(x0, y + 0.011, z), V(x0 + 0.016, y, z), w), crease(V(x0 + 0.016, y, z), V(x0, y - 0.011, z), w));
      const len = i === rows.length - 1 ? 0.12 : 0.14 + 0.3 * r();
      geos.push(crease(V(x0 + 0.04, y, z), V(x0 + 0.04 + len, y, z), w));
      if (i === rows.length - 1) geos.push(new THREE.BoxGeometry(0.026, 0.034, 0.01).translate(x0 + 0.04 + len + 0.03, y, z));
      return;
    }
    // Output: one to three words' worth of segments, indented
    let x = x0 + 0.03;
    const end = x + (right - x) * (0.3 + 0.65 * r());
    while (x < end - 0.04) {
      const seg = Math.min(end - x, 0.06 + 0.22 * r());
      geos.push(crease(V(x, y, z), V(x + seg, y, z), w));
      x += seg + 0.025;
    }
  });
  return mesh(joinGeometries(geos), INK, TERM);
}

// The grid map: three generators (the solar one through its inverter) into the substation's busbar, its
// transformer, a breaker, the one line on its poles, the pad-mounted transformer, the street. Ink lines, no lettering
function gridMap() {
  const z = FACE + 0.007;
  const w = 0.011;
  const P = (u, v) => V(u, SCY + v, z);
  const L = (a, b) => crease(P(...a), P(...b), w);
  const ring = (u, v, rr) => new THREE.TorusGeometry(rr, 0.0058, 6, 40).translate(u, SCY + v, z);
  const geos = [];
  const gx = -0.43;
  const rows = [0.17, 0, -0.17]; // nuclear, turbine, solar
  rows.forEach((v) => geos.push(ring(gx, v, 0.045)));
  geos.push(ring(gx, 0.17, 0.016)); // nuclear: a core
  for (let k = 0; k < 3; k++) {
    const a = (k * 120 + 90) * RAD;
    geos.push(L([gx, 0], [gx + 0.034 * Math.cos(a), 0.034 * Math.sin(a)])); // turbine: three blades
  }
  geos.push(L([gx - 0.022, -0.17 + 0.016], [gx + 0.022, -0.17 + 0.016]), L([gx - 0.022, -0.17 - 0.016], [gx + 0.022, -0.17 - 0.016]));
  geos.push(L([gx - 0.022, -0.17 - 0.016], [gx - 0.022, -0.17 + 0.016]), L([gx + 0.022, -0.17 - 0.016], [gx + 0.022, -0.17 + 0.016]));
  // Feeders into the incoming busbar; the solar feeder through the inverter (a square with its diagonal)
  const bus = -0.17;
  geos.push(L([gx + 0.045, 0.17], [bus, 0.17]), L([gx + 0.045, 0], [bus, 0]));
  const ix = -0.29;
  geos.push(L([gx + 0.045, -0.17], [ix - 0.03, -0.17]), L([ix + 0.03, -0.17], [bus, -0.17]));
  geos.push(L([ix - 0.03, -0.2], [ix + 0.03, -0.2]), L([ix - 0.03, -0.14], [ix + 0.03, -0.14]), L([ix - 0.03, -0.2], [ix - 0.03, -0.14]), L([ix + 0.03, -0.2], [ix + 0.03, -0.14]));
  geos.push(L([ix - 0.03, -0.2], [ix + 0.03, -0.14]));
  geos.push(crease(P(bus, -0.21), P(bus, 0.21), 0.018));
  // The substation's transformer: two overlapping circles
  geos.push(L([bus, 0.06], [-0.11, 0.06]), L([-0.11, 0.06], [-0.11, 0.0]));
  geos.push(ring(-0.11, -0.025, 0.028), ring(-0.11, -0.068, 0.028));
  geos.push(L([-0.11, -0.096], [-0.11, -0.13]), L([-0.11, -0.13], [-0.03, -0.13]), L([-0.03, -0.13], [-0.03, 0]));
  // Breaker on the outgoing feeder, then the line on its four poles
  geos.push(L([-0.03, 0], [-0.005, 0]));
  geos.push(L([-0.005, -0.022], [0.04, -0.022]), L([-0.005, 0.022], [0.04, 0.022]), L([-0.005, -0.022], [-0.005, 0.022]), L([0.04, -0.022], [0.04, 0.022]));
  geos.push(L([0.04, 0], [0.27, 0]));
  [0.08, 0.14, 0.2, 0.26].forEach((u) => geos.push(L([u, -0.03], [u, 0.03]), L([u - 0.016, 0.018], [u + 0.016, 0.018])));
  // Pad-mounted transformer
  geos.push(ring(0.297, 0, 0.026), ring(0.335, 0, 0.026));
  // The street: a low-voltage run with three houses hanging off it
  geos.push(L([0.361, 0], [0.5, 0]));
  [0.39, 0.435, 0.48].forEach((u) => {
    const b = -0.1;
    const hw = 0.016;
    geos.push(L([u, 0], [u, b + 0.03]));
    geos.push(L([u - hw, b - 0.02], [u + hw, b - 0.02]), L([u - hw, b - 0.02], [u - hw, b + 0.012]), L([u + hw, b - 0.02], [u + hw, b + 0.012]));
    geos.push(L([u - hw - 0.004, b + 0.01], [u, b + 0.03]), L([u, b + 0.03], [u + hw + 0.004, b + 0.01]));
  });
  return mesh(joinGeometries(geos), INK, MAP_LINES);
}

// The selector: a base disc and its step, five ticks and a scale arc on the desk top, the knob (knurled side, top
// cap, pointer on the cap and down the side) turning above them
function selector() {
  const g = new THREE.Group();
  g.position.set(0, TOP_Y, SEL_Z);
  const base = mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.03, 96), WHITE, SELECTOR);
  base.position.y = 0.015;
  const step = mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.015, 80), WHITE, SELECTOR);
  step.position.y = 0.0375;
  const arc = mesh(extrude(arcShape(0.4, 0.425, -90, 90, 64), 0.014, 0), WHITE, SELECTOR);
  arc.position.y = 0.014;
  const ticks = [];
  for (let i = 0; i < 5; i++) ticks.push(crease(polar(0.255, TICK(i), 0.006), polar(0.37, TICK(i), 0.006), 0.024));
  g.add(base, step, arc, mesh(joinGeometries(ticks), INK, SELECTOR));

  const k = new THREE.Group();
  const body = mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.09, 64), WHITE, KNOB);
  body.position.y = 0.09;
  const cap = mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.008, 64), WHITE, KNOB);
  cap.position.y = 0.139;
  const ribs = [];
  for (let i = 0; i < 28; i++) {
    const a = (360 * i) / 28;
    ribs.push(crease(polar(0.126, a, 0.054), polar(0.116, a, 0.126), 0.012));
  }
  k.add(body, cap, mesh(joinGeometries(ribs), WHITE, KNOB));
  const pointer = [new THREE.BoxGeometry(0.024, 0.012, 0.085).translate(0, 0.149, -0.0475), new THREE.BoxGeometry(0.022, 0.06, 0.012).translate(0, 0.09, -0.121)];
  k.add(mesh(joinGeometries(pointer), INK, KNOB));
  const knob = merge(k, { byTags: true, local: true });
  g.add(knob);
  return { g, base, knob };
}

export function buildDesk() {
  const group = new THREE.Group();
  const pivot = new THREE.Group();
  const d = LAYOUT.desk.facing.clone().sub(LAYOUT.desk.at).normalize();
  pivot.position.copy(LAYOUT.desk.at);
  pivot.rotation.y = Math.atan2(-d.x, -d.z); // local -z (the screens' side) towards the generators
  group.add(pivot);
  // Symbolic scale (accepted simplification 3), so the desk reads beside the generators; it stands on a low
  // operator platform so it sits grounded in the scene, not floating on the backdrop
  const S = LAYOUT.desk.scale ?? 1;
  const PLAT = 0.12;
  pivot.scale.setScalar(S);
  pivot.position.y += PLAT * S;
  pivot.add(at(box(4.2, PLAT, 3.0, ["desk", "desk:platform"]), 0, -PLAT / 2, 0.6));

  // Top: the slab, its upstand along the back, two reflection strips at the back and one at the front
  const topShape = arcShape(R_IN, R_OUT, -HALF, HALF, 128);
  const top = mesh(extrude(topShape, TOP_T, 0.015), WHITE, DESK);
  top.position.set(0, TOP_Y, CZ);
  pivot.add(top);
  pivot.add(arcBand(R_OUT - 0.05, R_OUT, -HALF + 0.4, HALF - 0.4, 0.05, TOP_Y + 0.05, DESK, 0.008));
  for (const [a0, a1] of [[-HALF + 3, -16.5], [16.5, HALF - 3]]) pivot.add(arcBand(R_OUT - 0.16, R_OUT - 0.135, a0, a1, 0.008, TOP_Y + 0.008, DESK, 0, 24));
  pivot.add(arcBand(R_IN + 0.09, R_IN + 0.115, -19, -7, 0.008, TOP_Y + 0.008, DESK, 0, 24));
  // Pedestals; the curved modesty panel between them with its cable tray
  pivot.add(pedestal(-1), pedestal(1));
  const inner = PED_A - 3;
  pivot.add(arcBand(R_OUT - 0.17, R_OUT - 0.13, -inner, inner, PH - 0.12, PH, DESK, 0.006));
  pivot.add(arcBand(R_OUT - 0.24, R_OUT - 0.17, -inner, inner, 0.05, 0.76, DESK, 0.008));

  // Screens: left (the operator's left, -x) the terminal, right the map
  const left = monitor(-SCR_A, TERM);
  const right = monitor(SCR_A, MAP);
  const term = terminalLines();
  const map = gridMap();
  left.g.add(term);
  right.g.add(map);
  pivot.add(left.g, right.g);

  const sel = selector();
  pivot.add(sel.g);

  // Leaders: the desk's on the left screen's top bezel (in frame from s12's close shot to the wide shots), the
  // selector's on the knob's cap
  const deskLead = leader("desk", ["desk", "all"]);
  deskLead.position.set(-W * 0.22, H / 2 + 0.03, 0.02);
  left.bezel.add(deskLead);
  const selLead = leader("selector", ["selector", "all"]);
  selLead.position.set(0, 0.13, 0);
  sel.base.add(selLead);

  // Points (world), read before baking
  group.updateMatrixWorld(true);
  const W2 = W / 2;
  const H2 = H / 2;
  const onLeft = (x, y) => left.g.localToWorld(V(x, SCY + y, FACE));
  const points = {
    desk: pivot.localToWorld(V(0, TOP_Y, 0)),
    selector: sel.g.localToWorld(V(0, 0.15, 0)),
    term: onLeft(0, 0),
    "term:tl": onLeft(-W2, H2),
    "term:tr": onLeft(W2, H2),
    "term:bl": onLeft(-W2, -H2),
    "term:br": onLeft(W2, -H2),
    map: right.g.localToWorld(V(0, SCY, FACE)),
  };

  bake(group, { keep: [sel.knob, term, map] });

  // State: the knob turns to its tick; each screen's ink prints from the top down as its value rises
  const topY = SCY + H2;
  let last = { sel: NaN, term: NaN, map: NaN };
  const show = (m, t) => {
    m.visible = t > 0.002;
    if (m.visible) clipY(m, topY - Math.min(1, t) * H, Infinity);
  };
  function apply(state) {
    if (!state) return;
    const s = Math.min(4, Math.max(0, Number(state.selector ?? 2)));
    if (s !== last.sel) sel.knob.rotation.y = -TICK(s) * RAD;
    const t = Number(state.screens?.term ?? 0);
    const m = Number(state.screens?.map ?? 0);
    if (t !== last.term) show(term, t);
    if (m !== last.map) show(map, m);
    last = { sel: s, term: t, map: m };
  }
  return { group, points, apply };
}
