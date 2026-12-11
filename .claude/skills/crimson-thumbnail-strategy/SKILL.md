---
name: crimson-thumbnail-strategy
description: |
  Design the thumbnails for a Crimson Forecast long-form episode: three genuinely different concepts (A map and chokepoint,
  B split / contradiction, C close-up object of power), each with thumbnail text, composition, curiosity gap, a ready-to-use
  image-generation prompt with negatives, scores and a recommended title + thumbnail pair for YouTube Test & compare.
  Use at Stage 1 when writing `packaging.md`, and whenever the owner asks for thumbnails, thumbnail text, thumbnail prompts,
  title/thumbnail pairs, or why a thumbnail's CTR is low. Titles, descriptions and tags come from `crimson-youtube-seo`;
  narration rules stay in `crimson-retention`.
license: MIT
---

# Crimson thumbnail strategy

The Crimson Forecast does not make thumbnails just to look cinematic. **A thumbnail is a visual question the right viewer feels compelled to answer.** The goal is qualified clicks from people who will watch the episode, never cheap clicks. Accuracy beats CTR.

Owner rule set: Dec 3, 2026 (DIRECTOR-NOTES 61). It builds on notes 26, 27, 32 and 49; where they differ, this skill wins.

## 0. Inputs (read before designing anything)
1. `episodes/NNN-slug/narration-tts.txt` (or the draft script), `research.md`, `fact-check.md`.
2. `youtube-metadata.md` title options (or write them with `crimson-youtube-seo` first; the pair is designed together).
3. The episode's real assets: named people's free-licence photos (`assets-todo.md`), maps, the custom props.
4. Sort every claim the thumbnail could touch into: **confirmed fact · official allegation · disputed claim · estimate/projection · analysis**. A thumbnail may only show the first as fact. The others appear as a question (`WHO DID IT?`), with a hedge stamp (`UNCONFIRMED`, `CLAIMED`), or not at all.

## 1. Core rule: title + thumbnail synergy
**The title carries the facts and the search phrase. The thumbnail opens the curiosity gap.** They never say the same thing twice.

| Title | Bad thumbnail text | Good thumbnail text |
|---|---|---|
| Hormuz Tankers Hit Mines: What It Means for Oil Prices | HORMUZ TANKERS HIT MINES | THE TRAP · WHO DID IT? · OIL SHOCK? · 5 SHIPS. ZERO PROOF. |

- No word of the thumbnail text may repeat a content word of the title (place, person, object, number) unless it changes its meaning (a `?` on a claim the title states neutrally). Check it word by word.
- The viewer should think: "I know what this is about, but I need to know what happens next."
- The gap must be real: the video answers it, ideally inside the first 60 seconds or by an open loop in `retention-map.md`. Never manufacture curiosity with a false claim, a fabricated event or misleading imagery.
- A strong CTR with weak early retention means the promise and the opening do not match. Fix the pair, not the viewer.

## 2. Visual identity: Investigative Cinema
Premium geopolitical documentary, investigative journalism: dark, atmospheric, realistic, dramatic but controlled light, editorial composition.

- **Base:** deep charcoal, dark navy, black, desaturated satellite-map tones.
- **Accents:** crimson `#DC2626` (or `#FF2A2A` on very dark plates), crisp white, amber yellow.
- **Crimson is meaning, not decoration:** danger, a chokepoint, a conflict zone, the one critical spot. Do not force it into every thumbnail; let the subject set the dominant colours (oil = amber/black, sea = navy, chips = cold steel).
- **Texture, subtle only:** satellite contours, a faint radar grid, haze, directional light, natural texture, a controlled vignette.
- **Banned:** clipart, cartoon looks, heavy glow or neon, lens-flare spam, the glossy "generic AI" look, stock-template collages.
- Consistency comes from the palette, the type, the lighting and the restraint, not from one fixed layout.

These colours are for thumbnails only. Video scenes keep the navy/forest/plum/slate moods and the 2D look (AGENTS.md section 0).


## 2b. Drama is wanted (owner, Dec 4, 2026; DIRECTOR-NOTES 65)
Thumbnails must not be dry. Go big and emotional: one huge subject, hard light, a strong visual metaphor, scale shock (a magnet bigger than the cars), a hand on a giant switch, a factory going dark, famous faces facing off (real photos, kept apart). Exaggeration belongs in the picture (scale, light, metaphor). A false FACT never does: no invented event, number, meeting or quote, because misleading packaging is flagged by YouTube and loses the viewer in the first 30 seconds (and accuracy beats CTR). Text may be 2 short lines (`ONE MAGNET. ONE WEEK.`) when each is true.


## 2c. What actually works on the feed (researched on YouTube, Dec 4, 2026; DIRECTOR-NOTES 65)
From the live home feed and Johnny Harris, MagnatesMedia, Vox, PolyMatter, Wendover: (1) a big, emotional face or one huge object takes 40-60% of the frame; (2) 2-3 words, huge, white with ONE yellow or red key word and a thick black outline; (3) bright, saturated colour, not a dim grey-blue plate; (4) a hand-drawn red circle or arrow on the one thing that matters; (5) a number or a clash (`$500K = $1,000,000`, `IT'S OVER`, `WHO DID IT?`, `THE $0 TRAP`); (6) a visual metaphor (a hand on a switch, a torn photo, pointing fingers). Cartoon/caricature thumbnails also work on the feed but stay banned here. Re-check the feed before designing a new episode's set.

## 2d. Small channels going viral (researched Dec 4, 2026, from the owner's subscriptions and search; DIRECTOR-NOTES 65)
Not the giants: channels with 177 to 42K subscribers whose videos got 30K to 770K views in days (Infamyra 177 subs: 73K; Big Bet 432 subs: 63K; Geography Stories 197 subs: 41K; The Money Timeline 9K subs: 70K; CEOzoned 42K subs: 773K).
**Topics:** they ride the ONE biggest live story and publish within days (Nvidia / Jensen Huang saga, Anthropic and OpenAI valuations, Buffett's death, chips and China), always through a person or a company and money, not broad geopolitics.
**Titles (pattern):** `They Faked Thousands of Servers to Sneak Nvidia Chips Into China` · `Why Nobody Can Break Nvidia's CUDA Monopoly` · `Why Apple Blacklisted Nvidia for 16 Years` · `Who Really Gets Paid in Anthropic's IPO?` · `How ARM Charges Apple and Nvidia Without Building Chips` · `The Official The Economist 2027 Cover Explained: Every Symbol, Every Warning`. So: a specific secret act or a paradox, "Who Really / Why Nobody Can / How X Without Y", a famous name, a number, 50-70 characters, no vague "impact of".
**Thumbnails (pattern):** one big emotional character (most use a 3D-caricature of the real person, wide eyes, sweat, shock; real serious photo also works: `IT'S BAD` over Xi) + ONE story object (a green chip with a `$0` tag, a cracked laptop, an ARM gate) + 2-4 huge words, white with one coloured key word: `THE $0 TRAP`, `ONE CRACK. -$476M`, `EVERY GIANT PAYS TAX`, `NVIDIA'S DIRTY RIVAL`, `YOU'RE LAST`, `LOSING FAITH?`, `ONLY 1 COMPANY CAN MAKE THIS`, `YOU'RE NEXT`; money numbers as text (`$500K = $1,000,000`, `$1.6T`, `$116 BILLION`); check-mark / cross grids; a tiny person vs a huge machine for scale. Cartoon characters stay banned here unless the owner changes the rule; use the real photo for emotion.

## 2e. Chibi / caricature style is allowed for the feed (owner, Dec 5, 2026; DIRECTOR-NOTES 66)
Our dark photographic plates cannot compete with the home-feed thumbnails, which are bright 3D-chibi / cartoon caricatures. So thumbnails may use that style: big head, oversized eyes, an exaggerated shocked or worried face, glossy saturated colours, one story object, 2-4 huge words (added in the studio, never generated). Rules that stay: caricatures are generic, trait-based characters (hair, suit, tie, the role), never a claim; no real person shown committing a crime or in a made-up event as if real; no sexual content; accuracy of the words and numbers still beats CTR. This replaces the "no cartoon" line in the mandatory negatives for chibi concepts. Video scenes keep the 2D explainer look. If the generator refuses a named real person, describe the character by traits only.

## 2f. Face + object + number (owner, Dec 11, 2026; DIRECTOR-NOTES 76)
From the Paper Billions review: the lead concept is one HUGE emotional face (40-60% of the frame: sweat, shock, a tight mouth), one glowing story object in the hand or on the table, a cinematic lit room behind, and a real number or a short clash as the text (`11M vs 5,200?`, `-$400B`). Small characters in a wide scene lose on the feed. The number comes from `fact-check.md`; a claimed or estimated figure gets `?` or `~`; allegations stay attributed or a question (71).

## 3. Composition (mobile first)
The idea must land in about **half a second on a phone** (half our audience is mobile; TV is most watch time, so it must also hold up large).
- **Three meaningful focal elements maximum, fewer is better.** Example: (1) background: satellite map of the Strait of Hormuz; (2) main subject: one oil tanker; (3) support: a crimson-marked chokepoint or the short text.
- One dominant subject, large and recognisable in one second (DIRECTOR-NOTES 49: something a stranger names instantly; an abstract prop is not enough).
- Clear foreground, midground, background; strong contrast and separation between subject and plate.
- No clutter, collages, tiny flags, complex charts, unneeded icons or decoration without a story job.
- Keep the **bottom-right ~20% x 15%** free of key detail (YouTube's duration badge sits there) and keep text out of the outer ~5%.
- Output: **1280 x 720, 16:9, JPG or PNG under 2 MB** (YouTube's custom-thumbnail limit). Check it at 168 x 94 px (phone suggested size) before approving.

## 4. Text
- **1-3 words ideal, 4 words absolute maximum.** No text is allowed and often wins when the image alone asks the question.
- Large, bold, clean sans-serif (the studio's display font `F.display` or a similar condensed grotesk), uppercase preferred, one line where possible, high contrast (white or amber on dark, crimson only for the one key word), proper spacing, a soft shadow rather than an outline glow.
- Triggers: contradiction, scale, secrecy, immediate threat, uncertainty, consequence, an unexpected turn. Examples: THE TRAP · WHO DID IT? · NO WAY OUT · OIL SHOCK · NOBODY SAW IT · 90 DAYS LEFT · THE REAL COST.
- No BREAKING / SHOCKING / UNBELIEVABLE / EXPOSED unless the story truly is that (it almost never is).
- Allegations can be bold but stay questions (SPY?) or name the accuser; never a flat fact about a real person (DIRECTOR-NOTES 71). A number on the thumbnail must be in `fact-check.md`; an estimate gets `~` or `?`.
- **Never repeat the title.**

## 5. The three mandatory concepts
Every episode gets three genuinely different concepts. If a concept type does not fit the story (no meaningful contrast, no geography), replace it with the closest honest alternative and say why in one line; never force a fake split or a decorative map.

**A: Map and chokepoint.** Dark satellite or topographic map of the exact place; one strategic spot highlighted in crimson; one recognisable supporting subject if it helps (a tanker in the lane); a strong sense of scale. Geography must be accurate: coastline shapes, relative positions and the real chokepoint. Check against a real map before approving.

**B: Split / contradiction.** A clean 50/50 or another clear contrast between two conditions that genuinely oppose each other in the story: cause vs consequence, official claim vs verified reality, political power vs economic impact, before vs after. Examples: tanker crisis vs oil price; leader vs market reaction; energy supply vs the US pump price.

**C: Close-up / object of power.** One dramatic tangible object, photographic close-up, dark background, strong directional light, almost nothing else: a naval mine, an oil barrel, a shipping container, a tanker bow, a pipeline valve, a currency note, a wafer. It must be the episode's real subject, not just something that looks dramatic.

**People.** A named person shown in a thumbnail is always their **real free-licence photo** (AGENTS.md section 1, note 24), composited in, never AI-generated. House treatment: high-contrast black and white with a small crimson documentary bar over the eyes for allegation stories (note 32); no bar for obituaries or neutral profiles (EP 006 exception). A person can be the supporting element of any concept.

## 6. Image-generation prompts
The image generator makes the **background plate only, with no typography.** Text, hedge stamps, crimson highlight rings and real photos of people are added afterwards in the studio (section 9) or an image editor. Never trust generated text.

What may be generated: generic, illustrative scenes and objects (a tanker of no specific name, a sea mine, a satellite-style coastline, a barrel, a valve). What may not: a specific real event as if photographed (a named ship burning, a strike that happened, a meeting), a real person's face, a real document, a real logo, or a map that changes real borders or coastlines. A plate that could be mistaken for news footage of a real incident is rejected.

Every prompt states, in this order:
1. **Format:** "16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution" (generate at 1920 x 1080 or larger, then downscale).
2. **Style:** "cinematic investigative documentary photograph, photographic realism, editorial composition, dark atmospheric, dramatic controlled directional light".
3. **Dominant subject** and its exact position and size (for example "one oil tanker, right third, bow toward camera, fills 45% of frame height").
4. **Foreground / midground / background**, each in one clause.
5. **Lighting, camera** (lens feel, angle, height) and **atmosphere** (haze, sea spray, night, dawn).
6. **Palette:** charcoal / navy / black base, the one accent and where it falls.
7. **Accuracy:** "geographically accurate coastline of <place>", "realistic hull proportions", "realistic naval mine design".
8. **Negative space:** where text goes ("empty dark sky in the upper-left 40% for text").

Mandatory negative prompt (append to every prompt; tools without a negative field get it as "Avoid: ..."):
`no text, no letters, no numbers, no gibberish typography, no logos, no watermarks, no fake headlines, no captions, no UI elements, no cartoon or illustration style, no distorted or melted ships, no distorted maps or coastlines, no distorted flags, no distorted faces, no malformed military equipment, no fabricated documents or evidence, no explosions or attacks that are not in the story, no oversaturated colours, no heavy glow`

Tool notes: the prompt is tool-agnostic (Imagen, GPT Image, Midjourney, Firefly, Flux). Add the tool's own aspect flag where it has one (`--ar 16:9`). Check the tool's commercial-use terms. Save the chosen plate as `studio/public/assets/epNNN/thumbs/plate-a.jpg` (b, c) and note the tool and prompt in `packaging.md`.

## 7. Required output: `episodes/NNN-slug/packaging.md`
Write it in this order (tables where they help; the prompts in fenced blocks so they copy cleanly).

**Claim sort:** a short table of the claims the thumbnails touch and their level (fact / allegation / disputed / estimate / analysis).

**For each concept A, B, C:**
1. Concept name.
2. Exact thumbnail text (1-3 words preferred, 4 max, or `(no text)`).
3. Composition: foreground · midground · background.
4. Dominant subject.
5. Emotional or psychological trigger.
6. Why it complements the title (what it adds that the title does not say).
7. The specific curiosity gap, and where in the video it is answered (timecode or line `L<n>`, or the open loop `L<n>` in `retention-map.md`).
8. Image-generation prompt (complete, ready to paste).
9. Negative prompt / exclusions (the mandatory list plus any episode-specific ones).
10. Strengths and weaknesses (one line each).

**Title + thumbnail pairing** (one per concept, plus the recommended one first): final title · thumbnail text · how they work together · what the title reveals · what the thumbnail deliberately leaves unresolved.

**Concept evaluation:** a 1-10 table per concept on instant readability, curiosity, subject clarity, emotional impact, title-thumbnail synergy, mobile visibility, factual credibility, plus the total. State under the table: "Scores are creative judgment, not a CTR prediction."

**Final recommendation:** the strongest concept as the lead pair and why, chosen from this story, its visual opportunity and its title. Do not default to A.

**Test plan:** which pairs go into Test & compare and what result would change the plan (section 10).

**Upload names:** `<keyword-stem>-thumb-a.jpg` / `-b` / `-c` (from `crimson-youtube-seo`).

Do not generate or render the actual thumbnail images unless the owner asks; the packaging file is the deliverable at Stage 1.

## 8. US audience
Write for intelligent American viewers who want to know how the world affects them. Where it is true and relevant, make the American stake visible: energy and pump prices, inflation, US consumers and businesses, supply chains, markets, the dollar, security, foreign policy. Show it through the subject (a gas-pump price, a container bound for Long Beach) when that helps comprehension. Never force a US flag, a dollar sign or a US politician into a thumbnail, and keep the balance rule: no thumbnail that takes a side the video does not.

## 9. Building the final image
1. Generate 4-8 plates per concept from the prompt; reject any with artefacts, wrong geography, text or a "real event" look.
2. Composite in the studio: `studio/src/ThumbsEpNNN.tsx` (pattern: `ThumbsEp006.tsx`, `ThumbsRepack.tsx`), compositions `Thumb-E<N>A/B/C` registered in `src/Root.tsx`, plate via `<Img src={staticFile('assets/epNNN/thumbs/plate-a.jpg')}>`, text in `F.display`, crimson ring/stamp as SVG, real photos from `assets/epNNN/photos/`. Never touch EP 003's `Thumbs.tsx` or `ThumbsRepack.tsx`.
3. Export: `npx remotion still src/index.ts Thumb-E<N>A out/epNNN/thumbs/thumb-A.png --scale=0.6667` (1920x1080 -> 1280x720). Convert to JPG if over 2 MB.
4. Review at full size and at 168 x 94 px, on dark and light YouTube themes.
5. Keep the photo credits and generator notes in `packaging.md`.

If no generator is used, the same three concepts are drawn in the studio's 2D style (the EP 006 route); the rules above still apply.

## 10. Testing and reading the data
Use YouTube Studio **Test & compare** with the three thumbnails (genuinely different concepts, not colour variants). If your Studio also offers title testing, test one variable at a time; otherwise keep the lead title fixed and change it by hand after a winner is chosen.

Look at: impressions, impressions CTR, Browse features vs Suggested videos vs Search, average view duration, watch time, audience retention (first 30 s especially), traffic sources.

| Pattern | Investigate first |
|---|---|
| Low impressions, strong CTR | Topic demand, distribution, audience match, channel history. The packaging probably is not the problem. |
| High impressions, weak CTR | Packaging: thumbnail readability, title, subject recognition, audience relevance. |
| Strong CTR, weak retention | The promise. Does the opening deliver what the pair implied? Fix the pair or the first 30 s. |
| Strong CTR, strong retention | Write down what worked (concept type, words, subject) in DIRECTOR-NOTES for the next episodes. |

Compare CTR only within the same traffic source; Browse and Suggested CTR are naturally lower than Search. CTR alone is not success; watch time per impression is closer to it. Never invent performance data and never promise that a thumbnail will raise impressions.

## 11. Final quality control (reject a concept that fails any line)
- [ ] Subject reads instantly at phone size (168 x 94 px).
- [ ] Creates curiosity without repeating any title content word.
- [ ] One dominant focal point; three meaningful elements at most.
- [ ] Text is 0-4 words and readable on a phone.
- [ ] Investigative Cinema palette, lighting and restraint; looks like a professional documentary thumbnail, not clipart or generic AI.
- [ ] Geography and physical detail are accurate; no fabricated event, evidence, map, loss or quote.
- [ ] Allegations shown as questions or with the accuser named, never as fact (DIRECTOR-NOTES 71); every number is in `fact-check.md`.
- [ ] Named people are their real free-licence photos, credited.
- [ ] Distinct from the other two concepts.
- [ ] Speaks to a US viewer's stake where that is true.
- [ ] The prompt is complete, no-text, with the mandatory negatives, and ready to paste.
- [ ] The gap is answered in the video (line or open loop named).
