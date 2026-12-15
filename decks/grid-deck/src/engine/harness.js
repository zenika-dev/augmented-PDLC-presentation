// The harness (docs/model.md, "Harness"): the substation's floor itself. Everything on the slab is the harness
// (instructions, sandbox, permissions, breakers, test bench); the line, human review,
// starts beyond it. No part of its own: the name sits on bare floor in the slab's right-front corner, and a stop highlights the floor
// by focusing the compound (data-focus="substation, breakers, bench") so everything else fades. No colour: red
// stays for electricity.
import * as THREE from "three";
import { leader } from "../../../../framework/scene/labels.js";
import { LAYOUT, v } from "../layout.js";

const { max } = LAYOUT.substation.slab;

export function buildHarness() {
  const group = new THREE.Group();
  group.name = "harness";
  // On the slab's top, in the open corner right of the test bench and inside the fence: bare floor, with
  // neither equipment on it nor the control desk in front of it (the front edge reads as the desk's)
  const at = v(max.x - 1.2, max.y, max.z - 1.2);
  const name = leader("harness", ["harness", "all"]);
  name.position.copy(at);
  group.add(name);
  return { group, points: { harness: at }, apply() {} };
}
