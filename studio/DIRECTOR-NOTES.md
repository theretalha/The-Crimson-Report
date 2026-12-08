# Director notes (the owner's recommendations, saved as they arrive)

Every session (cloud or laptop) reads this before building or changing a scene. Add new notes at the bottom with the date.
Same list is also saved in Claude memory (feedback notes for this repo).

## Scene density and hierarchy (Nov 25, 2026, from reviewing EP 003 screenshots)
1. Scenes were too minimal: a huge number alone on screen ($4.8B), a bare timeline with dates, date-only scenes with no objects.
   - Never show a number or date alone for long. Pair it with the objects it belongs to and a small context label.
   - Dates go on a slim timeline ribbon, not a full-screen card, and not every time.
2. Show how the parts connect. When the story moves from a person to her company, her husband, who introduced whom, where the money went:
   build ONE connected structure (people -> companies -> products -> money) with typed links
   (married to, introduced, owns, supplies chips, funded by) that grows as each part is spoken.
   Keep the same entity in the same place across scenes. Give it a clear hierarchy (who is above, who is under).
3. Elements appear on the word that names them and stay until the scene ends (word-timed).
4. Do not cram: about 3-4 elements at once, about 40% empty space, one hero element.
5. BUG seen: timeline labels were clipped at the screen edges ("MAR 2023" on the left, "+8 MONTHS / Her name removed" on the right). Keep all text inside the safe margins.

## Visuals (earlier)
6. Realism: the graph was a plain line, buildings and chips looked fake. Use real photos, real data, proper charts.
7. 2D is fine (3D not needed) but must look professionally designed: draw-on strokes, depth, print shadow, masked type, easing with overshoot.
8. "Spicy": punchy reveals (slams, counters, stamps, shake). Facts found after recording go in as on-screen callouts.
9. Use the Remotion kit effects (E:\Remotion) as the pattern, but do not fill the whole screen.

## No AI-image shortcut (Nov 25, 2026)
9b. Do NOT replace designed animation with AI (Flux) images. An earlier session in the owner's own repo filled the video with Flux stills instead of doing the animation work.
    Flux is optional and rare: hero moments only (max 1-2 per minute, 4-5 s each, never back-to-back), always with motion and an "illustrative" label.
    Animation, real photos and real data come first. Do not ask for the owner's Cloudflare token unless they ask for Flux.

## Show the action, not the words (Nov 25, 2026)
9c. When the narration describes an everyday physical action, ANIMATE THE ACTION. Do not write it as text boxes.
    Example (EP 003, "NORMAL LOGIC"): "you buy chips, you open them, you plug them in" must show a parcel arriving, a hand/lid opening it, the chip lifted out and plugged into a server, a light turning on. It was shown as the words BUY -> OPEN. Wrong.
    Rule: for every scene ask "what would a person SEE doing this in real life?" and draw that sequence in steps (object -> action -> result), one step per narrated phrase.
    Words are only small labels beside the drawing. Obvious things must look obvious. Before finishing a scene, check it with a viewer who has not read the script: could they tell what is happening without the caption?
    Self-check for every scene: if it is only text, boxes and an arrow, redraw it as the real-world scene.

## Content and voice
10. Keep the approved Google TTS narration. Do not re-record.
11. Authentic and balanced, not US-favouring. Verify facts, hedge allegations, never present unproven claims as fact, no sexual detail.
12. Reference videos (Dhruv Rathee, ScalableBuddy) are style and structure references only. Never copy their sounds, wording or look.

## Audio
13. Sound effects must attract the audience and be audible on phone speakers.
14. No constant hum, fan or machine noise: bed must be evolving, quiet, never static or rhythmic.
15. No risers (rising whoosh/sweep builds) before hits: owner found them irritating when repeated (heard from 18 s on). Keep clean impacts only.

## Workflow
16. Cloud studio builds and renders. Laptop fetches assets the cloud cannot (see ASSETS-TODO.md). Do not publish two competing Nvidia videos.
17. TTS expression (Nov 26, 2026, Crimson Forecast only; Curious Lines keeps its own rules until the owner says otherwise): in narration scripts use the Google AI Studio tags listed in TTS-TAGS.md (e.g. <short pause>, <long pause>, <breath>) instead of dots or punctuation tricks. Use sparingly and keep the calm documentary tone.
18. RENDER BUDGET (Nov 26, 2026): a full render takes ~35 min and the owner must upload on time. NEVER re-render the whole video for each small change.
    - Batch ALL visual changes first, check them with stills (tools/probe.ts + director.py --strict + contact sheets), then render ONCE.
    - Audio-only changes (SFX, mix, loudness) never need a video render: remix, master, re-mux (about 2 minutes).
    - Use `python3 tools/render_segments.py`: it renders per chapter and caches; a data-only change re-renders only the touched chapters. Use --force after editing prop code.
    - Do not start a render without telling the owner why it is needed and how long it will take; ask for all pending feedback first.

## Workflow upgrades (Nov 27, 2026, owner instruction)
19. NO LAZY PROP REUSE ("kaam chori"): never force a scene into crates / server racks / building / generic cards when that object is not in the narration line. A new physical thing gets a NEW custom prop (studio/src/props/custom/epNNN/) with draw-on strokes, depth, overshoot and sound events. director.py --strict flags violations.
20. Scripts must hold attention: humanizer skill + retention rules (open loop every 60-90 s, every line a drawable physical action, 8-15 word spoken sentences, contractions, <short pause>/<long pause> tags, hedge + source on screen for every allegation). `tools/script_lint.py` checks it.
21. Assets: `tools/fetch_assets.py` (run on the laptop) reads the todo tables and downloads free-licence Wikimedia Commons / Pexels material into `public/assets/epNNN/`, with placeholders so renders never fail.
22. Pipeline: `EP <num>: <topic>` (stage 1, stop for manual TTS) -> `audio ready` (stage 2) -> `render` (stage 3: custom props, gates, keyframe stills, STOP for approval before any full render). See AGENTS.md.
23. EP 003 and Curio are frozen: do not edit episodes/003-*, src/data/ep003*, src/stickman/.

## Real picture first (Nov 27, 2026, owner instruction)
24. REAL PICTURE FIRST FOR PEOPLE. Every PERSON the narration names is shown with a REAL free-licence photo
    (tools/fetch_assets.py: Wikimedia Commons, official public-domain government portraits) as a photo card with a name tape and the credit line.
    For now this rule covers people only (owner, Nov 27, 2026): places, buildings, vehicles and objects stay drawn (custom props) as before.
    The "ILLUSTRATION" silhouette (no face) is ONLY a suspense device: the narration describes a person before saying the name. The real photo
    appears on the line that speaks the name. Never label a named, findable person ILLUSTRATION. Generic groups ("analysts", "a defense contractor")
    get a silhouette with a plain role, not the word ILLUSTRATION.
    Stage 1 assets-todo.md must list a photo for EVERY named person in the script. director.py --strict enforces it (R-REALPIC).

## No risers, ever (Nov 28, 2026, owner instruction)
25. Remove riser SFX now and in every future episode. Banned: risers, rising whooshes, upward sweeps or any build before a hit.
    riser() is deleted from tools/sfx_kit.py, the whoosh only plays its falling and wide variants, mix_audio.py has no riser branch,
    and props may not declare 'riser' (registry.ts throws, stage.py check fails). Hits land clean: drop-out, then impact or braam.

## Channel audit lessons (Nov 29, 2026, YouTube Studio data + Ask Studio audit, first 5 uploads)
Data (28 days): 1,007 impressions, 72 views, CTR 0.89% (Nvidia long-form: 0 clicks from 330 suggested impressions),
51% of views from Search (top query "the economist cover 2027"), Shorts stayed-to-watch 0-36%, 1 returning viewer, 0 subscribers.
Devices: 50% mobile, 35% computer, 14% TV but TV = 59% of watch time. Retention curves, countries and swipe graphs are still locked (too few views).
26. PACKAGING IS THE BOTTLENECK. A thumbnail shows ONE concrete object that is the story (chip, dossier stamp, magnet, tanker),
    2-4 big words in ONE line (phones are half the audience), crimson and cream, high-contrast face if a person is shown.
    Title and thumbnail tell the same story; never make a geopolitics story look like an HR/layoff story ("FIRED. REHIRED.").
    Ship 3 thumbnail+title pairs per video and run YouTube "Test & compare".
27. SEARCH PHRASE IN THE TITLE. Search brings half our views: the title's first 40 characters carry the phrase people type
    (for example "rare earth", "China", "export controls", "Nvidia chips"). Curiosity comes after the phrase, never instead of it.
28. THE PARADOX IN THE FIRST SENTENCE. Long-form: line 1 states the contradiction or the stakes (inside 5 s); no slow atmosphere,
    no logo, no scene-setting first. The first open loop is planted on line 1 or 2. Shorts: frame 0 shows the conflict and
    its on-screen text, the claim is the first words; no intro pause, no logo, no ambience. Target stayed-to-watch above 60%.
29. NO BARE FLASHES. Between scenes the dark grid backdrop always stays under the cut, with a soft whoosh or paper sound on the
    change; never a blank white or grey frame (seen at 8:10 in the Nvidia video).
30. NUMBERS AND COMPARISONS NEED A PICTURE. A line with a percentage, a price or two sides being compared gets a chart, a split
    screen or an animated pull-quote of that number; long stretches of static paper cards are banned (seen at 7:29-7:50).
31. ONE TOPIC CLUSTER FIRST. The next 4-6 episodes stay in "tech war and supply chains" (chips, rare earths, export controls,
    AI hardware) so a viewer of one video has a reason to watch the next. End screens link inside the cluster.
32. These YouTube-audit rules (26-31) apply to EVERY future episode from Stage 0 to packaging (owner, Nov 29, 2026).
    Thumbnail style the owner likes: a person's real photo in high-contrast black and white with a SMALL crimson
    documentary bar over the eyes only (about the width of the glasses, not the forehead); reference
    `studio/src/ThumbsRepack.tsx` RepackR1. The Nvidia repackage itself is not uploaded; it is a reference only.

## Viewer-experience advice (Nov 29, 2026, owner relayed YouTube Studio AI advice; apply to every future episode)
These are editing and storytelling rules for retention. They do not change discovery, so they sit beside 26-32, not above them.
33. SFX NEVER IRRITATE. SFX sit 18-24 dB under the narration (voice peaks -1 to -3 dB). If a hit startles on headphones it is too loud.
    Low-pass whooshes and paper shuffles at 8-10 kHz (soft tape/dossier feel); no piercing digital hits or shutter clicks.
34. SFX PUNCTUATE, NEVER DECORATE. A sound only on a meaningful change: a stamp, a key document reveal, a map zoom.
    Routine text slides and soft transitions stay silent (note 29's soft change sound is the only exception).
35. NEVER THE SAME SOUND TWICE IN A ROW. Keep 4-5 variations of every foley kind (whoosh, paper, tick, slam ...) and rotate them.
36. CONFLICT AND MOTIVE, NOT TIMELINE. Frame events as a dilemma with an adversary ("Washington gave Nvidia an impossible
    ultimatum ...") instead of "regulations were enacted in October". Still balanced and hedged (AGENTS.md section 0).
37. OPEN LOOP BEFORE EVERY DENSE SECTION. Before background or analysis, pose a question only answered later
    ("to understand why the shipment was flagged, look at a meeting nine months earlier"). Recorded in retention-map.md.
38. PERSONAL STAKES. Say what a person or company stood to lose: market cap, a job, a power struggle, prison under export law.
39. 4-6 SECOND RULE. The screen is never fully static for more than 5 s: slow push, highlight pan, split screen, a new element.
40. CHECKPOINTS AT ~3:00 AND ~6:00. A 5 s animated dossier tracker ("PIECE 1 OF 3: THE CARGO") resets attention and shows progress.
41. ON-SCREEN QUESTION BEFORE A REVEAL. Show a binary or multiple-choice prompt ("LOOPHOLE OR STATE OPERATION?") before the
    evidence, so the viewer forms an opinion first. Both options must be fair (balanced rule).
42. REDACTION REVEALS. Never show a whole article or document at once: black out or blur ~90% and move a highlighter or
    magnifier box over the one sentence being read. Never invent document text (show a real quote, hedged, with source).
43. ROUTE ANIMATION FOR SUPPLY CHAINS. Smuggling, shipping and embargo bypasses get animated dotted route lines on a dark
    textured map with a moving container/ship, not just company logos.
44. SPLIT DATA COMPARISONS. Specs and money get high-contrast side-by-side panels: big numerals, crimson vs slate.

## Soundbites: real voices (Nov 30, 2026, owner instruction, from the reference "Which Country Gets Hurt Most If the AI Bubble Pops")
45. SOUNDBITES. When a real person said the line, let them say it: 3-8 s clips of their own voice, about one every 60-90 s,
    6-10 per episode (max 10), never back to back. The narrator sets it up ("Here's how the Treasury Secretary put it") and may
    name the speaker right after (a small reveal). Subtitles always show the EXACT words (official transcript; for another language
    an official translation, never ours). Give each side of an argument its own voice (balance rule).
    LICENCE: public domain or free licence only: US government video (White House, Treasury, State, Pentagon/DVIDS, Federal
    Reserve, NASA), Wikimedia Commons, Kremlin.ru (CC BY 4.0), archive.org PD. NEVER a TV network or a channel's YouTube upload
    (CNN, NBC, CNBC, Reuters, Bloomberg ...): Content ID claims. A CEO on a network interview stays a photo + quote card.
    How: `[SOUNDBITE id]` line in narration-tts.txt + a Soundbites table in assets-todo.md (format: tools/soundbites.py header).
    `soundbites.py fetch` trims the clip, align_ep.py opens the gap and drops the clip voice in at the narrator's loudness (the mix
    ducks under it), `withSoundbites()` (src/data/soundbites.ts) shows it in the framed `soundbite` prop. Gate: director R-SOUNDBITE.

## Second channel audit (Dec 1, 2026, YouTube Studio data: 1,029 impressions, 77 views, 0 subs, CTR 0.9%, AVD 0:07 of 11:04, Shorts stayed-to-watch 31.6%)
The owner had EP 004 rebuilt from scratch on these rules. They come on top of 26-45.
46. THE TWIST IN THE FIRST 5 SECONDS. Viewers left at 0:07. Line 1 is the biggest twist or the viewer's stake in ONE sentence,
    in the present tense. No anecdote, place or year before it. The anecdote comes after the twist as proof. Line 2 plants the
    open loop. By 0:15 the viewer must know the topic, the stake and the question.
47. VOICE CADENCE IS NEVER FLAT. In every 5 sentences at least one is 5 words or fewer. Never 3 sentences in a row of similar
    length (within 3 words). A `<long pause>` goes right before every reveal or key number; a short punch line follows it.
    The style box asks Charon to vary pace and lift on questions, not to read every line with the same falling tone.
48. NO BURNT-IN BOTTOM CAPTIONS ON LONG-FORM. Top headers plus word-by-word captions compete for the eye. Long-form uses the
    SRT on YouTube for captions; the screen keeps only small labels beside the drawing. No exceptions (owner, Dec 2, 2026): new episodes and
    their Shorts get NO burnt-in captions or karaoke subtitles of any kind (`captions: false` on every scene, Shorts included);
    soundbites show only the name tape and source tag. Upload the SRT/subtitle track to YouTube instead.
49. THUMBNAIL = ONE RECOGNIZABLE SUBJECT. A real face (rule 32 style: black and white with a small crimson eyes bar) or an
    object a stranger names in one second (a car, a missile, a phone). An abstract prop (grey magnet, boxes, rings) is
    not enough. 2-3 words that open a question the title does not answer. One visual style per channel: the 2D dossier look.

## Backgrounds and stock material (Dec 1, 2026, owner: the old radar/strata backgrounds looked empty; use Pixabay properly)
50. DOSSIER BACKDROP (`backdrop: 'dossier'`, components/Backdrops.tsx) is the default from EP 004: mood colour with a key light, paper grain, halftone corner, registration marks, dust, vignette. Key scenes (opening, mining, ports and shipments, maps, danger beats; never more than about a fifth of the video) carry a graded Pixabay loop behind a dark wash (`footage: 'globe-asia'`). Stock footage is ALWAYS graded into black / crimson / ash (tools/pixabay_backdrops.py), never shown in its own colours.
51. REAL STOCK PHOTOS as framed cards (black-and-white newsprint look) only for places or things the narration names (Capitol, Pentagon, Beijing, Tokyo, a mine, a ship), labelled with what they are ("STOCK PHOTO", "illustrative, not a specific site" in the source line). Never a stock photo standing in for a specific real site or person (a person always gets their own real photo, note 24). Pixabay's API gives photos, illustrations, vectors and videos only; music, sound effects, 3D models and GIFs are website downloads the owner does by hand.
52. NO RED BACKGROUNDS (Dec 2, 2026, owner): never use `mood: 'danger'` (red wall) in a new episode, and no cream `facts` scenes either. Every scene is `mood: 'context'`, the dark dossier of EP 005; crimson stays an accent only (tags, stamps, strokes, chart lines). The look comes from motion design (animated props and simulations, EP 005 reference), not from background colour changes, and never from burnt-in captions (rule 48). EP 004's existing scenes are not touched.
53. MATCH CUT (Dec 2, 2026): to cut between two scenes through the same or a similar prop, give the incoming item `matchFrom: {x, y, s, r}` = the transform the previous scene's prop ended on (and optional `matchDur` frames, default 14). It is on screen from frame 0, already fully drawn, holds there, then glides into its own x/y/s/r on its `at` word (soft whoosh, never a riser). Use it for the same object changing scale or place (tanker -> forty tankers) or a shape rhyme (barrel -> wafer); not on every cut. Demo: `npx remotion still src/index.ts Example-MatchCut out/mc.png --frame=146`.
54. DEFAULT LOOK (Dec 2, 2026, owner; replaces 52, a default not a law): new episodes start from four background colours, `mood: 'navy' | 'forest' | 'plum' | 'slate'` (theme.ts `NEW_MOODS`; `moodForChapter(i)` rotates one per chapter). Avoid a plain near-black wall and a full red or cream wall; crimson stays the accent. Another tint or a graded footage backdrop is fine when a scene really needs it (a night port, a warning beat): say why in the shot list NOTE. Old `context`/`danger`/`facts` moods stay defined so EP 003-006 still render. Style reference: Vox, Johnny Harris, MagnatesMedia, Fern explainers. No burnt-in captions (48).
55. MOTION TOOLBOX (Dec 2, 2026): pick the technique the narration line needs; none is mandatory and they can be mixed or held for a whole chapter. Demos: `Example-Showcase`, `Example-Explainer30`, `Example-MatchCut30`.
   - 2.5D parallax (`kit/effects/camera/Parallax25D`): one place or object shown with depth (a port, a city, a plant). 
   - Animated map (`WorldMap` + `RouteLine` + `MapPin`): where something happens; zoom in, then draw the route, then drop the pin. Hedge allegations on screen.
   - Infinite canvas (`CrimsonInfiniteBoard`, optional `bg`): a chain of 3+ linked things (mine to plant to factory); the camera travels, strings connect on the narrated word.
   - Match cut (`matchFrom`, note 53): the same or a rhyming object carries across a cut. Use it for a few key transitions, not every cut.
   - String board / compare panels / kinetic numbers / calendar / stamp: people and money links, before-after numbers, deadlines, verdicts.
   - Draw-on, pop-in with overshoot and an idle bob on every prop (AGENTS.md rule 1) stay the base layer.
   Guidance, not enforcement: vary the technique every 2-3 scenes, keep the screen alive (note 39), never use a technique just to use it. Breaking a default is fine when the line is better served; add a one-line NOTE in the shot list.
56. SFX SET (default): foley is quiet and rare (notes 33-35). Common kinds: `whoosh` (a prop or camera slides, match-cut glide), `tick`/`ping` (a label, number or pin lands), `paper` (card, document or board item arrives), `stamp`/`slam` (verdict, key reveal), `marker` (a string or route draws on), `shutter` (a photo appears), `keys` (a typed document), `impact`/`braam` (one big reveal per chapter at most), `glitch` (tech or hacked beats). Never `riser`. Rotate 4-5 variations per kind. New kinds go in `tools/sfx_kit.py`.
57. NO CHAPTER SOUND (Dec 2, 2026, owner: the chapter braam is irritating, remove it for all future videos): a new chapter gets no sound at all. No braam, no thump, no silence dip, no bed swell. `stage.py` calls `mix_audio.py --chapter-cue none`. The bare script keeps `braam` as its default only so EP 003 renders the same; `soft` (a quiet thump) exists but is not used. The cold-open hit and `fx` reveals (impact) are unchanged.
58. HOUSE STYLE: INVESTIGATIVE CINEMA (Dec 2, 2026, owner, permanent): every long-form script and every Short is 60% conversational investigative curiosity and 40% cinematic documentary storytelling, told by a calm, grounded, confident storyteller to an intelligent friend. Opening formula (physical scene -> unexpected event -> contradiction -> stakes -> central investigation), stakes before statistics, scenes anchored in real time/place/actor/consequence (never invented), chapters that progress to a genuine next question, open loops about every 30-45 s where the story supports it (90 s hard floor), varied sentence shapes, natural bridges used once each, and every claim labelled at the right level (fact, official claim, independent report, estimate, unverified, analysis). TTS: Charon with the Investigative Cinema style box in TTS-TAGS.md. Full standard and audit: `.claude/skills/crimson-retention/SKILL.md`. "Do not make the narration louder. Make the story more interesting."
59. YOUTUBE SEO (Dec 2, 2026, owner): every long-form video and every Short gets its metadata from the `crimson-youtube-seo` skill. Official YouTube rules (Help Center): title max 100 characters, description max 5,000, title/thumbnail/description matter more than tags, tags mainly for common misspellings, up to 3 description hashtags show by the title and more than 60 hashtags are all ignored, chapters start at 00:00 with at least 3 entries of 10 s or more. Channel defaults: search phrase in the first 40 title characters (27), the first ~150 description characters carry the phrase and the stake, 3 hashtags on long-form and 2-3 on Shorts, 5-15 tags with misspellings, keyword file names (`warren-buffett-worst-deal-dexter-shoe.mp4`) for the upload copies in `studio/out/epNNN/upload/`.

60. FLEXIBLE PROPS (Dec 3, 2026, owner: do not be stingy with props): R-REUSE counts a prop's evidence words in the line itself AND in the previous 4 lines of the same chapter (`director.py` CARRY = 4), so the scanner, the mine or the bill can stay on screen while the narration says 'the machine', 'it' or 'these'. A shot-list entry may also carry `WHY: <one-line reason>` to put any prop on a line whose words do not cover it; the reason stays in the file for review. R-NOCUSTOM is unchanged (a line that names a physical thing still needs its custom prop) and so are R-REALPIC and the hedge rules. EP 003 (no item list) is unaffected. Self-test: `tools/test_director_rules.py`.

61. THUMBNAIL STRATEGY (Dec 3, 2026, owner, permanent): every episode's thumbnails come from the `crimson-thumbnail-strategy` skill (`.claude/skills/`, mirrored in `.agent/skills/`). Title + thumbnail synergy first: the title carries the facts and the search phrase (27), the thumbnail opens a curiosity gap and never repeats the title. Investigative Cinema look for thumbnails: charcoal / dark navy / black / desaturated satellite-map base, crimson `#DC2626` / white / amber accents, realistic and dark with directional light (this replaces the "crimson and cream" and "one 2D dossier style" parts of 26 and 49 for thumbnails only; video scenes keep 54). Text 1-3 words, 4 max, or none (replaces "2-4 words" in 26). Three concepts per episode: A map and chokepoint, B split / contradiction, C close-up object of power, each with a ready no-text image-generation prompt and mandatory negatives, pairings, 1-10 scores and a recommended lead pair, written to `packaging.md`. Generated images are background plates only; text, hedge stamps and real photos of named people (24, 32) are composited in `studio/src/ThumbsEpNNN.tsx`. Never a generated face, fabricated event, evidence, map or quote; allegations stay questions or hedged. Rules 26 (one concrete object, 3 pairs for Test & compare), 32 (real B&W face with a small crimson eyes bar, obituary exception) and 49 (one subject a stranger names in a second) still apply.
61. FLEXIBLE PROPS, SCENE LEVEL (Dec 3, 2026): the stage-3 gate (`stage.py check` / `stills`) follows the same flexible rule as the shot list. A scene's prop is allowed when its evidence words are in the scene's lines or the previous 4 lines of the chapter (`carry_text`), or when the scene carries a one-line `why` (exported with the cue; `Spec.why` in `src/data/epNNN.ts`). R-NOCUSTOM is also satisfied by a custom prop drawn in the previous 4 lines. The lexicon no longer treats element names (neodymium, dysprosium ...) as a demand for a magnet prop, 'rare earths' as a demand for a mine, or 'nanometers' as a demand for the tin-plasma prop.

62. MOTION DESIGN QUOTA (Dec 3, 2026, owner, permanent): every long-form episode uses the motion-design technique scenes (`template: 'component'`: infinite canvas, map flyover, parallax 2.5D; DIRECTOR-NOTES 53-55) in at least 3-4 chapters, and CHAPTER 1 (the first chapter after the cold open, or the cold open itself if it has a scene of its own) ALWAYS has one. If that is not heavy to render, use more (aim for one technique scene in every chapter that has a place, a route, a scale or a before/after). Plain compose scenes alone do not satisfy this. Build them in the first pass, never as a fix afterwards. The stage gate (`stage.py check`) prints the chapters that have one and fails below 3 chapters or when chapter 1 has none.

63. NO FULL-SCREEN VIDEO OR IMAGE BACKGROUNDS (Dec 3, 2026, owner; clarified Dec 7, 2026): the scene background is only the four mood colours with the dossier treatment (note 50 without footage). Pixabay/Pexels clips and stock photos are NOT banned: they may appear inside a framed card or as a half-screen overlay panel, tied to what the line names (a server hall when the line says data center), labelled `ILLUSTRATIVE` where it could be mistaken for the real event. Never full-frame behind a scene, never a looping backdrop, in long-form or Shorts; no `footage:` backdrop field. Real photos of named people stay as cards.

64. LONG-FORM SEO AT COMPLETION (Dec 4, 2026, owner, permanent): the moment a long-form video finishes rendering, its SEO is finished too, without being asked. `stage.py ship NNN` runs `python3 tools/finish_seo.py NNN --write` as its last step: it checks the YouTube limits and the channel rules (title <= 100 characters and 50-65 preferred, description <= 5,000, exactly 3 hashtags on the last line, chapters from the real render starting at 0:00, 5-15 tags of about 400-500 characters), writes the real chapter times into `youtube-metadata.md`, and builds `out/epNNN/upload/` with the video under a keyword file name (slug of the title, never `final_v2.mp4`), the SRT regenerated from the real word timing, the thumbnails from `out/epNNN/thumbs/`, and `upload-checklist.txt`. Then read `youtube-metadata.md` once against the finished video (title, first 150 description characters carrying the search phrase and the stake, hedges, sources, corrections) per the `crimson-youtube-seo` skill, fix every WARN worth fixing, and tell the owner the file names and what is left (thumbnails, Test & compare, linked Shorts). Shorts follow the same rule with their own keyword file names (`out/epNNN/shorts-upload/`).

65. DRAMATIC THUMBNAILS (Dec 4, 2026, owner): thumbnails are dramatic and emotional, not dry (skill `crimson-thumbnail-strategy` section 2b). Exaggerate scale, light and metaphor in the picture; never state a false fact (no invented event, number, meeting or quote), because accuracy beats CTR and misleading packaging is flagged. EP 004 packaging v3 is the reference.

66. CHIBI THUMBNAILS ALLOWED (Dec 5, 2026, owner): to compete with the home feed, thumbnails may use the bright 3D-chibi / cartoon caricature style (skill section 2e): generic trait-based characters, a shocked face, one story object, 2-4 huge words composited in the studio. Never a claim, never a real person in a made-up crime or event, accuracy of words and numbers still wins. Video scenes keep the 2D explainer look.

67. TTS STYLE BOX UPDATED (Dec 7, 2026, owner): the Investigative Cinema style box now also says "never sound like a news anchor or a sensational YouTube narrator", "move slightly faster through chronological explanations; slow down on revelations, contradictions and short statements", and "let important questions breathe" (merged from the EP 008 box, without its episode-specific contrasts). Text in `TTS-TAGS.md`; used from EP 009 on. EP 004/005 audio stays as recorded.

68. NO BIG SCENE TITLES (Dec 7, 2026, owner, permanent): new episodes and Shorts show no headline title on scenes (the two-line 'ACKNOWLEDGED. NOT DISCLOSED.' text crowded the screen). Every scene sets `titleSize: 'none'` (Frame.tsx; 'small' kicker exists but is not used unless the owner asks). Short stamps and tags inside the picture stay. Old episodes keep their titles (no re-render).

69. ANALYST HOST (Dec 7, 2026, owner: "we have to use character"): EP 009 is the first episode with the 2D analyst host (`src/host/AnalystHost.tsx`, scene `ep009.host`). He appears only where a person talking works better than a diagram (questions, caveats, the two readings, the close), never during numbers or maps, about 15-20% of runtime. The screen behind him always shows the line's own prop or a short text card; the wall takes the chapter mood. Lip-sync comes from the voice WAV (`tools/mouth_env.py NNN` -> `src/data/epNNN-mouth.json`). Camera framings: wide, push, close (host + whole screen), punch (CU, the screen leaves the frame), pan-screen, pull-out. Real photos of named people go on the corkboard only when the episode has them. Stays episode-scoped until the owner finalizes it for every episode.
