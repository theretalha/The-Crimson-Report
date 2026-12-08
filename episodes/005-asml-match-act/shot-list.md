# EP 005: Shot list (v3, Investigative Cinema + motion toolbox)

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`). Times are exact from `src/data/ep005-timing.json` (Stage 2, Dec 3, the owner's v3 recording, 7:35); word @times are interpolated inside each line.
Look (DIRECTOR-NOTES 54-55): four-colour dossier backdrop rotated per chapter (navy, forest, plum, slate), crimson accent only, `captions: false`, no chapter sound (57). Motion: `motion: true` on every scene; match cuts on the scanner cabinet, the service kit and the bill; the machine's light path (tin, plasma, mirrors, wafer) is one continuous board in chapter 1.
Tone: allies disagree; every claim is attributed (Greer, Sefcovic, Sjoerdsma, Fouquet and JPMorgan are shown as their own claims); chapter 05 gives both sides.

## Chapter: 00 / THE CALL FROM BRUSSELS  (mood: navy)

### L0 · 0.0 s
> On November thirtieth, Europe's trade ministers got on a video call with Washington and told it to back off a Dutch machine.
SEE: Frame 0: a video-call grid of European ministers' portraits on a navy board; a Washington pin pulses; tag `NOV 30`.
PROP: card:photo [built], map [built], tag [built]
TIMING: November@0.3 thirtieth@0.6 Washington@3.7
SOUND: tick
SRC: SCMP; Taipei Times; Euronext, Nov 30, 2026

### L1 · 7.7 s
> The man on the other end was U.S. Trade Representative Jamieson Greer.
SEE: Jamieson Greer's real photo card slides in beside the grid; name tape `USTR`.
PROP: card:photo [built]
TIMING: Jamieson@12.8 Greer@13.3
SOUND: paper
SRC: SCMP, Nov 30, 2026

### L2 · 14.2 s
> EU trade chief Maroš Šefčovič put it in one line. "Controls between allies must be agreed, not imposed."
SEE: Šefčovič's real photo card; his quote types on as a tag: `"CONTROLS BETWEEN ALLIES MUST BE AGREED, NOT IMPOSED"`.
PROP: card:photo [built], tag [built]
TIMING: Šefčovič@15.5 Controls@17.3
SOUND: paper
SRC: SCMP; Daily Star, Nov 30, 2026

### L3 · 20.6 s
> Here's the strange part. The machine they were fighting over is already banned from China.
SEE: A cleanroom scanner outline sits in a Chinese flag frame under a grey `BANNED` stamp.
PROP: stamp [built], flag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: machine@22.6 banned@25.3 China@26.1
WHY: the line says 'the machine'; the picture shows that machine, the scanner
SOUND: stamp
SRC: ASML.com; Federal Register

### L4 · 27.3 s
> So why is Washington still chasing it?
SEE: A crimson `?` grows over the stamp; a Washington arrow keeps pointing at the machine.
PROP: arrow [built], tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: Washington@28.2 chasing@28.7
WHY: 'Washington keeps chasing it': it = the scanner from the previous line
SOUND: tick

### L5 · 31.1 s
> Four days earlier, in The Hague, Dutch Trade Minister Sjoerd Sjoerdsma stood up in parliament.
SEE: Map: a pin on The Hague; Sjoerdsma's real photo card; tag `NOV 26 · PARLIAMENT`.
PROP: map [built], card:photo [built], tag [built]
TIMING: Hague@32.8 Sjoerdsma@34.4
SOUND: paper
SRC: Taipei Times; AA; Tweakers, Nov 26, 2026

### L6 · 36.7 s
> He said America is not the boss of Veldhoven.
SEE: His quote lands as a tag, `"THE US IS NOT THE BOSS OF VELDHOVEN"`; a Veldhoven pin pulses on the Dutch map.
PROP: card:photo [built], tag [built], map [built]
TIMING: America@37.3 boss@38.4 Veldhoven@38.9
SOUND: stamp
SRC: Sjoerdsma before Dutch parliament, Nov 26, 2026

### L7 · 40.4 s
> Veldhoven is a small Dutch town. It's where ASML builds the machines that print the world's most advanced chips.
SEE: The map zooms to Veldhoven; a fab building rises with an ASML-style plain label (no logo).
PROP: map [built], chip-fab [CUSTOM ep005.chip-fab]
TIMING: Veldhoven@40.4 town@42.0 ASML@42.9 machines@43.9 chips@46.1
WHY: 'the machines that print chips' are built in the Veldhoven fab; the building is the town's one landmark
SOUND: whoosh

### L8 · 47.4 s
> And a bill in the U.S. Congress, the MATCH Act, could force ASML to stop servicing its machines inside China within a hundred fifty days.
SEE: A bill document with `MATCH ACT` on its cover; a `150 DAYS` counter spins up.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], kinetic [CUSTOM ep005.kinetic], service-kit [CUSTOM ep005.service-kit]
TIMING: bill@48.1 MATCH@50.0 Act@50.4 servicing@52.3 hundred@54.6 fifty@54.9 days@55.2
SOUND: slam
SRC: Congress.gov H.R. 8170; S. 4281

### L9 · 56.4 s
> To see why a quiet Dutch town started a fight between allies, we need to open the machine.
SEE: The camera pushes into the fab doors; they slide open on a scanner cabinet.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig], chip-fab [CUSTOM ep005.chip-fab]
TIMING: machine@62.1
WHY: 'the machine' = the scanner we are about to open; the doors slide open into chapter 1
SOUND: whoosh

## Chapter: 01 / THE MACHINE IN VELDHOVEN  (mood: forest)

### L10 · 63.4 s
> Inside ASML's cleanroom stands the EUV scanner, a machine about the size of a city bus.
SEE: Match cut from the open doors: the scanner cabinet fills the frame; a city-bus silhouette beside it for scale.
PROP: chip-fab [CUSTOM ep005.chip-fab], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: cleanroom@64.1 EUV@65.3 scanner@65.6 city@68.7 bus@69.0
SOUND: impact, tick
SRC: ASML.com

### L11 · 70.4 s
> Its job sounds simple. Print circuits onto a silicon wafer with light.
SEE: A wafer slides under a light beam; circuit lines draw on across it.
PROP: silicon-wafer [CUSTOM ep005.silicon-wafer], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: circuits@72.6 silicon@73.9 wafer@74.3 light@75.2
SOUND: tick

### L12 · 76.6 s
> The way it makes that light is not simple at all.
SEE: A `HOW?` tag on the cabinet; the panel opens to a dark cut-away.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: light@78.0 simple@78.8
SOUND: tick

### L13 · 80.2 s
> A nozzle fires fifty thousand droplets of molten tin every second.
SEE: Molten tin droplets fall in a stream; counter `50,000 / SECOND`.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], kinetic [CUSTOM ep005.kinetic]
TIMING: nozzle@80.7 fifty@81.5 thousand@81.9 droplets@82.3 molten@83.1 tin@83.5
SOUND: tick
SRC: ASML.com; Brookings

### L14 · 85.9 s
> A laser hits each droplet, turning the tin into plasma far hotter than the surface of the sun.
SEE: A laser pulse hits a droplet and it flares into plasma; a heat gauge goes past the sun.
PROP: tin-plasma [CUSTOM ep005.tin-plasma]
TIMING: laser@86.2 droplet@87.2 tin@88.2 plasma@88.9 sun@91.5
SOUND: impact
SRC: ASML.com

### L15 · 93.1 s
> That plasma glows at thirteen point five nanometers, a light so short that ordinary glass lenses would swallow it.
SEE: A wavelength ruler draws on: `13.5 nm`; a glass lens cracks in front of the beam.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], tag [built]
TIMING: plasma@93.5 thirteen@94.6 nanometers@95.7 lenses@98.7 glass@98.3
SOUND: ping
SRC: ASML.com

### L16 · 100.6 s
> So mirrors from Germany's Carl Zeiss bounce it onto the wafer instead.
SEE: Curved mirrors tagged `CARL ZEISS · GERMANY` bounce the beam onto the wafer.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], silicon-wafer [CUSTOM ep005.silicon-wafer], flag [built]
TIMING: mirrors@100.9 Germany's@101.5 Zeiss@102.2 wafer@103.7
SOUND: tick
SRC: ASML.com; Zeiss

### L17 · 105.5 s
> The newest versions, called High-NA, cost an estimated three hundred fifty to four hundred million dollars each. Only ASML makes them.
SEE: A price counter climbs `≈ $350–400M` on the scanner cabinet; tag `ONLY ASML`.
PROP: kinetic [CUSTOM ep005.kinetic], tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: newest@105.9 High-NA@107.2 estimated@108.5 million@111.5 dollars@112.0
WHY: 'the newest versions' = the High-NA scanner, named in the chapter opener
SOUND: ping
SRC: Industry estimates (TechPowerUp)
HEDGE: ACCORDING TO REPORTS

### L18 · 115.4 s
> Now look closer at where that light comes from.
SEE: The camera pulls back; a pointer circles the light source box.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: light@116.8
WHY: 'where that light comes from' = the source box inside the scanner
SOUND: tick

### L19 · 118.0 s
> In 2013, ASML bought a San Diego company called Cymer. Cymer builds the light source.
SEE: San Diego pin; `CYMER · 2013` name tape on the light-source module as it unbolts from the frame.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], map [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: 2013@118.4 Cymer@121.6 San@120.0 Diego@120.4 light@123.2
WHY: the 2013 Cymer purchase is the light source of the scanner shown
SOUND: paper
SRC: ASML.com; Cymer

### L20 · 124.8 s
> That American part is why Washington says its export rules reach inside a Dutch machine.
SEE: A U.S. flag tag on the module; a thread from it to a `FOREIGN DIRECT PRODUCT RULE` stamp.
PROP: flag [built], stamp [built], string [built], tin-plasma [CUSTOM ep005.tin-plasma]
TIMING: American@125.2 part@125.5 Washington@126.6 export@127.6 rules@128.0 machine@129.7
SOUND: stamp
SRC: BIS; 15 CFR 734

### L21 · 131.0 s
> Since 2019, those EUV machines have been kept out of China.
SEE: Timeline pin `2019`; the scanner gets a `BLOCKED` stamp over a China flag.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], stamp [built], timeline [built], flag [built]
TIMING: 2019@131.3 EUV@132.0 machines@132.3 China@134.3
SOUND: stamp
SRC: ASML.com; CSIS

### L22 · 135.5 s
> So if China can't buy the best machine, how is it still making advanced chips?
SEE: A question mark over the blocked scanner; a second, older scanner outline appears behind it.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: China@136.1 machine@137.5 advanced@139.2 chips@139.5
SOUND: tick

## Chapter: 02 / THE WATER TRICK  (mood: plum)

### L23 · 141.1 s
> It uses an older machine, and water.
SEE: Match cut: the old scanner cabinet; a stream of water arcs in over it.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig], water-lens [CUSTOM ep005.water-lens]
TIMING: older@142.2 machine@142.6 water@143.4
WHY: 'an older machine, and water' = the older DUV scanner and its water film
SOUND: whoosh

### L24 · 144.4 s
> The older tool is called DUV immersion. It shines light through a thin layer of pure water onto the wafer.
SEE: DUV lens above a thin film of water on a wafer; `193 nm` tag.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], water-lens [CUSTOM ep005.water-lens], silicon-wafer [CUSTOM ep005.silicon-wafer]
TIMING: DUV@146.2 immersion@146.5 light@147.6 thin@148.6 layer@149.0 pure@149.7 water@150.0 wafer@151.1
SOUND: tick
SRC: Tom's Hardware; EDN

### L25 · 152.0 s
> The water bends the light tighter, so the lines come out finer.
SEE: The light spot tightens; lines on the wafer go finer.
PROP: tag [built], water-lens [CUSTOM ep005.water-lens], silicon-wafer [CUSTOM ep005.silicon-wafer]
TIMING: water@152.3 bends@152.6 light@153.2 lines@154.4
SOUND: tick

### L26 · 157.1 s
> To get down to seven nanometers, China's SMIC runs each wafer through the scanner several times.
SEE: SMIC's name tape on a fab; the wafer passes through the scanner again and again, counter `x4`.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], tin-plasma [CUSTOM ep005.tin-plasma], silicon-wafer [CUSTOM ep005.silicon-wafer], water-lens [CUSTOM ep005.water-lens], chip-fab [CUSTOM ep005.chip-fab]
TIMING: seven@158.6 nanometers@159.0 SMIC@159.8 wafer@160.9 scanner@162.1
WHY: SMIC's wafers run in Chinese fabs; the fab is where the multi-patterning happens
SOUND: tick, tick
SRC: Tom's Hardware; Asia Times
HEDGE: ACCORDING TO REPORTS

### L27 · 163.9 s
> Engineers call it multi-patterning. It's slower, it wastes material, and more chips come out broken.
SEE: A wasted-material pile and a broken-die count grow beside the wafer; tag `MULTI-PATTERNING`.
PROP: water-lens [CUSTOM ep005.water-lens], silicon-wafer [CUSTOM ep005.silicon-wafer]
TIMING: multi-patterning@165.2 slower@166.0 wastes@166.9 chips@168.5
SOUND: tick

### L28 · 170.9 s
> But it works.
SEE: The wafer lights up: it still prints.
PROP: tag [built], silicon-wafer [CUSTOM ep005.silicon-wafer]
TIMING: works@171.7
SOUND: ping

### L29 · 173.1 s
> Before the Netherlands tightened DUV licences in 2023 and 2024, Chinese fabs bought a large fleet of these machines. Analysts say hundreds.
SEE: Timeline `2023 · 2024`; a licence form stamps `RESTRICTED`; a line of scanners stands in a Chinese fab.
PROP: licence-form [CUSTOM ep005.licence-form], lithography-rig [CUSTOM ep005.lithography-rig], chip-fab [CUSTOM ep005.chip-fab], timeline [built]
TIMING: Netherlands@173.9 licences@175.0 Chinese@177.0 fabs@177.4
SOUND: stamp
SRC: ASML.com; CSIS

### L30 · 182.7 s
> So new shipments slowed, but the machines already inside China kept running.
SEE: New shipments stop at a border bar; the scanners already inside keep running.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig], chip-fab [CUSTOM ep005.chip-fab]
TIMING: shipments@183.5 China@186.1 running@186.9
SOUND: tick

### L31 · 188.4 s
> Here's the catch. These machines don't run on their own.
SEE: A scanner with a wrench icon; tag `NEEDS SERVICE`.
PROP: tag [built], lithography-rig [CUSTOM ep005.lithography-rig], service-kit [CUSTOM ep005.service-kit]
TIMING: machines@189.7
WHY: 'these machines' = the scanners named in the previous lines
SOUND: tick

### L32 · 191.7 s
> Mirrors drift by nanometers. Laser parts wear out. The water stages need constant calibration and software updates.
SEE: Mirrors drift, laser parts crack, the water stage meter drifts off calibration.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], service-kit [CUSTOM ep005.service-kit], water-lens [CUSTOM ep005.water-lens], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: Mirrors@191.7 Laser@193.7 water@196.2 stages@196.7 calibration@198.2 software@199.2 updates@199.7
SOUND: tick, tick

### L33 · 200.9 s
> Most of that work comes from ASML's own field engineers and spare parts.
SEE: Field engineers' kit with spare parts boxes shipping in from ASML's side.
PROP: service-kit [CUSTOM ep005.service-kit]
TIMING: ASML's@203.0 field@203.7 engineers@204.1 spare@204.8 parts@205.1
SOUND: paper

### L34 · 206.3 s
> Cut that off, and defects start to climb. Lines slow down.
SEE: The kit stops at a closed door; the scanner's defect counter climbs; the line slows.
PROP: tag [built], service-kit [CUSTOM ep005.service-kit], lithography-rig [CUSTOM ep005.lithography-rig], chip-fab [CUSTOM ep005.chip-fab]
TIMING: defects@207.9 Lines@209.6
WHY: 'defects climb, lines slow' = the scanner and the fab line described in the previous lines
SOUND: tick

### L35 · 211.8 s
> That's the wire the MATCH Act wants to cut.
SEE: The `MATCH ACT` bill cuts the cable between the kit and the scanner.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], service-kit [CUSTOM ep005.service-kit], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: wire@212.4 MATCH@212.9 Act@213.2 cut@214.0
WHY: 'the wire the bill wants to cut' = the servicing link to the scanner, named in the previous lines
SOUND: slam

## Chapter: 03 / THE 150-DAY CLOCK  (mood: slate)

### L36 · 215.3 s
> The MATCH Act reached Congress in April 2026.
SEE: Timeline `APR 2026`; two bill covers, House and Senate, land side by side.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], timeline [built]
TIMING: MATCH@215.7 Act@216.1 April@217.6 2026@218.0 Congress@216.8
SOUND: paper
SRC: Congress.gov; FDD Action

### L37 · 219.6 s
> Representative Michael Baumgartner filed it in the House. Senator Pete Ricketts led the Senate version, with Democrats Andy Kim and Chuck Schumer on board.
SEE: Baumgartner's and Ricketts's real photo cards (and Kim and Schumer name tapes) pin to a board.
PROP: card:photo [built], card:photo [built], tag [built]
TIMING: Baumgartner@220.2 Pete@222.5 Ricketts@222.8 Kim@225.4 Schumer@226.4
SOUND: paper
SRC: House.gov; Senate.gov, Apr 2026

### L38 · 228.3 s
> Ricketts said China gets around patchwork rules by using front companies.
SEE: A string from `FRONT COMPANIES` to a scanner box; Ricketts's quote tag.
PROP: card:photo [built], string [built], tag [built]
TIMING: Ricketts@228.3 front@231.9 companies@232.3
SOUND: marker
SRC: Ricketts release (Senate.gov, Apr 2026)
HEDGE: CLAIMED

### L39 · 233.6 s
> Baumgartner said the bill closes the back doors, together with allies.
SEE: Baumgartner's quote tag: `"CLOSES THE BACK DOORS, WITH ALLIES"`; a door icon shuts.
PROP: card:photo [built], tag [built]
TIMING: Baumgartner@233.6 closes@235.1 back@235.8 doors@236.1 allies@237.2
SOUND: tick
SRC: House.gov, Apr 2026
HEDGE: CLAIMED

### L40 · 238.2 s
> The bill names Chinese chipmakers, including SMIC, Huawei and the memory makers YMTC and CXMT.
SEE: The bill lists names: `SMIC · HUAWEI · YMTC · CXMT`, each with a crimson target ring.
PROP: tag [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: bill@238.7 SMIC@241.1 Huawei@241.6 YMTC@244.0 CXMT@245.0
SOUND: stamp
SRC: HKTDC; Tom's Hardware (bill summaries)

### L41 · 246.3 s
> It goes after new DUV sales, and, in the versions reported this autumn, the servicing of machines already in China.
SEE: DUV sales get a `BANNED` stamp; a servicing kit gets a tag `IN REPORTED VERSIONS`.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], service-kit [CUSTOM ep005.service-kit], bill-ndaa [CUSTOM ep005.bill-ndaa], water-lens [CUSTOM ep005.water-lens]
TIMING: DUV@247.6 sales@248.0 servicing@251.0 machines@251.6
WHY: the bill's DUV sales ban and the water-film DUV tool named in chapter 2
SOUND: stamp
SRC: Reuters on the revised April draft; Oct 2026 reports
HEDGE: ACCORDING TO REPORTS

### L42 · 254.0 s
> Then comes the clock.
SEE: A clock face appears over the bill; the hands wait.
PROP: kinetic [CUSTOM ep005.kinetic]
TIMING: clock@255.1
SOUND: tick

### L43 · 256.4 s
> The Netherlands and Japan would get a hundred fifty days to match the American rules.
SEE: Counter `150 DAYS`; two flags, Netherlands and Japan, under it.
PROP: kinetic [CUSTOM ep005.kinetic], flag [built], flag [built]
TIMING: Netherlands@256.7 Japan@257.2 hundred@258.1 fifty@258.4 days@258.6
SOUND: slam
SRC: House.gov / FDD Action

### L44 · 260.6 s
> If they don't, Washington could apply its own export law to their companies directly.
SEE: A BIS stamp ready to fall on a European firm's name tape; a licence form beside it.
PROP: stamp [built], licence-form [CUSTOM ep005.licence-form], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: Washington@261.5 export@263.0 law@263.3 companies@264.2
WHY: 'Washington could apply its own export law' = the licence regime named in chapter 1
SOUND: tick

### L45 · 264.8 s
> So the bill doesn't only hit ASML. Japan's toolmakers are on the same clock.
SEE: A Japanese toolmaker's name tape joins ASML's on the same clock.
PROP: kinetic [CUSTOM ep005.kinetic], flag [built]
TIMING: Japan's@267.5 toolmakers@267.9 clock@269.8
SOUND: tick

### L46 · 271.4 s
> In late November, lawmakers were reported to be weighing it for December's defense bill, the NDAA.
SEE: Calendar `DEC` with the defense bill stacked on it; tag `WEIGHING`.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], clock-calendar [built], tag [built]
TIMING: late@271.7 November@272.0 lawmakers@272.4 defense@275.4 bill@275.7 NDAA@276.4
SOUND: tick
SRC: Clash Report; Dealroom; Euronext (late Nov 2026)
HEDGE: ACCORDING TO REPORTS

### L47 · 277.4 s
> That's what put Brussels on the video call.
SEE: The Brussels video-call grid returns with the bill's cover on it.
PROP: map [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: Brussels@278.0 video@278.6 call@278.8
SOUND: whoosh

### L48 · 279.9 s
> But to see why the Dutch minister took it so personally, look at ASML's books.
SEE: A ledger opens: ASML's books.
PROP: document [built], stat-viz [built]
TIMING: Dutch@281.6 minister@281.9 books@284.6
SOUND: paper

## Chapter: 04 / THE MONEY  (mood: navy)

### L49 · 285.9 s
> ASML's 2025 annual report shows thirty-two point seven billion euros in sales.
SEE: A bar chart: `€32.7B` total net sales for 2025.
PROP: stat-viz [built], document [built]
TIMING: ASML's@285.9 2025@286.4 report@287.4 thirty-two@288.4 point@288.9 seven@289.3 billion@289.8 euros@290.3 sales@291.3
SOUND: tick
SRC: ASML 2025 Annual Report

### L50 · 292.3 s
> About thirty percent of that came from China.
SEE: A ring fills: about 30% of the bar is China.
PROP: stat-viz [built], flag [built]
TIMING: thirty@292.5 percent@292.8 China@294.2
SOUND: tick
SRC: ASML 2025 Annual Report

### L51 · 295.6 s
> One line in that report matters more than the rest here. Installed base management.
SEE: The report's line `INSTALLED BASE MANAGEMENT` highlights.
PROP: document [built], tag [built]
TIMING: report@297.0 line@295.9 Installed@299.5 base@299.9 management@300.2
SOUND: marker

### L52 · 301.1 s
> That's the servicing and the spare parts.
SEE: A service-kit icon beside the highlighted line: spare parts and servicing.
PROP: service-kit [CUSTOM ep005.service-kit]
TIMING: servicing@301.7 spare@302.7 parts@303.0
SOUND: tick

### L53 · 303.6 s
> It brought in eight point one nine billion euros in a single year.
SEE: Counter slams `€8.19B` in one year.
PROP: kinetic [CUSTOM ep005.kinetic], stat-viz [built]
TIMING: eight@304.5 point@304.8 one@305.1 nine@305.4 billion@305.7 euros@306.0
SOUND: slam
SRC: ASML 2025 Annual Report

### L54 · 308.0 s
> That matters because servicing is steady money. A machine sold once can be serviced for decades.
SEE: A scanner with a small recurring-coin stream coming off it for decades.
PROP: service-kit [CUSTOM ep005.service-kit], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: servicing@309.2 steady@309.9 money@310.3 machine@311.1 decades@313.7
WHY: 'a machine sold once can be serviced for decades': machine = the scanner
SOUND: tick

### L55 · 316.3 s
> JPMorgan modelled what the MATCH Act could do.
SEE: JPMorgan's name tape on a model panel; two scenarios, base and downside.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], document [built], tag [built]
TIMING: JPMorgan@316.3 MATCH@317.5 Act@317.8
SOUND: paper
SRC: JPMorgan note via DutchNews; OnInvest (late 2026)
HEDGE: ACCORDING TO REPORTS

### L56 · 319.0 s
> In its downside case, up to half of ASML's China DUV servicing disappears, and 2028 revenue lands about ten percent below forecast.
SEE: The servicing bar halves; the 2028 revenue line dips `-10%`.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], service-kit [CUSTOM ep005.service-kit], stat-viz [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: downside@319.9 half@321.6 ASML's@322.5 China@322.9 DUV@323.3 servicing@323.8 2028@325.1 ten@326.8 percent@327.2
SOUND: tick
SRC: JPMorgan note via DutchNews
HEDGE: ACCORDING TO REPORTS

### L57 · 329.2 s
> That's one bank's estimate. But it's a big number for a company Europe sees as its crown jewel.
SEE: A `ONE BANK'S ESTIMATE` tag on the dip; ASML shown as a crown on a European map.
PROP: tag [built], map [built]
TIMING: bank's@329.8 estimate@330.1 crown@334.3 jewel@334.6 Europe@333.0
SOUND: tick
SRC: JPMorgan note
HEDGE: ACCORDING TO REPORTS

### L58 · 336.2 s
> And the Dutch minister made clear it isn't only about money.
SEE: Sjoerdsma's photo card returns; `NOT ONLY MONEY` tag.
PROP: card:photo [built], tag [built]
TIMING: Dutch@336.8 minister@337.1 money@339.4
SOUND: tick

### L59 · 339.7 s
> He told parliament America feels a certain jealousy toward what the Netherlands and ASML have built.
SEE: His jealousy-remark quote as a tag over the Netherlands/US flags.
PROP: card:photo [built], flag [built], flag [built], tag [built]
TIMING: parliament@340.5 jealousy@342.3 Netherlands@343.8 ASML@344.6
SOUND: paper
SRC: Taipei Times, Nov 26, 2026
HEDGE: CLAIMED

### L60 · 346.6 s
> The deeper question is who gets to write Dutch law.
SEE: A Dutch law book and a U.S. bill face each other; `WHO WRITES THE LAW?` tag.
PROP: tag [built], split-compare [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: Dutch@348.9 law@349.2
WHY: 'Dutch law' vs the bill: the bill is the MATCH Act named a few lines earlier
SOUND: tick

## Chapter: 05 / TWO SIDES OF THE WRENCH  (mood: forest)

### L61 · 350.4 s
> So who's right? Take Washington's side first.
SEE: Scales tip toward Washington; tag `WASHINGTON'S SIDE`.
PROP: tag [built]
TIMING: right@351.2 Washington's@351.9 side@352.3 first@352.7
SOUND: tick

### L62 · 354.2 s
> American toolmakers already face strict China bans. Lawmakers say ASML and Japan's firms keep servicing where Americans can't.
SEE: American toolmakers' name tapes behind a `STRICT CHINA BANS` stamp; ASML and Japan beside it keep a servicing kit.
PROP: service-kit [CUSTOM ep005.service-kit], stamp [built], flag [built]
TIMING: American@354.2 toolmakers@354.6 China@356.2 bans@356.6 servicing@359.8
SOUND: stamp
SRC: House.gov / FDD Action
HEDGE: ACCORDING TO REPORTS

### L63 · 362.1 s
> Lawmakers say every serviced DUV machine helps Beijing print seven-nanometer AI chips.
SEE: A seven-nanometer chip on a wafer with a Chinese flag; tag `LAWMAKERS SAY`.
PROP: tin-plasma [CUSTOM ep005.tin-plasma], lithography-rig [CUSTOM ep005.lithography-rig], tag [built], silicon-wafer [CUSTOM ep005.silicon-wafer], water-lens [CUSTOM ep005.water-lens]
TIMING: Lawmakers@362.1 serviced@363.4 DUV@363.9 machine@364.3 seven-nanometer@366.1 chips@366.9
WHY: 'every serviced DUV machine' prints the seven-nanometer chips on a wafer through the water lens
SOUND: tick
SRC: House.gov; FDD Action
HEDGE: CLAIMED

### L64 · 368.7 s
> Now Veldhoven's side.
SEE: The scales swing; tag `VELDHOVEN'S SIDE`.
PROP: tag [built]
TIMING: Veldhoven's@369.1 side@369.6
SOUND: tick

### L65 · 370.8 s
> In late November, ASML's CEO Christophe Fouquet warned that pushing the curbs too far would backfire.
SEE: Christophe Fouquet's real photo card; his warning as a tag.
PROP: card:photo [built], tag [built]
TIMING: ASML's@371.8 CEO@372.1 Fouquet@372.8 pushing@373.9 curbs@374.6 backfire@376.0
SOUND: paper
SRC: Semafor Future Proof, late Nov 2026
HEDGE: CLAIMED

### L66 · 376.8 s
> He said it could push China to build its own tools two or three times faster.
SEE: A Chinese tool-building line speeds up two to three times; counter `2-3x`.
PROP: tag [built], kinetic [CUSTOM ep005.kinetic], chip-fab [CUSTOM ep005.chip-fab]
TIMING: tools@379.3 two@379.5 three@380.0 faster@380.5
WHY: 'build its own tools': Chinese tool-making line, three times faster per Fouquet's claim
SOUND: tick
SRC: Semafor Future Proof (Fouquet)
HEDGE: CLAIMED

### L67 · 381.4 s
> Chinese firms like SMEE are already testing homegrown scanners.
SEE: SMEE's name tape on a home-grown scanner outline under test.
PROP: lithography-rig [CUSTOM ep005.lithography-rig], tag [built]
TIMING: SMEE@382.6 homegrown@384.1 scanners@384.4
SOUND: tick
SRC: TrendForce; Tom's Hardware

### L68 · 386.0 s
> There's a money argument too. Servicing pays for research, including the High-NA machines that Intel and TSMC are counting on.
SEE: A money loop: servicing income feeding a High-NA research bench; Intel and TSMC name tapes.
PROP: service-kit [CUSTOM ep005.service-kit], tag [built], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: Servicing@387.7 research@388.7 High-NA@389.7 machines@390.1 Intel@390.7 TSMC@391.4
SOUND: tick

### L69 · 393.5 s
> Europe has tools of its own if it decides to push back.
SEE: A shield icon on the European map; tag `EUROPE'S TOOLS`.
PROP: map [built], eu-shield [CUSTOM ep005.eu-shield]
TIMING: Europe@393.5 tools@394.0
WHY: 'Europe has tools of its own' introduces the two shields named in the next lines
SOUND: tick

### L70 · 396.6 s
> The EU Blocking Statute can bar European companies from obeying foreign rules like this one.
SEE: The EU Blocking Statute shield rises: twelve stars; a foreign order bounces off.
PROP: eu-shield [CUSTOM ep005.eu-shield]
TIMING: EU@396.9 Blocking@397.2 Statute@397.6 bar@398.2 European@398.5 companies@398.8 foreign@399.8 rules@400.1
SOUND: impact
SRC: EU Blocking Statute (Reg. 2271/96)

### L71 · 401.7 s
> And the Anti-Coercion Instrument lets Brussels answer with tariffs or market limits.
SEE: A second tool: the Anti-Coercion Instrument stamps a tariff on a flag.
PROP: eu-shield [CUSTOM ep005.eu-shield], stamp [built], flag [built]
TIMING: Anti-Coercion@402.4 Instrument@402.8 Brussels@403.5 tariffs@404.6
SOUND: stamp
SRC: EU Anti-Coercion Instrument (Reg. 2023/2675)

### L72 · 407.1 s
> Officials have raised both. Nobody has pulled either trigger yet.
SEE: Both shields stay in their holsters; tag `RAISED · NOT USED`.
PROP: tag [built], eu-shield [CUSTOM ep005.eu-shield]
TIMING: Officials@407.1 both@408.0
SOUND: tick
SRC: EUBizNews; Daily Star, Nov 30, 2026
HEDGE: ACCORDING TO REPORTS

## Chapter: 06 / WHAT HAPPENS NEXT  (mood: plum)

### L73 · 411.4 s
> Everything now turns on December's defense bill in Washington.
SEE: Calendar `DEC`; the defense bill sits at a three-way fork in the road.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], clock-calendar [built]
TIMING: December@412.8 defense@413.1 bill@413.5 Washington@414.2
SOUND: tick

### L74 · 415.2 s
> One path: European and Japanese pressure keeps the MATCH Act out of it.
SEE: Fork one: European and Japanese hands pull the MATCH Act out of the defense bill.
PROP: bill-ndaa [CUSTOM ep005.bill-ndaa], flag [built], flag [built]
TIMING: pressure@416.9 MATCH@418.0 Act@418.3
SOUND: whoosh
SRC: House.gov / reports

### L75 · 420.2 s
> On the call, Greer reportedly noted that the bill comes from Congress, and agreed to keep talking.
SEE: Greer's photo card with a speech tag; the bill is labelled `FROM CONGRESS`.
PROP: card:photo [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: Greer@421.0 bill@422.4 Congress@423.3
SOUND: paper
SRC: SCMP; Euronext, Nov 30, 2026
HEDGE: ACCORDING TO REPORTS

### L76 · 425.7 s
> Another path: it passes, and Veldhoven, Tokyo and Washington start a hundred-fifty-day countdown over spare parts.
SEE: Fork two: the bill passes; three flags, Netherlands, Japan, U.S., and a `150-DAY` countdown over a spare-parts box.
PROP: kinetic [CUSTOM ep005.kinetic], service-kit [CUSTOM ep005.service-kit], flag [built], bill-ndaa [CUSTOM ep005.bill-ndaa]
TIMING: passes@427.0 Veldhoven@427.8 Tokyo@428.3 Washington@429.1 hundred-fifty-day@430.4 spare@431.6 parts@432.1
SOUND: slam

### L77 · 433.5 s
> The third path is the sharpest. Brussels takes the Blocking Statute off the shelf, and a fight about China becomes a fight between allies.
SEE: Fork three: the Blocking Statute shield rises and the road becomes a wall between two allies.
PROP: eu-shield [CUSTOM ep005.eu-shield]
TIMING: Brussels@435.5 Blocking@436.4 Statute@436.7 fight@438.7
SOUND: impact

### L78 · 442.5 s
> Whichever way it goes, one physical fact stays bolted to the floor of every Chinese cleanroom.
SEE: Zoom into a Chinese cleanroom floor; scanners bolted down in rows.
PROP: chip-fab [CUSTOM ep005.chip-fab], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: physical@444.1 fact@444.4 floor@446.0 Chinese@447.0 cleanroom@447.3
WHY: 'one physical fact stays bolted to the floor of every Chinese cleanroom' = the scanner
SOUND: tick

### L79 · 448.9 s
> Borders can stop new machines quickly.
SEE: A border bar stops a crate at the edge of the frame.
PROP: tag [built], service-kit [CUSTOM ep005.service-kit]
TIMING: Borders@448.9 machines@450.0 quickly@450.2
SOUND: tick

### L80 · 451.3 s
> But whoever controls the wrench decides how long the old ones keep running.
SEE: A single wrench resting on a scanner base; the board dims.
PROP: service-kit [CUSTOM ep005.service-kit], lithography-rig [CUSTOM ep005.lithography-rig]
TIMING: wrench@452.2
WHY: 'whoever controls the wrench' = the service kit on the scanner base
