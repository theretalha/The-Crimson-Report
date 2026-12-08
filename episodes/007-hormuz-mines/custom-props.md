# EP 007 custom props (to be coded in Stage 3 in `studio/src/props/custom/ep007/`; evidence = the regex in `index.ts`)

All drawings are generic: no real ship names or logos on hulls (the `GEL`/El Gaia-style plates are plain name tags, only where the narration names a ship). Flat linocut look, draw-on strokes, overshoot, idle bob, sound events (never `riser`). `it.fire` / `it.tracker` / `it.label` variants live inside the tanker prop.

| id | evidence (regex of narration words) | what it draws |
|---|---|---|
| `ep007.oil-tanker` | `tankers?\|supertankers?\|crude carriers?\|oil ships?\|ships?\|vessels?` | Side-view oil tanker on a water line (reuse the `_example` Tanker pattern): funnel smoke, deck hatches, bob; variants `fire` (deckhouse flare + smoke), `tracker` (a transponder ping ring that can go dark), `label` (name plate), `queue` (a row of small tankers), `price` (a tag swinging from the funnel) |
| `ep007.sea-mine` | `mines?\|minefields?\|minelayers?\|limpet` | Spiked naval mine on a chain, bobbing under a waterline; variants `limpet` (disc magnets on a hull plate), `scatter` (several mines on a grid), `flare` (blast burst) |
| `ep007.strait-map` | `straits?\|hormuz\|persian gulf\|lanes?\|shipping lanes?` | Top-down stylised Persian Gulf with a single narrow exit between Iran and Oman; draw-on coast outline, pulsing pin, lane lines (authorized / hatched), a shutter bar that closes and reopens, queue of ship dots |
| `ep007.blockade-line` | `blockad\w*\|warships?\|navy\|naval` | A line of grey warship silhouettes across the mouth of the Gulf that slides in, lifts and returns; Iranian port pins that go dark behind it; a dotted trail of small cargo icons slipping between hulls |
| `ep007.drone` | `drones?` | A flat delta-wing drone icon that swoops in over the scene with a motion streak and a target ring |
| `ep007.oil-barrel` | `barrels?\|brent\|crude\|oil\|prices?\|dollars?` | Oil barrel with a vertical price gauge that fills and ticks to the stated number; stacks of barrels that roll through a gap or flow in from the side |
