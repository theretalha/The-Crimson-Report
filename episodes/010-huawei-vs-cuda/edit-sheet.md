# EP 010: Edit sheet

**Length:** 9:32 (98 narration lines, ~1,400 words, 8 chapters, 10 Listener lines, no soundbites). Times below are the real ones from `src/data/ep010-timing.json` (Stage 2).
**Voices (DIRECTOR-NOTES 72):** Narrator = Charon, Listener = Puck (`Q:` lines, two-speaker mode). On screen the Listener is a crimson `?` tag (qTag), never a caption.
**Moods (DIRECTOR-NOTES 54):** navy, forest, plum, slate rotated per chapter (`moodForChapter`), crimson accent only, `captions: false` and `titleSize: 'none'` on every scene, no video or image backgrounds (note 63). No chapter sound (note 57).
**Files:** `shot-list.md` (1:1 `### L<N>`), `custom-props.md` (10 props coded in Stage 3), `retention-map.md` (22 loops, about 25-45 s apart), `fact-check.md`, `research.md`.
**Tone:** an investigation of a software moat, not a verdict. IDC numbers are `ESTIMATE`; Nvidia's developer count and Huawei's CANN and SuperPoD figures are `CLAIMED`; the FT's DeepSeek R2 story and the STAR Market Daily V5 plan are `ACCORDING TO REPORTS` / `UNCONFIRMED`; the Shenzhen post-training result is the government's claim. Chapter 06 gives both readings equal weight. Re-check the news the day before TTS (any DeepSeek V5 confirmation, new IDC numbers, Huawei SuperPoD shipping news) and update L71-L75 and L89-L91 if it moved.
**Visual rhythm (note 73):** the shot list plans a cut about every 3.5 s in the first minute and every ~4 s after (gate: `director.py` R-RHYTHM; `stage.py stills` measures the rendered first 60 s).
**Motion-design quota (note 62):** technique scenes in ch 0 (infinite canvas L0-L3, map flyover L9), ch 1 (map flyover L16-L18), ch 4 (parallax SuperPoD L55-L56), ch 5 (map flyover L62, L66, L73), ch 7 (infinite canvas L88-L96). Five chapters, chapter 0 included.
**Motion toolbox (note 55):** the CUDA code wall as the running object (built, gated, outlined, cracked, worn down: match cuts ch 0 -> ch 3 -> ch 5 -> ch 7), the code block that won't port (ch 0, 2), the training monitor crash (ch 3), kinetic counters (570k vs 680k, 11M vs 5,200, -$589B, +50%), split panels (CUDA vs CANN, build vs post-train, today vs tomorrow), scales for the two readings (ch 6).

| # | Chapter | Start (real) | Lines | Mood | What the viewer must get | Retention device |
|---|---|---|---|---|---|---|
| 0 | THE WALL | 0:00 | L0-L10 | navy | Huawei's shipments almost match Nvidia's in China, yet labs stay on Nvidia because of CUDA; +50% cost to move | Title promise on L0; paradox; Q L7; loop L9 "how did a free download become the wall?" |
| 1 | THE GAMBLE | 1:10 | L11-L25 | forest | CUDA 2006, gaming cards, AlexNet 2012, 11M developers (Nvidia's count), the licence clause | Q L15, Q L24; closes L9, opens "how hard is rewriting?" |
| 2 | THE REWRITE | 2:38 | L26-L35 | plum | Why rewriting is hard: CANN, profilers, Kimi estimate 10 engineers / 6+ months; open models easier | Q L34; reveal DeepSeek |
| 3 | THE CRASH TEST | 3:32 | L36-L46 | slate | DeepSeek's R2 on Ascend failed (FT), back to Nvidia; software was part of the problem | Monitor crash; Q L44; loop L46 "can Huawei build its own CUDA?" |
| 4 | HUAWEI'S ANSWER | 4:37 | L47-L61 | navy | Open CANN, 5,200 devs vs 11M (counted differently), SuperPoD, Ascend 960 early 2027, capacity short | Q L52, Q L59; hands the problem to the labs |
| 5 | THE ALLIES | 5:58 | L62-L75 | forest | DeepSeek ships Ascend tools + TileLang; Shenzhen post-training claim; V5-on-Ascend report vs Bloomberg | Q L70; "first big crack" |
| 6 | TWO READINGS | 7:22 | L76-L87 | plum | Shipments say Huawei closing; training says Nvidia; AI agents could cut either way; export rules push labs to Huawei | Scales; Q L82 |
| 7 | WHAT TO WATCH | 8:32 | L88-L97 | slate | Three signals (V5, SuperPoDs, developer count); Nvidia's risk; the +50% callback; open ending | Q L92; whisper closer L96 |

## Named people and photos
Eric Xu (L57) and Ian Buck (L81) get real free-licence photo cards (`assets-todo.md`). The Shanghai researcher (L5, L29, L94) is not named in the script: a faceless silhouette at a laptop, no photo. Companies are text tags, never logos.
