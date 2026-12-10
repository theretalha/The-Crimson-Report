---
name: crimson-youtube-seo
description: |
  Write YouTube metadata for a Crimson Forecast long-form video or Short: title, description (first lines, chapters, sources,
  corrections), tags, hashtags, upload file name, thumbnail/SRT names and pinned comment. Use at Stage 1 (youtube-metadata.md,
  shorts-package.md, packaging.md) and whenever the owner asks for titles, descriptions, tags, hashtags or upload names.
  Built on YouTube's own Help Center rules plus the channel's packaging rules (DIRECTOR-NOTES 26-27, 49).
license: MIT
---

# Crimson YouTube SEO (metadata and upload names)

Search brings about half our views (DIRECTOR-NOTES 27), but YouTube says the title, thumbnail and description matter most, and recommendations drive most discovery. So metadata must be accurate, specific and clickable, never stuffed. Accuracy rules from the house style apply here too: no unproven claim in a title, every allegation hedged.

## A. Official YouTube rules (verified on support.google.com, Dec 2, 2026)
| Item | Rule | Source |
|---|---|---|
| Title | Hard limit **100 characters**, no invalid characters (`<` `>`). | Help 57407 |
| Description | Hard limit **5,000 characters**. | Help 57407 |
| Most important metadata | "title, thumbnail, and description are more important" than tags. | Help 146402 |
| Tags | "play a minimal role" in discovery; useful when the subject is **commonly misspelled**. Excessive tags in the description are spam. | Help 146402 |
| Hashtags | Allowed in title and description. Up to **3** hashtags from the description can appear by the title. More than **60** hashtags: all are ignored. No spaces; misleading or unrelated hashtags can be removed. | Help 6390658 |
| Chapters | First timestamp **00:00**, at least **3** timestamps in ascending order, each chapter at least **10 seconds**, listed in the description. | Help 9884579 |

## B. Industry guidance (third-party SEO guides; useful, not official)
- Only about the first 40-70 title characters show in search and on mobile. Front-load the search phrase.
- The first ~150 description characters act as the search snippet and the only text visible before "more" (Shorts player too).
- 2-3 hashtags is the common recommendation; more looks spammy.
- Upload file name with the keyword (`warren-buffett-worst-deal.mp4`) may help a little; the effect is unproven, but it never hurts. Never upload `final_v2.mp4`.
- Tag character total is about 500 (reported by guides, not on the Help page).

## C. Channel rules (DIRECTOR-NOTES 26-27, 49; packaging.md)
- **Search phrase in the first 40 characters** of the title (the words people type: "Strait of Hormuz", "Warren Buffett").
- Title is a specific fact, number, place or a real question. No ALL CAPS, no "SHOCKING", "you won't believe", "exposed", "caught", no claim stated as fact when it is a claim.
- Title and thumbnail work as a pair: the title carries the facts and the search phrase, the thumbnail's 0-4 words open a question the title does not answer and never repeat it. The thumbnails themselves (three concepts, image prompts, pairings, scores, test plan) come from the `crimson-thumbnail-strategy` skill and go in `packaging.md`.
- Long-form titles: aim 50-65 characters. Shorts titles: aim under 50, the hook first.

## D. Templates

### Long-form title
`<Search phrase>: <specific curiosity>` or `<Search phrase> <surprising fact or number>`. Count the characters (`python -c "print(len('...'))"`).
Examples: `Hormuz Tankers Hit Mines: What It Means for Oil Prices` (54) · `Warren Buffett Dies at 96: How a Paperboy Built Berkshire` (57).

### Long-form description (order)
1. **Lines 1-2 (~150 characters):** the search phrase and the stake, as a real sentence. No links, no hashtags here.
2. **What the video covers:** 2-3 short sentences in the Investigative Cinema voice, naming who claims each allegation once ("Iran says", "US intelligence believes"); never an allegation as fact (DIRECTOR-NOTES 71).
3. **Chapters:** `0:00 The claim` first, then one per chapter (at least 3, each at least 10 s), names in sentence case with natural keywords. Times from the final render, never estimates.
4. **Sources:** outlet, title, date. Primary documents first.
5. **Attribution note:** one line that claims are attributed and what is not independently verified.
6. **Corrections:** after the chapters (AGENTS.md metadata rule).
7. **Hashtags line (last):** 3 hashtags, most specific first, because the first three can appear by the title. Example: `#StraitOfHormuz #OilPrices #Iran`.

### Tags (5-15, about 400-500 characters total)
- The exact search phrase, 2-3 close variants, the main names, and **common misspellings** (YouTube's own example of when tags help): `hormoz`, `strait of hormoz`, `warren buffet`, `berkshire hathway`.
- No unrelated trending words, no competitor channel names, no tags pasted into the description.

### Hashtags
- Long-form: 3 in the description's last line, none in the title.
- Shorts: 2-3 in the description (the topic first, for example `#WarrenBuffett #Investing`); `#Shorts` is optional because YouTube detects a vertical Short by its format.
- Never more than 15 (we stay far under YouTube's 60 cut-off), never a hashtag that the video does not cover.

### Shorts metadata
- **Title:** the hook in under 50 characters, the person or place first: `Warren Buffett's Worst Deal, In His Own Words`.
- **Description line 1:** one sentence that restates the stake, then "Full story:" with the long video (added when it is public), then 2-3 hashtags.
- **Related video:** link the long-form video in the Short's "Related video" field once it is public.

### Upload and asset file names
- Video: `<search-phrase-keywords>.mp4`, lowercase, hyphens, no dates or version numbers: `strait-of-hormuz-tanker-mines-oil-prices.mp4`, `warren-buffett-worst-deal-dexter-shoe.mp4`.
- Thumbnails: same stem plus `-thumb-a.jpg`, `-thumb-b.jpg`, `-thumb-c.jpg` (1280x720, under 2 MB).
- Captions: same stem plus `.en.srt` (long-form uses the SRT, never burnt-in captions, DIRECTOR-NOTES 48).
- Keep the studio's internal names (`EP006.mp4`, `wb4-who-gets-it.mp4`) in `studio/out/`; the SEO-named copies go in `studio/out/epNNN/upload/`.

### Pinned comment
The sources, what is claimed vs confirmed, and a promise to correct the pinned comment if a number changes. One question to start discussion that matches the video's open question.

## E. Checklist before upload
- Title under 100 characters (target 50-65; Shorts under 50), search phrase in the first 40, no claim stated as fact.
- Description first ~150 characters are the phrase and the stake; chapters start at 0:00 with at least 3 entries of 10 s or more; sources and corrections present.
- 3 hashtags (long-form) or 2-3 (Shorts), all relevant, none in the long-form title.
- 5-15 tags including misspellings; total about 500 characters or less.
- File name, thumbnail names and SRT name use the keyword stem.
- Three title + thumbnail pairs are ready for Test & compare.

Sources: YouTube Help 57407 (title/description limits), 146402 (tags), 6390658 (hashtags), 9884579 (chapters), read Dec 2, 2026; third-party guides from vidIQ, Search Engine Land, WeVideo, InfluencerMarketingHub, Brandwatch (industry practice, section B).


## E. At completion (owner, Dec 4, 2026; DIRECTOR-NOTES 64)
When a long-form video finishes rendering, run `python3 studio/tools/finish_seo.py NNN --write` (also the last step of `stage.py ship`). It checks the limits above, writes the real chapter times into `youtube-metadata.md`, and builds `studio/out/epNNN/upload/` (keyword-named video, SRT from the real timing, thumbnails, `upload-checklist.txt`). Then read the metadata once against the finished video, fix the WARNs, and give the owner the file names. Do not wait to be asked. Shorts: keyword file names in `out/epNNN/shorts-upload/`.
