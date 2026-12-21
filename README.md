# Times Square Drift

A single-file browser driving game set on a neon-lit Times Square style avenue. Drive, drift, dodge traffic, obey (or run) the lights, collect coins, unlock cars and chase records. Pure HTML, CSS and JavaScript on one canvas, with no build step and no dependencies.

## Play
Open `index.html` in any modern browser, or play it online with GitHub Pages.

## Features
- Title screen with controls, best score, difficulty, time of day (day, dusk, night), sound and music toggles
- Aerial descent into street level, endless six-lane avenue with working traffic lights
- Drifting with tyre smoke and skid marks
- Varied traffic: sedans, SUV taxis, buses, vans, sports cars
- Animated billboards, steam vents, flickering windows, crowds, ambient street sound
- Original phonk-style music loop generated in the browser
- Progression: 5 unlockable cars, 3 difficulty levels, missions, personal best records and 8 achievements
- Garage screen to pick and unlock cars
- 5 crashes and the run is over

## Controls
| Action | Keyboard | Touch |
|---|---|---|
| Gas | Up / W | GAS |
| Brake | Down / S / Space | BRAKE |
| Steer | Left, Right / A, D | arrows |
| Drift | Hold brake while steering above ~50 km/h | hold BRAKE and steer |
| Start / restart | Enter | PLAY / Restart |

## How it works
Everything is drawn on one 2D canvas with a perspective projection, and the road scrolls toward the camera as you speed up. Sound and music are generated with the Web Audio API. There is no backend. Progress (best scores, unlocked cars, achievements, settings) is stored in the browser with localStorage.
