// The relay cabinet (docs/model.md, "Extensions"; look from subject-third-party.JPEG for the cabinet and
// subject-extensions.JPEG for the rack, owner's round 9): an outdoor cabinet on the substation's slab, inside the
// fence, on a concrete plinth, door open (hinged on its right edge, swung about 110° out). On its mounting plate,
// upright, the extensions rack: four plug-in modules of different widths and a blank cover, each module with one
// round white lamp, one toggle and two pull handles; one ribbon cable from each module's header runs up into a
// slot in the plate, red on modules 1 and 3 counting from the left (live, tagged conductor), white on 2 and 4.
// Substations do run vendors' plug-in protection and communication modules wired to the switchgear: each runs
// with the switchgear's reach, as an extension runs with the agent's rights (s09 beat 2). The control cables
// leave through a gland in the floor, down into the slab's trench. Built in world coordinates from LAYOUT (the
// group stays at the origin): local x, y, z are offsets from the cabinet's foot centre, front towards +z.
import * as THREE from "three";
import { WHITE, INK, bake, joinGeometries, ring, roundRect } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, v } from "../layout.js";

const P = LAYOUT.substation.relay; // the cabinet's foot centre
const RAD = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- the cabinet (symbolic, about a metre) ----------
const W = 1.5, D = 0.75, H = 2.3; // body width, depth, foot to the roof's underside
const PL = 0.2; // plinth height
const T = 0.05; // wall
const FZ = D / 2; // the front plane
const OX0 = -W / 2 + 0.1, OX1 = W / 2 - 0.1; // the door opening, inside the face frame
const OY0 = PL + 0.1, OY1 = H - 0.1;
const ZP = -D / 2 + 0.13; // the mounting plate's face, on standoffs ahead of the back wall
const DOOR = 110; // degrees the door stands open

// ---------- the rack, in its own frame (x across, y out of the plate, z down the plate) ----------
// The rack stands on the mounting plate, scaled K from its first drawing: its flange spans z RACK_Z, the modules
// MOD_Z; the ribbons' headers sit at the top end (small z) and the cables run up into a slot at SLOT_Z
const K = 2;
const RACK_Y = 1.32; // the rack's centre on the plate (cabinet y)
const EXT_HW = 0.28; // half the rack's width
const RACK_Z = [0.16, 0.46];
const MOD_Z = [0.18, 0.44];
const MOD_C = (MOD_Z[0] + MOD_Z[1]) / 2;
const MOD_L = MOD_Z[1] - MOD_Z[0];
const SLOTS = [0.09, 0.105, 0.115, 0.078, 0.096]; // modules 1–4 from the left, then the blank
const RAIL = 0.006;
const LIVE = [0, 2]; // modules 1 and 3: their ribbons are wired live
const RIB_W = 0.05;
const SLOT_Z = 0.094;

const BASE = ["substation", "relay"];
const CAB = [...BASE, "relay:cabinet"];
const EXT = [...BASE, "extensions"];
const EXT_MOD = [...EXT, "extensions:module"];
const EXT_LIVE = [...EXT, "conductor", "extensions:ribbon"];

const AX = V(1, 0, 0);
const AY = V(0, 1, 0);
// Geometry helpers in the rack's frame
const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const C = (rt, rb, h, seg, x, y, z) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y, z);
// A flat rounded frame (w across, d deep, border b) lying on y = 0 and rising h
function frameGeo(w, d, b, h, r = 0.006) {
  const s = roundRect(w, d, r);
  s.holes.push(roundRect(w - 2 * b, d - 2 * b, Math.max(0.002, r - b / 2)));
  return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 4 }).rotateX(-Math.PI / 2);
}

// A flat ribbon cable along a path in the yz plane: a band RIB_W wide and t thick, four grooves along its top
// between five wires. Every facet is its own strip (smooth along the cable), so edges and grooves draw as lines
function ribbon(pts, t = 0.006) {
  const P = new THREE.CatmullRomCurve3(pts, false, "centripetal").getSpacedPoints(48);
  const w = RIB_W;
  const h = t / 2;
  const prof = [[w / 2, -h], [-w / 2, -h], [-w / 2, h]];
  for (let k = 1; k < 5; k++) {
    const u = -w / 2 + (k * w) / 5;
    prof.push([u - 0.0018, h], [u, h - 0.0018], [u + 0.0018, h]);
  }
  prof.push([w / 2, h]);
  const frames = P.map((p, i) => {
    const tan = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize();
    return { p, n: AX.clone().cross(tan).normalize() };
  });
  const at2 = (f, [u, v]) => f.p.clone().addScaledVector(AX, u).addScaledVector(f.n, v);
  const pos = [];
  const idx = [];
  for (let j = 0; j < prof.length; j++) {
    const a = prof[j];
    const b = prof[(j + 1) % prof.length];
    const base = pos.length / 3;
    frames.forEach((f) => pos.push(...at2(f, a).toArray(), ...at2(f, b).toArray()));
    // Outward: the facet's normal in the profile, away from the centreline
    const out = [b[1] - a[1], -(b[0] - a[0])];
    for (let i = 0; i < frames.length - 1; i++) {
      const [p0, p1, q0, q1] = [base + 2 * i, base + 2 * i + 1, base + 2 * i + 2, base + 2 * i + 3];
      const tri = [[p0, q0, p1], [p1, q0, q1]];
      // Orient each pair so its face normal points out of the band
      const A = V(...pos.slice(p0 * 3, p0 * 3 + 3));
      const Bv = V(...pos.slice(p1 * 3, p1 * 3 + 3));
      const Q = V(...pos.slice(q0 * 3, q0 * 3 + 3));
      const n = Bv.clone().sub(A).cross(Q.clone().sub(A));
      const o = AX.clone().multiplyScalar(out[0]).addScaledVector(frames[i].n, out[1]);
      const wrong = n.dot(o) < 0;
      tri.forEach((tr) => idx.push(...(wrong ? [tr[0], tr[2], tr[1]] : tr)));
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// One plug-in module at x (width w): face plate with its raised border and two captive screws, one round white
// lamp, one toggle, a pull handle at each end, the ribbon's header at the far end
function moduleGeos(x, w) {
  const g = [];
  const top = 0.01;
  g.push(B(w - 0.004, 0.016, MOD_L - 0.002, x, top - 0.008, MOD_C));
  g.push(frameGeo(w - 0.016, MOD_L - 0.016, 0.0045, 0.003).translate(x, top, MOD_C));
  for (const [sx, sz] of [[-1, 1], [1, -1]]) g.push(C(0.0045, 0.0055, 0.004, 14, x + sx * (w / 2 - 0.016), top + 0.002, MOD_C + sz * 0.065));
  // Lamp: bezel ring, lens, dome
  const lz = MOD_C - 0.035;
  g.push(ring(0.0155, 0.0032, top + 0.004).translate(x, 0, lz));
  g.push(C(0.0118, 0.0125, 0.008, 24, x, top + 0.004, lz));
  g.push(new THREE.SphereGeometry(0.0118, 20, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.55, 1).translate(x, top + 0.008, lz));
  // Toggle: hex nut, collar, lever leaning towards the operator, ball tip
  const tz = MOD_C + 0.035;
  g.push(C(0.0105, 0.0105, 0.006, 6, x, top + 0.003, tz));
  g.push(C(0.0062, 0.007, 0.006, 16, x, top + 0.009, tz));
  const lever = new THREE.CylinderGeometry(0.0028, 0.0034, 0.03, 10).translate(0, 0.015, 0).rotateX(0.45);
  g.push(lever.translate(x, top + 0.011, tz));
  g.push(new THREE.SphereGeometry(0.0055, 12, 8).translate(x, top + 0.011 + 0.03 * Math.cos(0.45), tz + 0.03 * Math.sin(0.45)));
  // Pull handles: a bar on two posts, at each end
  const hw = Math.min(w * 0.3, 0.028);
  for (const z of [MOD_C - 0.095, MOD_C + 0.095]) {
    for (const s of [-1, 1]) g.push(B(0.008, 0.02, 0.012, x + s * hw, top + 0.01, z));
    g.push(B(2 * hw + 0.008, 0.008, 0.014, x, top + 0.022, z));
  }
  // The ribbon's header, its latches on either side
  const hz = MOD_Z[0] + 0.011;
  g.push(B(RIB_W + 0.012, 0.014, 0.022, x, top + 0.007, hz));
  for (const s of [-1, 1]) g.push(B(0.005, 0.018, 0.014, x + s * (RIB_W / 2 + 0.0085), top + 0.009, hz));
  return g;
}

// The rack and its ribbons in the rack's frame: the flange (corner screws, two per slot), the slots and rails,
// the four modules and the blank, the slot in the plate the ribbons run into; returns the group (placed upright
// on the plate), the module mesh (for the leaders) and the slots' centres
function rack() {
  const g = new THREE.Group();
  g.position.set(0, RACK_Y + ((RACK_Z[0] + RACK_Z[1]) / 2) * K, ZP);
  g.rotation.x = Math.PI / 2; // local y (out of the face) towards +z, local z down the plate
  g.scale.setScalar(K);
  const body = [];
  const mods = [];
  const ink = [];
  const FW = 2 * EXT_HW;
  const FD = RACK_Z[1] - RACK_Z[0];
  const fz = (RACK_Z[0] + RACK_Z[1]) / 2;
  body.push(frameGeo(FW, FD, 0.02, 0.008, 0.01).translate(0, 0, fz));
  body.push(B(FW - 0.02, 0.006, FD - 0.02, 0, 0.003, fz));
  for (const sx of [-1, 1]) for (const z of RACK_Z) body.push(C(0.0055, 0.007, 0.004, 14, sx * (EXT_HW - 0.01), 0.01, z + (z === RACK_Z[0] ? 0.01 : -0.01)));
  let x = -EXT_HW + 0.02;
  const centres = [];
  const rail = (rx) => {
    body.push(B(RAIL, 0.014, MOD_L, rx, 0.001, MOD_C));
    for (const z of RACK_Z) body.push(B(0.012, 0.008, 0.012, rx, 0.012, z + (z === RACK_Z[0] ? 0.01 : -0.01)));
  };
  rail(x + RAIL / 2);
  x += RAIL;
  SLOTS.forEach((w, i) => {
    const cx = x + w / 2;
    centres.push(cx);
    if (i < 4) mods.push(...moduleGeos(cx, w));
    else {
      // The blank cover: a plate, its raised border, four screws
      body.push(B(w - 0.004, 0.016, MOD_L - 0.002, cx, 0.002, MOD_C));
      body.push(frameGeo(w - 0.016, MOD_L - 0.016, 0.0045, 0.003).translate(cx, 0.01, MOD_C));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) body.push(C(0.0045, 0.0055, 0.004, 14, cx + sx * (w / 2 - 0.018), 0.012, MOD_C + sz * (MOD_L / 2 - 0.018)));
    }
    for (const z of [RACK_Z[0] + 0.01, RACK_Z[1] - 0.01]) body.push(C(0.005, 0.0062, 0.004, 14, cx + w * 0.3, 0.01, z));
    x += w;
    rail(x + RAIL / 2);
    x += RAIL;
  });
  // The slot above the rack: a dark gap in the plate in its grommet frame
  ink.push(B(0.5, 0.002, 0.022, 0, 0.001, SLOT_Z));
  body.push(frameGeo(0.516, 0.036, 0.007, 0.004, 0.006).translate(0, 0, SLOT_Z));
  // Ribbons: from each module's header, over the flange's top edge, up and into the slot
  const live = [];
  const dead = [];
  centres.slice(0, 4).forEach((cx, i) => {
    const pts = [[0.195, 0.017], [0.174, 0.025], [0.152, 0.028], [0.13, 0.022], [0.112, 0.011], [0.1, 0.0], [SLOT_Z, -0.012]].map(([z, y]) => V(cx, y, z));
    (LIVE.includes(i) ? live : dead).push(ribbon(pts));
  });
  const modMesh = mesh(joinGeometries([...mods, ...dead]), WHITE, EXT_MOD);
  g.add(mesh(joinGeometries(body), WHITE, EXT), modMesh, mesh(joinGeometries(ink), INK, EXT));
  g.add(mesh(joinGeometries(live), WHITE, EXT_LIVE));
  return { g, modMesh, centres };
}

// ---------- the cabinet's helpers (local coordinates; the buckets move them to P) ----------
const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
// A short cylinder whose axis runs along z, its back face at z
const disc = (r, h, x, y, z, seg = 20) => new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2).translate(x, y, z + h / 2);
// An upright cylinder standing on y
const post = (r, h, x, y, z, seg = 16, r2 = r) => new THREE.CylinderGeometry(r, r2, h, seg).translate(x, y + h / 2, z);
// A round rod from p to q (the gasket's rounded strip)
function rod(p, q, r, seg = 8) {
  const d = q.clone().sub(p);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
  return g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
}

export function buildRelay() {
  const group = new THREE.Group();
  group.name = "relay";
  const w = [];
  const k = [];

  // ---- the plinth: a concrete block, its top course inset, set a little forward of the body
  const pz = 0.08, pw = W + 0.3, pd = D + 0.24;
  w.push(bx(pw, PL - 0.04, pd, 0, (PL - 0.04) / 2, pz), bx(pw - 0.08, 0.04, pd - 0.08, 0, PL - 0.02, pz));

  // ---- the body: back, sides, floor and top; the face frame round the opening, a little proud; the inner return
  {
    const h = H - PL, yc = PL + h / 2, wz = -0.04;
    w.push(bx(W, h, T, 0, yc, -D / 2 + T / 2));
    for (const sx of [-1, 1]) w.push(bx(T, h, D + wz, sx * (W / 2 - T / 2), yc, wz / 2));
    w.push(bx(W - 2 * T, OY0 - 0.03 - PL, D + wz - T, 0, (PL + OY0 - 0.03) / 2, (wz + T) / 2));
    w.push(bx(W - 2 * T, T, D + wz - T, 0, H - T / 2, (wz + T) / 2));
    const fw = W + 0.02, fz = FZ - 0.025;
    w.push(bx(OX0 + fw / 2, h, 0.05, (-fw / 2 + OX0) / 2, yc, fz), bx(fw / 2 - OX1, h, 0.05, (OX1 + fw / 2) / 2, yc, fz));
    w.push(bx(OX1 - OX0, H - OY1, 0.05, (OX0 + OX1) / 2, (OY1 + H) / 2, fz), bx(OX1 - OX0, OY0 - PL, 0.05, (OX0 + OX1) / 2, (PL + OY0) / 2, fz));
    const lz = FZ - 0.09, lw = 0.03;
    w.push(bx(lw, OY1 - OY0, 0.08, OX0 + lw / 2, (OY0 + OY1) / 2, lz), bx(lw, OY1 - OY0, 0.08, OX1 - lw / 2, (OY0 + OY1) / 2, lz));
    w.push(bx(OX1 - OX0, lw, 0.08, (OX0 + OX1) / 2, OY1 - lw / 2, lz), bx(OX1 - OX0, lw, 0.08, (OX0 + OX1) / 2, OY0 + lw / 2, lz));
  }

  // ---- the roof: a flat lid overhanging all round, a drip lip under its front edge
  w.push(bx(W + 0.12, 0.06, D + 0.14, 0, H + 0.03, 0.03), bx(W + 0.1, 0.025, 0.025, 0, H - 0.012, FZ + 0.085));

  // ---- the mounting plate on standoffs, four screws
  {
    const mw = W - 2 * T - 0.12, my0 = OY0 + 0.03, my1 = OY1 - 0.04;
    w.push(bx(mw, my1 - my0, 0.03, 0, (my0 + my1) / 2, ZP - 0.015));
    const back = -D / 2 + T, so = ZP - 0.03 - back;
    for (const x of [-mw / 2 + 0.07, mw / 2 - 0.07])
      for (const y of [my0 + 0.08, my1 - 0.08]) {
        w.push(disc(0.03, so, x, y, back, 8), disc(0.026, 0.012, x, y, ZP, 14));
        k.push(disc(0.009, 0.004, x, y, ZP + 0.012, 8));
      }
  }

  // ---- a cable gland in the floor: hex nut, body, domed cap; the control cables go down into the slab
  {
    const fy = OY0 - 0.03, x = 0.35, z = -0.08;
    w.push(post(0.06, 0.035, x, fy, z, 6), post(0.045, 0.05, x, fy + 0.035, z, 16));
    w.push(new THREE.SphereGeometry(0.045, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(x, fy + 0.085, z));
    w.push(rod(V(x, fy + 0.12, z), V(x, RACK_Y - 0.36, ZP + 0.03), 0.022, 10));
  }

  // ---- the door, hinged on the right edge and swung out: built closed in its own frame (hinge axis at the
  // origin, the leaf along -x, its inner face towards -z), then turned. Inner side: the pan's flange, the gasket
  // (a rounded strip, so it draws as a double line), the latch. Outer side: the handle. Hinges on both halves
  {
    const hx = W / 2 + 0.02, hz = FZ + 0.07;
    const m = new THREE.Matrix4().makeRotationY(DOOR * RAD).setPosition(hx, 0, hz);
    const dw = W - 0.04, x1 = -0.03, x0 = x1 - dw, xc = (x0 + x1) / 2;
    const y0 = PL + 0.06, y1 = H - 0.04, yc = (y0 + y1) / 2, dh = y1 - y0;
    const zi = -0.06;
    const d = [], dk = [];
    d.push(bx(dw, dh, 0.06, xc, yc, -0.03));
    const fl = 0.05, e = 0.012;
    d.push(bx(dw - 2 * e, fl, 0.05, xc, y1 - e - fl / 2, zi - 0.025), bx(dw - 2 * e, fl, 0.05, xc, y0 + e + fl / 2, zi - 0.025));
    d.push(bx(fl, dh - 2 * fl - 2 * e, 0.05, x0 + e + fl / 2, yc, zi - 0.025), bx(fl, dh - 2 * fl - 2 * e, 0.05, x1 - e - fl / 2, yc, zi - 0.025));
    const gi = 0.1, gz = zi - 0.012;
    const gp = [v(x0 + gi, y0 + gi, gz), v(x1 - gi, y0 + gi, gz), v(x1 - gi, y1 - gi, gz), v(x0 + gi, y1 - gi, gz)];
    for (let i = 0; i < 4; i++) d.push(rod(gp[i], gp[(i + 1) % 4], 0.018, 8), new THREE.SphereGeometry(0.018, 8, 4).translate(gp[i].x, gp[i].y, gp[i].z));
    const lx = x0 + 0.17, ly = yc;
    d.push(bx(0.08, 0.2, 0.014, lx, ly, zi - 0.007), new THREE.BoxGeometry(0.04, 0.18, 0.022).rotateZ(-12 * RAD).translate(lx, ly - 0.03, zi - 0.025));
    dk.push(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 12).rotateX(Math.PI / 2).translate(lx, ly + 0.05, zi - 0.038));
    d.push(bx(0.07, 0.24, 0.02, x0 + 0.1, yc, 0.01), bx(0.04, 0.18, 0.04, x0 + 0.1, yc - 0.01, 0.04));
    for (const y of [0.6, 1.95]) {
      d.push(bx(0.06, 0.2, 0.015, -0.05, y, 0.003), post(0.024, 0.1, 0, y - 0.105, 0, 12));
      dk.push(post(0.011, 0.012, 0, y - 0.117, 0, 8));
    }
    w.push(...d.map((geo) => geo.applyMatrix4(m)));
    k.push(...dk.map((geo) => geo.applyMatrix4(m)));
    for (const y of [0.6, 1.95]) {
      w.push(bx(0.05, 0.2, 0.07, W / 2 - 0.005, y, FZ + 0.035), post(0.024, 0.105, hx, y + 0.003, hz, 12));
      k.push(post(0.011, 0.012, hx, y + 0.108, hz, 8));
    }
  }

  const at = (geos) => joinGeometries(geos).translate(P.x, P.y, P.z);
  group.add(mesh(at(w), WHITE, CAB), mesh(at(k), INK, CAB));
  const r = rack();
  r.g.position.add(P);
  group.add(r.g);

  // Names on the modules' faces (rack frame), hung on the module mesh so the name never takes the energy
  // colour: Extensions on module 2, Plugins and tool servers on module 3, a live one
  const ext = leader("extensions", ["extensions", "all"]);
  ext.position.set(r.centres[1] + 0.022, 0.0125, MOD_C);
  r.modMesh.add(ext);
  const plug = leader("plugins", ["plugins", "all"]);
  plug.position.set(r.centres[2] + 0.022, 0.0125, MOD_C);
  r.modMesh.add(plug);

  group.updateMatrixWorld(true);
  const points = {
    relay: v(0, (OY0 + OY1) / 2, FZ).add(P),
    extensions: r.g.localToWorld(V(0, 0.02, MOD_C)),
  };
  bake(group);
  return { group, points, apply() {} };
}
