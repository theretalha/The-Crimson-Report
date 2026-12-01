# EP 004 (rebuild): thumbnails and titles

Rules: DIRECTOR-NOTES 26-27, 32 and **49** (one recognizable subject a stranger names in a second; 2-3 words that open a question the title doesn't answer; search phrase in the first 40 title characters; 3 pairs for Test & compare). One style: the 2D dossier look, crimson/black/cream. Built in Stage 3 (`studio/src/Thumbs.tsx`, pattern `ThumbsRepack.tsx` RepackR1 for the photo treatment). 1280x720, under 2 MB.

Why the old EP 004 set failed rule 49: the lead thumbnail was a grey magnet on a belt and two calendar sheets. Abstract objects, the same problem YouTube flagged on the $5B thumbnail.

| | Thumbnail | Recognizable subject | Words | Pairs with |
|---|---|---|---|---|
| **A** | Xi Jinping's real photo in high-contrast black and white, small crimson bar over the eyes only (rule 32 style). Behind him a big wall switch; a grey magnet in his hand's line of sight. Calendar strip at the bottom: 1 JAN (US flag) and 10 JAN (China flag) ringed | A world leader's face | **9 DAYS** | T1 |
| **B** | An F-35 in side view, cut-away panel showing glowing magnets inside, one magnet with a China tag being pulled out by a crimson hook | A fighter jet | **BANNED JAN 1** | T2 |
| **C** | Trump and Xi real photos, black and white, split face to face, a magnet between them sparking | Two faces everyone knows | **WHO BLINKS?** | T3 |

## Titles (YouTube shows about 60 characters; search phrase first)
| # | Title | Chars | Search phrase in first 40 |
|---|---|---|---|
| T1 | China's Rare Earth Deadline Is Jan 10. America's Comes First | 60 | "China's Rare Earth Deadline" |
| T2 | Rare Earth Magnets: The Pentagon's Jan 1 Ban Isn't Ready | 56 | "Rare Earth Magnets", "Pentagon" |
| T3 | Rare Earths: Who Blinks First, China or the US? | 47 | "Rare Earths", "China" |

**Recommendation:** upload with **A + T1** (a face, a number that opens a question, a dated search phrase). Run Test & compare with **B + T2** and **C + T3**. Check CTR at 48 h: under 4% means swap.

## Notes
- The eyes bar is a documentary style mark, not a claim about the person; the video says nothing negative about Xi personally. If the owner prefers no bar on a head of state, use the plain black-and-white photo.
- Photos: `public/photos/xi-jinping-2019.jpg` and `public/photos/donald-trump.jpg` already in the repo (free licence, credits in their CREDITS). F-35 is drawn (custom prop), not a photo.
- T2 "Isn't Ready" is backed by fact-check L100-L109 (no China-free magnets at scale before 2028; contractors asked for a delay).
