# EP 004 custom prop plan (coded in Stage 3, `studio/src/props/custom/ep004/`)

Rule (AGENTS.md section 1): every physical thing the narration names that no built-in prop draws gets its own prop. Flat linocut look (palette `C` from `kit/theme.ts`: black, crimson, cream), drawn around its own origin (ground at y = 0, about 500 px wide), with draw-on strokes (`drawOn`), depth (`groundShadowProps`, layered fills), overshoot, an idle `bob`, and sound `events` (kinds from `kit.ts` `SFX_KINDS`; never `riser`). Copy the pattern from `src/props/custom/_example/Tanker.tsx`.
`director.py` reads this table at Stage 1 to check evidence words before the props exist. The coded `register({... evidence ...})` must use the same regex.

| id | evidence (regex of narration words) | what it draws |
|---|---|---|
| `ep004.magnet` | `magnets?\|neodymium\|praseodymium\|dysprosium\|terbium\|rare earths?` | A grey neodymium magnet block with field lines that curl on; element chips (Nd, Pr, Dy, Tb) pop in one by one; a heat-glow state for dysprosium; a "missing" state (dashed outline with a crimson ?) |
| `ep004.rare-earth-mine` | `mines?\|mined\|ore\|Mountain Pass\|rare earths?` | A terraced open-pit mine, a dump truck climbing, ore piles that grow; optional site sign (MOUNTAIN PASS) |
| `ep004.periodic-table` | `periodic table\|seventeen` | A simplified periodic table that draws on cell by cell; the 15 lanthanides plus scandium and yttrium light up crimson on "seventeen" |
| `ep004.separation-plant` | `separation plants?\|processing plants?\|processed\|refin\w*\|mixing tanks\|chemistry\|separate\w*\|Lynas` | A long row of mixing tanks joined by pipes; ore enters on the left, a stream splits tank by tank, bubbles idle; a flag slot on the roof |
| `ep004.oxide-jars` | `oxides?\|powders?\|jars?\|one metal at a time\|neodymium\|praseodymium\|dysprosium\|terbium\|price tags?` | A shelf of labelled powder jars (Nd, Pr, Dy, Tb) filling one at a time; swinging paper price tags for the price scenes |
| `ep004.ev-motor` | `electric cars?\|electric motors?\|motors?\|copper coils` | A cut-away electric motor: copper coils around a spinning magnet rotor; heat shimmer and slowing spin for "lose its pull"; a car body slides over it for "electric car" |
| `ep004.wind-turbine` | `wind turbines?` | A three-blade turbine that draws on and spins; the nacelle opens to show a magnet ring |
| `ep004.fighter-jet` | `fighter jets?\|jets?\|F-35\|weapons?` | A stealth-style jet in side view banking in, contrail drawing on, tag F-35; magnet pieces light up inside the fuselage |
| `ep004.licence-form` | `licen[cs]es?\|licen[cs]ing\|stamps?\|paperwork\|approvals?` | An export licence form typing on; a rubber stamp hovers then lands (APPROVED / WAITING); forms stack into a queue; slow drip mode for "trickling out" |
| `ep004.assembly-line` | `car factor(?:y\|ies)\|assembly lines?\|Explorer\|Swift\|Chicago\|carmakers?\|parts makers` | A car assembly line with robot arms and a half-built SUV on a belt; belt stops and the lamp goes green to red; label slot (FORD EXPLORER / SUZUKI SWIFT) |
| `ep004.port-docks` | `docks?\|shipments?\|shipped\|customs records` | A quay with two harbour cranes, container stacks and a moored ship; containers lift and leave; a customs clipboard counts them |
| `ep004.pentagon` | `Pentagon\|DFARS\|defense contractors?` | The five-sided building from above, drawn stroke by stroke; a rule page (DFARS 252.225-7052) drops onto it; a gate that closes |
| `ep004.uranium-mill` | `mills?\|uranium\|Energy Fuels\|rare earths?` | A desert mill with tanks and a stack; a rare-earths line switches off and yellow uranium drums roll out |
