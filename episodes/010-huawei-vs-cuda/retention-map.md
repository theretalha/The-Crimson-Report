# EP 010 retention map (line numbers are 0-based, as in script_lint / shot-list)

Open loops target every 30-45 s, hard max 90 s apart. Times are estimates at 2.4 words/s until the real word timing exists.

L0 | OPEN | Huawei sells almost as many chips: why can't China break free of Nvidia's software? (0 s)
L4 | OPEN | Why do China's top labs still build on Nvidia? (~31 s)
L5 | CLOSE L4 | Their code runs on CUDA; moving it costs at least 50% more.
L7 | OPEN | Why not just rewrite the code? (~54 s)
L8 | CLOSE L7 | CUDA is twenty years of tools that millions learned by heart.
L9 | OPEN | How did a free download become the hardest wall in the chip war? (~64 s)
L18 | CLOSE L9 | AlexNet ran on gaming cards; researchers everywhere bought Nvidia and learned CUDA.
L21 | OPEN | What's the catch for China? (~135 s)
L22 | CLOSE L21 | CUDA only runs on Nvidia chips, and the license bars translating its output.
L23 | CLOSE L0 | A lab can buy Huawei chips, but its CUDA code won't follow them.
L24 | OPEN | How hard can rewriting code be? (~155 s)
L29 | CLOSE L24 | Extensive rewriting; at least 50% more time and cost.
L31 | OPEN | How big is the bill for a closed model? (~194 s)
L32 | CLOSE L31 | About ten engineers and six months for Kimi (one engineer's estimate).
L34 | OPEN | Did anyone try a full switch? (~213 s)
L35 | CLOSE L34 | DeepSeek did.
L38 | OPEN | Could DeepSeek build R2 on Chinese chips? (~231 s)
L41 | CLOSE L38 | No successful training run on Ascend (FT).
L44 | OPEN | Were the chips the whole problem? (~269 s)
L45 | CLOSE L44 | Only part: Huawei's software was one complaint.
L46 | OPEN | Can Huawei build its own CUDA in a few years? (~279 s)
L54 | CLOSE L46 | CANN is open and growing, but the developer bar is ~2,000x shorter.
L55 | OPEN | Can Huawei win on size instead? (~332 s)
L57 | CLOSE L55 | SuperPoDs; Xu says a lot of training moves onto them next year.
L59 | OPEN | Can Huawei make enough of them? (~356 s)
L60 | CLOSE L59 | Not by Huawei's own account.
L61 | OPEN | Who fixes the software? (~365 s)
L65 | CLOSE L61 | DeepSeek now writes Huawei's missing software.
L66 | OPEN | What was the Shenzhen government's bigger result? (~395 s)
L67 | CLOSE L66 | Post-training on 1,000+ Ascend chips (claimed, unverified).
L70 | OPEN | Has anyone built a top model from scratch on Huawei? (~417 s)
L71 | CLOSE L70 | Not publicly; then the V5 report.
L75 | OPEN | Will DeepSeek's V5 run on Ascend work? (~447 s)
L76 | OPEN | So who's winning? (~454 s)
L82 | OPEN | Couldn't an AI write the Huawei code? (~491 s)
L83 | CLOSE L82 | ByteDance and Tsinghua built one; habits may matter less.
L87 | CLOSE L76 | Both readings can be true: CUDA today, AI tools tomorrow.
L88 | OPEN | Which reading wins? (~526 s)
L89 | CLOSE L75 | V5 from scratch on Ascend is the first thing to watch.
L92 | OPEN | Where does that leave Nvidia? (~551 s)
L93 | CLOSE L92 | China is already zero in its plans; the risk is engineers learning CANN.
L95 | CLOSE L88 | If the rewrite cost falls to nothing, Huawei becomes the default.
L96 | OPEN | How long will that take? Nobody can say for sure. (~577 s, closer)
