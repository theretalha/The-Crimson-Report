# EP 009 visual plan (from the real audio, 9:37; Stage 2 done Dec 7, 2026)

Layers, in order of screen time:
1. **Motion graphics** (~70%): custom props + map flyover / infinite canvas / parallax on the four mood colours (shot-list.md).
2. **Analyst host** (~18%, about 1:45 in 13 short appearances): the 2D podcast-office analyst, only on lines where a person talking to you works better than a diagram: questions, caveats ("the report doesn't say"), the two readings, the close. Never during numbers or maps.
3. **Real references** (~5%): Jensen Huang's real Senate clip (8.9 s, own voice, framed card), real photo cards of Huang and Trump, real rule title card, real headline clips. Each is a small hook tied to the line, never filler.
4. **Pixabay / stock** (allowed, DIRECTOR-NOTES 63 as clarified Dec 7): framed cards or a half-screen overlay panel, 2-4 s, only where the line names the thing: L30 server hall (data centers), L52 data hall, L64 chip factory clean room, L78 memory chips on a board, L120 server racks. `ILLUSTRATIVE` label. Never full-screen.

No big scene titles (DIRECTOR-NOTES 68): every scene `titleSize: 'none'`.

## Host: how it is built (Stage 3)
- One new studio component `studio/src/host/AnalystHost.tsx` (SVG, flat linocut palette, episode-agnostic), used in EP 009 via a scene template `host`. Nothing in EP 003 or the stickman folder is touched.
- Mouth: lip-sync from the voice WAV loudness per frame (5 mouth shapes), so it always matches the real Charon read. Blinks every 3-5 s, brow raise on `?` lines, head nod on short punch lines.
- Eyes and hands: looks at camera on questions; turns and points at the screen over his shoulder when the screen carries the graphic.
- **The screen behind him plays the episode's own prop** (ledger, licence form, scales...), so the host never stands in front of nothing.
- Wall colour = the chapter mood (navy/forest/plum/slate). Corkboard pins = this episode's real photos (Huang, Trump) and company name tags.
- Camera per appearance (`CAM:` in the shot list): `wide`, `push-in`, `punch-in`, `close`, `pan-screen`, `pull-out`.

## Where everything goes (real times)
| Time | Lines | Host (CAM) | Motion graphics / technique | Real reference / hook |
|---|---|---|---|---|
| 0:00-0:10 | L0-L1 | none (frame 0 must show the conflict) | money slides off the Nvidia board to three HQ pins; rule sheet stamps, arrows bend to `ASCEND` | `REPORTEDLY` tag |
| 0:10-0:15 | L2 | **close**, eyes to camera: "did America just hand its rival a customer list?" | screen: customer list card | |
| 0:15-0:40 | L3-L7 | none | infinite canvas: share ring 95% -> 0%, the locked-out board, money splits three ways | Huang real photo card (L3) |
| 0:40-0:51 | L8-L10 | **wide -> push-in**, points at screen on "one budget inside Tencent" | screen: production bar stops short | |
| 0:51-1:43 | L11-L21 | none | **map flyover** Shenzhen -> Hangzhou -> Beijing; ledger tears in half; Enflame chart | Reuters headline clip |
| 1:43-2:00 | L22-L25 | **punch-in**: the caveats (not final, no comment, not a purchase order) | screen: ledger gets `NOT FINAL` stamps | |
| 2:00-3:23 | L26-L44 | none | map swings to Malaysia; **map flyover into the data hall**; remote link + door slam on Nov 19; licence form; five flags; Trump card; 400,000 vs 10,000 compare | Trump real photo, real rule title card |
| 3:23-3:32 | L45-L47 | **close**: "approved on paper, barely delivered" | screen: approval pile thins | |
| 3:32-4:00 | L48-L52 | none | Beijing orders: CAC card, `STOP BUYING`, state data hall | FT / Reuters headline clips |
| 4:00-4:11 | L53-L55 | **pan-screen**: two flags, valves SELL / BUY | | |
| 4:11-5:20 | L56-L70 | none | **infinite canvas** timeline 2019 -> 2020 -> SMIC fab; $12B bars; Ascend roadmap | |
| 5:20-5:23 | L71 | **close**: "So how does a weaker chip compete?" | | |
| 5:23-5:46 | L72-L76 | none | **parallax SuperPoD** build, power meter | |
| 5:46-5:47 | L77 | **punch-in**: "Here's the catch." | | |
| 5:47-6:24 | L78-L85 | none | **parallax HBM** stacks, ban crate, price tags, opened server box | `ACCORDING TO REPORTS` (TrendForce) |
| 6:24-6:33 | clip | none | framed soundbite card | **Huang's own voice, Senate Dec 3:** "Regretfully, I do believe that computers are being smuggled with our chips in it." |
| 6:33-6:37 | L86 | **close**, whispered: "How much? Nobody outside the trade can say." | | |
| 6:37-7:22 | L87-L96 | none | `<4%` slam, Dutch machine `BARRED`, code wall 2007 -> 2026, DeepSeek box | |
| 7:22-7:34 | L97-L99 | **wide**: the Huawei-led team's claim, `NOT INDEPENDENTLY TESTED` on screen | | |
| 7:34-7:44 | L100-L101 | none | supply vs demand, `WIN FOR?` split | |
| 7:44-7:50 | L102-L103 | **wide**, scales on the screen behind him | | |
| 7:50-8:37 | L104-L113 | none | hawks pan, spending line, Nvidia pan, `NANOSECONDS BEHIND`, $0, $67B, 86% | Huang photo + quote card (Axios) |
| 8:37-8:57 | L114-L119 | **push-in**: both readings true; "who's winning? nobody can say"; three numbered cards on screen | | |
| 8:57-9:30 | L120-L125 | none | **map flyover** Malaysia -> Shenzhen; Feb 17 licence; training chip; ledger lands; $4B stack | |
| 9:30-9:37 | L126-L127 | **pull-out to the full office**, lamp light, wall across the map on the screen | | end |

Technique quota: ch0, ch1, ch2, ch4, ch5, ch7 (six chapters).

## Still open
- **Jensen Huang photo:** not fetched (the EP 008 search picked a wrong image). Needs an exact Commons file title picked by hand.
- **Second real clip:** if the official Senate hearing video has Huang speaking about China or Huawei, a 4-6 s clip could go in ch 6 (the Nvidia reading). Only with the exact words checked against the official video.
