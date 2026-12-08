# EP 008: Edit sheet

**Length:** 16:42 (1002.3 s from the recorded audio, 213 lines, 9 chapters; times from `src/data/ep008-timing.json`). · **Format:** 16:9 explainer motion on the four mood colours, no video/image backgrounds, no burnt-in captions (SRT only).
**Gates: waived by the owner on Dec 5; script is the owner's own and used as written.** Known misses: see below.

| # | Chapter | Lines | Mood | What the viewer must get | Technique scene |
|---|---|---|---|---|---|
| 0 | THE QUESTION NOBODY EXPECTED (0:00) | L0-L21 | navy | Dec 3 hearing; relationship not disclosed; Megaspeed; the stakes | infinite canvas (L17-L18) |
| 1 | THE COMPANY THAT BECAME A NATIONAL SECURITY ASSET (1:39) | L22-L45 | forest | GPU to AI chip; export restrictions; the route problem | parallax (L24-L27), map flyover (L32-L35) |
| 2 | ENTER ALICE (3:28) | L46-L75 | plum | How they met (unverified), the relationship, who she is, spy allegation vs proof | none |
| 3 | THE SENTENCE THAT CHANGED THE HEARING (5:34) | L76-L95 | slate | The "normal" statement, the gap, governance | none |
| 4 | THE CHIPS THAT COULD REACH CHINA (7:14) | L96-L117 | navy | Diversion route, 2024 scrutiny, June 2025 no-sell, smuggling admission | infinite canvas (L100-L103), map flyover (L98-L99) |
| 5 | THE WARNING SIGNS (9:04) | L118-L134 | forest | Kennedy's questions, CEO responsibility | none |
| 6 | THE BOARD, THE WIFE, AND THE CEO (10:35) | L135-L157 | plum | Board disclosure, clearance, opening statement | none |
| 7 | WASHINGTON, BEIJING, AND THE POLITICS OF AI (12:11) | L158-L180 | slate | Policy conflict, Trump administration, the real question | parallax (L158-L163) |
| 8 | THE REAL STORY BEHIND THE SCANDAL (14:19) | L181-L212 | navy | Recap of what he admitted/denied; open questions; the lesson | infinite canvas (L193-L197) |

## Known gate misses (owner waived)
- `script_lint`: 19 ERRORs (9 sentences over 22 words, 6 unhedged allegation words, 2 abstract phrases, 66 lines with nothing drawable, no retention-map at first), 0 TTS tags, ~18.9 min vs 11-13.5 target.
- `director.py --strict`: about 190 violations (lazy reuse of generic props on non-named lines; unknown generic props like `barrier`, `pc`); the shot list is a best-effort map on owner-supplied lines.
- Technique-scene quota met in 6 of 9 chapters (incl. chapter 1).
- Photos: Alice Huang has no free-licence photo (name card only).

## Cut, backdrop, sound
Mood colour under every scene; whoosh/paper transitions; SFX 18-24 dB under voice; zero risers; no SFX on the last two lines; on-screen hedges `ACCORDING TO TESTIMONY` / `ACCORDING TO REPORTS` + source on every allegation line.
