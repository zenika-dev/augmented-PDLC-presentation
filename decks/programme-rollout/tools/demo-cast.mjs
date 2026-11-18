// Turns a headless Claude Code run into a short terminal recording for a demo stop: a small screen (56×16), so
// the type reads from the back of the room; the agent's own words, one line per tool call, long waits condensed
// with the real elapsed time shown. The run is recorded with its timings, one event per line:
//   claude -p "<prompt>" --output-format stream-json --verbose | perl -MTime::HiRes=time -ne 'printf "%.3f\t%s", time, $_' > run.tsv
//   node tools/demo-cast.mjs run.tsv --prompt "<prompt as shown>" --root <the run's folder> --out src/demos/<name>.<lang>.js
// The module exports the asciicast (v2) as a string; src/demos.js plays it. --still <file> also writes the run's
// final message as plain text, for the card's still; --progress also shows what each sub-agent is doing, a dim
// line per step under its name ("  │ model · Editing forecast.html").
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const COLS = 56;
const ROWS = 16;
const GAP = 1.2; // the longest pause the recording keeps, in seconds
const LINE = 0.32; // reading pace of the agent's text, per line
const LAST = 0.7; // and of its final message, the one the room reads
const HOLD = 6; // the last frame stays this long

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? undefined : args[i + 1];
};
const [run] = args;
const prompt = opt("prompt") ?? "";
const progress = args.includes("--progress");
const root = opt("root");
const out = opt("out");
if (!run || !out) throw new Error("usage: demo-cast.mjs run.tsv --prompt <text> --root <dir> --out <file.js> [--still <file.txt>]");

const ESC = "\x1b[";
const dim = (s) => `${ESC}2m${s}${ESC}22m`;
const bold = (s) => `${ESC}1m${s}${ESC}22m`;
const cyan = (s) => `${ESC}36m${s}${ESC}39m`;
const green = (s) => `${ESC}32m${s}${ESC}39m`;

// Paths are shown from the project's folder; a file elsewhere (a scratch test) by its name only; nothing of the
// machine it ran on
const redact = (s) => {
  let t = String(s);
  if (root) t = t.split(root.replace(/\/$/, "") + "/").join("").split(root.replace(/\/$/, "")).join(".");
  // A path cut short ("/private/tmp/…-Users-name-…") keeps nothing of itself
  t = t.replace(/\/(?:Users|home|private|tmp|var)\/[^\s"'`]*/g, (path) => {
    const name = path.split("/").filter(Boolean).at(-1) ?? "";
    return /…|Users|home/.test(name) ? "…" : name;
  });
  return t.replace(/\.\.(?=[A-Za-z])/g, "");
};

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

// Markdown to terminal: bold, bullets, headings; long lines wrap under their bullet
function wrap(text, width = COLS - 2) {
  const lines = [];
  for (let raw of redact(text).split("\n")) {
    raw = raw.replace(/\s+$/, "");
    if (!raw.trim() || /^-{3,}$/.test(raw.trim())) {
      if (lines.length && lines.at(-1) !== "") lines.push("");
      continue;
    }
    const head = raw.match(/^#{1,6}\s+(.*)/);
    if (head) raw = `**${head[1]}**`;
    const bullet = raw.match(/^(\s*)(?:[-*]|\d+\.)\s+(.*)/);
    const lead = bullet ? `${bullet[1]}• ` : "";
    const body = bullet ? bullet[2] : raw;
    const pad = " ".repeat(lead.length);
    let line = lead;
    for (const word of body.split(/\s+/)) {
      const visible = (line + word).replace(/\*\*|`/g, "").length;
      if (visible > width && line.trim()) {
        lines.push(line.replace(/\s+$/, ""));
        line = pad;
      }
      line += word + " ";
    }
    lines.push(line.replace(/\s+$/, ""));
  }
  // Bold may span a wrap: close and reopen it per line
  let open = false;
  return lines.map((l) => {
    let s = (open ? ESC + "1m" : "") + l.replace(/`/g, "");
    s = s.replace(/\*\*/g, () => ((open = !open) ? ESC + "1m" : ESC + "22m"));
    return open ? s + ESC + "22m" : s;
  });
}

// What a tool call shows: its verb and what it touched
function call(tool, input = {}) {
  const path = (p) => redact(p ?? "");
  switch (tool) {
    case "Task":
    case "Agent":
      return input.description || "Sub-agent";
    case "Read":
      return `Read ${path(input.file_path)}`;
    case "Write":
      return `Write ${path(input.file_path)}`;
    case "Edit":
    case "MultiEdit":
      return `Edit ${path(input.file_path)}`;
    case "Glob":
      return `Find ${input.pattern}`;
    case "Grep":
      return `Search ${input.pattern}`;
    case "Bash":
      return `$ ${redact(input.command).split("\n")[0]}`;
    case "Skill":
      return `Skill ${input.skill ?? input.command ?? ""}`;
    default:
      return null; // TodoWrite and the like: bookkeeping, not shown
  }
}

const minutes = (s) => (s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, "0")} s` : `${Math.round(s)} s`);

const events = readFileSync(run, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => {
    const tab = l.indexOf("\t");
    return { t: Number(l.slice(0, tab)), e: JSON.parse(l.slice(tab + 1)) };
  });

const frames = [];
let clock = 0;
const emit = (s, after = 0) => {
  clock += after;
  frames.push([Number(clock.toFixed(3)), "o", s]);
};
const say = (lines, pace = LINE) => {
  lines.forEach((l, i) => emit(l + "\r\n", i ? pace : 0.15));
  shown = null;
};
// A line like the one before it (the same call again, another wait) replaces it: "▸ Edit forecast.html ×17"
let shown = null; // { key, n }
const line = (key, text, after) => {
  const again = shown?.key === key;
  shown = { key, n: again ? shown.n + 1 : 1 };
  emit((again ? `${ESC}1A${ESC}2K` : "") + text(shown.n) + "\r\n", after);
};

// The prompt, typed
emit(`${green("forecaster")} ${dim("$")} `, 0.3);
for (const ch of `claude "${prompt}"`) emit(ch, 0.035);
emit("\r\n\r\n", 0.4);

const start = events[0]?.t ?? 0;
let last = start;
let calls = 0;
let final = "";
// Calls refused or failed are left out: they are the agent finding its way, not its work
const failed = new Set(
  events.flatMap(({ e }) => (e.type === "user" && Array.isArray(e.message?.content) ? e.message.content : [])).filter((c) => c.type === "tool_result" && c.is_error).map((c) => c.tool_use_id),
);
const closing = events.findLast(({ e }) => e.type === "result" && e.result)?.e.result;
// Sub-agents run in the background: each is ticked off when its task reports back
const tasks = new Map(); // task id → what it showed

for (const { t, e } of events) {
  const wait = t - last;
  const top = !e.parent_tool_use_id;
  if (e.type === "system" && e.subtype === "task_started") tasks.set(e.task_id, redact(e.description));
  const back = e.type === "system" && e.subtype === "task_notification" && e.status === "completed" && tasks.has(e.task_id);
  const step = progress && e.type === "system" && e.subtype === "task_progress" && tasks.has(e.task_id) && e.description;
  if (!(e.type === "assistant" && top) && !back && !step) continue;
  if (step) {
    clock += Math.min(wait, GAP);
    last = t;
    const who = tasks.get(e.task_id).replace(/^[^:]*:\s*/, "");
    const what = `${who} · ${redact(e.description)}`;
    line(`step ${what}`, (n) => dim(`  │ ${clip(what, COLS - 4 - (n > 1 ? 4 : 0))}${n > 1 ? ` ×${n}` : ""}`), 0.12);
    continue;
  }
  if (back) {
    clock += Math.min(wait, GAP);
    last = t;
    line(`done ${e.task_id}`, () => green(`  ✓ ${clip(tasks.get(e.task_id), COLS - 5)}`), 0.25);
    continue;
  }
  // A long wait shows how long it really took, then moves on
  if (wait > 15) line("wait", () => dim(`  ⋯ ${minutes(t - start)}`), GAP);
  else clock += Math.min(wait, GAP);
  last = t;
  for (const c of e.message.content) {
    if (c.type === "text" && c.text.trim()) {
      final = c.text;
      say(wrap(c.text), c.text === closing ? LAST : LINE);
      emit("\r\n");
    } else if (c.type === "tool_use") {
      const what = call(c.name, c.input);
      if (!what || failed.has(c.id)) continue;
      calls++;
      line(what, (n) => cyan(`▸ ${clip(what, COLS - 3 - (n > 1 ? 4 : 0))}${n > 1 ? ` ×${n}` : ""}`), 0.18);
    }
  }
}

const done = events.findLast(({ e }) => e.type === "result");
// The run's wall time: a session that waits on background agents reports only its last turn
if (done) emit(dim(`✓ ${minutes(done.t - start)} · ${calls} steps`) + "\r\n", 0.6);
emit("", HOLD);

const header = { version: 2, width: COLS, height: ROWS, title: prompt };
const cast = [JSON.stringify(header), ...frames.map((f) => JSON.stringify(f))].join("\n") + "\n";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `// ${prompt}: a real run, condensed (tools/demo-cast.mjs)\nexport default ${JSON.stringify(cast)};\n`);
const still = opt("still");
if (still) writeFileSync(still, wrap(final).map((l) => l.replace(/\x1b\[[0-9;]*m/g, "")).join("\n") + "\n");
console.log(`${out}: ${frames.length} frames, ${minutes(clock)} playback, ${calls} steps shown, ${(cast.length / 1024).toFixed(0)} KB`);
