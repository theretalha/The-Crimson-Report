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
11. Authentic and balanced, not US-favouring. Verify facts, attribute allegations (once per chapter, note 71), never present unproven claims as fact, no sexual detail.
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
58. HOUSE STYLE: INVESTIGATIVE CINEMA (Dec 2, 2026, owner, permanent): every long-form script and every Short is 60% conversational investigative curiosity and 40% cinematic documentary storytelling, told by a calm, grounded, confident storyteller to an intelligent friend. Opening formula (physical scene -> unexpected event -> contradiction -> stakes -> central investigation) [order revised by 70: title promise first, scene after], stakes before statistics, scenes anchored in real time/place/actor/consequence (never invented), chapters that progress to a genuine next question, open loops about every 30-45 s where the story supports it (90 s hard floor), varied sentence shapes, natural bridges used once each, and every claim labelled at the right level (fact, official claim, independent report, estimate, unverified, analysis). TTS: Charon with the Investigative Cinema style box in TTS-TAGS.md. Full standard and audit: `.claude/skills/crimson-retention/SKILL.md`. "Do not make the narration louder. Make the story more interesting."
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

70. TITLE PROMISE IN SENTENCE ONE (Dec 10, 2026, owner, from the Dec 10 audit and Ask Studio; refines 58's opening formula, builds on 28 and 46): the first spoken sentence delivers what the title and thumbnail promise: the title's subject and its conflict or number, inside 5 s. The physical scene, anecdote and atmosphere come AFTER it (sentences 2-4), never before it. Then a concrete contrast or number before 0:25. Evidence: EP 009 opened "China's three biggest tech companies are reportedly moving billions of dollars away from Nvidia", then 95% -> zero, and kept 52.9% at 0:29 (AVD 2:58, 5.15% home-feed CTR); EP 008 opened on atmosphere ("One of the most powerful technology executives...") and turned to the relationship instead of the chips its title promised (AVD 0:28); EP 003 spent 10 s on a data-center scene before saying Nvidia (AVD 0:10). Side stories (personal details, background) wait until the title's question is on the table, or go in the title if they are the real hook. Same for Shorts: frame 0 states the claim the title makes. New opening order: title promise -> stakes/contrast -> physical scene -> contradiction -> central investigation.

71. ATTRIBUTE ONCE, THEN TELL IT STRAIGHT (Dec 10, 2026, owner, after the competitor study: Paper Billions, CEOzoned, The Money Timeline, Big Bet, EarlyMan; replaces "hedge every allegation in every line" in 11, 20, 58 and AGENTS.md section 2): narration sounds confident, not like a legal disclaimer.
- Each allegation (spy, affair, smuggling, bribe ...) is attributed ONCE per chapter, in the line where it first appears, by naming who claims it: "American intelligence believed she was working for Beijing", "The New York Times reported...". Prefer naming the accuser over the word "reportedly".
- After that, the chapter tells the story straight: no "reportedly" on every line, no stacked qualifiers ("Then the chips moved through Malaysia. For two years, nobody told him.").
- On screen: ONE source tag (`SRC:` + `HEDGE: ACCORDING TO REPORTS` / `UNCONFIRMED` / `ALLEGED`) at that first appearance, not a stamp on every scene.
- The one hard line: an unproven allegation about a real person or company is never stated as proven fact, in narration, titles, thumbnails, descriptions or Shorts ("she was a Chinese spy" is out; "the woman US intelligence calls a spy" is in). Confirmed facts (admitted under oath, a conviction, an official filing) are said plainly. Bold wording is fine when it stays true.
- Voiced lines for people in the story use their real recorded or published words (soundbites, testimony, letters), never words we invent for a real person.
- Titles and thumbnails: bold, with the accuser or a question ("How a Woman US Intelligence Calls a Spy Got Inside Nvidia", "SPY?"). Never the allegation as a flat fact.
- Gates: `script_lint.py` and `director.py` check this through `tools/hedge.py`: R-HEDGE-LINE = an allegation's first appearance in a chapter has no attribution; R-HEDGE-SCREEN = that first appearance has no SRC/HEDGE in the shot list; R-HEDGE-FACT = a line states an allegation as fact ("was a spy", "is a traitor") without the attribution in the same line. Later lines of the chapter that carry the same allegation pass. Evidence that this costs no views: The Money Timeline attributes ("nobody has been charged") and its Jensen Huang video reached 1.1M.

72. TWO VOICES (Dec 10, 2026, owner, from the reference channels Big Bet, Paper Billions and CEOzoned): long-form and Shorts use a second voice, the Listener, next to the narrator (Charon).
- Script: a narration line that starts with `Q:` is the Listener. It voices the viewer's question or doubt in 12 words or fewer ("Q: Wait. The chips never left Malaysia?", "Q: So why not just copy a free download?"). The NEXT line is the narrator answering with a new fact. Never two Q lines in a row, never the first line of the episode (note 70), never across a chapter break.
- Rhythm: about one Q line every 45-90 s, placed where a "why" pivot or a doubt would go (EP 009's "why would the richest buyers walk away?" was its one mid-video retention spike). Never a recap ("Q: So what does that mean?" followed by a summary is banned; the Dec 10 audit showed recaps lose viewers).
- The Listener only asks. No allegation, no number, no fact in a Q line: facts and attributed allegations stay with the narrator (note 71).
- TTS: Google AI Studio two-speaker mode, Speaker 1 `Narrator` = Charon, Speaker 2 `Listener` = Puck (owner's pick, Dec 10, 2026), the same on every episode and Short. `soundbites.py tts NNN` writes the paste files in that format (narrator lines already grouped in paragraphs, so no manual regrouping) plus `tts/two-voice-setup.txt` with both style instructions. Still one WAV per chapter.
- Pipeline: `align_ep.py` strips `Q:` for alignment and marks those lines `voice: 'q'` in `src/data/epNNN-timing.json`; `mouth_env.py` keeps the analyst host's mouth shut on them (the host is the narrator, he listens). Scripts without `Q:` lines behave exactly as before.
- On screen: no caption. A Q line shows a question cue: the host listening, or a '?' tag on the line's first word (`qTag()` in `src/kit/voices.ts`). The shot list entry says so (`?` tag or host in SEE/PROP); `director.py` R-QCUE checks it.
- Gates: `script_lint.py` ERROR on a Q line over 12 words, with an allegation, not answered by a narrator line, or opening the episode; WARN on a number in a Q line, Q lines under 30 s apart, or a long-form script with no Q lines.

73. VISUAL CHANGE RHYTHM (Dec 10, 2026, owner, from the competitor study and Ask Studio on EP 009's retention): the picture changes much faster, above all in the first minute.
- Evidence: Crayon Capital's "NVIDIA Scandal Explained Like You're 5" (804K views) changes the whole picture about every 2 s in its first minute. EP 009 changed it fully only about every 23 s (smaller animated changes every 7 s) and lost half its viewers by 0:29. Measured by frame difference at 64x36 (`tools/rhythm.py measure`).
- Two kinds of change. A CUT is a full picture change: a new layout, a camera move onto a new subject, or a new technique view, with at least half the frame changing. A new scene that keeps the same layout with one more tag is NOT a cut (EP 009 had 99 scenes, a median of 5 s each, but they looked alike). A BEAT is smaller motion: a prop drawing on, a number counting, a map highlight, a zoom.
- Targets. 0:00-1:00: a CUT at least every 6 s (aim for 4-6 s) and a BEAT at least every 3 s (aim for 2-3 s). After 1:00: a CUT at least every 12 s (aim for 8-12 s) and a BEAT at least every 5 s (aim for 3-5 s). Add a pattern break (map jump, photo card, quote, host) every 45-60 s at each pivot. Shorts follow the first-minute targets for their whole length.
- The pace never fights the four mood colours (54), no full-screen footage (63), no captions (48) or crimson accent rules: cuts come from layout, camera and scale changes (canvas pans, map jumps, close-ups of the prop, split screens, photo cards), not from flashing or random stock.
- Shot list (Stage 1): an entry whose SEE starts with `CUT:` is a cut at the entry start; `cut@<s>` in TIMING adds a cut inside the line; every TIMING `word@time` and every entry start is a beat. `HOLD: <reason>` allows a deliberate longer hold (a soundbite, a revelation pause), and should stay rare.
- Gates, EP 010 on (older episodes are shipped and unchanged): `director.py` R-RHYTHM fails a shot-list gap longer than the limits and prints the average rhythm. `stage.py stills` renders the first 60 s at quarter size (`rhythm.py preview NNN`) and fails if the measured first minute is slower than the targets. `stage.py ship` prints the measured rhythm of the whole video.

74. FULL-FRAME DESIGN, MOTION SHARE AND DENSITY (Dec 10, 2026, owner, after the EP 010 stills: "modify this to achieve best results"): the EP 010 stills passed every gate but were about 81% static props on a flat card. The earlier rules were floors that a build could satisfy with the minimum. From EP 010 on:
- Motion share. Camera-driven technique scenes (infinite canvas, map flyover, parallax 2.5D, and any new camera-move technique) fill at least 40% of the runtime (aim 50%), not just 3-4 chapters. Every chapter has one; no stretch of more than 45 s without one. The 3-4 chapter quota (62) stays as the minimum. `stage.py check` fails below 40% or on a 45 s gap. Where the narration is a list of facts, build it as one canvas or map journey (one camera, many stops) instead of many separate pop-in scenes.
- Fill the frame. The four mood colours (54) ARE the background and every picture is drawn straight onto them. No cream paper card, sheet or panel behind a scene's drawings (EP 010's `ep010.sheet` is retired and must not be copied). A framed card is only for a real photo, a quote, a document or a chart that is itself the subject. Dark text and ink strokes are not used on the moods; props use the cream/crimson/white palette that reads on navy, forest, plum and slate.
- Density. Every scene has a hero that fills about a third of the frame or more (scale props to 1.0-1.4), plus supporting objects, tags and numbers, so no frame is a small icon in an empty field. Add ambient layers (parallax depth, grid, drifting particles, a map under the props) before adding more text.
- A cut is a real change of picture or camera subject; do not satisfy the rhythm gate (73) with camera pulses alone. Use pulses only as beats between real cuts.
- Never design to pass a gate. If a gate and the picture disagree, fix the picture and tell the owner; do not add a workaround that makes the frame worse (the cream sheets were exactly that).

75. PAPER BILLIONS UPGRADE, PART 1 (Dec 11, 2026, owner, after reviewing three Paper Billions videos; `channel/style-upgrade-2026-12-11.md`):
- CAPTIONS ON (replaces 48 and the no-captions lines in 52-54/73): from EP 011, every long-form scene and every Short burns in short white subtitle lines at the bottom (one sentence or half a sentence at a time, timed to the words, thin dark shadow, inside the safe margin); `captions: true`. The SRT still goes to YouTube. EP 010 and earlier stay as they are.
- DRAMATIZED DIALOGUE ALLOWED, WITH LIMITS: a character playing a real person may speak a short line that only restates an action the sources report (a reported purchase request, a reported meeting, a reported phone call). Rules: one `DRAMATIZATION` tag the first time dramatized lines appear in the video, plus one line in the description; the line never adds a fact, number, motive, admission, confession, threat or wrongdoing that the sources do not report; it is never shown in quote marks or as a quote card; real quotes stay real quotes (soundbites or quote cards with the source).
- ALLEGATIONS STAY ATTRIBUTED (71 is unchanged): titles, thumbnails and narration never state an unproven allegation about a real person as fact. Bold forms that keep the accuser in or a question mark are used instead ("The Woman US Intelligence Calls a Spy", "SPY?"). Reason: defamation risk to the channel and YouTube's misleading-metadata policy; the competitor study showed hedged titles still reach 1M+ (The Money Timeline).

76. PAPER BILLIONS UPGRADE, PART 2: ACTED CARTOON STYLE (Dec 11, 2026, owner; from EP 011; review of three Paper Billions videos, 1.2M-3.3M views each, in `channel/style-upgrade-2026-12-11.md`). Our EP 010 was accurate and smooth but read as an explainer: icons and charts on navy boards, nobody acting, a cut every ~12 s after minute one. Paper Billions changes the picture every 3-4 s and almost every frame is a cartoon character acting in a lit room.
- A. CARICATURES AFTER THE PHOTO (amends 24): a named person's real photo card once at the introduction, then a trait-based cartoon caricature acts them (`caricature: '<full name>'` on the item; R-REALPIC checks the order). No generated faces; the caricature is drawn in code.
- B. RHYTHM, WHOLE VIDEO (replaces 73's after-1:00 limits for EP 011 on): a CUT at least every 5 s and a BEAT at least every 3 s from 0:00 to the end. A cut is a new room, a new camera angle on a new subject (face close-up, top-down table, over the shoulder) or a new metaphor; a beat is a face reaction, an object moving, a push-in. `HOLD:` stays for soundbites.
- C. HANDWRITTEN LINE CARD (exception to 68): a black frame with one handwritten line in white (the hook or the turn of the story, 3-8 words, written on as the narrator says it) opens the video and returns as a pattern break every 2-3 minutes. Never a chapter name, never more than one line.
- D. ACTED SCENES ~60% (floor 50%; amends 74): reusable 2D cast drawn in code (round heads, hair, outfits, skin tones; expressions neutral, worried, smug, shocked, tired; sweat drop, blink, talking mouth; arm poses point, hold, slide across a table, hands on head, handshake) acting in reusable sets with lamp-light cones, a vignette and the four mood colours as the base light (office at night, boardroom, restaurant, server room, warehouse, trading floor, factory, government desk with a skyline window, top-down table). Scenes set `acted: true`. Acted scenes with camera moves count toward the 74 motion share.
- E. ONE METAPHOR PER BIG NUMBER: every headline number gets a visual metaphor drawn as a custom prop (a lifeboat tied to a ship with the dollar figure, a stopwatch beside a wilting leaf), not only a counter.
- F. CHARTS AND MAPS ~20%: only where a number or a place needs them, drawn in the same cartoon line style; `stage.py check` fails above 30%.
- G. THUMBNAILS: the lead concept is one huge emotional face (40-60% of the frame) + one glowing story object + a real number or a short clash (EP 010 set 3). Chibi rules of 66 still apply.
- I. OBJECTS CARRY TEXT (owner, Dec 11, 2026, after the EP 010 test scene): every object on screen that could hold writing shows a few readable words tied to the story, never a blank: papers and files (a label like `CUDA CODE`, a sticky note `REWRITE?`), invoices and receipts (line items and a total), laptop lids (stickers), screens (code, a chat, a dashboard), mugs, wall notes (`TO DO: move to Huawei?`), boxes, signs, folders. The words are illustrative dressing that matches the narration (never a fake real document, a real logo, a forged signature or a number that is not in fact-check.md), short enough to read in under a second, in the cartoon fonts (mono, hand, head).
- H. GATES (EP 011 on): director.py R-RHYTHM uses the 5 s / 3 s limits for the whole shot list; stage.py check fails acted share < 50%, chart share > 30% and any scene without captions; R-REALPIC fails a caricature before its photo card.
- Unchanged: 71 (allegations attributed, never stated as fact, titles included), 63 (no full-screen stock), the four mood colours as base light, no AI images inside the video.

77. ONE NUMBER, ONE QUESTION AT A TIME (Dec 11, 2026, owner forwarded an outside review of EP 010): (a) the first 20 s carry ONE number, the strongest; the others wait until a scene needs them. (b) Never stack open questions: plant one, give it room, then plant the next (a Listener Q line counts as a question). (c) Right after a big number, one line says what it does to a person, a company or a country, before the story moves on (sharpens 'stakes before statistics'). (d) Every chapter has at least one acted human scene of someone doing the work the chapter is about (engineer porting code, a team on a training run). The same review suggested not copying the cartoon look; the owner chose the acted style in 76, so 76 stands.
