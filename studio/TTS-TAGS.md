# Google AI Studio TTS (Gemini 3.8): expression tags — official list from the owner (Nov 26, 2026)

SCOPE: this rule is for THE CRIMSON FORECAST only. The Curious Lines channel has its own voice rules (its master prompt uses punctuation for pauses and no bracketed directions); do not change those unless the owner says so.

Rule: when writing narration for the owner to paste into Google AI Studio, add expression with these tags.
Do NOT fake pauses or emotion with extra dots ("....") or other punctuation tricks. Paste the tag inside the text, where the sound should happen.

**Pauses & breathing:** `<short pause>` `<long pause>` `<breath>` `<heavy breath>` `<exhales>` `<gasp>` `<pant>`
**Laughter & positive:** `<laugh>` `<laughter>` `<giggle>` `<cackle>` `<snicker>` `<snort>` `<guffaw>` `<cheer>` `<applause>`
**Reactions & vocal bursts:** `<shout>` `<scream>` `<shriek>` `<yell>` `<sigh>` `<sighs>` `<yawn>` `<sneeze>` `<groan>` `<grunt>` `<cough>` `<throat-clearing>` `<tsk>` `<hiss>` `<tut>` `<argh>` `<growl>` `<grr>`
**Distress & soft tones:** `<cry>` `<sob>` `<whimper>` `<whispers>` `<whispering>`

## House style and the style-instructions box (permanent, owner, Dec 2, 2026; box updated Dec 7, 2026)
House style is **Investigative Cinema** (60% conversational investigative curiosity, 40% cinematic documentary storytelling; full standard in `.claude/skills/crimson-retention/SKILL.md`). Voice: **Charon**. Paste this in the "Style instructions" box for every long-form chapter and every Short:

> Speak like a warm, grounded investigative documentary storyteller revealing a consequential mystery to an intelligent friend. Maintain a calm, confident, conversational tone with controlled cinematic tension. Never sound like a news anchor or a sensational YouTube narrator. Vary the pace like a real storyteller, never one constant speed: move briskly through setup, background and chronology, then slow down clearly for key numbers, reveals, contradictions and short punch sentences, with a beat of silence before them. Give slightly more weight to contrast words such as but, however, except, and nobody. Pause briefly before major revelations and let important questions breathe. Sound curious and engaged, never monotonous, robotic, excessively dramatic, or artificially excited.

Paste narration as short paragraphs (3-5 sentences), never one sentence per line: AI Studio pauses at every line break and the read turns choppy. Tags stay inside the paragraph.

The box does not create retention by itself: the script has to carry the rhythm, contrast and curiosity.

## Two voices (DIRECTOR-NOTES 72, Dec 10, 2026)
Scripts with `Q:` lines use Google AI Studio's two-speaker mode: Speaker 1 `Narrator` = Charon, Speaker 2 `Listener` = **Puck** (owner, Dec 10, 2026; the same on every episode and Short). `python3 tools/soundbites.py tts NNN` writes the paste files with the speaker labels and `tts/two-voice-setup.txt` with this style box:

> Narrator: the Investigative Cinema narrator above (calm, grounded, confident storyteller revealing a consequential mystery to an intelligent friend; never a news anchor or a sensational YouTube narrator).
> Listener: a curious, quietly suspenseful viewer who asks a short, genuinely puzzled question or doubt. Slow, deliberate pace with a small hesitation before the key word, as if sensing something is off. Low, hushed, intrigued, never theatrical, never mocking, never louder than the narrator. The narrator answers right after, unhurried.

Tags (`<short pause>` ...) work in both voices; keep them mostly on the narrator.

## How to use them on this channel
- Our narrator is a warm, grounded investigative storyteller (calm, confident, never loud): use mostly `<short pause>`, `<long pause>`, `<breath>`, `<sighs>`, `<whispers>`, and rarely `<tsk>` or `<gasp>`.
- Put `<long pause>` before a reveal, a meaningful contradiction or a twist, `<short pause>` after a key number or date, `<whispers>` for "nobody can say for sure" lines.
- Avoid laughter, cheering, shouting or crying on news-documentary topics (it breaks the serious tone and can sound gossipy). Use them only if the owner asks for a lighter episode.
- Max about one tag per 2–3 sentences; too many sounds robotic.
- EP 003's approved audio was recorded before this list; do not re-record it. Use tags from the next episode on.
