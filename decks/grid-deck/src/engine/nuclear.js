// The nuclear plant at the back edge and its transmission line (docs/model.md: Nuclear plant, Transmission line).
// The plant after subject-nuclear.jpg, at reduced scale: two hyperbolic cooling towers on their V-columns, the
// reactor building (cylinder and dome), a low turbine hall, on a plinth; its switchyard (rail fence, step-up
// transformer, a terminal gantry) sends one three-phase circuit over two lattice pylons into the substation's
// incoming gantry. Built in world coordinates from LAYOUT; the plant rises from the ground with gen.nuclear.
import * as THREE from "three";
import { mesh } from "../../../../framework/scene/parts.js";
import { WHITE, bake, clipY, crease, ring, joinGeometries } from "../../../../framework/scene/kit.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, v } from "../layout.js";

const NUC = ["nuclear", "generator", "generator:nuclear"];
const PYL = ["transmission", "pylon"];
const COND = ["conductor", "conductor:nuclear", "transmission"];

const UP = new THREE.Vector3(0, 1, 0);
const R_COND = 0.045; // conductor radius (world)
const RISE = 20; // how deep the plant sinks when gen.nuclear is 0 (taller than its tallest tower)

const flat = (p, q) => new THREE.Vector3(q.x - p.x, 0, q.z - p.z).normalize();
// Across the line, horizontal: phases spread along it (same side on every structure)
const across = (d) => new THREE.Vector3(d.z, 0, -d.x);

// A geometry placed: rotated by quaternion q (optional), then moved to p
function put(geo, p, q) {
  if (q) geo.applyQuaternion(q);
  return geo.translate(p.x, p.y, p.z);
}

// An upright box in a frame turned to face direction d (its depth along d)
function boxAt(w, h, dep, p, q) {
  return put(new THREE.BoxGeometry(w, h, dep), p, q);
}

// An insulator string from p to q: a core rod and a stack of discs across it
function insulator(p, q, discs = 7, r = 0.17) {
  const dir = q.clone().sub(p);
  const len = dir.length();
  dir.normalize();
  const rot = new THREE.Quaternion().setFromUnitVectors(UP, dir);
  const geos = [crease(p, q, 0.06)];
  for (let i = 0; i < discs; i++) {
    const c = p.clone().addScaledVector(dir, len * (0.1 + (0.8 * (i + 0.5)) / discs));
    geos.push(put(new THREE.CylinderGeometry(r * 0.75, r, 0.07, 10), c, rot));
  }
  return geos;
}

// One conductor between two attachment points, hanging in a parabola (a catenary at this sag)
function catenary(p, q, sag, n = 44) {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    pts.push(p.clone().lerp(q, t).add(new THREE.Vector3(0, -4 * sag * t * (1 - t), 0)));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, R_COND, 6, false);
}

// ---------- the transmission line ----------

// A lattice pylon of one circuit in triangle: a lower crossarm carrying two phases, an upper arm on one side
// carrying the third, a peak above. Returns its geometries and the three phases' attachment points (A, B, C
// in order across the line). far: the variant the distant shots see, one diagonal a face and panel instead of a
// cross, struts only at the arms, arms unlaced: at a few centimetres a pixel the full lattice draws as a dark mass
const LOW_ARM = 12;
const HIGH_ARM = 15;
const PYLON_FAR = 110; // camera distance (world units) from which the far variant shows
function pylon(base, d, top, far = false) {
  const a = across(d);
  const W = (u, y, s) => base.clone().addScaledVector(a, u).addScaledVector(d, s).setY(y);
  const geos = [];
  const bar = (p, q, w) => geos.push(crease(p, q, w));
  const half = (y) => (y <= LOW_ARM ? 1.7 + ((0.55 - 1.7) * y) / LOW_ARM : 0.55 + ((0.42 - 0.55) * (y - LOW_ARM)) / (HIGH_ARM - LOW_ARM));
  const corners = (y) => {
    const w = half(y);
    return [W(w, y, w), W(-w, y, w), W(-w, y, -w), W(w, y, -w)];
  };
  // Body: legs, a horizontal strut ring at each level, a cross on every face of every panel
  const levels = [0, 3.4, 6.6, 9.5, LOW_ARM, 13.5, HIGH_ARM];
  for (let i = 1; i < levels.length; i++) {
    const lo = corners(levels[i - 1]);
    const hi = corners(levels[i]);
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      bar(lo[k], hi[k], far ? 0.16 : 0.13);
      if (!far) {
        bar(hi[k], hi[k2], 0.07);
        bar(lo[k], hi[k2], 0.06);
        bar(lo[k2], hi[k], 0.06);
        continue;
      }
      if (levels[i] === LOW_ARM || levels[i] === HIGH_ARM) bar(hi[k], hi[k2], 0.1);
      // one diagonal, alternating panel to panel so the faces zigzag
      if (i % 2) bar(lo[k], hi[k2], 0.09);
      else bar(lo[k2], hi[k], 0.09);
    }
  }
  // Peak
  const peak = W(0, top, 0);
  corners(HIGH_ARM).forEach((c) => bar(c, peak, 0.11));
  // Lower crossarm, both sides: two bottom chords and two top chords to the tip, laced
  const arm = (s, y0, y1, reach, top0) => {
    const w0 = half(y0);
    const tip = W(s * reach, y0, 0);
    const b1 = W(s * w0, y0, w0);
    const b2 = W(s * w0, y0, -w0);
    const t1 = top0 ?? W(s * half(y1), y1, half(y1));
    const t2 = top0 ?? W(s * half(y1), y1, -half(y1));
    bar(b1, tip, 0.09);
    bar(b2, tip, 0.09);
    bar(t1, tip, 0.08);
    if (!top0) bar(t2, tip, 0.08);
    if (far) return tip;
    const p1 = b1.clone().lerp(tip, 0.45);
    const p2 = b2.clone().lerp(tip, 0.45);
    bar(p1, p2, 0.06);
    bar(t1.clone().lerp(tip, 0.1), p1, 0.06);
    bar(t2.clone().lerp(tip, 0.1), p2, 0.06);
    return tip;
  };
  arm(1, LOW_ARM, 13.5, 3.4);
  arm(-1, LOW_ARM, 13.5, 3.4);
  arm(1, HIGH_ARM, top, 1.95, W(0.17, top - 0.4, 0));
  // Foundations under the four legs
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
  corners(0).forEach((c) => geos.push(boxAt(0.75, 0.36, 0.75, c.clone().setY(0.18), q)));
  // Insulator strings hang under the arm tips; the conductors clamp at their feet
  const hang = [
    [W(-3.3, LOW_ARM - 0.05, 0), W(-3.3, LOW_ARM - 1.3, 0)],
    [W(1.85, HIGH_ARM - 0.05, 0), W(1.85, HIGH_ARM - 1.2, 0)],
    [W(3.3, LOW_ARM - 0.05, 0), W(3.3, LOW_ARM - 1.3, 0)],
  ];
  hang.forEach(([p, q2]) => geos.push(...insulator(p, q2)));
  return { geos, phases: hang.map(([, q2]) => q2) };
}

// ---------- the plant (local units, scaled by LAYOUT.nuclear.scale) ----------

const PLINTH = 1; // plinth top, local
const PLINTH_AREA = { x0: -23, x1: 18.5, z0: -19, z1: 20 }; // the plinth's footprint, local
const HALL = { x0: -3.5, x1: 16, z0: 1.8, z1: 8 }; // the turbine hall's footprint, local (the yard stands in front)

function coolingTower(cx, cz, H, rb) {
  const geos = [];
  const C = (geo, y = 0) => geo.translate(cx, y, cz);
  const y0 = 3.5; // the shell starts above the V-columns
  const a = 0.62 * rb;
  const yt = 0.78 * H;
  const b = (yt - y0) / Math.sqrt((rb / a) ** 2 - 1);
  const r = (y) => a * Math.sqrt(1 + ((y - yt) / b) ** 2);
  const base = PLINTH;
  // Basin wall and its top
  geos.push(C(new THREE.CylinderGeometry(rb + 1, rb + 1, 0.7, 64, 1, true), base + 0.35));
  geos.push(C(new THREE.RingGeometry(rb - 0.8, rb + 1, 64, 1).rotateX(-Math.PI / 2), base + 0.7));
  // V-columns round the base
  const N = 36;
  const at = (rr, ang, y) => new THREE.Vector3(cx + rr * Math.sin(ang), base + y, cz + rr * Math.cos(ang));
  for (let i = 0; i < N; i++) {
    const t0 = (i / N) * Math.PI * 2;
    const t1 = ((i + 0.5) / N) * Math.PI * 2;
    const t2 = ((i + 1) / N) * Math.PI * 2;
    const topP = at(rb - 0.05, t1, y0 - 0.6);
    geos.push(crease(at(rb + 0.15, t0, 0.7), topP, 0.32), crease(topP, at(rb + 0.15, t2, 0.7), 0.32));
  }
  // The shell's bottom band, then the hyperbolic shell
  geos.push(C(new THREE.CylinderGeometry(rb + 0.18, rb + 0.18, 0.6, 64, 1, true), base + y0 - 0.3));
  geos.push(C(new THREE.RingGeometry(rb - 0.2, rb + 0.18, 64, 1).rotateX(-Math.PI / 2), base + y0));
  const outer = [];
  for (let i = 0; i <= 24; i++) {
    const y = y0 + ((H - y0) * i) / 24;
    outer.push(new THREE.Vector2(r(y), base + y));
  }
  geos.push(C(new THREE.LatheGeometry(outer, 72)));
  // Rim, inner wall (seen from above), the inside's floor
  const rt = r(H);
  geos.push(C(ring(rt - 0.2, 0.38, base + H, Math.PI * 2)));
  const inner = [];
  for (let i = 0; i <= 8; i++) {
    const y = H - (6 * i) / 8;
    inner.push(new THREE.Vector2(r(y) - 0.55, base + y));
  }
  geos.push(C(new THREE.LatheGeometry(inner, 72)));
  geos.push(C(new THREE.CircleGeometry(r(H - 6) - 0.5, 48).rotateX(-Math.PI / 2), base + H - 6));
  // Two bands round the upper shell, as drawn
  [0.6, 0.68].forEach((k) => {
    const rr = r(k * H) + 0.22;
    geos.push(C(new THREE.CylinderGeometry(rr, rr, 0.45, 72, 1, true), base + k * H));
    geos.push(C(new THREE.RingGeometry(rr - 0.4, rr, 72, 1).rotateX(-Math.PI / 2), base + k * H + 0.225));
  });
  return geos;
}

function reactor(cx, cz) {
  const geos = [];
  const C = (geo, y = 0) => geo.translate(cx, y, cz);
  const R = 6.2;
  geos.push(C(new THREE.CylinderGeometry(R + 0.35, R + 0.35, 0.5, 64), PLINTH + 0.25));
  geos.push(C(new THREE.CylinderGeometry(R, R, 9, 64, 1, true), PLINTH + 4.5));
  geos.push(C(new THREE.CylinderGeometry(R + 0.3, R + 0.3, 0.6, 64), PLINTH + 9));
  geos.push(C(new THREE.CylinderGeometry(R - 0.25, R - 0.25, 0.7, 64), PLINTH + 9.35));
  geos.push(C(new THREE.SphereGeometry(R - 0.35, 64, 20, 0, Math.PI * 2, 0, Math.PI / 2), PLINTH + 9.7));
  // A pilaster up the front, as drawn (faces the audience's side)
  const ang = 0.55;
  const p = new THREE.Vector3(cx + (R + 0.1) * Math.sin(ang), PLINTH + 4.35, cz + (R + 0.1) * Math.cos(ang));
  const q = new THREE.Quaternion().setFromAxisAngle(UP, ang);
  geos.push(boxAt(1.4, 8.7, 2.2, p, q));
  // The low annex between the reactor and the hall
  geos.push(boxAt(5, 4.5, 5, new THREE.Vector3(-1.8, PLINTH + 2.25, 11), null));
  geos.push(...parapet(-4.3, 0.7, 8.5, 13.5, PLINTH + 4.5, 0.35, 0.3));
  return geos;
}

// A raised rim round a flat roof
function parapet(x0, x1, z0, z1, y, h, t) {
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  return [
    boxAt(x1 - x0, h, t, new THREE.Vector3(cx, y + h / 2, z1 - t / 2)),
    boxAt(x1 - x0, h, t, new THREE.Vector3(cx, y + h / 2, z0 + t / 2)),
    boxAt(t, h, z1 - z0 - 2 * t, new THREE.Vector3(x0 + t / 2, y + h / 2, cz)),
    boxAt(t, h, z1 - z0 - 2 * t, new THREE.Vector3(x1 - t / 2, y + h / 2, cz)),
  ];
}

// A window frame on a wall facing +z (or +x when side): four bars proud of the wall. along: the frame's centre
// along the wall; face: the wall's z (or x)
function frame(along, cy, face, w, h, side = false) {
  const t = 0.4;
  const out = 0.25;
  const bars = [
    [w, t, along, cy + h / 2 - t / 2],
    [w, t, along, cy - h / 2 + t / 2],
    [t, h, along - w / 2 + t / 2, cy],
    [t, h, along + w / 2 - t / 2, cy],
  ];
  return bars.map(([bw, bh, s, y]) =>
    side ? boxAt(out, bh, bw, new THREE.Vector3(face, y, s)) : boxAt(bw, bh, out, new THREE.Vector3(s, y, face)),
  );
}

function turbineHall() {
  const { x0, x1, z0, z1 } = HALL;
  const H = 9;
  const geos = [boxAt(x1 - x0, H, z1 - z0, new THREE.Vector3((x0 + x1) / 2, PLINTH + H / 2, (z0 + z1) / 2))];
  geos.push(...parapet(x0, x1, z0, z1, PLINTH + H, 0.55, 0.35));
  // Clerestory windows along the front, high above the switchyard
  [0, 1, 2].forEach((i) => geos.push(...frame(x0 + 3.6 + i * 6, PLINTH + 7, z1 + 0.12, 4.4, 1.6)));
  // Pilasters on the lower front
  [0, 1, 2].forEach((i) =>
    geos.push(boxAt(0.45, 4.2, 0.3, new THREE.Vector3(x0 + 2.2 + i * 2.6, PLINTH + 2.1, z1 + 0.15))),
  );
  // The far end: a tall door and a window
  geos.push(...frame((z0 + z1) / 2, PLINTH + 2.2, x1 + 0.09, 3, 4.4, true));
  geos.push(...frame((z0 + z1) / 2, PLINTH + 7.2, x1 + 0.09, 3.4, 1.3, true));
  return geos;
}

// ---------- the switchyard (world units, on the plinth) ----------

const OUT_SPREAD = [-1.5, 0, 1.5]; // the gantry's phase spacing across the line

// area: the world rectangle the yard may use on the plinth ({ x0, x1, z0, z1 }); the fence is fitted round the
// gantry and the transformer, square to the plinth, and kept inside it
function switchyard(out, d, deck, area) {
  const a = across(d);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
  const W = (origin, u, y, s) => origin.clone().addScaledVector(a, u).addScaledVector(d, s).setY(y);
  const geos = [];
  const cond = [];
  // Terminal gantry: two posts and a beam; strain strings run from the beam towards the line
  const G = out.clone().addScaledVector(d, -1.1);
  const top = out.y + 0.2;
  [-2, 2].forEach((u) => {
    const foot = W(G, u, deck, 0);
    geos.push(boxAt(0.32, top + 0.2 - deck, 0.32, foot.clone().setY((deck + top + 0.2) / 2), q));
    geos.push(boxAt(0.8, 0.3, 0.8, foot.clone().setY(deck + 0.15), q));
    geos.push(crease(W(G, u, top - 1.3, 0), W(G, u * 0.55, top, 0), 0.13));
  });
  geos.push(boxAt(4.6, 0.36, 0.36, G.clone().setY(top), q));
  const ends = OUT_SPREAD.map((u) => W(out, u, out.y, 0));
  OUT_SPREAD.forEach((u, i) => geos.push(...insulator(W(G, u, out.y, 0.2), ends[i], 5, 0.15)));
  // Step-up transformer behind the gantry: pad, tank, lid, radiators, conservator, three HV bushings
  const T = out.clone().addScaledVector(d, -3.15).setY(deck);
  geos.push(boxAt(3.2, 0.3, 2.3, T.clone().setY(deck + 0.15), q));
  geos.push(boxAt(2.4, 1.9, 1.6, T.clone().setY(deck + 1.25), q));
  geos.push(boxAt(2.55, 0.14, 1.75, T.clone().setY(deck + 2.27), q));
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 5; i++) geos.push(boxAt(0.5, 1.45, 0.08, W(T, s * 1.45, deck + 1.2, -0.6 + i * 0.3), q));
    geos.push(boxAt(0.12, 0.12, 1.4, W(T, s * 1.25, deck + 1.95, 0), q));
  });
  const cons = new THREE.CylinderGeometry(0.32, 0.32, 1.8, 20).rotateZ(Math.PI / 2);
  geos.push(put(cons, W(T, 0, deck + 3.05, -0.55), q));
  [-0.6, 0.6].forEach((u) => geos.push(crease(W(T, u, deck + 2.34, -0.55), W(T, u, deck + 2.75, -0.55), 0.1)));
  const tips = [-0.7, 0, 0.7].map((u) => {
    const foot = W(T, u, deck + 2.34, 0.3);
    const tip = W(T, u, deck + 3.85, 0.3);
    geos.push(...insulator(foot, tip, 6, 0.17));
    geos.push(put(new THREE.SphereGeometry(0.12, 10, 8), tip.clone().add(v(0, 0.08, 0))));
    return tip.clone().add(v(0, 0.12, 0));
  });
  // Jumpers: each bushing up to its phase at the gantry, under the beam
  tips.forEach((p, i) => {
    const e = ends[i];
    const mid = p.clone().lerp(e, 0.5).add(v(0, -0.35, 0)).addScaledVector(d, -0.25);
    cond.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p, mid, e]), 20, R_COND * 0.85, 6, false));
  });
  // Rail fence round the yard (posts and two rails, as drawn), square to the plinth, fitted round the gantry's
  // feet, the transformer's pad and the line ends, then kept inside the area
  const foot = [];
  [-2, 2].forEach((u) => [-0.4, 0.4].forEach((k) => foot.push(W(G, u + k, 0, k), W(G, u - k, 0, k))));
  [-1.7, 1.7].forEach((u) => [-1.15, 1.15].forEach((s) => foot.push(W(T, u, 0, s))));
  foot.push(...ends);
  const m = 0.5;
  const fx0 = Math.max(area.x0, Math.min(...foot.map((p) => p.x)) - m);
  const fx1 = Math.min(area.x1, Math.max(...foot.map((p) => p.x)) + m);
  const fz0 = Math.max(area.z0, Math.min(...foot.map((p) => p.z)) - m);
  const fz1 = Math.min(area.z1, Math.max(...foot.map((p) => p.z)) + m);
  const side = (p, q2) => {
    const n = Math.max(2, Math.round(p.distanceTo(q2) / 1.6));
    for (let i = 0; i < n; i++) geos.push(boxAt(0.2, 1.5, 0.2, p.clone().lerp(q2, i / n).setY(deck + 0.75)));
    [0.6, 1.2].forEach((h) => geos.push(crease(p.clone().setY(deck + h), q2.clone().setY(deck + h), 0.13)));
  };
  const c = [v(fx0, 0, fz0), v(fx1, 0, fz0), v(fx1, 0, fz1), v(fx0, 0, fz1)];
  c.forEach((p, i) => side(p, c[(i + 1) % 4]));
  return { geos, cond, ends, fence: [fx0, fx1, fz0, fz1] };
}

export function buildNuclear() {
  const L = LAYOUT;
  const group = new THREE.Group();
  group.name = "nuclear";

  // ---------- the plant, risen as one ----------
  const rise = new THREE.Group();
  rise.name = "nuclear-rise";
  const plant = new THREE.Group();
  plant.position.copy(L.nuclear.at);
  plant.scale.setScalar(L.nuclear.scale);
  const plantGeos = [
    boxAt(PLINTH_AREA.x1 - PLINTH_AREA.x0, PLINTH, PLINTH_AREA.z1 - PLINTH_AREA.z0,
      new THREE.Vector3((PLINTH_AREA.x0 + PLINTH_AREA.x1) / 2, PLINTH / 2, (PLINTH_AREA.z0 + PLINTH_AREA.z1) / 2)),
    ...coolingTower(-12.5, -8, 28, 8.2),
    ...coolingTower(7.5, -8.5, 32, 8.6),
    ...reactor(-10, 10),
    ...turbineHall(),
  ];
  plant.add(mesh(joinGeometries(plantGeos), WHITE, NUC));
  rise.add(plant);

  const out = L.nuclear.out;
  const P = L.transmission.pylons;
  const into = L.transmission.into;
  const d0 = flat(out, P[0]);
  const d1 = flat(P[0], P[1]);
  const d2 = flat(P[1], into);
  const deck = PLINTH * L.nuclear.scale;
  // Where the yard may stand: on the plinth (inset), in front of the turbine hall
  const k = L.nuclear.scale;
  const at = L.nuclear.at;
  const area = {
    x0: at.x + k * PLINTH_AREA.x0 + 0.35,
    x1: at.x + k * PLINTH_AREA.x1 - 0.35,
    z0: at.z + k * HALL.z1 + 0.3,
    z1: at.z + k * PLINTH_AREA.z1 - 0.35,
  };
  const yard = switchyard(out, d0, deck, area);
  rise.add(mesh(joinGeometries(yard.geos), WHITE, NUC));
  rise.add(mesh(joinGeometries(yard.cond), WHITE, COND));
  bake(rise);
  group.add(rise);

  // ---------- the transmission line ----------
  const dirs = [d0.clone().add(d1).normalize(), d1.clone().add(d2).normalize()];
  const pylons = P.map((p, i) => pylon(p, dirs[i], L.transmission.top));
  // Near and far variants, swapped by the camera's distance from the pair (three.js LOD, updated as it renders)
  const mid = P[0].clone().add(P[1]).multiplyScalar(0.5);
  const near = joinGeometries(pylons.flatMap((p) => p.geos)).translate(-mid.x, -mid.y, -mid.z);
  const farGeo = joinGeometries(P.flatMap((p, i) => pylon(p, dirs[i], L.transmission.top, true).geos)).translate(-mid.x, -mid.y, -mid.z);
  const lattice = new THREE.LOD();
  lattice.position.copy(mid);
  lattice.addLevel(mesh(near, WHITE, PYL), 0);
  lattice.addLevel(mesh(farGeo, WHITE, PYL), PYLON_FAR);
  group.add(lattice);

  // One circuit, three conductors: gantry → pylon 1 → pylon 2 → the substation's incoming gantry
  const a2 = across(d2);
  const land = [-1.1, 0, 1.1].map((u) => into.clone().addScaledVector(a2, u));
  const [s1, s2] = [pylons[0].phases, pylons[1].phases];
  const span0 = mesh(joinGeometries(yard.ends.map((p, i) => catenary(p, s1[i], 0.7, 36))), WHITE, COND);
  span0.name = "nuclear-span0";
  group.add(span0);
  const spans = [0, 1, 2].flatMap((i) => [catenary(s1[i], s2[i], 1.3), catenary(s2[i], land[i], 1.0)]);
  group.add(mesh(joinGeometries(spans), WHITE, COND));
  bake(group, { keep: [rise, span0, lattice] });

  // ---------- names and anchors ----------
  // The reactor's dome, front side (dome centre local (-10, 10.6, 10), radius 5.85)
  const dome = L.nuclear.at.clone().add(new THREE.Vector3(-10, PLINTH + 9.7 + 5.85 * 0.7, 10 + 5.85 * 0.7).multiplyScalar(L.nuclear.scale));
  const nLead = leader("nuclear", ["nuclear", "all", "generators"]);
  nLead.position.copy(dome);
  rise.add(nLead);
  const tPoint = P[1].clone().setY(LOW_ARM - 3);
  const tLead = leader("transmission", ["transmission", "all", "generators"]);
  tLead.position.copy(tPoint);
  group.add(tLead);

  const points = {
    nuclear: L.nuclear.at.clone().add(v(0, 9, 4)),
    transmission: P[0].clone().lerp(P[1], 0.5).setY(12),
  };

  let last = null;
  function apply(state) {
    const g = Math.min(1, Math.max(0, state?.gen?.nuclear ?? 1));
    if (g === last) return;
    last = g;
    const e = g * g * (3 - 2 * g);
    rise.visible = g > 0.001;
    span0.visible = g > 0.98;
    rise.position.y = -(1 - e) * RISE;
    if (e < 1) clipY(rise, (1 - e) * RISE);
    else clipY(rise);
  }

  return { group, points, apply, landing: land, fence: yard.fence, fades: { nuclear: [rise] } };
}
