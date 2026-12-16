// The lists the HUD shows: the acts (breadcrumb and bar) and the questions the steps answer.
// Drafted from the outline by framework/build/draft-stops.mjs; edit freely after that.
export const SECTIONS = [
  { id: "the-surge", name: "The surge" },
  { id: "build-the-grid", name: "Build the grid" },
  { id: "keep-the-lights-on", name: "Keep the lights on" },
  { id: "read-the-meter", name: "Read the meter" },
];
export const QUESTIONS = [
  { id: "speed", name: "Faster or not", question: "Are we faster, or do we only feel it?" },
  { id: "instruct", name: "Instruct", question: "What does the agent need to know?" },
  { id: "forbid", name: "Forbid", question: "What must the agent never reach?" },
  { id: "block", name: "Block", question: "What stops a fault before a human sees it?" },
  { id: "prove", name: "Prove", question: "What evidence comes with the change?" },
  { id: "measure", name: "Measure", question: "What actually reaches users?" },
];
export const MENTION = "© ZENIKA 2026 · All Rights Reserved";

// The names on the drawing (leader lines): the metaphor's meaning, not the equipment (owner 2026-12-14: everyone
// in the room recognizes a transformer, so the drawing names what each part stands for), from docs/model.md's Means
// column. A module hangs a leader by id (the part); the id is also its label group, and "all" shows every named
// part (s20). The parts with no meaning of their own (inverter, transmission line, transformer) carry no name: an
// empty text, and scene.js never shows them.
export const NAMES = [
  { id: "nuclear", text: "Agent" },
  { id: "transmission", text: "" },
  { id: "turbine", text: "Agent" },
  { id: "solar", text: "Agent" },
  { id: "inverter", text: "" },
  { id: "substation", text: "Instructions" },
  { id: "spec", text: "Spec" },
  { id: "plan", text: "Plan" },
  { id: "context", text: "Context file" },
  { id: "skills", text: "Skills" },
  { id: "fence", text: "Sandbox" },
  { id: "gate", text: "Permissions" },
  { id: "harness", text: "Harness" },
  { id: "extensions", text: "Extensions" },
  { id: "plugins", text: "Plugins and tool servers" },
  { id: "breakers", text: "Tests, types, linters, hooks" },
  { id: "bench", text: "Evidence and fresh review" },
  { id: "line", text: "Human review" },
  { id: "losses", text: "Tokens burnt" },
  { id: "review", text: "Human review" }, // the line's name on its first span (s15)
  { id: "pulse", text: "One ticket" },
  { id: "transformer", text: "" },
  { id: "desk", text: "Developer" },
  { id: "selector", text: "Delegation level" },
  { id: "meter", text: "Delivered work" },
  { id: "street", text: "Users" },
  { id: "windows", text: "Work reaching users" },
  { id: "standby", text: "Backup model" },
];
