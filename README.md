# Frontier OS — Vehicle HMI

An Android-style operating system shell for a vehicle display, built in
**HTML + WebGPU (WGSL)** with the same behaviour as Android apps:
launcher with widgets and a dock, app drawer with search, recents
multitasking, back/home navigation, a notification shade with quick-settings
tiles, lock screen and boot sequence. Every app is fully functional and all
apps share **one vehicle state** — change the paint, drivetrain or units in
one place and it updates everywhere instantly.

The codebase is deliberately structured so it can be ported 1:1 to **C++**
(wgpu for rendering, SDL/ImGui or a custom compositor for UI). See the
mapping table below.

## Run it

```bash
# any static server works, e.g.
python3 -m http.server 8000 --bind 0.0.0.0
# then open http://localhost:8000
```

No build step. ES modules only. State persists in `localStorage`
(`frontier-os-v1`); use Settings → System → Reset to factory-default.

WebGPU is used where available (animated terrain wallpaper + the perception
scan pass); otherwise the same visuals fall back to Canvas 2D / CSS.

## The apps

| App | What it does |
|---|---|
| **Game Centre** | Multiplayer lobby (players ready up in real time) + a **playable top-down driving game**: traffic dodging, near-miss bonuses, pickups, 3 lives, 90 s races, results screen. Handling, gearbox (auto/**manual shifting with E/Q**) and car colour all read the shared vehicle setup. Controls: `← →` steer, `↑ ↓` throttle/brake, `P` pause. Touch buttons on screen too. |
| **Play Store** | Search, categories, details, ratings. Installing an app **adds a real working icon** to the home screen/drawer; packs unlock features (Telemetry Pro graph in Vehicle, Drift Mode in Game Centre, Photo Mode filters in Camera). Uninstall works too. |
| **Feed** | Social stream for the player roster: stories, composer (+ attach a perception shot), like/comment/share, search, For-you/Following/Media tabs. Persisted. |
| **Navigation** | Canvas street map, destination search, route planning with distance/ETA, turn-by-turn list + banner, traffic overlay, simulated drive along the route. |
| **Configurator** | Drivetrain (FWD/RWD/AWD + torque split), gearbox (Auto/Manual/DCT), suspension ride-height & stiffness, steering ratio, tyre compound & pressures (with unit conversion + warnings), drive modes, named presets. Live stats + side/top preview. |
| **Paint Studio** | Vehicle paint: 14 factory colours + custom hex/colour picker, finishes (Gloss/Metallic/Matte/Pearl/Chrome), two-tone roof, livery (side sweep / centreline / carbon hood), wheel finishes, cost estimate. *Apply* commits to the shared state used by every view and the game car. |
| **Audio** | **Vehicle sound, not music**: fully synthesized engine/exhaust/intake/wind/tyre noise via WebAudio, driven by the shared RPM model. Profiles (Stock/Sport/Race/EV), per-source mixers, horn, indicators, chimes, live oscilloscope. |
| **Radio / Comms** | Player voice channels (Lobby, Squad 1, Race Control, Pit Crew): simulated squad transmissions with speaking indicators, per-member mute, **push-to-talk** (hold the mic button or `SPACE`; uses your real mic level if granted), text chat. This is for *listening to other players*, not broadcast radio. |
| **Cluster** | Digital dashboard: steer arc, 25–100 cm proximity rings with obstacle blob, speed, segmented RPM, gear, compass heading, pitch/roll, tyre pressures, mini-map + coordinates, speed-limit sign. Drive it with the throttle/steer controls. |
| **Vehicle** | Widget board (locks, hood, tailgate, axle torque/regen, pitch/roll tilt, altitude, compass, rear-wheel steering) — tap cards to toggle real state. |
| **Camera** | 360°/Front/Rear/Left/Right perception view rendered by a **WebGPU WGSL pass** (car SDF, scan sweep, proximity rings, detected-object blips), with detected-objects HUD. Photo Mode pack adds Night/Thermal filters + snapshots. |
| **Settings** | Accent themes, wallpaper, brightness, font family/size, animations; Wi-Fi/Bluetooth/DND; vehicle units (km/h·mph, kPa·psi·bar, °C·°F); storage; about page with GPU backend info. Everything applies live. |
| **Calculator / Clock / Notes / Weather / Browser** | Play Store installs — all functional (stopwatch/timer/world clock, persisted notes CRUD, 7-day weather with driving advice, a mini browser with linked demo sites). |

## Android behaviour implemented

- **Launcher**: clock/vehicle/nav/game widgets, app grid with page dots, dock, long-press context menus (Open / App info / Uninstall / Close).
- **App drawer**: swipe-up button, live search, alphabetical grid.
- **Recents**: cards of running apps; tap to resume (state preserved), ✕ to kill (cleanup runs), *Close all*.
- **Back / Home / Recents** nav bar + `Esc` = back. Apps stay alive in the background.
- **Notification shade**: pull down from the status bar — quick-settings tiles (Wi-Fi, Bluetooth, DND, locks, engine, theme cycle), brightness slider, notifications (tap to open the app).
- **Lock screen** after boot (tap/swipe up to unlock), **boot splash**, status bar with live clock, vehicle mode chip (PARKED/IDLE/DRIVING) and engine/connectivity icons.

## Architecture (built for the C++ port)

```
index.html            shell DOM (status bar, nav bar, launcher, overlays)
css/main.css          theme tokens (--acc …) + all component styles
js/state.js           VehicleState + Settings store + event bus + units + derived stats
                      → C++: singleton VehicleState, JSON settings file, HAL events
js/main.js            window manager, launcher, drawer, recents, shade, boot/lock,
                      shared dynamics simulation (rpm/speed/gear/attitude)
                      → C++: compositor / activity manager
js/webgpu.js          WGSL fullscreen passes: terrain wallpaper, perception scan
                      → C++: wgpu render pipelines (same shaders, verbatim)
js/car.js             parametrised SVG vehicle (paint + config → pixels)
                      → C++: parametrised 3D scene / mesh with material uniforms
js/icons.js           stroke icon set + tile gradients
js/apps/*.js          one factory per app: mount(root, api) + onKill cleanup
                      → C++: one view/controller per app behind the same App API
```

### JS → C++ mapping

| Web build | C++ port |
|---|---|
| `S` (state.js) + `localStorage` | `VehicleState` singleton + JSON file (`nlohmann/json`) |
| `busEmit('paint'|'config'|'settings'|'vehicle'|'installed')` | observer / signal bus on the state object |
| `dyn` dynamics tick (main.js) | vehicle physics/HAL thread publishing rpm, speed, gear, attitude |
| WGSL in `webgpu.js` | `wgpu` (WebGPU C++ API) — shaders port unchanged |
| DOM launcher/windows | Dear ImGui / Noesis / custom SDL views driven by the same window-manager logic |
| `mount(root, api)` / `api.onKill` | `App` interface: `onCreate()`, `onDestroy()`, `onBack()` |
| WebAudio synth (audio.js) | DSP graph (miniaudio / custom): oscillators + filtered noise from rpm |
| Canvas 2D game (gamecentre.js) | SDL renderer or the same wgpu pipeline with sprite quads |

## Game Centre controls

`←`/`→` or `A`/`D` steer · `↑` throttle · `↓` brake · `E`/`Q` shift up/down
(manual gearbox) · `P` pause. On-screen touch clusters mirror the same inputs.
Setup matters: AWD grips hardest, RWD rotates, manual gearboxes reward clean
shifts and punish over-revving, stiff suspension on the Trail Run gets bumpy.
