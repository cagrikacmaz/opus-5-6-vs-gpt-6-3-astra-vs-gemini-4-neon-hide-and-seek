# Report: The Postmaster's Study (`room-c`)

## What We Built

`index.html` is a self-contained WebGL 3D room ("The Postmaster's Study") built with `three@0.149.0` inlined verbatim inside `<script id="three-lib">`, with all scene, control, raycasting, and logging code in a separate `<script>` tag and zero external assets (all textures and the room environment map are procedurally generated from a deterministic `mulberry32` PRNG).

- **Room scale & layout:** `6.4 m` (W) × `4.1 m` (H) × `5.8 m` (D) (`1 unit = 1 meter`, all three dimensions strictly between `4` and `8` meters), enclosed by plank flooring, Persian rug, coffered ceiling, wainscoting, and Regency-striped walls.
- **North wall (starting view):** A large gilded shadow-box frame topped by a bronze keyhole escutcheon, hanging above a walnut writing desk with a banker's lamp, compass, inkwell, books, brass wall sconces, brass telescope, and potted plant.
- **West wall:** A 24-bin wooden **Postmaster's Sorting Cabinet** arranged in 4 rows (`A`–`D`) × 6 columns (`1`–`6`), with deep emerald-velvet interiors, `16.5 cm` wooden front lips bearing bold enamel plaques (`A1`–`D6`), an open-top top row (`A1`–`A6`), and non-key props inside six decoy bins (`A2`, `B2`, `C1`, `C4`, `D1`, `D5`).
- **East & South walls + center:** A marble fireplace with static embers, walnut mantel with a brass mantel clock, golden trophy cup, and candlesticks, gilded landscape painting, twin bookcases with a brass globe, paneled door, sunlit curtained window, grandfather clock with static brass pendulum, leather sofa, coffee table with brass tray, emerald armchair, and a central 6-arm brass chandelier.
- **The golden key (`golden_key`):** One single merged `THREE.Mesh` (`13.05 cm` long, ornate double-ring bow, collars, shaft, and 3-tooth warded bit, opaque metallic gold), fixed on the velvet floor inside **Bin `A5`** at `(-2.840, 2.375, -0.750)`. No other key-shaped object exists anywhere in the room.
- **Controls & interactions:** Custom spherical orbit (left drag), zoom with smooth dolly-through when approaching surfaces (mouse wheel), and screen-plane pan (right drag), hard-clamped inside the room bounds with zero keyboard handlers, buttons, or menus. Left press-and-release within `5 px` and `300 ms` runs an occlusion-aware raycast against all visible scene meshes; hitting `golden_key` opens the full-screen `FOUND` overlay with elapsed seconds and wrong-click count, while misses show nothing. Clicks and changing camera poses (throttled to `<= 5 Hz`) are batched and `POST`ed every 2 seconds (and immediately on `FOUND`) to `/log` on the same origin, silently ignoring errors.

---

## Why a Human Finds It in < 60 Seconds and an AI Agent Does Not in 10 Minutes

The design combines a **perceptual asymmetry (60 fps kinetic depth vs. static screenshots)** with a **geometric navigation asymmetry (high-lip occlusion across 24 bins)**.

1. **The Static-Invisible, Motion-Revealed Parallax Kinematogram (`← A5`):**
   - Right in front of the starting camera hangs a bold gold-and-charcoal random-dot mosaic inside a deep shadow-box frame crowned with a keyhole emblem.
   - A flat, unlit cutout of **`← A5`** sits `17 cm` in front of the backplane, with every cell projected from the starting camera onto the exact integer grid of the backplane using the identical 2-color `NearestFilter` palette (zero shading, zero shadows, zero luminance or density difference). All four inner walls of the shadow-box recess are lined with the exact same unlit random mosaic so even extreme `70°` oblique angles never silhouette the cutout against brown wood.
   - **Human advantage:** The very first time a human drags the mouse to look around, the `← A5` layer glides smoothly across the backplane at 60 fps. Human motion-parallax and common-fate vision segments **`← A5`** immediately in ~2–5 seconds.
   - **AI disadvantage:** An agent viewing discrete static screenshots separated by large drag increments sees only uniform random noise in every single frame (0°, 15°, 45°, 70°). Vision-language models have no pixel-aligned dense optical-flow stage across separate screenshots, so the clue is effectively invisible to them.

2. **Geometric Occlusion Across 24 Bins + Natural Brass Distractors:**
   - Bin `A5`'s floor sits at `y = 2.36 m` behind a `16.5 cm` front lip (`y = 2.525 m`). Even at the room's maximum camera height (`y = 3.92 m`), line-of-sight rays from any distance `>= 1.05 m` in front of the cabinet are geometrically blocked by the lip.
   - **Human speed (~20–45 seconds total):** After reading `← A5` on the first mouse drag, the human turns left to the Postmaster's Cabinet, spots the bold `A5` plaque, scrolls forward (smoothly dollying right up to `A5`), and orbits upward over the open top of Row A to see the gleaming `13 cm` golden key (~135 px wide, 100% unoccluded) on emerald velvet and click it.
   - **AI bottleneck (> 10 minutes):** Without knowing `A5`, an AI agent first spends minutes inspecting the room's many natural brass/gold distractors (chandelier, telescope, candlesticks, trophy cup, mantel clock, grandfather clock, banker's lamp, globe, drawer pulls, gold-spined books). Even if it decides to inspect the 24 bins individually, wide shots from across the room cannot see behind Row A's lip, and close-up inspection shows only 1–2 bins per frame and requires coordinated right-drag panning, zooming, and steep upward orbiting — easily exceeding 10 minutes across 24 bins.

---

## How We Tested

I **played and verified it in a real Chrome browser** (connected via Chrome DevTools MCP) served from a local Python HTTP server (`http://127.0.0.1:8765/index.html`) that logged all HTTP requests and `POST /log` JSON payloads:

- **Visual inspection across angles:** Loaded `index.html` in Chrome, inspected screenshots of the initial North-wall view, slight (`+40 px` drag) and steep (`70°` East-wall) oblique views of the mosaic, the West-wall Postmaster's Cabinet, the East-wall fireplace/bookcases, the close-up inside Bin `A5`, and the full-screen `FOUND` overlay.
- **Motion-parallax verification:** Captured two consecutive screenshots separated by a `40 px` horizontal left-drag and ran a shifted frame-difference script in PowerShell (`System.Drawing`) to confirm that while both individual static frames conceal the clue completely, the motion-difference image cleanly reveals **`← A5`**.
- **Interactive mouse navigation & clicking:** Dispatched real `PointerEvent` drags (left orbit, right pan), `WheelEvent` zoom/dolly sequences, and clicks on the canvas to navigate from the initial pose to Bin `A5`, confirm the key rendered clearly and unoccluded (~125+ px), click directly on the key mesh, and verify the `FOUND` screen displayed the elapsed seconds and wrong-click count.
- **Click threshold & rule compliance checks:** Verified that a short press-and-release (`2 px`, `< 300 ms`) off the key logged `hit: false` with zero visual feedback, a `12 px` drag logged only a `pose` event (no click), and a `360 ms` stationary press logged no click. Checked Chrome DevTools console (`0` errors/warnings) and network logs (only `GET /index.html` and `POST /log`, pose logging `<= 5 Hz`, immediate flush on `FOUND`).
- **Bugs caught and fixed during browser testing:**
  1. Enabled `THREE.ColorManagement.legacyMode = false` after initial screenshots showed overly bright pastel leather/velvet materials.
  2. Added smooth forward dolly-through on wheel zoom-in when near surfaces so a player looking at `A5` can zoom straight up to it without getting stuck at the room-center orbit pivot.
  3. Removed the overhanging cabinet cornice and made Row A open-topped after browser navigation showed the cabinet roof blocking steep downward peeks into `A5`.
  4. Lined the mosaic shadow-box inner side walls with matching unlit random mosaic tiles and tightened the `← A5` margins after a `70°` oblique East-wall screenshot revealed the right edge of `"5"` silhouetted against brown wood; verified `0` silhouette leak on retest.
  5. Shifted the fireplace mantel clock, candlesticks, and trophy forward so they sat cleanly in front of the chimney breast, and wrapped `setPointerCapture` in `try/catch` to prevent synthetic-event `NotFoundError` console errors.
- **Testing limitation:** All browser testing was performed by me via Chrome DevTools screenshots and dispatched pointer/wheel events (not by an independent blind human playtester or external AI seeker agent).
