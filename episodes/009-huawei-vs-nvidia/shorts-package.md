# EP 009: Shorts package (4 Shorts, each with its OWN script and own TTS)

Rules: a Short is never chopped from the long video. Each is a 25-30 s story with its own hook, build and payoff, recorded separately in Google AI Studio (Charon, same Investigative Cinema style box as the long video), rendered native vertical 1080x1920.
House style (DIRECTOR-NOTES 58): the first words are the claim, frame 0 shows the conflict with its on-screen text, stakes before every number, one bridge per Short, a question at the end that loops back to the first line. Four-colour backdrop, `captions: false`, no chapter sound, no risers. Reported items shown with `ACCORDING TO REPORTS` and the source line. Link the long video in "Related video" once it is public.
Re-check the news the day before TTS (company statements, the Feb 17 deadline).

## Schedule (proposal; the owner can move it). Pakistan = Eastern + 10 h in December
Long video proposed **Wed Dec 9, 3:00 pm ET = Thu Dec 10, 1:00 am PKT** (needs audio, Stage 2 and the render first; if later, shift everything the same amount).

| # | Short | Length | Publish (PKT) | Eastern | Why |
|---|---|---|---|---|---|
| 1 | Nvidia's China share: 95% to zero | ~26 s | Wed Dec 9, 10:00 pm | Wed 12:00 pm | strongest number, 3 h before the long video |
| 2 | The chip loophole that just closed | ~27 s | Thu Dec 10, 5:00 am | Wed 7:00 pm | evening, curiosity gap |
| 3 | 400,000 approved. 10,000 arrived. | ~25 s | Thu Dec 10, 10:00 pm | Thu 12:00 pm | midday, surprising contrast |
| 4 | Huawei's missing piece | ~27 s | Fri Dec 11, 5:00 am | Thu 7:00 pm | explainer, evergreen |

## Scripts (paste one per generation; tags per `studio/TTS-TAGS.md`)

### Short 1: Nvidia's China share: 95% to zero
Frame 0 text: **95% → 0**. Visual: Jensen Huang real photo card, a share ring draining from 95% to 0%, then three money arrows bending to a chip tagged `ASCEND`.
```
Nvidia's chief says his share of China's AI chip market went from ninety-five percent to zero. <short pause>
That's the biggest AI chipmaker, shut out of the second-biggest AI market.
And now the money is moving.
Reuters reports Tencent, Alibaba and ByteDance are shifting part of their Nvidia budgets to Huawei and their own chips.
Here's the catch. China still can't make enough of them.
So who really wins this switch? <long pause>
```
Sources on screen: Huang via Tom's Hardware / AP (CLAIMED); Reuters, Dec 2, 2026 (ACCORDING TO REPORTS).
Title: `Nvidia's China Share Went From 95% to Zero` (42) · File: `nvidia-china-share-zero-huawei.mp4`
Description: Nvidia's CEO says its China AI chip share fell from about 95% to zero, and Chinese giants are reportedly moving budgets to Huawei. Full story: (long video link) #Nvidia #Huawei #AIChips

### Short 2: The chip loophole that just closed
Frame 0 text: **RENTED, NOT BOUGHT**. Visual: a laptop on a Shenzhen pin, a dotted line across the sea to a Malaysian server hall, a door slamming on the line.
```
Chinese companies couldn't buy Nvidia's best chips, so they rented them. <short pause>
The servers sat in data centers in Malaysia and Singapore. The work came from China.
That was legal until November nineteenth.
Now a US rule says data centers anywhere need a license to serve Chinese-headquartered firms above a set limit.
Existing deals have until February seventeenth.
So where does all that computing go next? <long pause>
```
Sources on screen: BIS interim final rule, Nov 2026 (summaries: Akin Gump, Gibson Dunn).
Title: `The Nvidia Chip Loophole America Just Closed` (44) · File: `nvidia-chip-loophole-malaysia-rule.mp4`
Description: Chinese firms rented Nvidia servers in Malaysia and Singapore. A new US rule just closed that route. Full story: (long video link) #Nvidia #ChipWar #Malaysia

### Short 3: 400,000 approved. 10,000 arrived.
Frame 0 text: **400,000 vs 10,000**. Visual: a tall pile of approval slips; a compare bar that barely fills.
```
Beijing reportedly approved more than four hundred thousand Nvidia H200 chips. <short pause>
Washington had allowed the sales, with a twenty-five percent cut for the US government.
But according to reports, ByteDance and Tencent each received only around ten thousand.
Why? Beijing was also telling its companies to buy Chinese chips.
Both governments were pushing the same way.
So who was the deal really for? <long pause>
```
Sources on screen: Reuters (approvals, 2026); FT via Engadget (deliveries); CRS R48642 (25%). HEDGE: ACCORDING TO REPORTS.
Title: `400,000 Nvidia Chips Approved. Barely Any Arrived.` (50) · File: `nvidia-h200-china-approved-delivered.mp4`
Description: China reportedly approved 400,000+ Nvidia H200 chips, yet only about 10,000 each reached ByteDance and Tencent. Full story: (long video link) #Nvidia #H200 #China

### Short 4: Huawei's missing piece
Frame 0 text: **THE MISSING PIECE**. Visual: an `ASCEND` chip with four memory slots, three empty; a `<4%` bar.
```
Huawei's AI chips have a problem, and it isn't the chip. <short pause>
It's the memory stacked beside it, called HBM.
The US blocked exports of that memory to China in December 2024.
One research group, Epoch AI, estimates Huawei will make less than four percent of Nvidia's AI computing power this year.
That's the gap China's new chip budgets have to cross.
Can they cross it? <long pause>
```
Sources on screen: BIS rule, Dec 2024; Epoch AI, "Huawei's roadmap to 2031" (ESTIMATE).
Title: `Huawei's AI Chip Problem Isn't the Chip` (39) · File: `huawei-ai-chip-hbm-memory-problem.mp4`
Description: Huawei wants Nvidia's China business, but a memory chip called HBM may decide how fast it can grow. Full story: (long video link) #Huawei #AIChips #HBM

## Shorts upload names
Keyword-named copies go in `studio/out/ep009/shorts-upload/` (names above). `out/ep009/shorts.json` lists them in Stage 3.
