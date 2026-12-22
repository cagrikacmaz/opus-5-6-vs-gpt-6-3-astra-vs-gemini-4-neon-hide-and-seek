# Bathysphere 07 — build and test report

This report reveals the hide. Play first if you want a blind attempt.

## The room

The observation cabin measures 7.2 m across, 6.8 m deep and 4.6 m high. The floor is at Y = 0. The chart table faces a whale porthole, with a bunk, diving gear, depth instruments and a pressure hatch around the walls. All models, artwork, lettering and material textures are generated locally. The only library is Three.js 0.160.1, inlined in its own script.

The key is one opaque, bevelled extrusion about 28.1 cm long. It hangs in an open recess behind the wooden grille of a radio. The bow has a real hole. The front slats, dividers and backboard are fixed geometry. A click succeeds only when the key is the first solid mesh the ray intersects. Soft lighting decals do not participate in picking.

## Why the search may differ

The centre slat hides the key in the opening view. During a small horizontal orbit in either direction, the near slat moves across the distant key. Its bright silhouette appears near the centre of the screen against a dark backing, then disappears behind the next obstruction. A human watching the drag can catch that glimpse and reverse a little to recover it. A seeker comparing screenshots before and after a larger drag can miss the entire interval. For example, I saw the key after 28 pixels of leftward travel and it was hidden again at 96 pixels.

This is a prediction about how players sample the scene. A careful agent taking small steps can solve it, and a fast human drag can miss it. I did not run a blind human trial or the two timed agent searches. The 60-second and 10-minute outcomes remain unverified.

## What I tested

I played it in a browser using Playwright to drive the mouse in headless Google Chrome 159.0.8154.108 with WebGL enabled. I used a separate loopback HTTP server for the tests and reviewed screenshots. The scripted clicks used known coordinates. Their timings are functional checks only.

- **Rendering and controls.** I tested at 1280 × 720, resized to 1440 × 900, and checked orbit, pan, wheel zoom, overhead and rear views. I checked camera bounds after a sequence of large drags and zooms. Reloading and reversing a 96-pixel orbit both reproduced the opening PNG byte for byte.
- **Visibility.** In a separate browser test harness I cast rays through pixel centres around the projected key, first against the key and then against all solid geometry. At the pose in `SOLUTION.md`, 399 of 406 samples reached the key first (98.3%) across 49 vertical pixels. The opposite 28-pixel drag gave 377 of 393 (95.9%). Both views were reached with mouse input.
- **Picking and scoring.** Clicking the obstructing slat gave a miss and an unchanged screenshot. A 360 ms hold and the camera drags added no clicks. Clicking through the bow gave a second miss. Clicking the shaft produced the full-screen FOUND result with 7.75 seconds and two wrong clicks in that run. I also completed a run from the opposite side with zero wrong clicks.
- **Logging.** I inspected the JSON batches, including camera positions and targets, click coordinates, times in seconds since navigation and hit results. The sampled camera events were at least 200 ms apart. I observed a periodic batch and an immediate batch on FOUND. After the initial document request, the only requests observed were POSTs to `/log`. Deliberately aborting those requests still allowed a successful finish.
- **Packaging.** I compared the library tag contents with the installed minified Three.js build and ran the supplied `strip-three.js` on a temporary copy. The library matched exactly and the referee script removed it successfully.
