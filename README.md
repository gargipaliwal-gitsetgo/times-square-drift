# Times Square Drift

A single-file browser driving game set on a neon-lit Times Square style avenue at night. Drive, drift, dodge traffic and collect gold coins. Pure HTML, CSS and JavaScript on one canvas, with no build step and no dependencies.

## Play
Open `index.html` in any modern browser, or play it online with GitHub Pages.

## Features
- Title screen with controls guide, best score and a sound toggle
- Aerial descent into street level, endless six-lane avenue
- Drifting with tyre smoke and skid marks
- Gold coins, traffic, a 3-crash limit, game-over screen with high score
- Living city: steam vents, flickering windows, a crowd, ambient street sound and horns

## Controls
| Action | Keyboard | Touch |
|---|---|---|
| Gas | Up / W | GAS |
| Brake | Down / S / Space | BRAKE |
| Steer | Left, Right / A, D | arrows |
| Drift | Hold brake while steering above ~50 km/h | hold BRAKE and steer |
| Start / restart | Enter | PLAY / Restart |

## How it works
Everything is drawn on one 2D canvas with a perspective projection, and the road scrolls toward the camera as you speed up. There is no backend. The best score and sound setting are stored in the browser (localStorage).
