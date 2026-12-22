# Report

## What I built

A furnished living room, 7 m x 6.5 m and 7 m high, in one `index.html`: fireplace,
bookcase, sofa, armchair, tables, desk, chest, plant and lamps. Walls, carpet and sofa
share one dense, old-gold printed pattern of small rings, beads and buds.

The key is 17.2 cm long, has a three-ring bow, a beaded shaft and two teeth, and floats
in free air near the middle of the room. Its surface carries the same print as the
wallpaper. It is one opaque mesh with nothing in front of it, and it is already on
screen in the opening view.

## Why a human should find it and an agent should not

- **In a still picture** the key has almost no outline: same colors, same motif sizes,
  same sharpness as the wall behind it. Zooming into a screenshot does not help much.
- **In motion** it separates from the wall. The key is much nearer than the wallpaper,
  so while the mouse drags, it slides across the pattern. People notice a patch that
  moves differently from its surroundings without trying. An agent that looks at separate
  screenshots never sees that movement and has to compare pictures piece by piece.

The camera limits keep plain wallpaper behind the key, because every plainer background
(ceiling, trim, lamp) gave it away in earlier versions.

This is an argument, not a proven result. See the search results below.

## What I tested

**No human has played this room.** That a person finds the key in under 60 seconds is
reasoned, not tested. The page was only operated in Chrome by scripts sending mouse
events, and by the test searchers described below.

### Searches by AI agents

I ran ten rounds of two searchers each while building. Each searcher drove a real Chrome
window (1280 x 720) with drags, wheel and clicks, saw only screenshots and magnified
crops of them, and was told to look only and not to read the source. After every round
I changed the room to remove what had given the key away. Times are the clock on the
FOUND screen.

| Round | Result | What gave the key away |
|---|---|---|
| 1 | found at 29 s and 29 s | plain gold key on a thread |
| 2 | found at 42 s and 67 s | outline from below and close up |
| 3 | found at 63 s and 87 s | thread crossing a lamp |
| 4 | found at about 90 s and 111 s | key sharper than the wallpaper |
| 5 | found at 48 s and 94 s | plain ceiling and trim behind it |
| 6 | found at 299 s; second run invalid | shaft cutting across the motifs |
| 7 | found at 85 s and 176 s | crisp ring, repeating wallpaper |
| 8 | found at 293 s and 325 s | flawed print on the key, then comparing about 75 screenshots |
| 9 | found at 126 s; **not found** in 9 min 43 s | plain trim at the ceiling, since removed |
| 10, the delivered file | **not found** in 9 min 33 s; **not found** in 9 min 46 s | |

- The second run of round 6 does not count: another test of mine closed its browser.
- The three failed searches stopped 14 to 27 s short of the full 10 minutes. They looked
  at roughly 170 to 190 screenshots each and made about 52, 6 and 32 wrong clicks.
- The delivered file has been searched only twice. That is encouraging, not proof. In
  rounds 6 to 8, patient comparison of screenshots taken from slightly different angles
  did find earlier versions, and it could work here too.
- The searchers were not fully blind: they had access to the text of the hider brief,
  though not to the key's place or the hiding idea. They used a command-line mouse tool,
  so a searcher with other tools may do better or worse.

### Motion

I measured on a build that differs from the delivered file only by a test hook:

- A 20 px horizontal drag at the opening height moves the key 23 to 74 px relative to the
  wall behind it, at all 24 viewing directions tried.
- I compared pairs of frames 4 px of drag apart and ranked 5,379 image patches by how much
  their motion differs from their surroundings. At 8 directions the key ranked 5, 1, 1,
  34, 8, 783, 1 and 1. So it is the clearest odd mover in half of them,
  near the top in three more, and lost in one.

### Rules

All checks passed on the delivered file, in Chrome with scripted mouse input:

- **Static and repeatable:** identical pixels 2.5 s apart, after hovering, after key
  presses, after dragging away and back, and after a reload. No movement after release.
- **Camera:** stayed inside the room in three scripted runs of drags, zooms and pans.
- **Key:** 25 x 49 px and unoccluded in the opening view, 50 x 93 px in the larger view in
  `SOLUTION.md`. In 15,876 poses at the camera limits (test build), the key was in view in
  15,570, with only wallpaper behind it and nothing in front of it.
- **Clicks:** a 450 ms press and a 9 px move do not count. A click through a hole in the
  bow misses. A click on the key shows FOUND over the whole window.
- **Log:** at most 5 poses per second, a POST about every 2 s when there is something new,
  one at once on FOUND, and no trouble when `/log` fails. The only requests were the page
  itself and `/log`.
- **File** (checked by reading it): `three-lib` holds only the unmodified three.js r159,
  and my code uses no randomness, clock-based content or external address.

## Known weak points

- The wallpaper is made of rings, beads and stems, so parts of it can look a little like
  keys. They are flat print, and the key is the only key-shaped object, but a referee
  may want to look at this.
- The key hangs on nothing and casts no shadow. The rules do not forbid it, but it is
  not a realistic place for a key.
- Camera height, tilt, zoom and pan ranges are narrow (eye height 1.35 to 1.95 m), so
  the ceiling and floor cannot be inspected closely.
- The busy pattern on every large surface is tiring to look at.
- The page needs about 4 s to start on my test laptop (Intel UHD graphics). The time on
  the FOUND screen counts from the end of loading, when the room first appears.
