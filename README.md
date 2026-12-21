# Times Square Drift

A single-file browser driving game set on a neon-lit Times Square style avenue at night. Drive, drift, dodge traffic and collect gold coins. Pure HTML, CSS and JavaScript on one canvas, with no build step and no dependencies.

## Play
Open `index.html` in any modern browser, or enable GitHub Pages (Settings, Pages, deploy from the `main` branch) and play online.

## Controls
| Action | Keyboard | Touch |
|---|---|---|
| Gas | Up / W | GAS |
| Brake | Down / S / Space | BRAKE |
| Steer | Left, Right / A, D | arrows |
| Drift | Hold brake while steering above ~50 km/h | hold BRAKE and steer |

## Rules
- The game ends after 3 crashes.
- Gold `$` coins add 100 points. Distance and drifting add score too.
- The high score is saved in your browser (localStorage).

## How it works
Everything is drawn on one 2D canvas with a perspective projection. The road scrolls toward the camera as you speed up. There is no backend.
