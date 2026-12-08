# Assets to fetch from the laptop (EP 006)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 006 --todo episodes/006-warren-buffett/assets-todo.md`
Output: `studio/public/assets/ep006/{photos,flags,maps,footage}/` plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path; the Stage 3 gate reports remaining placeholders. Free licence or public domain only. Exact Commons file titles were not checked from the cloud, so people are listed as searches: confirm the picked file and licence in `CREDITS.md`.
Already in the repo (do not fetch again): `public/flags/flag-us.svg`.

## 1. Photos (Wikimedia Commons) -> `studio/public/photos/`
Every named person gets a real photo (`R-REALPIC`). Named people in the script: Warren Buffett, Greg Abel, Tim Cook, Benjamin Graham, Charlie Munger, Howard Buffett (son). Not named, so silhouettes: his father, the mill president.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `warren-buffett.jpg` | search "Warren Buffett" portrait | check licence (CC BY / CC BY-SA / PD) |
| `greg-abel.jpg` | search "Greg Abel Berkshire" | check licence |
| `tim-cook.jpg` | search "Tim Cook" portrait | check licence |
| `benjamin-graham.jpg` | search "Benjamin Graham 1894-1976" | check licence (likely PD) |
| `charlie-munger.jpg` | search "Charlie Munger" | check licence |
| `howard-buffett.jpg` | search "Howard Graham Buffett" | check licence (USDA / USGov photos are PD) |

## 2. Stock photos and maps
| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `omaha-skyline.jpg` | pixabay "Omaha skyline" | Pixabay Content License |
| `new-bedford-mill.jpg` | search "New Bedford textile mill" | check licence (stock card, "illustrative" in source line unless it is the Berkshire mill) |
| `usa-map.svg` (-> `studio/public/maps/`) | File:Blank US Map (states only).svg | Public domain |

## 3. Footage (Pexels or Pixabay; graded black/crimson/ash per DIRECTOR-NOTES 50) -> `studio/public/footage/`
Search terms: `omaha skyline dusk`, `small town 1930s prairie`, `empty arena seats`, `stock ticker board`

## 4. Soundbites -> `studio/public/assets/ep006/soundbites/`
None in the first cut. Almost all Buffett audio and video (CNBC, the annual meetings, C-SPAN) is network or company footage, which rule 45 bans because of Content ID. Two free candidates could be checked on the laptop and added in Stage 2 if the exact words can be transcribed from the clip itself:
- Obama White House video "2010 Presidential Medal of Freedom Recipient - Warren Buffett" (Feb 16, 2011, obamawhitehouse.archives.gov). U.S. government work, public domain. Check whether Buffett speaks in it.
- Financial Crisis Inquiry Commission interview audio with Buffett (May 2010, FCIC archive at Stanford). Federal commission record. Check the licence note.
If one is usable, add a `[SOUNDBITE id]` line in `narration-tts.txt` and a row below before Stage 2.

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |
|---|---|---|---|---|---|---|---|---|
