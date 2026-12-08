# Assets to fetch from the laptop (EP 008)

Run (laptop, repo root): `python3 studio/tools/fetch_assets.py --ep 008 --todo episodes/008-nvidia-senate-hearing/assets-todo.md`
Free licence or public domain only. No video or image backgrounds (DIRECTOR-NOTES 63). Confirm each file's licence in `CREDITS.md`.

## 1. Photos (Wikimedia Commons) -> `studio/public/assets/ep008/photos/`
Named people in the script: Jensen Huang, Alice Huang (no free-licence photo; name card only), Jack Reed, Chris Van Hollen, John Kennedy.

| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `jensen-huang.jpg` | **EXACT Commons file title needed** (the search fetched a wrong image on Dec 5; pick a Huang portrait by hand and check its licence) | check licence |
| `jack-reed.jpg` | search "Jack Reed official portrait" | US Senate, public domain |
| `chris-van-hollen.jpg` | search "Chris Van Hollen official portrait" | US Senate, public domain |
| `john-kennedy.jpg` | search "John Kennedy Louisiana official portrait" | US Senate, public domain |

## 2. Maps -> `studio/public/assets/ep008/maps/`
| Save as | Wikimedia file title (or a search) | Licence |
|---|---|---|
| `world-map.svg` | File:BlankMap-World.svg | Public domain |
| `singapore-china.svg` | search "Southeast Asia map blank" | check licence |

## 3. Soundbites -> `studio/public/assets/ep008/soundbites/`
The narration stops, the clip plays WITH ITS OWN AUDIO inside a card (owner request, Dec 5, 2026). Source: the OFFICIAL, unedited U.S. Senate video of the hearing (https://www.youtube.com/watch?v=9vsTF7DECho, a US government work), cut with `yt-dlp --download-sections` at the CUT-LOG timestamps the owner supplied (`16x9 Masters/../CUT-LOG.md`), each section starting 2 s before the clip's In; In/Out below are on that section's own timeline, set from word timestamps. The owner's own cuts carried burnt-in Shorts captions and emoji, so clean sections were pulled instead (no captions, DIRECTOR-NOTES 48). Saved as `studio/audio-in/ep008/soundbites/<id>.mp4`. Words were transcribed by machine and checked against the audio: re-listen before upload. Licence PD-USGov is the owner's call on the underlying hearing video; confirm against the Senate Banking Committee webcast before upload.

| Soundbite | Speaker | Role | Source | Licence | In | Out | Words (exact) | Side | Crop |
|---|---|---|---|---|---|---|---|---|---|
| `huang-hurt` | Jensen Huang | NVIDIA CEO · opening statement | manual | PD-USGov | 0:06.3 | 0:11.3 | "My actions hurt her, our children, our families." | Nvidia | 1 |
| `warren-front-page` | Sen. Elizabeth Warren | D-MA · Banking Committee | manual | PD-USGov | 0:07.9 | 0:15.5 | "Are you the only CEO in the world who doesn't read front page stories about your own business?" | Senate | 1 |
| `huang-truthful` | Jensen Huang | NVIDIA CEO · answering Sen. Warren | manual | PD-USGov | 0:16.7 | 0:24.6 | "It was not a lie. It is my belief that Megaspeed had not diverted chips to China." | Nvidia | 1 |
| `huang-smuggled` | Jensen Huang | NVIDIA CEO · his answer | manual | PD-USGov | 0:17.0 | 0:25.0 | "Regretfully, I do believe that computers are being smuggled with our chips in it." | Nvidia | 1 |
| `kennedy-elvis` | Sen. John Kennedy | R-LA · Banking Committee | manual | PD-USGov | 0:19.5 | 0:23.7 | "I don't mean any disrespect, but do you think Elvis is still alive?" | Senate | 1 |
| `huang-better-ceo` | Jensen Huang | NVIDIA CEO · closing remarks | manual | PD-USGov | 0:17.2 | 0:22.2 | "I'm a better CEO going forward than I was before." | Nvidia | 1 |
| `huang-responsibility` | Jensen Huang | NVIDIA CEO · opening statement | manual | PD-USGov | 0:39.2 | 0:43.2 | "I take full responsibility for these mistakes and I'm deeply sorry." | Nvidia | 1 |

## 4. Flags
None needed.
