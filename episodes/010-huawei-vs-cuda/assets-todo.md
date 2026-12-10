# Assets to fetch from the laptop (EP 010)

Run (on the laptop, from the repo root): `python3 studio/tools/fetch_assets.py --ep 010 --todo episodes/010-huawei-vs-cuda/assets-todo.md`
Output: `studio/public/assets/ep010/{photos,flags,maps}/` plus `manifest.json` and `CREDITS.md`. Anything it cannot fetch gets a placeholder at the same path; the Stage 3 gate reports remaining placeholders. Free licence or public domain only. No background images or footage (DIRECTOR-NOTES 63). If EP 009's checked `china-blank-map.svg` or `world-map.svg` exists in `public/assets/ep009/maps/`, copy it instead of fetching.

## 1. Photos (Wikimedia Commons)
Every named person gets a real photo (`R-REALPIC`). Named people in the script: Eric Xu (L57, L60), Ian Buck (L81). The Shanghai researcher is unnamed (silhouette). Companies (Huawei, Nvidia, DeepSeek, Moonshot AI, ByteDance, IDC) and universities (Tsinghua) are text tags and pins, not photos or logos.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| (none) | no free-licence photo of Eric Xu or Ian Buck exists on Commons or English Wikipedia (checked Dec 10; the fetcher's search returned a Huawei logo and a Jensen Huang photo, both rejected) | n/a |

Eric Xu (L57) and Ian Buck (L81) therefore get a name-and-role quote card (`text` prop), never a silhouette or a wrong photo (DIRECTOR-NOTES 24). If the owner supplies a licensed photo later, drop it in `photos/` and switch those two lines to `card:photo`.

## 2. Flags and maps
| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `flag-china.svg` | File:Flag of the People's Republic of China.svg | Public domain |
| `flag-us.svg` | File:Flag of the United States.svg | Public domain |
| `china-blank-map.svg` | search "China blank map provinces svg" | check licence |
| `world-map.svg` | File:BlankMap-World.svg | Public domain |

## Soundbites
None in this script (no `[SOUNDBITE]` lines). Eric Xu's and Ian Buck's words are shown as pull-quote text from their published remarks.
