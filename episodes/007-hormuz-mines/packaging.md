# EP 007: Thumbnails and titles

Built with the `crimson-thumbnail-strategy` skill (DIRECTOR-NOTES 26-27, 32, 49, 61). Dec 3, 2026. Images are not generated yet: the prompts below make **background plates only**; text, rings and stamps are composited afterwards in `studio/src/ThumbsEp007.tsx` (section "Build").

## Claim sort (what the thumbnails may show)
| Claim | Level | Thumbnail treatment |
|---|---|---|
| The Strait of Hormuz is the one sea exit from the Persian Gulf | Confirmed fact | May be shown as fact (Concept A) |
| Five tankers hit sea mines on Dec 1 | Official allegation (IRGC); monitors' counts do not match | Never shown as fact. No hit ship, no explosion, no fire. Only as a question |
| Two tankers caught fire | Official claim (Iran's navy, state media) | Not shown. A burning tanker would visually "confirm" it |
| Who laid mines (Iran per US; disputed cases El Gaia, GFS Pride, Louise One) | Disputed | Only as an open question (Concept C) |
| Brent near $95 on Dec 1-2, up about 4.7% | Confirmed (secondary quotes) | May be referenced; no number on the thumbnail |
| Brent peak near $126 in spring | UNVERIFIED in `fact-check.md` | Not on any thumbnail |
| Markets bet the strait stays half open | Analysis | Shown only as a question (Concept B) |

## Title note (accuracy)
The current title, `Hormuz Tankers Hit Mines: What It Means for Oil Prices` (54), states the Guards' claim as fact. The SEO skill bans that ("no claim stated as fact when it is a claim"). Recommended lead title:

**`Iran Says Tankers Hit Mines in Hormuz: What It Means for Oil`** (60 chars; "Hormuz" at character 31, inside the first 40.)

Alternate for evergreen search after the news week: `Strait of Hormuz Mine Claims: What They Mean for Oil Prices` (59).

---

## Concept A: The one gap (map and chokepoint)
1. **Name:** The one gap
2. **Text:** `ONE WAY OUT`
3. **Composition:** foreground: one loaded crude tanker seen from above at an angle, lower-left third, wake trailing behind · midground: the narrow channel of the Strait of Hormuz between Oman's Musandam Peninsula and Iran's coast, a thin crimson ring composited over the narrows · background: the Persian Gulf to the left, the Gulf of Oman to the right, desaturated satellite tones, haze at the horizon.
4. **Dominant subject:** the narrows of the strait (the tanker gives scale).
5. **Trigger:** scale plus feeling trapped: a whole region's oil depends on one gap.
6. **Why it complements the title:** the title gives the event and the oil stake. The thumbnail adds the geography: why one place matters this much.
7. **Curiosity gap:** "If there's only one way out, what happens when it's mined?" Answered in Chapter 1, The strait (the 20M barrels a day, a fifth of world oil, insurance), and Chapter 8.
8. **Prompt:**
   ```
   16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Cinematic investigative documentary photograph, photographic realism, editorial composition, dark and atmospheric, dramatic controlled directional light. High-altitude oblique aerial view looking east along the Strait of Hormuz at dusk. Dominant subject: the narrow sea channel between the mountainous Musandam Peninsula of Oman (south, pointing north into the strait) and the coast of southern Iran (north), with Qeshm Island elongated along the Iranian coast; geographically accurate coastline shapes. Foreground: one large loaded crude oil tanker in the lower-left third, seen from above at a 35-degree angle, long white wake behind it, realistic hull proportions, deck pipework and a single deckhouse at the stern, no name or markings. Midground: the dark water of the narrows in the centre of the frame, clear and uncluttered. Background: the Gulf of Oman opening to the right under a darkening sky, thin atmospheric haze. Lighting: low cold side light from the left, the land in deep charcoal and desaturated ochre, the sea dark navy, faint lights of coastal towns. Palette: charcoal, dark navy, black, desaturated satellite-map tones; no warm glow. Leave the upper-left 40% of the frame as dark empty sky and sea for text. Keep the lower-right corner free of detail.
   ```
9. **Negative:** mandatory list + `no explosions, no fire, no smoke, no warships, no flags, no visible ship names, no invented islands, no wrong coastline`.
   Mandatory list: `no text, no letters, no numbers, no gibberish typography, no logos, no watermarks, no fake headlines, no captions, no UI elements, no cartoon or illustration style, no distorted or melted ships, no distorted maps or coastlines, no distorted flags, no distorted faces, no malformed military equipment, no fabricated documents or evidence, no explosions or attacks that are not in the story, no oversaturated colours, no heavy glow`
   **Accuracy fallback:** generators often get coastlines wrong. If no plate matches a real map, use public-domain NASA imagery of the Strait of Hormuz (NASA Earth Observatory / Worldview, US-government, public domain), graded dark, with the tanker composited from a separate generated plate.
10. **Strengths:** the most accurate concept; strong sense of scale; works for search viewers who know "Hormuz". **Weaknesses:** maps read weakly at 168 px; the geography is the hardest thing to generate correctly; less emotional than C.

## Concept B: Why so calm? (split / contradiction)
1. **Name:** Mines vs the pump
2. **Text:** `WHY SO CALM?`
3. **Composition:** a clean 50/50 split with a thin crimson seam. Left half: a dark naval sea mine half-submerged in black-navy water at night, cold light. Right half: an American gas station pump at night, warm amber canopy light, nozzle in its holster, quiet empty forecourt. Background on both sides is dark and simple. Text centred across the seam at the top.
4. **Dominant subject:** the contrast itself: danger in the water, calm at the pump.
5. **Trigger:** contradiction plus a personal stake for US viewers.
6. **Why it complements the title:** the title says there's an oil-price story. The thumbnail reveals the twist: with mines claimed in the water, prices are not exploding.
7. **Curiosity gap:** "Why isn't oil exploding?" This is the open loop L97 in `retention-map.md`, closed at L100 (other producers pump more, some Gulf oil still gets out) and L104 (one verified blast would change it).
8. **Prompt (generate the two halves as separate plates, split them in the studio):**
   ```
   LEFT PLATE. 16:9 landscape, high resolution, composed so the subject sits in the left half of a 1280 x 720 thumbnail. Cinematic investigative documentary photograph, photographic realism, dark and atmospheric. Dominant subject: one spherical moored naval contact mine with realistic horn detonators, rust and marine growth, floating half-submerged in calm black-navy water at night, centred in the left half and filling 55% of the frame height. Foreground: dark rippled water with faint reflections. Background: empty night sea fading into haze, no horizon objects. Lighting: one cold hard light from the upper left, deep shadows, slight sea mist. Palette: black, dark navy, charcoal, one cold highlight. Eye-level camera just above the waterline, 50mm lens feel. Leave the top 30% dark for text.

   RIGHT PLATE. 16:9 landscape, high resolution, composed so the subject sits in the right half of a 1280 x 720 thumbnail. Cinematic investigative documentary photograph, photographic realism, editorial composition. Dominant subject: one modern American gas station fuel pump at night, nozzle in its holster, centred in the right half, filling 60% of the frame height; plain blank price display panels with no digits. Foreground: dark wet concrete with amber reflections. Background: an empty forecourt under a softly lit canopy, dark sky, nothing else. Lighting: warm amber overhead canopy light, controlled, slightly moody; calm atmosphere. Palette: black and charcoal with amber accents. Eye-level camera, 50mm lens feel. Leave the top 30% dark for text. Keep the lower-right corner free of detail.
   ```
9. **Negative:** mandatory list (Concept A) + `no brand names on the pump, no price digits, no people, no cars, no explosion, no fire, no warships`.
10. **Strengths:** the clearest US stake; a real contradiction the video resolves; two objects anyone names at a glance. **Weaknesses:** the gas pump pulls away from the Hormuz search intent; two subjects at phone size is the limit; "calm" is analysis, so the video must earn it fast (it comes late, Chapter 8).

## Concept C: Who laid them? (close-up object of power)
1. **Name:** The mine under the hull
2. **Text:** `WHO LAID THEM?`
3. **Composition:** foreground: one moored naval contact mine underwater, right of centre, chain running down into darkness · midground: dim shafts of light from the surface · background: the dark silhouette of a large tanker hull passing overhead at the surface, upper part of the frame. Text in the upper-left dark water.
4. **Dominant subject:** the sea mine.
5. **Trigger:** secrecy and uncertainty plus an immediate threat: something is waiting, and nobody can prove who put it there.
6. **Why it complements the title:** the title reports that Iran says tankers hit mines. The thumbnail asks the question the title leaves open, and the episode's central one: who is putting mines in the lane.
7. **Curiosity gap:** "Who put the mines there, and can anyone prove it?" Open loop L9, worked through Chapter 4 (El Gaia: mine vs drone; GFS Pride unverified; Louise One limpet mines per three security sources), closed at L105 ("Nobody outside Iran can say for sure how many mines are in the water"). The honest answer is uncertainty. The thumbnail asks, it does not accuse, which fits the balance rule.
8. **Prompt:**
   ```
   16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Cinematic investigative documentary photograph, photographic realism, underwater, dark and atmospheric, dramatic controlled directional light. Dominant subject: one spherical moored naval contact mine with realistic horn detonators, rust, barnacles and marine growth, tethered by a heavy anchor chain that runs straight down into darkness; positioned right of centre, filling 50% of the frame height, sharp focus. Foreground: a few drifting particles in the water, slightly out of focus. Midground: faint shafts of cold light falling from the surface. Background: the long dark silhouette of a large crude oil tanker hull passing overhead at the surface, across the upper third of the frame, seen from below, realistic hull proportions, no name or markings. Camera: low angle looking slightly up at the mine, 35mm lens feel, shallow depth of field. Lighting: cold hard top light catching the mine's horns, deep shadows, murky dark-navy water fading to black at the edges. Palette: black, dark navy, charcoal, rust brown; no bright colours. Leave the upper-left 35% of the frame as dark empty water for text. Keep the lower-right corner free of detail.
   ```
9. **Negative:** mandatory list (Concept A) + `no explosion, no fire, no divers, no submarines, no warships, no flags, no visible ship names, no fish schools, no coral reef`.
10. **Strengths:** one object a stranger names in a second (note 49); reads at phone size; dark and premium; asks the episode's central question without taking sides. **Weaknesses:** a generic underwater-mine image could fit any naval story, so it relies on the title for "Hormuz"; a moored contact mine is one of several types (limpet mines also feature), so it is illustrative.

---

## Title + thumbnail pairings
YouTube Test & compare tests thumbnails, so all three run with the same lead title. Check whether your Studio also offers title testing; if it does, test titles separately afterwards.

| | Title | Thumbnail text | How they work together | Title reveals | Thumbnail leaves unresolved |
|---|---|---|---|---|---|
| **Lead: C** | Iran Says Tankers Hit Mines in Hormuz: What It Means for Oil | WHO LAID THEM? | The title gives the claim and the stake; the thumbnail asks the one question the claim raises | Place, the claim, its source (Iran), the oil angle | Who placed the mines, and whether anyone can prove it |
| **A** | (same) | ONE WAY OUT | The title gives the event; the thumbnail shows why this place can choke supply | The event and the oil angle | What happens when the only exit is dangerous |
| **B** | (same) | WHY SO CALM? | The title promises an oil-price answer; the thumbnail shows the answer is surprising | That oil is affected | Why prices aren't exploding despite the mine claims |

No thumbnail repeats a title content word (Iran, tankers, mines, Hormuz, oil).

## Concept evaluation (1-10)
| | Readability | Curiosity | Subject clarity | Emotional impact | Synergy | Mobile | Credibility | Total |
|---|---|---|---|---|---|---|---|---|
| A: The one gap | 6 | 6 | 7 | 6 | 7 | 5 | 9 | 46 |
| B: Mines vs the pump | 7 | 8 | 7 | 7 | 8 | 6 | 7 | 50 |
| C: The mine under the hull | 9 | 8 | 9 | 8 | 9 | 9 | 8 | 60 |

Scores are creative judgment, not a CTR prediction.

## Final recommendation
**Lead with C + the lead title.** The sea mine is the story's real physical object. A stranger names it at phone size, and `WHO LAID THEM?` is the question the whole episode investigates, asked without accusing anyone. A is the most accurate but the weakest at 168 px and the hardest to generate correctly. B has the strongest US hook, but its payoff comes late in the video (Chapter 8), so a high CTR could turn into early drop-off.

## Test plan
- Test & compare: C (lead), B, A, all with the lead title.
- **If B wins on Browse/Suggested but its average view duration is lower:** the pump promise pulls in viewers the opening does not serve. Keep C, or move the oil-price question earlier in a future cut.
- **If A wins on Search:** search viewers want the geography. Keep A as the lead after the news week and switch to the evergreen title.
- Compare CTR within the same traffic source only, and read it together with impressions, average view duration and the first-30-second retention.

## Build
1. Generate 4-8 plates per concept; reject any with text, wrong coastlines, melted hulls, explosions or a "real incident" look. Save the chosen plates as `studio/public/assets/ep007/thumbs/plate-a.jpg`, `plate-b-left.jpg`, `plate-b-right.jpg`, `plate-c.jpg`, and note the tool used here.
2. Composite in `studio/src/ThumbsEp007.tsx` (pattern: `ThumbsEp006.tsx`): compositions `Thumb-E7A/B/C` in `src/Root.tsx`; text in `F.display`, white with one crimson word (`OUT`, `CALM?`, `LAID`); the crimson ring over the narrows (A) and the crimson seam (B) as SVG.
3. Export: `npx remotion still src/index.ts Thumb-E7C out/ep007/thumbs/thumb-C.png --scale=0.6667` (and A, B); 1280 x 720, under 2 MB. Check them at 168 x 94 px.
4. Upload names: `strait-of-hormuz-tanker-mines-oil-prices-thumb-a.jpg` / `-thumb-b.jpg` / `-thumb-c.jpg`.

No people appear in any concept (the Trump and senators' photos stay out; none is the story's subject).

## Quality control
| Check | A | B | C |
|---|---|---|---|
| Subject reads at 168 x 94 px | borderline | yes | yes |
| Curiosity without repeating the title | yes | yes | yes |
| One dominant focus, max 3 elements | yes (strait, tanker, ring) | yes (mine, pump, text) | yes (mine, hull, text) |
| Text 0-4 words, phone-readable | 3 | 3 | 3 |
| Investigative Cinema look | yes | yes | yes |
| Accurate, nothing fabricated (no hit ship, no fire, no blast) | yes, if the coastline checks out | yes | yes (illustrative mine) |
| Allegations as questions or hedged | yes | yes | yes |
| Distinct from the other two | yes | yes | yes |
| US stake | indirect | direct | indirect (via the title) |
| Prompt complete and no-text | yes | yes | yes |
| Gap answered in the video | Ch 1, Ch 8 | L97 -> L100, L104 | L9 -> Ch 4 -> L105 |

---
*Superseded draft (Dec 2): 2D drawn concepts `5 TANKERS?` (burning tanker + mine), `MINE OR DRONE?` (split), `WHY SO LOW?` (barrel gauge `$95` vs `$126`). Replaced because the burning tanker visually confirms an unverified claim and `$126` is UNVERIFIED in `fact-check.md`.*
