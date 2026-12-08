# Assets to fetch from the laptop (EP 007)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 007 --todo episodes/007-hormuz-mines/assets-todo.md`
Output: `studio/public/assets/ep007/{photos,flags,maps,footage}/` plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path; the Stage 3 gate reports remaining placeholders. Free licence or public domain only. Exact Commons file titles were not checked from the cloud: the fetcher searches and checks the licence.
Already in the repo (do not fetch again): `public/flags/flag-us.svg`.

## 1. Photos (Wikimedia Commons) -> `studio/public/photos/`
Every named person gets a real photo (`R-REALPIC`). Named people in the script: Donald Trump, Masoud Pezeshkian, Senators Tammy Duckworth, Tim Kaine and Jeff Merkley. Not named, so no photos: the tanker captain (hypothetical), the executives or ship crews.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `donald-trump.jpg` | search "Donald Trump official portrait 2025" (White House official portrait is PD) | check licence (US government work = PD) |
| `masoud-pezeshkian.jpg` | search "Masoud Pezeshkian" (president.ir photos are CC BY 4.0 on Commons) | check licence |
| `tammy-duckworth.jpg` | search "Tammy Duckworth official portrait" (Senate portrait PD) | check licence |
| `tim-kaine.jpg` | search "Tim Kaine official portrait" (Senate portrait PD) | check licence |
| `jeff-merkley.jpg` | search "Jeff Merkley official portrait" (Senate portrait PD) | check licence |

## 2. Flags and maps
| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `flag-iran.svg` (-> `public/flags/`) | File:Flag of Iran.svg | Public domain |
| `flag-oman.svg` | File:Flag of Oman.svg | Public domain |
| `flag-saudi-arabia.svg` | File:Flag of Saudi Arabia.svg | Public domain |
| `flag-iraq.svg` | File:Flag of Iraq.svg | Public domain |
| `flag-kuwait.svg` | File:Flag of Kuwait.svg | Public domain |
| `flag-uae.svg` | File:Flag of the United Arab Emirates.svg | Public domain |
| `flag-qatar.svg` | File:Flag of Qatar.svg | Public domain |
| `persian-gulf-map.svg` (-> `studio/public/maps/`) | search "Persian Gulf blank map" | check licence (CC / PD) |

## 3. Footage (Pexels or Pixabay; graded to the four-colour palette per DIRECTOR-NOTES 50) -> `studio/public/footage/`
Search terms: `oil tanker at sea night`, `container port night aerial`, `ocean waves dark water`, `oil tanker harbour`
Opening (L0-L2) and the Gulf establishing shot (L10-L11) only; under 20% of runtime.

## 4. Soundbites -> `studio/public/assets/ep007/soundbites/`
None in the first cut (no `[SOUNDBITE]` line in `narration-tts.txt`). Candidates to check on the laptop, free licence only (DIRECTOR-NOTES 45); if one is usable, add a `[SOUNDBITE id]` line and a row below before Stage 2:
- Trump's Dec 1 remarks to reporters ("We don't think we need an agreement any longer"): only a White House-produced video (public domain) counts; network or C-SPAN footage does not.
- Senate floor video of Duckworth, Kaine or Merkley on the amendment (Senate-produced floor video is generally public domain; check the Senate Periodical Press Gallery notice).

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |
|---|---|---|---|---|---|---|---|---|
