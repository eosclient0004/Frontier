# Frontier — Vehicle HMI (HTML / WebGPU prototype)

An Android-style vehicle infotainment OS built for a landscape centre-stack
display, implemented in HTML + CSS + JavaScript with a real **WebGPU**
ambient-background pass (graceful CSS fallback). It is structured so each
screen/state maps 1:1 onto the future C++ port (SDL/Vulkan) — see
[Porting to C++](#porting-to-c).

## Run it

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies. State (settings, vehicle build, paint,
installed store apps, audio mix, climate, game high-score) persists in
`localStorage` under the key `frontier-hmi-v1`.

## The OS shell (Android behaviour)

| Behaviour | Where |
|---|---|
| Status bar: live clock, vehicle state pill, signal, battery | `js/launcher.js` |
| 3 launcher pages (apps · garage/installed · themes), dots + swipe | `index.html`, `js/launcher.js` |
| Tap icon → app opens; **state is preserved** when you leave/return | `F.openApp` |
| Back (top-left & dock ◁) → home · Home (gold ⌂) → home · Recents (▣) → open-app cards with close | dock bar |
| App search on the clock widget | `js/launcher.js` |
| Persistent climate bar: dual temps, fan, A/C, seat heat, defrost | dock bar |
| Toasts, UI click sounds | `js/state.js` |

## Apps and prototype limitations

The interfaces are interactive, but this is a standalone prototype, not a
connected vehicle OS. Feed and lobby players are simulated; posts are not
shared or persisted. Navigation uses a fictional canvas map and simulated
drives, not GPS or live routing. The store installs built-in demo actions,
not external Android apps. Radio shows simulated text transmissions: it
does not capture or play player voice, connect to other players, or provide
encryption. Vehicle settings and climate controls do not connect to hardware.
A backend, real-time voice transport, map services and vehicle integration
would be needed for those features.

- **Navigation** — canvas map (streets, park, river, area labels), route
  polyline with traffic segments, turn-by-turn list that advances as you
  *Simulate Drive*, ETA/distance HUD, destination chips + search
  (home/work/airport/mall/Johannesburg), zoom, traffic toggle, reroute.
  The home-screen nav widget mirrors ETA/destination.
- **Feed** — waiting-lobby social feed: match countdown, ready-up/queue,
  player stories + lobby list, map voting, filter tabs
  (All/Squad/Events/Updates), working composer, like/comment/share.
- **Game Centre** — lobby panel plus a playable arcade racer
  (**Neon Rush GP**, canvas): steer ←/→/A/D or touch buttons, ↑/W gas,
  ↓/S brake, dodge traffic, collect ⚡ cells, hull damage, pause/restart,
  persistent best score.
- **Play Store** — searchable, categorised store; installs animate with a
  progress bar and land on launcher page 2. Installs actually *do* things:
  theme packs re-skin the OS, sound packs change the Audio profile, setup
  packs load Configurator presets, games open the Game Centre.
- **Configurator** — suspension (stiffness/damping/ride height/anti-roll),
  drivetrain (AWD/RWD/FWD, powertrain, power, torque split), gearbox
  (Automatic/Manual/DCT, shift speed, ratios), wheels & brakes (compound,
  pressure, size, brake bias), aero/body. Live computed stats
  (power/grip/comfort/top speed/0–100), build budget in Rand, top-view car
  SVG that reacts (motor glow, wheel colour, ride height), four presets,
  *Save to Vehicle* feeds the home tyre/status widgets.
- **Paint Studio** — vehicle paint: 12 factory colours + custom picker,
  four finishes (Gloss/Metallic/Pearlescent/Matte change the rendered
  sheen), brush/spray/eraser with undo/redo, racing liveries
  (stripes/swoosh/two-tone/flame) clipped to the bodywork. *Apply as base*
  repaints the Configurator car; the paint layer itself persists.
- **Audio** — vehicle *sound design*, not music: live WebAudio synthesis
  (oscillators + noise → filter) of engine/exhaust/intake/wind with an
  RPM gauge, rev animation, profiles (Stock/Sport/V8 Growl/Electric
  Whine) and an alert-chime tester. Mix persists.
- **Radio · Comms** — simulated party-channel interface (Squad Alpha,
  Nearby Drivers, Race Control, Pit Crew): animated speaking indicators and
  generated transcript lines, plus a hold-to-talk interaction (button or
  **Space**) that triggers a simulated reply. Volume, mute, deafen and
  join/leave controls demonstrate the interface only; no voice is transmitted
  or played.
- **Settings** — 4 OS themes, 3 wallpapers, brightness, font size/family,
  master volume & toggles, units (km/h·mph, °C·°F, kPa·psi — applied
  OS-wide), driver profile, and an About page showing live WebGPU status.

## Project layout

```
index.html          # OS shell + every app's markup (panels stay mounted = state preserved)
css/hmi.css         # theme variables (4 themes), wallpapers, layout, squircle icon tiles
js/state.js         # central state store + persistence + toasts + units (→ VehicleState in C++)
js/webgpu-bg.js     # WebGPU ambient background shader, CSS fallback (→ Vulkan bg pass)
js/launcher.js      # status bar, pages, search, recents, climate bar, home widgets, settings apply
js/apps.js          # Feed, Play Store, Settings wiring
js/vehicle.js       # Configurator (stats engine + SVG car) and Paint Studio (layered canvas)
js/comms.js         # Radio party comms simulation + WebAudio vehicle sound synthesis
js/navgame.js       # Navigation map engine + Neon Rush GP game loop
```

## Porting to C++

The prototype is deliberately layered so the port is mechanical:

1. **State** — `js/state.js` ↔ a single `VehicleState`/`SettingsStore`
   struct (JSON or binary) that every screen reads; widgets subscribe to
   changes instead of polling. `localStorage` → `QSettings`/INI/file.
2. **Screens** — each `.app-panel` ↔ a screen class with
   `onEnter/onExit/update(dt)`; the launcher page/dot/recents logic maps
   to the window manager. Panels staying mounted = keep screen objects
   alive and just hide them.
3. **Rendering** — Canvas2D/SVG car → your scene graph. Keep the layering
   used by Paint (base coat → decal/paint layer → clear-coat sheen) as
   three textures; the WebGPU fragment shader in `js/webgpu-bg.js`
   (animated glow field, accent uniforms) ports directly to Vulkan/SPIR-V
   or SDL_GPU.
4. **Audio** — the WebAudio node graph (2 osc + noise → lowpass → master)
   ↔ SDL_audio/FMOD voices driven by the same RPM + mix parameters;
   powertrain choice (Configurator) selects timbre tables.
5. **Input** — keyboard/touch handlers ↔ SDL events; the game loop
   (`js/navgame.js`) is already a fixed-timestep-style `step(dt)` +
   `draw()` split.
6. **Comms/Nav/Game data** — swap the in-file simulation arrays for real
   telemetry/network feeds behind the same interfaces
   (`logLine`, `setDestination`, `pointAt`).

Suggested C++ stack: SDL3 + SDL_GPU (or raw Vulkan) for rendering,
nlohmann/json for the state store, SDL_mixer/FMOD for audio.
