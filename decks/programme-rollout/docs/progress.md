# Progress

Where the deck stands in the process (`framework/docs/process.md`). The deck was built before it joined the framework, on the keynote's engine and sets. The deck as built is the reference; `inputs/outline.md` and `docs/stop-map.md` were written from its pages (2026-11-08).

| Stage | Status | Signed off |
|---|---|---|
| 0 Intake | before the framework: `docs/model.md` (what it adds to the keynote's model); outcome, audience and length in `inputs/outline.md` | 2026-11-08 |
| 1 Boards | before the framework: no canvas | |
| 2 Scene | the keynote's engine and sets | |
| 3 Stops | done: 21 steps, EN and FR (reordered 2026-11-18; demos 2026-11-18) | 2026-11-18 |
| 4 Copy | reviewed; steps 2 and 4 in title case | 2026-11-08 |
| 5 Theme | done: dark first, the Dusk backdrop (`css/deck.css`) | 2026-11-07 |
| 6 Gate | passes at the framework's defaults: text floors, `qa a11y` in both themes and print | 2026-11-08 |
| 7 Delivery | `dist/aixpdlc-programme-rollout.html` and `.fr.html`; phone preview Artifacts in `CLAUDE.md` | |

Canvas: none (the deck predates the board stage).

## Decisions

- The HUD's questions are off: DORA 2025's seven AI capabilities have their own stop (17).
- Own words only (2026-11-08): the four pillars take the keynote's names (PDLC, Platform, Measure, People; FR: PDLC, Platform, Mesure, Équipes); step 15 shows DORA 2025's seven AI capabilities (source in the HUD); step 18's plan runs by pillar, in our own wording. Step 6's cockpit and step 17's dashboard show DORA's Stability and Throughput plus the keynote's Quality, Transformation and Value; step 4's Phase 1 checks where each team stands on the seven capabilities.
- The contract dial shows the four delegation levels, not the keynote's three zones.
- The outcome: a leadership team knows what the programme asks of it and can decide whether to launch the pilot quarter. The audience: the executives who sponsor it and the leaders who run it, in one room. About 90 minutes, workshops included (2026-11-08).
- Steps 2 and 4 keep their statement titles, in title case like every English title (2026-11-08; the market and the goals since 2026-11-18).
- Owner review (2026-11-18): the market opens the deck (step 2), the goals come right before the first workshop (step 4); the target set with the teams and the capability in detail are dropped (19 steps). Title "AI×PDLC: Spec-Driven Development at Enterprise Scale", tagline "An AI Programme for Product Teams" (FR: "AI×PDLC : le Spec-Driven Development à l'échelle de l'entreprise", "Un programme IA pour les équipes produit"); step 18 is "Rolling Out the Programme" (FR "Déployer le programme"); step 16 keeps one question, no note. Version 0.3.0.
- Demos (2026-11-18): two highlights, embedded: step 10 (after the Quality Gates) shows seven expert lenses preparing the gate on one change, step 12 (after the contract) dedicated agents building it from the feature branch that holds the spec and the gate's decisions (model, chart and table agents, then a QA agent), then a screenshot of the app as the run left it (`assets/demo-app.jpg`: the sample file run in a browser; 2 of 64 regions reliable, so the error band built from them is too thin to see, a finding for the human review). Played at 1.3×. Real headless runs (Opus for the gate, Sonnet for the build), English and French, rendered as a 56×16 terminal so the type reads from a distance; phones show neither. Version 0.4.0.
- Light theme for bright rooms (2026-11-19): a projector in a bright room washes out dark fills, so the light theme has none on a card. The lit tile is a red tint in a red outline (the framework's light `--tile-on-*`, every deck), the bar notes and the capabilities' names a red tint, the demo terminal light (its own ANSI colours, 4.5:1 or more), Flight Deck in a light look too (`assets/flight-deck/`, rendered by `tools/flight-deck-shots.mjs`); the dark theme keeps its glass. No grey fill either: a tile at rest is an outline, the look a dim tile has at full-strength text (the framework's `--tile-bg`, `--tile-border`, both themes), and so are step 17's texts. Step 17's names share one height (a subgrid). Engagement comes before the room's open questions (steps 18 and 19, so the questions lead to the next steps); the plan (step 20) shows its three periods at once, no beats. Version 0.5.0.
- Phones (2026-11-08): the text keeps the framework's floor (9px). The wide cards take 42% of the screen and the capabilities' board 88%; tiles without beats turn to rows; step 17's screenshot shows its top; step 18 shows the lit period only; step 9's G5 is pinned higher. Version 0.2.0.
- Contrast (2026-11-08): the plan's lit period is a red pill; the dark plan card is denser; the footer's source and version sit on the leader boxes' plate (it crosses the sets' drawings); the dark blocks and tags print as outlined ink.
- Beats that let an earlier beat's energy or pin go write it out (`data-energize=""`, 2026-11-08): steps 6.3, 7.5, 10.3, 13.3.

## Open questions

- Steps 20 and 21 lay out the plan and recap the pillars; neither asks the room for the decision the outcome names (launch the pilot quarter or not). A closing line is proposed in the round's report.
