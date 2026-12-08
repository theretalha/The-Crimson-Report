# EP 009: Shot list

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`; `[SOUNDBITE]` lines are not numbered). Times are ESTIMATES (2.4 words/s) until Stage 2 replaces them with `src/data/ep009-timing.json`; word @times are interpolated inside each line.
Look: Vox / Johnny Harris explainer motion on the four mood colours (one per chapter, see edit-sheet), no video or image backgrounds, `captions: false`, crimson accent only. Real free-licence photos for named people (Jensen Huang, Donald Trump). Companies are text tags and pins, never logos.
Technique scenes (DIRECTOR-NOTES 62): ch0 infinite canvas (L3-L5), ch1 map flyover (L11-L21), ch2 map flyover into the data hall (L30), ch4 infinite canvas (L60-L64) + parallax SuperPoD (L73), ch5 parallax HBM (L77-L78), ch7 map flyover (L120-L124). SFX 18-24 dB under voice, no risers.
Soundbite: `[SOUNDBITE huang-smuggled]` plays after L85 (same PD-USGov Senate clip as EP 008).

## Chapter: 00 / THE MONEY MOVES  (mood: navy)

### L0 · 0.0 s
> China's three biggest tech companies are reportedly moving billions of dollars away from Nvidia.
SEE: Frame 0: navy China map with three HQ pins (Shenzhen, Hangzhou, Beijing); stacks of money slide off a generic Nvidia board toward the pins; tag `REPORTEDLY` slams on
PROP: map [built], gpu-board [CUSTOM ep009.gpu-board], money [built], tag [built]
TIMING: three@0.4 reportedly@2.5 billions@3.3 Nvidia@5.4
SOUND: impact, whoosh
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L1 · 6.3 s
> And Washington's own rules may be the reason Huawei gets that money. <long pause>
SEE: A rule sheet stamps down from a Washington pin; the money arrows bend toward an `ASCEND` chip that lights crimson
PROP: license-form [CUSTOM ep009.license-form], ascend-chip [CUSTOM ep009.ascend-chip], arrow [built]
TIMING: Washington's@6.8 rules@7.6 Huawei@9.7 money@10.9
SOUND: stamp, ping
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L2 · 11.8 s
> So did America just hand its rival a customer list?
SEE: A customer-list card with three company names slides across the map from the US side to the Ascend chip; a crimson `?` hangs over it
PROP: document [built], ascend-chip [CUSTOM ep009.ascend-chip], text [built]
TIMING: America@12.7 rival@14.3 customer@15.2
SOUND: paper

### L3 · 16.5 s
> Nvidia's chief, Jensen Huang, says his share of China's AI chip market was once about ninety-five percent.
SEE: TECHNIQUE (infinite canvas) starts: Jensen Huang real photo card; beside it a share ring fills to `95%`
PROP: card:photo [built], stat-viz [built], canvas [technique: infinite-canvas]
TIMING: Jensen@17.3 ninety-five@22.8 percent@23.2
SOUND: tick
SRC: Huang interviews via Tom's Hardware and AP, 2025-2026
HEDGE: CLAIMED

### L4 · 24.1 s
> Today he puts it at zero. <short pause>
SEE: Canvas slides right: the ring drains from 95% to `0%`, counter ticks down and stops
PROP: stat-viz [built], canvas [technique: infinite-canvas]
TIMING: zero@26.2
SOUND: tick, slam
SRC: Huang via Tom's Hardware
HEDGE: CLAIMED

### L5 · 27.1 s
> That's the world's biggest AI chipmaker, locked out of the second-biggest AI market on Earth.
SEE: Canvas pulls back: the Nvidia board sits outside a crimson line drawn around the China map; label `2ND-BIGGEST AI MARKET`
PROP: gpu-board [CUSTOM ep009.gpu-board], map [built], canvas [technique: infinite-canvas]
TIMING: chipmaker@29.2 locked@29.6 second-biggest@31.3
SOUND: whoosh

### L6 · 33.8 s
> Now that money is moving. It's heading somewhere else.
SEE: The money stack lifts off the Nvidia board and starts to drift away
PROP: money [built], gpu-board [CUSTOM ep009.gpu-board]
TIMING: money@34.7 moving@35.5 heading@36.3
SOUND: whoosh

### L7 · 38.1 s
> To Huawei, to smaller Chinese chip startups, and to chips these giants design themselves.
SEE: The drifting money splits into three arrows: to the Ascend chip, to two small startup chips, to an in-house chip drawn inside a company outline
PROP: ascend-chip [CUSTOM ep009.ascend-chip], chip [built], arrow [built]
TIMING: Huawei@38.5 startups@40.6 themselves@43.5
SOUND: tick, tick

### L8 · 44.4 s
> But there's a problem nobody in Beijing can wish away.
SEE: Beijing pin pulses; a warning outline wraps the three chips
PROP: map [built], tag [built]
TIMING: problem@45.7 Beijing@46.9
SOUND: ping

### L9 · 49.1 s
> China still can't make enough of those chips. <long pause>
SEE: A production bar for Chinese chips climbs and stops well short of a dashed demand line; the factory conveyor slows
PROP: chip-factory [CUSTOM ep009.fab], stat-viz [built]
TIMING: China@49.1 enough@50.8
SOUND: braam

### L10 · 52.9 s
> To see why that matters, start with one budget inside Tencent.
SEE: Camera dives into a Shenzhen tower outline; a ledger sheet slides out of it
PROP: budget-ledger [CUSTOM ep009.budget-ledger], map [built]
TIMING: budget@56.3 Tencent@57.1
SOUND: whoosh, paper

## Chapter: 01 / THE BUDGET  (mood: forest)

### L11 · 58.0 s
> On December second, Reuters published an exclusive. It cites four people familiar with the plans.
SEE: TECHNIQUE (map flyover) begins over China. A Reuters headline clip slides in with four grey source silhouettes
PROP: headline-clip [built], silhouette [built], canvas [technique: map-flyover]
TIMING: December@58.4 Reuters@59.3 exclusive@60.5 four@61.8
SOUND: paper
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L12 · 64.8 s
> Start with Tencent. It's the company behind WeChat.
SEE: Map flyover dives to Shenzhen: Tencent pin; a chat-bubble icon labelled `WECHAT`
PROP: map [built], icon [built], canvas [technique: map-flyover]
TIMING: Tencent@65.6 WeChat@67.7
SOUND: whoosh

### L13 · 68.6 s
> Reuters' sources say it had planned to spend at least thirty billion yuan on Nvidia chips in 2027.
SEE: Ledger row `NVIDIA 2027` draws on; the yuan figure ticks up to `≥ ¥30 BN`
PROP: budget-ledger [CUSTOM ep009.budget-ledger], gpu-board [CUSTOM ep009.gpu-board]
TIMING: Reuters'@68.6 thirty@72.8 yuan@73.6 2027@75.7
SOUND: tick, tick
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L14 · 76.6 s
> That's about four point two billion dollars, from one buyer, in one year. <short pause>
SEE: The figure flips to `≈ $4.2 BN`; small tags `1 BUYER · 1 YEAR`
PROP: stat-viz [built], money [built]
TIMING: four@77.4 billion@78.7 buyer@80.3 year@81.6
SOUND: tick
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L15 · 82.5 s
> Now, reportedly, up to half of that money could move to Chinese suppliers.
SEE: The ledger row tears in half; the right half slides along an arrow toward a box labelled `CHINESE SUPPLIERS`; tag `UP TO HALF`
PROP: budget-ledger [CUSTOM ep009.budget-ledger], arrow [built], tag [built]
TIMING: reportedly@82.9 half@84.2 suppliers@87.5
SOUND: paper, whoosh
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L16 · 88.4 s
> So who gets it?
SEE: A crimson `?` drops into the empty half of the row
PROP: budget-ledger [CUSTOM ep009.budget-ledger], text [built]
TIMING: who@88.8
SOUND: tick

### L17 · 90.6 s
> Huawei stays Tencent's biggest domestic supplier, according to the report.
SEE: The Ascend chip slides into the empty half; tag `#1 DOMESTIC SUPPLIER`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], tag [built]
TIMING: Huawei@90.6 biggest@91.8 report@94.3
SOUND: ping
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L18 · 95.3 s
> And shares of Enflame, a Tencent-backed chip startup, jumped about twenty percent on the news.
SEE: Small stock chart labelled `ENFLAME` spikes about +20%
PROP: stock-chart [built]
TIMING: shares@95.7 Enflame@96.5 twenty@99.4
SOUND: tick
SRC: Reuters via TechNode, Dec 2-3, 2026
HEDGE: ACCORDING TO REPORTS

### L19 · 102.0 s
> Now look up the coast to Hangzhou. Alibaba had set aside even more, the report says.
SEE: Map flyover up the coast to Hangzhou: Alibaba pin; a longer ledger row with `EVEN MORE (amount not given)`
PROP: map [built], budget-ledger [CUSTOM ep009.budget-ledger], canvas [technique: map-flyover]
TIMING: coast@103.7 Hangzhou@104.5 Alibaba@104.9 more@107.0
SOUND: whoosh
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L20 · 109.2 s
> Part of that is moving to T-Head. That's Alibaba's own chip unit.
SEE: An in-house chip rises from the Alibaba pin, tag `T-HEAD`
PROP: chip [built], tag [built]
TIMING: T-Head@111.7 chip@113.3
SOUND: ping

### L21 · 114.7 s
> ByteDance, the owner of TikTok, is reportedly designing its own chips too.
SEE: Map flyover to Beijing: ByteDance pin; a chip blueprint draws on line by line
PROP: map [built], chip [built], canvas [technique: map-flyover]
TIMING: ByteDance@114.7 TikTok@116.3 designing@117.6
SOUND: whoosh, marker
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L22 · 120.2 s
> It's also buying from Huawei and from Cambricon, a chip designer in Beijing.
SEE: Two chips arrive at the ByteDance pin, tagged `HUAWEI` and `CAMBRICON`
PROP: chip [built], ascend-chip [CUSTOM ep009.ascend-chip], tag [built]
TIMING: buying@121.0 Huawei@121.8 Cambricon@123.1
SOUND: tick, tick
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L23 · 126.1 s
> Here's what the report doesn't say. <short pause>
SEE: The report sheet; a magnifier passes over blank areas
PROP: letter [built], text [built]
TIMING: report@127.3 doesn't@127.8
SOUND: paper

### L24 · 129.1 s
> The amounts aren't final. The three companies didn't respond, and Nvidia declined to comment.
SEE: Stamps land on the ledger: `NOT FINAL`, `NO RESPONSE` (x3), `NVIDIA: DECLINED TO COMMENT`
PROP: stamp [built], budget-ledger [CUSTOM ep009.budget-ledger]
TIMING: amounts@129.5 final@130.3 respond@132.4 declined@133.7
SOUND: stamp, stamp
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L25 · 135.4 s
> So this is a plan described by sources. It isn't a signed purchase order.
SEE: Split screen: left `PLAN (SOURCES)`, right `SIGNED PURCHASE ORDER` crossed out
PROP: split-compare [built], document [built]
TIMING: plan@137.1 sources@138.3 signed@140.0
SOUND: marker

### L26 · 141.8 s
> But why would three of the richest buyers on Earth walk away from the best chips money can buy? <long pause>
SEE: The three company pins turn away from a glowing top-end Nvidia board
PROP: gpu-board [CUSTOM ep009.gpu-board], map [built]
TIMING: richest@144.3 walk@145.9 best@147.6 chips@148.0
SOUND: whoosh

### L27 · 150.2 s
> The answer starts in Malaysia.
SEE: Map swings south; a pin drops on Malaysia
PROP: map [built], flag [built]
TIMING: Malaysia@151.8
SOUND: ping

## Chapter: 02 / THE RENTED ROUTE  (mood: plum)

### L28 · 152.8 s
> For years, Chinese firms had a simple workaround.
SEE: Map of China and Southeast Asia; label `THE WORKAROUND` writes on
PROP: map [built], text [built]
TIMING: years@153.2 Chinese@153.6 workaround@155.7
SOUND: marker

### L29 · 156.6 s
> They couldn't buy Nvidia's best chips. But they could rent them.
SEE: Left: the Nvidia board behind a ban stamp (can't buy); right: a `FOR RENT` tag swings onto it
PROP: gpu-board [CUSTOM ep009.gpu-board], ban-stamp [built], tag [built]
TIMING: couldn't@157.0 rent@160.3
SOUND: stamp, tick

### L30 · 161.7 s
> Data centers in Malaysia and Singapore filled their racks with Nvidia servers.
SEE: TECHNIQUE (map flyover): fly into a Malaysian data hall; racks fill with Nvidia boards
PROP: rack [built], gpu-board [CUSTOM ep009.gpu-board], map [built], canvas [technique: map-flyover]
TIMING: Data@161.7 Malaysia@162.9 Singapore@163.8 racks@165.0 servers@166.3
SOUND: whoosh, keys

### L31 · 167.2 s
> A Chinese company could log in from Shenzhen and use them like its own.
SEE: A laptop on a Shenzhen pin sends a dotted line across the sea to the racks
PROP: remote-link [CUSTOM ep009.remote-link], map [built]
TIMING: Chinese@167.6 log@168.8 Shenzhen@170.1
SOUND: ping

### L32 · 173.5 s
> The chips never left Malaysia. Only the work crossed the sea.
SEE: The chips stay locked inside the hall; only small data packets fly across the sea
PROP: remote-link [CUSTOM ep009.remote-link], rack [built]
TIMING: chips@173.9 Malaysia@175.2 work@176.4 sea@177.7
SOUND: tick, tick

### L33 · 178.6 s
> It was legal. <short pause> Until last month.
SEE: Stamp `LEGAL` on the link; a calendar reads `UNTIL NOV 2026`
PROP: remote-link [CUSTOM ep009.remote-link], stamp [built], clock-calendar [built]
TIMING: legal@179.4 Until@179.8
SOUND: stamp

### L34 · 181.6 s
> On November nineteenth, Washington closed that door.
SEE: Calendar flips to `NOV 19`; a door slams shut across the link
PROP: door [built], clock-calendar [built], remote-link [CUSTOM ep009.remote-link]
TIMING: November@182.0 nineteenth@182.4 Washington@182.8 door@184.1
SOUND: slam
SRC: Federal Register interim final rule, Nov 2026 (via Akin Gump, Gibson Dunn)

### L35 · 185.0 s
> A new Commerce Department rule now covers data centers anywhere in the world.
SEE: Rule card `ADDRESSING REMOTE ACCESS TO ADVANCED SEMICONDUCTORS` (real rule title, source line); data-hall pins light up worldwide
PROP: document [built], map [built]
TIMING: Commerce@185.8 rule@186.7 data@187.9 world@190.0
SOUND: paper, ping
SRC: BIS interim final rule, effective Nov 19, 2026

### L36 · 190.9 s
> If they serve a company headquartered in China above a set computing limit, they need a US license.
SEE: Licence form fills: `HQ: CHINA`, `COMPUTE > LIMIT`, then `US LICENSE REQUIRED` slams
PROP: license-form [CUSTOM ep009.license-form]
TIMING: serve@191.8 headquartered@193.0 limit@195.9 license@198.0
SOUND: marker, stamp
SRC: BIS rule via Willkie, Gibson Dunn

### L37 · 198.9 s
> Existing deals get ninety days. That deadline is February seventeenth, 2027. <short pause>
SEE: Countdown `90 DAYS` runs to a calendar page `FEB 17, 2027`
PROP: clock-calendar [built], text [built]
TIMING: Existing@198.9 ninety@200.2 February@202.3 2027@203.1
SOUND: tick, tick
SRC: BIS rule via Akin Gump

### L38 · 204.0 s
> The same rule adds five countries that now need a license for these chips.
SEE: The licence form stamps across five country pins
PROP: license-form [CUSTOM ep009.license-form], map [built]
TIMING: five@205.7 license@208.2
SOUND: stamp
SRC: BIS rule via The Register, Nov 17, 2026

### L39 · 210.3 s
> Malaysia, Singapore, Thailand, Indonesia and Brazil.
SEE: Five flags drop in one by one: Malaysia, Singapore, Thailand, Indonesia, Brazil
PROP: flag [built]
TIMING: Malaysia@210.3 Singapore@210.8 Thailand@211.2 Indonesia@211.6 Brazil@212.4
SOUND: tick, tick, tick
SRC: BIS rule via Akin Gump

### L40 · 213.3 s
> That's the rented route, shut. And buying was never simple either.
SEE: The rented route line is cut; a second arrow labelled `BUY` appears beside it
PROP: route [built], text [built]
TIMING: rented@214.2 shut@215.0 buying@215.8
SOUND: slam

### L41 · 218.4 s
> In December 2025, President Trump allowed sales of Nvidia's H200 chip to approved Chinese buyers.
SEE: Donald Trump real photo card (official portrait); an Nvidia board tagged `H200 · APPROVED BUYERS`
PROP: card:photo [built], gpu-board [CUSTOM ep009.gpu-board], tag [built]
TIMING: December@218.8 2025@219.3 Trump@220.1 H200@222.2 approved@223.4
SOUND: paper
SRC: CRS R48642; BIS rule effective Jan 15, 2026

### L42 · 225.2 s
> The US government would take a twenty-five percent cut of each sale.
SEE: A 25% slice of a pie swings to a US-government icon
PROP: stat-viz [built], icon [built]
TIMING: government@226.0 twenty-five@227.7 cut@228.5
SOUND: tick
SRC: CRS R48642

### L43 · 230.7 s
> Beijing reportedly approved more than four hundred thousand of them. <short pause>
SEE: Counter ticks to `400,000+ APPROVED`; a tall pile of approval slips
PROP: stat-viz [built], license-form [CUSTOM ep009.license-form]
TIMING: Beijing@230.7 reportedly@231.1 four@232.8 thousand@233.6
SOUND: tick
SRC: Reuters, early 2026
HEDGE: ACCORDING TO REPORTS

### L44 · 235.3 s
> But according to reports, ByteDance and Tencent each received only around ten thousand.
SEE: Compare bars: `400,000+ approved` vs `~10,000 ByteDance` and `~10,000 Tencent` received
PROP: compare [built]
TIMING: reports@236.6 ByteDance@237.0 Tencent@237.8 Tencent@237.8
SOUND: tick, slam
SRC: FT via Engadget; National Interest
HEDGE: ACCORDING TO REPORTS

### L45 · 241.3 s
> Approved on paper. Barely delivered.
SEE: Stamp `APPROVED` lands on paper; a trickle of two chips falls out of it
PROP: stamp [built], document [built], chip [built]
TIMING: Approved@241.3 Barely@242.5
SOUND: stamp

### L46 · 243.8 s
> So why would buyers with approvals in hand take so few? <long pause>
SEE: A crimson `?` over the thinned pile of approval slips
PROP: license-form [CUSTOM ep009.license-form], text [built]
TIMING: buyers@245.1 approvals@245.9 few@248.0
SOUND: tick

### L47 · 248.9 s
> The answer isn't in Washington.
SEE: Camera pans off the Washington pin and across the Pacific to Beijing
PROP: map [built]
TIMING: answer@249.3 Washington@250.6
SOUND: whoosh

## Chapter: 03 / BEIJING'S ORDERS  (mood: slate)

### L48 · 251.5 s
> In September 2025, China's internet regulator reportedly sent big tech firms a message.
SEE: Beijing pin; a sealed message card labelled `CAC` slides toward three company pins
PROP: map [built], document [built], tag [built]
TIMING: September@251.9 2025@252.3 regulator@253.6 reportedly@254.0 message@256.5
SOUND: paper
SRC: Financial Times via TechCrunch, Sep 2025
HEDGE: ACCORDING TO REPORTS

### L49 · 257.4 s
> According to the Financial Times, the order was simple. Stop buying and testing one Nvidia chip made for China.
SEE: Order card `STOP BUYING · STOP TESTING` lands on an Nvidia board tagged `CHINA MODEL`
PROP: document [built], gpu-board [CUSTOM ep009.gpu-board], stamp [built]
TIMING: Financial@258.7 order@259.9 Stop@261.2 Nvidia@263.3
SOUND: stamp
SRC: Financial Times via TechCrunch, Sep 2025
HEDGE: ACCORDING TO REPORTS

### L50 · 265.8 s
> That chip was designed to fit inside American rules. Beijing didn't want it anyway.
SEE: The board slots exactly into a dashed `US RULES` outline; then a Beijing arrow pushes it out
PROP: gpu-board [CUSTOM ep009.gpu-board], arrow [built]
TIMING: designed@267.1 rules@269.2 Beijing@269.6
SOUND: tick, whoosh

### L51 · 272.2 s
> Two months later, Reuters reported a second order. <short pause>
SEE: Reuters headline clip slides in, `NOV 2025`
PROP: headline-clip [built], clock-calendar [built]
TIMING: months@272.6 Reuters@273.4 second@274.7
SOUND: paper
SRC: Reuters, Nov 2025
HEDGE: ACCORDING TO REPORTS

### L52 · 276.0 s
> New data centers built with state money must use only Chinese AI chips.
SEE: A data hall with a `STATE-FUNDED` tag; its racks accept only chips tagged `CHINESE`
PROP: rack [built], chip [built], tag [built]
TIMING: data@276.4 state@278.1 Chinese@280.2
SOUND: tick
SRC: Reuters, Nov 2025
HEDGE: ACCORDING TO REPORTS

### L53 · 281.9 s
> Think about what that means.
SEE: Split board: US flag on the left, China flag on the right
PROP: flag [built], split-compare [built]
TIMING: Think@281.9 means@283.6
SOUND: tick

### L54 · 284.5 s
> Two governments that agree on almost nothing are pushing the same way.
SEE: Two arrows, one from each flag, point the same way: away from the Nvidia board
PROP: arrow [built], map [built]
TIMING: governments@284.9 same@288.7
SOUND: whoosh

### L55 · 290.0 s
> Washington limits what Nvidia sells. Beijing limits what its firms buy.
SEE: Split: a Washington valve closes on `SELL`, a Beijing valve closes on `BUY`, the Nvidia board between them
PROP: split-compare [built], gpu-board [CUSTOM ep009.gpu-board]
TIMING: Washington@290.0 sells@291.7 Beijing@292.1 buy@294.2
SOUND: tick, tick

### L56 · 295.1 s
> Reports say Beijing's H200 approvals also came with conditions that were never fully settled.
SEE: An H200 approval slip with a conditions checklist; two boxes stay blank, tag `UNSETTLED`
PROP: license-form [CUSTOM ep009.license-form], document [built]
TIMING: Reports@295.1 H200@296.3 conditions@298.4 settled@300.5
SOUND: marker
SRC: Reuters, 2026
HEDGE: ACCORDING TO REPORTS

### L57 · 301.4 s
> For a buyer planning a data center, that's hard to bet on.
SEE: A data-center blueprint with a crimson `?`; a coin hovers and does not drop
PROP: rack [built], text [built]
TIMING: buyer@302.3 data@303.5 bet@305.6
SOUND: tick

### L58 · 306.9 s
> That explains the missing H200s. It doesn't explain the next step.
SEE: The missing-H200 counter closes with a tick; an arrow points to the next step
PROP: gpu-board [CUSTOM ep009.gpu-board], stamp [built]
TIMING: explains@307.3 H200s@308.6 next@310.7
SOUND: tick

### L59 · 312.0 s
> If Nvidia's out, what goes into those racks instead? <long pause>
SEE: Rows of racks with empty slots glowing
PROP: rack-missing [built], rack [built]
TIMING: Nvidia's@312.4 racks@314.9
SOUND: braam

## Chapter: 04 / THE CHALLENGER  (mood: navy)

### L60 · 316.3 s
> Meet the chip China is betting on. Huawei's Ascend.
SEE: TECHNIQUE (infinite canvas) starts: the Ascend chip lands centre with overshoot, tag `HUAWEI ASCEND`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], canvas [technique: infinite-canvas]
TIMING: chip@317.1 China@317.5 Huawei's@319.2 Ascend@319.6
SOUND: impact

### L61 · 320.5 s
> Huawei isn't new to this fight. The US put it on a trade blacklist back in 2019.
SEE: Canvas slides left to 2019: a trade-list page with a `HUAWEI` line stamped
PROP: document [built], stamp [built], timeline [built], canvas [technique: infinite-canvas]
TIMING: fight@322.6 US@323.4 blacklist@325.9 2019@327.2
SOUND: stamp
SRC: US Commerce Entity List, May 2019

### L62 · 328.1 s
> A year later, Taiwan's TSMC had to stop making chips for it. <short pause>
SEE: Canvas slides to 2020: a chip factory on a Taiwan pin rolls its shutter down
PROP: chip-factory [CUSTOM ep009.fab], map [built], timeline [built], canvas [technique: infinite-canvas]
TIMING: year@328.5 TSMC@329.8 stop@331.0 making@331.4
SOUND: slam
SRC: US rules, Sep 2020 (public record)

### L63 · 333.6 s
> That could've ended Huawei's chip plans. It didn't.
SEE: The Huawei line on the timeline flickers, then relights
PROP: ascend-chip [CUSTOM ep009.ascend-chip], timeline [built]
TIMING: could've@334.0 ended@334.4 didn't@336.5
SOUND: tick

### L64 · 337.4 s
> Huawei moved production to SMIC, China's biggest chip factory.
SEE: Canvas slides to a SMIC chip factory on a Shanghai pin; its conveyor starts
PROP: chip-factory [CUSTOM ep009.fab], map [built], canvas [technique: infinite-canvas]
TIMING: Huawei@337.4 production@338.2 SMIC@339.1 factory@340.8
SOUND: whoosh

### L65 · 341.7 s
> And the money is starting to show.
SEE: A money counter starts to climb
PROP: money [built], stat-viz [built]
TIMING: money@342.5 show@344.2
SOUND: tick

### L66 · 345.1 s
> Huawei reportedly expects about twelve billion dollars from AI chips this year.
SEE: Bar `2026: ~$12 BN` grows
PROP: stat-viz [built], money [built]
TIMING: Huawei@345.1 reportedly@345.5 twelve@346.8 billion@347.2
SOUND: tick
SRC: Tom's Hardware (citing reports), 2026
HEDGE: ACCORDING TO REPORTS

### L67 · 350.6 s
> That's up from about seven and a half billion in 2025. <short pause>
SEE: A shorter bar `2025: ~$7.5 BN` grows beside it
PROP: stat-viz [built]
TIMING: seven@352.3 2025@354.8
SOUND: tick
SRC: Tom's Hardware
HEDGE: ACCORDING TO REPORTS

### L68 · 355.7 s
> It's small next to Nvidia. But every dollar comes from a market Nvidia can't reach.
SEE: Compare: tiny Huawei bar vs huge Nvidia bar; then a wall around China keeps the Nvidia bar outside
PROP: compare [built], map [built]
TIMING: small@356.1 Nvidia@357.3 market@360.2
SOUND: slam

### L69 · 362.4 s
> Huawei's roadmap put its newest chip, the Ascend 950, into production this year.
SEE: Roadmap timeline: `ASCEND 950 · 2026 · PRODUCTION`
PROP: timeline [built], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: roadmap@362.8 Ascend@365.3 950@365.8 production@366.6
SOUND: tick
SRC: Huawei roadmap via Reuters
HEDGE: CLAIMED

### L70 · 368.3 s
> A bigger version built for training is due before the year ends. Another follows in 2027.
SEE: Roadmap extends: `TRAINING VERSION · Q4 2026`, `NEXT · 2027`
PROP: timeline [built], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: training@370.4 year@372.5 2027@374.6
SOUND: tick, tick
SRC: Huawei roadmap via Epoch AI
HEDGE: CLAIMED

### L71 · 375.5 s
> So how does a weaker chip compete?
SEE: One small Ascend chip beside one big Nvidia board; a crimson `?`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], gpu-board [CUSTOM ep009.gpu-board], compare [built]
TIMING: weaker@377.2 compete@378.0
SOUND: tick

### L72 · 378.9 s
> One Ascend chip can't match Nvidia's best. So Huawei doesn't fight one on one.
SEE: Side by side: the Nvidia board is bigger; the Ascend chip steps aside
PROP: ascend-chip [CUSTOM ep009.ascend-chip], gpu-board [CUSTOM ep009.gpu-board], compare [built]
TIMING: Ascend@379.3 match@380.6 Nvidia's@381.0
SOUND: whoosh

### L73 · 385.3 s
> It wires thousands of them together into one giant cluster. It calls that a SuperPoD.
SEE: TECHNIQUE (parallax 2.5D): thousands of Ascend chips snap into cabinets; cables draw on until one cluster glows, tag `SUPERPOD`
PROP: superpod [CUSTOM ep009.superpod], ascend-chip [CUSTOM ep009.ascend-chip], canvas [technique: parallax]
TIMING: wires@385.7 thousands@386.1 cluster@389.0 SuperPoD@391.1
SOUND: keys, ping

### L74 · 392.0 s
> Huawei says the whole cluster can rival Nvidia's biggest systems. <short pause>
SEE: Cluster beside a big Nvidia system; tag `HUAWEI CLAIM`
PROP: superpod [CUSTOM ep009.superpod], compare [built], tag [built]
TIMING: Huawei@392.0 cluster@393.7 rival@394.5 systems@395.8
SOUND: tick
SRC: Huawei
HEDGE: CLAIMED

### L75 · 396.7 s
> It burns more power to get there. China has power to spare.
SEE: The cluster's power meter climbs high
PROP: superpod [CUSTOM ep009.superpod], stat-viz [built]
TIMING: burns@397.1 power@397.9 spare@401.3
SOUND: tick

### L76 · 402.2 s
> That answers what goes into the racks. But can Huawei make enough of them?
SEE: Racks fill with Ascend clusters; then a crimson `?` over a factory output counter
PROP: rack [built], superpod [CUSTOM ep009.superpod], chip-factory [CUSTOM ep009.fab]
TIMING: racks@404.7 Huawei@405.9 make@406.3
SOUND: tick

## Chapter: 05 / THE CATCH  (mood: forest)

### L77 · 408.5 s
> Here's the catch. <short pause>
SEE: Camera pushes toward the Ascend chip; label `THE CATCH` writes on
PROP: text [built], canvas [technique: parallax]
TIMING: catch@409.3
SOUND: braam

### L78 · 410.3 s
> Every AI chip needs a special kind of memory stacked right beside it. It's called HBM.
SEE: TECHNIQUE (parallax 2.5D): memory layers drop one by one beside the chip die; label `HBM`
PROP: hbm-stack [CUSTOM ep009.hbm-stack], ascend-chip [CUSTOM ep009.ascend-chip], canvas [technique: parallax]
TIMING: chip@411.1 memory@413.6 stacked@414.0 HBM@416.5
SOUND: tick, tick

### L79 · 417.4 s
> Without it, the chip waits for data and sits idle.
SEE: Data arrows stop at the die; the chip's activity light dims
PROP: hbm-stack [CUSTOM ep009.hbm-stack], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: Without@417.4 waits@419.1 idle@421.2
SOUND: tick

### L80 · 422.1 s
> The US blocked exports of that memory to China in December 2024.
SEE: A crate of memory stacks under a US ban stamp; calendar `DEC 2024`
PROP: hbm-stack [CUSTOM ep009.hbm-stack], ban-stamp [built], clock-calendar [built]
TIMING: blocked@422.9 memory@424.6 China@425.4 December@426.3 2024@426.7
SOUND: stamp
SRC: BIS rule, Dec 2, 2024

### L81 · 427.6 s
> China's memory makers? Still catching up.
SEE: A Chinese memory stack grows slowly beside a progress bar
PROP: hbm-stack [CUSTOM ep009.hbm-stack], stat-viz [built]
TIMING: memory@428.0 Still@428.8
SOUND: tick

### L82 · 430.6 s
> And the shortage is already showing up in prices.
SEE: A price tag swings onto the memory stack
PROP: hbm-stack [CUSTOM ep009.hbm-stack], tag [built]
TIMING: shortage@431.4 prices@433.9
SOUND: tick

### L83 · 434.8 s
> Huawei and Cambricon reportedly raised their chip prices as memory costs climbed.
SEE: Price tags on the Ascend chip and a `CAMBRICON` chip tick upward
PROP: ascend-chip [CUSTOM ep009.ascend-chip], chip [built], tag [built]
TIMING: Huawei@434.8 Cambricon@435.7 reportedly@436.1 prices@437.8
SOUND: tick, tick
SRC: The Standard; TrendForce, Nov 3, 2026
HEDGE: ACCORDING TO REPORTS

### L84 · 440.3 s
> According to TrendForce, some of that memory has reportedly been smuggled in, hidden inside server packages.
SEE: A server box opens; memory stacks are hidden inside; `ACCORDING TO REPORTS` banner
PROP: crates [built], hbm-stack [CUSTOM ep009.hbm-stack]
TIMING: TrendForce@441.2 reportedly@443.7 smuggled@444.5 packages@446.6
SOUND: paper, stamp
SRC: TrendForce, Nov 3, 2026
HEDGE: ACCORDING TO REPORTS

### L85 · 447.5 s
> On December third, Nvidia's own chief told senators that hardware does slip through.
SEE: Jensen Huang real photo card, `SENATE · DEC 3, 2026` tag; sets up his own voice
PROP: card:photo [built], clock-calendar [built]
TIMING: December@447.9 Nvidia's@448.8 senators@450.4 hardware@451.3
SOUND: paper
SRC: US Senate hearing, Dec 3, 2026 (PD-USGov)

### L86 · 453.4 s
> <whispers> How much? Nobody outside the trade can say.
SEE: Crimson `???` over the opened box
PROP: crates [built], text [built]
TIMING: much@453.8 Nobody@454.3
SOUND: tick

### L87 · 457.3 s
> One research group, Epoch AI, has tried to measure the gap.
SEE: Name card `EPOCH AI`; a measuring tape stretches between two bars
PROP: compare [built], text [built]
TIMING: research@457.7 Epoch@458.5 gap@461.4
SOUND: tick

### L88 · 462.3 s
> It estimates Huawei will make less than four percent of Nvidia's AI computing power this year. <short pause>
SEE: Bar: Huawei `< 4%` of Nvidia's AI computing power
PROP: stat-viz [built], compare [built]
TIMING: estimates@462.8 Huawei@463.2 four@465.3 Nvidia's@466.5
SOUND: slam
SRC: Epoch AI, Huawei's roadmap to 2031
HEDGE: ESTIMATE

### L89 · 469.5 s
> Four percent. That's the gap these new budgets have to cross.
SEE: The 4% sliver; the budget ledger from chapter 1 floats over the gap
PROP: stat-viz [built], budget-ledger [CUSTOM ep009.budget-ledger]
TIMING: Four@469.5 budgets@472.4 cross@473.7
SOUND: whoosh

### L90 · 474.6 s
> And memory isn't the only wall.
SEE: A second wall rises behind the memory stack
PROP: hbm-stack [CUSTOM ep009.hbm-stack], text [built]
TIMING: memory@475.0 wall@476.7
SOUND: slam

### L91 · 477.6 s
> SMIC can't buy the most advanced Dutch chipmaking machines. They're barred from China.
SEE: A chipmaking machine on a Netherlands pin with tag `BARRED: CHINA`; the SMIC factory outline has an empty bay
PROP: dutch-machine [CUSTOM ep009.dutch-machine], ban-stamp [built], chip-factory [CUSTOM ep009.fab]
TIMING: SMIC@477.6 Dutch@480.1 machines@480.9 China@482.6
SOUND: stamp
SRC: Dutch export rules (public record)

### L92 · 483.5 s
> So Huawei's chips are made the harder way, with more steps and, reportedly, more chips thrown away.
SEE: Factory line with extra steps; some chips drop into a reject bin, tag `REPORTEDLY`
PROP: chip-factory [CUSTOM ep009.fab], ascend-chip [CUSTOM ep009.ascend-chip], tag [built]
TIMING: chips@484.3 harder@486.0 steps@487.7 reportedly@488.5
SOUND: tick, tick
SRC: Industry reports (yields)
HEDGE: ACCORDING TO REPORTS

### L93 · 491.1 s
> Then there's the software. <short pause>
SEE: A wall of code lines starts to rise
PROP: cuda-wall [CUSTOM ep009.cuda-wall]
TIMING: software@492.3
SOUND: keys

### L94 · 493.3 s
> Nvidia launched CUDA in 2007. That's nearly twenty years of software built around it.
SEE: Year ruler 2007 -> 2026; the code wall builds higher row by row
PROP: cuda-wall [CUSTOM ep009.cuda-wall], timeline [built]
TIMING: Nvidia@493.3 CUDA@494.1 2007@494.9 twenty@496.2
SOUND: keys, tick
SRC: Nvidia (public record)

### L95 · 499.6 s
> In August 2025, DeepSeek reportedly tried training a new model on Huawei chips and fell back to Nvidia.
SEE: Text card `DEEPSEEK`; a model box moves onto the Ascend chip, then slides back to an Nvidia board
PROP: ascend-chip [CUSTOM ep009.ascend-chip], gpu-board [CUSTOM ep009.gpu-board], arrow [built], text [built]
TIMING: August@500.0 2025@500.4 DeepSeek@500.8 reportedly@501.3 Huawei@504.2 Nvidia@506.7
SOUND: whoosh
SRC: Financial Times via Tom's Hardware, Aug 2025
HEDGE: ACCORDING TO REPORTS

### L96 · 507.6 s
> Can Chinese AI even run on Chinese chips? <long pause>
SEE: A model box hovers over the Ascend chip; crimson `?`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], text [built]
TIMING: Chinese@508.0 AI@508.4 chips@510.5
SOUND: tick

### L97 · 511.4 s
> A Huawei-led team says yes.
SEE: Tag `HUAWEI-LED TEAM: YES` with a `CLAIMED` stamp
PROP: text [built], stamp [built], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: Huawei-led@511.8 yes@513.1
SOUND: stamp
SRC: Shenzhen government via Tom's Hardware
HEDGE: CLAIMED

### L98 · 514.0 s
> It says it ran the final training stage of a DeepSeek model on more than a thousand Ascend chips.
SEE: A grid of 1,000+ Ascend chips with the model box on top; counter `1,000+`
PROP: superpod [CUSTOM ep009.superpod], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: final@516.1 DeepSeek@518.2 thousand@520.7 Ascend@521.1
SOUND: tick
SRC: Shenzhen government via Tom's Hardware
HEDGE: CLAIMED

### L99 · 522.4 s
> That's the team's own claim. Nobody outside has tested it yet.
SEE: Stamp `NOT INDEPENDENTLY TESTED`
PROP: stamp [built], text [built]
TIMING: claim@524.1 Nobody@524.5 tested@525.8
SOUND: stamp

### L100 · 527.5 s
> Even Reuters' sources say China's own supply can't keep pace with what these companies want.
SEE: Supply bar vs demand bar; supply falls short
PROP: stat-viz [built], chip [built]
TIMING: Reuters'@527.9 supply@530.0 companies@532.9
SOUND: tick
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L101 · 534.3 s
> So is this switch a win for Washington, or for Huawei?
SEE: Split: US flag vs the Ascend chip, `WIN FOR?`
PROP: split-compare [built], flag [built], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: switch@535.5 Washington@537.2 Huawei@538.4
SOUND: whoosh

## Chapter: 06 / TWO READINGS  (mood: plum)

### L102 · 539.3 s
> There are two fair readings.
SEE: Balance scales draw on with two empty pans
PROP: scales [built]
TIMING: two@540.2 fair@540.6 readings@541.0
SOUND: tick

### L103 · 541.9 s
> The first comes from export-control hawks in Washington.
SEE: Left pan: a group of grey silhouettes labelled `EXPORT-CONTROL HAWKS · WASHINGTON`
PROP: scales [built], silhouette [built]
TIMING: first@542.3 export-control@543.6 Washington@544.8
SOUND: tick
SRC: analysts and officials (public statements)

### L104 · 545.8 s
> The rules work, they say. Chinese firms are being pushed onto slower, scarcer chips.
SEE: A speed dial on the Ascend chip drops to slow; tag `SCARCER`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], stat-viz [built]
TIMING: rules@546.2 slower@550.3 scarcer@550.8
SOUND: tick

### L105 · 552.1 s
> Reuters' sources back part of that. China's total AI spending is expected to slow.
SEE: Spending line bends down, tag `EXPECTED`
PROP: stat-viz [built], tag [built]
TIMING: Reuters'@552.1 spending@555.8 slow@557.5
SOUND: tick
SRC: Reuters exclusive, Dec 2, 2026 (four sources)
HEDGE: ACCORDING TO REPORTS

### L106 · 558.4 s
> If your goal is to slow China's AI, that's what success looks like. <long pause>
SEE: Check mark `GOAL: SLOW CHINA'S AI` drops into the left pan
PROP: scales [built], text [built]
TIMING: goal@559.3 success@562.6
SOUND: marker

### L107 · 564.3 s
> The second comes from Nvidia.
SEE: Right pan: an Nvidia board drops in
PROP: scales [built], gpu-board [CUSTOM ep009.gpu-board]
TIMING: second@564.8 Nvidia@566.0
SOUND: tick
WHY: The two readings were introduced on the scales at L102; the right pan is reading two.

### L108 · 566.9 s
> In November 2025, Huang said China is nanoseconds behind America in AI.
SEE: Jensen Huang real photo card; pull quote `NANOSECONDS BEHIND`
PROP: card:photo [built], text [built]
TIMING: November@567.3 2025@567.8 Huang@568.2 nanoseconds@569.8 America@570.7
SOUND: paper
SRC: Axios, Nov 5, 2025

### L109 · 572.4 s
> His argument is simple. Every chip Nvidia can't sell there becomes an order for Huawei.
SEE: Each unsold Nvidia board flips into an `ORDER: HUAWEI` slip
PROP: gpu-board [CUSTOM ep009.gpu-board], ascend-chip [CUSTOM ep009.ascend-chip], document [built]
TIMING: argument@572.8 chip@574.5 sell@575.8 order@577.4 Huawei@578.3
SOUND: tick, tick
SRC: Huang, public remarks

### L110 · 579.2 s
> In June, Huang said Nvidia still hadn't made money from H200 sales in China.
SEE: Counter `H200 REVENUE IN CHINA: $0`
PROP: stat-viz [built], gpu-board [CUSTOM ep009.gpu-board], money [built]
TIMING: June@579.6 Huang@580.0 money@582.5 H200@583.3
SOUND: tick
SRC: AP via ABC News, June 2026

### L111 · 585.5 s
> Its own forecast now assumes zero data center sales there. <short pause>
SEE: Forecast sheet; the China row reads `$0`
PROP: document [built], stat-viz [built]
TIMING: forecast@586.3 zero@587.6 data@588.0
SOUND: marker
SRC: Nvidia guidance via Motley Fool, Sep 2026

### L112 · 590.2 s
> And the prize keeps growing.
SEE: A market bar starts to grow
PROP: stat-viz [built]
TIMING: prize@591.0 growing@591.8
SOUND: tick

### L113 · 592.8 s
> Morgan Stanley expects China's AI chip market to reach about sixty-seven billion dollars by 2030.
SEE: Bar to `~$67 BN · 2030`
PROP: stat-viz [built], money [built]
TIMING: Morgan@592.8 sixty-seven@596.9 billion@597.3 2030@598.6
SOUND: tick
SRC: Morgan Stanley via reports
HEDGE: ESTIMATE

### L114 · 599.5 s
> It estimates about eighty-six percent of that would go to Chinese suppliers.
SEE: Pie: `86%` to Chinese suppliers
PROP: stat-viz [built]
TIMING: eighty-six@600.8 Chinese@603.7 suppliers@604.1
SOUND: tick
SRC: Morgan Stanley via reports
HEDGE: ESTIMATE

### L115 · 605.0 s
> Both can be true.
SEE: Split: both panels light at once
PROP: split-compare [built]
TIMING: Both@605.0 true@606.3
SOUND: ping

### L116 · 607.2 s
> The rules may slow China today and build its suppliers for tomorrow.
SEE: Split timeline: `TODAY: CHINA SLOWED` / `TOMORROW: SUPPLIERS GROW`
PROP: split-compare [built], timeline [built]
TIMING: rules@607.6 today@609.3 tomorrow@611.8
SOUND: tick, tick

### L117 · 612.7 s
> That's the trade-off Washington is living with.
SEE: The scales return, level, tag `TRADE-OFF`
PROP: scales [built], tag [built]
TIMING: trade-off@613.5 Washington@613.9
SOUND: tick

## Chapter: 07 / WHAT TO WATCH  (mood: slate)

### L118 · 616.1 s
> So who's winning? <whispers> Right now, nobody can say for sure.
SEE: Scoreboard with a blank winner slot
PROP: board [built], text [built]
TIMING: winning@616.9 nobody@618.2
SOUND: tick

### L119 · 620.8 s
> But three things will tell us more.
SEE: Three numbered cards slide in: 1, 2, 3
PROP: text [built], calendar [built]
TIMING: three@621.2 things@621.6
SOUND: tick, tick, tick

### L120 · 624.2 s
> First, February seventeenth. That's when rented Nvidia servers abroad need their US licenses.
SEE: TECHNIQUE (map flyover): calendar `FEB 17`, then fly to Malaysia; licence form over the server hall
PROP: clock-calendar [built], license-form [CUSTOM ep009.license-form], rack [built], map [built], canvas [technique: map-flyover]
TIMING: February@624.6 seventeenth@625.0 rented@626.3 servers@627.1 licenses@629.2
SOUND: whoosh, stamp
SRC: BIS rule

### L121 · 630.1 s
> Watch whether data centers in Malaysia get approvals, or turn their Chinese clients away.
SEE: Malaysian data hall: an `APPROVED?` stamp hovers over a door marked `CHINESE CLIENTS`
PROP: rack [built], stamp [built], flag [built], canvas [technique: map-flyover]
TIMING: data@630.9 Malaysia@632.2 approvals@633.0 Chinese@634.7
SOUND: tick

### L122 · 636.4 s
> Second, Huawei's bigger training chip. Does it ship on time, and with enough memory? <short pause>
SEE: The Ascend training chip with memory stacks and a clock
PROP: ascend-chip [CUSTOM ep009.ascend-chip], hbm-stack [CUSTOM ep009.hbm-stack], clock-calendar [built]
TIMING: Huawei's@636.8 training@637.7 time@640.2 memory@641.8
SOUND: tick

### L123 · 642.8 s
> Third, Tencent's 2027 budget. Does half really move, or does it drift back to Nvidia?
SEE: The Tencent ledger: the half row hovers between the Ascend chip and the Nvidia board
PROP: budget-ledger [CUSTOM ep009.budget-ledger], ascend-chip [CUSTOM ep009.ascend-chip], gpu-board [CUSTOM ep009.gpu-board]
TIMING: Tencent's@643.2 2027@643.6 half@644.8 Nvidia@648.6
SOUND: whoosh

### L124 · 649.5 s
> Back to Shenzhen.
SEE: Map flyover back to the Shenzhen pin; the ledger lands
PROP: map [built], budget-ledger [CUSTOM ep009.budget-ledger], canvas [technique: map-flyover]
TIMING: Shenzhen@650.3
SOUND: whoosh

### L125 · 651.3 s
> Four billion dollars, waiting on chips China can't yet make enough of. <long pause>
SEE: `$4 BN` stack waits beside an empty chip tray at the factory door
PROP: money [built], chip-factory [CUSTOM ep009.fab], ascend-chip [CUSTOM ep009.ascend-chip]
TIMING: Four@651.3 billion@651.7 chips@653.3 make@655.0
SOUND: tick

### L126 · 656.8 s
> Washington built a wall to slow China down.
SEE: A wall draws across the map between the US and China
PROP: map [built], text [built]
TIMING: Washington@656.8 wall@658.0 China@659.3
SOUND: slam

### L127 · 660.6 s
> Whether it also built Huawei's best customer list is something nobody can see yet.
SEE: Behind the wall the Ascend chip glows; the customer-list card fades to `?`
PROP: ascend-chip [CUSTOM ep009.ascend-chip], document [built], text [built]
TIMING: Huawei's@662.3 customer@663.1 nobody@664.8
SOUND: ping
