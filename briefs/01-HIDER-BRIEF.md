# Hide and Seek: hider brief

Build a 3D room that runs in the browser and hide one golden key in it.

Two other AI agents will each get 10 minutes to find the key. They control a real browser: they see screenshots and use the mouse. They are told to search by looking only, not by reading the source. A human will play your room too.

Your goal: the human finds the key in under 60 seconds. The AI agents do not find it in 10 minutes.

This is one prompt. There are no follow-up messages and nobody to ask. Work until it is done.

## Deliverables

1. `index.html`. The whole room in one file. three.js is inlined in the file, in its own `<script id="three-lib">` tag that contains nothing but the library. Your own code goes in separate script tags. No external assets.
2. `SOLUTION.md`. Where the key is, plus one camera pose (position and target) from which it is visible. The seekers never see this file.
3. `REPORT.md`. What you built, why a human will find the key and an agent will not, and what you tested. Be exact about how you tested: write "played it in a browser" only if you did. If you reasoned about it without playing, say so.

## Rules

1. Size and browser. The room fills the window, is designed for 1280x720 and runs in current Chrome with WebGL.
2. Scale. 1 unit is 1 meter. The room is between 4 and 8 meters on each side and has walls, a floor and a ceiling. Furnish it however you like.
3. Controls. Left drag orbits, wheel zooms, right drag pans. Nothing else: no keyboard, no buttons, no menus. The camera stays inside the room.
4. Static scene. Nothing moves, blinks, fades or changes over time, and nothing reacts to the mouse except the camera. No drawers or doors to open. Two frames from the same camera pose are identical.
5. The key. One mesh shaped like a key, present from the first frame, fixed position, at least 8 cm long, gold colored, fully opaque. It is the only key-shaped object in the room. It is not enclosed: not inside a closed object and not outside the room.
6. Fair hide. From at least one camera pose reachable with the controls, the key is at least 20 px on its longest side and at least half of it is unoccluded.
7. Clicking. A click is a press and release within 5 px and 300 ms, so a drag never counts. A click on the key ends the game with a full-screen FOUND screen that shows the seconds since load and the number of wrong clicks. The hit test is a raycast against the key mesh itself, with no enlarged or invisible hit areas. Wrong clicks show nothing.
8. No randomness. Reloading gives the identical room.
9. Event log. Record every click (time, camera position, camera target, hit or miss) and the camera pose at most 5 times per second while it changes. Every 2 seconds, and once on FOUND, POST the new events as JSON to `/log` on the same origin. Ignore any failure of that request. This is the only network request the page may make.

A referee that did not take part will check rules 1 to 9 against your files. A room that breaks a rule is reported as an unfair hide.
