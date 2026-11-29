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
