# EP 010: Packaging (thumbnails + title pairs)

Lead title (from `youtube-metadata.md`): **Huawei vs Nvidia CUDA: Why China Still Can't Break Free** (55). Title content words: Huawei, Nvidia, CUDA, China, break, free. No thumbnail below repeats one of them (the `$0` in C is a price, not "free" as in escape: it changes the meaning, skill section 1).

## Claim sort
| Claim the thumbnails could touch | Level | How it may appear |
|---|---|---|
| CUDA is free to download and only runs on Nvidia chips | Confirmed fact | plain (`$0`) |
| Huawei shipped ~570K AI chips in China in H1 2026 | Estimate (IDC) | `~570K` only |
| China's top labs still train on Nvidia | Independent reporting (SCMP) | as a question (`STUCK?`) |
| DeepSeek couldn't finish an Ascend training run | Press report (FT), unconfirmed by DeepSeek | not on a thumbnail |
| Nvidia 11M vs Huawei 5,200 developers | Company claims, counted differently | not on a thumbnail (Short 3 only, with `CLAIMED`) |
| CUDA "locks" China in | Analysis (the video's thesis) | as a metaphor picture, never as a number |

## Concept A: Map and chokepoint ("The wall across the map")
1. Text: **20-YEAR WALL**
2. Composition: foreground: a low wall of glowing green code-bricks cutting across the frame · midground: a dark satellite-style map of China's east coast (Shanghai, Shenzhen lit) · background: night haze, faint grid.
3. Dominant subject: the code wall standing on the map (45% of width, left-centre).
4. Trigger: scale + secrecy (an invisible barrier made visible).
5. Complements the title: the title says China can't break free; the picture shows *what* it is stuck behind, and the age of it.
6. Gap: what is a 20-year wall made of? Answered L1 (CUDA, twenty years old) and L8 ("twenty years of tools"); loop L9 in `retention-map.md`.
7. Prompt:
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Cinematic investigative documentary photograph, photographic realism, editorial composition, dark atmospheric, dramatic controlled directional light. Dominant subject: a long low wall built from glowing green translucent bricks, each brick faintly lit from inside like a monitor, standing on a dark satellite-style relief map, wall runs diagonally from lower-left to centre-right, fills 45% of frame width. Foreground: the nearest bricks sharp, light spilling green onto the map surface. Midground: geographically accurate dark satellite map of eastern China's coastline with soft city lights around the Yangtze delta and the Pearl River delta. Background: night haze, very faint radar grid. Low camera angle, 35 mm lens feel, shallow depth of field. Palette: charcoal and dark navy base, the green glow is the only bright colour, one small crimson light on the coast near Shenzhen. Empty dark sky in the upper-left 40% for text.
```
8. Negatives: mandatory list + `no Great Wall of China stonework, no country borders drawn as lines, no national flags`.
9. Strength: original metaphor, map anchors it to China. Weakness: green code-bricks are abstract at 168 px; risk of reading as "Matrix" wallpaper.

## Concept B: Split / contradiction ("Chips on the shelf, code stuck")
1. Text: **~570K CHIPS. STUCK?**
2. Composition: left half: a mountain of crimson-edged chips under hard light · right half: one laptop in the dark, screen of green code, a thin cable to the chip pile that is cut · background: charcoal studio.
3. Dominant subject: the chip mountain (55% of frame), the laptop small for scale.
4. Trigger: contradiction (they have the hardware, so why are they stuck?).
5. Complements the title: the title names the rivals; the thumbnail shows the paradox in one glance (hardware arriving, software not following).
6. Gap: why can't the code follow the chips? Answered L4-L6 (top labs still on Nvidia, +50% to move) and L21-L23 (CUDA only runs on Nvidia; old code won't follow).
7. Prompt:
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Cinematic investigative documentary photograph, photographic realism, editorial composition, dark atmospheric, dramatic controlled directional light. Dominant subject: a tall heap of square computer processor chips with gold pins and thin crimson edges, piled like a small mountain on the left half, fills 55% of frame height. Right half: one open laptop on a dark desk, its screen glowing with green lines of programming text seen from an angle so no characters are readable, a single black cable running from the laptop toward the chip heap, cut cleanly in the middle with a small gap. Background: charcoal studio, soft vignette. Hard key light from upper left on the chips, cold rim light on the laptop. 50 mm lens feel, eye-level camera. Palette: charcoal and black base, crimson on the chip edges, green screen glow. Empty dark area across the top 30% for text.
```
8. Negatives: mandatory list + `no readable code, no brand names on chips or laptop, no Nvidia or Huawei logos`.
9. Strength: the paradox lands in half a second; a real number. Weakness: 3 words plus a number is the most text of the three; the `~` must stay legible.

## Concept C: Close-up / object of power ("The $0 lock")
1. Text: **THE $0 LOCK**
2. Composition: foreground: a heavy steel padlock whose shackle is made of glowing green circuit traces, clamped through the pins of a single AI chip · midground: the chip on a dark board · background: black, one hard light.
3. Dominant subject: the padlock on the chip (60% of frame).
4. Trigger: contradiction + scale (how can something free lock up a superpower's AI?).
5. Complements the title: the title says China can't break free; the thumbnail names the mechanism as a paradox (a free lock) without saying what it is.
6. Gap: what costs $0 and still locks China in? Answered L1 ("free to download"), L21-L22 (only runs on Nvidia, licence clause), L49 (free to use, core code private).
7. Prompt:
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Cinematic investigative documentary photograph, photographic realism, editorial macro composition, dark atmospheric, dramatic controlled directional light. Dominant subject: a heavy brushed-steel padlock, its shackle formed from glowing green circuit-board traces, locked through the gold pins of a single square AI processor chip, right-centre, fills 60% of frame height. Foreground: the lock body sharp, scratches on the steel catching the light. Midground: the chip sitting on a dark green-black circuit board with tiny components. Background: pure black falling off into soft shadow. One hard spotlight from the upper right, thin crimson rim light on the chip edge. 100 mm macro lens feel, slightly low angle, shallow depth of field. Palette: black and gunmetal base, green glow from the shackle, one crimson rim accent. Empty black area in the left 40% for text.
```
8. Negatives: mandatory list + `no brand names or logos on the chip, no readable markings, no chains wrapped around everything`.
9. Strength: one huge object, instant read at phone size, strong paradox. Weakness: a padlock is a familiar metaphor; must look premium, not stock.

**Chibi option (DIRECTOR-NOTES 66):** if A-C under-perform, a fourth test: a chibi generic Chinese AI engineer (trait-based, no real person) sweating, hugging a giant crimson chip while chained by a green code cable to a grey server, text `CAN'T LEAVE?`. Not in the first test.

## Title + thumbnail pairings
| Pair | Title | Thumbnail text | How they work together | Title reveals | Thumbnail leaves open |
|---|---|---|---|---|---|
| **C (recommended)** | Huawei vs Nvidia CUDA: Why China Still Can't Break Free | THE $0 LOCK | Title = the rivals and the stuck country; thumbnail = the paradox of a free lock | who, where, that China is stuck | what the lock is and why free software traps a country |
| B | Huawei vs Nvidia CUDA: Why China Still Can't Break Free | ~570K CHIPS. STUCK? | Title = the stake; thumbnail = the hardware is already there | the rivalry and the thesis | why the chips don't solve it |
| A | Huawei vs Nvidia CUDA: Why China Still Can't Break Free | 20-YEAR WALL | Title = the rivalry; thumbnail = the age and shape of the barrier | the rivalry and the thesis | what the wall is built from |

## Concept evaluation
| Concept | Readability | Curiosity | Subject clarity | Emotional impact | Synergy | Mobile | Credibility | Total /70 |
|---|---|---|---|---|---|---|---|---|
| A wall on the map | 6 | 7 | 6 | 7 | 7 | 6 | 9 | 48 |
| B chips vs stuck code | 7 | 8 | 7 | 7 | 8 | 6 | 8 | 51 |
| C the $0 lock | 9 | 8 | 9 | 8 | 9 | 9 | 9 | 61 |

Scores are creative judgment, not a CTR prediction.

## Final recommendation
Lead with **C + T1**. The story's real subject is a mechanism (free software that only runs on one company's chips), and a single huge padlock on a chip says "trapped" at 168 px better than an abstract wall or a busy split. `$0` turns the familiar lock into a paradox the video answers in its first 10 seconds.

## Test plan
Test & compare C, B and A with T1 fixed. If B wins on Browse with equal or better first-30-s retention, the number is the hook: use numbers first in the next tech-war episode. If CTR is high but retention drops before 0:30, check that L0-L1 still pays the thumbnail's promise (free software, the lock). Compare CTR within the same traffic source only.

## Upload names
`huawei-vs-nvidia-cuda-china-ai-chips-thumb-a.jpg` (A) · `-thumb-b.jpg` (B) · `-thumb-c.jpg` (C)

## Chibi set (owner, Dec 10, 2026: the EP 009 chibi face-off thumbnail gained a lot of views, so EP 010 gets the same style; skill section 2e, DIRECTOR-NOTES 66)
Plates are generated with NO text (Google AI Studio / any image tool) and saved as `studio/public/assets/ep010/thumbs/plate-d.jpg` (e, f), 16:9, at least 1920 x 1080. Text is added in `ThumbsEp010.tsx` (compositions `Thumb-E10D/E/F`). The character is a generic, trait-based young AI engineer, never a real person. The drawn A-C set above stays as spares.

Shared negative prompt (append to all): `no text, no letters, no numbers, no gibberish typography, no logos, no brand names, no watermarks, no captions, no UI elements, no real-person likeness, no flags, no readable code, no realistic gore, no sexual content, no distorted hands, no extra fingers, no malformed chips`

### D: The $0 trap (lead). Text `THE $0 TRAP` (white `THE`, yellow `$0`, white `TRAP`)
Pairs with the lead title (no word repeats: `$0` is a price, not "free" as in escape). Gap: what costs $0 and still traps a country? Answered L1 and L21-L22.
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, big head, oversized glassy eyes, saturated colours, soft cinematic rim light, clean readable composition. A generic chibi young AI engineer with messy black hair, round glasses and a grey hoodie, left-centre, filling 70% of frame height, eyes wide and mouth open in shock, two sweat drops on his forehead, one hand clutching a glowing red AI processor chip to his chest. A thick glowing green cable is clamped round his other wrist like a leash and runs to the right, where one very large glossy green AI processor chip stands upright with a heavy steel padlock clamped over it. Background: dark charcoal with a faint green glow on the right and a red glow on the left. Empty dark space in the upper-right 35% for large text. Keep the bottom-right corner free of detail.
```

### E: Chips pile, code stuck. Text `~570K CHIPS` (white) + `STUCK?` (yellow)
Gap: why can't the code follow the chips? Answered L4-L6 and L21-L23. The `~` stays (IDC estimate).
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, saturated colours, soft cinematic lighting, clean readable composition. Left-centre: the same generic chibi young AI engineer (messy black hair, round glasses, grey hoodie) sitting at a small desk with an open laptop, hands on his cheeks, sweating, looking at the screen in shock. The laptop screen glows green with abstract blurred lines, no readable characters, and a small red warning triangle with no symbol inside. Behind and right of him, a tall glossy heap of red AI processor chips piled like a small mountain, filling 60% of frame height. A single black cable between the laptop and the heap is cut cleanly in the middle with yellow sparks. Background: dark charcoal with a red glow behind the chips. Empty dark space in the upper-right 35% for text. Keep the bottom-right corner free of detail.
```

### F: The wall. Text `20-YEAR` (white) + `WALL` (yellow)
Gap: what is the wall built from? Answered L1 and L8.
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, saturated colours, dramatic rim light, clean readable composition. Left third: the same generic chibi young AI engineer (messy black hair, round glasses, grey hoodie) pressing both palms against a tall wall and pushing, sweating, worried face. The wall fills the centre of the frame floor to ceiling and is built from glossy glowing green translucent bricks, each brick faintly lit from inside. Over the top of the wall, on the right, a pile of glowing red AI processor chips is just visible. Background: dark charcoal. Empty dark space in the upper-right 30% for text. Keep the bottom-right corner free of detail.
```

### Order and test plan (chibi)
Lead: D + the lead title. Test & compare D, E and the drawn C. If D beats the drawn set on Browse with the same first-30-s retention, the chibi face-off is the template for all tech-war episodes.

### G: The leash street (lead candidate, same scene format as EP 009 "WALKING OUT?"). Text `CAN'T` (white) + `LEAVE?` (yellow)
Owner Dec 10, 2026: the EP 009 street-scene thumbnail (green shop, calm-to-sweating chibi CEO, three suited buyers walking to a red shop, dashed arrow, name tags) is the proven format. G reuses it with the EP 010 mechanism: the buyers want to leave but a green cable holds them. No title word in the text. Gap: what holds them? Answered L21-L23 (CUDA only runs on Nvidia; old code won't follow).
Signs and tags: generate with BLANK sign panels (like EP 009); the sign words `NVIDIA` and `HUAWEI` and the name tags (`DEEPSEEK`, `BYTEDANCE`, `ALIBABA`) are added in the studio after the plate is placed. The cable tag `CUDA` too. Do not put `DEEPSEEK` on a "stuck" buyer unless the video shows it (FT report is unconfirmed): tags name only labs the video names as still on Nvidia (SCMP, L4-L6).
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi toy-diorama style, soft cinematic lighting, saturated colours, clean readable composition, dark charcoal street at dusk with street lamps. Left: a small green-lit chip shop with an empty glass counter and a blank dark green sign panel with no letters; in its doorway a generic chibi CEO with swept-back silver-grey hair, black rectangular glasses and a black leather jacket, arms crossed, calm and slightly smug, one hand holding the end of a thick glowing green cable. Centre and right: three generic chibi business buyers in dark suits with briefcases walking away along the street toward a red-lit shop on the far right with a blank dark red sign panel with no letters, each carrying a plain glowing red rectangular carton with no printing. A thick glowing green cable is tied to each buyer's ankle and runs taut back across the street to the green shop, pulling them backwards, their bodies leaning forward and straining, sweat drops. A thin dashed arrow of red light points toward the red shop. Background: dark charcoal street, dark sky. Empty dark space in the upper 25% for text. Keep the bottom-right corner free of detail.
```
Recommended lead (revised): **G + the lead title**; test G, D, drawn C.

## Chibi set 2 (owner, Dec 10, 2026: "chibi type" means the glossy style, NOT a copy of EP 009's street, shops, CEO or walking buyers; G is retired)
Rule for every future chibi set: new scene, new object, new layout per episode. Same style (glossy 3D chibi, big eyes, sweat, one story object, 2-3 huge words), different story picture. Plates saved as `studio/public/assets/ep010/thumbs/plate-h.jpg` (i, j). No CEO, no street, no shops. Same shared negative prompt as the chibi set above.

### H: The free-cheese trap (lead). Text `THE $0 TRAP` (white `THE`, yellow `$0`, white `TRAP`); a `$0` price tag is added in the studio
Gap: what costs $0 and still traps a country? Answered L1, L21-L22. A "free bait on a trap" is a metaphor, not a claim about anyone's intent.
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, big head, oversized glassy eyes, saturated colours, soft cinematic rim light, close-up macro toy-photography look, shallow depth of field. A generic chibi young AI engineer with messy black hair, round glasses and a grey hoodie, left-centre, filling 65% of frame height, leaning forward on tiptoe, one hand reaching toward a glowing green AI processor chip that sits as bait on a huge wooden mousetrap in the centre of frame, the trap's spring bar fully cocked and the hammer raised, a blank white price tag with no writing hanging from the chip, his eyes wide, a worried half-smile, two sweat drops. Behind him on the left, a small red glowing AI processor chip waits on the floor, ignored. Background: dark charcoal with a soft green glow from the bait. Empty dark space in the upper-right 35% for large text. Keep the bottom-right corner free of detail.
```

### I: Lost in translation. Text `NO TRANSLATOR?` (white `NO`, yellow `TRANSLATOR?`)
Pairs with the lead title (no word repeats). Gap: why can't Huawei's chip run the same code? Answered L21-L23 and the CANN translation chapter. The chips are cartoon characters.
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, saturated colours, soft cinematic lighting, clean readable composition. Two giant glossy chibi AI processor chips with big cute eyes and small mouths face each other across the frame, each filling about 45% of frame height. The left chip glows green and is talking, a large speech bubble above it filled with abstract green blocks and squiggles, no readable characters. The right chip glows red with a confused face, head tilted, three small question-mark-shaped sparks floating above it, shown as simple curls with no letters. Between them on the floor a tiny chibi young engineer in a grey hoodie and round glasses holds a thick blank book open, looking back and forth, sweating. Background: dark charcoal with a faint green-red split glow. Empty dark space in the upper 30% for text. Keep the bottom-right corner free of detail.
```

### J: The 20-year cage. Text `20-YEAR` (white) + `CAGE` (yellow)
Gap: what is the cage made of? Answered L1 and L8.
```
16:9 landscape, composed for a 1280 x 720 YouTube thumbnail, high resolution. Bright glossy 3D chibi caricature style, big head, oversized glassy eyes, saturated colours, dramatic rim light, macro toy-photography look, shallow depth of field. A generic chibi young AI engineer with messy black hair, round glasses and a grey hoodie, face and both palms pressed against the inside of a clear glass cube whose frame and corners are built from glowing green translucent bricks, filling 65% of frame height at centre-left, worried wide eyes, two sweat drops, cheeks squashed against the glass. Outside the cube on the right, one big glossy red glowing AI processor chip sits just out of reach on a pedestal. Background: dark charcoal with a green glow from the cage and a red glow from the chip. Empty dark space in the upper-right 35% for text. Keep the bottom-right corner free of detail.
```

Recommended lead: **H + the lead title**; test H, I and the drawn C.

### K: Engineers build, the CUDA rope pulls (LEAD, owner concept Dec 10, 2026). Text `CAN'T LEAVE?`
Split frame: right, chibi engineers in hard hats build a huge red chip; left, a chibi CEO pulls the green rope tied round it; `CUDA` tag added in the studio. Plate `assets/ep010/thumbs/plate-k.jpg` (generated by the owner, Flow). The CEO caricature is a metaphor for the software lock, the `CUDA` tag names the mechanism. Replaces H as lead.

## Set 3: close-up faces + one number (owner, Dec 11, 2026, after comparing with Paper Billions)
What the benchmark does that K does not: one HUGE emotional face fills 40-60% of the frame, one glowing story object in the hand or on the table, a cinematic lit room behind, and a number or a short clash as text. K's characters were small in a wide scene and `CAN'T LEAVE?` repeated the title's meaning. New scenes, new objects (no rope, no wall, no cage, no $0 tag, no street).

Style line for every prompt: `bold hand-drawn cartoon caricature, thick dark ink outlines, painted cinematic lighting, saturated colours, big expressive face, editorial cartoon thumbnail look, 16:9, 1920x1080`. Shared negative prompt: the chibi set's list above, plus `no small characters, no wide empty scene, no collage`.
Plates go to `studio/public/assets/ep010/thumbs/plate-l.jpg` (m, n); text is added in `ThumbsEp010.tsx`.

### N: 11 million vs 5,200 (LEAD). Text `11M vs 5,200?` (white `11M`, small white `vs`, yellow `5,200?`)
- Picture: foreground left, a worried young Chinese engineer's face (generic, glasses, hoodie) fills 45% of the frame, sweat drop, eyes looking right. Behind him on the right, a huge stadium-sized crowd of tiny developers at glowing green laptops stretching to the horizon; on his side only a small table with a handful of red laptops.
- Facts: 11M is Nvidia's own developer count, 5,200 is Huawei's monthly CANN developers (both CLAIMED, different counting; the video says so at L54). The `?` keeps it honest.
- Gap: "how can 5,200 catch 11 million?", answered in chapters 5-6 (DeepSeek tools, AI coding agents).
```
Bold hand-drawn cartoon caricature, thick dark ink outlines, painted cinematic lighting, saturated colours, editorial cartoon thumbnail, 16:9, 1920x1080. Foreground left: a worried young East Asian software engineer in glasses and a grey hoodie, head and shoulders, face fills 45% of the frame height, big eyes glancing right, one sweat drop, mouth tight. Right half: a vast stadium of thousands of tiny developers at glowing green laptops, rows stretching to the horizon, green light rising like a sea. Near the engineer: one small wooden table with five red laptops glowing faintly. Dark navy night sky upper area left empty for text. Strong rim light on the engineer, green glow on the crowd.
```

### L: Rewrite everything. Text `REWRITE ALL?` (white `REWRITE`, yellow `ALL?`)
- Picture: a tired researcher at a desk at night, face huge in the foreground, holding one red chip up in his hand; behind him a collapsing mountain of printed code pages, sliding off the desk; a lamp cone of warm light.
- Facts: SCMP researcher: moving off CUDA means extensive rewriting and at least 50% more time and cost (REPORTED, L5-L6, L29).
- Gap: "why would you have to rewrite it all?", answered at L9-L22 (CUDA libraries, the licence clause).
```
Bold hand-drawn cartoon caricature, thick dark ink outlines, painted cinematic lighting, saturated colours, editorial cartoon thumbnail, 16:9, 1920x1080. Foreground right: an exhausted East Asian researcher in a white shirt, head and shoulders, face fills 50% of the frame height, dark eye bags, wide disbelieving eyes, holding up one small glossy red computer chip between two fingers. Behind him: a tall mountain of printed paper pages covered in unreadable scribble lines, collapsing and sliding off a desk, pages flying. One desk lamp throws a warm cone of light; the room is dark navy. Upper-left 40% kept dark and empty for text.
```

### M: The crash. Text `IT CRASHED?` (white `IT`, yellow `CRASHED?`)
- Picture: a server rack of red chips throwing sparks and smoke, an engineer's shocked face lit by the sparks in the foreground; on the side a single green chip glows calmly on a shelf.
- Facts: FT reported (Aug 2025) that a training run on Ascend chips did not succeed and the R2 model was trained on Nvidia (REPORTED, L39-L43). Question form, no company names on screen.
- Gap: "what crashed, and what did they fall back on?", answered in chapter 3.
```
Bold hand-drawn cartoon caricature, thick dark ink outlines, painted cinematic lighting, saturated colours, editorial cartoon thumbnail, 16:9, 1920x1080. Foreground left: a shocked East Asian engineer in a dark t-shirt, head and shoulders, face fills 45% of the frame height, mouth open, hands on his head, face lit orange by sparks. Right: a tall server rack with glowing red chip boards throwing bright sparks and a puff of grey smoke. On a shelf at the far right, one single green computer chip glowing calmly. Dark navy server room, cables on the floor. Top-left 40% dark and empty for text.
```

### Order and test plan (set 3)
| Concept | Readability | Curiosity | Emotion | Synergy with title | Credibility | Total /50 |
|---|---|---|---|---|---|---|
| N 11M vs 5,200? | 9 | 9 | 8 | 9 | 7 | 42 |
| L REWRITE ALL? | 8 | 8 | 9 | 8 | 8 | 41 |
| M IT CRASHED? | 9 | 8 | 9 | 7 | 7 | 40 |
Scores are creative judgment, not a CTR prediction. Test & compare: N vs L vs K (current). Keep the winner after 2 weeks or ~10K impressions.
