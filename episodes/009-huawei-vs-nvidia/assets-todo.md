# Assets to fetch from the laptop (EP 009)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 009 --todo episodes/009-huawei-vs-nvidia/assets-todo.md`
Output: `studio/public/assets/ep009/{photos,flags,maps}/` plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path; the Stage 3 gate reports remaining placeholders. Free licence or public domain only. No footage and no background images (DIRECTOR-NOTES 63).
Already in the repo (do not fetch again): `public/flags/flag-us.svg`. If EP 008's checked `jensen-huang.jpg` exists in `public/assets/ep008/photos/`, copy it instead of fetching.

## 1. Photos (Wikimedia Commons)
Every named person gets a real photo (`R-REALPIC`). Named people in the script: Jensen Huang, Donald Trump. Companies (Tencent, Alibaba, ByteDance, Huawei, SMIC, TSMC, Enflame, Cambricon, DeepSeek, Epoch AI, Morgan Stanley) are text tags and pins, not photos or logos.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `jensen-huang.jpg` | commons "File:Jensen Huang (cropped) (2024).jpg" (Peter Dasilva / EU, fetched Dec 7) | CC BY 4.0 |
| `donald-trump.jpg` | commons "File:Donald Trump official portrait, 2025 (cropped headshot).jpg" (Daniel Torok, fetched Dec 7) | Public domain (US government work) |

## 2. Flags and maps
| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `flag-china.svg` | File:Flag of the People's Republic of China.svg | Public domain |
| `flag-malaysia.svg` | File:Flag of Malaysia.svg | Public domain |
| `flag-singapore.svg` | File:Flag of Singapore.svg | Public domain |
| `flag-thailand.svg` | File:Flag of Thailand.svg | Public domain |
| `flag-indonesia.svg` | File:Flag of Indonesia.svg | Public domain |
| `flag-brazil.svg` | File:Flag of Brazil.svg | Public domain |
| `flag-netherlands.svg` | File:Flag of the Netherlands.svg | Public domain |
| `china-blank-map.svg` | search "China blank map provinces svg" | check licence |
| `southeast-asia-map.svg` | search "Southeast Asia blank map svg" | check licence |
| `world-map.svg` | File:BlankMap-World.svg | Public domain |

## 4. Footage (Pixabay) -> `studio/public/assets/ep009/footage/`
Framed cards or half-screen panels only, 2-4 s, `ILLUSTRATIVE` label, never a full-screen background (DIRECTOR-NOTES 63).

| Save as | Search | Licence / used at |
|---|---|---|
| `server-hall.mp4` | pixabay "server room data center" | Pixabay Content License · L30 data centers |
| `data-hall.mp4` | pixabay id 377885 (mignic, real server racks; hand-picked, the search hit was abstract) | Pixabay Content License · L52 state data centers |
| `memory-board.mp4` | pixabay id 13370 (Art-Production, real chip on a board) | Pixabay Content License · spare (not placed yet) |
| `server-racks.mp4` | pixabay "server racks" | Pixabay Content License · L121 data centers in Malaysia |

Dropped: `clean-room.mp4` (the only hits were AI-generated rooms; L64 stays drawn). `server-hall.mp4` is used at L32.

## 3. Soundbites (DIRECTOR-NOTES 45; check with `python3 studio/tools/soundbites.py check 009`)
Only one free-licence clip fits this story with exact verified words: the same US Senate hearing clip used in EP 008 (PD-USGov; the owner's own downloaded file, "manual"). Candidates not used because the exact words and a free-licence source could not be verified from here: Commerce/BIS officials on the remote-access rule (a Senate or House hearing would be PD-USGov). If the owner finds one with an official transcript, add a row and a `[SOUNDBITE id]` line with a set-up line before it.

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side | Crop |
|---|---|---|---|---|---|---|---|---|---|
| `huang-smuggled` | Jensen Huang | NVIDIA CEO · his answer | manual | PD-USGov | 0:17.0 | 0:25.0 | "Regretfully, I do believe that computers are being smuggled with our chips in it." | Nvidia | 1 |
