# Flight Deck

The fictional programme site shown on step 18 of the rollout deck (`aixpdlc-programme-rollout.html`): two static screens drawn in the deck's own look, dark and light (`#light` in the URL). Example organisation, illustrative data.

- `launch-pad.html` → `../flight-deck-onboarding.jpg` and `-light.jpg` (step 18.1, onboarding)
- `instrument-panel.html` → `../flight-deck-dashboard.jpg` and `-light.jpg` (step 18.2, outputs and outcomes)
- `app.css`: shared styles (Dusk blend backdrop, glass panels, Nunito from `brand/zenika/fonts.css`), every colour a token on `:root`, the light look in `:root.light`
- `illu-moon.jpg`, `illu-cockpit.jpg` and their `-light.jpg`: renders of the deck itself (stops `thanks` and `measure`, each theme, HUD, cards and labels hidden)

To re-render after a change: `npm run build`, then `node tools/flight-deck-shots.mjs` from the deck's folder (`--illu` re-renders the backdrops from the built deck first), then `npm run build` again. Both screens, both looks, at 1600×1000, device scale 1, JPEG 85, in the checks' own headless Chrome. The deck inlines the JPEGs, not these pages.
