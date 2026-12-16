// Scene parts and their look: line-art meshes, focus fades, the role lens and the energy pulse.
// Each mesh keeps its base role in userData.role; the role lens (energize) and a scene's own flashes draw
// over it and fall back to it.
import * as THREE from "three";
import { lineMaterial, ROLE } from "../render/lineart.js";

// Which line-art role a mesh draws in, from its tags: the first rule whose tag the mesh carries wins
// ("phase:*" matches any tag starting "phase:"). With no rule, a dark colour draws in ink, the rest as a part.
// A scene sets its own rules (scene.roles) before it builds anything
let rules = [["energy", "energy"], ["accent", "accent"], ["soft", "soft"]];

export function setRoles(map) {
  rules = Object.entries(map);
}

function role(color, tags) {
  for (const [tag, name] of rules) {
    const hit = tag.endsWith("*") ? tags.some((t) => t.startsWith(tag.slice(0, -1))) : tags.includes(tag);
    if (hit) return ROLE[name];
  }
  return new THREE.Color(color).getHSL({}, THREE.SRGBColorSpace).l < 0.2 ? ROLE.ink : ROLE.part;
}

export function mesh(geo, color, tags) {
  const base = role(color, tags);
  const m = new THREE.Mesh(geo, lineMaterial(base));
  m.userData.tags = tags;
  m.userData.role = base;
  return m;
}

// Focus fades the lines of everything else (still opaque: paper hides what is behind).
// Parts tagged in `context` fade only a bit, so the focus stands out inside its own assembly.
export function focusTargets(meshes, focus, context = null) {
  return meshes.map((m) => {
    const tags = m.userData.tags || [];
    const has = (list) => list && list.some((f) => tags.includes(f));
    return !focus || has(focus) ? 0 : has(context) ? 0.45 : 1;
  });
}

// Eases each part's fade towards its target by t (0–1); returns whether any part is still fading
export function applyFocus(meshes, targets, t) {
  let moving = false;
  meshes.forEach((m, i) => {
    const u = m.material.uniforms;
    const d = targets[i] - u.dim.value;
    if (Math.abs(d) < 0.002) u.dim.value = targets[i];
    else {
      u.dim.value += d * t;
      moving = true;
    }
  });
  return moving;
}

// Role lens: a part carrying one of these tags draws in the energy colour while context flows through it
export function energize(root, tags) {
  // Every group holding an energized mesh, found by walking up from each one
  const lit = new Set();
  root.traverse((obj) => {
    const u = obj.isMesh && obj.material.uniforms;
    if (!u || !u.role) return;
    const on = tags && tags.some((t) => (obj.userData.tags || []).includes(t));
    obj.userData.energized = !!on;
    u.role.value = on ? ROLE.energy : obj.userData.role;
    if (on) for (let p = obj; p && !lit.has(p); p = p.parent) lit.add(p);
  });
  // A leader name lights with its part, so the energized parts read against the names on screen
  root.traverse((obj) => {
    const el = obj.userData.leader;
    if (!el || !obj.parent) return;
    el.classList.toggle("is-energized", lit.has(obj.parent));
  });
}

// Energy pulse: parts carrying these tags let the red wave run through them (see lineart.js).
// lags: optional { tag: world units } delaying the wave on some parts
export function charge(root, tags, lags = {}) {
  root.traverse((obj) => {
    const u = obj.isMesh && obj.material.uniforms;
    if (!u || !u.charge) return;
    const own = obj.userData.tags || [];
    u.charge.value = tags && tags.some((t) => own.includes(t)) ? 1 : 0;
    u.lag.value = Object.keys(lags).reduce((v, t) => (own.includes(t) ? lags[t] : v), 0);
  });
}
