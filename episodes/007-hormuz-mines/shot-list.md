# EP 007: Shot list

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`). Times are ESTIMATES (2.4 words/s) until Stage 2 replaces them with `src/data/ep007-timing.json`; word @times are interpolated inside each line.
Look (DIRECTOR-NOTES 54): four-colour dossier backdrop rotated per chapter (navy, forest, plum, slate, see edit-sheet), crimson accent only, `captions: false` on every scene. Motion toolbox (55): strait map flyover + route draw-on, match cuts on the tanker/mine carry-overs, string/compare panels, kinetic numbers.
Tone: a verification story. Every Iranian, IRGC and U.S. statement is shown as a claim with its source; the balance chapter (07) is mandatory.

## Chapter: 00 / THE CLAIM  (mood: navy)

### L0 · 0.0 s
> Iran's Revolutionary Guards say five oil tankers hit sea mines on Tuesday.
SEE: Frame 0: five tanker silhouettes in a row on a dark Gulf board; a crimson mine marker lights under each, tag `CLAIMED: 5` slams on.
PROP: tanker [CUSTOM ep007.oil-tanker], sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: Iran's@0.2 tankers@2.7 mines@4.0 Tuesday@4.8
SOUND: impact, tick
SRC: Reuters via gCaptain, Dec 2, 2026 (IRGC statements)
HEDGE: CLAIMED

### L1 · 5.5 s
> Nobody outside Iran has confirmed all five.
SEE: Four of the five tanker silhouettes drain to grey, one stays; stamp `UNCONFIRMED` lands over the row.
PROP: tag [built], stamp [built]
TIMING: Nobody@5.7 confirmed@7.7 five@8.8
SOUND: stamp
SRC: Reuters via gCaptain, Dec 2, 2026 (monitors do not match the Guards)
HEDGE: UNCONFIRMED

### L2 · 9.5 s
> So what actually happened in the Strait of Hormuz?
SEE: Pin drops on the Strait of Hormuz; the Persian Gulf's single exit glows crimson between Iran and Oman.
PROP: strait-map [CUSTOM ep007.strait-map], map [built]
TIMING: happened@11.0 Strait@12.2 Hormuz@13.1
SOUND: whoosh, tick

### L3 · 13.7 s
> Iran's navy says two tankers caught fire, one on Tuesday afternoon and one early Wednesday.
SEE: Calendar flips TUE to WED; a tanker's deckhouse flares crimson on the first flip, a second tanker smokes on the second.
PROP: tanker [CUSTOM ep007.oil-tanker], clock-calendar [built], tag [built]
TIMING: navy@14.3 tankers@15.6 Tuesday@17.7 Wednesday@19.8
SOUND: tick, tick
SRC: Iran's navy via state media, Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L4 · 20.4 s
> Shipping monitors logged incidents too, but they call them attacks by unknown projectiles.
SEE: A monitor's log sheet with `UNKNOWN PROJECTILE` stamped in each row, next to a separate list headed `GUARDS`.
PROP: document [built], stamp [built]
TIMING: monitors@21.0 incidents@21.9 unknown@25.2
SOUND: paper, stamp
SRC: Reuters via gCaptain, Dec 2, 2026

### L5 · 26.3 s
> Their list of tankers doesn't match the Guards' list.
SEE: Split ledger: left `GUARDS: 5` tankers, right `MONITORS: FEWER`; a gap bar opens between them.
PROP: tanker [CUSTOM ep007.oil-tanker], split-compare [built]
TIMING: list@26.9 tankers@27.7 Guards'@29.4
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026

### L6 · 30.5 s
> Oil jumped almost five percent on the news.
SEE: Price line spikes upward on a chart; counter reads `+4.7%`.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: Oil@30.7 five@31.9 percent@32.4
SOUND: tick
SRC: Reuters via stockanalysis.com, Dec 2, 2026

### L7 · 34.3 s
> Brent crude ended Tuesday near ninety-five dollars a barrel.
SEE: An oil barrel prop fills to a gauge reading `BRENT ≈ $95`.
PROP: oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: Brent@34.5 ninety-five@36.7 barrel@38.1
SOUND: ping
SRC: Reuters via stockanalysis.com, FXStreet, Dec 1-2, 2026

### L8 · 38.8 s
> Why does a strip of water most Americans couldn't find on a map move the price at a gas station?
SEE: A blank world map where an arrow from the Hormuz pin runs to a gas-station price sign ticking up.
PROP: map [built], tag [built]
TIMING: strip@40.3 map@44.0 price@45.3 gas@46.5
SOUND: whoosh

### L9 · 47.6 s
> And who is really putting mines in the world's busiest oil lane?
SEE: On the Gulf board, a lone mine bobs under the water line; on it, `WHO?` in crimson.
PROP: sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: who@48.2 mines@49.9 lane@52.4
SOUND: tick

## Chapter: 01 / THE STRAIT  (mood: forest)

### L10 · 53.0 s
> Find the Persian Gulf on a map. Every ship that leaves it has to move through one gap.
SEE: Map zooms to the Persian Gulf; a crimson outline shows every wall of coast and one narrow gap.
PROP: strait-map [CUSTOM ep007.strait-map], map [built]
TIMING: Persian@54.1 Gulf@54.5 ship@56.6 gap@60.3
SOUND: whoosh

### L11 · 61.0 s
> That exit is the Strait of Hormuz, between Iran and Oman.
SEE: Two flags, Iran and Oman, on either side of the gap; the strait label draws on between them.
PROP: strait-map [CUSTOM ep007.strait-map], flag [built], flag [built]
TIMING: exit@61.6 Strait@62.9 Iran@64.5 Oman@65.4
SOUND: marker

### L12 · 66.0 s
> Before the war, about twenty million barrels of oil moved through it every day.
SEE: Barrel after barrel rolls through the gap; counter climbs to `20 MILLION / DAY` (pre-war).
PROP: oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: twenty@67.9 million@68.3 barrels@68.7
SOUND: tick
SRC: NYT via Wikipedia (pre-war flow); EIA 2020-Q1 2025 range 19-21M b/d

### L13 · 72.3 s
> That's roughly a fifth of the world's oil, one tanker after another.
SEE: A pie ring fills one fifth crimson; tankers queue in a line along the gap.
PROP: tanker [CUSTOM ep007.oil-tanker], stat-viz [built]
TIMING: fifth@73.8 tanker@76.3
SOUND: tick
SRC: EIA (about one-fifth of global oil consumption), secondary report

### L14 · 77.8 s
> Saudi Arabia, Iraq, Kuwait, the United Arab Emirates and Qatar all ship through it.
SEE: Five flags pop onto the Gulf coast one by one, each with a short arrow to the gap.
PROP: flag [built], flag [built], flag [built], flag [built], flag [built], map [built]
TIMING: Saudi@78.0 Iraq@78.8 Kuwait@79.2 Qatar@81.7
SOUND: tick, tick
SRC: EIA / general reference (UNVERIFIED this session)

### L15 · 84.0 s
> Some oil can take an overland route, but nowhere near all of it.
SEE: A thin dotted overland line loops around the gap beside the fat tanker lane; thin vs fat labelled `SOME` / `MOST`.
PROP: route [built], map [built]
TIMING: overland@86.3 route@86.8
SOUND: marker

### L16 · 89.9 s
> So when tankers stop, most of that oil has no other way out.
SEE: Tankers freeze in a queue; a stop tag lands on the lane.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: tankers@90.9 stop@91.4
SOUND: tick

### L17 · 95.8 s
> A tanker captain doesn't only watch the sea. He watches the insurance.
SEE: A captain's silhouette on the bridge; beside him a rate card slides in labelled `WAR-RISK RATE`.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: tanker@96.4 captain@96.9 insurance@100.9
SOUND: paper

### L18 · 101.6 s
> When a lane turns dangerous, insurers raise the price of every trip.
SEE: The lane gets a crimson stripe; a price tag on the lane steps up three times.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: lane@102.6 insurers@103.9 price@105.1
SOUND: tick, tick

### L19 · 107.0 s
> In March, war-risk rates reportedly jumped four to six times in a single week.
SEE: Bar chart: one short bar, then a bar 4x-6x tall labelled `MARCH`.
PROP: stat-viz [built], tag [built]
TIMING: March@107.7 four@109.7 six@110.6
SOUND: tick
SRC: CNBC, Mar 9, 2026 (via Wikipedia)
HEDGE: ACCORDING TO REPORTS

### L20 · 113.3 s
> One estimate puts a single crossing for a very large tanker near a quarter of a million dollars.
SEE: A tanker with a price tag swinging from its funnel: `≈ $250,000 PER CROSSING (ESTIMATE)`.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: tanker@117.7 quarter@118.9 million@120.2
SOUND: ping
SRC: Times of India via Wikipedia (UNVERIFIED estimate)
HEDGE: ACCORDING TO REPORTS

## Chapter: 02 / THE WAR CLOSES IT  (mood: plum)

### L21 · 121.3 s
> On February twenty-eighth, the United States and Israel launched strikes on Iran, and the war began.
SEE: Timeline ribbon lands on `FEB 28, 2026`; a map pin on Iran flashes.
PROP: timeline [built], map [built]
TIMING: February@121.9 twenty-eighth@122.3 strikes@125.2
SOUND: tick
SRC: Guardian and NYT, Feb 28, 2026 (via Wikipedia)
HEDGE: ACCORDING TO REPORTS

### L22 · 128.4 s
> Within hours, Iran's Guards warned that no ships could move through.
SEE: A gate bar drops across the Gulf's exit; a stamp `NO PASSAGE` follows.
PROP: route [built], stamp [built]
TIMING: Guards@129.8 ships@131.5 move@132.3
SOUND: slam
SRC: Guardian, Mar 2, 2026 (via Wikipedia)
HEDGE: CLAIMED

### L23 · 133.4 s
> By March fourth, Tehran announced the strait was closed.
SEE: Strait gap shutters with a bar; calendar tag `MAR 4`.
PROP: strait-map [CUSTOM ep007.strait-map], clock-calendar [built]
TIMING: March@134.1 fourth@134.5 strait@136.3 closed@137.3
SOUND: slam
SRC: Wikipedia timeline (Mar 4)
HEDGE: CLAIMED

### L24 · 138.0 s
> It also claimed complete control of the water. Independent reports never verified that claim.
SEE: A crimson `CONTROL` flag planted on the Gulf; a grey `UNVERIFIED` stamp covers it.
PROP: tag [built], stamp [built]
TIMING: claimed@139.0 control@139.8 reports@141.9
SOUND: stamp
SRC: Wikipedia timeline, flagged unverified
HEDGE: CLAIMED

### L25 · 144.2 s
> On March eighth, Brent crude passed one hundred dollars for the first time in four years.
SEE: Price line crosses a dashed `$100` line; a barrel gauge ticks past.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: March@144.9 eighth@145.3 Brent@145.7 hundred@147.4
SOUND: ping
SRC: Guardian, Reuters (Mar 1), CNBC (Mar 8), 2026

### L26 · 151.4 s
> It later peaked near one hundred twenty-six dollars a barrel.
SEE: The line keeps climbing to a peak tagged `≈ $126`.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: peaked@152.4 twenty-six@154.1 barrel@155.3
SOUND: tick
SRC: Guardian, Reuters, CNBC (peak date not given)

### L27 · 156.0 s
> In early March, ship traffic through the strait reportedly fell by about seventy percent.
SEE: A lane of ships thins from many to a few; counter `-70%`.
PROP: strait-map [CUSTOM ep007.strait-map], stat-viz [built]
TIMING: traffic@157.8 strait@159.1 seventy@161.2
SOUND: tick
SRC: NYT via Wikipedia (Mar 2026)
HEDGE: ACCORDING TO REPORTS

### L28 · 162.3 s
> A few mines don't have to sink many ships. The fear of them does most of the work.
SEE: A single mine in the lane; behind it a row of ships turning back.
PROP: sea-mine [CUSTOM ep007.sea-mine], route [built]
TIMING: mines@163.3 fear@166.6
SOUND: tick

### L29 · 170.2 s
> On March tenth, American intelligence reportedly said Iran had started laying mines.
SEE: A sealed intelligence folder slides open on Iran's coast; mine markers scatter on a Gulf grid.
PROP: sea-mine [CUSTOM ep007.sea-mine], document [built]
TIMING: intelligence@172.1 reportedly@172.5 mines@175.0
SOUND: paper
SRC: Wikipedia timeline (unnamed refs, UNVERIFIED)
HEDGE: ACCORDING TO REPORTS

### L30 · 175.7 s
> The United States says it destroyed sixteen Iranian boats laying mines.
SEE: Sixteen small boat icons cross out one by one; counter `16`.
PROP: sea-mine [CUSTOM ep007.sea-mine], stat-viz [built]
TIMING: United@176.3 States@176.7 sixteen@178.4 mines@180.0
SOUND: marker
SRC: Wikipedia timeline (US claim, UNVERIFIED)
HEDGE: CLAIMED

### L31 · 180.7 s
> Those figures come from Washington, and independent confirmation is thin.
SEE: The `16` figure gets a `US CLAIM` stamp; an empty second column labelled `INDEPENDENT`.
PROP: split-compare [built], stamp [built]
TIMING: Washington@182.6 confirmation@183.8
SOUND: stamp
SRC: Wikipedia timeline; Reuters on thin verification
HEDGE: CLAIMED

## Chapter: 03 / THE BLOCKADE  (mood: slate)

### L32 · 185.3 s
> On April eighth, the two sides agreed a temporary ceasefire that included reopening the strait.
SEE: Two hands meet over a paper stamped `CEASEFIRE`; the strait gap's shutter lifts.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: April@185.9 ceasefire@189.3 reopening@190.5 strait@191.3
SOUND: paper
SRC: Wikipedia timeline (Apr 8), source unnamed (UNVERIFIED)
HEDGE: ACCORDING TO REPORTS

### L33 · 192.0 s
> Five days later, talks in Islamabad failed.
SEE: Map pin on Islamabad; a stamp `TALKS FAILED` slams over it; calendar `APR 13`.
PROP: map [built], stamp [built]
TIMING: Five@192.2 Islamabad@194.3 failed@194.7
SOUND: slam
SRC: Wikipedia timeline (Apr 13), citing Guardian

### L34 · 195.4 s
> Then the United States put a blockade on Iranian ports.
SEE: A line of grey warship silhouettes slides across the mouth of the Gulf; Iranian port pins go dark.
PROP: blockade-line [CUSTOM ep007.blockade-line], map [built]
TIMING: United@196.5 States@196.9 blockade@198.3
SOUND: whoosh, tick
SRC: CRS and Wikipedia timeline (Apr 13)

### L35 · 200.3 s
> Iran had already banned ships bound for American, Israeli and allied ports.
SEE: An Iranian gate bar drops on a route line that ends in three flags.
PROP: route [built], flag [built]
TIMING: banned@201.8 ships@202.2 American@203.5 Israeli@203.9
SOUND: slam
SRC: AFP Mar 27, 2026 (via Wikipedia)
HEDGE: CLAIMED

### L36 · 205.8 s
> Now both sides were squeezing the same route.
SEE: Two big arrows, one from each side, pinch the Gulf's mouth from both directions.
PROP: arrow [built], arrow [built]
TIMING: both@206.4 squeezing@207.7 route@208.9
SOUND: tick

### L37 · 209.6 s
> In mid-June, President Trump and Iran's president reportedly signed a memorandum to end the war.
SEE: Two portrait cards, Trump and Pezeshkian; a one-page memorandum with two signature lines fills in.
PROP: card:photo [built], card:photo [built], document [built]
TIMING: President@210.6 Trump@211.0 Iran's@211.9 memorandum@213.9
SOUND: paper
SRC: Wikipedia timeline (Jun 17; source unnamed, UNVERIFIED)
HEDGE: ACCORDING TO REPORTS

### L38 · 216.3 s
> The American blockade was lifted. By most accounts, it didn't last.
SEE: The warship line lifts off the Gulf mouth, then a half-beat later slides back; tag `LIFTED`.
PROP: blockade-line [CUSTOM ep007.blockade-line], tag [built]
TIMING: blockade@217.3 lifted@218.1 last@220.6
SOUND: whoosh
SRC: CNBC, Dec 2, 2026 (lifted June; sources differ on the exact date)
HEDGE: ACCORDING TO REPORTS

### L39 · 221.3 s
> When that deal fell apart weeks later, Washington put the blockade back.
SEE: The memorandum tears in half; the warship line returns.
PROP: blockade-line [CUSTOM ep007.blockade-line], document [built]
TIMING: deal@222.3 Washington@224.4 blockade@225.7
SOUND: paper, slam
SRC: CNBC, Dec 2, 2026

### L40 · 226.8 s
> Kpler counted more than one hundred eighty cargoes of Iranian oil that slipped past the blockade.
SEE: A dotted line of small oil cargo icons threads between the warship silhouettes; counter `180+`.
PROP: blockade-line [CUSTOM ep007.blockade-line], stat-viz [built]
TIMING: Kpler@227.0 hundred@229.0 eighty@229.5 blockade@233.2
SOUND: tick
SRC: WSJ via CNBC, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L41 · 233.9 s
> The Wall Street Journal valued that oil at about one billion dollars.
SEE: The 180 cargo icons collapse into a money stack labelled `≈ $1 BILLION`.
PROP: money-flow [built], tag [built]
TIMING: Journal@235.3 billion@238.2 dollars@238.7
SOUND: ping
SRC: WSJ via CNBC, Dec 2, 2026 (estimate)
HEDGE: ACCORDING TO REPORTS

### L42 · 239.3 s
> So the blockade has holes, and the strait stays restricted. Who is that hurting?
SEE: Gulf board: a warship line with gaps on the left, a half-shuttered gap on the right; a crimson `WHO PAYS?` tag.
PROP: blockade-line [CUSTOM ep007.blockade-line], strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: blockade@240.4 strait@242.4 Who@243.7
SOUND: tick

## Chapter: 04 / THE MINES  (mood: navy)

### L43 · 245.6 s
> A sea mine is a simple thing: a steel shell packed with explosive, floating or anchored underwater.
SEE: A mine draws on (steel shell, horns), anchors with a chain, bobs under a water line.
PROP: sea-mine [CUSTOM ep007.sea-mine]
TIMING: mine@246.6 steel@249.1 shell@249.6
SOUND: marker
SRC: General reference

### L44 · 253.1 s
> A mine just waits. It doesn't care whose ship comes by.
SEE: Ships of three different flags pass above the mine; it stays untouched until one gets close.
PROP: sea-mine [CUSTOM ep007.sea-mine], flag [built]
TIMING: mine@253.8 waits@254.6 ship@256.7
SOUND: tick

### L45 · 258.2 s
> That's why mines suit a war where nobody wants to take credit.
SEE: A blank credit tag with a `?` hangs over the mine.
PROP: sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: mines@259.2 credit@263.0
SOUND: tick

### L46 · 263.6 s
> Nobody has to fire anything. Nobody has to be seen.
SEE: The empty sea around the mine; a ghost silhouette of a launch boat fades out.
PROP: tag [built]
TIMING: fire@265.1 seen@267.6

### L47 · 268.2 s
> In September, the tanker El Gaia was hit. The Guards said it was a mine.
SEE: Calendar flips to `SEP`; a tanker named EL GAIA shudders; a crimson tag `GUARDS: MINE` snaps on.
PROP: tanker [CUSTOM ep007.oil-tanker], sea-mine [CUSTOM ep007.sea-mine], clock-calendar [built]
TIMING: September@268.9 tanker@269.7 Guards@272.2 mine@274.3
SOUND: impact
SRC: Wikipedia timeline (Sep 13; disputed)
HEDGE: CLAIMED

### L48 · 274.9 s
> The United States said it was an Iranian drone.
SEE: A drone icon swoops in over the same tanker; tag `US: DRONE`.
PROP: drone [CUSTOM ep007.drone], tag [built]
TIMING: United@275.6 States@276.0 drone@278.5
SOUND: whoosh
SRC: Wikipedia timeline (Sep 13; disputed)
HEDGE: CLAIMED

### L49 · 279.1 s
> Same ship, two explanations.
SEE: Split screen: tanker with a mine tag on the left, the same tanker with a drone tag on the right; `?` between them.
PROP: tanker [CUSTOM ep007.oil-tanker], split-compare [built]
TIMING: ship@279.9 two@280.5
SOUND: tick
SRC: Wikipedia timeline (disputed)
HEDGE: CLAIMED

### L50 · 282.0 s
> In October, a vessel called GFS Pride sank. Iran claimed a mine. That was never verified.
SEE: A hull silhouette sinks under the waterline; tag `IRAN: MINE`; stamp `UNVERIFIED`.
PROP: sea-mine [CUSTOM ep007.sea-mine], stamp [built]
TIMING: October@282.6 GFS@284.2 Pride@284.7 mine@286.7 verified@288.4
SOUND: stamp
SRC: Wikipedia timeline (Oct 14; unverified)
HEDGE: CLAIMED

### L51 · 289.1 s
> On October twenty-ninth, three maritime security sources reported limpet mines attached to a ship called Louise One.
SEE: A hull close-up; two disc-shaped limpet mines stick to the plating; tag `3 SECURITY SOURCES`.
PROP: sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: limpet@292.6 mines@293.0 Louise@295.5 One@295.9
SOUND: tick, tick
SRC: Wikipedia timeline (Oct 29; three maritime security sources)
HEDGE: ACCORDING TO REPORTS

### L52 · 296.6 s
> A limpet mine doesn't need a minefield. Someone sticks it to the hull from a small boat.
SEE: A small boat slides alongside a hull; a hand presses a disc onto the plating.
PROP: sea-mine [CUSTOM ep007.sea-mine]
TIMING: limpet@297.2 minefield@299.3 small@303.1 boat@303.5
SOUND: paper

### L53 · 304.1 s
> Iran's Guards also said four tankers hit mines in October after taking an unauthorized route.
SEE: Four tankers leave a marked route and cross into a crimson-hatched zone; four mine flashes.
PROP: tanker [CUSTOM ep007.oil-tanker], sea-mine [CUSTOM ep007.sea-mine], route [built]
TIMING: Guards@304.8 four@306.0 tankers@306.4 mines@307.3 route@310.2
SOUND: impact, tick
SRC: Wikipedia timeline (late Oct, IRGC statement)
HEDGE: CLAIMED

### L54 · 310.8 s
> Washington points at Iran. Iran points at ships that took routes it hasn't approved.
SEE: Two pointing arrows, one from each side, aimed at each other; a ship stays in the middle.
PROP: arrow [built], arrow [built], route [built]
TIMING: Washington@311.0 Iran@312.3 ships@314.0 routes@315.2
SOUND: tick
SRC: Wikipedia timeline; Reuters, Dec 2, 2026

### L55 · 317.1 s
> Independent verification is thin, and the reports disagree.
SEE: Two grey evidence folders, both stamped `NOT INDEPENDENTLY VERIFIED`.
PROP: document [built], stamp [built]
TIMING: Independent@317.3 verification@317.8 reports@320.1
SOUND: stamp
SRC: Reuters via gCaptain, Dec 2, 2026

### L56 · 321.3 s
> By March twelfth, Britain's maritime trade monitor had logged sixteen attacks and four suspicious incidents.
SEE: A monitor's incident log ticks up: `16 ATTACKS` and `4 SUSPICIOUS`, dated `MAR 12`.
PROP: stat-viz [built], document [built]
TIMING: monitor@324.0 sixteen@325.2 suspicious@326.9
SOUND: tick, tick
SRC: UKMTO via Wikipedia (Mar 12, 2026)
HEDGE: ACCORDING TO REPORTS

### L57 · 328.0 s
> So when a number comes from one side, how much should we trust it?
SEE: One crimson number floats in empty space, uncheckable, with a `SOURCE?` tag.
PROP: tag [built], stamp [built]
TIMING: number@329.4 side@331.1 trust@333.2
SOUND: tick

## Chapter: 05 / THE CAPTAIN'S CHOICE  (mood: forest)

### L58 · 334.2 s
> Picture the bridge of one tanker, loaded and waiting at the mouth of the Gulf.
SEE: Interior of a tanker bridge, window showing the Gulf exit; a blank nameplate (no real ship).
PROP: tanker [CUSTOM ep007.oil-tanker]
TIMING: bridge@335.3 tanker@336.5
SOUND: tick
SRC: Illustration (a hypothetical captain, not a real ship)

### L59 · 340.9 s
> The captain has a route on one screen and a message from his insurer on the other.
SEE: Two screens: left a route line, right an insurer's message with `RATE REVIEW` on it.
PROP: phone [built], route [built]
TIMING: captain@341.6 route@342.8 message@345.3
SOUND: paper
SRC: Illustration (hypothetical)

### L60 · 348.5 s
> The insurer wants to know which lane he'll take.
SEE: The route screen splits into two lane lines; a question tag floats over them.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: insurer@349.1 lane@351.2
SOUND: tick

### L61 · 352.7 s
> The Guards say one lane is authorized and the others carry consequences.
SEE: One lane glows green-tagged `GUARDS: AUTHORIZED`; the rest get crimson hatching.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: Guards@353.3 lane@354.6 authorized@355.4 consequences@357.5
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: CLAIMED

### L62 · 358.1 s
> Washington says ships dealing with Iranian ports face the blockade.
SEE: Warship line tightens across the lane that leads to Iranian ports.
PROP: blockade-line [CUSTOM ep007.blockade-line], flag [built]
TIMING: Washington@358.3 Iranian@360.4 blockade@362.1
SOUND: whoosh
SRC: CNBC, Dec 2, 2026

### L63 · 362.8 s
> And if his transponder is off, Iran's navy says that's a violation too.
SEE: A transponder ring pings from the tanker, then goes dark; a tag `TRACKING OFF = VIOLATION (IRAN'S NAVY)`.
PROP: tag [built]
TIMING: transponder@364.2 navy@365.9 violation@367.5
SOUND: ping
SRC: Iran's navy via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L64 · 368.6 s
> A transponder is the beacon that tells everyone where a ship is.
SEE: A pulse ring expands from a ship icon on a plot; dots of other ships light up around it.
PROP: tanker [CUSTOM ep007.oil-tanker]
TIMING: transponder@369.2 beacon@370.5 ship@373.0
SOUND: ping

### L65 · 374.1 s
> Switch it off, and monitors can't see you.
SEE: The pulse ring stops; the ship's dot vanishes from the monitors' plot.
PROP: tag [built], document [built]
TIMING: Switch@374.3 monitors@375.9
SOUND: tick

### L66 · 377.9 s
> Monitors say they've often struggled to identify the vessels involved.
SEE: Unnamed grey dots on a plot, each with `?`; a note `UNIDENTIFIED`.
PROP: tag [built], document [built]
TIMING: Monitors@378.1 struggled@379.9 vessels@381.7
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

## Chapter: 06 / TUESDAY AGAIN  (mood: plum)

### L67 · 382.8 s
> Back to Tuesday, December first.
SEE: Calendar `TUE DEC 1, 2026`; the Gulf board returns with a single crimson pin on the eastern strait.
PROP: clock-calendar [built], tag [built]
TIMING: Tuesday@383.8 December@384.3
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026

### L68 · 385.4 s
> The Guards announced three tanker strikes during the day.
SEE: Three tankers on the board, each marked by a crimson blast tag; a `DURING THE DAY` label.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: three@386.8 tanker@387.2 strikes@387.6
SOUND: impact, tick, tick
SRC: IRGC statements via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L69 · 389.6 s
> Two more, they said, happened Tuesday night and were announced Wednesday.
SEE: A night overlay darkens the board; two more tags appear at the board's edge; calendar flips to WED.
PROP: clock-calendar [built], tag [built]
TIMING: Two@389.8 Tuesday@391.8 night@392.2 Wednesday@393.9
SOUND: tick, tick
SRC: IRGC statements via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L70 · 394.6 s
> That's five tankers by the Guards' count.
SEE: Five tanker silhouettes in a row, counter `5` stamped `GUARDS' COUNT`.
PROP: tanker [CUSTOM ep007.oil-tanker], stamp [built]
TIMING: five@395.2 tankers@395.7 Guards@397.1
SOUND: stamp
SRC: IRGC statements via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L71 · 398.3 s
> Iran's navy told state media a tanker caught fire Tuesday afternoon, in the eastern strait.
SEE: A tanker's deckhouse burns; a pin on the eastern side of the strait labelled `NAVY: TUE PM`.
PROP: tanker [CUSTOM ep007.oil-tanker], strait-map [CUSTOM ep007.strait-map]
TIMING: navy@398.9 tanker@401.0 fire@401.8 eastern@403.9 strait@404.3
SOUND: impact
SRC: Iran's navy via state media, Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L72 · 405.0 s
> A second tanker caught fire early Wednesday, the navy said.
SEE: A second tanker smokes beside the first; tag `NAVY: WED AM`.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: second@405.6 tanker@406.0 Wednesday@407.7
SOUND: tick
SRC: Iran's navy via state media, Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L73 · 409.6 s
> That ship, the navy said, had entered a prohibited area with its tracking systems switched off.
SEE: The second tanker's ping ring goes dark as it crosses a crimson-hatched boundary; tag `NAVY'S CLAIM`.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: navy@411.2 prohibited@413.5 tracking@415.3 switched@416.3
SOUND: ping
SRC: Iran's navy via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L74 · 417.4 s
> Reuters said it was unclear whether those fires were among the five the Guards described.
SEE: A Venn of two circles, `NAVY'S FIRES` and `GUARDS' FIVE`; the overlap carries a `?`.
PROP: split-compare [built], tag [built]
TIMING: Reuters@417.6 unclear@419.3 fires@420.6 five@422.2
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L75 · 424.1 s
> The reports name no ships and mention no casualties.
SEE: The wire clip: ship-name field blank, casualty field blank; two grey `NOT GIVEN` stamps.
PROP: letter [built], stamp [built]
TIMING: reports@424.8 name@425.2 casualties@427.7
SOUND: stamp
SRC: Reuters via gCaptain, Dec 2, 2026

### L76 · 428.3 s
> Maritime monitors haven't matched the Guards' count.
SEE: The two ledgers again: `GUARDS: 5` vs `MONITORS: FEWER`.
PROP: split-compare [built]
TIMING: monitors@428.9 matched@429.8 count@431.0
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L77 · 431.7 s
> The Guards warned of serious consequences for ships using routes Tehran calls unauthorized.
SEE: A route line crosses a hatched zone; a crimson warning tag `SERIOUS CONSEQUENCES`.
PROP: route [built], tag [built]
TIMING: Guards@432.3 consequences@434.0 ships@434.8 routes@435.6
SOUND: tick
SRC: IRGC via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L78 · 437.6 s
> The warning is about which lane a ship takes, not what it carries.
SEE: A ship passes along two different lanes; only the lane colour changes the tag, not the cargo.
PROP: strait-map [CUSTOM ep007.strait-map], tanker [CUSTOM ep007.oil-tanker]
TIMING: warning@438.2 lane@439.8 ship@440.7 carries@442.8
SOUND: tick

### L79 · 443.4 s
> Follow Iran's approved route, and the American blockade may apply.
SEE: The approved lane runs straight into the warship line.
PROP: route [built], blockade-line [CUSTOM ep007.blockade-line]
TIMING: approved@444.5 route@444.9 blockade@446.6
SOUND: tick

### L80 · 448.1 s
> Take another route, and the Guards say a mine may be waiting.
SEE: The other lane bends away; a mine flares under the water line; tag `GUARDS SAY`.
PROP: route [built], sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: another@448.7 Guards@450.5 mine@451.8
SOUND: tick
SRC: IRGC via Reuters, Dec 2, 2026
HEDGE: CLAIMED

## Chapter: 07 / THE OTHER SIDE  (mood: slate)

### L81 · 453.9 s
> Iran's position is simple.
SEE: A crimson `IRAN'S POSITION` tag over a blank board; a short list is about to appear.
PROP: tag [built]
TIMING: position@454.5 simple@455.3
SOUND: tick

### L82 · 456.0 s
> It says shipping stays restricted until Washington lifts its blockade of Iranian ports and ends the war.
SEE: A checklist in Iranian crimson: `1 LIFT BLOCKADE` `2 END WAR`; a shipping lane waits behind a bar.
PROP: blockade-line [CUSTOM ep007.blockade-line], route [built], tag [built]
TIMING: shipping@457.0 Washington@458.7 blockade@459.9
SOUND: tick, tick
SRC: Iran's stated demands via Reuters, Dec 2, 2026
HEDGE: CLAIMED

### L83 · 463.5 s
> On Tuesday, President Trump told reporters, "We don't think we need an agreement any longer."
SEE: Trump's real photo card; the quote lands as a typed tag under it.
PROP: card:photo [built], tag [built]
TIMING: Tuesday@464.1 Trump@465.0 agreement@468.7
SOUND: paper
SRC: CNBC, Dec 2, 2026 (Trump to reporters, Dec 1)

### L84 · 470.2 s
> He said regime change isn't a U.S. goal, though it would be fine if it happened.
SEE: A crossed-out `REGIME CHANGE: NOT A GOAL` tag; a small note `...BUT FINE IF IT HAPPENS`.
PROP: tag [built]
TIMING: regime@471.2 change@471.7 goal@473.3
SOUND: tick
SRC: CNBC, Dec 2, 2026

### L85 · 477.3 s
> In Washington, Senators Duckworth, Kaine and Merkley drafted an amendment.
SEE: Three real senator photo cards pin to the board, each with a name tape.
PROP: card:photo [built], card:photo [built], card:photo [built]
TIMING: Washington@477.9 Senators@478.4 Duckworth@478.8 Kaine@479.2 Merkley@480.0
SOUND: paper, tick
SRC: CNBC, Dec 2, 2026

### L86 · 481.9 s
> It would block Pentagon money for using force against Iran without Congress's approval.
SEE: A funding pipe from the Pentagon to Iran with a padlock marked `CONGRESS` clamping shut.
PROP: building:capitol [built], money-flow [built]
TIMING: block@483.0 Pentagon@483.4 money@483.8 Congress's@486.7
SOUND: tick
SRC: CNBC, Dec 2, 2026

### L87 · 487.8 s
> It counts enforcing the naval blockade as force.
SEE: The warship line gets a tag `COUNTS AS FORCE` stamped across it.
PROP: blockade-line [CUSTOM ep007.blockade-line], stamp [built]
TIMING: enforcing@488.8 naval@489.7 blockade@490.1
SOUND: stamp
SRC: CNBC, Dec 2, 2026

### L88 · 491.6 s
> They want it attached to a spending bill due by December eleventh.
SEE: Calendar `DEC 11` circled in crimson; a stack of paper marked `SPENDING BILL`.
PROP: clock-calendar [built], tag [built]
TIMING: spending@494.3 bill@494.7 December@496.0 eleventh@496.4
SOUND: tick
SRC: CNBC, Dec 2, 2026

### L89 · 497.0 s
> Reuters, citing Pentagon data, put the war's cost at more than forty-seven billion dollars through late October.
SEE: Money stack climbing to `$47B+ (THROUGH OCT)`.
PROP: money-flow [built], tag [built]
TIMING: Reuters@497.2 Pentagon@498.1 forty-seven@501.8 billion@502.2
SOUND: ping
SRC: Reuters via CNBC, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L90 · 504.6 s
> Qatar says it remains in contact with all parties.
SEE: Qatar's flag; short lines out to the Iran and U.S. flags.
PROP: flag [built], flag [built], flag [built]
TIMING: Qatar@504.8 contact@506.9 parties@508.1
SOUND: tick
SRC: Qatar foreign ministry via CNBC, Dec 2, 2026

### L91 · 508.8 s
> Iran says the strait stays restricted until the blockade ends, and Trump says he doesn't need a deal.
SEE: Two quotes face off on a split screen, `IRAN` left, `TRUMP` right, with the shuttered gap between them.
PROP: strait-map [CUSTOM ep007.strait-map], blockade-line [CUSTOM ep007.blockade-line], split-compare [built]
TIMING: Iran@509.0 strait@510.2 blockade@512.3 deal@516.1
SOUND: tick
SRC: Reuters and CNBC, Dec 2, 2026

### L92 · 516.7 s
> That's a standoff. The tankers are what sits in the middle of it.
SEE: Two opposing arrows on the board; tankers parked in the gap between them.
PROP: arrow [built], tanker [CUSTOM ep007.oil-tanker]
TIMING: standoff@517.8 tankers@518.6 middle@521.1
SOUND: tick

## Chapter: 08 / WHAT IT MEANS  (mood: navy)

### L93 · 522.6 s
> So who does a restricted strait actually hurt?
SEE: The Gulf board; a chain of questions marks lights from the gap outward.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: who@523.2 strait@524.9 hurt@525.7
SOUND: tick

### L94 · 526.4 s
> The Gulf producers first, because their oil sits behind it.
SEE: The five Gulf flags dim one by one behind the shuttered gap.
PROP: flag [built], flag [built], map [built]
TIMING: Gulf@527.0 producers@527.4 oil@529.1
SOUND: tick

### L95 · 531.0 s
> Then the buyers, many of them in Asia.
SEE: An arrow from the gap runs off the map toward Asia; buyer tags appear on it.
PROP: map [built], arrow [built]
TIMING: buyers@532.0 Asia@534.1
SOUND: whoosh
SRC: EIA (UNVERIFIED this session)

### L96 · 534.8 s
> Last in line is you, at a gas station, paying the price of a barrel.
SEE: A gas-station price sign ticks up beside an oil barrel gauge.
PROP: oil-barrel [CUSTOM ep007.oil-barrel], tag [built]
TIMING: Last@535.0 gas@537.9 station@538.3 price@539.6 barrel@540.8
SOUND: tick

### L97 · 541.5 s
> In March, Brent passed one hundred dollars. On Tuesday it stopped near ninety-five. So why isn't oil exploding?
SEE: Chart: the March spike then a lower recent bar; gauge tag `$95`.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: March@542.1 Brent@542.5 hundred@543.8 Tuesday@545.0
SOUND: tick
SRC: Guardian, Reuters, CNBC (March); Reuters via stockanalysis.com (Dec 1)

### L98 · 549.4 s
> Analysts had expected a range of eighty-seven to ninety-seven dollars.
SEE: A band drawn on the chart from `$87` to `$97`; the price sits inside it.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: Analysts@549.6 eighty-seven@552.1 ninety-seven@553.0
SOUND: tick
SRC: FXStreet, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L99 · 554.0 s
> One reason is that other producers are pumping more oil, which offsets the shipping trouble.
SEE: Extra barrels flow in from the side of the chart, filling the gap left by the strait.
PROP: oil-barrel [CUSTOM ep007.oil-barrel], route [built]
TIMING: producers@556.3 pumping@557.2 offsets@558.8 shipping@559.7
SOUND: tick
SRC: FXStreet / Trading Economics, Dec 2, 2026

### L100 · 560.7 s
> Another is that some oil still gets out. In one October week, Kpler counted Middle East exports above pre-war levels.
SEE: A weekly bar for Middle East exports crosses a dashed `PRE-WAR` line.
PROP: stat-viz [built], tag [built]
TIMING: some@562.2 oil@562.6 October@565.1 Kpler@565.9 exports@567.6
SOUND: tick
SRC: Kpler via Wikipedia (week ending Oct 18; UNVERIFIED)
HEDGE: ACCORDING TO REPORTS

### L101 · 569.5 s
> So markets are betting the strait stays half open.
SEE: The strait's shutter stuck half open; a tag `MARKET BET: HALF OPEN`.
PROP: strait-map [CUSTOM ep007.strait-map], tag [built]
TIMING: markets@570.2 betting@571.1 strait@572.0 half@572.9
SOUND: tick

### L102 · 574.1 s
> That bet can change overnight. One named ship and one verified blast would move the price again.
SEE: A named ship plate and a verified-blast stamp drop onto the chart; the line jumps.
PROP: stock-chart [built], oil-barrel [CUSTOM ep007.oil-barrel]
TIMING: bet@574.7 overnight@575.9 verified@578.4 price@580.5
SOUND: impact

### L103 · 581.6 s
> Until then, five tankers is a claim.
SEE: The five tanker silhouettes, each with a `CLAIM` tag; one turns solid.
PROP: tanker [CUSTOM ep007.oil-tanker], tag [built]
TIMING: five@582.6 tankers@583.1 claim@584.3
SOUND: tick
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: CLAIMED

### L104 · 585.0 s
> The fires are a claim too. The price is real.
SEE: Two `CLAIM` tags over the fire icons; the price counter stays solid.
PROP: oil-barrel [CUSTOM ep007.oil-barrel], tag [built]
TIMING: fires@585.6 claim@586.8 price@588.1
SOUND: tick
SRC: Reuters via gCaptain; stockanalysis.com, Dec 2, 2026
HEDGE: CLAIMED

### L105 · 589.6 s
> Nobody outside Iran can say for sure how many mines are in the water.
SEE: The Gulf board dims to a single mine bobbing under the water line; `UNCONFIRMED` hangs over it.
PROP: sea-mine [CUSTOM ep007.sea-mine], tag [built]
TIMING: Nobody@589.8 Iran@590.6 mines@593.5 water@595.2
SRC: Reuters via gCaptain, Dec 2, 2026
HEDGE: UNCONFIRMED
