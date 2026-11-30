# AGENTS.md: The Crimson Forecast studio (read this first, every session)

The Crimson Forecast is a faceless YouTube documentary channel (geopolitics, macro, AI) for a US audience. The studio is `studio/` (Remotion + Python tools).
Episode documents live in `episodes/NNN-slug/`. This file is the contract for every future episode.

## 0. Hard boundaries
- **Never touch EP 003 or Curio.** Do not edit `episodes/003-*/`, `studio/src/data/ep003*`, or `studio/src/stickman/`. Reading them is fine.
- Shared tools (`director.py`, `mix_audio.py`, `render_segments.py`, `Compose.tsx`) may only be changed in ways that leave EP 003 behaving the same.
- Where work runs: the cloud session plans, writes and codes; the owner's laptop (Windows, 8 GB RAM) fetches assets, previews and renders. Git (`claude/...` branch) carries work between them, or the Remote Control link when it is connected.
- Read `studio/DIRECTOR-BRAIN.md`, `studio/DIRECTOR-NOTES.md`, `studio/TTS-TAGS.md` before building. The owner's feedback there outranks your taste.
- Owner rules that stay: authentic and balanced (not US-favouring), hedge every allegation, no sexual detail, never invent documents or photos, 2D done professionally, no AI-image shortcut, no risers, no constant hum, **never re-render the whole video for a small change**.

## 1. Real picture first, then zero irrelevant prop reuse + mandatory custom props
**Real picture first for people (owner rule, DIRECTOR-NOTES 24):** every named PERSON gets their REAL free-licence photo (photo card `{p: 'card', kind: 'photo', src, name, role}` with the credit in the scene source). For now places and objects stay drawn. The `ILLUSTRATION` silhouette is only for suspense before a name is spoken (`suspense: true`); never for a named person we can find. Stage 1 `assets-todo.md` lists a photo for every named person. Enforced by `director.py --strict` rule `R-REALPIC`.

**Banned ("kaam chori"):** forcing a scene into an existing prop (`crates`, `rack`, `building`, a generic card, an icon) when that object is NOT physically named in the narration line. A prop on screen must be something the line says.

**Mandatory:** when a line names a specific physical object, mechanism or action that no built-in prop draws (naval blockade, destroyer, oil tanker, submarine cable, missile battery, semiconductor wafer, pipeline ...), you MUST code a new custom prop for that scene.

How to build one (`studio/src/props/custom/epNNN/`):
1. Copy the pattern from `studio/src/props/custom/_example/Tanker.tsx` (a working reference; render it with `npx remotion still src/index.ts Example-CustomProp out/x.png --frame=75`).
2. One file per prop, drawn around its own origin (ground at y = 0, about 500 px wide), using `src/props/custom/kit.ts`:
   - **draw-on strokes** (`drawOn`), **depth** (`groundShadowProps`, layered fills), **overshoot** (`overshoot`), an idle motion (`bob`) so a held prop is never frozen;
   - **sound events**: `events: (t) => [{t, kind: 'whoosh'|'tick'|'ping'|'paper'|'slam'|'impact'|..., db, f}]` using only kinds `tools/mix_audio.py` can play (`kit.ts` `SFX_KINDS`; **never `riser`**). New sounds go in `tools/sfx_kit.py`.
3. `epNNN/index.ts` calls `register({id: 'epNNN.slug', describes, evidence, hero: true, Comp, events})`. `evidence` is a regex source of the narration words that justify the prop (`'tankers?|oil ship'`); director.py refuses the prop on any line that lacks them.
4. Add ONE import line `import './epNNN';` to `src/props/custom/index.ts` (above the `<<EPISODES>>` marker).
5. Use it in `src/data/epNNN.ts` as an item `{p: 'epNNN.slug', x, y, at: '<narrated word>'}` inside a `recipe: 'compose'` scene.
6. Flat linocut look: palette `C` from `src/kit/theme.ts` (black, crimson, cream), thick ink strokes, no gradients. Keep text inside the safe margins and drawings above y ≈ 830.

Enforced by `tools/director.py --strict` (rules in `director/reuse-rules.json`, custom-demand words in `director/lexicon.json` `custom_entries`):
`R-REUSE` generic or custom prop without evidence words in its line · `R-NOCUSTOM` line names a thing no built-in prop draws and no custom prop covers it · `R-CUSTOM-MISSING` shot list plans a custom prop that is not coded · `R-CUSTOM-QUALITY` custom prop lacks draw-on / overshoot / depth / sound events · plus the old rules (`R-TITLE`, `R-DRY`, `R-9C` ...). Self-test: `bash studio/tools/test_all.sh`.

## 2. High-retention, human narration
Skills: `.claude/skills/humanizer` (installed from blader/humanizer) and `.claude/skills/crimson-retention` (mirrored in `.agent/skills/`). Load both before writing any script. Summary:
- **Open loops:** plant an unanswered mystery or contradiction every 60-90 s, the first inside 25 s, and pay each off later. Record them in `episodes/NNN-slug/retention-map.md` (`L<n> | OPEN | question`, `L<n> | CLOSE L<m> | answer`).
- **Physical action only:** every line names a concrete object or human action `Compose` can draw. "Tensions escalated" becomes "three destroyers entered the strait".
- **Spoken rhythm:** 8-15 words per sentence (cap 22), natural contractions, `<short pause>` / `<long pause>` / `<whispers>` from `TTS-TAGS.md` for the Charon voice (about one tag per 2-3 sentences, never dots), no laughing or shouting tags.
- **Accuracy:** every allegation is hedged in the line and shown on screen with `ACCORDING TO REPORTS` plus the source line.
- Gate: `python3 studio/tools/script_lint.py episodes/NNN-slug` must print no ERROR.

## 3. Local asset fetcher
`python3 tools/fetch_assets.py --ep NNN [--todo episodes/NNN-slug/assets-todo.md]` (run on the **laptop**; the cloud IP is rate-limited by Wikimedia). Reads the todo tables (format in the script header and `studio/ASSETS-TODO.md`), downloads free-licence Wikimedia Commons photos, maps, flags and government seals (licence-checked) and Pexels clips (`PEXELS_API_KEY` in the owner's own terminal; never ask for it in chat) into `studio/public/assets/epNNN/{photos,flags,maps,footage}/`, plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path (SVG for `.svg`, an "ASSET PENDING" card for photos), so renders and `probe.ts` never fail; the stage-3 gate reports remaining placeholders. Scenes reference `assets/epNNN/photos/x.jpg`.

## 4. The autonomous pipeline: Stage 0 (`start`) + 3 stages
`NNN` = three digits (EP 004 -> `004`). Conventions: `episodes/NNN-slug/` (docs) · `studio/src/data/epNNN.ts` exporting `build(): Scene[]` · composition id `EPNNN` registered in `src/Root.tsx` · `studio/src/props/custom/epNNN/` · `studio/public/assets/epNNN/` · `studio/audio-in/epNNN/ch00.wav...` (one WAV per `[CHAPTER]`). Driver: `studio/tools/stage.py` (`--dry-run` prints commands).

### Stage 0: owner opens the project and types `start`
Skill: `.claude/skills/crimson-topic-hunter` (mirrored in `.agent/skills/`). Do this BEFORE writing anything.
1. `python3 studio/tools/next_ep.py` for today's date (late November 2026) and the next episode number (e.g. EP 004; EP 000 is a fixture and is ignored). Read `episodes/` so nothing repeats a covered story.
2. Run live web research for the past 7-14 days: YouTube geopolitics/finance/tech documentary trends, plus Reuters, Bloomberg, WSJ, FT and breaking intelligence/macro stories. Filter strictly for the niche: geopolitics, military flashpoints, semiconductor/AI supply chains, macro/currency shocks, corporate scandals, for a US audience.
3. Present a ranked menu of **5** documentary pitches. Each has: a curiosity-driven title under 65 characters (Johnny Harris / ColdFusion / Magnates Media style, no cheap clickbait), **why it's hot right now** (the exact November 2026 catalyst or viral angle), **visual prop potential** (what `Compose` and custom props can draw: tankers, submarine cables, missile batteries, stock charts ...), and **primary source availability** (`High`/`Medium` plus 2 verifiable sources). Save the menu to `episodes/topic-menu.md`.
4. **Stop gate:** write no script. End with: "Reply with the topic number (1-5) — or `EP <num>: <number>` — and I will immediately launch Stage 1 (Research, Retention Script, Custom Prop Plan & Shot List)."
5. When the owner replies `2` or `EP 004: 2`, map that pitch into Stage 1 (`EP <num>: <topic>`) at once and continue per Stage 1 below.

### Stage 1: owner says `EP <num>: <topic>`
Research, then write everything, then **stop for manual Google AI Studio TTS**.
1. `episodes/NNN-slug/research.md` and `fact-check.md` (every number sourced or marked UNVERIFIED).
2. `narration-tts.txt`: style-instructions box (calm investigative narrator, Charon), `[CHAPTER n - NAME]` markers, tags per `TTS-TAGS.md`; humanizer + retention skills; ~11 min (~1,650 words); one line per breath.
3. `retention-map.md`; run `script_lint.py` until no ERROR.
4. `shot-list.md`, **1:1 with the narration lines** (line N = entry `### L<N>`), format:
   ```
   ### L12 · 62.3 s
   SEE: what a camera sees, in order, each step on its narrated word
   PROP: oil-tanker [CUSTOM epNNN.oil-tanker], person [built], building:datacenter [built]
   TIMING: tanker@63.1 engines@64.0
   SOUND: whoosh, tick
   SRC: Reuters, Nov 12          (required on allegation lines)
   HEDGE: ACCORDING TO REPORTS   (required on allegation lines)
   ```
   Every picture-word gets a prop that is really that thing; things no built-in prop draws get `[CUSTOM epNNN.slug]`. No `[NEW]`.
5. `edit-sheet.md` (chapters, planned timecodes, moods), `shorts-package.md` (each Short has its OWN 25-30 s script: hook, build, payoff, own TTS; titles, descriptions, Pakistan-time schedule), `youtube-metadata.md` (title options, description, chapters, tags, corrections section), `assets-todo.md` (parseable tables, including the **Soundbites** table for every `[SOUNDBITE id]` line: real people in their own voice, free-licence sources only, DIRECTOR-NOTES 45; check with `python3 tools/soundbites.py check NNN`), thumbnails/titles in `packaging.md` (3 thumbnail+title pairs for Test & compare; search phrase in the first 40 title characters; 2-4 thumbnail words; DIRECTOR-NOTES 26-31).
6. Gate: `python3 tools/director.py --narration ../episodes/NNN-slug/narration-tts.txt --shotlist ../episodes/NNN-slug/shot-list.md --ep NNN --strict --allow R-CUSTOM-MISSING` must show no other violation.
   Custom Prop Plan: list every planned custom prop in `episodes/NNN-slug/custom-props.md` as a table row `| epNNN.slug | evidence regex | what it draws |` (escape `|` inside the regex as `\|`). `director.py` reads it next to the shot list, so the evidence words of props that are not coded yet are still checked (R-REUSE, R-NOCUSTOM). Stage 3 codes each prop with the same `evidence`.
7. **Stop.** Write the paste-ready files with `python3 tools/soundbites.py tts NNN` (they leave out the `[SOUNDBITE]` lines). Tell the owner: generate TTS per chapter (and per Short), save WAVs in `studio/audio-in/epNNN/` (`ch00.wav`, `ch01.wav`...), then say `audio ready`.

### Stage 2: owner says `audio ready`
Needs on the machine that runs it: Python 3.9+ with `pip install -r studio/requirements.txt` (numpy, scipy), `ffmpeg` on PATH, Node 20+ (`npm install`).
`python3 tools/stage.py audio NNN` runs `soundbites.py fetch` (trims each soundbite clip; laptop), `align_ep.py` (opens a gap for each soundbite and drops its voice in) (word timing -> `src/data/epNNN-timing.json`, joined `public/audio/epNNN.wav`), `fetch_assets.py` (on the laptop; elsewhere placeholders are made) and `mix_audio.py` (evolving chord-pad bed, no pulse, no hum, no risers; master two-pass to **-14 LUFS**, TP -1.5). Then update the timecodes in `shot-list.md` from the timing file, report counts (lines, minutes, assets fetched vs placeholders) and wait for `render`.

### Stage 3: owner says `render`
1. Code every custom prop the shot list names, in `studio/src/props/custom/epNNN/` (section 1), register the import, and write `src/data/epNNN.ts` + the `EPNNN` composition in `src/Root.tsx` (from the shot list; never reuse a prop whose evidence words the line lacks).
2. `python3 tools/stage.py remix NNN` (audio only, now with the real scene cues, about 2 minutes).
3. `python3 tools/stage.py stills NNN`: runs the gates (custom props coded, `director.py --strict`, `probe.ts`, no placeholders, no risers), then renders **keyframe stills** to `studio/out/epNNN/stills/` (`INDEX.md`) and **stops**.
4. Show the owner the stills (use `SendUserFile` / the app) and **wait for approval**. Do NOT run `render_segments.py`, `render_shorts.sh` or `stage.py ship` before it. Fix anything the owner flags, re-run `stills`.
5. Only after the owner says "approved": `stage.py approve NNN`, then `stage.py ship NNN` (cached per-chapter render, then the Shorts listed in `out/epNNN/shorts.json`). Tell the owner how long it will take first.

## 5. Quick commands (run from `studio/`)
| | |
|---|---|
| Stage 0: date + next episode number | `python3 tools/next_ep.py` |
| all offline self-tests | `bash tools/test_all.sh` |
| script lint | `python3 tools/script_lint.py ../episodes/NNN-slug` |
| shot list vs narration | `python3 tools/director.py --narration ... --shotlist ... --ep NNN --strict` |
| pipeline self-test (fixture EP 000) | `python3 tools/stage.py stills 000` |
| preview | `npm run studio` |
