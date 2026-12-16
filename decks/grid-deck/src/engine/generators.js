// The local generators (docs/model.md: Turbine, Solar field, Inverter) and their cables to the substation's bays.
// Built in world coordinates from LAYOUT. The turbine's rotor spins (tick); each generator rises into place
// with its state (gen.turbine, gen.solar), its cable running out to the substation last.
import * as THREE from "three";
import { WHITE, INK, at, box, cyl, plate, roundRect, crease, ring, joinGeometries, bake } from "../../../../framework/scene/kit.js";
import { mesh } from "../../../../framework/scene/parts.js";
import { leader } from "../../../../framework/scene/labels.js";
import { RAD } from "../../../../framework/scene/math.js";
import { LAYOUT, v } from "../layout.js";

const TURBINE = ["turbine", "generator", "generator:turbine"];
const SOLAR = ["solar", "generator", "generator:solar"];
const INVERTER = ["inverter", "generator:solar"];
const CABLE_TURBINE = ["conductor", "conductor:turbine"];
const CABLE_SOLAR = ["conductor", "conductor:solar"];
const CABLE_R = 0.09;
const GROUND = CABLE_R; // a cable lying on the ground

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => (x = clamp01(x), x * x * (3 - 2 * x));
const span = (g, a, b) => ease((g - a) / (b - a));

// A cable route through the points, its corners rounded (the reference's cable bends), as one curve
function route(pts, fillet = 0.6) {
  const path = new THREE.CurvePath();
  let prev = pts[0].clone();
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const d1 = b.clone().sub(a);
    const d2 = c.clone().sub(b);
    const r = Math.min(fillet, d1.length() / 2, d2.length() / 2);
    const p = b.clone().sub(d1.normalize().multiplyScalar(r));
    const q = b.clone().add(d2.normalize().multiplyScalar(r));
    if (prev.distanceTo(p) > 1e-4) path.add(new THREE.LineCurve3(prev, p));
    path.add(new THREE.QuadraticBezierCurve3(p, b.clone(), q));
    prev = q;
  }
  path.add(new THREE.LineCurve3(prev, pts.at(-1).clone()));
  return path;
}
const tube = (pts, r = CABLE_R) => {
  const path = route(pts);
  return new THREE.TubeGeometry(path, Math.max(8, Math.ceil(path.getLength() / 0.3)), r, 6, false);
};

// A cable drawn from its start: the draw range shows its first t (no geometry rebuilt)
function reveal(m, t) {
  m.visible = t > 0.001;
  const n = m.geometry.attributes.position.count;
  m.geometry.setDrawRange(0, t >= 1 ? Infinity : Math.floor((n * t) / 3) * 3);
}

// ---------- turbine ----------

function buildTurbine() {
  const T = LAYOUT.turbine;
  const g = new THREE.Group();
  g.position.copy(T.at);
  const add = (m) => (g.add(m), m);

  // Foundation: a round slab and its plinth
  add(at(cyl(2.0, 0.25, TURBINE, WHITE, 48), 0, 0.125, 0));
  add(at(cyl(1.3, 0.15, TURBINE, WHITE, 40), 0, 0.325, 0));

  // Tapered tower, its section flanges, the yaw bearing on top
  const base = 0.4;
  const top = T.hub - 0.85;
  const [rb, rt] = [0.95, 0.5];
  const rAt = (y) => rb + ((rt - rb) * (y - base)) / (top - base);
  add(at(mesh(new THREE.CylinderGeometry(rt, rb, top - base, 36), WHITE, TURBINE), 0, (base + top) / 2, 0));
  [0.55, 6.5, 12.8].forEach((y) => add(mesh(ring(rAt(y) + 0.015, 0.055, y), WHITE, TURBINE)));
  add(at(cyl(0.56, 0.2, TURBINE, WHITE, 32), 0, top + 0.1, 0));

  // The tower door facing the audience, its handle and the step below
  const zDoor = rAt(1.2) - 0.1;
  add(at(plate(0.62, 1.25, 0.08, 0.12, TURBINE), 0, 1.3, zDoor));
  add(at(plate(0.62, 1.25, 0.04, 0.12, TURBINE, { border: 0.07 }), 0, 1.3, zDoor + 0.08));
  add(at(box(0.05, 0.22, 0.06, TURBINE, INK), 0.18, 1.25, zDoor + 0.11));
  add(at(box(0.8, 0.12, 0.4, TURBINE), 0, 0.46, zDoor + 0.25));

  // Nacelle: a rounded box along z, the rotor at its front (+z, towards the audience)
  const [nw, nh, len] = [1.3, 1.35, 4.2];
  const nGeo = new THREE.ExtrudeGeometry(roundRect(nw, nh, 0.35), {
    depth: len, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.2, bevelSegments: 3, curveSegments: 6,
  });
  const zBack = -2.8;
  const nacelle = add(at(mesh(nGeo, WHITE, TURBINE), 0, T.hub, zBack));
  const zFront = zBack + len + 0.22;
  const hw = nw / 2 + 0.2;
  const hh = nh / 2 + 0.2;
  // Cover seam round the body, a roof hatch, cooling louvres on both sides
  const seam = [];
  const zs = zBack + 1.5;
  seam.push(crease(v(-hw + 0.1, T.hub + hh, zs), v(hw - 0.1, T.hub + hh, zs), 0.06));
  [-1, 1].forEach((s) => seam.push(crease(v(s * hw, T.hub - hh + 0.15, zs), v(s * hw, T.hub + hh - 0.15, zs), 0.06)));
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 4; i++) {
      const z = zBack + 0.2 + i * 0.28;
      seam.push(crease(v(s * hw, T.hub - 0.3, z), v(s * hw, T.hub + 0.35, z + 0.12), 0.06));
    }
  });
  add(mesh(joinGeometries(seam), WHITE, TURBINE));
  const hatch = plate(0.8, 1.1, 0.06, 0.1, TURBINE);
  hatch.rotation.x = -Math.PI / 2;
  add(at(hatch, 0, T.hub + hh, zBack + 3.0));
  // Weather mast at the rear: post, vane, anemometer cups
  add(at(cyl(0.05, 0.9, TURBINE, WHITE, 8), 0, T.hub + hh + 0.45, zBack + 0.5));
  add(at(box(0.05, 0.3, 0.55, TURBINE), 0, T.hub + hh + 0.85, zBack + 0.3));
  add(at(cyl(0.12, 0.05, TURBINE, WHITE, 12), 0, T.hub + hh + 0.95, zBack + 0.6));
  for (let i = 0; i < 3; i++) {
    const a = (i * 120 + 30) * RAD;
    add(at(mesh(new THREE.SphereGeometry(0.08, 10, 6), WHITE, TURBINE), Math.cos(a) * 0.26, T.hub + hh + 1.0, zBack + 0.6 + Math.sin(a) * 0.26));
  }
  // Hub flange where the rotor meets the nacelle
  const flange = add(at(mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.16, 36), WHITE, TURBINE), 0, T.hub, zFront + 0.08));
  flange.rotation.x = Math.PI / 2;

  // The name on the nacelle's roof, clear of the blades
  const lead = leader("turbine", ["turbine", "all", "generators"]);
  lead.position.set(0, hh + 0.05, -1.0 - zBack); // in the nacelle mesh's frame (it sits at zBack)
  nacelle.add(lead);

  // Rotor: spinner and three tapered blades, turning about the nacelle's axis (z)
  const rotor = new THREE.Group();
  rotor.position.set(0, T.hub, zFront + 0.16);
  const spin = new THREE.LatheGeometry(
    [[0, 1.5], [0.3, 1.36], [0.56, 1.05], [0.73, 0.62], [0.8, 0.25], [0.8, 0]].map(([r, y]) => new THREE.Vector2(r, y)),
    36,
  );
  spin.rotateX(Math.PI / 2); // its axis along +z
  rotor.add(mesh(spin, WHITE, TURBINE));
  rotor.add(mesh(ring(0.8, 0.04, 0).rotateX(Math.PI / 2).translate(0, 0, 0.26), WHITE, TURBINE));
  const L = T.blade;
  const s = new THREE.Shape();
  s.moveTo(-0.24, 0.9);
  s.lineTo(-0.27, 1.8);
  s.quadraticCurveTo(-0.24, 0.6 * L, -0.06, L);
  s.lineTo(0.07, L);
  s.quadraticCurveTo(0.24, 0.5 * L, 0.6, 2.4);
  s.quadraticCurveTo(0.6, 1.5, 0.24, 1.2);
  s.lineTo(0.24, 0.9);
  const bladeGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1, curveSegments: 12,
  });
  bladeGeo.translate(0, 0, -0.05);
  bladeGeo.rotateY(12 * RAD); // pitched: its faces slant, so its outline reads
  const rootGeo = new THREE.CylinderGeometry(0.25, 0.27, 0.9, 16).translate(0, 0.75, 0);
  const pitchRing = ring(0.3, 0.05, 1.05);
  const blade = joinGeometries([bladeGeo, rootGeo, pitchRing]);
  for (let i = 0; i < 3; i++) {
    const b = mesh(i ? blade.clone() : blade, WHITE, TURBINE);
    b.rotation.z = (i * 120 + 8) * RAD;
    b.position.z = 0.42;
    rotor.add(b);
  }
  bake(rotor);
  g.add(rotor);

  bake(g, { keep: [rotor] });

  // The buried feed cable: out of the tower's plinth, down onto the ground, along to the turbine bay
  const o = T.at;
  const to = T.cableTo;
  const pts = [
    v(o.x + 0.85, 0.4 + CABLE_R, o.z), v(o.x + 1.25, 0.4 + CABLE_R, o.z), v(o.x + 1.45, 0.25 + CABLE_R, o.z),
    v(o.x + 1.9, 0.25 + CABLE_R, o.z), v(o.x + 2.25, GROUND, o.z),
    v(-27, GROUND, o.z), v(-27, GROUND, to.z), v(to.x - 0.7, GROUND, to.z), v(to.x - 0.15, to.y - 0.05, to.z), v(to.x, to.y, to.z),
  ];
  const cable = mesh(
    joinGeometries([tube(pts)]),
    WHITE,
    CABLE_TURBINE,
  );
  // The cable's centreline, for the pulse that rides it (src/engine/line.js)
  return { group: g, rotor, cable, hub: rotor.position.clone().add(T.at), route: route(pts).getSpacedPoints(80) };
}

// ---------- solar field ----------

const CELLS_FAR = 90; // camera distance (world units) from which a panel's cell lines no longer show
const PANEL = { w: 4.8, h: 3.2, tilt: 25 * RAD, cy: 1.6, cols: 6, rows: 4 };
const SLOTS = [-1, 0, 1].flatMap((c) => [-1, 1].map((r) => [c * 5.6, r * 3.2])); // [dx, dz] round the field's centre

function buildPanel(px, pz) {
  const { w, h, tilt, cy, cols, rows } = PANEL;
  const g = new THREE.Group();
  g.position.set(px, 0, pz);
  // The module in its own frame: face towards +z, then tilted back so it faces the sky and the audience
  const face = new THREE.Group();
  face.position.y = cy;
  face.rotation.x = -(90 * RAD - tilt);
  face.add(plate(w - 0.08, h - 0.08, 0.07, 0.04, SOLAR));
  face.add(at(plate(w, h, 0.1, 0.06, SOLAR, { border: 0.12 }), 0, 0, 0.04));
  // Cell grid: thin lines every cell, stronger ones between blocks of 2 × 2 (the reference's six blocks)
  const [iw, ih] = [w - 0.24, h - 0.24];
  // The cell lines are thinner than a pixel from afar, where they would draw dashed: they show only near
  // (three.js LOD on the camera's distance), the block lines always
  const lines = [];
  const cells = [];
  const zc = 0.075;
  for (let i = 1; i < cols; i++) {
    const x = -iw / 2 + (iw * i) / cols;
    (i % 2 ? cells : lines).push(crease(v(x, -ih / 2, zc), v(x, ih / 2, zc), i % 2 ? 0.05 : 0.085));
  }
  for (let j = 1; j < rows; j++) {
    const y = -ih / 2 + (ih * j) / rows;
    (j % 2 ? cells : lines).push(crease(v(-iw / 2, y, zc), v(iw / 2, y, zc), j % 2 ? 0.05 : 0.085));
  }
  const fine = new THREE.LOD();
  fine.addLevel(mesh(joinGeometries(cells), WHITE, SOLAR), 0);
  fine.addLevel(new THREE.Object3D(), CELLS_FAR);
  face.add(fine);
  // A busbar strip along the low edge and a reflection strip across one corner
  lines.push(crease(v(-iw / 2 + 0.1, -ih / 2 + 0.08, zc + 0.01), v(-iw / 2 + 0.9, -ih / 2 + 0.08, zc + 0.01), 0.05));
  lines.push(crease(v(iw / 2 - 1.0, ih / 2 - 0.15, zc + 0.01), v(iw / 2 - 0.25, ih / 2 - 0.75, zc + 0.01), 0.05));
  face.add(mesh(joinGeometries(lines), WHITE, SOLAR));
  g.add(face);
  g.userData.fine = fine;
  // Two legs on feet, a rail under the module
  const legX = w / 2 - 0.65;
  const legH = cy - 0.2;
  [-1, 1].forEach((s) => {
    g.add(at(box(0.14, legH, 0.14, SOLAR), s * legX, legH / 2, 0));
    g.add(at(box(0.42, 0.08, 0.42, SOLAR), s * legX, 0.04, 0));
    g.add(at(box(0.08, 0.5, 0.08, SOLAR), s * legX + s * 0.05, legH - 0.25, 0.22).rotateX(-0.6));
  });
  const rail = mesh(new THREE.CylinderGeometry(0.09, 0.09, w - 0.5, 12), WHITE, SOLAR);
  rail.rotation.z = Math.PI / 2;
  g.add(at(rail, 0, legH + 0.06, 0));
  return { group: g, face, legX, legH };
}

function buildInverter() {
  const S = LAYOUT.solar;
  const g = new THREE.Group();
  g.position.copy(S.inverter);
  const add = (m) => (g.add(m), m);
  const [w, h, d] = [1.4, 2.1, 0.95];
  const y0 = 0.35;
  // Plinth, cabinet, roof cap
  add(at(box(1.9, y0, 1.5, INVERTER), 0, y0 / 2, 0));
  const cab = add(at(plate(w, h, d, 0.06, INVERTER), 0, y0 + h / 2, -d / 2));
  add(at(box(w + 0.16, 0.1, d + 0.16, INVERTER), 0, y0 + h + 0.05, 0));
  add(at(box(w - 0.1, 0.06, d - 0.1, INVERTER), 0, y0 + h + 0.13, 0));
  // Two doors: the seam down the middle, their outlines, handles (ink), a blank rating plate
  const z = d / 2;
  const seam = [crease(v(0, y0 + 0.12, z), v(0, y0 + h - 0.12, z), 0.06)];
  const [x0, x1, yb, yt] = [-w / 2 + 0.08, w / 2 - 0.08, y0 + 0.1, y0 + h - 0.1];
  seam.push(crease(v(x0, yb, z), v(x0, yt, z), 0.05), crease(v(x1, yb, z), v(x1, yt, z), 0.05));
  seam.push(crease(v(x0, yb, z), v(x1, yb, z), 0.05), crease(v(x0, yt, z), v(x1, yt, z), 0.05));
  // Louvres low on each door and on both sides
  for (let i = 0; i < 4; i++) {
    const y = y0 + 0.35 + i * 0.16;
    [-1, 1].forEach((s) => {
      seam.push(crease(v(s * 0.15, y, z), v(s * 0.52, y, z), 0.05));
      seam.push(crease(v(s * w / 2, y + 0.9, -0.3), v(s * w / 2, y + 0.9, 0.3), 0.05));
    });
  }
  add(mesh(joinGeometries(seam), WHITE, INVERTER));
  [-1, 1].forEach((s) => add(at(box(0.05, 0.28, 0.07, INVERTER, INK), s * 0.12, y0 + h * 0.55, z + 0.03)));
  add(at(plate(0.42, 0.26, 0.04, 0.03, INVERTER), -0.36, y0 + h - 0.45, z));
  // Cable glands on both sides, where the field's trunk comes in and the feed goes out
  [-1, 1].forEach((s) => {
    const gl = add(at(cyl(0.13, 0.16, INVERTER, WHITE, 14), s * (w / 2 + 0.08), y0 + 0.28, 0));
    gl.rotation.z = Math.PI / 2;
  });
  const lead = leader("inverter", ["inverter", "all", "generators"]);
  lead.position.set(0.25, h * 0.35, d); // in the cabinet's frame (centre height, back face at z 0)
  cab.add(lead);
  bake(g);
  return { group: g, gland: (s) => v(S.inverter.x + s * (w / 2 + 0.16), y0 + 0.28, S.inverter.z) };
}

function buildSolar() {
  const S = LAYOUT.solar;
  const panels = SLOTS.map(([dx, dz]) => buildPanel(S.at.x + dx, S.at.z + dz));
  // The name on a front-row panel (the left one, as the board's)
  const named = panels[1];
  const lead = leader("solar", ["solar", "all", "generators"]);
  lead.position.set(0.6, 0.3, 0.12);
  named.face.children[0].add(lead);
  panels.forEach((p) => bake(p.group, { keep: [p.group.userData.fine] }));
  const inv = buildInverter();

  // Panel strings: from each module down its leg, along the ground to the trunk between the rows, the trunk
  // into the inverter; then the inverter's feed out to the solar bay
  const zt = S.at.z;
  const xEnd = S.inverter.x - 1.6;
  const geos = panels.map(({ group, legX, legH }) => {
    const x = group.position.x + legX + 0.16;
    const z = group.position.z;
    return tube([v(x, legH + 0.05, z + 0.08), v(x, GROUND, z + 0.08), v(x, GROUND, zt)], 0.07);
  });
  const gIn = inv.gland(-1);
  geos.push(tube([v(S.at.x + SLOTS[0][0] + panels[0].legX + 0.16, GROUND, zt), v(xEnd, GROUND, zt), v(xEnd, GROUND, gIn.z), v(gIn.x - 0.4, GROUND, gIn.z), v(gIn.x, gIn.y, gIn.z)]));
  const gOut = inv.gland(1);
  const to = S.cableTo;
  geos.push(
    tube([
      gOut, v(gOut.x + 0.4, GROUND, gOut.z), v(-20.5, GROUND, gOut.z), v(-20.5, GROUND, to.z),
      v(to.x - 0.7, GROUND, to.z), v(to.x - 0.15, to.y - 0.05, to.z), v(to.x, to.y, to.z),
    ]),
  );
  const cable = mesh(joinGeometries(geos), WHITE, CABLE_SOLAR);
  return { panels: panels.map((p) => p.group), inverter: inv.group, cable };
}

// ---------- the module ----------

export function buildGenerators() {
  const group = new THREE.Group();
  group.name = "generators";
  const turbine = buildTurbine();
  const solar = buildSolar();
  group.add(turbine.group, turbine.cable, ...solar.panels, solar.inverter, solar.cable);

  const points = {
    turbine: turbine.hub,
    solar: v(LAYOUT.solar.at.x, PANEL.cy, LAYOUT.solar.at.z),
    inverter: v(LAYOUT.solar.inverter.x, 2.6, LAYOUT.solar.inverter.z),
  };

  const grow = (obj, s) => {
    obj.visible = s > 0.001;
    obj.scale.setScalar(Math.max(s, 0.001));
  };

  // gen.turbine / gen.solar (0–1): each generator grows up from its base, its cable runs out last
  function apply(state) {
    const gt = state?.gen?.turbine ?? 1;
    const gs = state?.gen?.solar ?? 1;
    grow(turbine.group, span(gt, 0, 0.75));
    reveal(turbine.cable, span(gt, 0.55, 1));
    solar.panels.forEach((p, i) => grow(p, span(gs, i * 0.07, i * 0.07 + 0.4)));
    grow(solar.inverter, span(gs, 0.4, 0.75));
    reveal(solar.cable, span(gs, 0.6, 1));
  }

  // run.turbine (0–1) sets the rotor's speed; a turbine not in place does not turn
  const SPEED = 0.9; // rad/s at full run
  function tick(dt, state) {
    const k = (state?.run?.turbine ?? 1) * (turbine.group.visible ? 1 : 0);
    if (k <= 0.001) return false;
    turbine.rotor.rotation.z = (turbine.rotor.rotation.z - dt * SPEED * k) % (Math.PI * 2);
    return true;
  }

  apply(null);
  return { group, points, apply, tick, routes: { turbine: turbine.route }, fades: { solar: [...solar.panels, solar.inverter, solar.cable] } };
}
