// The s12 demo on the control desk's left screen: the recorded session (src/demos/take-02.js) in a terminal
// player, laid flat on the screen's face as an element of the scene's CSS3D layer, so it turns and scales with
// the desk. It shows only while the scene's screens.term state is on (s12). The stop's first beat shows the
// recording's opening frame and plays nothing, while the room reads the card; each later beat plays one moment
// (the card's item lit on that beat) from its start and pauses at its end, so going back replays the moment before.
// The player's control bar pauses and scrubs by pointer; it never takes the keyboard: the keys stay the deck's.
// Where WebAssembly is blocked (a sandboxed preview), the screen keeps its drawn terminal lines.
import * as THREE from "three";
import { CSS3DObject } from "three/addons/renderers/CSS3DRenderer.js";
// Each recording, the played times (pauses capped at idleTimeLimit) where its moments start, and the time it
// stops at (after it, Copilot exits and the terminal redraws). take-02: the skill and the plan; the hook refusing
// .env; the hidden check failing and the fix; the reviewer agent. Beat n plays moment n
const TAKES = { "take-02": { load: () => import("./demos/take-02.js"), moments: [0, 33.6, 39, 67.6], until: 82.8 } };
const PX = 1000; // the element's width in CSS pixels; the object is scaled down to the screen's width

const PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 4, 1, 2, 0, 11]);

// points: the desk's term:tl, term:tr, term:bl corners (world), as the desk module names them
export function demoScreen(parent, points) {
  const tl = points["term:tl"];
  const tr = points["term:tr"];
  const bl = points["term:bl"];
  if (typeof document === "undefined" || !tl || !tr || !bl) return { set() {} };
  const right = tr.clone().sub(tl);
  const down = bl.clone().sub(tl);
  const width = right.length();
  const height = down.length();
  const el = document.createElement("div");
  el.className = "demo-screen";
  el.style.width = `${PX}px`;
  el.style.height = `${Math.round((PX * height) / width)}px`;
  const object = new CSS3DObject(el);
  // The element's x runs along the screen's top edge, its y up the screen, its face towards the operator
  const x = right.normalize();
  const y = down.normalize().negate();
  const z = new THREE.Vector3().crossVectors(x, y);
  object.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  object.position.copy(tl).add(tr).add(bl).add(bl.clone().add(tr).sub(tl)).multiplyScalar(0.25).addScaledVector(z, 0.004);
  object.scale.setScalar(width / PX);
  object.visible = false;
  parent.add(object);
  // The CSS3D layer attaches the element only once it first shows, but the player reads its colours from the
  // page's styles when it is created: attach it hidden now (the layer moves it into place when it shows)
  el.style.display = "none";
  document.body.appendChild(el);

  let player = null;
  let playing = false;
  // The player and the recording load in the browser only (the build reads this scene in Node)
  addEventListener("unhandledrejection", (e) => {
    if (e.reason instanceof WebAssembly.CompileError) e.preventDefault();
  });
  WebAssembly.instantiate(PROBE).then(
    async () => {
      const card = document.querySelector(".card[data-demo]");
      const spec = card && TAKES[card.dataset.demo];
      if (!spec) return;
      const [{ create }, { default: take }] = await Promise.all([import("asciinema-player"), spec.load()]);
      // The player reads its colours (css/deck.css, theme "grid") once, when created: a theme switch rebuilds it
      // at the time it had reached, playing on if it was playing
      const ends = [...spec.moments.slice(1), spec.until];
      const build = (startAt) => {
        const opts = { fit: "both", controls: true, idleTimeLimit: 2, theme: "grid", markers: spec.moments.slice(1) };
        player = create({ data: take }, el, startAt ? { ...opts, startAt } : { ...opts, poster: "npt:0:2" });
        el.querySelectorAll("[tabindex]").forEach((n) => n.setAttribute("tabindex", "-1"));
      };
      // A click on the control bar must not leave the keys with the player
      el.addEventListener("pointerup", () => el.contains(document.activeElement) && document.activeElement.blur());
      build(0);
      // The HUD writes the theme at every step, often unchanged: rebuild only on a real switch
      let theme = document.body.dataset.theme;
      new MutationObserver(() => {
        if (document.body.dataset.theme === theme) return;
        theme = document.body.dataset.theme;
        const at = player.getCurrentTime();
        player.dispose();
        build(at);
        if (playing) player.play();
      }).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
      // The moment on screen: 0 while the card is off or on its first beat, else the lit item's beat
      let moment = 0;
      const update = () => {
        const lit = card.classList.contains("is-on") && card.querySelector("[data-beat].is-now");
        const now = lit ? Number(lit.dataset.beat) : 0;
        if (now === moment) return;
        moment = now;
        playing = now > 0;
        if (playing) player.seek(spec.moments[now - 1]).then(() => player.play());
        else player.pause().then(() => player.seek(2)); // back to the opening frame, as the poster shows it
      };
      // Pause at the moment's end, when playback crosses it (a scrub past it plays on, to the session's end)
      let last = 0;
      const hold = setInterval(() => {
        const t = player.getCurrentTime();
        const end = moment ? ends[moment - 1] : spec.until;
        if ((playing && last < end && t >= end) || t >= spec.until) {
          player.pause();
          playing = false;
        }
        last = t;
      }, 100);
      addEventListener("pagehide", () => clearInterval(hold));
      new MutationObserver(update).observe(card, { attributes: true, subtree: true, attributeFilter: ["class"] });
      update();
    },
    () => {},
  );
  return {
    // t: the screen's term state (0–1); the player shows once it is mostly on, so it never floats over a move
    set(t) {
      object.visible = !!player && t > 0.95;
    },
  };
}
