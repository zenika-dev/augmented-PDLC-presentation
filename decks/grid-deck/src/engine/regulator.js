// The regulator kiosk (docs/model.md, "Regulator kiosk"; look from subject-regulator.JPEG, with the owner's
// correction: the tolerance band is centred on the bold setpoint mark). Spec and plan, s07. An outdoor kiosk on a
// concrete plinth beside the substation's transformer (accepted simplification 8), sloped roof with an overhang,
// door open: hinged on its right edge and swung about 110° out, its inner frame, gasket and latch towards the
// camera. Inside on the mounting plate: left, the on-load tap changer's regulator relay, a round dial (case,
// bezel, face, scale) with the bold setpoint mark, the shaded tolerance band centred on it and the needle inside
// the band (red: a live reading), the tap-position column under it (seven ticks, one lit); right, a card holder
// and in it the approved switching programme (six steps, each box ticked, one approval tick), which comes up
// from its foot with state `plan`; below, a DIN rail of terminal blocks and two cable glands. No lettering.
// Built in world coordinates from LAYOUT (the group stays at the origin): local x, y, z below are offsets from
// the kiosk's foot centre, front towards +z.
import * as THREE from "three";
import { WHITE, INK, bake, clipY, crease, joinGeometries } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, v } from "../layout.js";

const P = LAYOUT.substation.regulator; // the kiosk's foot centre
const RAD = Math.PI / 180;

// ---------- sizes (symbolic, about a metre) ----------
const W = 2.4, D = 1.1, H = 2.6; // body width, depth, foot to the roof's underside
const PL = 0.22; // plinth height
const T = 0.05; // wall
const FZ = D / 2; // the front plane
const OX0 = -W / 2 + 0.12, OX1 = W / 2 - 0.1; // the door opening, inside the face frame
const OY0 = PL + 0.12, OY1 = H - 0.12;
const ZP = -0.24; // the mounting plate's face, on standoffs ahead of the back wall
const DOOR = 110; // degrees the door stands open

// The relay's dial, the tap column, the programme's holder (centres on the mounting plate)
const DX = -0.6, DY = 1.84, DR = 0.31; // dial centre and face radius
const SET = 0, BAND = 30, NEEDLE = 11; // dial angles (degrees clockwise from twelve): setpoint, band half-width, reading
const TX = DX, TY = 1.2; // tap column centre
const HX = 0.5, HY = 1.6; // card holder centre
const SW = 0.72, SH = 0.98; // the programme sheet
const RY = 0.72; // the DIN rail's axis

// ---------- geometry helpers (local coordinates; the buckets move them to P) ----------

const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
// A short cylinder whose axis runs along z, its back face at z
const disc = (r, h, x, y, z, seg = 20) => new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2).translate(x, y, z + h / 2);
// An upright cylinder standing on y
const post = (r, h, x, y, z, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, h, seg).translate(x, y + h / 2, z);
// A flat bar from p to q in a plane facing +z, w wide, d deep (ink strokes on a face)
function bar(p, q, w, d) {
  const dir = q.clone().sub(p);
  const g = new THREE.BoxGeometry(dir.length() + w * 0.6, w, d);
  g.rotateZ(Math.atan2(dir.y, dir.x));
  return g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2 + d / 2);
}
// A round rod from p to q (the gasket's rounded strip)
function rod(p, q, r, seg = 8) {
  const d = q.clone().sub(p);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  return g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
}
// A point on a face centred (cx, cy) at radius r, dial angle a (degrees clockwise from twelve), depth z
const on = (cx, cy, r, a, z) => v(cx + r * Math.sin(a * RAD), cy + r * Math.cos(a * RAD), z);
// A flat annular sector facing +z, from dial angle a0 to a1, d deep from z
function sector(cx, cy, r0, r1, a0, a1, z, d) {
  const s = new THREE.Shape();
  const n = Math.max(6, Math.round((a1 - a0) / 3));
  for (let i = 0; i <= n; i++) {
    const a = (90 - (a0 + ((a1 - a0) * i) / n)) * RAD;
    i ? s.lineTo(r1 * Math.cos(a), r1 * Math.sin(a)) : s.moveTo(r1 * Math.cos(a), r1 * Math.sin(a));
  }
  for (let i = n; i >= 0; i--) {
    const a = (90 - (a0 + ((a1 - a0) * i) / n)) * RAD;
    s.lineTo(r0 * Math.cos(a), r0 * Math.sin(a));
  }
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 1 }).translate(cx, cy, z);
}
// A tick mark: a short stroke then a long one, through three points, w wide
const tick = (a, b, c, w, d) => [bar(a, b, w, d), bar(b, c, w, d)];

// A bucket gathers the geometries of one look and tag set; out() makes its one mesh, moved to the kiosk's place
function bucket(tags, color = WHITE) {
  const geos = [];
  return {
    add: (...g) => geos.push(...g.flat()),
    out: () => (geos.length ? mesh(joinGeometries(geos).translate(P.x, P.y, P.z), color, tags) : null),
  };
}

export function buildRegulator() {
  const group = new THREE.Group();
  group.name = "regulator";

  const BASE = ["substation", "regulator"];
  const KIOSK = [...BASE, "regulator:kiosk"];
  const DIAL = [...BASE, "regulator:dial"];
  const PROG = [...BASE, "regulator:programme"];
  const SHEET = [...PROG, "regulator:sheet"];
  const kiosk = bucket(KIOSK), kioskK = bucket(KIOSK, INK);
  const dial = bucket(DIAL), dialK = bucket(DIAL, INK), dialLit = bucket([...DIAL, "lit"]);
  const holder = bucket(PROG), holderK = bucket(PROG, INK);
  const sheetW = bucket(SHEET), sheetK = bucket(SHEET, INK);

  // ---- the plinth: a concrete block, its top course inset so the edge reads chamfered; set forward of the body
  const pz = 0.12, pw = W + 0.42, pd = D + 0.32;
  kiosk.add(bx(pw, PL - 0.04, pd, 0, (PL - 0.04) / 2, pz), bx(pw - 0.08, 0.04, pd - 0.08, 0, PL - 0.02, pz));

  // ---- the body: back, sides, floor and top, then the face frame round the door opening, a little proud and a
  // little wider than the walls so it reads as its own rim, and an inner return just inside the opening
  {
    const w = [], k = [];
    const h = H - PL, yc = PL + h / 2, wz = -0.04; // the walls end just behind the face frame
    w.push(bx(W, h, T, 0, yc, -D / 2 + T / 2));
    for (const sx of [-1, 1]) w.push(bx(T, h, D + wz, sx * (W / 2 - T / 2), yc, (wz) / 2));
    w.push(bx(W - 2 * T, OY0 - 0.03 - PL, D + wz - T, 0, (PL + OY0 - 0.03) / 2, (wz + T) / 2)); // the floor, just under the sill
    w.push(bx(W - 2 * T, T, D + wz - T, 0, H - T / 2, (wz + T) / 2));
    const fw = W + 0.02, fz = FZ - 0.025;
    w.push(bx(OX0 + fw / 2, h, 0.05, (-fw / 2 + OX0) / 2, yc, fz), bx(fw / 2 - OX1, h, 0.05, (OX1 + fw / 2) / 2, yc, fz));
    w.push(bx(OX1 - OX0, H - OY1, 0.05, (OX0 + OX1) / 2, (OY1 + H) / 2, fz), bx(OX1 - OX0, OY0 - PL, 0.05, (OX0 + OX1) / 2, (PL + OY0) / 2, fz));
    // The inner return (the gasket's seat): a narrow lip a step behind the frame, all round the opening
    const lz = FZ - 0.09, lw = 0.035;
    w.push(bx(lw, OY1 - OY0, 0.08, OX0 + lw / 2, (OY0 + OY1) / 2, lz), bx(lw, OY1 - OY0, 0.08, OX1 - lw / 2, (OY0 + OY1) / 2, lz));
    w.push(bx(OX1 - OX0, lw, 0.08, (OX0 + OX1) / 2, OY1 - lw / 2, lz), bx(OX1 - OX0, lw, 0.08, (OX0 + OX1) / 2, OY0 + lw / 2, lz));
    // Two drain grommets on the sill's face, as in the reference
    for (const x of [-0.95, -0.8]) {
      w.push(new THREE.TorusGeometry(0.03, 0.011, 6, 16).translate(x, (PL + OY0) / 2, FZ + 0.004));
      k.push(disc(0.018, 0.006, x, (PL + OY0) / 2, FZ - 0.002, 12));
    }
    // Louvres low on the left side (the side the camera sees): slanted blades
    for (let j = 0; j < 4; j++) {
      const y = PL + 0.35 + j * 0.11;
      w.push(crease(v(-W / 2 - 0.012, y, -0.32), v(-W / 2 - 0.012, y, 0.28), 0.045, 0.035));
    }
    kiosk.add(w);
    kioskK.add(k);
  }

  // ---- the roof: a band on the body, then a wedge sloping down to the front, overhanging front and sides
  {
    const y0 = H + 0.04, front = FZ + 0.2, back = -D / 2 - 0.08, rw = W + 0.22;
    kiosk.add(bx(W + 0.06, 0.04, D + 0.04, 0, H + 0.02, 0));
    const s = new THREE.Shape([new THREE.Vector2(back, y0), new THREE.Vector2(front, y0), new THREE.Vector2(front, y0 + 0.13), new THREE.Vector2(back, y0 + 0.42)]);
    const roof = new THREE.ExtrudeGeometry(s, { depth: rw, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(rw / 2, 0, 0);
    kiosk.add(roof);
    // A drip strip under the front overhang
    kiosk.add(crease(v(-rw / 2 + 0.04, y0 - 0.015, front - 0.05), v(rw / 2 - 0.04, y0 - 0.015, front - 0.05), 0.03, 0.03));
  }

  // ---- the mounting plate on the back wall, four slotted screws
  {
    const mw = W - 2 * T - 0.16, my0 = OY0 + 0.02, my1 = OY1 - 0.04;
    kiosk.add(bx(mw, my1 - my0, 0.03, 0, (my0 + my1) / 2, ZP - 0.015));
    const back = -D / 2 + T, so = ZP - 0.03 - back; // standoffs from the back wall
    for (const x of [-mw / 2 + 0.07, mw / 2 - 0.07]) for (const y of [my0 + 0.08, my1 - 0.08]) kiosk.add(disc(0.03, so, x, y, back, 8));
    for (const x of [-mw / 2 + 0.07, mw / 2 - 0.07])
      for (const y of [my0 + 0.08, my1 - 0.08]) {
        kiosk.add(disc(0.028, 0.012, x, y, ZP, 14));
        kioskK.add(bar(v(x - 0.018, y + 0.018, ZP + 0.012), v(x + 0.018, y - 0.018, ZP + 0.012), 0.009, 0.004));
      }
  }

  // ---- the regulator relay: case, bezel, recessed face; scale ticks; the shaded tolerance band centred on the
  // bold setpoint mark; the needle inside the band (red, a live reading) on an ink hub
  const fzD = ZP + 0.085; // the face's front
  {
    dial.add(disc(DR + 0.05, 0.075, DX, DY, ZP, 64), disc(DR, 0.01, DX, DY, ZP + 0.075, 64));
    dial.add(new THREE.TorusGeometry(DR + 0.028, 0.026, 10, 72).translate(DX, DY, ZP + 0.085));
    const n = 8; // major divisions over 270°
    for (let i = 0; i <= n; i++) {
      const a = -135 + (270 * i) / n;
      if (a === SET) continue;
      dialK.add(bar(on(DX, DY, DR * 0.76, a, fzD), on(DX, DY, DR * 0.95, a, fzD), 0.016, 0.006));
      if (i < n) {
        const b = a + 270 / n / 2;
        dialK.add(bar(on(DX, DY, DR * 0.85, b, fzD), on(DX, DY, DR * 0.95, b, fzD), 0.011, 0.006));
      }
    }
    // The band: a raised sector (its outline) hatched across, centred on the setpoint
    const r0 = DR * 0.4, r1 = DR * 0.72;
    dial.add(sector(DX, DY, r0, r1, SET - BAND, SET + BAND, fzD, 0.02));
    for (let a = SET - BAND + 4; a <= SET + BAND - 3; a += 4.4) {
      if (Math.abs(a - SET) < 4) continue; // clear of the setpoint mark
      dialK.add(bar(on(DX, DY, r0 + 0.012, a - 2, fzD + 0.02), on(DX, DY, r1 - 0.012, a + 2, fzD + 0.02), 0.012, 0.003));
    }
    // The setpoint: one bold mark across the band and the scale
    dialK.add(bar(on(DX, DY, DR * 0.34, SET, fzD), on(DX, DY, DR * 0.97, SET, fzD), 0.034, 0.028));
    // The needle: a tapered blade with a short tail, in front of everything on the face
    const s = new THREE.Shape([
      new THREE.Vector2(-0.016, -0.06), new THREE.Vector2(0.016, -0.06), new THREE.Vector2(0.012, 0),
      new THREE.Vector2(0.004, DR * 0.82), new THREE.Vector2(-0.004, DR * 0.82), new THREE.Vector2(-0.012, 0),
    ]);
    dialLit.add(new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }).rotateZ(-NEEDLE * RAD).translate(DX, DY, fzD + 0.03));
    dialK.add(disc(0.032, 0.03, DX, DY, fzD + 0.02, 18));
    dial.add(disc(0.014, 0.012, DX, DY, fzD + 0.05, 10));
  }

  // ---- the tap-position indicator under the dial: a raised strip, a spine, seven ticks with stubs, one lit
  {
    const n = 7, pitch = 0.08, lit = 3, zf = ZP + 0.03;
    dial.add(bx(0.32, n * pitch + 0.1, 0.03, TX, TY, ZP + 0.015));
    const sx = TX - 0.08, top = TY + ((n - 1) * pitch) / 2;
    dialK.add(bar(v(sx, top + 0.04, zf), v(sx, top - (n - 1) * pitch - 0.04, zf), 0.016, 0.006));
    for (let i = 0; i < n; i++) {
      const y = top - i * pitch;
      dialK.add(bar(v(sx - 0.05, y, zf), v(sx, y, zf), 0.012, 0.006));
      if (i === lit) dialLit.add(bx(0.2, 0.034, 0.016, sx + 0.12, y, zf + 0.008));
      else dialK.add(bar(v(sx + 0.03, y, zf), v(sx + 0.17, y, zf), 0.018, 0.006));
    }
  }

  // ---- the card holder (always there): a backing, a frame round the pocket, two screws
  const zS = ZP + 0.02; // the sheet's back, on the backing
  {
    const hw = SW + 0.16, hh = SH + 0.18, fb = 0.07;
    holder.add(bx(hw, hh, 0.02, HX, HY, ZP + 0.01));
    // The frame: four rails turned 45° along their length (slanted faces, so they draw as lines head-on)
    const fx = hw / 2 - fb / 2, fy = hh / 2 - fb / 2, fz = zS + 0.012;
    const c = [v(HX - fx, HY - fy, fz), v(HX + fx, HY - fy, fz), v(HX + fx, HY + fy, fz), v(HX - fx, HY + fy, fz)];
    for (let i = 0; i < 4; i++) holder.add(crease(c[i], c[(i + 1) % 4], fb, fb));
    for (const sx of [-1, 1]) holderK.add(disc(0.016, 0.008, HX + sx * (hw / 2 - fb / 2), HY + hh / 2 - fb / 2, zS + 0.058, 10));
  }

  // ---- the switching programme: the sheet, six steps (a box, its tick, the step's line), the approval tick
  {
    const s = (u, w, dz = 0) => v(HX + u, HY + w, zS + 0.016 + dz);
    sheetW.add(bx(SW, SH, 0.016, HX, HY, zS + 0.008));
    sheetK.add(tick(s(0.12, 0.375), s(0.175, 0.31), s(0.29, 0.45), 0.032, 0.008));
    const b = 0.1, lw = 0.013;
    for (let i = 0; i < 6; i++) {
      const y = 0.2 - i * 0.125, x = -0.25;
      sheetK.add(
        bx(b, lw, 0.006, HX + x, HY + y + b / 2 - lw / 2, zS + 0.019), bx(b, lw, 0.006, HX + x, HY + y - b / 2 + lw / 2, zS + 0.019),
        bx(lw, b, 0.006, HX + x - b / 2 + lw / 2, HY + y, zS + 0.019), bx(lw, b, 0.006, HX + x + b / 2 - lw / 2, HY + y, zS + 0.019),
      );
      sheetK.add(tick(s(x - 0.028, y + 0.002, 0.004), s(x - 0.006, y - 0.024, 0.004), s(x + 0.05, y + 0.05, 0.004), 0.019, 0.006));
      sheetK.add(bar(s(-0.15, y), s(0.27, y), 0.022, 0.006));
    }
  }

  // ---- the DIN rail: a top-hat rail with its slots, two screws; sixteen stepped terminal blocks between end
  // plates and end stops, a screw on each step
  {
    const x0 = OX0 + 0.08, x1 = OX1 - 0.08, L = x1 - x0, xc = (x0 + x1) / 2;
    kiosk.add(bx(L, 0.1, 0.012, xc, RY, ZP + 0.006), bx(L, 0.06, 0.03, xc, RY, ZP + 0.015));
    const n = 16, pitch = 0.058, bw = 0.05, b0 = x0 + 0.06;
    for (let x = b0 + n * pitch + 0.12; x < x1 - 0.1; x += 0.1) kioskK.add(bx(0.055, 0.016, 0.004, x, RY, ZP + 0.031));
    kioskK.add(disc(0.016, 0.006, x1 - 0.05, RY, ZP + 0.03, 10));
    for (let i = 0; i < n; i++) {
      const x = b0 + pitch / 2 + i * pitch;
      kiosk.add(bx(bw, 0.17, 0.1, x, RY + 0.075, ZP + 0.03 + 0.05), bx(bw, 0.17, 0.15, x, RY - 0.085, ZP + 0.03 + 0.075));
      kioskK.add(disc(0.014, 0.006, x, RY + 0.1, ZP + 0.13, 10), disc(0.014, 0.006, x, RY - 0.09, ZP + 0.18, 10));
    }
    for (const x of [b0 - 0.012, b0 + n * pitch + 0.012]) kiosk.add(bx(0.022, 0.38, 0.165, x, RY - 0.005, ZP + 0.03 + 0.0825));
    for (const x of [b0 - 0.045, b0 + n * pitch + 0.045]) kiosk.add(bx(0.04, 0.2, 0.08, x, RY, ZP + 0.03 + 0.04));
  }

  // ---- two cable glands on the floor: hex nut, body, domed cap, and the cable stub going in
  {
    const fy = OY0 - 0.03;
    for (const x of [0.3, 0.55]) {
      const z = -0.05;
      kiosk.add(post(0.06, 0.035, x, fy, z, 6), post(0.045, 0.05, x, fy + 0.035, z, 16));
      kiosk.add(new THREE.SphereGeometry(0.045, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(x, fy + 0.085, z));
      kiosk.add(post(0.022, 0.06, x, fy + 0.11, z, 10));
    }
  }

  // ---- the door, hinged on the right edge and swung out: built closed in its own frame (hinge axis at the
  // origin, the leaf along -x, its inner face towards -z), then turned. Inner side: the pan's return flange,
  // the gasket (a rounded strip, so it draws as a double line), a stiffening panel, the latch, an earth stud.
  // Outer side: the handle, seen past the free edge. Hinges: knuckles on the body's frame and on the leaf
  {
    const hx = W / 2 + 0.02, hz = FZ + 0.07;
    const m = new THREE.Matrix4().makeRotationY(DOOR * RAD).setPosition(hx, 0, hz);
    const w = [], k = [];
    const dw = W - 0.04, x1 = -0.03, x0 = x1 - dw, xc = (x0 + x1) / 2;
    const y0 = PL + 0.06, y1 = H - 0.04, yc = (y0 + y1) / 2, dh = y1 - y0;
    const zi = -0.065; // the leaf's inner face
    w.push(bx(dw, dh, 0.06, xc, yc, -0.035));
    const fl = 0.05;
    const e = 0.012; // the pan's flange stands a little in from the leaf's edge
    w.push(bx(dw - 2 * e, fl, 0.05, xc, y1 - e - fl / 2, zi - 0.025), bx(dw - 2 * e, fl, 0.05, xc, y0 + e + fl / 2, zi - 0.025));
    w.push(bx(fl, dh - 2 * fl - 2 * e, 0.05, x0 + e + fl / 2, yc, zi - 0.025), bx(fl, dh - 2 * fl - 2 * e, 0.05, x1 - e - fl / 2, yc, zi - 0.025));
    const gi = 0.11, gz = zi - 0.012;
    const g = [v(x0 + gi, y0 + gi, gz), v(x1 - gi, y0 + gi, gz), v(x1 - gi, y1 - gi, gz), v(x0 + gi, y1 - gi, gz)];
    for (let i = 0; i < 4; i++) w.push(rod(g[i], g[(i + 1) % 4], 0.02, 8), new THREE.SphereGeometry(0.02, 8, 4).translate(g[i].x, g[i].y, g[i].z));
    w.push(bx(dw - 0.5, dh - 0.5, 0.012, xc, yc, zi - 0.006));
    // The latch near the free edge: a base, a lever turned a little, its pivot in ink
    const lx = x0 + 0.2, ly = yc + 0.05;
    w.push(bx(0.09, 0.22, 0.014, lx, ly, zi - 0.007));
    w.push(new THREE.BoxGeometry(0.045, 0.2, 0.024).rotateZ(-12 * RAD).translate(lx, ly - 0.03, zi - 0.026));
    k.push(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 12).rotateX(Math.PI / 2).translate(lx, ly + 0.05, zi - 0.04));
    k.push(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 12).rotateX(Math.PI / 2).translate(x0 + 0.22, y0 + 0.24, zi - 0.006));
    // The outer handle on the free edge's side
    w.push(bx(0.08, 0.26, 0.02, x0 + 0.12, yc, 0.01), bx(0.045, 0.2, 0.045, x0 + 0.12, yc - 0.01, 0.042));
    // Hinge leaves and knuckles on the leaf (the body's halves below)
    for (const y of [0.75, 2.12]) {
      w.push(bx(0.07, 0.24, 0.015, -0.055, y, 0.003), post(0.026, 0.11, 0, y - 0.115, 0, 12));
      k.push(post(0.012, 0.012, 0, y - 0.127, 0, 8));
    }
    kiosk.add(w.map((geo) => geo.applyMatrix4(m)));
    kioskK.add(k.map((geo) => geo.applyMatrix4(m)));
    for (const y of [0.75, 2.12]) {
      kiosk.add(bx(0.05, 0.24, 0.07, W / 2 - 0.005, y, FZ + 0.035), post(0.026, 0.115, hx, y + 0.003, hz, 12));
      kioskK.add(post(0.012, 0.012, hx, y + 0.118, hz, 8));
    }
  }

  // ---- assemble; the sheet stays live (state plan clips it), everything else bakes
  const sheet = new THREE.Group();
  sheet.name = "programme-sheet";
  sheet.add(sheetW.out(), sheetK.out());
  const still = [kiosk, kioskK, dial, dialK, dialLit, holder, holderK].map((b) => b.out()).filter(Boolean);
  group.add(...still, sheet);
  bake(group, { keep: [sheet] });

  // Names: Spec on the band (left of the needle), Plan on the programme's first steps (hung on the holder, so the
  // name stands whether the sheet is up or not)
  const specAt = on(DX, DY, DR * 0.56, SET - 15, fzD + 0.023).add(P);
  const planAt = v(HX + 0.05, HY + 0.2, zS + 0.025).add(P);
  const spec = leader("spec", ["spec", "all"]);
  spec.position.copy(specAt);
  group.children.find((m) => m.userData.baked && m.userData.tags.join() === DIAL.join() && m.userData.role !== 2).add(spec);
  const plan = leader("plan", ["plan", "all"]);
  plan.position.copy(planAt);
  group.children.find((m) => m.userData.baked && m.userData.tags.join() === PROG.join() && m.userData.role !== 2).add(plan);

  const points = {
    spec: specAt.clone(),
    plan: v(HX, HY, zS).add(P),
    regulator: v(0, (OY0 + OY1) / 2, FZ).add(P),
  };

  // plan: the programme comes up on its holder from the sheet's foot
  const lo = P.y + HY - SH / 2 - 0.01, hi = P.y + HY + SH / 2 + 0.06;
  let clippedAt = null;
  function apply(state) {
    if (!state) return;
    const p = Math.min(1, Math.max(0, state.plan ?? 0));
    sheet.visible = p > 0.001;
    // clipY walks the sheet's meshes: only when the level changes
    if (!sheet.visible || p === clippedAt) return;
    clippedAt = p;
    if (p >= 0.999) clipY(sheet);
    else clipY(sheet, -Infinity, lo + (hi - lo) * p);
  }

  return { group, points, apply };
}
