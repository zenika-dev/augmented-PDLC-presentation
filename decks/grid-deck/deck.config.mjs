// You Write Faster. Do You Ship Faster?: pages, HUD modules, sets, copy rules, QA viewports (framework/docs/contract.md, The config)
export default {
  scene: "src/scene.js",
  entry: "src/main.js",
  bundle: "dist/deck.js",
  pages: [{ name: "grid-deck", src: "index.html", out: "../../dist/grid-deck.html", lang: "en" }],
  editions: "editions",
  hud: { crumb: true, progress: true, questions: true, source: true, version: true, theme: true, fullscreen: true },
  leaders: { enter: "draw" },
  sets: { portals: [], pairs: [] },
  copy: {
    // Variants docs/model.md (Vocabulary) rules out
    banned: [
      { pattern: "\\b[Pp]ower lines?\\b|\\b[Ff]eeders?\\b", why: "one outgoing line, no parallel feeders: say the line" },
      { pattern: "\\b[Dd]isconnectors?\\b|\\b[Ii]solators?\\b", why: "breakers are modular lever breakers, never open-blade disconnectors" },
      { pattern: "\\b[Pp]roduction cent(?:re|er)s?\\b", why: "not English usage: say generators" },
    ],
    // A figure: a percentage or a multiple. Its stop must name the source (data-source)
    figures: "\\d+(?:[.,]\\d+)?\\s?(?:%|×)",
  },
  docs: { attributes: "docs/attributes.md", ignore: [] },
  qa: {
    viewports: [
      { w: 1920, h: 1080 },
      { w: 1440, h: 900 },
      { w: 1366, h: 768 },
      { w: 844, h: 390, phone: true },
    ],
    hud: ["hud-nav", "hud-logo", "hud-footer", "hud-theme", "hud-fullscreen", "hud-step"],
    diffThreshold: 24,
  },
};
