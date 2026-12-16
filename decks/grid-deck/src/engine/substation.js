// The source substation (docs/model.md, "Substation"; shape reference style-grid.jpg): its slab; the incoming
// gantry that takes the transmission line, whose three phases run over a bus support to its own power
// transformer's HV bushings (unnamed); from its MV side one cable along the slab to the nuclear breaker; the turbine's
// and the solar field's cables from the slab's edge to theirs; the conductors from the MV busbar's roof bushings to
// the outgoing gantry (three clean conductors, always shown); a few cabinets. The regulator kiosk (s07) is
// regulator.js; the fence, the gate, the breakers' cabinet (with its busbar) and the test bench are protection.js:
// their ground stays clear. Everything is built in world coordinates from LAYOUT, under one group at the origin.
import * as THREE from "three";
import { WHITE, INK, bake, crease, joinGeometries } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, PHASES, v } from "../layout.js";

const S = LAYOUT.substation;
const TOP = S.top; // 0.4, the slab's top
const BAR = 7.8; // the gantries' beam top; their post insulators carry the terminals up to y 9 (S.outTerminal)

// ---------- geometry helpers (geometries only: each bucket below joins its own into one mesh) ----------

const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
// An upright cylinder (radius r at the top, r2 at the foot), one lying along x, one along z
const cy = (r, h, x, y, z, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, h, seg).translate(x, y, z);
const cyX = (r, len, x, y, z, seg = 16) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2).translate(x, y, z);
const cyZ = (r, len, x, y, z, seg = 16) => new THREE.CylinderGeometry(r, r, len, seg).rotateX(Math.PI / 2).translate(x, y, z);

// A bucket gathers the geometries of one look and tag set; out() makes its one mesh
function bucket(tags, color = WHITE) {
  const geos = [];
  return {
    add: (...g) => geos.push(...g.flat()),
    out: () => (geos.length ? mesh(joinGeometries(geos), color, tags) : null),
  };
}

// A box-frame lattice along +x from 0 to len, square section s: four chords, ties at each panel, one diagonal
// per face and panel, zigzagging. The diagonals are creases (turned 45°), so they draw as lines head-on
function lattice(len, s, step, leg = 0.1, brace = 0.06) {
  const out = [];
  const h = s / 2;
  for (const a of [-h, h]) for (const b of [-h, h]) out.push(bx(len, leg, leg, len / 2, a, b));
  const n = Math.max(1, Math.round(len / step));
  const dx = len / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(len - leg / 2, Math.max(leg / 2, i * dx));
    for (const z of [-h, h]) out.push(bx(brace, s, brace, x, 0, z));
    for (const y of [-h, h]) out.push(bx(brace, brace, s, x, y, 0));
  }
  for (let i = 0; i < n; i++) {
    const x0 = i * dx, x1 = (i + 1) * dx;
    const k = i % 2 ? 1 : -1;
    out.push(crease(v(x0, k * h, h), v(x1, -k * h, h), brace, brace));
    out.push(crease(v(x0, k * h, -h), v(x1, -k * h, -h), brace, brace));
    out.push(crease(v(x0, h, k * h), v(x1, h, -k * h), brace, brace));
    out.push(crease(v(x0, -h, k * h), v(x1, -h, -k * h), brace, brace));
  }
  return out;
}
// The same lattice standing up (+y) from y0 to y1 at (x, z)
const column = (x, z, y0, y1, s, step) => lattice(y1 - y0, s, step).map((g) => g.rotateZ(Math.PI / 2).translate(x, y0, z));

// A stacked-disc insulator standing on (x, y0, z), its top cap ending at y0 + len: a base flange, a core,
// n sheds (cones, wide at the foot), a cap; its clamp bolt in ink
function insulator(x, y0, z, len, n, shed = 0.2) {
  const white = [cy(0.15, 0.06, x, y0 + 0.03, z), cy(0.05, len - 0.1, x, y0 + (len - 0.1) / 2 + 0.05, z, 10)];
  const a = y0 + 0.16, b = y0 + len - 0.2;
  for (let k = 0; k < n; k++) white.push(cy(shed * 0.5, 0.07, x, a + ((b - a) * k) / Math.max(1, n - 1), z, 20, shed));
  white.push(cy(0.09, 0.12, x, y0 + len - 0.06, z, 14));
  const ink = [cy(0.035, 0.05, x, y0 + len + 0.02, z, 8)];
  return { white, ink };
}

const tube = (curve, r, segs, radial = 6) => new THREE.TubeGeometry(curve, segs, r, radial, false);

// A cable laid along a polyline, its corners rounded (radius rad): straight runs and quadratic bends
function laid(points, rad) {
  const path = new THREE.CurvePath();
  let from = points[0];
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const a = p.clone().sub(points[i - 1]);
    const b = points[i + 1].clone().sub(p);
    const r = Math.min(rad, a.length() / 2, b.length() / 2);
    const inP = p.clone().sub(a.normalize().multiplyScalar(r));
    const outP = p.clone().add(b.normalize().multiplyScalar(r));
    if (inP.distanceTo(from) > 1e-4) path.add(new THREE.LineCurve3(from, inP));
    path.add(new THREE.QuadraticBezierCurve3(inP, p.clone(), outP));
    from = outP;
  }
  path.add(new THREE.LineCurve3(from, points[points.length - 1]));
  return path;
}

// ---------- the parts ----------

// A gantry in its own frame (beam along local x, the line arriving from local -z), placed by matrix m: two
// lattice columns on footings, a lattice beam, a post insulator per terminal whose cap top is the terminal at
// local (o, outTerminal, 0)
function gantry(white, ink, m, { half, posts }) {
  const w = [], k = [];
  for (const sx of [-1, 1]) {
    const x = sx * half;
    w.push(bx(0.95, 0.3, 0.95, x, TOP + 0.15, 0), bx(0.72, 0.05, 0.72, x, TOP + 0.325, 0));
    for (const a of [-0.26, 0.26]) for (const b of [-0.26, 0.26]) k.push(cy(0.035, 0.1, x + a, TOP + 0.38, b, 8));
    w.push(...column(x, 0, TOP + 0.35, BAR, 0.6, 1.15));
    w.push(bx(0.74, 0.06, 0.74, x, BAR + 0.03, 0));
  }
  w.push(...lattice(2 * half + 0.6, 0.6, 1.05).map((g) => g.translate(-half - 0.3, BAR - 0.3, 0)));
  for (const o of posts) {
    w.push(bx(0.36, 0.08, 0.36, o, BAR + 0.04, 0));
    const ins = insulator(o, BAR + 0.08, 0, S.outTerminal - BAR - 0.08, 7);
    w.push(...ins.white);
    k.push(...ins.ink);
  }
  white.add(w.map((g) => g.applyMatrix4(m)));
  ink.add(k.map((g) => g.applyMatrix4(m)));
}

// A cabinet standing on (x, TOP, z), its front towards +z: plinth (or legs), body, roof cap, doors outlined,
// louvres at their foot, hinges and handles in ink, a blank plate (a label without lettering)
function cabinet(white, ink, { x, z, w, h, d, doors = 2, legs = 0 }) {
  const W = [], K = [];
  if (legs) for (const sx of [-1, 1]) W.push(bx(0.12, legs, 0.12, sx * (w / 2 - 0.15), TOP + legs / 2, 0));
  else W.push(bx(w + 0.08, 0.12, d + 0.08, 0, TOP + 0.06, 0));
  const b0 = legs ? TOP + legs : TOP + 0.12;
  W.push(bx(w, h, d, 0, b0 + h / 2, 0));
  W.push(bx(w + 0.16, 0.08, d + 0.16, 0, b0 + h + 0.04, 0), bx(w + 0.04, 0.06, d + 0.04, 0, b0 + h + 0.11, 0));
  const f = d / 2 + 0.012;
  const dw = (w - 0.12) / doors;
  for (let i = 0; i < doors; i++) {
    const u0 = -w / 2 + 0.06 + i * dw + 0.02, u1 = u0 + dw - 0.04;
    const y1 = b0 + 0.08, y2 = b0 + h - 0.08;
    W.push(crease(v(u0, y1, f), v(u1, y1, f), 0.03), crease(v(u0, y2, f), v(u1, y2, f), 0.03));
    W.push(crease(v(u0, y1, f), v(u0, y2, f), 0.03), crease(v(u1, y1, f), v(u1, y2, f), 0.03));
    for (let j = 0; j < 4; j++) {
      const y = y1 + 0.14 + j * 0.09;
      W.push(crease(v(u0 + 0.1, y, f + 0.01), v(u1 - 0.1, y, f + 0.01), 0.035));
    }
    const hinge = i % 2 ? u1 - 0.02 : u0 + 0.02;
    const handle = i % 2 ? u0 + 0.08 : u1 - 0.08;
    for (const t of [0.22, 0.78]) K.push(bx(0.05, 0.12, 0.04, hinge, b0 + h * t, f + 0.01));
    K.push(bx(0.045, h > 1.2 ? 0.26 : 0.16, 0.06, handle, b0 + h * 0.55, f + 0.02));
  }
  W.push(bx(Math.min(0.34, dw * 0.5), 0.14, 0.025, -w / 2 + 0.06 + dw / 2, b0 + h * 0.8, f + 0.01));
  white.add(W.map((g) => g.translate(x, 0, z)));
  ink.add(K.map((g) => g.translate(x, 0, z)));
}

export function buildSubstation() {
  const group = new THREE.Group();
  group.name = "substation";

  // Looks and tags: one mesh each once joined (bake keeps them apart by tags)
  const SUB = ["substation"];
  const slab = bucket([...SUB, "substation:slab"]);
  const gantW = bucket([...SUB, "substation:gantry"]);
  const gantK = bucket([...SUB, "substation:gantry"], INK);
  const trW = bucket([...SUB, "substation:transformer"]);
  const trK = bucket([...SUB, "substation:transformer"], INK);
  const cabW = bucket([...SUB, "substation:cabinet"]);
  const cabK = bucket([...SUB, "substation:cabinet"], INK);
  const cond = (which) => bucket([...SUB, "conductor", `conductor:${which}`]);
  const turbine = cond("turbine"), solar = cond("solar"), nuclear = cond("nuclear");
  const INSIDE = [...SUB, "substation:conductors", "conductor", "conductor:inside"];

  // ---- the slab: a deep block and a thin top course inset a little, so its top edge reads chamfered
  const { min, max } = S.slab;
  const sw = max.x - min.x, sd = max.z - min.z, cx = (min.x + max.x) / 2, cz = (min.z + max.z) / 2;
  slab.add(bx(sw, TOP - 0.06, sd, cx, (TOP - 0.06) / 2, cz), bx(sw - 0.16, 0.06, sd - 0.16, cx, TOP - 0.03, cz));

  // ---- the incoming gantry, square to the transmission line, its three terminals across the nuclear bay
  const IN = S.bays.nuclear;
  const span = LAYOUT.transmission.pylons[1];
  const dir = v(IN.x - span.x, 0, IN.z - span.z).normalize(); // the line's direction, into the substation
  const mIn = new THREE.Matrix4().makeRotationY(Math.atan2(dir.x, dir.z)).setPosition(IN.x, 0, IN.z);
  const local = (x, y, z) => v(x, y, z).applyMatrix4(mIn);
  gantry(gantW, gantK, mIn, { half: 2.2, posts: PHASES });

  // The incoming terminals (local (o, outTerminal, 0)): the transmission line's three phases land on them
  const inTerm = PHASES.map((o) => local(o, S.outTerminal, 0));
  // The breakers' cabinet is protection.js: the supplies end under its floor glands, flat inside the cabinet's
  // plinth (a cable rising to the gland would bend up through the floor and show its open end above it)
  const G = S.glands;
  const lay = TOP + 0.07; // a cable's axis lying on the slab: its top (0.54) passes under the fence's bottom rail

  // ---- the power transformer (unnamed): bund, rails and wheels, tank, lid and its bolts, radiators on the
  // front, ribs on the ends, conservator behind on struts, HV bushings (incoming side), MV bushings (cable side)
  const T = S.transformer;
  const tx0 = T.x - 1.6, tx1 = T.x + 1.6, tz0 = T.z - 1.4, tz1 = T.z + 1.4;
  const tankY0 = TOP + 0.55, lid = TOP + 2.7;
  const HV = PHASES.map((p) => v(T.x - 1.0, TOP + 5.2, T.z + p)); // HV bushing tops, where the incoming conductors end
  const MV = PHASES.map((p) => v(T.x + 0.8, TOP + 4.2, T.z + p)); // MV bushing tops, jumpers to the MV cable
  {
    const w = [], k = [];
    const ux0 = tx0 - 0.6, ux1 = tx1 + 0.6, uz0 = tz0 - 0.9, uz1 = tz1 + 0.9;
    w.push(bx(ux1 - ux0, 0.25, 0.16, (ux0 + ux1) / 2, TOP + 0.125, uz0), bx(ux1 - ux0, 0.25, 0.16, (ux0 + ux1) / 2, TOP + 0.125, uz1));
    w.push(bx(0.16, 0.25, uz1 - uz0, ux0, TOP + 0.125, (uz0 + uz1) / 2), bx(0.16, 0.25, uz1 - uz0, ux1, TOP + 0.125, (uz0 + uz1) / 2));
    for (const z of [tz0 + 0.5, tz1 - 0.5]) {
      w.push(bx(tx1 - tx0 + 0.6, 0.1, 0.18, T.x, TOP + 0.05, z));
      for (const x of [tx0 + 0.4, tx1 - 0.4]) w.push(cyZ(0.16, 0.14, x, TOP + 0.26, z, 16));
    }
    w.push(bx(tx1 - tx0 + 0.1, 0.14, tz1 - tz0 + 0.1, T.x, tankY0 - 0.07, T.z));
    w.push(bx(tx1 - tx0, lid - tankY0, tz1 - tz0, T.x, (tankY0 + lid) / 2, T.z));
    w.push(bx(tx1 - tx0 + 0.18, 0.12, tz1 - tz0 + 0.18, T.x, lid + 0.06, T.z));
    for (let i = 0; i < 14; i++) k.push(cyZ(0.035, 0.04, tx0 + 0.05 + (i * (tx1 - tx0 - 0.1)) / 13, lid + 0.06, tz1 + 0.1, 8));
    // Radiators on the front face: fins between two headers
    const ra = tx0 + 0.35, rb = tx1 - 0.35, nf = 13;
    for (let i = 0; i < nf; i++) w.push(bx(0.05, 1.45, 0.55, ra + ((rb - ra) * i) / (nf - 1), tankY0 + 1.0, tz1 + 0.33));
    for (const y of [tankY0 + 0.25, tankY0 + 1.75]) {
      w.push(cyX(0.07, rb - ra + 0.1, (ra + rb) / 2, y, tz1 + 0.33, 12));
      for (const x of [ra + 0.3, rb - 0.3]) w.push(cyZ(0.06, 0.3, x, y, tz1 + 0.05, 10));
    }
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) w.push(bx(0.12, lid - tankY0 - 0.2, 0.06, T.x + sx * 1.66, (tankY0 + lid) / 2, tz0 + 0.4 + i * 0.5));
    // A tap-changer box on the outgoing end, a blank plate
    w.push(bx(0.4, 0.9, 0.7, tx1 + 0.32, tankY0 + 1.1, T.z - 0.6));
    k.push(bx(0.03, 0.5, 0.03, tx1 + 0.53, tankY0 + 1.1, T.z - 0.6));
    w.push(bx(0.025, 0.25, 0.4, tx1 + 0.13, tankY0 + 1.4, T.z + 0.7));
    // Conservator behind, on two brackets, its pipe down to the lid and a breather
    const cz0 = tz0 - 0.45, cyy = lid + 1.25;
    w.push(cyX(0.38, 2.4, T.x - 0.2, cyy, cz0, 24));
    for (const sx of [-1, 1]) {
      w.push(cyX(0.4, 0.05, T.x - 0.2 + sx * 1.2, cyy, cz0, 24));
      w.push(bx(0.1, cyy - lid - 0.2, 0.1, T.x - 0.2 + sx * 0.8, (lid + cyy - 0.2) / 2 + 0.05, cz0 + 0.1));
      w.push(bx(0.1, 0.1, 0.5, T.x - 0.2 + sx * 0.8, lid + 0.15, cz0 + 0.3));
    }
    w.push(cy(0.05, cyy - lid - 0.12, T.x, (lid + 0.12 + cyy) / 2, tz0 + 0.02, 8), bx(0.14, 0.12, 0.14, T.x, lid + 0.55, tz0 + 0.02));
    w.push(cy(0.08, 0.35, T.x + 0.85, cyy - 0.55, cz0, 10));
    // Bushings: a turret on the lid, then a stacked-disc insulator
    for (const top of HV) {
      w.push(cy(0.22, 0.3, top.x, lid + 0.27, top.z));
      const ins = insulator(top.x, lid + 0.42, top.z, top.y - lid - 0.42, 10, 0.22);
      w.push(...ins.white);
      k.push(...ins.ink);
    }
    for (const top of MV) {
      w.push(cy(0.17, 0.22, top.x, lid + 0.23, top.z));
      const ins = insulator(top.x, lid + 0.34, top.z, top.y - lid - 0.34, 5, 0.17);
      w.push(...ins.white);
      k.push(...ins.ink);
    }
    trW.add(w);
    trK.add(k);
  }

  // ---- HV side: from the incoming terminals over a bus support (a lattice post, a crossarm, three insulators)
  // down to the transformer's HV bushings, phase order kept across the run
  const inMid = inTerm[1];
  const sup = v((inMid.x + HV[1].x) / 2, TOP, (inMid.z + HV[1].z) / 2);
  const run = v(HV[1].x - inMid.x, 0, HV[1].z - inMid.z).normalize();
  const across = v(run.z, 0, -run.x); // horizontal, square to the run
  if (across.x < 0) across.negate();
  const supTop = 7.4;
  {
    const w = [], k = [];
    w.push(bx(0.8, 0.3, 0.8, sup.x, TOP + 0.15, sup.z));
    w.push(...column(sup.x, sup.z, TOP + 0.3, supTop - 0.95, 0.45, 1.05));
    const arm = new THREE.Matrix4().makeRotationY(Math.atan2(-across.z, across.x)).setPosition(sup.x, 0, sup.z);
    const ay = supTop - 0.86;
    const a = [bx(2.2, 0.18, 0.3, 0, ay, 0), crease(v(-0.9, ay - 0.09, 0.16), v(0, ay - 0.84, 0.16), 0.07), crease(v(0.9, ay - 0.09, 0.16), v(0, ay - 0.84, 0.16), 0.07)];
    w.push(...a.map((g) => g.applyMatrix4(arm)));
    for (const o of [-0.85, 0, 0.85]) {
      const p = sup.clone().addScaledVector(across, o);
      const ins = insulator(p.x, ay + 0.09, p.z, supTop - ay - 0.09, 5, 0.17);
      w.push(...ins.white);
      k.push(...ins.ink);
    }
    gantW.add(w);
    gantK.add(k);
  }
  const side = (p) => p.clone().sub(sup).dot(across);
  const inOrder = [...inTerm].sort((a, b) => side(a) - side(b));
  const hvOrder = [...HV].sort((a, b) => side(a) - side(b));
  [-1, 0, 1].forEach((s, i) => {
    const t = inOrder[i], h = hvOrder[i];
    const p = sup.clone().addScaledVector(across, s * 0.85);
    const curve = new THREE.CatmullRomCurve3([
      v(t.x, t.y + 0.04, t.z), v(t.x + run.x * 0.5, t.y - 0.25, t.z + run.z * 0.5),
      v(p.x - run.x * 1.2, supTop + 0.0, p.z - run.z * 1.2), v(p.x, supTop + 0.06, p.z),
      v(p.x + run.x * 1.2, supTop - 0.05, p.z + run.z * 1.2), v(h.x - 0.5, h.y + 0.45, h.z), v(h.x, h.y + 0.04, h.z),
    ], false, "centripetal");
    nuclear.add(tube(curve, 0.05, 140));
  });

  // ---- MV side: jumpers from the MV bushings to three cable terminations on a stand beside the tank, their
  // tails joined in a trifurcating boot, one three-core cable down the stand and along the slab to the nuclear
  // breaker's floor gland
  const ms = v(tx1 + 1.2, TOP, T.z); // the stand's post
  {
    const w = [], k = [];
    w.push(bx(0.6, 0.25, 0.6, ms.x, TOP + 0.125, ms.z), bx(0.16, 3.0, 0.16, ms.x, TOP + 0.25 + 1.5, ms.z));
    w.push(bx(0.22, 0.16, 1.7, ms.x, 3.73, ms.z), crease(v(ms.x, 3.65, ms.z - 0.75), v(ms.x, 2.9, ms.z), 0.06), crease(v(ms.x, 3.65, ms.z + 0.75), v(ms.x, 2.9, ms.z), 0.06));
    PHASES.forEach((p) => {
      const ins = insulator(ms.x, 3.81, ms.z + p * 0.55, 0.65, 4, 0.15);
      w.push(...ins.white);
      k.push(...ins.ink);
    });
    w.push(cy(0.11, 0.3, ms.x + 0.2, 2.7, ms.z, 14, 0.13)); // the boot
    k.push(bx(0.1, 0.06, 0.24, ms.x + 0.12, 1.8, ms.z), bx(0.1, 0.06, 0.24, ms.x + 0.12, 1.0, ms.z)); // cable cleats
    gantW.add(w);
    gantK.add(k);
  }
  PHASES.forEach((p, i) => {
    const m = MV[i], e = v(ms.x, 4.48, ms.z + p * 0.55);
    nuclear.add(tube(new THREE.CubicBezierCurve3(v(m.x, m.y + 0.04, m.z), v(m.x + 0.6, m.y + 0.1, m.z), v(e.x - 0.6, e.y + 0.2, e.z), v(e.x, e.y + 0.02, e.z)), 0.05, 30));
    nuclear.add(tube(new THREE.CubicBezierCurve3(v(ms.x, 3.62, e.z), v(ms.x, 3.2, e.z), v(ms.x + 0.2, 3.2, ms.z + p * 0.1), v(ms.x + 0.2, 2.85, ms.z + p * 0.05)), 0.04, 16));
  });
  const gx = G.nuclear;
  nuclear.add(tube(laid([v(ms.x + 0.2, 2.55, ms.z), v(ms.x + 0.2, lay, ms.z), v(ms.x + 0.2, lay, gx.z - 1.6), v(gx.x, lay, gx.z - 0.9), v(gx.x, lay, gx.z)], 0.4), 0.08, 120));

  // ---- the local generators' cables: from their bays at the slab's left edge, under the fence line, along the
  // slab and in through the cabinet's left wall to their floor glands
  const tb = S.bays.turbine, sb = S.bays.solar;
  const wallX = S.breakers.x - 0.85; // a little outside the cabinet's left wall
  const gt = G.turbine, gs = G.solar;
  const turbineRoute = laid([v(tb.x, TOP, tb.z), v(tb.x + 0.4, lay, tb.z), v(tb.x + 1.2, lay, tb.z), v(tb.x + 1.6, lay, 1.5), v(wallX - 0.4, lay, 1.5), v(wallX, lay, gt.z), v(gt.x, lay, gt.z)], 0.5);
  turbine.add(tube(turbineRoute, 0.07, 220));
  solar.add(tube(laid([v(sb.x, TOP, sb.z), v(sb.x + 0.4, lay, sb.z), v(wallX - 0.6, lay, sb.z), v(wallX, lay, gs.z), v(gs.x, lay, gs.z)], 0.5), 0.07, 220));
  // Route markers where each cable comes onto the slab
  for (const z of [tb.z, sb.z]) gantK.add(bx(0.08, 0.5, 0.08, min.x + 0.5, TOP + 0.25, z - 0.35));

  // ---- the outgoing gantry, beam along z, terminals at (x, outTerminal, PHASES)
  const OG = S.outGantry;
  gantry(gantW, gantK, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(OG.x, 0, OG.z), { half: 2.3, posts: PHASES });

  // ---- the s08 run: from the MV busbar's three roof bushings on the breakers' cabinet (S.busbarOut) to the
  // outgoing terminals: three of one curve, their spacing easing from the bushings' to the terminals' (phase
  // order kept)
  const term = PHASES.map((p) => v(OG.x, S.outTerminal, p));
  const OUT = S.busbarOut;
  // [along (0 bushing → 1 terminal, in plan), height, blend of the phase spacing]
  const shape = [[0, OUT[1].y, 0], [0, OUT[1].y + 1.1, 0], [0.12, 5.6, 0.15], [0.5, 7.6, 0.5], [0.85, 8.75, 0.88], [1, S.outTerminal + 0.02, 1]];
  const cleanCurve = (i) => {
    const a = OUT[1], b = term[1];
    const da = OUT[i].clone().sub(a), db = term[i].clone().sub(b);
    const pts = shape.map(([u, y, f]) => v(a.x + (b.x - a.x) * u, y, a.z + (b.z - a.z) * u).add(da.clone().lerp(db, f).setY(0)));
    pts[0].y += 0.02;
    return new THREE.CatmullRomCurve3(pts, false, "centripetal");
  };
  const clean = mesh(joinGeometries(PHASES.map((_, i) => tube(cleanCurve(i), 0.06, 160, 8))), WHITE, INSIDE);

  // ---- a few cabinets, as in the reference: a double-door control cabinet and a relay cabinet by the
  // outgoing gantry, a marshalling box on legs by the incoming one
  cabinet(cabW, cabK, { x: -1.5, z: -5.6, w: 1.8, h: 1.9, d: 0.8, doors: 2 });
  cabinet(cabW, cabK, { x: 1.6, z: -5.8, w: 0.9, h: 1.5, d: 0.6, doors: 1 });
  cabinet(cabW, cabK, { x: -9.4, z: -6.5, w: 1.0, h: 1.0, d: 0.55, doors: 1, legs: 0.7 });

  // ---- assemble and bake: nothing here moves (the conductors keep their own tags, for the role lens and focus)
  const still = [slab, gantW, gantK, trW, trK, cabW, cabK, turbine, solar, nuclear].map((b) => b.out()).filter(Boolean);
  group.add(...still, clean);
  bake(group);

  // The name, on the transformer lid's front edge: the middle of the compound
  const name = leader("substation", ["substation", "all"]);
  name.position.set(T.x - 0.4, lid + 0.12, tz1 + 0.09);
  group.find("substation:transformer").add(name);

  const points = {
    substation: v(T.x, lid + 0.6, T.z),
    conductors: cleanCurve(1).getPoint(0.5),
  };

  // No state of its own: the conductors always show, the regulator kiosk's plan is regulator.js
  function apply() {}

  // The turbine cable's centreline, for the pulse that rides it (src/engine/line.js)
  return { group, points, apply, routes: { turbine: turbineRoute.getSpacedPoints(80) } };
}
