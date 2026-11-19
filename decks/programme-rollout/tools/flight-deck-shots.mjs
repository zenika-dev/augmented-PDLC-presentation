// Renders Flight Deck (assets/flight-deck/, the fictional programme site on the engagement stop) in both looks, in
// the checks' own headless Chrome (framework/qa/chrome.mjs): each screen at 1600×1000, device scale 1, JPEG 85,
// into assets/flight-deck-<screen>.jpg and -light.jpg. With --illu it first renders the backdrops those screens
// use, from the built deck (dist/aixpdlc-programme-rollout.html: npm run build first) with the HUD, cards and
// labels hidden: the moon (stop "thanks") and the cockpit (stop "measure"), dark and light.
//   node tools/flight-deck-shots.mjs [--illu]
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launchChrome } from "../../../framework/qa/chrome.mjs";
import { openPage } from "../../../framework/qa/driver.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const assets = join(here, "../assets");
const deckFile = join(here, "../../../dist/aixpdlc-programme-rollout.html");
const W = 1600;
const H = 1000;
const SCREENS = { onboarding: "launch-pad.html", dashboard: "instrument-panel.html" };
const ILLU = { moon: "thanks", cockpit: "measure" };
const THEMES = { dark: "", light: "-light" };

const jpeg = async (page) => Buffer.from((await page.send("Page.captureScreenshot", { format: "jpeg", quality: 85 })).data, "base64");

const chrome = await launchChrome();
try {
  if (process.argv.includes("--illu")) {
    for (const [theme, suffix] of Object.entries(THEMES)) {
      const page = await openPage(chrome, { w: W, h: H, theme });
      await page.goto(pathToFileURL(deckFile).href);
      await page.ev(`(document.head.insertAdjacentHTML("beforeend", "<style>.hud, .card, .labels, .lead, .rotate { visibility: hidden !important; }</style>"), deck.holdPulse(-10), true)`);
      for (const [name, id] of Object.entries(ILLU)) {
        await page.ev(`(deck.go(deck.stops.findIndex((s) => s.el.id === ${JSON.stringify(id)}), true, 0), true)`);
        await page.settle();
        const file = join(assets, "flight-deck", `illu-${name}${suffix}.jpg`);
        writeFileSync(file, await jpeg(page));
        console.log(file);
      }
      await page.close();
    }
  }
  for (const [theme, suffix] of Object.entries(THEMES)) {
    const page = await openPage(chrome, { w: W, h: H });
    for (const [name, html] of Object.entries(SCREENS)) {
      await page.goto(pathToFileURL(join(assets, "flight-deck", html)).href + (theme === "light" ? "#light" : ""));
      const file = join(assets, `flight-deck-${name}${suffix}.jpg`);
      writeFileSync(file, await jpeg(page));
      console.log(file);
    }
    await page.close();
  }
} finally {
  chrome.close();
}
