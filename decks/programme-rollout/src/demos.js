// The demo stops' recordings (tools/demo-cast.mjs): a terminal player in each <figure class="demo-cast" data-cast>,
// in the page's language. It plays on its beat (the core marks it .is-now) while its card is on screen (.is-on),
// from the start each time, and pauses otherwise; it never takes the keyboard, so the keys stay the deck's.
import { create } from "asciinema-player";
import gateEn from "./demos/gate.en.js";
import gateFr from "./demos/gate.fr.js";
import buildEn from "./demos/build.en.js";
import buildFr from "./demos/build.fr.js";

const CASTS = { gate: { en: gateEn, fr: gateFr }, build: { en: buildEn, fr: buildFr } };

// The player's terminal is WebAssembly, which it starts loading on import. A host that forbids WebAssembly (a
// sandboxed preview's script policy) rejects that load: an expected failure there, kept off the console, and the
// figure keeps its still, the run's last message. The probe is a module with one empty function
addEventListener("unhandledrejection", (e) => {
  if (e.reason instanceof WebAssembly.CompileError) e.preventDefault();
});
const PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 4, 1, 2, 0, 11]);

export async function mountDemos() {
  if (!(await WebAssembly.instantiate(PROBE).then(() => true, () => false))) return;
  const lang = document.documentElement.lang === "fr" ? "fr" : "en";
  document.querySelectorAll("figure.demo-cast[data-cast]").forEach((figure) => {
    const data = CASTS[figure.dataset.cast]?.[lang];
    const card = figure.closest(".card");
    if (!data || !card) return;
    const box = document.createElement("div");
    box.className = "demo-player";
    figure.prepend(box);
    // The poster: the prompt typed, before it runs
    const player = create({ data }, box, { fit: "width", controls: false, poster: "npt:0:3", theme: "dusk", speed: 1.3 });
    figure.classList.add("has-player");
    box.querySelectorAll("[tabindex]").forEach((el) => el.setAttribute("tabindex", "-1"));
    let playing = false;
    const update = () => {
      const now = figure.classList.contains("is-now") && card.classList.contains("is-on") && !document.documentElement.classList.contains("no-js");
      if (now === playing) return;
      playing = now;
      if (now) player.seek(0).then(() => player.play());
      else player.pause();
    };
    new MutationObserver(update).observe(card, { attributes: true, attributeFilter: ["class"], subtree: true });
    update();
  });
}
