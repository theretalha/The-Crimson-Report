# EP 008 packaging: thumbnails (draft; skill `crimson-thumbnail-strategy`)

Rule: title carries the facts; the thumbnail opens the gap. Look: Investigative Cinema (charcoal/navy, crimson `#DC2626`, white, amber). 1280x720, under 2 MB, keep bottom-right clear. Text 1-3 words. Generated images are no-face background plates only; text and real photos composited later (`studio/src/ThumbsEp008.tsx`).

## A: Map and chokepoint
Text: `WHO SHIPPED IT?`
Composition: dark map, Singapore pin glowing amber, a thin dotted route toward China, one crate in focus.
Prompt (no text): moody desaturated satellite map of Southeast Asia and China, dotted shipping route from Singapore, a single wooden crate with a faint red glow, directional light, dark navy and charcoal, realistic. Negatives: no text, no logos, no faces, no flags, no cartoon.
Gap: who moved the chips? Weakness: abstract.

## B: Split / contradiction
Text: `SPY? HE SAYS NO`
Composition: left a calm witness table, right a redacted classified memo with red bar. Only real contrast: his testimony vs reported U.S. assessment.
Prompt (no text): split-frame, left an empty witness table and microphone in a hearing room, right a redacted document under a lamp, dark, cinematic, crimson accent. Negatives: no text, no faces, no logos.
Weakness: allegation tone; hedged by the question mark in title.

## C: Close-up object of power
Text: `THE CHIP`
Composition: a single AI chip held in tweezers, dim, crimson rim light.
Prompt (no text): macro of a GPU module, dark background, crimson rim light, shallow depth of field. Negatives: no text, no logos, no brand marks, no faces.

## Pairings and scores (judgment, not a CTR forecast)
| Pair | Title | Thumb | Score |
|---|---|---|---|
| 1 | Jensen Huang Under Oath: Did AI Chips Reach China? | A | 8 |
| 2 | Nvidia CEO Senate Hearing: Chips, China, Megaspeed | B | 7 |
| 3 | Nvidia CEO's Senate Hearing, Explained | C | 6 |
Recommended lead: pair 1. Run Test & compare with A/B/C; read CTR per traffic source with impressions and retention.

## v2 (Dec 5, 2026): feed-style 3D chibi plates for Google Flow
Feed check (home feed, Dec 5): top Nvidia/AI videos use glossy 3D/painterly caricatures with a recognisable trait (glasses, swept grey hair, leather jacket), rich detailed backdrop (server room, glowing chip, glass dome), one story object, 2-3 huge words. The flat vector set above (`ThumbsEp008.tsx`) is the fallback. Owner picked **A `SORRY?`**.
Save plates as `studio/public/assets/ep008/thumbs/plate-a.jpg` (b, c); text is added in the studio; cut-outs via `tools/cutout.py` if the headline goes behind the character.
Mandatory negatives: `no text, no letters, no numbers, no logos, no watermarks, no captions, no real brand names, no realistic photo style, no gore, no weapons`.
Style line (all three): `glossy 3D chibi cartoon caricature, big head, huge expressive eyes, soft studio lighting, rich detailed background, saturated colours, 16:9, high resolution, clean edges`.

**A: SORRY?** Prompt: `A chibi caricature of a tech CEO: swept dark hair with silver streaks, black leather jacket, round shiny sweat drops, huge teary worried eyes, one hand pressed on his chest, standing behind a polished wooden witness table in a US Senate hearing room with a giant wooden gavel hovering at the right, rows of blurred senators on a raised dais behind, deep blue spotlight, left half of frame for the character, empty upper-right area for text.`
**B: WHO SHIPPED IT?** Prompt: `Split composition. Left: the same chibi tech CEO in leather jacket, panicked, sweating, hands up. Right: a big wooden shipping crate stencilled with blank label, lid slightly open, a glowing green AI chip with gold pins peeking out, warehouse dock at night with a cargo ship in the background, orange-red light on the right, blue on the left, empty upper-right area for text.`
**C: IS ELVIS ALIVE?** Prompt: `A chibi caricature of an older US senator: neat grey side-parted hair, heavy grey eyebrows, one eyebrow raised, skeptical half-lidded eyes, smirk, navy suit and red tie, sitting at a hearing dais with a nameplate-free microphone, a thought bubble above him showing a cartoon 1950s rock-and-roll singer with a black pompadour and sunglasses (generic, no real likeness), purple spotlight, empty left half for text.`
If the generator refuses a real-looking character, keep the traits only (no names). Faces stay generic caricatures; nothing in a plate states a fact.

## FINAL set (Dec 5, 2026): Flow plate (3D chibi CEO, hearing room) + studio text, text right of the face
| Thumb | Text | Basis | Title pair | Word check |
|---|---|---|---|---|
| A (lead) | `SORRY?` | his "I'm deeply sorry" (soundbite huang-responsibility); `?` keeps the gap | 1: Jensen Huang Under Oath: Did AI Chips Reach China? | no overlap |
| B | `MY ACTIONS HURT HER` | his own words (soundbite huang-hurt); "her" = his wife, opens the "what actions?" gap | 1 | no overlap |
| C | `I TAKE RESPONSIBILITY` | his words (huang-responsibility) | 3: Nvidia CEO's Senate Hearing, Explained: The AI Chip Question | no overlap |
Rejected: `I BETRAYED`, `I ADMIT IT` (not his words; "admit" implies he admitted chip diversion, which he denied: misleading packaging). Files: `out/ep008/thumbs/thumb-a/b/c.jpg`; old flat-vector set in `out/ep008/thumbs-vector/`.
