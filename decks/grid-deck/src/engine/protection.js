// The substation's protections: the mesh fence round the slab with its gate and padlock (forbid, s09), the
// switchgear cabinet holding the three modular lever breakers under the busbar (block, s10), and the test bench
// at the outlet with its probes clipped to a red lead (prove, s11). docs/model.md: Fence and gate, Breakers,
// Test bench. Built in world coordinates from LAYOUT: the group stays at the origin, every mesh sits where
// LAYOUT puts it, so a leader's or a point's position is world too.
import * as THREE from "three";
import { WHITE, INK, bake, clipY, crease, plate, joinGeometries, ring, roundRect } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT as L, v } from "../layout.js";

const S = L.substation;
const F = L.fence;
const TOP = S.top; // the slab's top: the foot of the fence, the cabinet's and the bench's plinths
const RAD = Math.PI / 180;
const Y = new THREE.Vector3(0, 1, 0);
const X = new THREE.Vector3(1, 0, 0);
const GENS = ["nuclear", "turbine", "solar"]; // left to right on the rail, one per incoming bay

// ---------- geometry helpers (geometries only: a part joins them into one mesh per look) ----------

const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

// A round rod from p to q
function rod(p, q, r, seg = 10) {
  const d = q.clone().sub(p);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()));
  return g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
}

// A short cylinder whose axis runs along z (a screw head, a dial case), its back face at z
function disc(r, h, x, y, z, seg = 20) {
  return new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2).translate(x, y, z + h / 2);
}

// A torus facing +z (a bezel) at (x, y, z)
const hoop = (r, tube, x, y, z, seg = 32) => new THREE.TorusGeometry(r, tube, 6, seg).translate(x, y, z);

// A rounded plate (kit plate's shape) as a geometry, face towards +z, centred at (x, y), from z to z + d
function slab(w, h, d, r, x, y, z, border = 0) {
  const s = roundRect(w, h, r);
  if (border > 0) s.holes.push(roundRect(w - 2 * border, h - 2 * border, Math.max(0.005, r - border)));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 }).translate(x, y, z);
}

// One mesh from many geometries
const part = (geos, tags, color = WHITE) => mesh(joinGeometries(geos.filter(Boolean)), color, tags);

// The baked mesh carrying exactly these tags (a leader hangs on it, so energizing a wire never lights it)
const exact = (g, tags) => g.children.find((m) => m.userData.baked && (m.userData.tags || []).join() === tags.join() && m.userData.role !== 2);

// Chain-link mesh in a rectangle of a vertical plane: two families of 45° wires (creased bars, so they draw as
// continuous lines whatever the angle). o: the panel's lower-left corner, d: its unit direction along the
// ground, length len, height h, pitch p between parallel wires
function chainLink(o, d, len, h, p, w = 0.026) {
  const geos = [];
  const at = (u, y) => o.clone().addScaledVector(d, u).add(new THREE.Vector3(0, y, 0));
  for (let c = -h + p / 2; c < len; c += p) {
    // rising wires: y = u - c
    const a0 = Math.max(0, c), a1 = Math.min(len, c + h);
    if (a1 - a0 > 0.02) geos.push(crease(at(a0, a0 - c), at(a1, a1 - c), w, w));
  }
  for (let c = p / 2; c < len + h; c += p) {
    // falling wires: y = c - u
    const a0 = Math.max(0, c - h), a1 = Math.min(len, c);
    if (a1 - a0 > 0.02) geos.push(crease(at(a0, c - a0), at(a1, c - a1), w, w));
  }
  return geos;
}

// ---------- the fence and gate ----------

const x0 = S.slab.min.x + F.inset, x1 = S.slab.max.x - F.inset;
const z0 = S.slab.min.z + F.inset, z1 = S.slab.max.z - F.inset;
const H = F.height;
const YT = TOP + H; // top of the posts
const RAIL = YT - 0.1; // the top rail
const LOW = TOP + 0.16; // the bottom tension rail
const MESH = [LOW + 0.03, RAIL - 0.04]; // the chain link between them
const PITCH = 0.38;

function buildFence() {
  const g = new THREE.Group();
  g.name = "fence";
  const T = ["fence"];
  // The four sides as runs between posts; the front run stops at the gate posts
  const runs = [
    [v(x0, 0, z1), v(F.gate.x0, 0, z1)],
    [v(F.gate.x1, 0, z1), v(x1, 0, z1)],
    [v(x1, 0, z1), v(x1, 0, z0)],
    [v(x1, 0, z0), v(x0, 0, z0)],
    [v(x0, 0, z0), v(x0, 0, z1)],
  ];
  const heavy = new Set([`${x0},${z1}`, `${x1},${z1}`, `${x1},${z0}`, `${x0},${z0}`, `${F.gate.x0},${z1}`, `${F.gate.x1},${z1}`]);
  const posts = new Map();
  const steel = [], wire = [];
  runs.forEach(([a, b]) => {
    const len = a.distanceTo(b);
    const d = b.clone().sub(a).normalize();
    const n = Math.max(1, Math.round(len / 2.4));
    for (let i = 0; i <= n; i++) {
      const p = a.clone().lerp(b, i / n);
      posts.set(`${+p.x.toFixed(3)},${+p.z.toFixed(3)}`, p);
    }
    // Rails run the whole side through the post collars
    steel.push(rod(v(a.x, RAIL, a.z), v(b.x, RAIL, b.z), 0.032, 8));
    steel.push(rod(v(a.x, LOW, a.z), v(b.x, LOW, b.z), 0.016, 6));
    // Chain link between each pair of posts, clear of the post bodies
    for (let i = 0; i < n; i++) {
      const pa = a.clone().lerp(b, i / n), pb = a.clone().lerp(b, (i + 1) / n);
      const inset = 0.09;
      const o = pa.clone().addScaledVector(d, inset).setY(MESH[0]);
      wire.push(...chainLink(o, d, pa.distanceTo(pb) - 2 * inset, MESH[1] - MESH[0], PITCH));
      // Stretcher bars at each end of the panel
      [inset, pa.distanceTo(pb) - inset].forEach((u) => {
        const q = pa.clone().addScaledVector(d, u);
        steel.push(rod(v(q.x, MESH[0], q.z), v(q.x, MESH[1], q.z), 0.012, 5));
      });
    }
  });
  posts.forEach((p, key) => {
    const r = heavy.has(key) ? 0.065 : 0.05;
    steel.push(rod(v(p.x, TOP, p.z), v(p.x, YT - 0.03, p.z), r, 12));
    steel.push(new THREE.SphereGeometry(r * 1.15, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(p.x, YT - 0.03, p.z)); // dome cap
    steel.push(ring(r + 0.012, 0.014, RAIL, Math.PI * 2).translate(p.x, 0, p.z)); // rail collar
    steel.push(ring(r + 0.01, 0.012, LOW, Math.PI * 2).translate(p.x, 0, p.z)); // lower band
    steel.push(new THREE.CylinderGeometry(r * 1.7, r * 1.9, 0.04, 12).translate(p.x, TOP + 0.02, p.z)); // foot flange
  });
  g.add(part(steel, T), part(wire, T));

  // The gate leaf hangs on the post at gate.x0 and swings out (towards +z) about its hinge
  const gate = new THREE.Group();
  gate.name = "gate-leaf";
  const hingeX = F.gate.x0 + 0.1;
  gate.position.set(hingeX, 0, z1);
  const GT = ["fence", "gate"];
  const gw = F.gate.x1 - 0.1 - hingeX - 0.02; // leaf width, clear of the latch post
  const yb = TOP + 0.12, yt = YT - 0.12, ym = (yb + yt) / 2;
  const frame = [
    rod(v(0.03, yb, 0), v(0.03, yt, 0), 0.03),
    rod(v(gw, yb, 0), v(gw, yt, 0), 0.03),
    rod(v(0.03, yb, 0), v(gw, yb, 0), 0.03),
    rod(v(0.03, yt, 0), v(gw, yt, 0), 0.03),
    rod(v(0.03, ym, 0), v(gw, ym, 0), 0.024),
    // corner gussets
    ...[[0.03, yb, 1, 1], [gw, yb, -1, 1], [0.03, yt, 1, -1], [gw, yt, -1, -1]].map(([x, y, sx, sy]) =>
      rod(v(x, y + sy * 0.14, 0), v(x + sx * 0.14, y, 0), 0.012, 5),
    ),
    // hinge knuckles on the leaf and their straps
    ...[yb + 0.25, yt - 0.25].flatMap((y) => [rod(v(-0.1, y, 0), v(0.03, y, 0), 0.016, 6), new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12).translate(0, y, 0)]),
    // the drop latch on the free edge, reaching to the latch post
    bx(0.14, 0.05, 0.03, gw + 0.07, ym + 0.32, 0),
    new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6).translate(gw + 0.02, ym + 0.2, 0.04),
  ];
  const leafWire = [
    ...chainLink(v(0.06, yb + 0.03, 0), X, gw - 0.09, ym - yb - 0.06, PITCH),
    ...chainLink(v(0.06, ym + 0.03, 0), X, gw - 0.09, yt - ym - 0.06, PITCH),
  ];
  gate.add(part(frame, GT), part(leafWire, GT));
  // The fixed hinge brackets on the post (the fence's, they do not swing)
  g.add(part([yb + 0.25, yt - 0.25].map((y) => bx(0.1, 0.05, 0.05, F.gate.x0 + 0.06, y, z1)), GT));

  // The group lockout hasp on the latch, front side (subject-lockout.JPEG; all white, no red): a collar on the
  // latch post, two ears (the post's and the leaf's) whose holes line up when the gate is shut, a steel scissor
  // hasp hooked through them (two jaws, two plates with six holes), four padlocks of different shapes through four
  // holes (one per authorised holder), one blank tag. Symbolic size (K) so it reads at the s09 shot
  const lock = new THREE.Group();
  lock.name = "padlock";
  const PT = ["fence", "gate", "padlock"];
  const lw = [], lk = []; // white, ink
  const K = 1.2;
  const hang = v(F.gate.x1 - 0.08, ym + 0.5, z1 + 0.11); // where the jaws pass through the ears' holes
  const HM = new THREE.Matrix4().makeTranslation(hang.x, hang.y, hang.z).multiply(new THREE.Matrix4().makeScale(K, K, K));
  const put = (geo, m = HM) => geo.applyMatrix4(m);
  lw.push(ring(0.065 + 0.012, 0.014, hang.y, Math.PI * 2).translate(F.gate.x1, 0, z1)); // collar on the latch post
  // The ears: plates standing out towards +z, rounded tips, a hole each at the hanging point
  [-0.036, 0.036].forEach((ex) => {
    const s = roundRect(0.13, 0.085, 0.036);
    const hole = new THREE.Path();
    hole.absarc(0.03, 0, 0.022, 0, Math.PI * 2, true);
    s.holes.push(hole);
    const ear = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false, curveSegments: 6 }).translate(-0.03, 0, 0);
    lw.push(put(ear.rotateY(-Math.PI / 2).translate(ex + 0.006, 0, 0)));
  });
  // The hasp, tilted as it hangs (its lower end towards the leaf): jaws, plates, pivot rivet, in its own frame
  const R = 0.07, PIV = -2 * R + 0.012; // jaw radius, the plates' pivot below the hanging point
  const TILT = new THREE.Matrix4().makeRotationZ(-28 * RAD);
  const HT = HM.clone().multiply(TILT);
  const holes = [0, 1, 2].flatMap((i) => [v(-0.07, PIV - 0.12 - 0.14 * i, 0), v(0.07, PIV - 0.12 - 0.14 * i, 0)]);
  const plate = (w, h, r, dx, dy) => {
    const s = roundRect(w, h, r);
    s.holes.push(...holes.map((p) => {
      const c = new THREE.Path();
      c.absarc(p.x - dx, p.y - dy, 0.03, 0, Math.PI * 2, true);
      return c;
    }));
    return new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false, curveSegments: 8 }).translate(dx, dy, 0);
  };
  lw.push(
    put(plate(0.22, 0.5, 0.075, 0, PIV - 0.22), HT), // the front plate
    put(plate(0.22, 0.5, 0.09, 0, PIV - 0.25).translate(0, 0, -0.012), HT), // the back plate, the other half, its end showing
    put(new THREE.TorusGeometry(R, 0.011, 8, 32).translate(0, -R, 0.006), HT), // the front jaw, closed
    put(new THREE.TorusGeometry(R, 0.011, 8, 28, 1.6 * Math.PI).rotateZ(0.7 * Math.PI).translate(0.01, -R, -0.008), HT), // the back jaw
    put(disc(0.02, 0.012, 0, PIV + 0.005, 0.012, 14), HT), // pivot rivet
    put(hoop(0.02, 0.004, 0, PIV + 0.005, 0.024, 14), HT),
  );
  // The padlocks, each hanging straight down from its hole (the shackle's crown through the hole, the body turned
  // a little from the plate so its face reads), all of one orientation so they lie side by side. Local frame:
  // crown at the origin, shackle in the xy plane, the body's face towards +z
  const padlock = (kind) => {
    const w = [], k = [];
    const { rs, wr, legs, bw, bh, bt } = kind;
    const yb = -rs - legs; // the body's top
    w.push(new THREE.TorusGeometry(rs, wr, 6, 16, Math.PI).translate(0, -rs, 0));
    w.push(rod(v(-rs, -rs, 0), v(-rs, yb - 0.01, 0), wr, 8), rod(v(rs, -rs, 0), v(rs, yb - 0.01, 0), wr, 8));
    if (kind.shape === "laminated") {
      w.push(bx(bw, bh, bt, 0, yb - bh / 2, 0), bx(bw + 0.006, 0.012, bt + 0.006, 0, yb - 0.006, 0));
      for (let i = 1; i < 5; i++) w.push(crease(v(-bw / 2, yb - (i * bh) / 5, bt / 2), v(bw / 2, yb - (i * bh) / 5, bt / 2), 0.006, 0.006));
      k.push(disc(0.011, 0.004, 0, yb - bh + 0.03, bt / 2, 10), bx(0.006, 0.02, 0.004, 0, yb - bh + 0.018, bt / 2 + 0.002));
    } else if (kind.shape === "brass") {
      w.push(slab(bw, bh, bt, 0.038, 0, yb - bh / 2, -bt / 2), crease(v(-bw / 2 + 0.01, yb - 0.02, bt / 2), v(bw / 2 - 0.01, yb - 0.02, bt / 2), 0.006, 0.006));
      w.push(disc(0.022, 0.006, 0, yb - bh + 0.035, bt / 2, 16), hoop(0.022, 0.004, 0, yb - bh + 0.035, bt / 2 + 0.006, 16));
      k.push(bx(0.006, 0.026, 0.004, 0, yb - bh + 0.035, bt / 2 + 0.007));
    } else if (kind.shape === "safety") {
      w.push(slab(bw, bh, bt, 0.014, 0, yb - bh / 2, -bt / 2), slab(bw - 0.026, bh - 0.05, 0.004, 0.008, 0, yb - bh / 2 + 0.008, bt / 2, 0.006));
      k.push(bx(0.02, 0.005, 0.004, 0, yb - bh + 0.014, bt / 2 + 0.001));
    } else {
      // round body (a disc lock): the case, its rim, the keyway in the middle; a lug below for the tag
      const r = bw / 2, yc = yb - r + 0.006;
      w.push(disc(r, bt, 0, yc, -bt / 2, 28), hoop(r - 0.006, 0.005, 0, yc, bt / 2, 28), disc(0.016, 0.004, 0, yc, bt / 2, 12));
      w.push(rod(v(0, yc - r + 0.004, 0), v(0, yc - r - 0.018, 0), 0.01, 8));
      k.push(bx(0.005, 0.02, 0.004, 0, yc, bt / 2 + 0.004));
    }
    return { w, k };
  };
  const KINDS = [
    { shape: "laminated", rs: 0.034, wr: 0.009, legs: 0.09, bw: 0.12, bh: 0.1, bt: 0.048, turn: 52 },
    { shape: "safety", rs: 0.026, wr: 0.0075, legs: 0.17, bw: 0.084, bh: 0.135, bt: 0.04, turn: 46 },
    { shape: "brass", rs: 0.03, wr: 0.0085, legs: 0.095, bw: 0.11, bh: 0.12, bt: 0.042, turn: 56 },
    { shape: "round", rs: 0.022, wr: 0.008, legs: 0.075, bw: 0.12, bh: 0.12, bt: 0.046, turn: 48 },
  ];
  // Through the three holes of the column on the lower edge and the lowest of the other: they hang clear of the plate
  [holes[1], holes[3], holes[5], holes[4]].forEach((h, i) => {
    const c = h.clone().applyMatrix4(TILT).add(v(0, 0.03 - 0.011, 0)); // the crown rests on the hole's top edge
    const m = HM.clone().multiply(new THREE.Matrix4().makeTranslation(c.x, c.y, c.z)).multiply(new THREE.Matrix4().makeRotationY(KINDS[i].turn * RAD));
    const p = padlock(KINDS[i]);
    lw.push(...p.w.map((g) => put(g, m)));
    lk.push(...p.k.map((g) => put(g, m)));
    if (KINDS[i].shape === "round") {
      // The blank tag: a split ring through the lug, a card with clipped corners and a ringed eyelet
      const ty = -KINDS[i].rs - KINDS[i].legs - KINDS[i].bw - 0.02;
      const tm = m.clone().multiply(new THREE.Matrix4().makeTranslation(0, ty, 0)).multiply(new THREE.Matrix4().makeRotationY(-30 * RAD));
      const card = new THREE.Shape([[-0.045, -0.035], [-0.018, -0.008], [0.018, -0.008], [0.045, -0.035], [0.045, -0.16], [-0.045, -0.16]].map(([a, b]) => new THREE.Vector2(a, b)));
      const eye = new THREE.Path();
      eye.absarc(0, -0.028, 0.009, 0, Math.PI * 2, true);
      card.holes.push(eye);
      lw.push(
        put(new THREE.TorusGeometry(0.016, 0.0045, 6, 16).rotateY(Math.PI / 2).translate(0, -0.012, 0), tm),
        put(new THREE.ExtrudeGeometry(card, { depth: 0.006, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -0.003), tm),
        put(hoop(0.013, 0.0035, 0, -0.028, 0.004, 14), tm),
      );
    }
  });
  lock.add(part(lw, PT), part(lk, PT, INK));
  g.add(gate, lock);
  bake(gate);
  bake(lock);
  bake(g, { keep: [gate, lock] });
  return { g, gate, lock };
}

// ---------- the breakers' cabinet ----------

const C = S.breakers; // the cabinet's foot, centred, front towards +z
const CW = 1.3, CD = 0.7, CH = 2.0, PL = 0.12;
const cx = C.x;
const cy0 = C.y + PL, cy1 = cy0 + CH; // the box from its plinth up
const cz0 = C.z - CD / 2, cz1 = C.z + CD / 2; // back and front
const WALL = 0.04;
const MOUNT = cz0 + WALL + 0.015; // the mounting plate's face: the rail's back
const YC = cy0 + 1.08; // the breakers' centre height
const PITCH_B = 0.265, WB = 0.245; // breaker spacing and width (one module)
// Each breaker stands over its floor gland, where the substation's supply cable comes up (LAYOUT glands)
const BX = GENS.map((g) => S.glands[g].x);
const ZW = S.glands.turbine.z; // the plane the wires run in (the breakers' terminal openings, the glands)
const BUS = YC + 0.31 + 0.27; // the busbar's underside
const FLOOR = cy0 + 0.04; // the cabinet floor's top
const GLAND = S.glands.turbine.y; // the glands' tops: where the lower wires end
const WIRE_TOP = YC - 0.31 + 0.03; // the lower wires start inside the breakers' bottom openings

// One modular breaker's body: a side profile (stepped: terminal shoulders, the raised front with the lever)
// extruded across one module's width, with its rail groove at the back. Local z from the rail's back, y from
// the breaker's centre
const PROFILE = [
  [0, -0.31], [0.22, -0.31], [0.24, -0.29], [0.24, -0.19], [0.38, -0.19], [0.4, -0.17],
  [0.4, 0.17], [0.38, 0.19], [0.24, 0.19], [0.24, 0.29], [0.22, 0.31], [0, 0.31],
  [0, 0.13], [0.055, 0.13], [0.055, -0.13], [0, -0.13],
];
function breakerBody(x) {
  const shape = new THREE.Shape(PROFILE.map(([u, w]) => new THREE.Vector2(u, w)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: WB, bevelEnabled: false });
  // shape (u, w, depth) → world (z, y, -x): a rotation, so the faces keep their winding
  geo.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), Y, new THREE.Vector3(-1, 0, 0)));
  return geo.translate(x + WB / 2, YC, MOUNT);
}

// A cross-slot screw head on a face towards +z
function screw(x, y, z, r = 0.04) {
  return {
    head: [disc(r, 0.018, x, y, z, 28), hoop(r + 0.004, 0.006, x, y, z + 0.004, 28)],
    slot: [crease(v(x - r * 0.65, y, z + 0.02), v(x + r * 0.65, y, z + 0.02), 0.009, 0.009), crease(v(x, y - r * 0.65, z + 0.02), v(x, y + r * 0.65, z + 0.02), 0.009, 0.009)],
  };
}

const UP = 0.9, DOWN = Math.PI - 0.9; // the lever's angle from vertical: closed (up) and tripped (down)
const LEVER_Y = YC - 0.03, LEVER_Z = MOUNT + 0.395;

function buildBreakers(root) {
  const BT = ["breakers"];
  const box = [], ink = [];
  // Cabinet: plinth, back, sides, floor, roof with a drip lip, the front flange round the open front
  box.push(
    bx(CW - 0.1, PL, CD - 0.1, cx, C.y + PL / 2, C.z),
    bx(CW, CH, WALL, cx, (cy0 + cy1) / 2, cz0 + WALL / 2),
    bx(WALL, CH, CD, cx - CW / 2 + WALL / 2, (cy0 + cy1) / 2, C.z),
    bx(WALL, CH, CD, cx + CW / 2 - WALL / 2, (cy0 + cy1) / 2, C.z),
    bx(CW, 0.04, CD, cx, cy0 + 0.02, C.z),
    bx(CW + 0.08, 0.05, CD + 0.06, cx, cy1 + 0.025, C.z + 0.01),
    slab(CW, CH, 0.025, 0.03, cx, (cy0 + cy1) / 2, cz1 - 0.025, 0.06),
    slab(CW - 0.2, CH - 0.24, 0.015, 0.02, cx, (cy0 + cy1) / 2 + 0.02, cz0 + WALL), // mounting plate
  );
  // Louvres on the left wall (the side the three-quarter shots see), creased so they read as slats
  for (const yl of [cy1 - 0.25, cy0 + 0.35])
    for (let i = 0; i < 4; i++) box.push(crease(v(cx - CW / 2 - 0.006, yl - i * 0.06, cz0 + 0.18), v(cx - CW / 2 - 0.006, yl - i * 0.06, cz1 - 0.18), 0.03, 0.03));
  // Mounting-plate screws in its corners
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const s = screw(cx + sx * (CW / 2 - 0.17), (cy0 + cy1) / 2 + 0.02 + sy * (CH / 2 - 0.19), MOUNT, 0.025);
    box.push(...s.head);
    ink.push(...s.slot);
  }

  // DIN rail (top hat): base on the plate, two walls, two lips the breakers clip onto; slots at its ends
  const RL = 1.05;
  box.push(
    bx(RL, 0.2, 0.01, cx, YC, MOUNT + 0.005),
    bx(RL, 0.01, 0.05, cx, YC + 0.095, MOUNT + 0.03),
    bx(RL, 0.01, 0.05, cx, YC - 0.095, MOUNT + 0.03),
    bx(RL, 0.035, 0.01, cx, YC + 0.1125, MOUNT + 0.05),
    bx(RL, 0.035, 0.01, cx, YC - 0.1125, MOUNT + 0.05),
  );
  for (const sx of [-1, 1]) {
    ink.push(slab(0.11, 0.04, 0.004, 0.02, cx + sx * 0.47, YC, MOUNT + 0.01));
    const s = screw(cx + sx * 0.47, YC, MOUNT + 0.012, 0.018);
    box.push(...s.head);
    // end stops beside the outer breakers
    box.push(bx(0.05, 0.3, 0.16, cx + sx * (PITCH_B + WB / 2 + 0.035), YC, MOUNT + 0.08));
    box.push(disc(0.012, 0.01, cx + sx * (PITCH_B + WB / 2 + 0.035), YC + 0.09, MOUNT + 0.16, 10));
  }

  // A slotted wiring duct under the breakers, as in a real panel: the lower wires drop from the breakers into its
  // top and leave its underside for the glands (the wires themselves run whole behind its cover). The cover's
  // fingers are dark slits standing proud of its face, never flush with it
  const DUCT = { w: 1.05, h: 0.12, top: YC - 0.41, front: ZW + 0.06 };
  const ductD = DUCT.front - MOUNT;
  const ductZ = MOUNT + ductD / 2;
  box.push(
    bx(DUCT.w, DUCT.h, ductD, cx, DUCT.top - DUCT.h / 2, ductZ),
    bx(DUCT.w + 0.02, 0.016, ductD + 0.012, cx, DUCT.top + 0.008, ductZ + 0.006), // the lid
  );
  for (let sx = -DUCT.w / 2 + 0.03; sx <= DUCT.w / 2 - 0.03 + 1e-6; sx += 0.035) {
    ink.push(bx(0.008, 0.07, 0.004, cx + sx, DUCT.top - 0.016 - 0.035, DUCT.front + 0.002));
  }

  // Glands on the floor where the lower wires leave for their generators' supply cables
  BX.forEach((x) => {
    box.push(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 6).translate(x, FLOOR + 0.01, ZW));
    box.push(new THREE.CylinderGeometry(0.036, 0.04, 0.04, 14).translate(x, FLOOR + 0.02, ZW));
  });
  box.push(slab(CW - 0.2, 0.2, 0.01, 0.02, cx, 0, 0).rotateX(-Math.PI / 2).translate(0, FLOOR, ZW)); // gland plate

  // The door, swung wide on its right-hand hinges: its inner face (stiffener frame, document pocket) shows
  const door = new THREE.Group();
  door.position.set(cx + CW / 2 + 0.015, (cy0 + cy1) / 2, cz1 + 0.01);
  const dw = CW - 0.02;
  door.add(
    part(
      [
        bx(dw, CH - 0.02, 0.03, -dw / 2, 0, 0),
        slab(dw - 0.14, CH - 0.16, 0.03, 0.03, -dw / 2, 0, -0.045, 0.05), // stiffener frame
        slab(0.5, 0.36, 0.025, 0.02, -dw / 2, 0.45, -0.04), // document pocket
        bx(0.42, 0.018, 0.028, -dw / 2, 0.6, -0.042),
        bx(0.05, 0.22, 0.05, -dw + 0.1, 0, 0.04), // handle (outside)
        ...[-0.7, 0.7].map((y) => new THREE.CylinderGeometry(0.022, 0.022, 0.16, 12).translate(0, y, 0)),
        // gasket channel round the inner edge
        slab(dw - 0.04, CH - 0.06, 0.012, 0.03, -dw / 2, 0, -0.027, 0.02),
      ],
      BT,
    ),
  );
  door.rotation.y = 160 * RAD;
  root.add(door);

  // The three breakers: body, seams, terminal screws and openings, label window, lever cradle, test dot
  const levers = {};
  GENS.forEach((gname, i) => {
    const x = BX[i];
    const T = ["breakers", `breaker:${gname}`];
    const body = [breakerBody(x)], dark = [];
    const sx = x + 0.055; // the shells' seam, right of centre
    body.push(
      crease(v(sx, YC + 0.31 + 0.004, MOUNT + 0.01), v(sx, YC + 0.31 + 0.004, MOUNT + 0.235), 0.01, 0.01),
      crease(v(sx, YC + 0.2, MOUNT + 0.244), v(sx, YC + 0.3, MOUNT + 0.244), 0.01, 0.01),
      crease(v(sx, YC - 0.3, MOUNT + 0.244), v(sx, YC - 0.2, MOUNT + 0.244), 0.01, 0.01),
      crease(v(sx, YC + 0.07, MOUNT + 0.404), v(sx, YC + 0.17, MOUNT + 0.404), 0.01, 0.01),
      crease(v(sx, YC - 0.17, MOUNT + 0.404), v(sx, YC - 0.12, MOUNT + 0.404), 0.01, 0.01),
    );
    // terminal screws on the shoulders, top and bottom, clear of the chamfers and the raised front
    for (const sy of [1, -1]) {
      const s = screw(x, YC + sy * 0.24, MOUNT + 0.24);
      body.push(...s.head);
      dark.push(...s.slot);
    }
    // the top face's terminal opening and clamp slot (the shots from above see it); the wires enter the faces plain
    dark.push(bx(0.08, 0.006, 0.07, x, YC + 0.312, ZW));
    body.push(bx(0.12, 0.01, 0.03, x - 0.02, YC + 0.314, MOUNT + 0.05));
    // label window above the lever (blank: no lettering)
    body.push(slab(0.15, 0.05, 0.008, 0.008, x - 0.01, YC + 0.12, MOUNT + 0.4, 0.012));
    // lever cradle: cheeks either side of the hub, the recess behind it, the hub itself
    body.push(
      bx(0.02, 0.13, 0.03, x - 0.07, LEVER_Y, MOUNT + 0.412),
      bx(0.02, 0.13, 0.03, x + 0.07, LEVER_Y, MOUNT + 0.412),
      new THREE.CylinderGeometry(0.042, 0.042, 0.12, 20).rotateZ(Math.PI / 2).translate(x, LEVER_Y, LEVER_Z),
    );
    dark.push(bx(0.12, 0.12, 0.004, x, LEVER_Y, MOUNT + 0.401));
    // test dot (no DIN clip slider under the body: from the front it peeks out round the lower wire)
    dark.push(disc(0.011, 0.006, x - 0.09, LEVER_Y - 0.1, MOUNT + 0.4, 10));
    root.add(part(body, T), part(dark, T, INK));

    // The lever: a paddle on the hub, its grip with an inset window; pivots about x
    const lever = new THREE.Group();
    lever.name = `lever-${gname}`;
    lever.position.set(x, LEVER_Y, LEVER_Z);
    const LT = [...T, "lever"];
    lever.add(
      part([bx(0.1, 0.13, 0.034, 0, 0.075, 0), bx(0.112, 0.032, 0.05, 0, 0.14, 0)], LT),
      part([bx(0.06, 0.006, 0.026, 0, 0.158, 0)], LT, INK),
    );
    lever.rotation.x = UP;
    root.add(lever);
    levers[gname] = lever;

    // Wires: the dropper from the busbar into the top terminal (live with the busbar) and the lower wire to the
    // floor gland, towards its own generator
    // The turbine's own wire carries no conductor tag: the role lens lights its overlay instead (below), which the
    // trip cuts away, so the wire beneath shows grey while the busbar and the other two stay red
    const gl = S.glands[gname];
    root.add(mesh(rod(v(x, BUS, ZW), v(x, YC + 0.31 - 0.03, ZW), 0.018, 24), WHITE, ["breakers", "conductor", "conductor:busbar"]));
    const own = gname === "turbine" ? ["breakers", "wire:turbine"] : ["breakers", "conductor", `conductor:${gname}`];
    root.add(mesh(rod(v(gl.x, WIRE_TOP, gl.z), v(gl.x, gl.y, gl.z), 0.02, 24), WHITE, own));
  });

  // The busbar along the top, on two standoff insulators; three taps rise from it through the roof bushings
  // (one per phase, LAYOUT busbarOut), where the conductors to the outgoing gantry start
  const ROOF = cy1 + 0.05, JOG = cy1 - 0.12;
  const bus = [
    bx(1.2, 0.07, 0.025, cx, BUS + 0.035, ZW),
    ...BX.map((x) => new THREE.CylinderGeometry(0.03, 0.03, 0.018, 6).translate(x, BUS + 0.079, ZW)), // dropper bolts
  ];
  S.busbarOut.forEach((o) => {
    bus.push(
      new THREE.CylinderGeometry(0.03, 0.03, 0.018, 6).translate(o.x, BUS + 0.079, ZW), // tap bolt
      rod(v(o.x, BUS + 0.07, ZW), v(o.x, JOG, ZW), 0.018, 12),
      new THREE.SphereGeometry(0.018, 10, 6).translate(o.x, JOG, ZW),
      rod(v(o.x, JOG, ZW), v(o.x, JOG, o.z), 0.018, 12),
      new THREE.SphereGeometry(0.018, 10, 6).translate(o.x, JOG, o.z),
      rod(v(o.x, JOG, o.z), v(o.x, o.y, o.z), 0.016, 12), // up through the bushing to its terminal
      new THREE.CylinderGeometry(0.022, 0.022, 0.012, 12).translate(o.x, o.y - 0.006, o.z), // terminal cap
    );
  });
  root.add(part(bus, ["breakers", "conductor", "conductor:busbar"]));
  const stand = [];
  for (const x of [cx - 0.5, cx + 0.47]) {
    const z0s = MOUNT, z1s = ZW - 0.0125;
    stand.push(new THREE.CylinderGeometry(0.035, 0.035, z1s - z0s, 14).rotateX(Math.PI / 2).translate(x, BUS + 0.035, (z0s + z1s) / 2));
    for (let k = 1; k <= 2; k++) stand.push(hoop(0.045, 0.01, x, BUS + 0.035, z0s + (k * (z1s - z0s)) / 3, 16));
  }
  // Roof bushings: a flange on the roof, a core with three sheds, up to the terminal cap
  S.busbarOut.forEach((o) => {
    stand.push(
      new THREE.CylinderGeometry(0.07, 0.075, 0.02, 18).translate(o.x, ROOF + 0.01, o.z),
      new THREE.CylinderGeometry(0.03, 0.034, o.y - 0.012 - ROOF - 0.02, 14).translate(o.x, (ROOF + 0.02 + o.y - 0.012) / 2, o.z),
      ...[0.25, 0.5, 0.75].map((f) => new THREE.CylinderGeometry(0.055, 0.055, 0.012, 18).translate(o.x, ROOF + 0.02 + f * (o.y - 0.012 - ROOF - 0.02), o.z)),
    );
  });
  root.add(part(stand, BT));

  // The cabinet and its fixings
  root.add(part(box, BT), part(ink, BT, INK));

  // The red that drains from the turbine's lower wire: an overlay just over it, a conductor like the others (red
  // only where a stop energizes the conductors, white elsewhere), cut from the top as trip rises
  const gt = S.glands.turbine;
  const overlay = mesh(rod(v(gt.x, WIRE_TOP, gt.z), v(gt.x, gt.y, gt.z), 0.0235, 24), WHITE, ["breakers", "conductor", "conductor:turbine"]);
  overlay.name = "drain";
  root.add(overlay);
  return { levers, overlay };
}

// ---------- the test bench ----------

const B = L.bench.at;
const BW = 1.6, BD = 0.7, BH = 1.9, BP = 0.15;
const bz1 = B.z + 0.35; // its face
const by0 = B.y + BP, by1 = by0 + BH;
const PANEL = bz1 + 0.01; // the panel's face, where dials, lamps and jacks sit
const DIALS = [v(B.x - 0.4, by0 + 1.47, PANEL), v(B.x + 0.4, by0 + 1.5, PANEL)];
const LAMPS = [v(B.x - 0.55, by0 + 1.0, PANEL), v(B.x - 0.05, by0 + 1.05, PANEL), v(B.x + 0.45, by0 + 1.1, PANEL)];
const NEEDLE_REST = -50, NEEDLE_UP = [32, 20];

// A panel meter facing +z at c: case, bezel, face, scale arc and ticks, the mirror band; the needle apart
function dialParts(c) {
  const r = 0.25, piv = v(c.x, c.y - 0.08, c.z + 0.07);
  const wht = [
    disc(r + 0.01, 0.05, c.x, c.y, c.z, 32),
    hoop(r - 0.002, 0.022, c.x, c.y, c.z + 0.06, 40),
    disc(r - 0.02, 0.01, c.x, c.y, c.z + 0.045, 32),
    new THREE.TorusGeometry(0.19, 0.004, 4, 24, Math.PI / 2).rotateZ(Math.PI / 4).translate(piv.x, piv.y, c.z + 0.057),
    disc(0.018, 0.012, c.x, c.y - r + 0.05, c.z + 0.055, 10), // zero-adjust screw
  ];
  // the mirror band: a low hill raised on the face below the needle's sweep
  const hill = new THREE.Shape();
  hill.moveTo(-0.16, -0.035);
  hill.quadraticCurveTo(-0.07, -0.03, -0.04, 0.0);
  hill.quadraticCurveTo(0.0, 0.035, 0.05, 0.005);
  hill.quadraticCurveTo(0.09, -0.02, 0.16, -0.01);
  hill.lineTo(0.17, -0.1);
  hill.lineTo(-0.17, -0.1);
  wht.push(new THREE.ExtrudeGeometry(hill, { depth: 0.006, bevelEnabled: false, curveSegments: 6 }).translate(c.x, c.y - 0.06, c.z + 0.055));
  const dark = [];
  for (let i = 0; i <= 8; i++) {
    const a = (-45 + i * 11.25) * RAD, l = i % 2 ? 0.025 : 0.045;
    const p = (rr) => v(piv.x + rr * Math.sin(a), piv.y + rr * Math.cos(a), c.z + 0.058);
    dark.push(crease(p(0.2), p(0.2 + l), 0.008, 0.008));
  }
  return { wht, dark, piv };
}

function buildBench(root) {
  const T = ["bench"];
  const wht = [], dark = [];
  // Cabinet on its plinth, the lid, the framed panel, the frame's corner screws
  wht.push(
    bx(BW - 0.1, BP, BD - 0.1, B.x, B.y + BP / 2, B.z),
    bx(BW, BH, BD, B.x, (by0 + by1) / 2, B.z),
    bx(BW + 0.06, 0.05, BD + 0.06, B.x, by1 + 0.025, B.z),
    slab(BW - 0.1, BH - 0.15, 0.03, 0.03, B.x, (by0 + by1) / 2, bz1, 0.07),
    slab(BW - 0.26, BH - 0.31, 0.01, 0.02, B.x, (by0 + by1) / 2, bz1),
  );
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const s = screw(B.x + sx * (BW / 2 - 0.085), (by0 + by1) / 2 + sy * (BH / 2 - 0.11), bz1 + 0.03, 0.02);
    wht.push(...s.head);
    dark.push(...s.slot);
  }
  const needles = DIALS.map((c) => {
    const d = dialParts(c);
    wht.push(...d.wht);
    dark.push(...d.dark);
    const n = new THREE.Group();
    n.position.copy(d.piv);
    n.add(part([bx(0.012, 0.21, 0.006, 0, 0.1, 0.006), bx(0.03, 0.05, 0.006, 0, -0.03, 0.006)], T, INK), part([disc(0.022, 0.014, 0, 0, 0, 14)], T));
    n.rotation.z = -NEEDLE_REST * RAD;
    root.add(n);
    return n;
  });
  root.add(part(wht, T), part(dark, T, INK));

  // Lamps: hex nut, holder, dome lens; the lit insert (energy red) covers the lens when the bench reads
  const LT = ["bench", "lamp"];
  const lamp = [];
  const inserts = LAMPS.map((p) => {
    lamp.push(
      new THREE.CylinderGeometry(0.08, 0.08, 0.025, 6).rotateX(Math.PI / 2).translate(p.x, p.y, p.z + 0.0125),
      disc(0.062, 0.04, p.x, p.y, p.z + 0.025, 20),
      hoop(0.062, 0.008, p.x, p.y, p.z + 0.065, 20),
      new THREE.SphereGeometry(0.05, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(p.x, p.y, p.z + 0.065),
    );
    const ins = mesh(new THREE.SphereGeometry(0.054, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(p.x, p.y, p.z + 0.064), WHITE, ["bench", "lamp", "lit"]);
    ins.visible = false;
    root.add(ins);
    return ins;
  });
  root.add(part(lamp, LT));

  // The red lead, sampled from the outgoing bay: from one stand-off insulator to the other across the face
  const A = L.bench.lead.from, Z = L.bench.lead.to;
  const sag = (t) => A.clone().lerp(Z, t).add(new THREE.Vector3(0, -0.05 * Math.sin(Math.PI * t), 0));
  const lead = new THREE.CatmullRomCurve3([0, 0.25, 0.5, 0.75, 1].map(sag));
  root.add(mesh(new THREE.TubeGeometry(lead, 64, 0.022, 10), WHITE, ["bench", "conductor", "conductor:bench"]));
  const posts = [];
  for (const e of [A, Z]) {
    const ins0 = e.y - 0.26;
    posts.push(
      new THREE.CylinderGeometry(0.09, 0.1, 0.03, 16).translate(e.x, TOP + 0.015, e.z),
      rod(v(e.x, TOP, e.z), v(e.x, ins0, e.z), 0.035, 12),
      new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12).translate(e.x, ins0 + 0.015, e.z),
      new THREE.CylinderGeometry(0.028, 0.028, 0.22, 12).translate(e.x, ins0 + 0.13, e.z),
      ...[0.07, 0.13, 0.19].map((h) => new THREE.CylinderGeometry(0.07, 0.07, 0.016, 18).translate(e.x, ins0 + h, e.z)),
      new THREE.CylinderGeometry(0.04, 0.045, 0.03, 14).translate(e.x, e.y - 0.035, e.z), // cap the lead lands on
      new THREE.CylinderGeometry(0.03, 0.03, 0.06, 12).rotateZ(Math.PI / 2).translate(e.x, e.y, e.z), // clamp
    );
  }
  root.add(part(posts, T));

  // Two probes: a jack on the panel below the lead, a looped cord, an alligator clip biting the lead
  const PT = ["bench", "probe"];
  const probe = [], teeth = [];
  [0.36, 0.7].forEach((u, k) => {
    const m = lead.getPointAt(u);
    const tan = lead.getTangentAt(u);
    // the clip hangs below the lead, right and back, its jaws across the wire
    const ax = v(0.38, -0.6, -0.28).normalize();
    const zz = tan.clone().sub(ax.clone().multiplyScalar(tan.dot(ax))).normalize();
    const yy = zz.clone().cross(ax).normalize();
    const M = new THREE.Matrix4().makeBasis(ax, yy, zz).setPosition(m);
    const jaw = (s) => {
      const sh = new THREE.Shape([[-0.045, 0.024], [0.2, 0.028], [0.2, 0.07], [0.06, 0.058], [-0.045, 0.042]].map(([a, b]) => new THREE.Vector2(a, s * b)));
      return new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: false }).translate(0, 0, -0.0225);
    };
    const clip = [
      jaw(1),
      jaw(-1),
      bx(0.14, 0.03, 0.04, 0.27, 0.055, 0).rotateZ(0.12),
      bx(0.14, 0.03, 0.04, 0.27, -0.055, 0).rotateZ(-0.12),
      new THREE.CylinderGeometry(0.012, 0.012, 0.07, 8).rotateX(Math.PI / 2).translate(0.2, 0, 0), // pivot pin
      new THREE.TorusGeometry(0.024, 0.006, 6, 14).translate(0.2, 0, 0.03), // spring
      new THREE.CylinderGeometry(0.032, 0.028, 0.12, 14).rotateZ(-Math.PI / 2).translate(0.39, 0, 0), // insulating boot
      new THREE.TorusGeometry(0.03, 0.006, 6, 14).rotateY(Math.PI / 2).translate(0.45, 0, 0),
    ].map((g) => g.applyMatrix4(M));
    probe.push(...clip);
    for (const s of [1, -1]) for (const a of [-0.025, 0.015, 0.055, 0.095]) {
      teeth.push(crease(v(a, s * 0.027, -0.02), v(a, s * 0.027, 0.02), 0.008, 0.008).applyMatrix4(M));
    }
    // The socket on the bench's panel (inside its frame, below the lead): an escutcheon plate, a hex nut, the
    // socket ring; the probe's plug seated in it, its sleeve and strain relief standing out towards +z
    const end = v(0.45, 0, 0).applyMatrix4(M);
    const jack = v(B.x + (k ? 0.5 : -0.55), by0 + 0.38, PANEL);
    const z = jack.z;
    probe.push(
      slab(0.16, 0.16, 0.01, 0.02, jack.x, jack.y, z, 0.025),
      slab(0.11, 0.11, 0.008, 0.015, jack.x, jack.y, z),
      new THREE.CylinderGeometry(0.06, 0.06, 0.02, 6).rotateX(Math.PI / 2).translate(jack.x, jack.y, z + 0.018),
      hoop(0.045, 0.009, jack.x, jack.y, z + 0.03, 20),
      disc(0.036, 0.03, jack.x, jack.y, z + 0.02, 18), // socket body
      disc(0.028, 0.07, jack.x, jack.y, z + 0.035, 16), // plug sleeve, seated
      hoop(0.03, 0.006, jack.x, jack.y, z + 0.06, 14),
      hoop(0.03, 0.006, jack.x, jack.y, z + 0.08, 14),
      new THREE.CylinderGeometry(0.014, 0.022, 0.04, 12).rotateX(Math.PI / 2).translate(jack.x, jack.y, z + 0.125), // strain relief
    );
    const tail = v(jack.x, jack.y, z + 0.145);
    const cord = new THREE.CatmullRomCurve3([
      end,
      end.clone().addScaledVector(ax, 0.08),
      v((end.x + jack.x) / 2 + (k ? 0.12 : 0.04), Math.min(end.y, jack.y) - 0.26, z + 0.2),
      v(jack.x, jack.y - 0.14, z + 0.22),
      v(jack.x, jack.y - 0.02, z + 0.19),
      tail,
    ]);
    probe.push(new THREE.TubeGeometry(cord, 40, 0.012, 8));
  });
  root.add(part(probe, PT), part(teeth, PT, INK));
  return { needles, inserts };
}

// ---------- the builder ----------

export function buildProtection() {
  const group = new THREE.Group();
  group.name = "protection";

  const fence = buildFence();
  group.add(fence.g);
  const breakers = buildBreakers(group);
  const bench = buildBench(group);

  const keep = [fence.g, breakers.levers.turbine, breakers.overlay, ...bench.needles, ...bench.inserts];
  bake(group, { keep });

  // Leaders, each on its part's own baked mesh (never on a conductor, so the role lens leaves them alone)
  const hang = (host, id, p) => {
    const l = leader(id, [id, "all"]);
    l.position.copy(p);
    host?.add(l);
  };
  const fenceAt = v((x0 + F.gate.x0) / 2 - 1.2, RAIL, z1);
  const gateAt = v((F.gate.x1 - F.gate.x0) / 2 - 0.1, TOP + 1.45, 0); // in the leaf's own frame (it swings)
  const breakersAt = v(BX[1] + 0.06, YC - 0.17, MOUNT + 0.404);
  const benchAt = v(B.x + BW / 2 - 0.1, by1 - 0.12, bz1 + 0.03);
  hang(exact(fence.g, ["fence"]), "fence", fenceAt.clone());
  hang(exact(fence.gate, ["fence", "gate"]), "gate", gateAt.clone());
  hang(exact(group, ["breakers", "breaker:turbine"]), "breakers", breakersAt.clone());
  hang(exact(group, ["bench"]), "bench", benchAt.clone());

  const points = {
    fence: fenceAt,
    gate: v(F.gate.x0 + 0.1 + gateAt.x, gateAt.y, z1),
    breakers: v(cx, YC, MOUNT + 0.4),
    bench: v(B.x, by0 + 1.3, PANEL),
  };

  const lever = breakers.levers.turbine;
  const span = WIRE_TOP - GLAND + 0.01;
  const ease = (t) => t * t * (3 - 2 * t);
  const clamp = (t) => Math.min(1, Math.max(0, t));

  // The cut each clipped part was last given: clipY walks its meshes, so only a change calls it
  const clipped = { fence: null, trip: null };
  function apply(state = {}) {
    // Fence: rises out of the slab top, cut at the slab so nothing shows beneath it
    const f = clamp(state.fence ?? 1);
    fence.g.visible = f > 0.001;
    if (fence.g.visible && f !== clipped.fence) {
      clipped.fence = f;
      fence.g.position.y = -(1 - f) * (H + 0.05);
      clipY(fence.g, TOP - fence.g.position.y);
    }
    // Gate: 0 open (swung out on its hinge), 1 closed; the padlock is on once it is shut
    const gt = clamp(state.gate ?? 1);
    fence.gate.rotation.y = -(1 - ease(gt)) * 105 * RAD;
    fence.lock.visible = gt > 0.97;
    // Trip: the turbine's lever snaps down (slow start, fast end), its wire's red drains from the top down
    const tr = clamp(state.trip ?? 0);
    lever.rotation.x = UP + (DOWN - UP) * tr * tr * tr;
    breakers.overlay.visible = tr < 0.999;
    if (breakers.overlay.visible && tr !== clipped.trip) {
      clipped.trip = tr;
      clipY(breakers.overlay, -Infinity, WIRE_TOP - tr * span);
    }
    // Bench: needles rise, lamps light in turn
    const b = clamp(state.bench ?? 0);
    bench.needles.forEach((n, i) => (n.rotation.z = -(NEEDLE_REST + (NEEDLE_UP[i] - NEEDLE_REST) * ease(clamp(b * 1.25 - i * 0.15))) * RAD));
    bench.inserts.forEach((m, i) => (m.visible = b > 0.3 + i * 0.22));
  }
  apply({});

  return { group, points, apply };
}
