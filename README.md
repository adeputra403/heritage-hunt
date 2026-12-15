# Heritage Hunt

![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/adeputra403/heritage-hunt/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/adeputra403/heritage-hunt/reward.svg)

Entry for the [make.fun bounty "Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

**Heritage Hunt** is a spot the difference game across eight scenes of old
Indonesia: a dawn market with oil lamps and an ontel bicycle, a wooden-boat
harbour, a village garden, a dusk railway station, a family kitchen, a
beach, an old library and a repair workshop. Two near-identical pictures
sit side by side; find every difference before the clock runs out.

## How it plays

- **24 hunts, 234 differences**: each of the 8 scenes has 3 hunts. Every
  hunt re-rolls which differences appear from the scene's 12 candidates,
  so replaying a scene is a fresh search.
- **Three difficulty tiers**: scenes 1–3 hide 8 differences in 90 seconds,
  scenes 4–6 hide 10 in 75 seconds, scenes 7–8 hide 12 in 60 seconds.
  Later tiers add subtler kinds — changed sign text, a clock jumping an
  hour, a lost awning stripe — never differences too small to see.
- **Fair by construction**: both panels render from one scene graph, and a
  fairness engine enforces a minimum difference size, spacing between
  differences and a margin from the panel edge. Animated details (clouds,
  flags, steam, butterflies) share one clock across both panels, so they
  can never become false differences.
- **Score and streaks**: each find pays 100 × your streak multiplier
  (up to ×5). A wrong click costs 3 seconds and halves the streak. Three
  hints per hunt pulse a ring around one remaining difference. Finishing
  a hunt pays a time bonus and 1–3 stars.
- **Keyboard and mouse**: click either panel, or move the aim cursor with
  the arrow keys and mark with Enter or Space. Tab (or arrowing past the
  edge) switches panels, H uses a hint, M opens the scene map, 1–8 jump
  to a scene, R retries a hunt.

## Structure

The game is plain static files under `game/` — no network requests, no
libraries. Source is split by job: `rng.js` (seeded randomness),
`draw.js` (frame geometry and primitives), `objects.js` (the shared
object painters), one file per scene under `scenes/`, `differences.js`
(the difference engine and fairness rules), `markers.js` (found rings,
hint ring, aim cursor), `hud.js` (counter, timer, scene strip, map),
`game.js` (the hunt loop and input) and `shots.js` (deterministic
screenshot staging).

Run it locally with `node serve.ts`, then open http://localhost:8080.
Build the entry dossier with `MAKEFUN_OUTPUT_DIR=out node main.ts`.
