# Assets to fetch from the laptop (EP 005)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 005 --todo episodes/005-asml-match-act/assets-todo.md`
Output: `studio/public/assets/ep005/{photos,flags,maps,footage}/` plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path; Stage 3 gate reports remaining placeholders. Free licence or public domain only.
Already in the repo (do not fetch again): `public/flags/flag-us.svg`, `public/flags/flag-china.svg`.

## 1. Photos (Wikimedia Commons) -> `studio/public/photos/`
Every named person gets a real photo (`R-REALPIC`). Named people in script: Jamieson Greer, Maroš Šefčovič, Sjoerd Sjoerdsma, Michael Baumgartner, Pete Ricketts, Christophe Fouquet.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `jamieson-greer.jpg` | File:Official portrait of U.S. Trade Representative Jamieson Greer (cropped 2).jpg | Public domain (USGov) |
| `maros-sefcovic.jpg` | File:Šefčovič EC Portrait 2024 (cropped).jpg | CC BY 4.0 (European Commission) |
| `sjoerd-sjoerdsma.jpg` | File:Sjoerd Sjoerdsma, February 2026.jpg | check licence (CC0 / Gov) |
| `michael-baumgartner.jpg` | File:Baumgartner Michael 119th Congress (cropped).jpg | Public domain (USGov) |
| `pete-ricketts.jpg` | File:Sen. Pete Ricketts official portrait, 118th Congress.jpg | Public domain (USGov) |
| `christophe-fouquet.jpg` | File:Ursula von der Leyen & Christophe Fouquet - 2025.jpg | CC BY 4.0 (European Commission) |

## 2. Flags and maps -> `studio/public/flags/` and `studio/public/maps/`
| Save as | Wikimedia file title | Licence |
|---|---|---|
| `flag-netherlands.svg` (-> `studio/public/flags/`) | File:Flag of the Netherlands.svg | Public domain |
| `flag-europe.svg` (-> `studio/public/flags/`) | File:Flag of Europe.svg | Public domain |
| `flag-germany.svg` (-> `studio/public/flags/`) | File:Flag of Germany.svg | Public domain |
| `flag-japan.svg` (-> `studio/public/flags/`) | File:Flag of Japan.svg | Public domain |
| `world-map.svg` (-> `studio/public/maps/`) | File:BlankMap-World.svg | Public domain |

## 3. Footage (Pexels or Pixabay; graded black/crimson/ash per DIRECTOR-NOTES 50) -> `studio/public/footage/`
Search terms: `europe globe dark`, `semiconductor cleanroom`, `silicon wafer laser`, `container ship ocean`

## 4. Soundbites -> `studio/public/assets/ep005/soundbites/`
None in EP 005: no free-licence video clips with verified `In`/`Out` timestamps and transcripts for the Nov 26–30, 2026 remarks were available to inspect from the cloud. All quotes are shown via real photos and highlighted source cards.

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side |
|---|---|---|---|---|---|---|---|---|
