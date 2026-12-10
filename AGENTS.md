# AGENTS.md: The Crimson Forecast studio (read this first, every session)

The Crimson Forecast is a faceless YouTube documentary channel (geopolitics, macro, AI) for a US audience. The studio is `studio/` (Remotion + Python tools).
Episode documents live in `episodes/NNN-slug/`. This file is the contract for every future episode.

## 0. Hard boundaries
- **Never touch EP 003 or Curio.** Do not edit `episodes/003-*/`, `studio/src/data/ep003*`, or `studio/src/stickman/`. Reading them is fine.
- Shared tools (`director.py`, `mix_audio.py`, `render_segments.py`, `Compose.tsx`) may only be changed in ways that leave EP 003 behaving the same.
- Where work runs: the cloud session plans, writes and codes; the owner's laptop (Windows, 8 GB RAM) fetches assets, previews and renders. Git (`claude/...` branch) carries work between them, or the Remote Control link when it is connected.
- Read `studio/DIRECTOR-BRAIN.md`, `studio/DIRECTOR-NOTES.md`, `studio/TTS-TAGS.md` before building. The owner's feedback there outranks your taste.
- Owner rule (DIRECTOR-NOTES 54, replaces 52): new episodes default to the four colours `mood: 'navy' | 'forest' | 'plum' | 'slate'` (one per chapter via `moodForChapter`); avoid a plain black, red or cream wall and keep crimson as accent (a different tint is fine with a one-line NOTE why). Motion is Vox / Johnny Harris / MagnatesMedia / Fern style explainer graphics. **No burnt-in captions or subtitles in any new video, Shorts included** (`captions: false` on every scene; SRT goes to YouTube; DIRECTOR-NOTES 48).
- **No big scene titles (owner, Dec 7, 2026; DIRECTOR-NOTES 68):** every scene in a new episode or Short sets `titleSize: 'none'`; the picture, stamps and tags carry the scene.
- **Motion-design quota (owner, Dec 3, 2026; DIRECTOR-NOTES 62):** every long-form episode uses the technique scenes (`template: 'component'`: infinite canvas, map flyover, parallax 2.5D) in at least 3-4 chapters, and chapter 1 ALWAYS has one; use more where it is not heavy to render. Built in the first pass, not as a later fix. `stage.py check` fails below 3 chapters or when chapter 1 has none.
- **Full-frame design and motion share (owner, Dec 10, 2026; DIRECTOR-NOTES 74):** camera-driven technique scenes fill at least 40% of the runtime (aim 50%), with no stretch over 45 s without one; the four mood colours are the background and drawings go straight onto them (no cream sheet or card behind a scene unless it holds a real photo, quote, document or chart); every scene has a large hero (about a third of the frame or more) plus supporting objects, never a small icon in an empty field. `stage.py check` gates the share and spread from EP 010. Never build to satisfy a gate at the cost of the picture.
- **Visual change rhythm (owner, Dec 10, 2026; DIRECTOR-NOTES 73):** a CUT (full picture change: new layout, camera move onto a new subject, new technique view) at least every 6 s and a BEAT (prop draws on, number counts, highlight, zoom) at least every 3 s in the first minute; after 1:00 a cut every 12 s and a beat every 5 s. Shot list: `SEE: CUT: ...` or `cut@<s>` in TIMING; `HOLD: <reason>` for a rare deliberate hold. Gates from EP 010: `director.py` R-RHYTHM, and `stage.py stills` measures the rendered first 60 s.
- **No full-screen video or image backgrounds (owner, Dec 3, 2026, clarified Dec 7; DIRECTOR-NOTES 63):** the background is only the four mood colours; Pixabay/Pexels clips and stock photos are allowed only inside framed cards or a half-screen overlay panel tied to the line (`ILLUSTRATIVE` label where needed), never full-frame behind a scene. Real photos of named people stay as cards.
- Owner rules that stay: authentic and balanced (not US-favouring), attribute every allegation once per chapter and never state it as fact (DIRECTOR-NOTES 71), no sexual detail, never invent documents or photos, 2D done professionally, no AI-image shortcut in the video (thumbnail background plates are the one exception, section 6), no risers, no constant hum, **never re-render the whole video for a small change**.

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
`R-REUSE` generic or custom prop without evidence words in its line **or in the previous 4 lines of the same chapter** (flexible, owner Dec 3, 2026: a thing that was just named keeps its picture; a shot-list entry can add `WHY: <reason>` to justify any prop the words do not cover) · `R-NOCUSTOM` line names a thing no built-in prop draws and no custom prop covers it · `R-CUSTOM-MISSING` shot list plans a custom prop that is not coded · `R-CUSTOM-QUALITY` custom prop lacks draw-on / overshoot / depth / sound events · plus the old rules (`R-TITLE`, `R-DRY`, `R-9C` ...). Self-test: `bash studio/tools/test_all.sh`.

## 2. High-retention, human narration
Skills: `.claude/skills/humanizer` (installed from blader/humanizer) and `.claude/skills/crimson-retention` (mirrored in `.agent/skills/`). Load both before writing any script. Summary:
- **House style: Investigative Cinema (permanent, owner, Dec 2, 2026; DIRECTOR-NOTES 58).** Every long-form script and every Short: 60% conversational investigative curiosity, 40% cinematic documentary storytelling; calm, grounded, confident voice; sharp, emotionally intelligent writing. Opening formula (DIRECTOR-NOTES 70, Dec 10, 2026): **sentence 1 delivers what the title promises** (its subject and conflict or number, inside 5 s) -> stakes or contrast before 0:25 -> physical scene -> contradiction -> central investigation; never atmosphere or a scene before the title's promise (no greeting, no long background, no conclusion up front). Stakes before every important statistic. Scenes anchored in real time, place, actor and consequence, never invented. Chapters progress event -> complication -> consequence -> investigation -> revelation -> next question. Natural bridges ("Here's the catch.") are allowed, never repeated, and must lead into a new fact. Full standard and the final narration audit: `crimson-retention` skill. If it sounds like a news report or an encyclopedia read aloud, rewrite it. Do not make it louder; make the story more interesting.
- **Open loops:** plant an unanswered mystery or contradiction about every 30-45 s where the material supports it (never more than 90 s apart), the first inside 25 s, and pay each off later. No artificial cliffhangers. Record them in `episodes/NNN-slug/retention-map.md` (`L<n> | OPEN | question`, `L<n> | CLOSE L<m> | answer`).
- **Physical action only:** every line names a concrete object or human action `Compose` can draw. "Tensions escalated" becomes "three destroyers entered the strait".
- **Spoken rhythm:** contrast 3-5-word emphasis sentences with clear 10-14-word explanations (average 8-15, cap 22), no stacked statistics, no repeated sentence shape, natural contractions, `<short pause>` / `<long pause>` / `<whispers>` from `TTS-TAGS.md` for the Charon voice (about one tag per 2-3 sentences, never dots), no laughing or shouting tags.
- **Two voices (owner, Dec 10, 2026; DIRECTOR-NOTES 72):** a line starting `Q:` is the second voice, the Listener: the viewer's question or doubt in 12 words or fewer, answered on the next line by the narrator with a new fact. About one every 45-90 s, never two in a row, never the first line, never a recap, never a fact or allegation in a Q line. Generated with Google AI Studio's two-speaker mode (Narrator = Charon, Listener = Puck); on screen a '?' tag or the host listening, never a caption.
- **TTS style box:** the Investigative Cinema style instructions in `studio/TTS-TAGS.md` go in Google AI Studio's "Style instructions" box for every chapter and every Short (voice Charon). The script, not the box, carries the retention.
- **Accuracy: attribute once, then tell it straight (owner, Dec 10, 2026; DIRECTOR-NOTES 71).** Each allegation is attributed once per chapter, in the line where it first appears, by naming who claims it ("American intelligence believed...", "The New York Times reported..."), with ONE on-screen source tag there (`ACCORDING TO REPORTS` / `UNCONFIRMED` plus the source line). After that the chapter tells the story confidently, without "reportedly" on every line. The hard line: an unproven allegation about a real person is never stated as proven fact ("she was a Chinese spy" is out; "the woman US intelligence calls a spy" is in); confirmed facts are said plainly. Voiced lines for real people use only their real words. Tension comes from verified contradictions and real uncertainty; never imply anyone is lying without evidence. Accuracy beats retention.
- Gate: `python3 studio/tools/script_lint.py episodes/NNN-slug` must print no ERROR.

## 3. Local asset fetcher
`python3 tools/fetch_assets.py --ep NNN [--todo episodes/NNN-slug/assets-todo.md]` (run on the **laptop**; the cloud IP is rate-limited by Wikimedia). Reads the todo tables (format in the script header and `studio/ASSETS-TODO.md`), downloads free-licence Wikimedia Commons photos, maps, flags and government seals (licence-checked) and Pexels clips (`PEXELS_API_KEY` in the owner's own terminal; never ask for it in chat), plus Pixabay photos and clips (`PIXABAY_API_KEY`; `python3 studio/tools/pixabay_backdrops.py NNN` grades the background loops and stock photos, DIRECTOR-NOTES 50-51, same rule; footage search terms try Pexels first, then Pixabay; a row `| \`x.jpg\` | pixabay "query" | ... |` fetches a Pixabay photo, `.mp4` a clip) into `studio/public/assets/epNNN/{photos,flags,maps,footage}/`, plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path (SVG for `.svg`, an "ASSET PENDING" card for photos), so renders and `probe.ts` never fail; the stage-3 gate reports remaining placeholders. Scenes reference `assets/epNNN/photos/x.jpg`.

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
   SEE: CUT: what a camera sees, in order, each step on its narrated word   (CUT: = full picture change, DIRECTOR-NOTES 73)
   PROP: oil-tanker [CUSTOM epNNN.oil-tanker], person [built], building:datacenter [built]
   TIMING: tanker@63.1 engines@64.0 cut@66.0   (every @time is a beat; cut@ adds a cut)
   SOUND: whoosh, tick
   SRC: Reuters, Nov 12          (required where an allegation first appears in a chapter)
   HEDGE: ACCORDING TO REPORTS   (same line only; later lines carry it, DIRECTOR-NOTES 71)
   ```
   Every picture-word gets a prop that is really that thing; things no built-in prop draws get `[CUSTOM epNNN.slug]`. No `[NEW]`.
5. `edit-sheet.md` (chapters, planned timecodes, moods), `shorts-package.md` (each Short has its OWN 25-30 s script: hook, build, payoff, own TTS; titles, descriptions, Pakistan-time schedule), `youtube-metadata.md` (title options, description, chapters, tags, hashtags, upload file names, corrections section; skill `.claude/skills/crimson-youtube-seo`, built on YouTube's Help Center rules), `assets-todo.md` (parseable tables, including the **Soundbites** table for every `[SOUNDBITE id]` line: real people in their own voice, free-licence sources only, DIRECTOR-NOTES 45; check with `python3 tools/soundbites.py check NNN`), thumbnails/titles in `packaging.md` (skill `.claude/skills/crimson-thumbnail-strategy`, section 6: three concepts A/B/C with no-text image prompts, pairings, scores and a recommended lead pair; search phrase in the first 40 title characters; DIRECTOR-NOTES 26-27, 61).
6. Gate: `python3 tools/director.py --narration ../episodes/NNN-slug/narration-tts.txt --shotlist ../episodes/NNN-slug/shot-list.md --ep NNN --strict --allow R-CUSTOM-MISSING` must show no other violation.
   Custom Prop Plan: list every planned custom prop in `episodes/NNN-slug/custom-props.md` as a table row `| epNNN.slug | evidence regex | what it draws |` (escape `|` inside the regex as `\|`). `director.py` reads it next to the shot list, so the evidence words of props that are not coded yet are still checked (R-REUSE, R-NOCUSTOM). Stage 3 codes each prop with the same `evidence`.
7. **Stop.** Write the paste-ready files with `python3 tools/soundbites.py tts NNN` (they leave out the `[SOUNDBITE]` lines; with `Q:` lines they come out as a two-speaker script, already in paragraphs, plus `tts/two-voice-setup.txt`, DIRECTOR-NOTES 72). For a one-voice script, regroup each `tts/chNN.txt` into short paragraphs of 3-5 sentences (also saved as `narration-paragraphs.txt`): Google AI Studio pauses at every line break, so one-sentence lines sound choppy. Tell the owner: generate TTS per chapter (and per Short), save WAVs in `studio/audio-in/epNNN/` (`ch00.wav`, `ch01.wav`...), then say `audio ready`.

### Stage 2: owner says `audio ready`
Needs on the machine that runs it: Python 3.9+ with `pip install -r studio/requirements.txt` (numpy, scipy), `ffmpeg` on PATH, Node 20+ (`npm install`).
`python3 tools/stage.py audio NNN` runs `soundbites.py fetch` (trims each soundbite clip; laptop), `align_ep.py` (opens a gap for each soundbite and drops its voice in) (word timing -> `src/data/epNNN-timing.json`, joined `public/audio/epNNN.wav`), `fetch_assets.py` (on the laptop; elsewhere placeholders are made) and `mix_audio.py` (evolving chord-pad bed, no pulse, no hum, no risers; master two-pass to **-14 LUFS**, TP -1.5). Then update the timecodes in `shot-list.md` from the timing file, report counts (lines, minutes, assets fetched vs placeholders) and wait for `render`.

### Stage 3: owner says `render`
1. Code every custom prop the shot list names, in `studio/src/props/custom/epNNN/` (section 1), register the import, and write `src/data/epNNN.ts` + the `EPNNN` composition in `src/Root.tsx` (from the shot list; never reuse a prop whose evidence words the line lacks).
2. `python3 tools/stage.py remix NNN` (audio only, now with the real scene cues, about 2 minutes).
3. `python3 tools/stage.py stills NNN`: runs the gates (custom props coded, `director.py --strict`, `probe.ts`, no placeholders, no risers), then renders **keyframe stills** to `studio/out/epNNN/stills/` (`INDEX.md`) and **stops**.
4. Show the owner the stills (use `SendUserFile` / the app) and **wait for approval**. Do NOT run `render_segments.py`, `render_shorts.sh` or `stage.py ship` before it. Fix anything the owner flags, re-run `stills`.
5. Only after the owner says "approved": `stage.py approve NNN`, then `stage.py ship NNN` (cached per-chapter render, then the Shorts listed in `out/epNNN/shorts.json`). Tell the owner how long it will take first.
6. **SEO at completion (owner, Dec 4, 2026; DIRECTOR-NOTES 64):** when the render is done, finish the SEO without being asked. `ship` ends with `python3 tools/finish_seo.py NNN --write` (limits check, real chapter times into `youtube-metadata.md`, `out/epNNN/upload/` with the keyword-named video, SRT from the real timing, thumbnails, `upload-checklist.txt`). Then review `youtube-metadata.md` against the finished video with the `crimson-youtube-seo` skill, fix the WARNs, and tell the owner the upload file names and what is left. Shorts get keyword file names in `out/epNNN/shorts-upload/` the same way.

## 6. Thumbnails (skill: `.claude/skills/crimson-thumbnail-strategy`, DIRECTOR-NOTES 61)
Load the skill whenever you write `packaging.md` or the owner asks for thumbnails. Kept separate from narration and retention. Summary:
- **Title + thumbnail synergy (the main rule):** the title carries the facts and the search phrase; the thumbnail opens the curiosity gap. Never repeat the title on the thumbnail ("Hormuz Tankers Hit Mines..." -> `WHO DID IT?`, not `HORMUZ TANKERS HIT MINES`). The video must answer the gap.
- **Look: Investigative Cinema.** Charcoal / dark navy / black / desaturated satellite-map base; accents crimson `#DC2626`, crisp white, amber. Crimson marks danger or the one critical spot, not every thumbnail. Realistic, dark, directional light; no clipart, cartoon, heavy glow or generic AI look. (Video scenes keep the section 0 moods.)
- **Composition:** reads in half a second on a phone; one dominant subject, at most three meaningful elements; no collages, tiny flags or complex charts; 1280 x 720, 16:9, under 2 MB; keep the bottom-right duration badge area clear.
- **Text:** 1-3 words, 4 max, uppercase bold sans-serif; no text is allowed; no BREAKING/SHOCKING; allegations bold but as questions or with the accuser named, never as flat fact (DIRECTOR-NOTES 71).
- **Three concepts per episode:** A map and chokepoint (accurate geography), B split / contradiction (only a real contrast), C close-up object of power (the real subject). Each with text, composition, subject, trigger, curiosity gap, a ready no-text image prompt plus the mandatory negatives, strengths/weaknesses; then title + thumbnail pairings, 1-10 scores (judgment, not a CTR forecast) and a recommended lead pair (not automatically A).
- **Integrity:** generated images are background plates only (generic scenes and objects); text, stamps and real free-licence photos of named people are composited afterwards (`studio/src/ThumbsEpNNN.tsx`). Never a generated face, a fabricated event, evidence, map, loss or quote.
- **Testing:** Test & compare with the three concepts; read CTR per traffic source together with impressions, view duration and retention. Never invent performance data.

## 5. Quick commands (run from `studio/`)
| | |
|---|---|
| Stage 0: date + next episode number | `python3 tools/next_ep.py` |
| all offline self-tests | `bash tools/test_all.sh` |
| script lint | `python3 tools/script_lint.py ../episodes/NNN-slug` |
| shot list vs narration | `python3 tools/director.py --narration ... --shotlist ... --ep NNN --strict` |
| pipeline self-test (fixture EP 000) | `python3 tools/stage.py stills 000` |
| preview | `npm run studio` |
