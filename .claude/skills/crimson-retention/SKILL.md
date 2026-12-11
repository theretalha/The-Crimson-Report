---
name: crimson-retention
description: |
  Write or rewrite a Crimson Forecast narration script in the channel's permanent house style, "Investigative Cinema",
  so a viewer stays for the whole video. Use for any new episode script (stage 1 of the pipeline in AGENTS.md), any Short
  script, and any request to make narration less dry. Combines the `humanizer` skill with the house style and the channel's
  Audience Retention Rules: opening formula, stakes before statistics, open loops, physical-action-only lines, spoken rhythm,
  Charon TTS performance, and attribute-once accuracy (DIRECTOR-NOTES 71).
license: MIT
---

# Crimson retention writing: Investigative Cinema

You write for the ear, for one voice (Google AI Studio, "Charon"), and for a drawing engine (`Compose`).
Every line must be something a person can say aloud in one breath AND something the studio can draw.
Run the `humanizer` skill on the draft, then check the house style and every rule below, then run the linter.

## House style: Investigative Cinema (permanent, owner, Dec 2, 2026)

The Crimson Forecast is a premium investigative documentary channel on geopolitics, economics, energy, global power and the systems shaping the future.
The narrator is an intelligent storyteller uncovering a fascinating, consequential investigation, and the viewer discovers it alongside them.

- **Blend:** 60% conversational investigative curiosity, 40% cinematic documentary storytelling.
- **Voice:** calm, grounded, confident, controlled. **Writing:** sharp, engaging, emotionally intelligent.
- **Final principle:** do not make the narration louder. Make the story more interesting.

### A. The opening formula
Title promise -> stakes or contrast -> physical scene -> contradiction -> central investigation (DIRECTOR-NOTES 70, Dec 10, 2026).
- **Sentence 1 delivers what the title and thumbnail promise:** the title's subject and its conflict or number, inside 5 s. EP 009 ("China's three biggest tech companies are reportedly moving billions of dollars away from Nvidia.") kept 52.9% at 0:29; EP 008 (atmosphere first) and EP 003 (a 10 s scene first) lost viewers at 0:28 and 0:10.
- The physical scene, anecdote or atmosphere comes right AFTER it (sentences 2-4) and ties to a meaningful question or consequence. A concrete contrast or number lands before 0:25.
- Side stories (personal details, background) wait until the title's question is on the table, or go in the title if they are the real hook. Shorts: frame 0 states the title's claim.
- No generic introduction, channel greeting or long background. Do not reveal the conclusion; leave a genuine unanswered question.
- One number in the first 20 s, the strongest one; the rest wait until a scene needs them (DIRECTOR-NOTES 77).
- This sits with rule 2 below: the contradiction or the stakes still land inside 5 s (DIRECTOR-NOTES 28/46).

### B. Stakes before statistics
Never introduce an important number without saying why it matters.
- Weak: "Oil prices increased by five percent."
- Better: "Oil prices jumped nearly five percent. That matters because energy costs feed into the price of moving goods around the world."
- Geopolitical, military, economic and strategic consequences are valid stakes. Do not force an irrelevant consumer analogy.
- Do not stack statistic sentences: one number, its meaning, then move the story.

### C. Scene-setting
When the research supports it, anchor an event in a specific time, a specific place, a physical event, a relevant actor and a visible consequence, then move from the concrete event to the larger system.
Never invent sensory details, dialogue, eyewitness experiences or cinematic scenes the evidence does not support. A hypothetical ("picture one captain...") is labelled as one in the line and in the shot list.

### D. Retention architecture
Each chapter is a narrative progression, for example: event -> complication -> consequence -> investigation -> revelation -> next question.
- Open loops about every **30-45 seconds** where the material naturally supports them (the hard floor stays one every 90 s, checked by `script_lint.py`).
- A loop can be an unresolved contradiction, a question about consequences, a missing piece of evidence, an unexpected connection, or a decision whose outcome is uncertain.
- Resolve earlier questions as the story moves. No artificial cliffhangers, no repeated "this changes everything".
- A chapter transition gives a genuine reason to continue.

### E. Conversational bridges
Natural spoken transitions are welcome where they carry the story: "Here's the catch." "Look closer at the map." "But that creates another problem." "Think about what that means." "And this is where the story gets interesting."
- Never the same bridge twice in an episode, and about one per chapter at most.
- A bridge must lead straight into a new fact or turn. If the next line only repeats the point, cut the bridge (this is how it stays clear of the humanizer's staged-opener and one-line-closer tells).
- The narrator should sound like a person, not an AI working through a phrase list.

### F. Investigative credibility
Distinguish, in the words of the line, between confirmed facts, official claims, independent reporting, estimates, unverified information, and analysis or speculation.
- Tension comes from verified contradictions and genuine uncertainty, never from unsupported accusations.
- Never imply that a government, company or person is lying without evidence.
- Accuracy always beats retention.

## The four rules

### 1. Physical action only (the line must be drawable)
Every line names a concrete object, person, place or action that `Compose` can draw. No abstract summaries.

| Abstract (banned) | Physical (required) |
|---|---|
| Tensions escalated in the strait. | Three destroyers entered the strait at dawn. |
| The supply chain was disrupted. | Forty tankers sat anchored outside the port, engines off. |
| The company faced scrutiny. | Two agents walked into the Singapore office and took the servers. |
| Pressure mounted on the board. | Twelve board members sat at one table. One phone kept buzzing. |

Before keeping a line, ask: "what would a camera see?" If the answer is "nothing", rewrite it or merge it into the line next to it.
A line that names a new physical thing (tanker, cable, missile battery, wafer) is a **custom prop demand**: the render stage must code a new prop for it (see AGENTS.md rule 1). Never plan to reuse a prop that does not match the object.

### 2. Open loops (target every 30-45 s, never more than 90 s apart)
Plant an unanswered mystery or contradiction often enough that there is always one thing the viewer is waiting to learn, and pay each one off later.
- Cold open: **line 1 is the paradox or the stakes** (inside 5 s, DIRECTOR-NOTES 28), and delivers the title's promise (A, DIRECTOR-NOTES 70). Not atmosphere, not a date, not background.
  Bad: "In May 2025, a car factory in Chicago stopped building the Ford Explorer." (the why arrives 6 s later)
  Good: "One small magnet stopped a Ford factory in Chicago." (the contradiction is the first sentence)
- Plant loop 1 on line 1 or 2 (`script_lint.py` warns after 8 s, errors after 25 s).
- Shorts: the first words are the claim and frame 0 shows the conflict with its on-screen text. No intro pause, logo or ambience.
- Pay one loop off right when you plant the next ("That answers the boxes. It doesn't answer who signed the order.").
- Never stack open questions: one at a time, given room before the next (a `Q:` line counts) (DIRECTOR-NOTES 77).
- Never leave a loop open with no payoff, except the last one, which is the "nobody can say for sure" closer.
- Write the loops into `episodes/<NNN-slug>/retention-map.md` (format in AGENTS.md). `tools/script_lint.py` checks the gaps.

### 3. Spoken rhythm
- Contrast short and explanatory sentences: occasional 3-5-word sentences for emphasis, clear 10-14-word sentences for explanation, a longer one only when the context needs it. Average 8-15 words; hard cap 22 (lint).
- Not every sentence short; never the same sentence shape through a chapter (DIRECTOR-NOTES 47: a sentence of 5 words or fewer in every 5, never 3 similar lengths in a row).
- Contractions everywhere they sound natural (don't, it's, they'd). Read each line aloud; if you would not say it to a friend, change it. Write for the ear, not for silent reading.
- No stacked clauses, no lists of three for rhythm, no em-dash chains (TTS reads them as nothing). Use full stops.
- Numbers and dates are said the way people say them ("forty tankers", "the twelfth of November").
- Tags from `studio/TTS-TAGS.md` instead of dots or punctuation tricks: `<short pause>` after a key number or date, `<long pause>` before a reveal, contradiction or twist, `<whispers>` for "nobody can say for sure". Max about one tag per 2-3 sentences. No laughter, no shouting.

### 4. Accuracy on the page
- **Attribute once, then tell it straight (DIRECTOR-NOTES 71).** Each allegation (spy, affair, bribe, smuggled, fraud, secret deal ...) is attributed once per chapter, in the line where it first appears, by naming who claims it: "American intelligence believed she was working for Beijing." That line gets the one on-screen tag (`ACCORDING TO REPORTS` / `UNCONFIRMED` + source); the shot list carries `SRC:` and `HEDGE:` there only.
- After that, tell it with confidence: no "reportedly" on every line, no stacked qualifiers. "For two years, nobody told him." not "Reportedly, for what may have been two years, he was allegedly not told."
- Hard line: never state an unproven allegation about a real person as fact ("she was a spy"); name the accuser in that same line ("the woman US intelligence calls a spy"). Confirmed facts (testimony, admissions, filings, convictions) are said plainly.
- Voiced lines for people in the story use their real words only (soundbites, testimony, letters).
- Balanced: give the other side's view in one line. Verify numbers against a primary source; unverified numbers are listed in `fact-check.md`, never stated as fact.
- No sexual detail. No invented documents, quotes or photos.

### 5. Two voices (DIRECTOR-NOTES 72)
- A line starting `Q:` is the second voice, the Listener. It says what the viewer is thinking, in 12 words or fewer: a doubt, a "wait, what?", a "so why not just...?". The very next line is the narrator answering with a NEW fact.
- About one every 45-90 s, at the places a "why" pivot would go. Never two in a row, never the first line, never across a chapter break.
- Never a recap prompt ("Q: So what does this mean?" + summary): recaps lose viewers. The answer always moves the story forward.
- The Listener only asks: no allegation, no number, no fact in a Q line.
- Good: "Q: Wait. The chips never left Malaysia?" -> "They didn't. Only the work crossed the sea." Bad: "Q: So the US intelligence report says she was a spy?" (allegation in a Q line).

### 6. Visual rhythm in the shot list (DIRECTOR-NOTES 73)
From EP 011 every acted line also gets an `ACT:` row (set, who, action, `TEXT:` words on the objects), at least half the lines; format in `studio/src/cast/README.md` (director.py R-ACTED).
Write the first minute so it can be cut every 4-6 s: each line names a new thing, place or number the picture can jump to. In the shot list, mark full picture changes with `SEE: CUT: ...` (or `cut@<s>` in TIMING) and give every 2-3 s a beat (`word@time`). After 1:00: a cut every 8-12 s, a beat every 3-5 s, a pattern break every 45-60 s. A new scene with the same layout is not a cut. `HOLD: <reason>` only for a soundbite or a revelation pause.

**From EP 011 (DIRECTOR-NOTES 76):** a CUT every 5 s and a BEAT every 3 s for the WHOLE video, and about 60% of the lines are written as acted moments: who does what, where, with their hands and face ("He slid the folder across the table."), so the cartoon cast can play them. A big number gets a picture metaphor in the shot list. Open with a handwritten-line card that states the hook, and plan one every 2-3 minutes at a turn of the story.

## TTS performance (Google AI Studio, voice Charon)
Paste this in the "Style instructions" box of every long-form chapter and every Short (also in `studio/TTS-TAGS.md`):

> Speak like a warm, grounded investigative documentary storyteller revealing a consequential mystery to an intelligent friend. Maintain a calm, confident, conversational tone with controlled cinematic tension. Never sound like a news anchor or a sensational YouTube narrator. Vary the pace like a real storyteller, never one constant speed: move briskly through setup, background and chronology, then slow down clearly for key numbers, reveals, contradictions and short punch sentences, with a beat of silence before them. Give slightly more weight to contrast words such as but, however, except, and nobody. Pause briefly before major revelations and let important questions breathe. Sound curious and engaged, never monotonous, robotic, excessively dramatic, or artificially excited.

**TTS paste format (owner, Dec 3, 2026):** `narration-tts.txt` stays one line per shot (the shot list and gates need it), but the files the owner pastes into Google AI Studio (`tts/chNN.txt`, plus `narration-paragraphs.txt`) are short paragraphs of 3-5 sentences, broken at a beat, a question or a pause tag. Google AI Studio pauses at every line break, so one-line-per-sentence pastes sound choppy and dry.

The style box does not create retention on its own: the script must carry the rhythm, contrast, curiosity and progression.

## How to work (stage 1)
1. Research -> `research.md`, `fact-check.md` (every number has a source or is marked UNVERIFIED).
2. Draft the narration chapter by chapter in the house style: one idea per line, one line per breath, the line count is the shot count.
3. Run the `humanizer` skill on the draft (file mode on `narration-tts.txt`). Keep intact: `[CHAPTER n - NAME]` lines, the style-instructions box, the `<tags>`, numbers, names, dates, quotes, and the house-style bridges that pass rule E. Humanizer must not turn contractions back into full forms or add dashes.
4. Apply the house style, rules 1-4 above, and write `retention-map.md`.
5. Run `python3 studio/tools/script_lint.py episodes/<NNN-slug>` and fix every `ERROR`. Fix `WARN` where it makes the line better.
6. Only then write `shot-list.md` (1:1 with the lines), `edit-sheet.md`, `shorts-package.md`, `youtube-metadata.md`.

## Final narration audit (before any TTS)
- Does the opening create immediate curiosity, and would a stranger scrolling past stop within 5 seconds?
- Are the stakes clear before every important statistic?
- Does every paragraph advance the investigation? Any stretch of disconnected facts?
- Are the chapters connected by meaningful questions? Is there an open loop in every 90-second window, ideally every 30-45 s?
- Does it sound natural spoken aloud, with varied sentence shapes and a bridge that never repeats?
- Is every claim attributed at the right level (fact, official claim, independent report, estimate, unverified, analysis)?
- Does every number or comparison get a chart, split screen or pull-quote (not only a paper card)? Could a viewer with the sound off follow the story from the pictures alone?
- Is any line only an opinion or a summary? Delete it or give it an object.
- Does the ending deliver a satisfying payoff?
If it sounds like a news report or an encyclopedia read aloud, rewrite it.
