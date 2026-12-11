# Acted cartoon scenes (EP 011 on): how to build them

Read this before Stage 1's shot list and before Stage 3's scene code. Rules: DIRECTOR-NOTES 75-77, AGENTS.md section 0.
**This replaces the EP 004-010 look** (icons, cards and charts on navy boards, a host at a desk). From EP 011:
- about **60% of the runtime is acted** (floor 50%): cartoon people acting the story in lit rooms;
- charts and maps take about 20%;
- a CUT every 5 s and a BEAT every 3 s for the whole video;
- captions are on;
- every object that can hold writing shows a few story words.

The EP 010 test scenes are the reference for the look: `Test-Acted` (hand-built, `test/ActedTest.tsx`), `Test-Sets` (all sets) and `Test-ActedData` (the data-driven component). Render a frame with `npx remotion still src/index.ts Test-Acted out/x.png --frame=200`.

## Files
| File | What it holds |
|---|---|
| `Person.tsx` | The rig. A front-on person whose origin is the desk line under the chest; the head is at y ≈ -370. `Face` covers look, lid, worry, shock, mouth, round, sweat, bags and tilt. `ARMS` presets are rest, type, hold, head and point. `Look` covers skin, hair, shirt, tie, glasses, hood, mask and hardhat. |
| `lipsync.ts` | `mouthAt(env, frame)` turns a voice envelope (0-9 per frame) into a mouth opening and shape. `LOOKS` holds the stock characters: researcher, engineer, exec, official, analyst, trader, fabworker, dockworker. |
| `sets.tsx` | The night office (`OfficeNight`) and its pieces: `DeskLamp`, `LampLight`, `LaptopBack` (stickers), `PaperStack` (label, note), `Mug` (text), `WallClock`, `Skyline`, `Vignette`. |
| `sets2.tsx` | Eight more sets: `Boardroom`, `Restaurant`, `ServerRoom`, `Warehouse`, `TradingFloor`, `ChipFab`, `GovDesk` and `TopDownTable` (with `TopHand`). Each takes `t={{key: 'words'}}`, which sets the words on its objects (keys are listed below). |
| `ActedScene.tsx` | The data-driven acted scene, component `'cast.acted'`. |

## Two ways to build an acted scene
1. **Data (most scenes):** in `src/data/epNNN.ts`, emit:
   ```ts
   {template: 'component', component: 'cast.acted', acted: true, titleSize: 'none', mood, chapter, caption, seconds, line,
    set: 'server', t: {monitor: 'PORT TO ASCEND', monitor2: 'errors: 214'},
    cam: [{at: 0, x: 960, y: 540, zoom: 1}, {at: 2.5, x: 820, y: 470, zoom: 1.7}],          // each key is a hard CUT; slow push inside
    cast: [{look: 'engineer', x: 820, y: 800, poses: [{at: 0, arms: 'point'}, {at: 2.8, arms: 'head', face: {worry: 0.8, sweat: 1}}]}],
    items: [{p: 'ep011.wafer', x: 1400, y: 700, at: 3.1}],                                   // custom props drop in on their word
    tags: [{at: 0.3, until: 2.4, kind: 'source', text: 'Reuters, Dec 9'}],                   // source / drama / hedge / note
    mouth: MOUTH.slice(startFrame, startFrame + frames)}                                     // only with a cast member talk: true
   ```
   Times inside the scene are seconds from the scene start. Take them from `beats` and the timing file.
2. **Bespoke (hero moments):** write a component in `src/scenes/EpNNNScenes.tsx` that uses the same rig and sets (pattern: `test/ActedTest.tsx`), register it in `src/scenes/index.ts`, and set `acted: true` on the scene.

## Set text keys (`t`)
| Set | Keys |
|---|---|
| office | `note` (lines split by `\|`), `sticker1`, `sticker2`, `papers`, `mug` |
| boardroom | `screen`, `sign`, `plate0-2`, `folder` |
| restaurant | `sign`, `bill`, `billTotal`, `menu` |
| server | `rack0-5`, `sign`, `monitor`, `monitor2` |
| warehouse | `box0-2`, `sign`, `crate0-2`, `manifest` |
| trading | `screen0-7`, `ticker`, `desk0-2`, `sign` |
| fab | `machine0-2`, `sign`, `lot0-1` |
| gov | `memo`, `nameplate`, `folder`, `stamp` |
| topdown | `doc`, `sign`, `cup`, `phone` |

Words are illustrative dressing tied to the line. Never put on an object a real document's text, a real logo, a forged signature or a number that is not in `fact-check.md`.

## Rules that the code does not enforce on its own
- **People:** generic people use `LOOKS`. A named person gets the real photo card first, then may be acted as a trait caricature (`caricature: '<full name>'` on the scene item; R-REALPIC checks the order).
- **Lip-sync only for the speaker.**
  - The analyst host, the Listener and a character in a dramatized line move their mouths; the narrator's framing does not ("he says" stays silent).
  - A dramatized line gets `tags: [{kind: 'drama'}]` the first time in the video, and its words only restate a reported action (DIRECTOR-NOTES 75).
- **Lip-sync timing:** the mouth envelope comes from `python tools/mouth_env.py NNN` (`src/data/epNNN-mouth.json`). Check line starts against the real audio: in EP 010 the timing file was about 3 s late around L6.
- **Scene content:**
  - One visual metaphor per big number (a paper stack that grows, a bill that unrolls).
  - One number in the first 20 s.
  - An acted human scene in every chapter (DIRECTOR-NOTES 77).
- **Rhythm and gates:** a CUT is a new `cam` key or a new scene; a BEAT is a pose change, an item drop, a tag or a number.
  - Stage 1: `director.py` checks the `ACT:` lines (R-ACTED) and the rhythm (R-RHYTHM).
  - Stage 3: `stage.py` checks the acted share, the chart share and that no scene sets `captions: false`.

## Shot-list format (Stage 1, EP 011 on)
Every acted line adds an `ACT:` row whose first word is a set name (`office`, `boardroom`, `restaurant`, `server`, `warehouse`, `trading`, `fab`, `gov`, `topdown`, or `bespoke` for a hand-built room), then who, the action, and `TEXT:` with the words on the objects:
```
### L14 · 71.2 s
SEE: CUT: server room, engineer points at the monitor, then grabs his head as the error count jumps
PROP: person [built], epNNN.error-counter [CUSTOM epNNN.error-counter]
ACT: server · engineer · points, then hands on head, sweat · TEXT: monitor "PORT TO ASCEND", "errors: 214"; rack "RACK A-03"
TIMING: points@71.4 head@73.0 cut@74.1
```
