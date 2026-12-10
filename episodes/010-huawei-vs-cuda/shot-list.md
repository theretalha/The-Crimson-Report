# EP 010: Shot list

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`; Q: lines are the Listener voice). Times are the REAL line starts from `src/data/ep010-timing.json` (Stage 2); word @times are interpolated inside each line.
Look: Vox / Johnny Harris explainer motion on the four mood colours (one per chapter, see edit-sheet), no video or image backgrounds, `captions: false`, `titleSize: 'none'`, crimson accent only. Eric Xu and Ian Buck: no free-licence photo exists on Commons/Wikipedia, so they get name-and-role quote cards, never a silhouette or an invented picture. Companies are text tags, never logos.
Visual rhythm (DIRECTOR-NOTES 73): `SEE: CUT:` = full picture change at the line start, `cut@` in TIMING = a cut inside the line, every @time is a beat. First minute: a cut at least every 6 s, a beat every 3 s; after 1:00, 12 s and 5 s.
Technique scenes (DIRECTOR-NOTES 62): ch0 infinite canvas (L0-L3), ch1 map flyover (L9, L16-L18), ch4 parallax SuperPoD (L55-L56), ch5 map flyover (L62, L66, L73), ch7 infinite canvas (L88-L96). Q lines show a crimson '?' tag (qTag), never a caption. SFX 18-24 dB under voice, no risers.

## Chapter: 00 / THE WALL  (mood: navy)

### L0 · 0.0 s
> Huawei now sells almost as many AI chips in China as Nvidia. Yet China still can't break free of Nvidia's software.
SEE: CUT: Frame 0: two chip piles on a navy China map, a crimson `ASCEND` pile rising almost level with a grey `NVIDIA` pile; camera whips right to a giant code wall labelled `CUDA` standing between the piles and the map
PROP: ascend-chip [CUSTOM ep010.ascend-chip], gpu-card [CUSTOM ep010.gpu-card], map [built], cuda-wall [CUSTOM ep010.cuda-wall], canvas [technique: infinite-canvas]
TIMING: huawei@0.0 almost@1.2 chips@2.7 china@3.5 cut@4.7 yet@4.7 break@6.2 nvidia's@7.4 software@7.8
SOUND: impact, whoosh

### L1 · 8.8 s
> That software is called CUDA. <short pause> It's twenty years old, and it's free to download.
SEE: CUT: Canvas slides: close-up of the wall, bricks of code light up row by row; a `2006 -> 2026` ruler draws on beside it; a download arrow with price tag `$0` drops in
PROP: cuda-wall [CUSTOM ep010.cuda-wall], timeline [built], tag [built], canvas [technique: infinite-canvas]
TIMING: cuda@9.9 twenty@10.4 cut@11.7 free@11.7 download@12.2
SOUND: tick, ping

### L2 · 13.0 s
> In the first half of this year, Huawei shipped about five hundred and seventy thousand AI chips in China, IDC estimates.
SEE: CUT: Canvas pans to a bar chart: `H1 2026 · CHINA AI CHIPS (IDC)`; Huawei bar grows to `~570,000`
PROP: stat-viz [built], ascend-chip [CUSTOM ep010.ascend-chip], tag [built], canvas [technique: infinite-canvas]
TIMING: first@13.9 half@14.4 huawei@16.1 cut@16.6 shipped@16.6 seventy@18.8 thousand@19.2 ai@19.7 chips@20.1 cut@21.4 idc@21.4
SOUND: tick
SRC: IDC via Reuters, Oct 13, 2026
HEDGE: ESTIMATE

### L3 · 22.8 s
> Nvidia shipped about six hundred and eighty thousand. A year earlier, Nvidia's bar was about four times taller.
SEE: CUT: Nvidia bar rises to `~680,000` next to it; then a ghost bar from a year earlier towers four times taller and fades
PROP: stat-viz [built], gpu-card [CUSTOM ep010.gpu-card], compare [built]
TIMING: nvidia@22.8 six@23.8 eighty@24.8 cut@25.8 year@25.8 earlier@26.2 bar@26.8 four@27.8 taller@28.5
SOUND: tick, whoosh

### L4 · 29.3 s
> So Huawei's chips are arriving. <long pause> But China's top AI labs still build their biggest models on Nvidia hardware.
SEE: CUT: Crimson chip crates roll into a Chinese data center; camera pushes past them into a lab where a big AI model block glows on an Nvidia board
PROP: ascend-chip [CUSTOM ep010.ascend-chip], superpod [CUSTOM ep010.superpod], ai-model [CUSTOM ep010.ai-model], gpu-card [CUSTOM ep010.gpu-card]
TIMING: huawei's@29.7 arriving@31.2 cut@31.7 but@31.7 labs@33.6 build@34.6 cut@35.5 biggest@35.5 models@36.0 nvidia@37.0
SOUND: whoosh, ping

### L5 · 38.5 s
> One AI researcher in Shanghai told the South China Morning Post why. His team's code runs on CUDA.
SEE: CUT: Shanghai map pin; a researcher silhouette at a laptop (unnamed, no face); newspaper tag `SOUTH CHINA MORNING POST`; screen fills with green `CUDA` code
PROP: dev-desk [CUSTOM ep010.dev-desk], map [built], tag [built]
TIMING: researcher@39.0 shanghai@39.5 post@40.8 cut@41.0 why@41.0 code@41.7 cuda@42.4
SOUND: paper
SRC: South China Morning Post, Oct 2026
HEDGE: ACCORDING TO REPORTS

### L6 · 43.0 s
> Moving it to Huawei, he says, would add at least fifty percent to his team's time and cost.
SEE: CUT: The code block lifts off the laptop toward a crimson Ascend chip; a cost meter swings to `+50%` time and cost
PROP: code-port [CUSTOM ep010.code-port], ascend-chip [CUSTOM ep010.ascend-chip], stat-viz [built]
TIMING: moving@43.0 huawei@44.3 says@45.1 least@46.8 cut@47.2 fifty@47.2 time@49.4 cost@50.2
SOUND: tick, slam

### L7 · 51.2 s
> Q: Then why not just rewrite the code?
SEE: CUT: Crimson `?` tag pops over the code block; the block hovers, half-translated
PROP: tag [built] ('?' qTag), code-port [CUSTOM ep010.code-port]
TIMING: why@51.5 rewrite@52.4 code@53.0
SOUND: ping

### L8 · 53.8 s
> Because CUDA isn't one program. It's twenty years of tools that millions of engineers learned by heart.
SEE: CUT: Zoom out: the code block is one brick in the huge CUDA wall; tiny engineer figures stand on every row of the wall
PROP: cuda-wall [CUSTOM ep010.cuda-wall], dev-desk [CUSTOM ep010.dev-desk]
TIMING: cuda@54.0 one@54.6 program@54.8 cut@55.3 twenty@55.3 tools@56.1 millions@56.6 engineers@57.2 heart@57.9
SOUND: whoosh, tick

### L9 · 59.1 s
> So how did a free download from California become the hardest wall in China's chip war? <long pause>
SEE: CUT: Map flyover begins: a download arrow leaves a California pin and lands as a wall across the China map; title tag `THE HARDEST WALL`
PROP: map [built], cuda-wall [CUSTOM ep010.cuda-wall], arrow [built], map-flyover [technique: map-flyover]
TIMING: free@60.7 download@61.2 california@62.0 cut@63.2 hardest@63.2 wall@63.6 china's@64.4 war@65.2
SOUND: whoosh

### L10 · 66.7 s
> It starts with a graphics card built for video games.
SEE: CUT: A gaming graphics card with two fans spins up out of a game screen; pixels fly off it
PROP: gpu-card [CUSTOM ep010.gpu-card], phone-screen [built]
TIMING: graphics@68.2 card@68.6 video@69.6 games@70.0
SOUND: ping

## Chapter: 01 / THE GAMBLE  (mood: forest)

### L11 · 71.0 s
> November 2006. Nvidia announces CUDA, a way to program its graphics chips for science.
SEE: CUT: Calendar flips to `NOV 2006`; the graphics card on a lab bench; a `CUDA` label snaps onto it and a science formula appears on its fans
PROP: calendar [built], gpu-card [CUSTOM ep010.gpu-card], cuda-wall [CUSTOM ep010.cuda-wall]
TIMING: november@71.0 2006@71.4 nvidia@71.9 cuda@72.7 program@74.5 graphics@75.4 science@76.8
SOUND: paper, ping

### L12 · 77.8 s
> Until then, a graphics card did one job. It drew the pixels in your games.
SEE: CUT: Split: the card paints game pixels on a TV, one job only
PROP: gpu-card [CUSTOM ep010.gpu-card], phone-screen [built], compare [built]
TIMING: graphics@78.6 card@78.9 job@79.7 pixels@80.8 games@81.7
SOUND: tick

### L13 · 82.7 s
> CUDA changed that. A chemist or a physicist could hand that card any math problem.
SEE: CUT: Same card, close-up: a chemist and a physicist figure each slide a math sheet into it; numbers pour out
PROP: gpu-card [CUSTOM ep010.gpu-card], dev-desk [CUSTOM ep010.dev-desk]
TIMING: cuda@82.7 chemist@84.1 physicist@85.2 card@86.6 math@87.4
SOUND: paper, tick

### L14 · 88.8 s
> And Nvidia put it on its cheap consumer cards too, so millions of home computers could run it.
SEE: CUT: Shelves of cheap consumer cards multiply into a grid of home computers lighting up
PROP: gpu-card [CUSTOM ep010.gpu-card], stat-viz [built]
TIMING: nvidia@89.2 cheap@91.4 consumer@91.8 cards@92.2 millions@93.5 home@94.4 computers@94.8
SOUND: tick, tick

### L15 · 97.4 s
> Q: Wait. Gaming cards?
SEE: CUT: Crimson `?` over one gaming card
PROP: tag [built] ('?' qTag), gpu-card [CUSTOM ep010.gpu-card]
TIMING: gaming@97.6 cards@97.9
SOUND: ping

### L16 · 99.0 s
> Gaming cards. In 2012, a team in Toronto used two of them to build an image-recognition network called AlexNet.
SEE: CUT: Map flyover to a Toronto pin; two gaming cards side by side; a network of layers draws on above them, labelled `ALEXNET 2012`
PROP: map [built], gpu-card [CUSTOM ep010.gpu-card], ai-model [CUSTOM ep010.ai-model], map-flyover [technique: map-flyover]
TIMING: gaming@99.0 2012@99.9 toronto@101.2 two@101.8 cut@104.0 network@104.0 alexnet@104.6
SOUND: whoosh, ping

### L17 · 105.5 s
> It won a famous image contest by a huge margin. <short pause>
SEE: CUT: A contest scoreboard: the AlexNet row drops far below the rest (error 15.3% vs 26.2%), crimson margin bar
PROP: contest-board [CUSTOM ep010.contest-board], stat-viz [built]
TIMING: won@105.8 contest@107.0 huge@107.9 margin@108.2
SOUND: slam

### L18 · 109.7 s
> After that win, researchers everywhere bought Nvidia cards. And they all learned CUDA.
SEE: CUT: Map pulls out: Nvidia cards fly to pins around the world; at each pin a researcher opens a CUDA book
PROP: map [built], gpu-card [CUSTOM ep010.gpu-card], dev-desk [CUSTOM ep010.dev-desk], cuda-wall [CUSTOM ep010.cuda-wall]
TIMING: win@110.5 researchers@110.9 bought@111.7 nvidia@112.1 cards@112.5 cut@114.0 learned@114.0 cuda@114.4
SOUND: whoosh, paper

### L19 · 116.0 s
> Today Nvidia says more than eleven million developers build on CUDA, with over a thousand software libraries.
SEE: CUT: Counter: `11,000,000+ DEVELOPERS` ticks up; library shelves stack `1,000+ LIBRARIES`; tag `NVIDIA'S OWN COUNT`
PROP: stat-viz [built], cuda-wall [CUSTOM ep010.cuda-wall], tag [built]
TIMING: nvidia@116.5 eleven@118.6 million@119.1 developers@119.6 cuda@121.1 cut@123.1 thousand@123.1 libraries@124.1
SOUND: tick, tick
SRC: Nvidia, CUDA at 20, Nov 2026
HEDGE: CLAIMED

### L20 · 125.7 s
> That's Nvidia's own count, and it's changed a lot. Still, most AI code you can download assumes CUDA is there.
SEE: The counter wobbles through earlier figures (4M, 6M); then a download page fills with code that all says `requires CUDA`
PROP: stat-viz [built], cuda-wall [CUSTOM ep010.cuda-wall], phone-screen [built]
TIMING: nvidia's@126.1 count@126.8 changed@127.8 cut@129.9 code@129.9 download@131.0 cuda@131.7
SOUND: tick

### L21 · 133.9 s
> Here's the catch for China. CUDA only runs on Nvidia chips.
SEE: CUT: The CUDA wall; a crimson Ascend chip bumps into it and bounces off; only an Nvidia card passes through a gate
PROP: cuda-wall [CUSTOM ep010.cuda-wall], ascend-chip [CUSTOM ep010.ascend-chip], gpu-card [CUSTOM ep010.gpu-card]
TIMING: catch@134.3 china@134.7 cuda@135.0 runs@135.4 nvidia@135.8 chips@136.1
SOUND: impact

### L22 · 137.5 s
> In 2024, reporters spotted a line in Nvidia's license terms. It bars translating CUDA's output to run on other chips.
SEE: CUT: A license page scrolls; one clause highlights crimson: translating CUDA output to run on other chips; tag `NVIDIA LICENSE TERMS`
PROP: license-terms [CUSTOM ep010.license-terms], tag [built]
TIMING: 2024@137.9 reporters@138.2 line@139.3 license@140.4 cut@141.5 bars@141.5 translating@141.9 chips@144.4
SOUND: paper, stamp
SRC: Tom's Hardware, Mar 2024 (Nvidia CUDA EULA)

### L23 · 145.5 s
> So a Chinese lab can buy Huawei chips. Its old CUDA code won't simply follow them.
SEE: CUT: A Chinese lab buys a stack of Ascend chips; the CUDA code block tries to hop onto them and slides off
PROP: ascend-chip [CUSTOM ep010.ascend-chip], code-port [CUSTOM ep010.code-port], dev-desk [CUSTOM ep010.dev-desk]
TIMING: chinese@146.2 lab@146.6 huawei@147.8 chips@148.2 cut@149.7 code@149.7 follow@150.8
SOUND: whoosh, tick

### L24 · 152.5 s
> Q: How hard can rewriting code really be?
SEE: CUT: Crimson `?` over the stuck code block
PROP: tag [built] ('?' qTag), code-port [CUSTOM ep010.code-port]
TIMING: hard@152.9 rewriting@153.9 code@154.3
SOUND: ping

### L25 · 156.3 s
> Ask the engineers who tried it. <short pause>
SEE: CUT: A row of engineer figures at laptops turns to camera
PROP: dev-desk [CUSTOM ep010.dev-desk]
TIMING: engineers@156.8 tried@157.4

## Chapter: 02 / THE REWRITE  (mood: plum)

### L26 · 158.5 s
> A big AI lab runs its training on thousands of chips at once. Every one obeys CUDA code.
SEE: CUT: A big training hall: thousands of chips in rows; a CUDA code line runs above every chip like a conductor's score
PROP: superpod [CUSTOM ep010.superpod], cuda-wall [CUSTOM ep010.cuda-wall]
TIMING: lab@159.5 training@160.5 thousands@161.2 chips@161.9 cut@163.5 obeys@163.5 cuda@163.9 code@164.2
SOUND: whoosh

### L27 · 164.9 s
> That code tells each chip how to split the math and pass results to the chip next to it.
SEE: Zoom on two chips: the code splits a math block and passes the result to the chip next to it
PROP: ascend-chip [CUSTOM ep010.ascend-chip], code-port [CUSTOM ep010.code-port], arrow [built]
TIMING: code@165.1 chip@165.8 split@166.6 math@167.0 pass@167.5 results@167.8 chip@168.5
SOUND: tick, tick

### L28 · 170.3 s
> Huawei's chips speak a different language. Its toolkit is called CANN.
SEE: CUT: Split screen: Nvidia chip with `CUDA` label, Huawei chip with `CANN` label; the two code blocks don't fit each other's slots
PROP: compare [built], gpu-card [CUSTOM ep010.gpu-card], ascend-chip [CUSTOM ep010.ascend-chip], code-port [CUSTOM ep010.code-port]
TIMING: huawei's@170.3 chips@170.7 language@172.4 cut@173.2 toolkit@173.2 cann@174.4
SOUND: ping

### L29 · 175.7 s
> The Shanghai researcher says CUDA code can't run directly on Huawei's chips. It needs extensive rewriting.
SEE: CUT: Researcher's laptop: CUDA code fed into a converter funnel; red error lines pour out; stamp `EXTENSIVE REWRITING`
PROP: code-port [CUSTOM ep010.code-port], dev-desk [CUSTOM ep010.dev-desk], stamp [built]
TIMING: shanghai@176.1 researcher@176.5 cuda@177.2 code@177.6 huawei's@179.5 cut@181.5 rewriting@181.5
SOUND: stamp

### L30 · 182.5 s
> Even the tools that find slow spots in the code were built for Nvidia first.
SEE: A profiler magnifier scans the code; it reads `BUILT FOR NVIDIA` and misses half the slow spots on the Ascend side
PROP: code-port [CUSTOM ep010.code-port], dev-desk [CUSTOM ep010.dev-desk]
TIMING: tools@183.1 slow@183.9 spots@184.2 code@185.1 nvidia@186.2
SOUND: tick

### L31 · 187.6 s
> For a big closed model, the bill grows.
SEE: CUT: A sealed model block labelled `CLOSED MODEL` lands on a desk; a bill slides out from under it and grows
PROP: ai-model [CUSTOM ep010.ai-model], document [built]
TIMING: closed@188.6 model@188.9 bill@189.6 grows@189.9
SOUND: paper

### L32 · 191.0 s
> One engineer estimated that moving Moonshot AI's Kimi model would take about ten engineers and more than six months.
SEE: CUT: Calendar flips six months; ten engineer figures line up behind the `KIMI` model block; tag `ONE ENGINEER'S ESTIMATE`
PROP: calendar [built], dev-desk [CUSTOM ep010.dev-desk], ai-model [CUSTOM ep010.ai-model], tag [built]
TIMING: engineer@191.3 estimated@191.6 moonshot@192.7 kimi@193.3 model@193.7 cut@195.1 ten@195.1 engineers@195.4 six@196.8 months@197.1
SOUND: tick, tick

### L33 · 198.3 s
> Open models are easier. Engineers can borrow each other's fixes, so a move might take a few weeks.
SEE: CUT: An open model block with a glass lid; engineers pass fixes hand to hand; calendar shows `WEEKS`
PROP: ai-model [CUSTOM ep010.ai-model], dev-desk [CUSTOM ep010.dev-desk], calendar [built]
TIMING: open@198.3 models@198.6 engineers@199.5 fixes@201.1 move@202.0 weeks@203.5
SOUND: whoosh

### L34 · 204.7 s
> Q: So did anyone try a full switch?
SEE: CUT: Crimson `?` over a switch lever between CUDA and CANN
PROP: tag [built] ('?' qTag), code-port [CUSTOM ep010.code-port]
TIMING: anyone@205.6 switch@207.4
SOUND: ping

### L35 · 208.4 s
> The most famous AI lab in China did. DeepSeek.
SEE: CUT: A Hangzhou pin; a model block stamped `DEEPSEEK` slams down
PROP: map [built], ai-model [CUSTOM ep010.ai-model], tag [built]
TIMING: famous@209.2 lab@209.9 china@210.6 deepseek@211.4
SOUND: slam

## Chapter: 03 / THE CRASH TEST  (mood: slate)

### L36 · 212.7 s
> In January 2025, DeepSeek released a cheap, powerful model that shook Wall Street.
SEE: CUT: Calendar `JAN 2025`; the DeepSeek model block lights up; a Wall Street ticker board behind it
PROP: calendar [built], ai-model [CUSTOM ep010.ai-model], stock-chart [built]
TIMING: january@213.1 2025@213.6 deepseek@214.0 model@216.3 cut@217.6 wall@217.6 street@218.1
SOUND: ping

### L37 · 219.2 s
> Nvidia lost nearly six hundred billion dollars of market value in one day. <short pause>
SEE: CUT: Nvidia stock line plunges; counter `-$589B IN ONE DAY`
PROP: stock-chart [built], stat-viz [built], gpu-card [CUSTOM ep010.gpu-card]
TIMING: nvidia@219.2 lost@219.5 six@220.2 billion@220.9 cut@221.8 market@221.8 day@223.2
SOUND: slam

### L38 · 224.4 s
> DeepSeek's next model, R2, was supposed to prove something bigger. That China could build it on Chinese chips.
SEE: CUT: A second model block `R2` waits on a crimson Ascend chip pedestal; tag `MADE ON CHINESE CHIPS?`
PROP: ai-model [CUSTOM ep010.ai-model], ascend-chip [CUSTOM ep010.ascend-chip], tag [built]
TIMING: deepseek's@224.4 model@225.2 r2@225.5 bigger@227.7 cut@228.4 china@228.4 chinese@230.2 chips@230.6
SOUND: whoosh

### L39 · 232.1 s
> The Financial Times reported that Chinese authorities urged DeepSeek to use Huawei's Ascend chips for training.
SEE: CUT: Newspaper tag `FINANCIAL TIMES`; a government memo slides toward DeepSeek pointing at the Ascend chips
PROP: headline-clip [built], document [built], ascend-chip [CUSTOM ep010.ascend-chip], tag [built]
TIMING: financial@232.4 times@232.8 reported@233.1 authorities@234.1 cut@234.8 deepseek@234.8 huawei's@235.8 ascend@236.1 training@237.2
SOUND: paper
SRC: Financial Times, Aug 2025
HEDGE: ACCORDING TO REPORTS

### L40 · 238.3 s
> Huawei sent its own engineers into DeepSeek's office to help.
SEE: CUT: Huawei engineer figures with toolboxes walk into an office tagged `DEEPSEEK`
PROP: dev-desk [CUSTOM ep010.dev-desk], tag [built]
TIMING: huawei@238.3 engineers@239.4 deepseek's@240.0 office@240.3
SOUND: whoosh

### L41 · 241.9 s
> Even so, DeepSeek couldn't finish a single successful training run on Ascend. Not one.
SEE: CUT: A training-run monitor: the progress bar climbs, then crashes to red; again; again; `0 SUCCESSFUL RUNS`
PROP: training-run [CUSTOM ep010.training-run], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: deepseek@242.6 finish@243.4 successful@244.6 cut@244.9 training@244.9 run@245.3 ascend@246.1 not@246.5
SOUND: slam, impact

### L42 · 247.8 s
> The paper's sources described unstable chips, slower links between them, and gaps in Huawei's CANN software.
SEE: Three warning cards drop beside the monitor: `UNSTABLE CHIPS`, `SLOW LINKS`, `CANN SOFTWARE GAPS`
PROP: training-run [CUSTOM ep010.training-run], tag [built], cuda-wall [CUSTOM ep010.cuda-wall]
TIMING: sources@248.6 unstable@249.4 chips@249.9 cut@250.3 slower@250.3 links@250.7 cann@253.5 software@253.9
SOUND: tick, tick, tick

### L43 · 255.0 s
> So DeepSeek went back to Nvidia for training. Huawei's chips got the lighter job of running the finished model.
SEE: CUT: The R2 block moves onto an Nvidia board for training; the Ascend chip gets a small `RUN THE FINISHED MODEL` job card
PROP: ai-model [CUSTOM ep010.ai-model], gpu-card [CUSTOM ep010.gpu-card], ascend-chip [CUSTOM ep010.ascend-chip], tag [built]
TIMING: deepseek@255.3 nvidia@256.4 training@257.0 cut@257.3 huawei's@257.3 chips@257.6 running@259.3 model@260.1
SOUND: whoosh

### L44 · 261.2 s
> Q: So the chips were the whole problem?
SEE: CUT: Crimson `?` over the Ascend chip
PROP: tag [built] ('?' qTag), ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: chips@262.2 problem@264.0
SOUND: ping

### L45 · 265.3 s
> Only part of it. One complaint was Huawei's software, the exact layer CUDA had spent twenty years polishing.
SEE: The `CANN SOFTWARE GAPS` card grows; behind it the CUDA wall with its `2006 -> 2026` ruler
PROP: cuda-wall [CUSTOM ep010.cuda-wall], timeline [built], tag [built]
TIMING: part@265.6 software@267.8 cut@269.1 cuda@269.1 twenty@270.0 polishing@270.6
SOUND: tick

### L46 · 272.0 s
> That left Huawei with a hard question. <long pause> Could it build its own CUDA in a few years?
SEE: CUT: A Huawei pin; an empty wall outline labelled `HUAWEI'S CUDA?` with a few bricks on the ground
PROP: cuda-wall [CUSTOM ep010.cuda-wall], map [built], tag [built]
TIMING: huawei@272.6 question@273.7 cut@274.5 build@274.5 cuda@275.4 years@276.5
HOLD: revelation pause before the chapter break

## Chapter: 04 / HUAWEI'S ANSWER  (mood: navy)

### L47 · 277.4 s
> Huawei's first move was to give its software away.
SEE: CUT: The CANN code box opens its lid; pages of code fly out to many hands
PROP: code-port [CUSTOM ep010.code-port], arrow [built]
TIMING: huawei's@277.4 move@278.0 software@279.6 away@279.9
SOUND: paper

### L48 · 280.8 s
> In August 2025, it promised to open up CANN. Any outside developer could read and change the code.
SEE: CUT: Calendar `AUG 2025`; a padlock on the CANN box snaps open; outside developers lean in to edit the code
PROP: calendar [built], code-port [CUSTOM ep010.code-port], dev-desk [CUSTOM ep010.dev-desk]
TIMING: august@281.1 2025@281.4 cann@283.5 cut@284.6 developer@284.6 code@286.6
SOUND: ping

### L49 · 287.7 s
> CUDA is free to use, but Nvidia keeps its core code private.
SEE: CUT: Split: CUDA box with a `$0` tag but a locked core vault inside; CANN box open
PROP: compare [built], cuda-wall [CUSTOM ep010.cuda-wall], code-port [CUSTOM ep010.code-port], tag [built]
TIMING: cuda@287.7 free@288.5 cut@290.2 nvidia@290.2 core@291.5 code@291.9 private@292.4
SOUND: tick

### L50 · 293.6 s
> Then it gave a number. About five thousand two hundred developers now use CANN every month, Huawei says.
SEE: CUT: Counter `5,200 / MONTH` ticks up; developer icons file in; tag `HUAWEI'S FIGURE`
PROP: stat-viz [built], dev-desk [CUSTOM ep010.dev-desk], tag [built]
TIMING: number@294.6 five@295.1 thousand@295.3 cut@296.1 developers@296.1 cann@296.8 huawei@297.5
SOUND: tick, tick
SRC: Huawei Connect 2026, Sep 2026
HEDGE: CLAIMED

### L51 · 298.7 s
> And for the first time, it says, most of them work outside Huawei.
SEE: The developer icons split: most turn a different colour, `OUTSIDE HUAWEI`
PROP: stat-viz [built], dev-desk [CUSTOM ep010.dev-desk]
TIMING: first@299.8 time@300.2 most@301.3 outside@302.8 huawei@303.1
SOUND: ping

### L52 · 304.1 s
> Q: Is that a lot of developers?
SEE: CUT: Crimson `?` over the 5,200 counter
PROP: tag [built] ('?' qTag), stat-viz [built]
TIMING: lot@305.9 developers@307.2
SOUND: ping

### L53 · 308.5 s
> Put it beside Nvidia's own count. Eleven million against five thousand two hundred. <short pause>
SEE: CUT: Compare bars side by side: `11,000,000` (Nvidia's count) vs `5,200` (Huawei's count)
PROP: compare [built], stat-viz [built], gpu-card [CUSTOM ep010.gpu-card], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: nvidia's@309.2 count@309.7 cut@310.0 eleven@310.0 five@310.8 two@311.3
SOUND: slam

### L54 · 312.2 s
> The two companies count in different ways. Still, one bar is about two thousand times taller.
SEE: Camera tilts up the Nvidia bar until the Huawei bar is a dot; footnote `COUNTED DIFFERENTLY`
PROP: compare [built], tag [built]
TIMING: count@313.3 ways@314.4 cut@315.5 bar@315.5 thousand@316.9 taller@317.6
SOUND: whoosh

### L55 · 318.8 s
> So Huawei is betting on size.
SEE: CUT: Parallax 2.5D begins: one Ascend chip on a dark floor, camera pulls back as more chips appear behind it
PROP: ascend-chip [CUSTOM ep010.ascend-chip], superpod [CUSTOM ep010.superpod], parallax [technique: parallax]
TIMING: huawei@319.1 betting@319.8 size@320.5
SOUND: whoosh

### L56 · 321.5 s
> Its SuperPoD wires thousands of Ascend chips together so they work like one giant machine, Huawei says.
SEE: Parallax: thousands of chips snap into cabinets; cables draw on; the whole hall glows as one machine; tag `HUAWEI SAYS`
PROP: superpod [CUSTOM ep010.superpod], ascend-chip [CUSTOM ep010.ascend-chip], tag [built], parallax [technique: parallax]
TIMING: superpod@322.0 thousands@323.0 cut@324.0 ascend@324.0 chips@324.6 machine@328.7 huawei@329.2
SOUND: tick, ping
SRC: Huawei Connect 2025/2026
HEDGE: CLAIMED

### L57 · 330.6 s
> Huawei's rotating chairman, Eric Xu, says that starting next year, a lot of AI training will run on Ascend 950 SuperPoDs.
SEE: CUT: Eric Xu name-and-role quote card (no free-licence photo exists, DIRECTOR-NOTES 24); pull-quote: 'starting from next year, a lot of the AI model training...'; `ASCEND 950` label on the SuperPoD
PROP: text [built], superpod [CUSTOM ep010.superpod]
TIMING: huawei's@330.6 eric@331.4 xu@331.7 cut@332.7 next@332.7 year@333.0 training@334.3 ascend@335.4 superpods@335.9
SOUND: paper
SRC: Eric Xu, Huawei Connect, Sep 17, 2026

### L58 · 336.6 s
> And Huawei moved its next training chip, the Ascend 960, forward to early 2027.
SEE: CUT: Roadmap timeline: the `ASCEND 960` marker slides earlier to `Q1 2027`
PROP: timeline [built], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: huawei@337.0 training@338.8 chip@339.2 cut@340.1 ascend@340.1 960@340.5 2027@342.3
SOUND: whoosh, tick
SRC: TechCrunch, Sep 17, 2026

### L59 · 343.2 s
> Q: But can Huawei make enough of them?
SEE: CUT: Crimson `?` over a half-empty SuperPoD hall
PROP: tag [built] ('?' qTag), superpod [CUSTOM ep010.superpod]
TIMING: huawei@344.2 make@344.7
SOUND: ping

### L60 · 347.0 s
> By Huawei's own account, no. Eric Xu says it can't even meet demand inside China.
SEE: CUT: A conveyor of Ascend chips; a long queue of Chinese buyers waits; gauge `DEMAND > SUPPLY`
PROP: ascend-chip [CUSTOM ep010.ascend-chip], stat-viz [built], tag [built]
TIMING: huawei's@347.3 account@347.9 no@348.2 cut@348.5 eric@348.5 xu@348.8 demand@350.6 china@351.2
SOUND: tick

### L61 · 352.5 s
> That leaves the software problem on someone else's desk. China's AI labs.
SEE: CUT: The CANN code box slides across onto a desk of Chinese AI lab engineers
PROP: code-port [CUSTOM ep010.code-port], dev-desk [CUSTOM ep010.dev-desk]
TIMING: software@353.8 problem@354.2 desk@355.9 cut@356.3 china's@356.3 labs@357.2
SOUND: paper

## Chapter: 05 / THE ALLIES  (mood: forest)

### L62 · 358.2 s
> On September thirtieth, DeepSeek did something unusual for an AI lab. It shipped tools for Huawei's chips.
SEE: CUT: Calendar `SEP 30`; map flyover to a Hangzhou pin; a DeepSeek toolbox opens with Ascend tools inside
PROP: calendar [built], map [built], code-port [CUSTOM ep010.code-port], ascend-chip [CUSTOM ep010.ascend-chip], map-flyover [technique: map-flyover]
TIMING: september@358.6 thirtieth@359.1 deepseek@359.5 unusual@360.8 cut@363.3 shipped@363.3 tools@363.7 huawei's@364.6 chips@365.0
SOUND: whoosh, ping

### L63 · 365.9 s
> The free package copies tools DeepSeek had built for Nvidia. Now they run on Ascend.
SEE: Split: six tool modules built for Nvidia mirror across into six for Ascend
PROP: compare [built], code-port [CUSTOM ep010.code-port], gpu-card [CUSTOM ep010.gpu-card], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: free@366.2 package@366.6 tools@367.3 deepseek@367.7 nvidia@369.2 cut@371.0 ascend@371.0
SOUND: tick

### L64 · 372.1 s
> It adds Ascend support for TileLang, a programming language DeepSeek calls simpler than CUDA.
SEE: CUT: Two code panels: a long CUDA kernel vs a short `TileLang` version; tag `DEEPSEEK CALLS IT SIMPLER`
PROP: compare [built], cuda-wall [CUSTOM ep010.cuda-wall], code-port [CUSTOM ep010.code-port], tag [built]
TIMING: ascend@373.0 tilelang@374.2 cut@375.5 language@375.5 deepseek@375.9 cuda@377.6
SOUND: paper

### L65 · 378.5 s
> The lab that went back to Nvidia is now writing Huawei's missing software.
SEE: The DeepSeek block hands a brick to the empty `HUAWEI'S CUDA?` wall outline; it sets in place
PROP: ai-model [CUSTOM ep010.ai-model], cuda-wall [CUSTOM ep010.cuda-wall]
TIMING: lab@378.9 nvidia@380.9 cut@382.1 writing@382.1 huawei's@382.4 software@383.2
SOUND: tick

### L66 · 384.3 s
> Then the Shenzhen government announced a bigger result.
SEE: CUT: Map flyover to a Shenzhen pin; a government notice board lights up
PROP: map [built], document [built], map-flyover [technique: map-flyover]
TIMING: shenzhen@385.1 government@385.6 result@387.3
SOUND: whoosh

### L67 · 388.3 s
> It says a Huawei-led team finished post-training DeepSeek's newest large model on more than a thousand Ascend chips.
SEE: CUT: A huge model block `1.6T PARAMETERS` sits on a grid of 1,000+ Ascend chips; tag `SHENZHEN GOVERNMENT CLAIM`
PROP: ai-model [CUSTOM ep010.ai-model], ascend-chip [CUSTOM ep010.ascend-chip], superpod [CUSTOM ep010.superpod], tag [built]
TIMING: huaweiled@389.4 team@389.8 posttraining@390.5 cut@390.8 deepseek's@390.8 model@391.9 thousand@393.7 ascend@394.1 chips@394.5
SOUND: ping
SRC: Shenzhen government, via SCMP, 2026
HEDGE: CLAIMED

### L68 · 395.4 s
> Post-training is the polishing stage. It isn't the same as building a model from scratch.
SEE: CUT: Two-stage diagram: `BUILD FROM SCRATCH` (a giant block raised from nothing) vs `POST-TRAINING` (a cloth polishing the finished block)
PROP: compare [built], ai-model [CUSTOM ep010.ai-model]
TIMING: posttraining@395.4 polishing@396.3 cut@398.4 building@398.4 model@399.0 scratch@399.6
SOUND: tick

### L69 · 400.8 s
> Nobody outside the team has checked that result. DeepSeek hasn't commented.
SEE: Stamp `NOT INDEPENDENTLY CHECKED` slams on the polished block; a DeepSeek microphone stays empty
PROP: stamp [built], ai-model [CUSTOM ep010.ai-model], tag [built]
TIMING: team@401.9 checked@402.7 cut@403.8 deepseek@403.8 commented@404.5
SOUND: stamp

### L70 · 405.8 s
> Q: So has anyone built a top model from scratch on Huawei?
SEE: CUT: Crimson `?` over an empty build site marked `FROM SCRATCH`
PROP: tag [built] ('?' qTag), ai-model [CUSTOM ep010.ai-model]
TIMING: built@407.0 model@408.1 scratch@408.9 huawei@409.7
SOUND: ping

### L71 · 410.6 s
> Not publicly. But in November, a Chinese financial paper reported DeepSeek's next plan.
SEE: CUT: Newspaper tag `STAR MARKET DAILY (CHINA)`; calendar `NOV 2026`
PROP: headline-clip [built], calendar [built], tag [built]
TIMING: publicly@411.1 november@412.5 cut@413.9 financial@413.9 paper@414.3 deepseek's@415.3 plan@416.2
SOUND: paper
SRC: STAR Market Daily, about Nov 3, 2026
HEDGE: UNCONFIRMED

### L72 · 417.5 s
> It says DeepSeek wants to build its V5 model on Huawei's Ascend 950 chips. From scratch.
SEE: CUT: A blueprint block labelled `V5` hovers over a field of Ascend 950 chips; stamp `FROM SCRATCH`
PROP: ai-model [CUSTOM ep010.ai-model], ascend-chip [CUSTOM ep010.ascend-chip], stamp [built]
TIMING: deepseek@418.2 v5@419.9 model@420.2 cut@420.9 huawei's@420.9 ascend@421.3 950@421.6 scratch@422.6
SOUND: stamp

### L73 · 423.5 s
> Some reports put the order at a hundred and sixty thousand chips, in a data center in Inner Mongolia.
SEE: CUT: Map flyover north to Inner Mongolia; a data center fills with chips; counter `160,000 CHIPS (SOME REPORTS)`
PROP: map [built], superpod [CUSTOM ep010.superpod], stat-viz [built], map-flyover [technique: map-flyover]
TIMING: reports@423.8 order@424.9 hundred@426.0 cut@426.7 sixty@426.7 thousand@427.1 chips@427.4 data@428.5 center@428.9 inner@429.6 mongolia@430.0
SOUND: whoosh, tick

### L74 · 431.3 s
> DeepSeek and Huawei haven't confirmed it. And earlier, Bloomberg reported the opposite plan. <short pause>
SEE: Stamp `UNCONFIRMED`; a Bloomberg tag swings in with an arrow pointing the other way
PROP: stamp [built], headline-clip [built], arrow [built]
TIMING: deepseek@431.3 huawei@432.0 confirmed@432.7 cut@434.1 bloomberg@434.1 opposite@435.2 plan@435.5
SOUND: stamp

### L75 · 437.1 s
> If that run works, it would be the first big crack in CUDA's wall inside China.
SEE: CUT: Back at the CUDA wall: a crack runs down it where the V5 block presses
PROP: cuda-wall [CUSTOM ep010.cuda-wall], ai-model [CUSTOM ep010.ai-model], training-run [CUSTOM ep010.training-run]
TIMING: run@437.7 works@438.0 cut@440.1 crack@440.1 cuda's@440.7 wall@441.0 china@441.7
SOUND: impact

## Chapter: 06 / TWO READINGS  (mood: plum)

### L76 · 442.6 s
> So who's winning? It depends which number you look at.
SEE: CUT: A balance scale with two empty pans; two number cards spin above it
PROP: scales [built], tag [built]
TIMING: winning@443.2 number@444.4
SOUND: tick
WHY: the line frames two readings to be weighed; the scale carries the whole chapter

### L77 · 446.2 s
> Look at shipments, and Huawei is closing in. Nvidia's China shipments fell forty-four percent in a year, IDC says.
SEE: CUT: Shipment bars: Nvidia's China bar drops `-44%`; tag `IDC`
PROP: stat-viz [built], gpu-card [CUSTOM ep010.gpu-card], tag [built]
TIMING: shipments@447.0 huawei@447.7 cut@449.1 nvidia's@449.1 china@449.5 fortyfour@450.5 year@452.0 idc@452.3
SOUND: slam
SRC: IDC via Reuters, Oct 13, 2026
HEDGE: ESTIMATE

### L78 · 453.6 s
> Huawei's climbed by well over half. Fast.
SEE: Huawei's bar shoots up past half again; it lands on the left pan of the scale
PROP: stat-viz [built], ascend-chip [CUSTOM ep010.ascend-chip], scales [built]
TIMING: huawei's@453.6 climbed@454.0 half@455.7 fast@456.1
SOUND: tick, ping
WHY: the chapter weighs two readings on one scale (set up in L76)

### L79 · 457.3 s
> Huawei goes further. It says Ascend has already passed Nvidia in China. But it gave no figures.
SEE: CUT: Huawei speech bubble: `ASCEND HAS PASSED NVIDIA`; a stamp `NO FIGURES GIVEN` covers the number slot
PROP: text [built], stamp [built], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: huawei@457.3 further@458.0 cut@458.9 ascend@458.9 passed@459.9 nvidia@460.2 china@460.8 figures@462.4
SOUND: stamp
SRC: Huawei Connect, Sep 2026 (Reuters noted no data)
HEDGE: CLAIMED

### L80 · 463.5 s
> Now look at the hardest work: training. The South China Morning Post found top labs still do most of it on Nvidia.
SEE: CUT: A training hall at a top lab: rows of Nvidia boards run the biggest job; newspaper tag `SOUTH CHINA MORNING POST`; it drops on the right pan
PROP: superpod [CUSTOM ep010.superpod], gpu-card [CUSTOM ep010.gpu-card], headline-clip [built], scales [built]
TIMING: work@464.9 training@465.2 cut@465.8 south@465.8 post@466.7 labs@467.6 nvidia@469.6
SOUND: paper
WHY: the chapter weighs two readings on one scale (set up in L76)

### L81 · 470.4 s
> Nvidia's CUDA chief, Ian Buck, says AI coding agents are actually speeding up CUDA's spread.
SEE: CUT: Ian Buck name-and-role quote card (no free-licence photo exists); an AI coding agent icon types CUDA bricks onto the wall faster
PROP: text [built], cuda-wall [CUSTOM ep010.cuda-wall], dev-desk [CUSTOM ep010.dev-desk]
TIMING: nvidia's@470.4 cuda@470.8 ian@471.7 buck@472.1 cut@472.9 ai@472.9 agents@473.8 cuda's@475.9 spread@476.3
SOUND: tick
SRC: Ian Buck (Nvidia), 2026

### L82 · 477.7 s
> Q: Wait. Couldn't an AI write the Huawei code instead?
SEE: CUT: Crimson `?` over the AI agent icon, now facing the Huawei chip
PROP: tag [built] ('?' qTag), dev-desk [CUSTOM ep010.dev-desk], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: ai@478.9 write@479.3 huawei@480.2 code@480.6
SOUND: ping

### L83 · 481.9 s
> That's the other reading. ByteDance and Tsinghua University built an AI that writes and speeds up chip code by itself.
SEE: CUT: Beijing pin `TSINGHUA` + `BYTEDANCE`; a robot hand writes chip code on its own; tag `CUDA AGENT`
PROP: map [built], code-port [CUSTOM ep010.code-port], tag [built]
TIMING: reading@483.1 bytedance@483.4 tsinghua@484.2 cut@485.7 ai@485.7 writes@486.5 chip@488.0 code@488.3
SOUND: tick

### L84 · 490.2 s
> If machines can rewrite code cheaply, twenty years of habits matter less.
SEE: The CUDA wall's ruler `2006 -> 2026` shrinks as the robot hand rewrites bricks cheaply
PROP: cuda-wall [CUSTOM ep010.cuda-wall], timeline [built], code-port [CUSTOM ep010.code-port]
TIMING: machines@490.5 rewrite@491.2 code@491.5 cut@492.1 twenty@492.1 habits@493.1
SOUND: whoosh

### L85 · 495.0 s
> Meanwhile, Washington's export rules keep Nvidia's most advanced chips out of China.
SEE: CUT: Washington pin; an export barrier drops between a top Nvidia board and the China map
PROP: map [built], gpu-card [CUSTOM ep010.gpu-card], ban-stamp [built]
TIMING: washington's@495.4 export@495.8 rules@496.1 cut@496.9 nvidia's@496.9 advanced@497.6 chips@498.0 china@499.1
SOUND: slam

### L86 · 500.2 s
> That pushes every Chinese lab toward Huawei, ready or not.
SEE: Arrows from every Chinese lab bend toward the Huawei chip
PROP: arrow [built], dev-desk [CUSTOM ep010.dev-desk], ascend-chip [CUSTOM ep010.ascend-chip]
TIMING: pushes@500.5 chinese@501.0 lab@501.3 huawei@501.8 ready@502.1
SOUND: whoosh

### L87 · 503.9 s
> Both readings can be true. Today, CUDA keeps China's best labs on Nvidia. Tomorrow, AI tools may wear the wall down.
SEE: CUT: Split: `TODAY` (the CUDA wall holds labs on Nvidia) | `TOMORROW` (AI hands wearing bricks down); the scale levels
PROP: compare [built], cuda-wall [CUSTOM ep010.cuda-wall], scales [built], code-port [CUSTOM ep010.code-port]
TIMING: readings@504.3 true@505.5 cut@505.9 today@505.9 cuda@506.3 labs@507.8 nvidia@508.6 cut@509.0 tomorrow@509.0 ai@509.4 wall@511.4
SOUND: tick, ping
WHY: the two readings land on the scale set up in L76

## Chapter: 07 / WHAT TO WATCH  (mood: slate)

### L88 · 512.7 s
> Three things will show which reading wins.
SEE: CUT: Infinite canvas: three numbered cards `1 2 3` lay out across the canvas
PROP: tag [built], canvas [technique: infinite-canvas]
TIMING: three@512.7 reading@515.0 wins@515.5
SOUND: tick

### L89 · 516.5 s
> First, DeepSeek's V5. A top model built from scratch on Ascend would be the proof Huawei hasn't shown yet.
SEE: CUT: Canvas slides to card 1: the `V5` block on Ascend chips with a checkbox `FROM SCRATCH?`
PROP: ai-model [CUSTOM ep010.ai-model], ascend-chip [CUSTOM ep010.ascend-chip], tag [built], canvas [technique: infinite-canvas]
TIMING: first@516.5 deepseek's@516.9 v5@517.2 cut@518.2 model@518.2 scratch@519.2 ascend@519.9 proof@521.3
SOUND: whoosh, tick

### L90 · 523.8 s
> Second, the SuperPoDs. Huawei says big training moves onto them next year. Watch whether they ship on time.
SEE: CUT: Card 2: a SuperPoD hall with a `2027` calendar and a shipping clock
PROP: superpod [CUSTOM ep010.superpod], calendar [built], canvas [technique: infinite-canvas]
TIMING: second@523.8 superpods@524.6 cut@525.0 huawei@525.0 training@526.2 next@527.8 year@528.2 ship@529.8
SOUND: whoosh, tick

### L91 · 531.8 s
> Third, the developers. Five thousand two hundred a month is a start. Watch whether that number climbs.
SEE: CUT: Card 3: the `5,200 / MONTH` counter with an empty arrow pointing up
PROP: stat-viz [built], dev-desk [CUSTOM ep010.dev-desk], arrow [built], canvas [technique: infinite-canvas]
TIMING: third@531.8 developers@532.5 cut@532.9 five@532.9 two@533.7 month@534.8 number@537.4 climbs@537.8
SOUND: tick

### L92 · 539.4 s
> Q: And where does that leave Nvidia?
SEE: CUT: Crimson `?` over an Nvidia card
PROP: tag [built] ('?' qTag), gpu-card [CUSTOM ep010.gpu-card]
TIMING: nvidia@541.0
SOUND: ping

### L93 · 542.1 s
> Nvidia already plans for zero data-center sales in China. Its bigger risk is different. Chinese engineers learning CANN instead of CUDA.
SEE: CUT: Nvidia forecast sheet with `CHINA: $0`; then a classroom of Chinese engineers opening CANN books instead of CUDA books
PROP: document [built], gpu-card [CUSTOM ep010.gpu-card], dev-desk [CUSTOM ep010.dev-desk], code-port [CUSTOM ep010.code-port]
TIMING: nvidia@542.1 zero@544.1 china@546.1 cut@547.6 risk@547.6 chinese@549.1 engineers@549.6 cann@550.6 cuda@552.0
SOUND: paper, tick
SRC: Nvidia earnings guidance (see EP 009 fact-check)

### L94 · 553.6 s
> Back to that researcher in Shanghai. Today, moving his code costs him half again in time and money.
SEE: CUT: Back to the Shanghai researcher's laptop: the `+50%` meter
PROP: dev-desk [CUSTOM ep010.dev-desk], stat-viz [built]
TIMING: researcher@554.5 shanghai@555.2 cut@555.8 moving@555.8 code@556.4 half@557.4 time@558.3 money@559.0
SOUND: tick

### L95 · 560.1 s
> If that cost falls to almost nothing, Huawei's chips stop being the backup. They become the default.
SEE: The meter drains to zero; the crimson Ascend chip slides from a `BACKUP` slot into the `DEFAULT` slot
PROP: stat-viz [built], ascend-chip [CUSTOM ep010.ascend-chip], tag [built]
TIMING: cost@560.8 nothing@562.1 cut@562.5 huawei's@562.5 chips@562.8 backup@564.2 default@565.5
SOUND: ping

### L96 · 567.1 s
> <whispers> Whether that takes two years or ten, nobody can say for sure.
SEE: CUT: Slow pull-out over the whole canvas: the cracked CUDA wall across the China map; no sound
PROP: cuda-wall [CUSTOM ep010.cuda-wall], map [built], canvas [technique: infinite-canvas]
TIMING: two@568.0 years@568.4 ten@569.0 nobody@569.3 sure@570.6
HOLD: closing whisper, the picture breathes

### L97 · 571.7 s
> Until then, much of China's best AI still runs on Nvidia's code.
SEE: Final frame: green CUDA code still glowing beneath the Chinese chips on the map; fade to navy
PROP: cuda-wall [CUSTOM ep010.cuda-wall], ascend-chip [CUSTOM ep010.ascend-chip], map [built]
TIMING: china's@573.1 ai@573.7 nvidia's@575.1 code@575.4
HOLD: final line, fade out
