# Assets to fetch from the laptop (EP 004 rebuild)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 004 --todo episodes/004-rare-earth-deadline/assets-todo.md`
Output: `studio/public/assets/ep004/{photos,flags,maps}/` plus `manifest.json` and `CREDITS.md`. Anything it can't fetch gets a placeholder at the same path; the Stage 3 gate reports placeholders. Free licence or public domain only.
Already in the repo (do not fetch again): `public/flags/flag-us.svg`, `public/flags/flag-china.svg`, `public/photos/donald-trump.jpg`, `public/photos/xi-jinping-2019.jpg`.
No stock footage this episode: one visual style, the 2D dossier (DIRECTOR-NOTES 49). Places and objects are drawn custom props (`custom-props.md`).

## 1. Photos (Wikimedia Commons) -> `studio/public/photos/`
Every named person gets a real photo (R-REALPIC). Named people in the script: Donald Trump, Xi Jinping (both already in the repo), Jim Farley.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `jim-farley.jpg` | File:Jim Farley portrait photo, 2024 (cropped).jpg | check licence |
| `sanae-takaichi.jpg` | search "Sanae Takaichi" | check licence |

## 2. Flags and maps -> `studio/public/flags/` and `studio/public/maps/`
| Save as | Wikimedia file title | Licence |
|---|---|---|
| `flag-japan.svg` (-> `studio/public/flags/`) | File:Flag of Japan.svg | public domain |
| `flag-malaysia.svg` (-> `studio/public/flags/`) | File:Flag of Malaysia.svg | public domain |
| `flag-australia.svg` (-> `studio/public/flags/`) | File:Flag of Australia.svg | public domain |
| `flag-europe.svg` (-> `studio/public/flags/`) | File:Flag of Europe.svg | public domain |
| `flag-germany.svg` (-> `studio/public/flags/`) | File:Flag of Germany.svg | public domain |
| `flag-south-korea.svg` (-> `studio/public/flags/`) | File:Flag of South Korea.svg | public domain |
| `flag-russia.svg` (-> `studio/public/flags/`) | File:Flag of Russia.svg | public domain |
| `flag-iran.svg` (-> `studio/public/flags/`) | File:Flag of Iran.svg | public domain |
| `flag-north-korea.svg` (-> `studio/public/flags/`) | File:Flag of North Korea.svg | public domain |
| `world-map.svg` (-> `studio/public/maps/`) | File:BlankMap-World.svg | public domain |

## 3. Documents shown on screen (drawn cards, never screenshots)
CSIS "One Year After Busan" title card, Global Trade Alert title card, DFARS 252.225-7052 rule page, MOFCOM statement, the 2012 Pentagon report cover (redacted, labelled as the unpublished study). All are typed cards with the real title and source line; no invented content inside them.

## 4. Soundbites -> `studio/public/assets/ep004/soundbites/`
None in EP 004 (rule 45 starts at EP 005; no free-licence government clip with a verified transcript was found for this topic). The table is left empty on purpose.

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |
|---|---|---|---|---|---|---|---|---|
