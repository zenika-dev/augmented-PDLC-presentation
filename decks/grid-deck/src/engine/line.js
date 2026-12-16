// The one outgoing line (docs/model.md: Line, Line losses, Transformer, Pulse): four round poles with a braced
// crossarm and three pin insulators, exactly three conductors hung as catenaries from the substation's outgoing
// gantry to the pad-mounted transformer's three MV bushings, the transformer itself (pad, tank, fins, bushings,
// conservator), and the energy that runs on them: the overload glow, the s05 sparks, the s16 queue, the pulse.
// Built in world coordinates from LAYOUT; the group stays at the origin.
//
// State: sag (0–1) deepens every span and swells the glow sleeve round the conductors; sparks (0–1) shows three
// spark clusters on one span (they crackle in tick: forked arcs, thrown chips); queue (0–1) shows the waiting
// pulses on the last span; pulse (-1 hidden, 0–1) places the one bead along its path, turbine → substation → line
// → street.
// The sagging parts are built twice (normal and overloaded) with one topology and blended in place: apply()
// writes vertex positions, it never builds a geometry.
import * as THREE from "three";
import { at, crease, joinGeometries, seeded, bake, WHITE, INK } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, PHASES, v } from "../layout.js";

const L = LAYOUT;
const UP = new THREE.Vector3(0, 1, 0);
// Label groups: the id and "all". The family group "line" is the Line's own id, so the other names of the family
// (losses, pulse, transformer) stay out of it: data-labels="line" shows the Line alone, as the boards ask
const GROUPS = (id) => (id === "line" ? ["line", "all"] : [id, "all"]);

// Tags: the part's own name plus its family; conductors carry conductor + conductor:line (the role lens)
const T = {
  pole: ["line", "pole"],
  arm: ["line", "crossarm"],
  insulator: ["line", "insulator"],
  hardware: ["line", "hardware"],
  conductor: ["line", "conductor", "conductor:line"],
  glow: ["line", "losses", "glow"],
  spark: ["line", "spark"],
  queue: ["line", "queue", "lit"],
  pulse: ["pulse", "lit"],
  transformer: ["transformer"],
  bushing: ["transformer", "bushing"],
};

// ---------- dimensions (symbolic metres) ----------
const POLE_R = 0.22;
const POLE_TOP = L.line.arm + 0.5; // 9.5
const ARM = { w: 0.2, h: 0.2, len: 3.0, dx: -(POLE_R + 0.1) }; // the arm sits on the pole's substation side
const INS_H = 0.42; // pin insulator, foot to wire groove
const COND_R = 0.07;
const GLOW_R = [0.05, 0.17]; // inside the conductor (hidden) → swollen at full overload
const SAMPLES = 48; // segments per span: about 10 px each at the closest shot (s05, 22 units away)
const RADIAL = 8;

// Transformer (pad-mounted, LAYOUT.transformer.at): tank x ±0.9, z ±1.0, cover at 2.6; MV bushings on the cover
// ending at inMV's height; LV bushings out of the +x wall ending at outLV
const TR = L.transformer.at;
const TANK = { x0: TR.x - 0.9, x1: TR.x + 0.9, z0: TR.z - 1.0, z1: TR.z + 1.0, y0: 0.35, y1: 2.6 };
const MV_Z = [-0.55, 0, 0.55];

// ---------- attach points: where each conductor rests ----------
// Gantry terminals: x/y of LAYOUT.line.from, z = PHASES. Poles: the outer phases on the crossarm's insulators,
// the middle phase on the pole-top insulator. Transformer: its three MV bushing tips (the middle one is inMV)
const armTop = L.line.arm + ARM.h / 2;
const rests = [
  PHASES.map((z) => v(L.line.from.x, L.line.from.y, z)),
  ...L.line.poles.map((p) => PHASES.map((z, k) => (k === 1 ? v(p.x, POLE_TOP + 0.08 + INS_H, p.z) : v(p.x + ARM.dx, armTop + INS_H, p.z + z)))),
  MV_Z.map((z) => v(L.transformer.inMV.x, L.transformer.inMV.y, L.transformer.inMV.z + z)),
];
// Spans: chord ends and sag depth, normal (subject-line.jpg, about 6 % of the span) and overloaded
const spans = [];
for (let i = 0; i < rests.length - 1; i++) {
  const last = i === rests.length - 2;
  for (let k = 0; k < 3; k++) {
    const a = rests[i][k], b = rests[i + 1][k];
    const run = Math.hypot(b.x - a.x, b.z - a.z);
    spans.push({ i, k, a, b, sag: last ? [0.2, 0.6] : [0.06 * run, 0.17 * run] });
  }
}
const spanOf = (i, k) => spans.find((s) => s.i === i && s.k === k);

// A point on a span at t (0–1) for a sag depth s: the chord minus a parabola, vertical (a catenary at this scale)
const onSpan = (span, t, s, out = new THREE.Vector3()) => out.copy(span.a).lerp(span.b, t).setY(span.a.y + (span.b.y - span.a.y) * t - 4 * s * t * (1 - t));
const sagAt = (span, k) => span.sag[0] + (span.sag[1] - span.sag[0]) * k;
const spanPoints = (span, s) => Array.from({ length: SAMPLES + 1 }, (_, j) => onSpan(span, j / SAMPLES, s));

// ---------- a tube with a fixed frame, so two shapes of one wire share one topology ----------
function tube(pts, r, out) {
  const base = out.pos.length / 3;
  const n = pts.length;
  const t = new THREE.Vector3(), s = new THREE.Vector3(), u = new THREE.Vector3(), d = new THREE.Vector3();
  const tangents = [];
  for (let i = 0; i < n; i++) {
    t.subVectors(pts[Math.min(i + 1, n - 1)], pts[Math.max(i - 1, 0)]).normalize();
    tangents.push(t.clone());
    s.crossVectors(t, UP);
    if (s.lengthSq() < 1e-6) s.set(0, 0, 1);
    s.normalize();
    u.crossVectors(s, t);
    for (let j = 0; j < RADIAL; j++) {
      const a = (j / RADIAL) * Math.PI * 2;
      d.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(s, Math.sin(a));
      out.pos.push(pts[i].x + r * d.x, pts[i].y + r * d.y, pts[i].z + r * d.z);
      out.nor.push(d.x, d.y, d.z);
    }
  }
  for (let i = 0; i < n - 1; i++)
    for (let j = 0; j < RADIAL; j++) {
      const a = base + i * RADIAL + j, b = base + i * RADIAL + ((j + 1) % RADIAL);
      out.idx.push(a, b, a + RADIAL, b, b + RADIAL, a + RADIAL);
    }
  // End caps (the glow sleeve's ends show at the insulators)
  [0, n - 1].forEach((i) => {
    const sign = i === 0 ? -1 : 1;
    const nt = tangents[i].clone().multiplyScalar(sign);
    const c = out.pos.length / 3;
    out.pos.push(pts[i].x, pts[i].y, pts[i].z);
    out.nor.push(nt.x, nt.y, nt.z);
    for (let j = 0; j < RADIAL; j++) {
      const q = (base + i * RADIAL + j) * 3;
      out.pos.push(out.pos[q], out.pos[q + 1], out.pos[q + 2]);
      out.nor.push(nt.x, nt.y, nt.z);
    }
    for (let j = 0; j < RADIAL; j++) {
      const a = c + 1 + j, b = c + 1 + ((j + 1) % RADIAL);
      if (sign > 0) out.idx.push(c, a, b);
      else out.idx.push(c, b, a);
    }
  });
}

// A mesh whose vertices blend between two shapes of one topology (k = 0 normal, 1 overloaded)
function blended(shapes, tags, { index = null } = {}) {
  const [p0, p1] = shapes.map((sh) => new Float32Array(sh.pos));
  const [n0, n1] = shapes.map((sh) => new Float32Array(sh.nor));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(p0.slice(), 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(n0.slice(), 3));
  if (index) geo.setIndex(index);
  // Culling volume covering both shapes
  const box = new THREE.Box3().setFromArray(p0).union(new THREE.Box3().setFromArray(p1));
  geo.boundingBox = box;
  geo.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
  const m = mesh(geo, WHITE, tags);
  let last = 0;
  m.userData.blend = (k) => {
    if (k === last) return;
    last = k;
    const P = geo.attributes.position.array, N = geo.attributes.normal.array;
    for (let i = 0; i < P.length; i++) {
      P[i] = p0[i] + (p1[i] - p0[i]) * k;
      N[i] = n0[i] + (n1[i] - n0[i]) * k;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.normal.needsUpdate = true;
  };
  return m;
}

// A porcelain insulator's profile (r, y) from its foot to its crown: a neck, sheds, a grooved crown
function insulatorProfile(h, body, shed, sheds) {
  const p = [[0, 0], [body * 0.8, 0], [body * 0.8, h * 0.1]];
  for (let i = 0; i < sheds; i++) {
    const y = h * (0.18 + (0.55 * i) / Math.max(1, sheds - 1));
    p.push([body, y - h * 0.04], [shed, y], [shed * 0.92, y + h * 0.05], [body, y + h * 0.09]);
  }
  p.push([body, h * 0.84], [body * 1.1, h * 0.86], [body * 0.75, h * 0.9], [body * 0.75, h * 0.95], [body * 0.95, h * 0.97], [body * 0.7, h], [0, h]);
  return p.map(([r, y]) => new THREE.Vector2(r, y));
}
const lathe = (profile, seg = 16) => new THREE.LatheGeometry(profile, seg);

export function buildLine({ routes = {} } = {}) {
  const group = new THREE.Group();
  const add = (m) => (group.add(m), m);
  const geo = (g, tags, color = WHITE) => mesh(g, color, tags);

  // ---------- poles, crossarms, braces, insulators ----------
  const poleGeo = lathe([[0, 0], [POLE_R * 0.95, 0], [POLE_R, 0.04], [POLE_R, POLE_TOP - 0.05], [POLE_R * 0.9, POLE_TOP], [0, POLE_TOP]].map(([r, y]) => new THREE.Vector2(r, y)), 20);
  const pinIns = insulatorProfile(INS_H, 0.07, 0.15, 2);
  const topIns = insulatorProfile(INS_H, 0.08, 0.17, 3);
  const poleGeos = [], armGeos = [], insGeos = [], hwGeos = [];
  L.line.poles.forEach((p, n) => {
    poleGeos.push(poleGeo.clone().translate(p.x, 0, p.z));
    // A pole cap and a blank tag plate (no lettering) at eye height, on the audience's side
    poleGeos.push(new THREE.CylinderGeometry(POLE_R * 0.7, POLE_R * 0.9, 0.08, 16).translate(p.x, POLE_TOP + 0.04, p.z));
    hwGeos.push(new THREE.BoxGeometry(0.28, 0.2, 0.03).translate(p.x, 2.4, p.z + POLE_R + 0.01));
    // Crossarm across the line (along z), bolted to the pole's substation side, with end caps
    const ax = p.x + ARM.dx;
    armGeos.push(new THREE.BoxGeometry(ARM.w, ARM.h, ARM.len).translate(ax, L.line.arm, p.z));
    [-1, 1].forEach((sd) => armGeos.push(new THREE.BoxGeometry(ARM.w + 0.03, ARM.h + 0.03, 0.04).translate(ax, L.line.arm, p.z + sd * (ARM.len / 2 - 0.02))));
    // Two braces in a V from the pole to the arm's underside, with their bolts
    const foot = v(p.x - POLE_R * 0.7, L.line.arm - 1.05, p.z);
    [-1, 1].forEach((sd) => {
      const top = v(ax, L.line.arm - ARM.h / 2 - 0.02, p.z + sd * 0.95);
      armGeos.push(crease(foot.clone().setZ(p.z + sd * 0.05), top, 0.08, 0.04));
      hwGeos.push(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 8).rotateZ(Math.PI / 2).translate(ax - ARM.w / 2 - 0.02, L.line.arm, p.z + sd * 0.95));
    });
    // The arm's through-bolt and the braces' bolt
    hwGeos.push(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 10).rotateZ(Math.PI / 2).translate(ax - ARM.w / 2 - 0.025, L.line.arm, p.z));
    hwGeos.push(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 10).rotateZ(Math.PI / 2).translate(foot.x - 0.04, foot.y, p.z));
    // Insulators: outer phases on the arm (a steel pin under each), middle phase on the pole top
    PHASES.forEach((z, k) => {
      if (k === 1) {
        hwGeos.push(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 8).translate(p.x, POLE_TOP + 0.08 + 0.02, p.z));
        insGeos.push(lathe(topIns).translate(p.x, POLE_TOP + 0.08, p.z));
      } else {
        hwGeos.push(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8).translate(ax, armTop + 0.03, p.z + z));
        insGeos.push(lathe(pinIns).translate(ax, armTop, p.z + z));
      }
    });
    // Tie wires: a short wrap where each conductor sits in its insulator's groove
    rests[n + 1].forEach((r) => hwGeos.push(new THREE.TorusGeometry(0.09, 0.022, 6, 14).rotateY(Math.PI / 2).translate(r.x, r.y - 0.03, r.z)));
  });
  poleGeo.dispose();
  add(geo(joinGeometries(poleGeos), T.pole));
  add(geo(joinGeometries(armGeos), T.arm));
  add(geo(joinGeometries(insGeos), T.insulator));
  add(geo(joinGeometries(hwGeos), T.hardware, INK));

  // ---------- the pad-mounted transformer ----------
  const tr = [], trInk = [], bush = [];
  // Pad and its plinth step
  tr.push(new THREE.BoxGeometry(3.4, 0.25, 3.0).translate(TR.x, 0.125, TR.z));
  tr.push(new THREE.BoxGeometry(2.3, 0.1, 2.4).translate(TR.x, 0.3, TR.z));
  // Tank, its base skid and the cover with its lip
  const tw = TANK.x1 - TANK.x0, td = TANK.z1 - TANK.z0, th = TANK.y1 - TANK.y0;
  tr.push(new THREE.BoxGeometry(tw, th, td).translate(TR.x, TANK.y0 + th / 2, TR.z));
  tr.push(new THREE.BoxGeometry(tw + 0.12, 0.12, td + 0.12).translate(TR.x, TANK.y0 + 0.06, TR.z));
  tr.push(new THREE.BoxGeometry(tw + 0.16, 0.1, td + 0.16).translate(TR.x, TANK.y1 + 0.05, TR.z));
  // Lifting lugs at the cover's corners
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => tr.push(new THREE.BoxGeometry(0.16, 0.14, 0.05).translate(TR.x + sx * (tw / 2 - 0.1), TANK.y1 + 0.17, TR.z + sz * (td / 2 + 0.02))));
  // Radiator fins on the audience's face (+z) and on the line's face (-x), with their header pipes
  const finH = 1.5, finY = TANK.y0 + 0.35 + finH / 2;
  for (let i = 0; i < 8; i++) tr.push(new THREE.BoxGeometry(0.05, finH, 0.34).translate(TANK.x0 + 0.3 + i * 0.17, finY, TANK.z1 + 0.17));
  for (let i = 0; i < 7; i++) tr.push(new THREE.BoxGeometry(0.34, finH, 0.05).translate(TANK.x0 - 0.17, finY, TANK.z0 + 0.4 + i * 0.2));
  [finY - finH / 2 + 0.08, finY + finH / 2 - 0.08].forEach((y) => {
    tr.push(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 10).rotateZ(Math.PI / 2).translate(TANK.x0 + 0.9, y, TANK.z1 + 0.06));
    tr.push(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 10).rotateX(Math.PI / 2).translate(TANK.x0 - 0.06, y, TANK.z0 + 1.0));
  });
  // Conservator: a horizontal drum on two saddles at the cover's back edge, its pipe and relay down to the cover
  const cons = { x: TANK.x1 - 0.32, y: TANK.y1 + 0.55, r: 0.26, len: 1.6 };
  tr.push(new THREE.CylinderGeometry(cons.r, cons.r, cons.len, 20).rotateX(Math.PI / 2).translate(cons.x, cons.y, TR.z));
  [-1, 1].forEach((sd) => {
    tr.push(new THREE.CylinderGeometry(cons.r + 0.03, cons.r + 0.03, 0.05, 20).rotateX(Math.PI / 2).translate(cons.x, cons.y, TR.z + sd * (cons.len / 2 + 0.02)));
    tr.push(new THREE.BoxGeometry(0.1, cons.y - TANK.y1 - 0.1, 0.1).translate(cons.x, (cons.y + TANK.y1) / 2, TR.z + sd * 0.55));
  });
  tr.push(new THREE.CylinderGeometry(0.05, 0.05, cons.y - TANK.y1, 8).translate(cons.x, (cons.y + TANK.y1) / 2, TR.z - 0.2));
  tr.push(new THREE.BoxGeometry(0.14, 0.1, 0.1).translate(cons.x, TANK.y1 + 0.2, TR.z - 0.2));
  // Blank nameplate (two ruled lines, no lettering) on the +x wall, a drain valve and handwheel, an earth lug
  tr.push(new THREE.BoxGeometry(0.03, 0.4, 0.62).translate(TANK.x1 + 0.015, 1.1, TR.z - 0.3));
  trInk.push(crease(v(TANK.x1 + 0.035, 1.18, TR.z - 0.52), v(TANK.x1 + 0.035, 1.18, TR.z - 0.08), 0.025));
  trInk.push(crease(v(TANK.x1 + 0.035, 1.02, TR.z - 0.52), v(TANK.x1 + 0.035, 1.02, TR.z - 0.2), 0.025));
  tr.push(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 10).rotateX(Math.PI / 2).translate(TANK.x1 - 0.12, 0.6, TANK.z1 + 0.1));
  trInk.push(new THREE.TorusGeometry(0.1, 0.02, 6, 16).translate(TANK.x1 - 0.12, 0.6, TANK.z1 + 0.21));
  trInk.push(new THREE.BoxGeometry(0.12, 0.06, 0.04).translate(TANK.x0 + 0.12, 0.55, TANK.z1 + 0.02));
  // MV bushings on the cover, their tips at inMV's height (the line lands there)
  const mvH = L.transformer.inMV.y - (TANK.y1 + 0.1);
  const mvProfile = insulatorProfile(mvH, 0.07, 0.15, 3);
  MV_Z.forEach((z) => {
    bush.push(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 14).translate(L.transformer.inMV.x, TANK.y1 + 0.12, TR.z + z));
    bush.push(lathe(mvProfile).translate(L.transformer.inMV.x, TANK.y1 + 0.1, TR.z + z));
  });
  // LV bushings out of the +x wall (three phases and the neutral), the last one ending at outLV
  const lv = L.transformer.outLV;
  const lvProfile = insulatorProfile(lv.x - TANK.x1, 0.05, 0.1, 2);
  [lv.z - 1.5, lv.z - 1.0, lv.z - 0.5, lv.z].forEach((z) => {
    bush.push(lathe(lvProfile, 12).rotateZ(-Math.PI / 2).translate(TANK.x1, lv.y, z));
    bush.push(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 12).rotateZ(Math.PI / 2).translate(TANK.x1 + 0.02, lv.y, z));
  });
  const tank = add(geo(joinGeometries(tr), T.transformer));
  add(geo(joinGeometries(bush), T.bushing));
  add(geo(joinGeometries(trInk), T.transformer, INK));
  tank.add(at(leader("transformer", GROUPS("transformer")), TR.x - 0.2, 1.9, TANK.z1 + 0.34));

  // What does not move, baked: one mesh per look and tags. The live parts below are added after
  bake(group);

  // ---------- conductors and the glow, normal and overloaded ----------
  const shape = (r, k) => {
    const out = { pos: [], nor: [], idx: [] };
    spans.forEach((sp) => tube(spanPoints(sp, sp.sag[k]), r, out));
    return out;
  };
  const c0 = shape(COND_R, 0), c1 = shape(COND_R, 1);
  const conductors = add(blended([c0, c1], T.conductor, { index: c0.idx }));
  const g0 = shape(GLOW_R[0], 0), g1 = shape(GLOW_R[1], 1);
  const glow = add(blended([g0, g1], T.glow, { index: g0.idx }));
  const lineLead = leader("line", GROUPS("line"));
  conductors.add(lineLead);
  const lossLead = leader("losses", GROUPS("losses"));
  glow.add(lossLead);
  // The line's name again on the first span, for the stop that shows its losses (s15) and not the span the
  // first name sits on; in no "all" view, so the line never carries its name twice
  const reviewLead = leader("review", ["review"]);
  conductors.add(reviewLead);
  const LINE_AT = [spanOf(3, 2), 0.7]; // the front conductor of the span before the last pole
  const LOSS_AT = [spanOf(1, 2), 0.5]; // the front conductor of the second span
  const REVIEW_AT = [spanOf(0, 2), 0.62]; // the front conductor of the first span (s15)

  // ---------- the queue: pulses waiting on the last span, nearest the transformer first ----------
  const QUEUE_PER = 7;
  const QUEUE_N = QUEUE_PER * 3;
  const bead = new THREE.CapsuleGeometry(0.13, 0.2, 3, 10);
  const flatBead = bead.toNonIndexed();
  const perBead = flatBead.attributes.position.count;
  flatBead.dispose();
  const queueShape = (k) => {
    const geos = [];
    const q = new THREE.Quaternion(), m = new THREE.Matrix4(), p = new THREE.Vector3(), p2 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    for (let j = 0; j < QUEUE_PER; j++)
      for (let ph = 0; ph < 3; ph++) {
        const sp = spanOf(rests.length - 2, ph);
        const t = 0.92 - j * (0.07 + j * 0.005) - ph * 0.02;
        onSpan(sp, t, sp.sag[k], p);
        onSpan(sp, t + 0.01, sp.sag[k], p2);
        q.setFromUnitVectors(UP, p2.sub(p).normalize());
        geos.push(bead.clone().applyMatrix4(m.compose(p, q, one)));
      }
    const g = joinGeometries(geos);
    const out = { pos: g.attributes.position.array, nor: g.attributes.normal.array };
    g.dispose();
    return out;
  };
  const queue = add(blended([queueShape(0), queueShape(1)], T.queue));
  bead.dispose();

  // ---------- sparks: three clusters crackling on the span before the last pole ----------
  // Each cluster: a few forked arcs out from the wire round a small flash (four shapes built once, one shown per
  // burst, turned about the wire), and chips thrown out that fall below the wire, shrinking as they go
  const rnd = seeded(5);
  const SPARK_AT = [[spanOf(3, 1), 0.6], [spanOf(3, 0), 0.78], [spanOf(3, 1), 0.9]];
  const SHAPES = 4;
  const CHIPS = 8;
  // A jagged bolt from p along d: n segments, each kinked across its way, thinning out; forks branch off it
  const bolt = (parts, p, d, len, n, w, forks) => {
    const side = new THREE.Vector3().crossVectors(d, Math.abs(d.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(d, side);
    let a = p.clone();
    for (let i = 1; i <= n; i++) {
      const b = p.clone().addScaledVector(d, (len * i) / n);
      if (i < n) b.addScaledVector(side, (rnd() - 0.5) * 0.16).addScaledVector(up, (rnd() - 0.5) * 0.16);
      // Each segment runs a hair past its ends, so the kinks close
      const k = b.clone().sub(a).multiplyScalar(0.06);
      parts.push(crease(a.clone().sub(k), b.clone().add(k), w * (1 - (0.45 * i) / n)));
      if (forks > 0 && i === Math.max(1, Math.floor(n / 2))) {
        const f = d.clone().addScaledVector(side, (rnd() < 0.5 ? -1 : 1) * (0.6 + rnd() * 0.5)).normalize();
        bolt(parts, b, f, len * (0.35 + rnd() * 0.2), Math.max(2, n - 2), w * 0.7, forks - 1);
      }
      a = b;
    }
  };
  const sparks = SPARK_AT.map(() => {
    const cluster = add(new THREE.Group());
    cluster.visible = false;
    const shapes = Array.from({ length: SHAPES }, () => {
      const parts = [new THREE.OctahedronGeometry(0.07, 0)];
      // The flash: short rays all round
      for (let i = 0; i < 6; i++) {
        const d = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize();
        parts.push(crease(d.clone().multiplyScalar(0.04), d.clone().multiplyScalar(0.16 + rnd() * 0.1), 0.03));
      }
      // Three or four arcs fanned round the wire in the plane the audience sees (the wire runs along x, the
      // camera looks along z): out of that plane they would foreshorten into strokes
      const arcs = 3 + Math.floor(rnd() * 2);
      for (let i = 0; i < arcs; i++) {
        const a = ((i + 0.2 + rnd() * 0.6) / arcs) * Math.PI * 2;
        const d = v(Math.cos(a), Math.sin(a), 0.5 * (rnd() - 0.5)).normalize();
        bolt(parts, d.clone().multiplyScalar(0.06), d, 0.6 + rnd() * 0.4, 4 + Math.floor(rnd() * 2), 0.085, 1 + Math.floor(rnd() * 2));
      }
      const m = geo(joinGeometries(parts), T.spark);
      m.visible = false;
      cluster.add(m);
      return m;
    });
    const chips = Array.from({ length: CHIPS }, () => {
      const m = geo(new THREE.OctahedronGeometry(0.06, 0), T.spark);
      m.visible = false;
      cluster.add(m);
      // Thrown out across the wire and up a little: velocity (m/s), life (s)
      const a = rnd() * Math.PI * 2;
      const speed = 1.6 + rnd() * 2.2;
      return { m, vel: v(Math.cos(a), 0.5 + Math.abs(Math.sin(a)), 0.4 * (rnd() - 0.5)).normalize().multiplyScalar(speed), life: 0.45 + rnd() * 0.35 };
    });
    return { cluster, shapes, chips, shape: 0, t: 0, next: 0, flash: 0 };
  });
  const GRAVITY = 9.8;
  // A cluster's look at time t after its burst (shape shown while the flash lasts, chips in flight)
  const pose = (c, t) => {
    const on = t < c.flash && !(t > c.flash * 0.45 && t < c.flash * 0.6); // a double crack
    c.shapes.forEach((m, i) => (m.visible = on && i === c.shape));
    c.chips.forEach((ch) => {
      const k = t / ch.life;
      ch.m.visible = k > 0 && k < 1;
      if (!ch.m.visible) return;
      ch.m.position.copy(ch.vel).multiplyScalar(t).y -= 0.5 * GRAVITY * t * t;
      ch.m.scale.setScalar(Math.max(1e-3, 1 - k));
    });
  };
  // At rest (reduced motion, print, the checks' shots): each cluster caught mid-crack, in its own shape
  let crackling = false;
  const still = () =>
    sparks.forEach((c, i) => {
      c.t = 0;
      c.next = 0.3 * i; // the first bursts out of step
      c.shape = i % SHAPES;
      c.flash = 0.5;
      c.shapes[c.shape].rotation.x = 0;
      pose(c, 0.12 + i * 0.04);
    });
  still();

  // ---------- the pulse and its path: turbine → its cable → its breaker → the MV busbar → the outgoing
  // gantry → the middle conductor → the transformer → its LV side → the first LV pole → the meter house ----------
  const lift = (p, h = 0.35) => p.clone().setY(p.y + h); // ground points: the bead rides just above
  // The turbine's power reaches the MV busbar through its own breaker, never through the HV/MV transformer
  // It rides the cables themselves (their centrelines, from the modules that lay them), so it sits on them
  const path = routes.turbine?.length ? routes.turbine.map((p) => p.clone()) : [L.turbine.at, L.turbine.cableTo, L.substation.glands.turbine].map((p) => lift(p));
  path.push(L.substation.conductors.from.clone(), L.substation.conductors.to.clone());
  for (let i = 0; i < rests.length - 1; i++) spanPoints(spanOf(i, 1), spanOf(i, 1).sag[0]).slice(1).forEach((p) => path.push(p));
  const house = L.street.houses[L.street.meterHouse];
  path.push(L.transformer.outLV.clone(), v(L.street.lvPoles[0].x, L.street.lvHeight - 0.4, L.street.lvPoles[0].z), lift(house, 2.2));
  const cum = [0];
  for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + path[i].distanceTo(path[i - 1]));
  const total = cum[cum.length - 1];
  const along = (u, out) => {
    const d = Math.min(1, Math.max(0, u)) * total;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    const f = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return out.copy(path[i - 1]).lerp(path[i], f);
  };
  // The bead breathes and a ring pings out round the conductor it rides (tick); the name hangs from the holder,
  // so it stays still
  const pulse = add(new THREE.Group());
  pulse.visible = false;
  const ball = geo(new THREE.SphereGeometry(0.32, 24, 16), T.pulse);
  const ping = geo(new THREE.TorusGeometry(0.36, 0.035, 6, 40), T.pulse);
  ping.visible = false;
  pulse.add(ball, ping, at(leader("pulse", GROUPS("pulse")), 0, 0.3, 0));
  const BREATH = 1.2; // seconds a breath
  const PING = 1.6; // seconds a ping, out to 2.2 times the ring's size
  let glowT = 0;
  const tangent = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const Z = new THREE.Vector3(0, 0, 1);

  // ---------- anchors (live: apply() moves them in place) ----------
  const points = {
    line: new THREE.Vector3(),
    losses: new THREE.Vector3(),
    transformer: v(TR.x, 1.6, TANK.z1),
    pulse: new THREE.Vector3(),
  };

  let sagNow = -1;
  function apply(state = {}) {
    const sag = Math.min(1, Math.max(0, state.sag ?? 0));
    if (sag !== sagNow) {
      sagNow = sag;
      conductors.userData.blend(sag);
      glow.userData.blend(sag);
      queue.userData.blend(sag);
      onSpan(LINE_AT[0], LINE_AT[1], sagAt(LINE_AT[0], sag), points.line);
      lineLead.position.copy(points.line).y += COND_R;
      onSpan(LOSS_AT[0], LOSS_AT[1], sagAt(LOSS_AT[0], sag), points.losses);
      lossLead.position.copy(points.losses).y += GLOW_R[0] + (GLOW_R[1] - GLOW_R[0]) * sag;
      onSpan(REVIEW_AT[0], REVIEW_AT[1], sagAt(REVIEW_AT[0], sag), reviewLead.position).y += COND_R;
      SPARK_AT.forEach(([sp, t], i) => onSpan(sp, t, sagAt(sp, sag), sparks[i].cluster.position));
    }
    glow.visible = sag > 0.04;

    const sp = Math.min(1, Math.max(0, state.sparks ?? 0));
    sparks.forEach((c) => {
      c.cluster.visible = sp > 0.02;
      c.cluster.scale.setScalar(Math.max(1e-3, sp));
    });

    const q = Math.round(Math.min(1, Math.max(0, state.queue ?? 0)) * QUEUE_N);
    queue.visible = q > 0;
    queue.geometry.setDrawRange(0, q * perBead);

    const u = state.pulse ?? -1;
    pulse.visible = u >= 0;
    along(u, pulse.position);
    points.pulse.copy(pulse.position);
    // The ring lies round the path where the bead is
    along(Math.min(1, u + 0.002), ahead);
    tangent.copy(ahead).sub(along(Math.max(0, u - 0.002), new THREE.Vector3()));
    if (tangent.lengthSq() > 1e-8) ping.quaternion.setFromUnitVectors(Z, tangent.normalize());
    return points;
  }

  // The sparks crackle: each cluster bursts, its chips fly and fall, then a quiet gap; the clusters out of step
  function tick(dt, state = {}) {
    let moving = false;
    if (pulse.visible) {
      moving = true;
      glowT += dt;
      ball.scale.setScalar(1 + 0.12 * (1 - Math.cos((2 * Math.PI * glowT) / BREATH)));
      const k = (glowT % PING) / PING;
      ping.visible = true;
      ping.scale.setScalar(1 + 1.2 * k * (2 - k));
    } else if (ping.visible) {
      ping.visible = false;
      ball.scale.setScalar(1);
    }
    if (state.sparks > 0.02) {
      moving = crackling = true;
      sparks.forEach((c) => {
        c.t += dt;
        if (c.t >= c.next) {
          c.t = 0;
          c.shape = (c.shape + 1 + Math.floor(Math.random() * (SHAPES - 1))) % SHAPES;
          c.shapes[c.shape].rotation.z = Math.random() * Math.PI * 2;
          c.flash = 0.08 + Math.random() * 0.08;
          c.next = 0.55 + Math.random() * 0.75;
        }
        pose(c, c.t);
      });
    } else if (crackling) {
      crackling = false;
      still();
    }
    return moving;
  }

  apply({});
  return { group, points, apply, tick };
}
