# EP 010 research: Huawei vs Nvidia CUDA: Why China Still Can't Break Free

Stage 1, Dec 10, 2026. This episode was picked from `episodes/topic-menu.md` (pitch 5, Ask Studio's top choice). It follows EP 009 (Huawei vs Nvidia), which covered the money and the chips. EP 010 covers the software layer. EP 009 gave CUDA a single passing line (ch 5), so this episode opens that up.
Research note: I worked from web search snippets and trade-press summaries. I could not open the FT, SCMP, Bloomberg and Reuters articles directly; their facts come from Tom's Hardware, TechRadar, eWeek, TechNode, Khaleej Times, TheNextWeb, Digital Today and The Register. `fact-check.md` rates every figure.

## The question
Huawei now ships almost as many AI chips in China as Nvidia. Yet China's top labs still do their biggest training on Nvidia. Why? The video's answer is CUDA: 20 years of software, tools and habits, plus a licence clause against translation layers. Then: is Huawei's answer working (open CANN, SuperPoD scale, DeepSeek's tools and the V5 plan)?

## Facts by chapter
**Shipments (IDC via Reuters, Oct 13-14, 2026).**
- China's data-center AI accelerator market, H1 2026: Nvidia 34%, about 678,000 units, down 44% year on year. Huawei 28%, about 572,000 units, up from "more than 300,000" a year earlier.
- Others: T-Head 7%, Cambricon 5%, Kunlunxin 4%, Hygon 3%. Total about 2.008M units.
- IDC did not say which Nvidia products are in the 34%.
- Sources: TechNode Oct 14, 2026; Khaleej Times / Yahoo Finance.

**Huawei's claim (Huawei Connect, Shanghai, Sep 2026).**
- Eric Xu says Ascend has overtaken Nvidia in China's market share. He gave no figures, and Reuters noted the lack of supporting data.
- Xu: "starting from next year, a lot of the AI model training will be based on the SuperPoD or SuperCluster based on Ascend 950DT."
- Huawei says it lacks the capacity to meet demand in China.
- The Ascend 960DT moved forward to Q1 2027 (TechCrunch, Sep 17, 2026).
- Sources: SCMP via HuaweiCentral, Malay Mail roundtable summary (Sep 30, 2026), TheNextWeb.

**CANN (Huawei's CUDA counterpart).**
- Huawei announced in Aug 2025 that it would open-source CANN (Tom's Hardware, TrendForce Aug 7, 2025).
- At Huawei Connect 2026 it said more than 5,200 monthly active developers use CANN, and that 61% are external, the first time external developers are the majority. These are Huawei's figures (Dutch IT Channel, Sep 23, 2026; Huawei newsroom).
- Outside analysts call the ecosystem early compared with CUDA.

**CUDA.**
- Announced November 2006, brought to scientists at SC06 (Nvidia blog "CUDA at 20", Nov 2026).
- Nvidia: "more than 11 million developers", "1,000+ CUDA-X libraries", 900 million downloads (Ian Buck, GTC DC, Dec 1, 2026).
- These counts are self-reported, with no method given (Jon Peddie). Earlier Nvidia figures conflict: 4M in FY2023, 6M in Mar 2026.
- AlexNet (Toronto, 2012) was trained on two Nvidia GTX 580 gaming GPUs and won ImageNet 2012 by a wide margin (top-5 error 15.3% vs 26.2%). This is widely documented (Krizhevsky et al. 2012).
- Licence clause: Nvidia's CUDA EULA bars reverse-engineering, decompiling or disassembling SDK output in order to translate it for a non-Nvidia platform. It has been in the online EULA since 2021 and in the downloaded EULA since 11.6. Reporters spotted it in March 2024 (Tom's Hardware, TechPowerUp, Mar 2024). It appears aimed at translation layers like ZLUDA.
- Ian Buck (Nvidia): AI coding agents are "actually accelerating CUDA adoption" (TheNextWeb, 2026).

**The rewrite cost (SCMP, Oct 2026, via Digital Today, AI Weekly, Interesting Engineering).**
- Researcher James Wang, at a Shanghai-affiliated institute: existing pipelines rely on CUDA, and CUDA code "cannot run directly on Ascend and requires extensive rewriting". Switching would add at least 50% to his team's time and cost.
- One engineer estimated about 10 engineers and more than six months to move Moonshot AI's Kimi K3. Open models might need a few developers and several weeks.
- Profilers built for CUDA do not show CANN bottlenecks with the same detail.

**DeepSeek R2 and Ascend (FT, Aug 2025, via Tom's Hardware, eWeek, The Register, TechRadar).**
- Chinese authorities urged DeepSeek to train R2 on Ascend. Huawei engineers worked on site, but DeepSeek could not complete a successful training run.
- Reported issues: unstable performance, slower chip-to-chip links, and limits in the CANN toolkit.
- DeepSeek used Nvidia for training and Ascend for inference. R2 had been expected in May 2025.
- January 27, 2025: Nvidia lost about $589B of market value in a day after DeepSeek's R1 release (widely reported, Bloomberg, Reuters).

**DeepSeek's turn (Sep 30, 2026).**
- DeepSeek and Huawei released open-source Ascend programming tools: compute and chip-to-chip communication libraries, plus Ascend support for TileLang, a high-level language DeepSeek calls simpler to program than CUDA.
- There are six modules, mirroring DeepSeek's earlier Nvidia tools (Reuters via Tom's Hardware; SCMP via TheNextWeb).
- The benchmarks ran on a proof-of-concept kit that is not publicly released (TechRadar).

**Post-training claim (Shenzhen government post, mid-2026).**
- A Huawei-led group (with the Shenzhen Loop Area Institute, HIT Shenzhen and the Shenzhen Research Institute of Big Data) says it completed full-parameter post-training of DeepSeek's 1.6-trillion-parameter V4-Pro on at least 1,000 Ascend 910C chips.
- Post-training is not pre-training from scratch. DeepSeek has not commented, and nobody has verified it independently (Tom's Hardware, SCMP).

**DeepSeek V5 plan (STAR Market Daily, about Nov 3, 2026; unconfirmed).**
- The report says DeepSeek plans to pretrain V5 on Ascend 950. Some outlets add at least 160,000 Ascend 950DT chips at a data center in Ulanqab, Inner Mongolia.
- Caiwen says chip selection is still underway. The timing is late 2026 or 2027.
- Bloomberg earlier reported DeepSeek did not plan to use the 950DT for training. Neither DeepSeek nor Huawei has confirmed.

**AI writing chip code.** ByteDance and Tsinghua published "CUDA Agent", a model that writes and optimizes CUDA kernels (TechWire Asia, Oct 2, 2026).

**US policy context (from EP 009's fact-check).**
- Nvidia's most advanced chips stay barred from China.
- Nvidia's forecasts assume zero H200/China data-center revenue (EP 009 L110-L112, Nvidia earnings call).

## Balance
- The pro-Huawei side: shipments are closing, CANN is open and growing, DeepSeek is now writing Ascend tools, and Huawei says SuperPoDs will take over training in 2027.
- The pro-Nvidia side: 11M vs 5,200 developers (counted differently), DeepSeek's R2 setback, Huawei's own capacity limits, the post-training claim is unverified, and Buck says AI agents speed CUDA up.
- The episode gives both readings (ch 6) and ends on a genuinely open question.
