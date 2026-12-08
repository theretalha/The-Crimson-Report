# EP 006: Thumbnails and titles

Rules: DIRECTOR-NOTES 26-27, 32 and 49 (one recognisable subject a stranger names in a second; 2-3 words that open a question the title doesn't answer; search phrase in the first 40 title characters; 3 pairs for Test & compare). One visual style: 2D dossier look, crimson / black / cream. FINAL (Dec 2, 2026): built in `studio/src/ThumbsEp006.tsx` (compositions `Thumb-E6A/B/C`), exported 1280x720 to `studio/out/ep006/thumbs/thumb-A.png`, `thumb-B.png`, `thumb-C.png` (each ~0.5 MB). Dark base, crimson only as accent (rule 52).

**Obituary exception to rule 32:** no crimson bar over Buffett's eyes. On a death notice it reads as disrespect or accusation. Use a clean high-contrast B&W portrait.

| | Thumbnail | Recognisable subject | Words | Pairs with |
|---|---|---|---|---|
| **A** | Warren Buffett's real photo, high-contrast B&W, right half; on the left a generic glass bottle with a crimson `5¢` price tag | Buffett's face + a bottle | **IT STARTED HERE** | T1 |
| **B** | Buffett's photo smaller at the right; centre: a torn letter showing `$11 3/8` with a crimson circle; brick mill silhouette behind | Buffett + a letter | **12 CENTS** | T2 |
| **C** | Buffett's photo; a share certificate split in two, one half flowing to three silhouettes, the other half to a crossed-out charity box | Buffett + certificate | **WHO GETS IT?** | T3 |

## Titles (YouTube shows ~60 chars; search phrase in first 40)
| # | Title | Chars | Search phrase in first 40 |
|---|---|---|---|
| T1 | Warren Buffett Dies at 96: How a Paperboy Built Berkshire | 57 | "Warren Buffett Dies at 96" |
| T2 | Warren Buffett's Life: The 12-Cent Grudge Behind Berkshire | 58 | "Warren Buffett's Life" |
| T3 | Warren Buffett's Fortune: Who Gets His Billions Now? | 52 | "Warren Buffett's Fortune" |

**Recommendation:** upload with **A + T1** (the death is what people search this week). Run Test & compare with **B + T2** and **C + T3**. After the news week passes (about Dec 10), switch the lead title to T2 for evergreen search.

## Notes
- Photo: USA International Trade Administration, public domain (Wikimedia Commons), licence checked Dec 2.
- Thumbnail C shows `$150B`, a press-reported figure (hedged in the video as ACCORDING TO REPORTS). If you want it hedged on the image too, change it to `$150B+?` in `ThumbsEp006.tsx`.
- No Coca-Cola, Berkshire or other logos in thumbnails; bottles and certificates are generic drawings.
- Titles avoid ALL CAPS, "SHOCKING", "EXPOSED", and any unverified claim.
