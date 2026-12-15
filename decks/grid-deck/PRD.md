# PRD: "You Write Faster. Do You Ship Faster?"

Keynote deck on agentic development, told on one electricity grid. 40 minutes, English, Friday 18 December 2026.

## 1. Instructions to the agent

1. Read this file, `framework/docs/process.md`, `framework/docs/principles.md`, then `inputs/`.
2. Run `/deck`. Follow the stages and stop at every owner sign-off.
3. Precedence: this PRD over framework defaults and brand guidelines; `inputs/outline.md` for stops, wording and figures. Report any conflict instead of choosing.
4. Invent nothing. A gap is an open question in `docs/progress.md`.
5. Do not change `framework/`.

## 2. Goal

After 40 minutes, a developer, a product owner or a manager can sketch the grid from generator to lit street and point to where their team loses power.

Thesis: agents make you write faster; your harness decides whether you ship faster. Spine: **instruct, forbid, block, prove**, then read the meter.

## 3. Scope

| In | Out |
|---|---|
| One English deck, light theme | French translation |
| 20 stops, s01 to s20 | Dark or blueprint theme (set `hud.theme: false`) |
| One self-contained HTML file, offline | Client edition, client name or logo |
| Six HUD questions from the outline | Embedded asciinema player |

## 4. Inputs

In `inputs/illustrations/`. References only: model procedurally, trace and embed nothing.

| File | Fixes | Ignore |
|---|---|---|
| `style-grid.jpg` | Look, layout of the whole scene | Window count |
| `subject-line.jpg` | Poles, insulators, three conductors, normal sag | |
| `subject-breaker.jpg` | Modular lever breakers: two closed, one tripped, dead wire below | |
| `subject-control-desk.jpg` | Curved desk, two screens, five-position selector | Cable routing |
| `subject-test-bench.jpg` | Two dials, three lamps, two probes | Floating wire: clip the probes to the line |
| `subject-fence.jpg` | Mesh fence, posts, locked gate, slab | Red mark on the padlock, slab cracks |
| `subject-meter.jpg` | Meter on a post, one cable in, one out | Red needle: make it grey |
| `subject-street.jpg` | Six houses, one meter each, low-voltage line | Window count: the state drives it |

**Deliberate exception to "a style file is not a subject":** `style-grid.jpg` is also the shape reference for the turbine, the solar field and its inverter cabinet, the substation and the transformer. They have no subject file. For the fence, `subject-fence.jpg` wins over the rail fence drawn in the grid image.

## 5. The model

| Grid part | Meaning |
|---|---|
| Turbine, solar panels | Agents, powered by the model; several in parallel |
| Substation | Context and spec (**instruct**) |
| Fence and gate | Sandbox and permissions (**forbid**) |
| Circuit breakers | Tests, types, linters, hooks (**block**) |
| Test bench | Evidence and fresh-context review (**prove**) |
| Single outgoing line | Human review capacity |
| Control desk and selector | The developer and the delegation level |
| Meter and street | Delivered work and users |
| Line losses | Tokens |
| Blackout | Understanding debt |

The transformer has no meaning of its own; at s16 the queue forms in front of it.

## 6. Grid accuracy (the audience knows electricity distribution)

- Distribution side only.
- Parallel generators, one substation, **one** outgoing line. No parallel feeders merging.
- Medium-voltage line: exactly three conductors.
- Solar goes through an inverter.
- Every house has its own meter; no single meter for the street. The s02 and s18 meter is a close-up shot.
- Breakers are modular lever breakers. Never open-blade disconnectors.
- Downstream of a tripped breaker the wire is grey.
- Sparks only at s05, small, in the energy colour. No yellow, no lightning icons.
- Generic equipment: no brand or real product design.

A person who knows the network should check the boards before stage 2.

## 7. Look

- Framework line art on the `#fff6f5` to `#e3e8fc` backdrop, Nunito.
- Energy red `#ee2238` means electricity only: conductors, pulse, lit windows, lit parts, the one red word per title.
- No human figures. Everything opaque.

## 8. Scene states and motion

The scene is one object whose state changes. Model these as state keys, not as separate scenes.

| Priority | Stop | State change |
|---|---|---|
| P0 | s01 | Grid dark, one turbine turning, one window lit |
| P0 | s03 | Generators appear one by one; beat 2, all run |
| P0 | s04 | The line's sag deepens and its glow rises |
| P0 | s10 | A lever snaps down; red drains from the wire below |
| P0 | s17 | Blackout: every window dark |
| P0 | s18 | Windows light one by one |
| P0 | s20 | Whole grid lit, every part named |
| P1 | s08 | Tangled conductors become three clean ones |
| P1 | s09 | Fence rises, gate closes |
| P1 | s14 | Selector turns across five positions |
| P2 | others | Camera, focus and labels; pulse where the outline says so |

Honour `prefers-reduced-motion`. `subject-line.jpg` is the normal state; the overloaded state is the same geometry with more sag and glow.

## 9. Timing

| Stop | Min | Stop | Min |
|---|---|---|---|
| s01 | 0–1 | s11 | 21–23 |
| s02 | 1–3 | s12 | 23–26 |
| s03 | 3–5 | s13 | 26–28½ |
| s04 | 5–8 | s14 | 28½–31 |
| s05 | 8–9 | s15 | 31–32½ |
| s06 | 9–10 | s16 | 32½–34½ |
| s07 | 10–13 | s17 | 34½–36½ |
| s08 | 13–16 | s18 | 36½–38 |
| s09 | 16–18 | s19 | 38–39 |
| s10 | 18–21 | s20 | 39–40 |

## 10. Sources

Every figure carries its source in the HUD footer. Keep the outline's qualifiers.

| Source | Supports | Caveat | Link |
|---|---|---|---|
| METR 2025 | Felt faster, measured 19% slower (s02) | Experienced open-source developers, earlier tools | see METR 2026 |
| METR 2026 | Follow-up points the other way (s02) | Authors call the signal unreliable | https://metr.org/blog/2026-02-24-uplift-update/ |
| Chen & Stratton 2026 | Pull requests +35.7%, resolved issues +13.7%, submission to merge +56.1%, 655 firms (s04) | Unreviewed working paper; +13.7% is borderline | https://fion.ac/jellyfish.pdf |
| Agarwal et al. 2026 | Warnings +18%, complexity +39% (s05) | Open source only | https://arxiv.org/abs/2601.13597v2 |
| Gloaguen et al. 2026 | No general success gain, over 20% more inference cost (s08) | Benchmark setting | https://arxiv.org/abs/2602.11988 |
| (Im)Paired Programming 2026 | Faster first task, weaker understanding (s17) | 54 students | https://arxiv.org/abs/2607.26375 |

## 11. Demo (s12)

A 3-minute recording of a Copilot CLI session: plan, code, failing test, fix, fresh-context review. Not recorded yet.

- In the deck: the control desk screen lists those five steps.
- The `asciinema` replay runs outside the deck, in a terminal.
- s12 stays `(draft)` until the recording exists. No slot: cut s12 and give the time to questions.

## 12. Plan

| Day | Milestone |
|---|---|
| Mon 14 Dec | Stages 0 and 1: intake and boards signed off |
| Tue 15 Dec | Stage 2: P0 parts and states first |
| Wed 16 Dec | Stages 3 and 4: stops and copy |
| Thu 17 Dec | Stages 5 to 7: theme, gates, rehearsal, delivery |
| Fri 18 Dec | Keynote |

If late, cut in this order: P2 motion, P1 transformations (show the end state), decorative detail. Keep P0, the sources and the gates.

## 13. Done when

- `npm run gate` passes.
- `dist/` holds one HTML file that opens offline.
- A timed run lasts 40 minutes or less.
- Each card reads on its own, without the speaker.

## 14. Open questions for the owner

1. Is there a 3-minute demo slot, and who records it?
2. Zenika logo and copyright line in the footer: yes or no?
3. Who checks the grid details on the boards?
4. Can this Claude Code session publish a Design canvas? If not, stop before stage 1 and ask how to review boards.
