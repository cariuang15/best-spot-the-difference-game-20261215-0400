# Dua Jendela Senja — Twin Windows at Dusk

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/cariuang15/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/cariuang15/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game made for the make.fun bounty
**best-spot-the-difference-game-20261215-0400** ($100, 50 paid places).
Two near-identical pictures sit side by side like twin windows at dusk —
an Indonesian harbour, a night market, a mountain village, a glass
aquarium, a bakery street and a city park. Ring every difference on either picture
before the light runs out.

## Play

Serve it locally, then open http://localhost:8080:

```
node serve.ts
```

- **Click / tap** a difference on either picture — it is ringed on both,
  with a tick, a burst of stars and a plain-words note saying what changed.
- **Counter** — the big pill at the top always shows how many differences
  remain, with a pip for each one found.
- **Timer** — the light bar drains; a wrong click costs 5 seconds and
  breaks your combo. The last ten seconds tick.
- **Combo** — finds in quick succession pay +25 more each step.
- **Hints** — three lantern hints per scene (H); the light circles one
  hidden difference, for 150 points.
- **Six scenes** — 8, 9, 9, 9, 10 and 10 differences, from a whole sail
  changing colour to clock hands moving and bubbles thinning out.
  Finishing a scene earns a time bonus, a hint bonus and an S/A/B/C grade;
  scenes unlock as you clear them and your best score is kept.
- **Zoom lens** — Z (or the Zoom button) opens a 2x magnifier that follows
  your pointer, so small differences can be inspected before you click.
- **Keyboard** — arrow keys move the crosshair, Tab switches picture,
  Enter marks, H hint, Z zoom, P pause, R restart, M sound.

## How it is built

Plain static files, no build step, no network, no images or fonts:
every scene is drawn with canvas paths in `game/src/scenes.js`, where
each difference is declared once — its place, its click radius and its
label — and the drawing code checks that same id, so art and hit test
can never drift apart. `game/src/main.js` is the game itself (HUD,
timer, combo, hints, particles, menu and end cards), `game/src/art.js`
the shared drawing helpers, `game/src/audio.js` the WebAudio sounds.
`main.ts` hands the game in: it copies `game/` and `screenshots/` to
`/output` and writes the dossier with the vendored make.fun library.

Screenshots are real renders of the game's own code in Chrome, using its
built-in `?shot=play`, `?shot=market`, `?shot=park` (zoom lens open) and
`?shot=complete` states (see `shots.json`).
