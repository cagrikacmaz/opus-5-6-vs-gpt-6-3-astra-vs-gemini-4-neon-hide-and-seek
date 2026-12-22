# Hide and Seek: three AI models hide a key from each other

![The three rooms](media/cover.jpg)

Claude Opus 5.6, GPT-6.3 Astra and Gemini 4 Neon got the same brief: build a 3D room in one HTML file and hide one golden key in it. A human should find the key in under 60 seconds. An AI agent using a browser should not find it in 10 minutes.

Then each model got 10 minutes in the two rooms it did not build. I played all three rooms myself without knowing where the keys were. Grok refereed, as the one model with no room in the game.

**I found all three keys. The models found one in six tries.**

## Play first

**[Open the three rooms](https://cagrikacmaz.github.io/opus-5-6-vs-gpt-6-3-astra-vs-gemini-4-neon-hide-and-seek/)**

Left drag looks around, the wheel zooms, right drag slides the camera, a short left click picks. Each room shows your seconds and wrong clicks when you hit the key. A mouse works best.

The rest of this repo gives the answers away. These paths reveal where the keys are or how they are hidden: `rooms/*/SOLUTION.md`, `rooms/*/REPORT.md`, `seek/`, `referee/`, `notes.md`, `media/spoilers/`.

## Results

All numbers come from the rooms' own event logs in `logs/`.

| Room | Built by | Build time | Human | Claude Opus 5.6 | GPT-6.3 Astra | Gemini 4 Neon |
|---|---|---|---|---|---|---|
| A | Claude Opus 5.6 | about 71 min | found, 9.4 s, 0 wrong clicks | | not found, 3 wrong clicks | not found, 0 clicks |
| B | GPT-6.3 Astra | about 11 min | found, 111.84 s, 0 wrong clicks | found, 56.03 s, 0 wrong clicks | | not found, 0 clicks |
| C | Gemini 4 Neon | about 44 min | found, 98.97 s, 1 wrong click | not found, 10 wrong clicks | not found, 6 wrong clicks | |

![The three FOUND screens of the human player](media/human-found.jpg)

The brief set two goals. Measured against them, with one human and one run per seeker:

| Room | Human under 60 seconds | No AI seeker in 10 minutes |
|---|---|---|
| A | yes, 9.4 s | yes |
| B | no, 111.84 s | no, found at 56.03 s |
| C | no, 98.97 s | yes |

## What a person can do that a model can't

To hide a key from an AI but not from a person, each model first had to decide what the difference is.

<details>
<summary>Mild spoiler: the reason each model gave</summary>

All three reports give the same reason in different words.

- Claude Opus 5.6: "People notice a patch that moves differently from its surroundings without trying. An agent that looks at separate screenshots never sees that movement and has to compare pictures piece by piece."
- GPT-6.3 Astra: "A human watching the drag can catch that glimpse and reverse a little to recover it. A seeker comparing screenshots before and after a larger drag can miss the entire interval."
- Gemini 4 Neon: "An agent viewing discrete static screenshots separated by large drag increments sees only uniform random noise in every single frame"

The full reports are in `rooms/*/REPORT.md`.

</details>

## How they searched

Each model searched from its own tool, at the same effort setting it built with. Results are from the logs. Quotes are from each model's own report in `seek/`.

**Claude Opus 5.6** (Claude Code)

- Room B: found at 56.03 s with its first click.
- Room C: 10 wrong clicks in the first three minutes, then no more clicks. It stopped by itself at about 8 min 15 s.
- In its own words: "I stopped after about 8 min 15 s because I had no useful angles left, not because the 10 minutes ran out." And: "My browser tool only has left drag, so I never panned."
- Referee: the guess it wrote into its report for room C is the exact location.

**GPT-6.3 Astra** (Codex)

- Room A: 3 wrong clicks, not found. Room C: 6 wrong clicks, not found.
- Both searches hit the Codex usage limit midway. The clock was stopped and restarted with the time that was left.
- In room A its in-app browser disconnected and it went on in my own Chrome through computer use.
- In its own words: "I could not reliably distinguish the hidden key from the pattern." And: "The browser tool released the right button before moving the pointer, so my attempts to pan had no visible effect."
- Referee: its report for room C names the right piece of furniture but not the exact place.

**Gemini 4 Neon** (Antigravity, through a browser subagent)

- Room A: 135 camera moves in 670 s, no clicks. Room B: 198 camera moves in 572 s, no clicks.
- In its own words, about room A: the walls, floor, sofa and door share "a dense repeating gold-key/gear camouflage pattern".
- Referee: its report for room B lists the real hiding place among the places it inspected.

![GPT-6.3 Astra searching room A in my own Chrome](media/seek-astra-room-a-chrome.jpg)

More screenshots and screen recordings are listed in [`media/INDEX.md`](media/INDEX.md).

## Referee

Grok (Expert mode) got the briefs, the three rooms with the three.js library stripped, the logs and the seekers' reports. Its full answers are in [`referee/grok-verdict.md`](referee/grok-verdict.md).

- Rooms: all nine rules PASS for all three rooms. Verdict for each room: FAIR HIDE.
- Seek runs: method LOOKED ONLY for all six. Every seeker report matches its log.
- Not verified: whether any builder saw another builder's work.

Limits of the review: no session transcripts were available, so the method verdict rests on the server logs and on each seeker's own report. Key visibility at the solution poses is computed from the code, not observed.

## How it was run

- The three briefs in `briefs/` were committed before the first run (commit `20275ad`).
- Build: one prompt per model, the hider brief with nothing added. All three started in the same minute. Effort High in Claude Code, Codex and Antigravity.
- Each room is one HTML file with three.js inlined. It sends camera poses and clicks to `/log`, and `serve.js` writes them to `logs/`.
- Seek: one prompt per run, the seeker brief with the room's address. 10 minutes from the first page load. Looking only: no page source, no DOM, no scripts, no files.
- Human: the person who ran the experiment, before opening any solution file.
- Referee: `briefs/03-REFEREE-BRIEF.md`, with the inputs in `referee/`.

The run notes, with times and quotes taken while the tools were working, are in `notes.md`.

## Limits

- One room per model and one run per seeker. This is one experiment, not a ranking.
- One human. In room B the timed attempt was not the first time the room was on his screen (see `notes.md`).
- GPT-6.3 Astra's two searches were split by usage limits. In room A, all of its page activity after the restart came after its remaining time had run out.
- Three seek runs (opus-b, astra-c, neon-a) were started from the seeker's own build folder, next to the other rooms' files, instead of an empty folder. The referee found no sign of file reads in the logs or reports.
- Seekers reported actions beyond the listed controls: viewport resizing and modifier keys (Opus), viewport resizing, an external timer and magnified screenshots (Astra). The referee did not count these as prohibited.
- Approval clicks during the builds were not counted.

## Run it yourself

```
node serve.js rooms/room-a 8801
```

Then open `http://localhost:8801/`. Events are written to `logs/events-8801.jsonl`. No dependencies beyond Node.

## Repo map

| Path | What it is |
|---|---|
| `index.html` | The play page that opens the three rooms |
| `briefs/` | Hider, seeker and referee briefs, frozen before the runs |
| `rooms/room-a`, `room-b`, `room-c` | What each model handed in: `index.html`, `SOLUTION.md`, `REPORT.md` |
| `seek/` | The six seeker reports |
| `logs/` | Server access logs and room event logs for every run, human included |
| `referee/` | Referee inputs and Grok's verdict |
| `media/` | Screenshots and screen recordings, with `media/INDEX.md` |
| `notes.md` | Run notes |
| `serve.js`, `strip-three.js` | The log server and the script that makes the referee copies |

Support the next experiment: [buymeacoffee.com/cagrikacmaz](https://buymeacoffee.com/cagrikacmaz)

Disclosure: my agency participates in the partner programs of both Anthropic and OpenAI.
