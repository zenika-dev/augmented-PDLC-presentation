// The street: six gabled houses in two rows, every one facing the audience (+z, the side every shot sees), each with
// its door, step, windows and its own meter on the front wall; a low-voltage line on four small poles, one twisted
// cable from the pad-mounted transformer's LV terminal, a service drop from a pole to each house's meter mast.
// Built in world coordinates from LAYOUT. The meter house's meter is the close-up (s02, s18): detailed box, round
// dial, grey needle (the state's `needle`), a five-wheel digit counter drawn as seven-segment bars. Twelve windows
// light in order (`windows`), one flickers (`flicker`, in tick). Beside the far front house (S.standby.house), a
// standby generator set on its skid and an automatic transfer switch on that house's side wall, one cable between
// them: with `backup` that house's two windows light whatever `windows` says, the rest of the street staying dark
// (a backup serves its own load, not the grid). Everything else is baked.
import * as THREE from "three";
import { mesh } from "../../../../framework/scene/parts.js";
import { WHITE, INK, bake, crease, roundRect, joinGeometries } from "../../../../framework/scene/kit.js";
import * as labels from "../../../../framework/scene/labels.js";
import { LAYOUT, v } from "../layout.js";

const S = LAYOUT.street;
const RAD = Math.PI / 180;

// Tags: the street's family, the part, and the sub-parts a stop may single out
const HOUSE = ["street", "house"];
const WIN = ["street", "window"];
const LIT = ["street", "window", "lit"];
const METER = ["street", "meter"];
const MAIN = ["street", "meter", "meter:main"];
const COUNTER = [...MAIN, "counter"];
const NEEDLE = [...MAIN, "needle"];
const POLE = ["street", "pole", "pole:lv"];
const LV = ["street", "conductor", "conductor:lv"];
const SERVICE = [...LV, "service"];
const GEN = ["street", "standby"];
const GEN_LIVE = ["street", "standby", "backup"]; // the cable and the run lamp: energized when the set runs (s17 beat 2)
const GROUPS = (id) => [id, "all"]; // no family group: "street" is also the Street's own id

// House: gable front towards +z (door, step, one window, the attic window, the meter), ridge along z
const W = 4.2; // gable width (x)
const D = 5.5; // depth (z)
const EAVE = 2.9;
const RIDGE = 4.7;
const PLINTH = 0.3;
const SLOPE = Math.atan2(RIDGE - EAVE, W / 2);
const TAN = Math.tan(SLOPE);
const OVER = 0.35; // eave overhang (horizontal)
const RAKE = 0.3; // gable overhang (z)
const ROOF_T = 0.14;
const FRONT = D / 2;
const DOOR = { x: 0.15, w: 0.95, h: 2.05 };
const LOW = { x: -1.2, y: 1.6, w: 1.0, h: 1.1 }; // the front window, lit-able
const ATTIC = { x: 0, y: 3.62, w: 0.62, h: 0.62 }; // the gable window, lit-able
const SIDE = { y: 1.6, w: 0.9, h: 1.0, z: [-1.3, 1.3] }; // unlit windows on both long sides

// Meter on the front wall, right of the door: box, dial, counter; its mast rises clear of the rake to the drop
const MB = { x: 1.45, y: 1.9, w: 0.6, h: 0.84, d: 0.2 };
const FZ = 0.03 + MB.d; // the box's front face, from the wall
const FT = FZ + 0.02; // the dial face's top
const DIAL = { y: 0.1, r: 0.24, sweep: 180 }; // a half-round scale over the counter
const GLAND = 0.13; // the glands' offset from the box's centre line: in at the top right, out at the bottom left
const MAST_TOP = 4.95;
const MAST_OUT = 0.45; // the mast's stand-off from the wall above the bend, clear of the rake's overhang
const READING = "00012"; // the counter (what is measured) reads low

// Lighting order: house by house from the transformer outwards, the front row first at each step; in a house the
// front window, then the attic window. FLICK is the window that flickers at s05 (the first lit, nearest the line)
const ORDER = [3, 0, 4, 1, 5, 2];
const FLICK = 0;

// LV line: the clamp hangs the cable just in front of each pole top
const CLAMP_OUT = 0.32;
const LV_SAG = 0.3;
const DROP_SAG = 0.25;

// ---------- geometry helpers (world coordinates) ----------

const UP = new THREE.Vector3(0, 1, 0);
const XAX = new THREE.Vector3(1, 0, 0);

function plateGeo(w, h, d, r, border = 0, bevel = 0) {
  const s = roundRect(w, h, r);
  if (border > 0) s.holes.push(roundRect(w - 2 * border, h - 2 * border, Math.max(0.01, r - border)));
  if (!bevel) return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 6 });
  // A chamfered edge: its slant breaks the normals, so a board seen almost head-on still draws its outline
  const opts = { depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 6 };
  return new THREE.ExtrudeGeometry(s, opts).translate(0, 0, bevel);
}
const boxGeo = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// A disc or short cylinder facing +z (axis z), its back on z = 0
const discGeo = (r, d, seg = 24) => new THREE.CylinderGeometry(r, r, d, seg).rotateX(Math.PI / 2).translate(0, 0, d / 2);

// A polyline as a curve whose parameter runs vertex to vertex, so a tube follows it exactly (corners included)
class Poly extends THREE.Curve {
  constructor(pts) {
    super();
    this.pts = pts;
  }
  getPoint(t, target = new THREE.Vector3()) {
    const n = this.pts.length - 1;
    const f = Math.min(Math.max(t, 0), 1) * n;
    const i = Math.min(n - 1, Math.floor(f));
    return target.lerpVectors(this.pts[i], this.pts[i + 1], f - i);
  }
  getPointAt(u, target) {
    return this.getPoint(u, target);
  }
  getTangentAt(u, target) {
    return this.getTangent(u, target);
  }
}
const tube = (pts, r, radial = 8) => new THREE.TubeGeometry(new Poly(pts), pts.length - 1, r, radial, false);

// Polyline through the points with each corner rounded (a bent conduit, a riser)
function bend(points, k = 0.15, steps = 6) {
  const out = [points[0].clone()];
  for (let i = 1; i < points.length - 1; i++) {
    const [a, p, b] = [points[i - 1], points[i], points[i + 1]];
    const pin = p.clone().add(a.clone().sub(p).setLength(Math.min(k, a.distanceTo(p) / 2)));
    const pout = p.clone().add(b.clone().sub(p).setLength(Math.min(k, b.distanceTo(p) / 2)));
    const q = new THREE.QuadraticBezierCurve3(pin, p.clone(), pout);
    for (let j = 0; j <= steps; j++) out.push(q.getPoint(j / steps));
  }
  out.push(points[points.length - 1].clone());
  return out;
}

// A hanging span from a to b, sagging by `sag` at mid-span
function span(a, b, sag, n = 24) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push(new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3(0, -4 * sag * t * (1 - t), 0)));
  }
  return pts;
}

// Resample a polyline every `step` along its length
function densify(pts, step) {
  const out = [pts[0].clone()];
  for (let i = 1; i < pts.length; i++) {
    const n = Math.max(1, Math.ceil(pts[i - 1].distanceTo(pts[i]) / step));
    for (let j = 1; j <= n; j++) out.push(new THREE.Vector3().lerpVectors(pts[i - 1], pts[i], j / n));
  }
  return out;
}

// A twisted cable along a polyline: `strands` conductors wound round its axis at `pitch` (aerial bundled cable)
function twisted(pts, { strands = 4, r = 0.026, off = 0.03, pitch = 0.8, step = 0.07, phase = 0 } = {}) {
  const P = densify(pts, step);
  const geos = [];
  for (let s = 0; s < strands; s++) {
    let along = 0;
    const out = P.map((p, i) => {
      if (i > 0) along += p.distanceTo(P[i - 1]);
      const a = P[Math.max(0, i - 1)];
      const b = P[Math.min(P.length - 1, i + 1)];
      const t = b.clone().sub(a).normalize();
      let side = new THREE.Vector3().crossVectors(t, UP);
      if (side.lengthSq() < 0.01) side = new THREE.Vector3().crossVectors(t, XAX);
      side.normalize();
      const up = new THREE.Vector3().crossVectors(side, t).normalize();
      const th = phase + (2 * Math.PI * s) / strands + (2 * Math.PI * along) / pitch;
      return p.clone().addScaledVector(up, off * Math.cos(th)).addScaledVector(side, off * Math.sin(th));
    });
    geos.push(tube(out, r, 6));
  }
  return geos;
}

// ---------- the street ----------

export function buildStreet() {
  const group = new THREE.Group();
  group.name = "street";

  // One bucket per look and tags; each becomes one mesh
  const buckets = new Map();
  const add = (key, color, tags, ...geos) => {
    if (!buckets.has(key)) buckets.set(key, { color, tags, geos: [] });
    buckets.get(key).geos.push(...geos);
  };
  const house = (...g) => add("house", WHITE, HOUSE, ...g);
  const houseInk = (...g) => add("houseInk", INK, HOUSE, ...g);

  const lits = []; // lit plates, by house in build order
  const windowsAt = []; // world centres of the lit-able windows, by house
  let windowLead = null;
  let meterMain = null;

  // A window on a wall whose outward face is +z in the frame M (origin at the window's centre, on the wall face)
  function windowAt(M, w, h, litable) {
    const put = (g) => g.applyMatrix4(M);
    add("win", WHITE, WIN,
      put(plateGeo(w + 0.16, h + 0.16, 0.07, 0.02, 0.08).translate(0, 0, 0)),
      put(boxGeo(0.05, h, 0.05).translate(0, 0, 0.055)),
      put(boxGeo(w, 0.05, 0.05).translate(0, 0, 0.055)),
      put(boxGeo(w + 0.3, 0.07, 0.18).translate(0, -h / 2 - 0.115, 0.09)),
      put(boxGeo(w + 0.22, 0.06, 0.1).translate(0, h / 2 + 0.11, 0.05)), // head trim
    );
    add("winInk", INK, WIN, put(boxGeo(w, h, 0.02).translate(0, 0, 0.01)));
    if (!litable) return null;
    const lit = mesh(boxGeo(w - 0.02, h - 0.02, 0.016), WHITE, LIT);
    lit.position.setFromMatrixPosition(M).add(new THREE.Vector3(0, 0, 0.03).applyMatrix3(new THREE.Matrix3().setFromMatrix4(M)));
    lit.quaternion.setFromRotationMatrix(M);
    return lit;
  }

  // A meter on a wall facing +z; c: the box's centre on the wall face. main: the close-up one
  function meterAt(c, main) {
    const W_ = main ? MAIN : METER;
    const white = (...g) => add(main ? "main" : "meter", WHITE, W_, ...g);
    const ink = (...g) => add(main ? "mainInk" : "meterInk", INK, W_, ...g);
    const T = (g, x, y, z) => g.translate(c.x + x, c.y + y, c.z + z);

    // Mounting board, tabs with their screw holes, the box, its lid frame, corner screws, hinges
    white(T(plateGeo(MB.w + 0.1, MB.h + 0.12, 0.04, 0.03, 0, 0.015), 0, 0, 0));
    white(T(boxGeo(0.12, 0.1, 0.015), -0.15, MB.h / 2 + 0.1, 0.0075), T(boxGeo(0.12, 0.1, 0.015), 0.15, -MB.h / 2 - 0.1, 0.0075));
    ink(T(discGeo(0.016, 0.01, 12), -0.15, MB.h / 2 + 0.1, 0.015), T(discGeo(0.016, 0.01, 12), 0.15, -MB.h / 2 - 0.1, 0.015));
    white(T(plateGeo(MB.w, MB.h, MB.d, 0.04), 0, 0, 0.03));
    white(T(plateGeo(MB.w, MB.h, 0.02, 0.04, 0.04), 0, 0, FZ));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) ink(T(discGeo(0.014, 0.012, 10), sx * 0.28, sy * 0.4, FZ + 0.02));
    if (main) for (const sy of [-1, 1]) white(T(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 10), -MB.w / 2 - 0.012, sy * 0.25, FZ - 0.02));

    // The dial: face, bezel, inner rim, the tick arc and ticks
    const dy = DIAL.y;
    const R = DIAL.r;
    white(T(discGeo(R, 0.02, 64), 0, dy, FZ), T(new THREE.TorusGeometry(R, 0.02, 8, 72), 0, dy, FZ + 0.02));
    const at = (u) => -DIAL.sweep / 2 + DIAL.sweep * u;
    const majors = main ? 10 : 5;
    const minors = main ? 4 : 0;
    for (let i = 0; i <= majors; i++) {
      const a = at(i / majors);
      ink(T(boxGeo(0.01, 0.036, 0.006).rotateZ(-a * RAD), 0.186 * Math.sin(a * RAD), dy + 0.186 * Math.cos(a * RAD), FT + 0.003));
      if (i === majors) break;
      for (let j = 1; j <= minors; j++) {
        const b = at((i + j / (minors + 1)) / majors);
        ink(T(boxGeo(0.005, 0.018, 0.006).rotateZ(-b * RAD), 0.195 * Math.sin(b * RAD), dy + 0.195 * Math.cos(b * RAD), FT + 0.003));
      }
    }
    if (main) {
      const arc = new THREE.RingGeometry(0.205, 0.211, 72, 1, (90 - DIAL.sweep / 2) * RAD, DIAL.sweep * RAD); // the scale's arc
      ink(T(arc, 0, dy, FT + 0.002));
      white(T(new THREE.TorusGeometry(R - 0.03, 0.005, 6, 64), 0, dy, FT));
    }

    // The counter: a framed row of five wheels under the pivot; on the main meter each wheel shows its digit
    const cy = dy - 0.095;
    const cell = 0.054;
    const cw = cell * READING.length;
    const counter = (...g) => add(main ? "counter" : "meter", WHITE, main ? COUNTER : W_, ...g);
    const counterInk = (...g) => add(main ? "counterInk" : "meterInk", INK, main ? COUNTER : W_, ...g);
    counter(T(plateGeo(cw + 0.026, 0.09, 0.01, 0.01, 0.013), 0, cy, FT));
    for (let i = 0; i < READING.length; i++) {
      const x = -cw / 2 + cell * (i + 0.5);
      counter(T(boxGeo(cell - 0.008, 0.068, 0.004), x, cy, FT + 0.002));
      if (main) counterInk(...digit(READING[i]).map((g) => T(g, x, cy, FT + 0.004)));
    }
    if (main) {
      // A blank rating plate (no lettering) with its two rivets, and the two seal screws under it
      white(T(plateGeo(0.28, 0.07, 0.01, 0.01), 0, -0.25, FZ));
      ink(T(discGeo(0.009, 0.006, 8), -0.115, -0.25, FZ + 0.01), T(discGeo(0.009, 0.006, 8), 0.115, -0.25, FZ + 0.01));
      ink(T(discGeo(0.013, 0.01, 8), -0.05, -0.34, FZ), T(discGeo(0.013, 0.01, 8), 0.05, -0.34, FZ));
    } else {
      // A fixed needle: the other meters are never read
      const a = at(0.4) * RAD;
      ink(T(boxGeo(0.012, 0.17, 0.006).translate(0, 0.07, 0).rotateZ(-a), 0, dy, FT + 0.01), T(discGeo(0.02, 0.012, 12), 0, dy, FT + 0.008));
    }

    // Glands: the cable in at the top, the cable out at the bottom
    for (const [gx, sy] of [[GLAND, 1], [-GLAND, -1]]) {
      white(T(new THREE.CylinderGeometry(0.038, 0.038, 0.06, 16), gx, sy * (MB.h / 2 + 0.03), 0.13));
      white(T(new THREE.CylinderGeometry(0.05, 0.05, 0.022, 6), gx, sy * (MB.h / 2 + 0.011), 0.13));
    }
    return main ? c.clone().add(v(0, dy, FT)) : null;
  }

  // ---- houses ----
  const meterPoint = [];
  S.houses.forEach((P, h) => {
    const M0 = new THREE.Matrix4().makeTranslation(P.x, P.y, P.z);
    const put = (g) => g.applyMatrix4(M0);

    // Walls (one gabled solid), plinth, corner boards, the frieze across the gable at eave height
    const prof = new THREE.Shape();
    prof.moveTo(-W / 2 + 0.01, 0); // walls 1 cm inside the outline: nothing mounted on them shares a face
    prof.lineTo(W / 2 - 0.01, 0);
    prof.lineTo(W / 2 - 0.01, EAVE);
    prof.lineTo(0, RIDGE);
    prof.lineTo(-W / 2 + 0.01, EAVE);
    prof.closePath();
    house(put(new THREE.ExtrudeGeometry(prof, { depth: D - 0.02, bevelEnabled: false }).translate(0, 0, -D / 2 + 0.01)));
    house(put(boxGeo(W + 0.14, PLINTH, D + 0.14).translate(0, PLINTH / 2, 0)));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) house(put(boxGeo(0.16, EAVE - PLINTH, 0.16).rotateY(Math.PI / 4).translate(sx * W / 2, PLINTH + (EAVE - PLINTH) / 2, sz * D / 2)));
    house(put(boxGeo(W + 0.1, 0.1, 0.1).rotateX(Math.PI / 4).translate(0, EAVE, FRONT)));

    // Roof: two slabs over the eaves and the gables, the ridge cap, gutters, a downpipe, the chimney
    const L = (W / 2 + OVER) / Math.cos(SLOPE);
    for (const sx of [-1, 1]) {
      const u = new THREE.Vector2(sx * Math.cos(SLOPE), -Math.sin(SLOPE));
      const n = new THREE.Vector2(sx * Math.sin(SLOPE), Math.cos(SLOPE));
      const c = new THREE.Vector2(0, RIDGE).addScaledVector(u, L / 2).addScaledVector(n, ROOF_T / 2);
      house(put(boxGeo(L, ROOF_T, D + 2 * RAKE).rotateZ(-sx * SLOPE).translate(c.x, c.y, 0)));
      const gx = sx * (W / 2 + OVER + 0.07);
      const gy = RIDGE - (W / 2 + OVER) * TAN - 0.02;
      house(put(new THREE.CylinderGeometry(0.08, 0.08, D + 2 * RAKE, 12).rotateX(Math.PI / 2).translate(gx, gy, 0)));
    }
    house(put(boxGeo(0.2, 0.2, D + 2 * RAKE + 0.06).rotateZ(Math.PI / 4).translate(0, RIDGE + ROOF_T / Math.cos(SLOPE) - 0.02, 0)));
    const dx = -(W / 2 + OVER + 0.07);
    house(put(tube(bend([v(dx, 2.5, FRONT - 0.3), v(dx, 2.25, FRONT - 0.3), v(-W / 2 - 0.12, 1.95, FRONT - 0.3), v(-W / 2 - 0.12, 0.3, FRONT - 0.3), v(-W / 2 - 0.32, 0.12, FRONT - 0.3)], 0.12), 0.05)));
    for (const y of [0.9, 1.8]) houseInk(put(boxGeo(0.1, 0.03, 0.1).translate(-W / 2 - 0.08, y, FRONT - 0.3)));
    const cx = (h % 2 ? 1 : -1) * 1.0;
    house(put(boxGeo(0.55, 1.5, 0.55).translate(cx, 4.35, -1.2)), put(boxGeo(0.7, 0.1, 0.7).translate(cx, 5.15, -1.2)));
    house(put(new THREE.CylinderGeometry(0.09, 0.09, 0.25, 12).translate(cx, 5.32, -1.2)));

    // Door: frame, panel with two raised panels, knob and letter slot, canopy on two brackets, two steps
    const dTop = PLINTH + DOOR.h;
    house(put(plateGeo(DOOR.w + 0.2, DOOR.h + 0.1, 0.08, 0.02, 0.1).translate(DOOR.x, PLINTH + (DOOR.h + 0.1) / 2, FRONT)));
    house(put(plateGeo(DOOR.w, DOOR.h, 0.03, 0.02).translate(DOOR.x, PLINTH + DOOR.h / 2, FRONT)));
    for (const y of [0.62, 1.5]) house(put(plateGeo(DOOR.w - 0.34, y > 1 ? 0.75 : 0.85, 0.025, 0.02).translate(DOOR.x, PLINTH + y, FRONT + 0.03)));
    houseInk(put(new THREE.SphereGeometry(0.05, 12, 8).translate(DOOR.x + DOOR.w / 2 - 0.13, PLINTH + 1.0, FRONT + 0.08)));
    houseInk(put(boxGeo(0.3, 0.04, 0.02).translate(DOOR.x, PLINTH + 1.08, FRONT + 0.035)));
    house(put(boxGeo(DOOR.w + 0.5, 0.08, 0.55).translate(DOOR.x, dTop + 0.22, FRONT + 0.275)));
    for (const sx of [-1, 1]) house(put(crease(v(DOOR.x + sx * 0.6, dTop - 0.12, FRONT + 0.02), v(DOOR.x + sx * 0.6, dTop + 0.18, FRONT + 0.45), 0.06, 0.06)));
    house(put(boxGeo(DOOR.w + 0.55, 0.15, 0.75).translate(DOOR.x, 0.075, FRONT + 0.375)));
    house(put(boxGeo(DOOR.w + 0.25, 0.15, 0.42).translate(DOOR.x, 0.225, FRONT + 0.21)));

    // Windows: two lit-able on the front, two unlit on each long side
    const front = (x, y) => new THREE.Matrix4().makeTranslation(P.x + x, P.y + y, P.z + FRONT);
    const litLow = windowAt(front(LOW.x, LOW.y), LOW.w, LOW.h, true);
    const litAttic = windowAt(front(ATTIC.x, ATTIC.y), ATTIC.w, ATTIC.h, true);
    lits[h] = [litLow, litAttic];
    windowsAt[h] = [v(P.x + LOW.x, P.y + LOW.y, P.z + FRONT), v(P.x + ATTIC.x, P.y + ATTIC.y, P.z + FRONT)];
    for (const sx of [-1, 1]) {
      for (const z of SIDE.z) {
        const M = new THREE.Matrix4().makeRotationY((sx * Math.PI) / 2).setPosition(P.x + sx * (W / 2), P.y + SIDE.y, P.z + z);
        windowAt(M, SIDE.w, SIDE.h, false);
      }
    }

    // The meter, its mast (the cable in, from the drop) and the cable out into the wall
    const main = h === S.meterHouse;
    const mc = v(P.x + MB.x, P.y + MB.y, P.z + FRONT);
    const dial = meterAt(mc, main);
    if (main) meterMain = dial;
    const wz = P.z + FRONT;
    const mx = mc.x + GLAND;
    const mast = bend([v(mx, mc.y + MB.h / 2 + 0.06, wz + 0.13), v(mx, EAVE - 0.15, wz + 0.13), v(mx, EAVE + 0.2, wz + MAST_OUT), v(mx, MAST_TOP, wz + MAST_OUT)], 0.14);
    add("service", WHITE, SERVICE, tube(mast, 0.035));
    const ox = mc.x - GLAND;
    const oy = mc.y - MB.h / 2 - 0.3;
    add("service", WHITE, SERVICE, tube(bend([v(ox, mc.y - MB.h / 2 - 0.06, wz + 0.13), v(ox, oy, wz + 0.13), v(ox, oy, wz - 0.05)], 0.1), 0.03));
    house(discGeo(0.06, 0.03, 16).translate(ox, oy, wz));
    // Mast hardware: a strap and stand-off on the wall, the weatherhead, the drop's insulator on its bracket
    house(boxGeo(0.05, 0.05, 0.13).translate(mx, EAVE - 0.45, wz + 0.065), new THREE.TorusGeometry(0.045, 0.012, 6, 16).rotateX(Math.PI / 2).translate(mx, EAVE - 0.45, wz + 0.13));
    house(new THREE.CylinderGeometry(0.055, 0.045, 0.12, 14).translate(mx, MAST_TOP + 0.04, wz + MAST_OUT));
    house(new THREE.SphereGeometry(0.075, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.6, 1).translate(mx, MAST_TOP + 0.1, wz + MAST_OUT));
    const pole = S.lvPoles.find((p) => p.x > mx) ?? S.lvPoles[S.lvPoles.length - 1];
    const toward = Math.sign(pole.z + CLAMP_OUT - (wz + MAST_OUT));
    const ins = v(mx, MAST_TOP - 0.28, wz + MAST_OUT + toward * 0.15);
    house(boxGeo(0.03, 0.03, 0.12).translate(mx, ins.y, wz + MAST_OUT + toward * 0.07));
    house(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12).translate(ins.x, ins.y, ins.z));
    houseInk(new THREE.TorusGeometry(0.036, 0.008, 6, 14).rotateX(Math.PI / 2).translate(ins.x, ins.y, ins.z));
    meterPoint[h] = { ins, pole, toward, mx, wz };
    // Drip loop from the insulator into the weatherhead
    add("service", WHITE, SERVICE, tube(bend([ins, v(mx, ins.y - 0.14, ins.z - toward * 0.05), v(mx, ins.y - 0.05, wz + MAST_OUT + toward * 0.065), v(mx, MAST_TOP + 0.02, wz + MAST_OUT + toward * 0.065)], 0.06), 0.018));
  });

  // ---- the low-voltage line: poles, the riser from the transformer, the twisted spans, the drops ----
  const clamps = S.lvPoles.map((p) => v(p.x, S.lvHeight, p.z + CLAMP_OUT));
  const pole = (...g) => add("pole", WHITE, POLE, ...g);
  const poleInk = (...g) => add("poleInk", INK, POLE, ...g);
  const H = S.lvHeight + 0.5;
  S.lvPoles.forEach((p, i) => {
    pole(new THREE.CylinderGeometry(0.11, 0.15, H, 14).translate(p.x, H / 2, p.z));
    pole(new THREE.ConeGeometry(0.13, 0.14, 14).translate(p.x, H + 0.07, p.z));
    pole(new THREE.CylinderGeometry(0.22, 0.24, 0.25, 14).translate(p.x, 0.125, p.z));
    // Bracket arm and brace, the suspension clamp round the cable
    pole(boxGeo(0.07, 0.07, CLAMP_OUT + 0.02).translate(p.x, S.lvHeight + 0.12, p.z + (CLAMP_OUT + 0.02) / 2));
    pole(crease(v(p.x, S.lvHeight - 0.3, p.z + 0.1), v(p.x, S.lvHeight + 0.1, p.z + CLAMP_OUT - 0.04), 0.045, 0.045));
    pole(boxGeo(0.16, 0.16, 0.13).translate(clamps[i].x, clamps[i].y + 0.01, clamps[i].z));
    poleInk(boxGeo(0.04, 0.12, 0.04).translate(clamps[i].x, clamps[i].y + 0.1, clamps[i].z));
    // A blank pole plate and step bolts
    pole(plateGeo(0.14, 0.2, 0.02, 0.02).translate(p.x, 2.2, p.z + 0.13));
    for (let k = 0; k < 4; k++) poleInk(boxGeo(0.2, 0.03, 0.03).translate(p.x + (k % 2 ? 0.17 : -0.17), 2.8 + k * 0.7, p.z));
  });

  const riserX = clamps[0].x - 0.2;
  const P0 = S.lvPoles[0];
  const riser = bend([
    LAYOUT.transformer.outLV.clone(),
    LAYOUT.transformer.outLV.clone().add(v(0.6, 0, 0)),
    v(riserX - 0.4, 2.3, P0.z + 0.05),
    v(riserX, 2.6, P0.z),
    v(riserX, S.lvHeight - 0.45, P0.z),
    v(clamps[0].x - 0.05, S.lvHeight - 0.1, clamps[0].z - 0.05),
    clamps[0],
  ], 0.25);
  add("lv", WHITE, LV, ...twisted(riser));
  for (let y = 3.0; y < S.lvHeight - 0.6; y += 0.8) poleInk(boxGeo(0.1, 0.05, 0.14).translate(riserX, y, P0.z));
  for (let i = 0; i < clamps.length - 1; i++) add("lv", WHITE, LV, ...twisted(span(clamps[i], clamps[i + 1], LV_SAG, 40), { phase: i }));
  const end = clamps[clamps.length - 1];
  add("lv", WHITE, LV, new THREE.CylinderGeometry(0.07, 0.07, 0.16, 12).rotateZ(Math.PI / 2).translate(end.x + 0.15, end.y, end.z));

  // Service drops: from the clamp at the pole beyond each meter, a two-core twisted cable to the mast's insulator,
  // tapped on the line with a small connector
  meterPoint.forEach(({ ins, pole: p }) => {
    const c = clamps[S.lvPoles.indexOf(p)];
    const tap = c.clone().add(v(-0.16, -0.02, 0));
    add("service", WHITE, SERVICE, ...twisted(span(tap, ins, DROP_SAG, 28), { strands: 2, r: 0.02, off: 0.02, pitch: 0.5, step: 0.06 }));
    poleInk(boxGeo(0.07, 0.11, 0.09).translate(tap.x, tap.y - 0.02, tap.z));
  });

  // ---- the standby generator: a skid, the acoustic enclosure (doors, louvres, the radiator grille at the back),
  // the exhaust stack with its rain cap, the control panel and run lamp on the front end; the transfer switch on
  // the house's side wall; the cable from the set along the ground and up into the switch
  {
    const G = S.standby.at;
    const L = 2.8, Wg = 1.3, Hg = 1.5, base = 0.22;
    const gen = (...g) => add("gen", WHITE, GEN, ...g);
    const genInk = (...g) => add("genInk", INK, GEN, ...g);
    const live = (...g) => add("genLive", WHITE, GEN_LIVE, ...g);
    const at = (g, x, y, z) => g.translate(G.x + x, G.y + y, G.z + z);
    for (const sx of [-1, 1]) gen(at(boxGeo(0.12, 0.14, L + 0.2), sx * 0.55, 0.07, 0));
    gen(at(boxGeo(Wg + 0.1, 0.08, L + 0.2), 0, 0.18, 0));
    gen(at(boxGeo(Wg, Hg, L), 0, base + Hg / 2, 0), at(boxGeo(Wg + 0.1, 0.06, L + 0.1), 0, base + Hg + 0.03, 0));
    // Doors on both long sides (ink outlines, a handle each) and louvre blades above them
    for (const sx of [-1, 1]) {
      const x = sx * (Wg / 2 + 0.006);
      for (const z0 of [-L / 2 + 0.2, 0.1]) {
        const dw = L / 2 - 0.3, dh = 1.0, y0 = base + 0.12, zc = z0 + dw / 2;
        genInk(at(boxGeo(0.012, 0.025, dw), x, y0, zc), at(boxGeo(0.012, 0.025, dw), x, y0 + dh, zc));
        genInk(at(boxGeo(0.012, dh, 0.025), x, y0 + dh / 2, z0), at(boxGeo(0.012, dh, 0.025), x, y0 + dh / 2, z0 + dw));
        genInk(at(boxGeo(0.03, 0.14, 0.04), x + sx * 0.012, y0 + dh / 2, z0 + dw - 0.1));
        for (let j = 0; j < 3; j++) {
          const y = y0 + dh + 0.1 + j * 0.08;
          gen(crease(v(G.x + x, G.y + y, G.z + z0 + 0.05), v(G.x + x, G.y + y, G.z + z0 + dw - 0.05), 0.05, 0.03));
        }
      }
    }
    // Radiator grille on the back end
    for (let j = 0; j < 6; j++) gen(crease(v(G.x - Wg / 2 + 0.15, G.y + base + 0.3 + j * 0.16, G.z - L / 2 - 0.006), v(G.x + Wg / 2 - 0.15, G.y + base + 0.3 + j * 0.16, G.z - L / 2 - 0.006), 0.06, 0.03));
    // Exhaust stack and rain cap, near the back
    gen(at(new THREE.CylinderGeometry(0.07, 0.08, 0.7, 14), 0.25, base + Hg + 0.4, -L / 2 + 0.5));
    gen(at(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 14).rotateX(0.35), 0.25, base + Hg + 0.77, -L / 2 + 0.52));
    // Control panel on the front end: a framed plate, two ink gauges, the run lamp
    const fz = L / 2 + 0.006;
    gen(at(plateGeo(0.7, 0.5, 0.04, 0.02, 0.04), 0, base + 1.0, fz));
    for (const x of [-0.18, 0.02]) genInk(at(discGeo(0.07, 0.02, 18), x, base + 1.05, fz + 0.04));
    live(at(new THREE.SphereGeometry(0.05, 14, 8), 0.22, base + 1.05, fz + 0.05));
    // The transfer switch on the house's right wall: a box, its door outline and a lamp; the cable into its foot
    const Hh = S.houses[S.standby.house];
    const ax = Hh.x + W / 2 + 0.01, ay = 1.45, az = Hh.z + FRONT - 0.7;
    gen(boxGeo(0.14, 0.7, 0.5).translate(ax + 0.07, ay, az));
    genInk(boxGeo(0.01, 0.6, 0.02).translate(ax + 0.145, ay, az - 0.2), boxGeo(0.01, 0.6, 0.02).translate(ax + 0.145, ay, az + 0.2));
    genInk(boxGeo(0.01, 0.02, 0.42).translate(ax + 0.145, ay + 0.3, az), boxGeo(0.01, 0.02, 0.42).translate(ax + 0.145, ay - 0.3, az));
    live(new THREE.SphereGeometry(0.035, 12, 8).translate(ax + 0.15, ay + 0.18, az + 0.12));
    const cz = Math.min(az, G.z + L / 2 - 0.3);
    live(tube(bend([v(G.x - Wg / 2 - 0.01, 0.6, cz), v(G.x - Wg / 2 - 0.25, 0.1, cz), v(ax + 0.6, 0.1, az), v(ax + 0.2, 0.1, az), v(ax + 0.2, ay - 0.36, az)], 0.15), 0.045));
  }

  // ---- meshes, names, the live parts ----
  const made = {};
  buckets.forEach(({ color, tags, geos }, key) => {
    made[key] = mesh(joinGeometries(geos), color, tags);
    group.add(made[key]);
  });
  // The lit plates in their lighting order, each its own mesh so it can scale in
  const order = ORDER.flatMap((h) => lits[h]);
  order.forEach((m) => group.add(m));

  const hang = (m, id, p) => {
    const o = labels.leader(id, GROUPS(id));
    o.position.copy(p);
    m.add(o);
  };
  const h0 = ORDER[0];
  const w0 = windowsAt[h0][0];
  hang(made.win, "windows", w0.clone().add(v(-LOW.w / 2 - 0.04, LOW.h / 2 + 0.04, 0.07)));
  hang(made.main, "meter", meterMain.clone().add(v(-0.26, 0.28, 0)));
  hang(made.gen, "standby", v(S.standby.at.x - 0.4, S.standby.at.y + 1.78, S.standby.at.z + 1.2));
  const h4 = S.houses[4];
  hang(made.house, "street", v(h4.x, 4.3, h4.z + FRONT + 0.01));

  // The close-up meter's needle: one mesh, pivot at the dial's centre
  const blade = new THREE.Shape([new THREE.Vector2(-0.009, -0.035), new THREE.Vector2(0.009, -0.035), new THREE.Vector2(0.0025, 0.185), new THREE.Vector2(-0.0025, 0.185)]);
  const needle = mesh(
    joinGeometries([
      new THREE.ExtrudeGeometry(blade, { depth: 0.006, bevelEnabled: false }),
      discGeo(0.022, 0.016, 20).translate(0, 0, -0.004),
      discGeo(0.009, 0.006, 12).translate(0, 0, 0.012),
    ]),
    INK,
    NEEDLE,
  );
  needle.position.copy(meterMain).add(v(0, 0, 0.012));
  group.add(needle);

  bake(group, { keep: [needle, ...order] });

  const points = {
    street: v(60, 3, 0.5),
    windows: w0.clone(),
    meter: meterMain.clone(),
    standby: S.standby.at.clone().add(v(0, 1, 0)),
  };

  // State: windows lit in order (the next one scales in), the needle's angle, one window's flicker (tick)
  let level = S.windows;
  let backup = 0;
  const BACKUP = new Set(lits[S.standby.house].map((m) => order.indexOf(m)));
  let flickT = 0;
  let flickOff = false;
  const show = (k) => {
    const f = Math.max(Math.min(1, Math.max(0, level - k)), BACKUP.has(k) ? backup : 0) * (k === FLICK && flickOff ? 0 : 1);
    const m = order[k];
    m.visible = f > 0.001;
    m.scale.set(f, f, 1);
  };
  const apply = (state) => {
    if (!state) return;
    level = state.windows ?? S.windows;
    backup = Math.min(1, Math.max(0, state.backup ?? 0));
    order.forEach((_, k) => show(k));
    const u = Math.min(1, Math.max(0, state.needle ?? 0.35));
    needle.rotation.z = -(-DIAL.sweep / 2 + DIAL.sweep * u) * RAD;
  };
  const tick = (dt, state) => {
    const f = state?.flicker ?? 0;
    if (f <= 0.01) {
      flickT = 0;
      if (flickOff) {
        flickOff = false;
        show(FLICK);
      }
      return false;
    }
    flickT += dt;
    // A faulty lamp: short drop-outs, in bursts
    const step = Math.floor(flickT / 0.07);
    const r = Math.abs(Math.sin(step * 12.9898 + 78.233) * 43758.5453) % 1;
    const burst = Math.floor(flickT / 1.3) % 3 !== 2;
    const off = burst && r < 0.45 * f;
    if (off !== flickOff) {
      flickOff = off;
      show(FLICK);
    }
    return true;
  };
  apply({ windows: S.windows, needle: 0.35 });
  return { group, points, apply, tick };
}

// Seven-segment bars for one digit, centred on the origin, facing +z
function digit(ch) {
  const SEG = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  const w = 0.03;
  const h = 0.05;
  const t = 0.0075;
  const d = 0.004;
  const at = {
    a: [0, h / 2, true],
    g: [0, 0, true],
    d: [0, -h / 2, true],
    b: [w / 2, h / 4, false],
    c: [w / 2, -h / 4, false],
    e: [-w / 2, -h / 4, false],
    f: [-w / 2, h / 4, false],
  };
  return [...(SEG[ch] || "")].map((s) => {
    const [x, y, flat] = at[s];
    return (flat ? boxGeo(w - 1.2 * t, t, d) : boxGeo(t, h / 2 - 1.2 * t, d)).translate(x, y, d / 2);
  });
}
