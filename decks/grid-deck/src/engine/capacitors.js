// The MV capacitor bank (s08, Context file and Skills): three steps side by side on one concrete plinth inside the
// fence, fronts towards +z. Each step: a low steel rack on base plates, six cans in two rows of three, two bushings
// on each can, short link bars along each line of bushings and two jumpers across, its own vacuum switch on a
// pedestal in front wired into the step, and a drop up to the bank's busbar ending in a hinged blade under the
// busbar's clamp. The busbar runs along the back on four post insulators; from its right end a cable sealing end,
// then the feed cable on the slab to the breakers' cabinet's left wall (LAYOUT feedTo), through a gland.
// docs/model.md: Capacitor bank (with the owner's corrections: six cans of two bushings, the switch wired into its
// step, the open gap at the busbar, every link of a connected step red). World coordinates from LAYOUT.
//
// Energy: the busbar, its clamps, the riser and the feed cable are conductors (conductor:bank). Each step's own
// wiring (links, jumpers, drop, hinge, blade, switch wire) is a white base with no conductor tag under an overlay
// tagged conductor, conductor:bank, bank:step<i>, shown only while the step is in: an out step is dead and white.
// The cost: a soft glow sleeve round the busbar, only with all three steps in.
// State: bank (1–3): step i (1-based, left to right) has t = clamp(bank - i + 1); its lever (up = in) and blade
// (closed = in) turn with t, its overlay shows when t > 0.5; the glow follows clamp(bank - 2).
import * as THREE from "three";
import { WHITE, INK, bake, crease, joinGeometries, ring } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT as L, v } from "../layout.js";

const S = L.substation;
const C = S.capacitors;
const TOP = S.top; // the slab's top
const RAD = Math.PI / 180;
const Y = new THREE.Vector3(0, 1, 0);

// ---------- geometry helpers (geometries only: a part joins them into one mesh per look) ----------

const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
// Upright cylinder; r2 the bottom radius (a shed, a cone)
const cy = (r, h, x, y, z, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, h, seg).translate(x, y, z);
const cyX = (r, len, x, y, z, seg = 16) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2).translate(x, y, z);
const cyZ = (r, len, x, y, z, seg = 16) => new THREE.CylinderGeometry(r, r, len, seg).rotateX(Math.PI / 2).translate(x, y, z);
const tube = (curve, r, segs, radial = 8) => new THREE.TubeGeometry(curve, segs, r, radial, false);

// A round rod from p to q
function rod(p, q, r, seg = 8) {
  const d = q.clone().sub(p);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()));
  return g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
}

// A conductor along a polyline, its corners rounded (radius rad): straight runs and quadratic bends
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

// Four bolt heads (ink) on a square base plate's corners, at height y
const plateBolts = (x, z, y, s) => [-1, 1].flatMap((a) => [-1, 1].map((b) => cy(0.011, 0.018, x + a * s, y + 0.009, z + b * s, 8)));

// ---------- dimensions ----------

const PT = TOP + 0.15; // the plinth's top
const X0 = -13.88, X1 = -8.71, Z0 = 2.05, Z1 = 3.75; // the plinth (the bank stays within x -13.9..-8.7, z 2.0..3.8)
const STEPS = [-1, 0, 1].map((k) => C.at.x + k * C.pitch); // each step's centre x, left to right
const RZ = 2.8; // the racks' centre z
const RH = 0.53, RDH = 0.3; // rack half width (x), half depth (z)
const SHELF = PT + 0.15; // the shelf the cans stand on
const RAIL = PT + 0.63; // the top frame round the cans
const CAN = { w: 0.29, h: 0.7, d: 0.2, y0: SHELF + 0.02 };
const CAN_TOP = CAN.y0 + CAN.h;
const COLS = [-0.35, 0, 0.35]; // three cans in a row, x offsets from the step's centre
const ROWS = [RZ - 0.15, RZ + 0.15]; // back row, front row
const LINES = [ROWS[0] - 0.05, ROWS[0] + 0.05, ROWS[1] - 0.05, ROWS[1] + 0.05]; // the four lines of bushings (z)
const LINK_Y = CAN_TOP + 0.245; // the link bars' axis, through the bushings' terminal studs
const BUS = { y: 2.45, z: 2.45, r: 0.045, x0: -13.82, x1: -8.78 }; // the bank's busbar
const POSTS = [-13.75, STEPS[0] + C.pitch / 2, STEPS[1] + C.pitch / 2, -8.88]; // its post insulators
const POST_TOP = 1.85; // the steel posts' top, under the disc stacks
const RISER_Z = 2.2; // the busbar turns back and down to the cable sealing end at the right end
const HINGE_Y = 2.03; // each drop's hinge, the blade standing above it
const BLADE = 0.36; // closed, the blade's tip sits in the busbar clamp's jaws
const OPEN = 55 * RAD; // out: the blade swung clear of the jaws (towards +x)
const DROP_DX = -0.5; // the drop at the back left of its step
const SW = { dx: 0.35, z: 3.45, y0: 1.0, h: 0.34, w: 0.28, d: 0.2 }; // the vacuum switch's box, in front of the step
const LEVER_IN = 0.55; // the lever's tilt from straight up when in (rad); out, the same tilt from straight down
const LAY = TOP + 0.07; // a cable's axis lying on the slab
const FEED_R = 0.05;
const RISE_X = -3.6; // where the feed cable rises, short of the solar cable's turn (x -3..-2.3)
const FEED_Y = C.feedTo.y; // busbar height at the cabinet's left wall

// ---------- tags ----------

const BANK = ["substation", "capacitors"];
const COND = [...BANK, "conductor", "conductor:bank"];
const STEP = (i) => [...BANK, `capacitors:step${i + 1}`];
const LIVE = (i) => [...COND, `capacitors:step${i + 1}`, `bank:step${i + 1}`];

// Geometries gathered per look (tags and colour), joined into one mesh each before the bake
function buckets(group) {
  const map = new Map();
  const add = (tags, color, ...geos) => {
    const key = `${tags.join(",")}|${color}`;
    if (!map.has(key)) map.set(key, { tags, color, geos: [] });
    map.get(key).geos.push(...geos.flat().filter(Boolean));
  };
  const flush = () => map.forEach(({ tags, color, geos }) => geos.length && group.add(mesh(joinGeometries(geos), color, tags)));
  return { add, flush };
}

// A small porcelain bushing on a can's lid at (x, z): flange, core, three sheds, cap (white); its stud (ink)
function bushing(x, z) {
  const y = CAN_TOP;
  const white = [cy(0.036, 0.015, x, y + 0.0075, z, 14), cy(0.018, 0.19, x, y + 0.105, z, 8)];
  for (const k of [0, 1, 2]) white.push(cy(0.027, 0.024, x, y + 0.055 + k * 0.05, z, 12, 0.042));
  white.push(cy(0.024, 0.03, x, y + 0.215, z, 12));
  const ink = [cy(0.009, 0.034, x, y + 0.245, z, 8)];
  return { white, ink };
}

// A stacked-disc post insulator from y0 to y1 at (x, z): flange, core, n sheds, cap (white)
function postInsulator(x, z, y0, y1, n = 5) {
  const len = y1 - y0;
  const w = [cy(0.075, 0.035, x, y0 + 0.0175, z, 18), cy(0.034, len - 0.08, x, y0 + 0.035 + (len - 0.08) / 2, z, 10)];
  const a = y0 + 0.1, b = y1 - 0.11;
  for (let k = 0; k < n; k++) w.push(cy(0.055, 0.04, x, a + ((b - a) * k) / (n - 1), z, 18, 0.085));
  w.push(cy(0.055, 0.055, x, y1 - 0.0275, z, 16));
  return w;
}

// ---------- the step's wiring: links, jumpers, drop, hinge, switch wire (r grows for the overlay) ----------

function stepWiring(cx, grow) {
  const r = 0.013 + grow;
  const g = [];
  const xa = cx + COLS[0], xb = cx + COLS[2];
  // Link bars along each line of bushings, through the studs
  for (const z of LINES) g.push(rod(v(xa - 0.012, LINK_Y, z), v(xb + 0.012, LINK_Y, z), r));
  // Jumpers arching over the line between: the back lines together (left end), the front lines together (right)
  const arch = (x, z0, z1) => tube(new THREE.QuadraticBezierCurve3(v(x, LINK_Y, z0), v(x, LINK_Y + 0.16, (z0 + z1) / 2), v(x, LINK_Y, z1)), r, 16);
  g.push(arch(xa, LINES[0], LINES[2]), arch(xb, LINES[1], LINES[3]));
  // The drop: from the back line's left end, back behind the cans and up to the hinge
  const dx = cx + DROP_DX;
  g.push(tube(laid([v(xa, LINK_Y, LINES[0]), v(dx, LINK_Y, LINES[0]), v(dx, LINK_Y, BUS.z), v(dx, HINGE_Y - 0.02, BUS.z)], 0.05), r + 0.003, 40));
  // The hinge: a block and two cheeks round the blade's foot
  g.push(bx(0.06 + 2 * grow, 0.045 + 2 * grow, 0.05 + 2 * grow, dx, HINGE_Y - 0.01, BUS.z));
  for (const s of [-1, 1]) g.push(bx(0.05 + 2 * grow, 0.07 + 2 * grow, 0.008 + 2 * grow, dx, HINGE_Y + 0.02, BUS.z + s * 0.017));
  // The switch wire: from the front line's right end, forward and down to the switch's bushing
  const sx = cx + SW.dx;
  g.push(tube(laid([v(xb, LINK_Y, LINES[3]), v(sx, LINK_Y, SW.z), v(sx, SW.y0 + SW.h + 0.14, SW.z)], 0.06), r, 30));
  return g;
}

// The blade in its pivot's frame (hinge at the origin, closed straight up, swinging in the xy plane)
function bladeGeo(grow) {
  return joinGeometries([
    bx(0.04 + 2 * grow, BLADE + grow, 0.014 + 2 * grow, 0, BLADE / 2, 0),
    bx(0.05 + 2 * grow, 0.04 + grow, 0.02 + 2 * grow, 0, BLADE - 0.03, 0), // the contact at the tip
  ]);
}

// ---------- the bank ----------

export function buildCapacitors() {
  const group = new THREE.Group();
  group.name = "capacitors";
  const { add, flush } = buckets(group);

  // ---- the concrete plinth: block, a stepped top course, anchor bolts at the racks' feet
  add(BANK, WHITE, bx(X1 - X0, PT - TOP - 0.035, Z1 - Z0, (X0 + X1) / 2, TOP + (PT - TOP - 0.035) / 2, (Z0 + Z1) / 2));
  add(BANK, WHITE, bx(X1 - X0 - 0.1, 0.035, Z1 - Z0 - 0.1, (X0 + X1) / 2, PT - 0.0175, (Z0 + Z1) / 2));

  const steps = STEPS.map((cx, i) => {
    const T = STEP(i);
    const w = [], k = [];
    // Rack: four legs on base plates, a shelf frame with cross bars under the cans, a top frame with a middle
    // rail between the rows, braces on the ends
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const x = cx + sx * (RH - 0.025), z = RZ + sz * (RDH - 0.025);
        w.push(bx(0.12, 0.015, 0.12, x, PT + 0.0075, z), bx(0.05, RAIL + 0.02 - PT - 0.015, 0.05, x, (PT + 0.015 + RAIL + 0.02) / 2, z));
        k.push(...plateBolts(x, z, PT + 0.015, 0.04));
      }
    for (const y of [SHELF, RAIL]) {
      for (const sz of [-1, 1]) w.push(bx(2 * RH, 0.04, 0.04, cx, y, RZ + sz * (RDH - 0.025)));
      for (const sx of [-1, 1]) w.push(bx(0.04, 0.04, 2 * RDH, cx + sx * (RH - 0.025), y, RZ));
    }
    w.push(bx(2 * RH, 0.03, 0.03, cx, RAIL, RZ));
    for (const c of COLS) w.push(bx(0.04, 0.03, 2 * RDH - 0.05, cx + c, SHELF + 0.005, RZ));
    for (const sx of [-1, 1]) {
      const x = cx + sx * (RH - 0.025);
      w.push(crease(v(x, SHELF + 0.02, RZ - RDH + 0.03), v(x, RAIL - 0.02, RZ + RDH - 0.03), 0.03));
    }
    // Six cans: body, lid rim, side lugs at the foot; a blank nameplate on the front row's faces
    for (const z of ROWS)
      for (const c of COLS) {
        const x = cx + c;
        w.push(bx(CAN.w, CAN.h, CAN.d, x, CAN.y0 + CAN.h / 2, z));
        w.push(bx(CAN.w + 0.012, 0.025, CAN.d + 0.012, x, CAN_TOP - 0.0125, z));
        for (const s of [-1, 1]) w.push(bx(0.022, 0.05, 0.08, x + s * (CAN.w / 2 + 0.011), CAN.y0 + 0.06, z));
        if (z === ROWS[1]) {
          w.push(bx(0.13, 0.085, 0.012, x, CAN.y0 + CAN.h * 0.68, z + CAN.d / 2 + 0.006));
          k.push(bx(0.08, 0.012, 0.006, x, CAN.y0 + CAN.h * 0.68 + 0.012, z + CAN.d / 2 + 0.014));
        }
        for (const dz of [-0.05, 0.05]) {
          const b = bushing(x, z + dz);
          w.push(...b.white);
          k.push(...b.ink);
        }
      }
    // The vacuum switch: pedestal on a base plate, box with a rain hood, door frame, a window, hinges, the lever's
    // slot and boss, a bushing on top for the switch wire, an earth strap to the pedestal's foot
    const sx = cx + SW.dx, sz = SW.z, sy1 = SW.y0 + SW.h, front = sz + SW.d / 2;
    w.push(bx(0.18, 0.015, 0.18, sx, PT + 0.0075, sz), bx(0.08, SW.y0 - PT - 0.015, 0.08, sx, (PT + 0.015 + SW.y0) / 2, sz));
    k.push(...plateBolts(sx, sz, PT + 0.015, 0.065));
    w.push(bx(0.16, 0.02, 0.14, sx, SW.y0 + 0.01, sz)); // the mounting flange
    w.push(bx(SW.w, SW.h, SW.d, sx, SW.y0 + SW.h / 2, sz));
    w.push(bx(SW.w + 0.04, 0.022, SW.d + 0.05, sx, sy1 + 0.011, sz + 0.012));
    {
      const frame = (fw, fh, b, d, y, z) => [bx(fw, b, d, sx, y + fh / 2 - b / 2, z), bx(fw, b, d, sx, y - fh / 2 + b / 2, z), bx(b, fh, d, sx - fw / 2 + b / 2, y, z), bx(b, fh, d, sx + fw / 2 - b / 2, y, z)];
      w.push(...frame(SW.w - 0.03, SW.h - 0.03, 0.018, 0.012, SW.y0 + SW.h / 2, front + 0.006));
      w.push(bx(0.08, 0.055, 0.012, sx - 0.05, SW.y0 + SW.h - 0.08, front + 0.006)); // the window (blank)
      for (const y of [SW.y0 + 0.07, sy1 - 0.07]) w.push(cy(0.012, 0.05, sx - SW.w / 2 + 0.005, y, front + 0.004, 8)); // hinges
      k.push(bx(0.026, 0.2, 0.006, sx + 0.04, SW.y0 + SW.h / 2, front + 0.008)); // the lever's slot
    }
    w.push(cyZ(0.028, 0.03, sx + 0.04, SW.y0 + SW.h / 2, front + 0.015, 14));
    w.push(cy(0.03, 0.012, sx, sy1 + 0.028, sz, 12), cy(0.015, 0.12, sx, sy1 + 0.08, sz, 8));
    for (const y of [sy1 + 0.06, sy1 + 0.1]) w.push(cy(0.022, 0.02, sx, y, sz, 12, 0.034));
    w.push(cy(0.02, 0.02, sx, sy1 + 0.13, sz, 10));
    k.push(crease(v(sx + 0.05, SW.y0 + 0.02, sz - SW.d / 2 - 0.006), v(sx + 0.03, PT + 0.04, sz - 0.05), 0.014));
    // The step's wiring, white (dead) under its overlay
    w.push(...stepWiring(cx, 0));
    add(T, WHITE, w);
    add(T, INK, k);

    // Live: the lever (pivot on the box's front), the blade on its hinge, the overlay
    const lever = new THREE.Group();
    lever.position.set(sx + 0.04, SW.y0 + SW.h / 2, front + 0.03);
    lever.add(mesh(joinGeometries([cyZ(0.018, 0.02, 0, 0, 0, 10), bx(0.022, 0.13, 0.016, 0, 0.065, 0.01), cy(0.02, 0.05, 0, 0.14, 0.01, 10)]), WHITE, T));
    lever.name = `bank-lever-${i + 1}`;
    const blade = new THREE.Group();
    blade.position.set(cx + DROP_DX, HINGE_Y, BUS.z);
    blade.name = `bank-blade-${i + 1}`;
    const bladeLive = mesh(bladeGeo(0.003), WHITE, LIVE(i));
    blade.add(mesh(bladeGeo(0), WHITE, T), bladeLive);
    const overlay = mesh(joinGeometries(stepWiring(cx, 0.005)), WHITE, LIVE(i));
    overlay.name = `bank-live-${i + 1}`;
    group.add(lever, blade, overlay);
    return { lever, blade, bladeLive, overlay };
  });

  // ---- the bank's busbar on four post insulators; at each drop a clamp with its jaws; at the right end the
  // busbar turns back and down to the cable sealing end
  {
    const w = [], k = [], c = [];
    for (const x of POSTS) {
      w.push(bx(0.16, 0.015, 0.16, x, PT + 0.0075, BUS.z), bx(0.1, POST_TOP - PT - 0.015, 0.1, x, (PT + 0.015 + POST_TOP) / 2, BUS.z));
      k.push(...plateBolts(x, BUS.z, PT + 0.015, 0.055));
      w.push(bx(0.17, 0.02, 0.17, x, POST_TOP + 0.01, BUS.z));
      w.push(...postInsulator(x, BUS.z, POST_TOP + 0.02, BUS.y - BUS.r));
      // The cap's clamp: a saddle under the busbar and a strap over it
      c.push(bx(0.08, 0.035, 0.11, x, BUS.y - BUS.r + 0.0, BUS.z));
      const strap = new THREE.TorusGeometry(BUS.r + 0.008, 0.01, 6, 16, Math.PI).rotateY(Math.PI / 2).translate(x, BUS.y, BUS.z);
      c.push(strap);
      k.push(cyZ(0.01, 0.14, x, BUS.y - BUS.r - 0.005, BUS.z, 8));
    }
    // Busbar: one tube, the right end bending back and down to the sealing end's top
    const busPath = laid([v(BUS.x0, BUS.y, BUS.z), v(BUS.x1, BUS.y, BUS.z), v(BUS.x1, BUS.y, RISER_Z), v(BUS.x1, 1.92, RISER_Z)], 0.1);
    c.push(tube(busPath, BUS.r, 140, 16), cyX(BUS.r + 0.006, 0.02, BUS.x0 - 0.005, BUS.y, BUS.z, 16));
    // The drops' clamps: a collar on the busbar, two jaws hanging under it
    for (const cx of STEPS) {
      const x = cx + DROP_DX;
      c.push(cyX(BUS.r + 0.012, 0.06, x, BUS.y, BUS.z, 16));
      for (const s of [-1, 1]) c.push(bx(0.05, 0.1, 0.008, x, BUS.y - 0.075, BUS.z + s * 0.017));
      k.push(cyZ(0.008, 0.05, x, BUS.y - 0.05, BUS.z, 8));
    }
    // Cable sealing end: top lug (conductor), sheds and body, stress cone, the cable down into the plinth; a bracket
    // from the end post with a clamp ring
    const tx = BUS.x1, tz = RISER_Z;
    c.push(cy(0.03, 0.05, tx, 1.905, tz, 12));
    w.push(cy(0.04, 0.03, tx, 1.865, tz, 14), cy(0.034, 0.5, tx, 1.6, tz, 12));
    for (let j = 0; j < 4; j++) w.push(cy(0.042, 0.035, tx, 1.43 + j * 0.11, tz, 16, 0.066));
    w.push(cy(0.05, 0.12, tx, 1.3, tz, 16, 0.062));
    c.push(cy(FEED_R, 1.24 - PT + 0.02, tx, (1.24 + PT - 0.02) / 2, tz, 14));
    w.push(bx(0.05, 0.04, BUS.z - tz - 0.05, -8.85, 1.32, (BUS.z - 0.05 + tz) / 2), bx(0.07, 0.04, 0.05, tx - 0.03, 1.32, tz + 0.06));
    w.push(ring(0.07, 0.012, 1.32).translate(tx, 0, tz));
    add(BANK, WHITE, w);
    add(BANK, INK, k);
    add(COND, WHITE, c);
  }

  // ---- the feed: out of the plinth's right face through a duct collar, laid on the slab, up a support stand short
  // of the generators' cables' turns, then across into the cabinet's left wall through a gland
  {
    const w = [], k = [];
    const F = C.feedTo;
    const gx = F.x - 0.1; // the gland's outer face
    const route = laid([v(X1 - 0.02, LAY, RISER_Z), v(RISE_X, LAY, RISER_Z), v(RISE_X, FEED_Y, RISER_Z), v(-2.75, FEED_Y, RISER_Z), v(-2.45, FEED_Y, F.z), v(gx, FEED_Y, F.z)], 0.25);
    add(COND, WHITE, tube(route, FEED_R, 240, 12));
    w.push(cyX(FEED_R + 0.03, 0.04, X1 + 0.02, LAY, RISER_Z, 16)); // the duct collar on the plinth's face
    // Saddles along the slab run
    for (let x = -8.1; x < RISE_X - 0.3; x += 1.1) k.push(bx(0.05, 0.03, 0.16, x, LAY + FEED_R + 0.012, RISER_Z), bx(0.05, 0.06, 0.02, x, LAY, RISER_Z - 0.07), bx(0.05, 0.06, 0.02, x, LAY, RISER_Z + 0.07));
    // The support stand: base plate, post behind the riser, two cleats, a bracket arm under the overhead run
    const pz = RISER_Z - 0.12;
    w.push(bx(0.18, 0.015, 0.18, RISE_X, TOP + 0.0075, pz), bx(0.07, FEED_Y + 0.08 - TOP, 0.07, RISE_X, (TOP + FEED_Y + 0.08) / 2, pz));
    k.push(...plateBolts(RISE_X, pz, TOP + 0.015, 0.065));
    for (const y of [1.0, 1.7]) w.push(bx(0.12, 0.05, 0.2, RISE_X, y, RISER_Z - 0.03));
    w.push(bx(0.8, 0.035, 0.18, RISE_X + 0.38, FEED_Y - FEED_R - 0.018, RISER_Z - 0.03));
    w.push(bx(0.12, 0.05, 0.16, -3.05, FEED_Y, RISER_Z));
    // The gland on the cabinet's left wall: backing plate, body, hex nut
    w.push(bx(0.012, 0.2, 0.2, F.x - 0.006, F.y, F.z), cyX(0.07, 0.06, F.x - 0.042, F.y, F.z, 16), cyX(0.082, 0.03, gx + 0.015, F.y, F.z, 6));
    k.push(...[-1, 1].flatMap((a) => [-1, 1].map((b) => cyX(0.011, 0.014, F.x - 0.019, F.y + a * 0.075, F.z + b * 0.075, 8))));
    add(BANK, WHITE, w);
    add(BANK, INK, k);
  }

  // ---- the cost: a soft sleeve round the busbar's straight run, swelling with all three steps in
  const glowLen = BUS.x1 - 0.1 - BUS.x0;
  const glow = mesh(cyX(0.11, glowLen, 0, 0, 0, 32), WHITE, [...BANK, "glow"]);
  glow.position.set(BUS.x0 + glowLen / 2, BUS.y, BUS.z);
  glow.name = "bank-glow";
  group.add(glow);

  flush();
  bake(group, { keep: [...steps.flatMap((s) => [s.lever, s.blade, s.overlay]), glow] });

  // Leaders on the steps' own baked meshes (never on a conductor, so the role lens leaves the names alone)
  const contextAt = v(STEPS[0] + COLS[0], CAN.y0 + CAN.h * 0.45, ROWS[1] + CAN.d / 2);
  const skillsAt = v(STEPS[1] + COLS[0], CAN.y0 + CAN.h * 0.45, ROWS[1] + CAN.d / 2);
  const hang = (tag, id, p) => {
    const l = leader(id, [id, "all"]);
    l.position.copy(p);
    group.find(tag)?.add(l);
  };
  hang("capacitors:step1", "context", contextAt);
  hang("capacitors:step2", "skills", skillsAt);

  const points = {
    context: contextAt.clone(),
    skills: skillsAt.clone(),
    capacitors: v(C.at.x, 1.4, C.at.z),
  };

  const clamp = (t) => Math.min(1, Math.max(0, t));
  const ease = (t) => t * t * (3 - 2 * t);
  function apply(state = {}) {
    const bank = state.bank ?? 1;
    steps.forEach((s, i) => {
      const t = clamp(bank - i); // step i + 1: clamp(bank - (i + 1) + 1)
      const e = ease(t);
      s.lever.rotation.z = -(LEVER_IN + (Math.PI - 2 * LEVER_IN) * (1 - e));
      s.blade.rotation.z = -OPEN * (1 - e);
      const on = t > 0.5;
      s.overlay.visible = on;
      s.bladeLive.visible = on;
    });
    const g = clamp(bank - 2);
    glow.visible = g > 0.01;
    const r = 0.5 + 0.5 * g;
    glow.scale.set(1, r, r);
  }
  apply({});

  return { group, points, apply };
}
