# EP 004: Shot list (v3, Investigative Cinema + motion toolbox)

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`). Times are from `src/data/ep004-timing.json` (Stage 2, Dec 3, the owner's v3 recording, 8:44); word @times are interpolated inside each line.
Look (DIRECTOR-NOTES 54): four-colour dossier backdrop rotated per chapter (navy, forest, plum, slate, see edit-sheet), crimson accent only, `captions: false` on every scene. Motion toolbox (55): strait map flyover + route draw-on, match cuts on the tanker/mine carry-overs, string/compare panels, kinetic numbers.
Motion: `motion: true` on every scene; a prop that carries across lines is a match cut (`matchFrom`, note 53); the supply chain (mine -> separation -> magnet -> motor) is one infinite-canvas board (note 55); maps fly in before routes draw.

## Chapter: 00 / ONE MISSING MAGNET  (mood: navy)

### L0 · 0.0 s
> In May 2025, one missing magnet stopped a Ford factory in Chicago for about a week.
SEE: Frame 0: a car factory line freezes mid-motion; a single small magnet slot on the conveyor glows empty; tag `MAY 2025 · CHICAGO`.
PROP: car-factory [CUSTOM ep004.car-factory], magnet [CUSTOM ep004.magnet], tag [built]
TIMING: May@0.4 magnet@2.0 Ford@3.2 Chicago@4.4
SOUND: impact, tick
SRC: CBS News; KBB (NYT); Fortune (May 2025)

### L1 · 7.0 s
> Not an engine. Not a chip. A magnet.
SEE: Match cut: the magnet slides out of the line and fills the frame; a thumb outline for scale.
PROP: magnet [CUSTOM ep004.magnet]
TIMING: engine@7.4 chip@8.0 magnet@8.3
SOUND: whoosh

### L2 · 9.2 s
> Ford's CEO said the hold-up was a Chinese export licence.
SEE: A licence form slides in beside the magnet and gets a grey `PENDING` stamp.
PROP: licence-form [CUSTOM ep004.licence-form], stamp [built]
TIMING: Ford's@9.2 Chinese@12.9 licence@13.9
SOUND: paper, stamp
SRC: CBS News; Farley interviews (2025)

### L3 · 15.0 s
> Now look at the calendar for January 2027.
SEE: Calendar flips to `JAN 2027`; two squares start to glow.
PROP: clock-calendar [built]
TIMING: calendar@16.5 January@17.2
SOUND: tick

### L4 · 18.6 s
> On January first, a Pentagon rule bars magnets made with Chinese-mined or Chinese-refined rare earths from American weapons.
SEE: The Pentagon draws on; a magnet on a jet's fin gets a crimson `JAN 1` tag.
PROP: pentagon [CUSTOM ep004.pentagon], magnet [CUSTOM ep004.magnet], tag [built]
TIMING: January@19.0 Pentagon@20.3 rare@24.2 magnets@21.6 weapons@25.9
SOUND: paper, tick
SRC: DFARS 252.225-7052; Federal Register 2024-11513

### L5 · 27.1 s
> Nine days later, China's pause on its toughest export controls is set to run out.
SEE: The calendar jumps nine squares to `JAN 10`; a paused licence form starts to tick.
PROP: clock-calendar [built], licence-form [CUSTOM ep004.licence-form]
TIMING: Nine@27.1 China's@27.9 export@29.3 controls@29.5
SOUND: tick, tick
SRC: MOFCOM via S&P Global, Nov 9, 2026

### L6 · 31.4 s
> So Washington turns away from the one supplier it can't yet replace, right as Beijing gets its hand back on the switch.
SEE: Split screen: a U.S. door closing on a supply route on the left, a Chinese hand hovering over a switch on the right.
PROP: split-compare [built], container-ship [CUSTOM ep004.container-ship]
TIMING: Washington@31.8 supplier@34.0 Beijing@36.5 switch@39.1
SOUND: whoosh

### L7 · 40.3 s
> And in between, Trump and Xi are expected in Miami for the G20 on December fourteenth.
SEE: Map pin on Miami; two portrait cards (Trump, Xi) slide in; tag `EXPECTED · DEC 14-15`.
PROP: map [built], card:photo [built], card:photo [built], tag [built]
TIMING: Trump@41.2 Xi@41.9 Miami@43.1 fourteenth@45.0
SOUND: tick
SRC: Wikipedia 2026 G20 Miami summit; Seoul Economic Daily, Nov 24, 2026
HEDGE: ACCORDING TO REPORTS

### L8 · 45.9 s
> What happens when America walks away from the supplier it still needs?
SEE: The empty magnet slot from L0 returns, now with a `?` inside it.
PROP: container-ship [CUSTOM ep004.container-ship], tag [built]
TIMING: America@46.9 walks@47.3 supplier@48.6
SOUND: tick

## Chapter: 01 / THE METAL  (mood: forest)

### L9 · 51.0 s
> Start with the magnet itself.
SEE: Match cut from the `?` slot: the magnet grows into a cut-away of a small electric motor.
PROP: magnet [CUSTOM ep004.magnet]
TIMING: magnet@51.9
SOUND: whoosh

### L10 · 53.3 s
> Inside an electric motor, a magnet spins inside a ring of copper coils.
SEE: The motor draws on: copper coils, the magnet rotor turning; an `ELECTRICITY IN` arrow.
PROP: ev-motor [CUSTOM ep004.ev-motor], magnet [CUSTOM ep004.magnet], arrow [built]
TIMING: electric@53.9 motor@54.3 magnet@54.9 copper@56.8 coils@57.2
SOUND: marker

### L11 · 58.1 s
> Electricity goes in. Movement comes out.
SEE: Current arrow in, rotation arrow out; the rotor speeds up.
PROP: ev-motor [CUSTOM ep004.ev-motor]
TIMING: Electricity@58.1 Movement@59.4
SOUND: tick

### L12 · 61.5 s
> The strongest of those magnets use rare earths, a family of seventeen elements.
SEE: A row of seventeen oxide jars fills in one by one, two highlighted crimson.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], magnet [CUSTOM ep004.magnet]
TIMING: magnets@62.9 rare@63.6 earths@64.0 seventeen@65.4 elements@65.7
SOUND: tick, tick
SRC: USGS; IEA

### L13 · 67.2 s
> Here's the catch. Most of these elements aren't rare at all.
SEE: A jar tag flips from `RARE?` to `COMMON IN THE CRUST`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], tag [built]
TIMING: catch@67.8 rare@69.6
SOUND: tick
SRC: USGS

### L14 · 71.1 s
> The hard part is separating them, because the elements behave almost exactly alike in chemistry.
SEE: Two nearly identical powders in two jars; a separation line wobbles between them.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], separation-plant [CUSTOM ep004.separation-plant]
TIMING: separating@72.6 elements@74.1 chemistry@76.3
SOUND: marker
SRC: USGS (general)

### L15 · 77.9 s
> Neodymium and praseodymium make the strongest permanent magnets we know how to build.
SEE: Nd and Pr jars pour into a magnet that snaps together with a pull-ring effect.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], magnet [CUSTOM ep004.magnet]
TIMING: Neodymium@77.9 praseodymium@78.6 magnets@80.3
SOUND: ping
SRC: USGS; IEA

### L16 · 82.9 s
> A pinch of dysprosium keeps them working when the motor gets hot.
SEE: A heat gauge climbs; a Dy jar adds a thin crimson rim to the magnet; it keeps spinning.
PROP: magnet [CUSTOM ep004.magnet], oxide-jars [CUSTOM ep004.oxide-jars], ev-motor [CUSTOM ep004.ev-motor]
TIMING: dysprosium@83.6 motor@85.0 hot@85.5
SOUND: tick
SRC: USGS; IEA

### L17 · 87.4 s
> One data review puts about one and a half kilos of these magnets in an average electric car.
SEE: An electric car silhouette; a magnet stack counter `≈ 1.5 KG (ONE REVIEW)`.
PROP: ev-motor [CUSTOM ep004.ev-motor], magnet [CUSTOM ep004.magnet], stat-viz [built]
TIMING: data@87.6 review@87.9 kilos@89.7 magnets@90.4 electric@91.4 car@91.7
SOUND: tick
SRC: Thunder Said Energy data review
HEDGE: ACCORDING TO REPORTS

### L18 · 92.6 s
> Wind turbines use these magnets by the tonne.
SEE: A direct-drive wind turbine draws on; its hub opens to a ring of magnets.
PROP: wind-turbine [CUSTOM ep004.wind-turbine], magnet [CUSTOM ep004.magnet]
TIMING: Wind@92.6 turbines@92.9 tonne@94.3
SOUND: whoosh
SRC: IEA (general)

### L19 · 95.5 s
> Then there's the number everyone quotes about fighter jets.
SEE: A fighter jet silhouette with a big floating `417 KG?` tag.
PROP: fighter-jet [CUSTOM ep004.fighter-jet], tag [built]
TIMING: number@96.3 fighter@97.4 jets@97.6
SOUND: tick

### L20 · 98.6 s
> Four hundred seventeen kilos of rare earths per F-35 fighter jet.
SEE: Counter slams `417 KG` over the jet.
PROP: fighter-jet [CUSTOM ep004.fighter-jet], magnet [CUSTOM ep004.magnet], stat-viz [built]
TIMING: Four@98.6 hundred@99.0 seventeen@99.3 rare@100.5 F-35@101.6
SOUND: slam
SRC: Adamas Intelligence; Rare Earth Exchanges

### L21 · 103.9 s
> Look closer, and that figure traces back to one 2012 Pentagon study that was never released.
SEE: The `417 KG` tag gets a string back to a grey folder stamped `NEVER RELEASED · 2012`.
PROP: pentagon [CUSTOM ep004.pentagon], stamp [built], string [built]
TIMING: figure@105.3 2012@107.2 Pentagon@107.5 study@107.9 released@109.3
SOUND: paper, stamp
SRC: Adamas Intelligence; Rare Earth Exchanges
HEDGE: UNCONFIRMED

### L22 · 110.3 s
> So the weapons part is real, but nobody outside the Pentagon can say exactly how much is in each jet.
SEE: The jet fades to an outline with a `?` where the number was.
PROP: fighter-jet [CUSTOM ep004.fighter-jet], tag [built]
TIMING: weapons@111.0 Pentagon@113.7 jet@116.8
SRC: Adamas Intelligence
HEDGE: UNCONFIRMED

## Chapter: 02 / THE GRIP  (mood: plum)

### L23 · 118.4 s
> To see why one missing magnet can stop a factory, follow the rare earths from the ground.
SEE: Infinite-canvas board opens: stations laid out left to right, MINE, SEPARATION, MAGNET, MOTOR; the camera starts at the mine.
PROP: rare-earth-mine [CUSTOM ep004.rare-earth-mine], magnet [CUSTOM ep004.magnet], car-factory [CUSTOM ep004.car-factory]
TIMING: missing@119.6 magnet@120.0 factory@121.2 rare@122.2 ground@123.5
SOUND: whoosh

### L24 · 124.8 s
> In 2024, China mined about sixty-one percent of the world's main rare earths.
SEE: At the MINE station a ring fills to `61% MINED (2024)`.
PROP: rare-earth-mine [CUSTOM ep004.rare-earth-mine], stat-viz [built]
TIMING: 2024@125.1 China@125.5 mined@125.9 sixty-one@126.7 rare@129.0
SOUND: tick
SRC: IEA via S&P Global

### L25 · 130.8 s
> But it did the processing for about ninety-one percent.
SEE: The camera pans to the SEPARATION station; a second ring fills to `91% PROCESSED`.
PROP: separation-plant [CUSTOM ep004.separation-plant], stat-viz [built]
TIMING: processing@132.2 ninety-one@133.3
SOUND: tick
SRC: IEA via S&P Global

### L26 · 135.2 s
> That gap is the whole story, because mining gives you rock, and processing gives you something a factory can use.
SEE: Split: a lump of ore on the left, a clean oxide jar on the right, `61%` vs `91%` above them.
PROP: split-compare [built], rare-earth-mine [CUSTOM ep004.rare-earth-mine]
TIMING: mining@137.5 rock@138.5 processing@139.2 factory@140.9
SOUND: tick

### L27 · 142.9 s
> Ore from Australia, Myanmar and California is shipped to separation plants with hundreds of mixing tanks in a row.
SEE: Map: three route lines from Australia, Myanmar and California converge on a separation plant with rows of tanks.
PROP: map [built], route [built], separation-plant [CUSTOM ep004.separation-plant]
TIMING: Ore@142.9 Australia@143.6 Myanmar@143.9 California@144.6 separation@146.0 tanks@148.0
SOUND: marker
SRC: USGS Mineral Commodity Summaries

### L28 · 150.2 s
> Most of those separation plants are in China, because for decades Western companies let that business go.
SEE: The separation plant gets a Chinese flag pin; behind it, faded Western plant outlines go dark.
PROP: separation-plant [CUSTOM ep004.separation-plant], flag [built]
TIMING: plants@151.6 China@152.7 Western@154.1 companies@154.4
SOUND: tick
SRC: General history (Mountain Pass separation closed 2002)

### L29 · 157.5 s
> Even America's own rare earth mine was part of it.
SEE: Match cut: the camera slides back along the board to the MINE station, labelled `MOUNTAIN PASS · CALIFORNIA`.
PROP: rare-earth-mine [CUSTOM ep004.rare-earth-mine]
TIMING: America's@157.7 rare@158.2 mine@158.7
SOUND: whoosh

### L30 · 160.6 s
> Mountain Pass in California shipped its concentrate to China until April 2025.
SEE: A container ship leaves the California coast on a dotted route to China; a date tag `UNTIL APR 17, 2025`.
PROP: rare-earth-mine [CUSTOM ep004.rare-earth-mine], container-ship [CUSTOM ep004.container-ship], map [built]
TIMING: Mountain@160.6 Pass@161.0 shipped@162.0 China@163.5 April@164.2
SOUND: whoosh
SRC: MP Materials Q1 2025 10-Q (SEC)

### L31 · 166.4 s
> For the heavy rare earths, one industry estimate puts China's share of separation near ninety-nine percent.
SEE: The separation ring for heavy elements fills almost completely: `≈ 99% (ONE ESTIMATE)`.
PROP: separation-plant [CUSTOM ep004.separation-plant], oxide-jars [CUSTOM ep004.oxide-jars], stat-viz [built]
TIMING: heavy@167.0 rare@167.3 estimate@168.6 separation@170.2 ninety-nine@170.8
SOUND: tick
SRC: Rare Earth Exchanges (industry estimate)
HEDGE: UNCONFIRMED

### L32 · 172.3 s
> There is one big alternative: Lynas, an Australian company with a plant in Kuantan, Malaysia.
SEE: A second separation plant draws on in Malaysia with a Lynas name tape; flag pins Australia and Malaysia.
PROP: separation-plant [CUSTOM ep004.separation-plant], flag [built], map [built]
TIMING: Lynas@174.2 Australian@175.0 plant@176.5 Kuantan@177.3 Malaysia@177.7
SOUND: paper
SRC: Lynas; Mining Technology

### L33 · 178.8 s
> In May 2025, it separated its first dysprosium outside China.
SEE: A single Dy jar fills at the Malaysian plant; tag `MAY 2025 · FIRST DY`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], separation-plant [CUSTOM ep004.separation-plant]
TIMING: May@179.2 dysprosium@181.5 China@182.3
SOUND: ping
SRC: Lynas; Malay Mail

### L34 · 183.8 s
> Think about the scale. Lynas made about eight tonnes of dysprosium and terbium in the first quarter of 2026.
SEE: Compare panel: left bar `LYNAS · ≈8 T · Q1 2026`.
PROP: compare [built], oxide-jars [CUSTOM ep004.oxide-jars]
TIMING: scale@184.9 Lynas@185.2 eight@186.2 tonnes@186.6 dysprosium@187.2 terbium@187.9
SOUND: tick
SRC: Fastmarkets

### L35 · 191.0 s
> China shipped about fourteen tonnes of those two to Japan alone, every month, back in 2024.
SEE: The right bar rises to `CHINA → JAPAN · ≈14 T / MONTH (2024)`; the Lynas bar looks tiny beside it.
PROP: compare [built], container-ship [CUSTOM ep004.container-ship]
TIMING: China@191.0 shipped@191.4 fourteen@192.1 tonnes@192.4 Japan@194.2 month@195.3
SOUND: slam
SRC: Fastmarkets

### L36 · 197.8 s
> So the grip isn't in the ground. It's in the separation plants between the mine and the magnet.
SEE: The camera pulls out over the whole board; the SEPARATION station glows crimson between MINE and MAGNET.
PROP: separation-plant [CUSTOM ep004.separation-plant], rare-earth-mine [CUSTOM ep004.rare-earth-mine], magnet [CUSTOM ep004.magnet]
TIMING: plants@200.9 mine@201.8 magnet@202.6
SOUND: tick

## Chapter: 03 / THE PAPERWORK  (mood: slate)

### L37 · 203.9 s
> In April 2025, Beijing showed what that grip can do, without closing a single mine.
SEE: Calendar `APR 2025`; the mine stays open, a licence form drops onto the separation plant.
PROP: clock-calendar [built], rare-earth-mine [CUSTOM ep004.rare-earth-mine]
TIMING: April@204.3 Beijing@205.0 mine@209.2
SOUND: paper

### L38 · 210.3 s
> It put licences on seven medium and heavy rare earths, and on the magnets made from them.
SEE: Seven jars each get a small licence tag; a magnet gets one too.
PROP: licence-form [CUSTOM ep004.licence-form], oxide-jars [CUSTOM ep004.oxide-jars], magnet [CUSTOM ep004.magnet]
TIMING: licences@211.0 seven@211.6 rare@212.8 magnets@214.3
SOUND: stamp, tick
SRC: CSIS; Bloomberg Law; AP

### L39 · 216.3 s
> Nothing was banned. Every shipment just needed a licence signed in Beijing.
SEE: A container ship waits at a dock behind a licence form with an empty signature line.
PROP: container-ship [CUSTOM ep004.container-ship], licence-form [CUSTOM ep004.licence-form]
TIMING: banned@217.0 shipment@217.7 licence@219.0 Beijing@220.0
SOUND: tick
SRC: CSIS

### L40 · 221.5 s
> Ford's CEO, Jim Farley, said the approvals came one at a time.
SEE: Jim Farley's real photo card; licence forms arrive one by one in a slow stack.
PROP: card:photo [built], licence-form [CUSTOM ep004.licence-form]
TIMING: Ford's@221.5 Farley@222.5 approvals@223.6
SOUND: paper
SRC: Mining.com; CBS News; Fortune

### L41 · 226.3 s
> He said Ford was living hand to mouth.
SEE: The stack of approved forms stays one deep; a tag `"HAND TO MOUTH"`.
PROP: card:photo [built], tag [built]
TIMING: Ford@226.7 hand@227.4 mouth@227.9
SOUND: tick
SRC: CBS News; Fortune

### L42 · 228.9 s
> Suzuki stopped production of its Swift in Japan from May twenty-sixth.
SEE: A second car factory line stops; tag `SUZUKI SWIFT · MAY 26, 2025`.
PROP: car-factory [CUSTOM ep004.car-factory], tag [built]
TIMING: Suzuki@228.9 production@229.6 Swift@230.7 Japan@231.4
SOUND: tick
SRC: Reuters (snippet)
HEDGE: ACCORDING TO REPORTS

### L43 · 233.6 s
> In June, Europe's car-parts suppliers said some of their production lines had shut.
SEE: Three small European factory icons go dark one after another.
PROP: car-factory [CUSTOM ep004.car-factory], flag [built]
TIMING: June@234.0 suppliers@235.0 production@236.8 lines@237.2
SOUND: tick
SRC: CLEPA statement, June 4, 2025

### L44 · 239.2 s
> Then, in October 2025, Beijing reached much further.
SEE: Calendar `OCT 2025`; the licence form grows larger than the board.
PROP: clock-calendar [built], tag [built]
TIMING: October@239.7 Beijing@240.3
SOUND: whoosh

### L45 · 241.8 s
> A new rule said foreign-made goods with just a tenth of one percent Chinese rare earth content need a licence.
SEE: A licence form stamped on a foreign product box with a tiny `0.1%` slice highlighted.
PROP: licence-form [CUSTOM ep004.licence-form], oxide-jars [CUSTOM ep004.oxide-jars], tag [built]
TIMING: rule@242.5 goods@243.7 tenth@245.2 percent@246.3 rare@247.0 licence@248.9
SOUND: stamp
SRC: Jones Day; Mayer Brown (law-firm reading)
HEDGE: ACCORDING TO REPORTS

### L46 · 249.7 s
> In theory, that could reach a car built in Germany.
SEE: A car factory with a German flag; a long thread from the 0.1% slice to it; tag `IN THEORY`.
PROP: car-factory [CUSTOM ep004.car-factory], flag [built], string [built]
TIMING: theory@250.1 car@252.0 Germany@253.2
SOUND: marker
SRC: scenario from the 0.1% rule

### L47 · 254.4 s
> The next day, President Trump threatened tariffs of a hundred percent, and U.S. stocks fell.
SEE: Stock chart drops; Trump photo card; tag `100% TARIFF THREAT`.
PROP: stock-chart [built], card:photo [built], tag [built]
TIMING: Trump@255.6 threatened@255.9 tariffs@256.2 stocks@258.4
SOUND: slam
SRC: Widely reported (S&P 500 about -2.7%, Oct 10, 2025)

### L48 · 259.8 s
> Beijing said the scope was limited and promised to speed up licences.
SEE: A Chinese statement card: `LIMITED SCOPE` and `FASTER LICENCES` tags.
PROP: document [built], licence-form [CUSTOM ep004.licence-form]
TIMING: Beijing@259.8 limited@261.2 licences@263.0
SOUND: paper
SRC: MOFCOM statement (Oct 2025)

### L49 · 263.9 s
> Washington called it economic coercion against every country.
SEE: A U.S. statement card: `COERCION` tag; the two cards face each other.
PROP: document [built], split-compare [built]
TIMING: Washington@263.9 coercion@265.5
SOUND: paper
SRC: Treasury remarks, Oct 15, 2025 (paraphrase)

### L50 · 268.0 s
> Twenty-one days later, in Busan, they made a deal.
SEE: Map pin Busan; two hands meet; calendar `OCT 30, 2025`.
PROP: map [built], clock-calendar [built]
TIMING: Twenty-one@268.0 Busan@269.2 deal@270.4
SOUND: paper
SRC: White House fact sheet; Al Jazeera

### L51 · 271.4 s
> China paused the October rules for a year, and Washington paused one of its own.
SEE: The big licence form shrinks behind a `PAUSED` tag; a U.S. rule card also gets `PAUSED`.
PROP: tag [built], stamp [built]
TIMING: China@271.4 October@272.2 rules@272.5 Washington@273.8
SOUND: stamp
SRC: White House fact sheet

### L52 · 276.4 s
> In November 2026, Beijing pushed that pause to January tenth. That's the date now on the calendar.
SEE: Calendar flips to `JAN 10, 2027`, circled in crimson.
PROP: clock-calendar [built], tag [built]
TIMING: November@276.7 Beijing@277.5 January@279.4 tenth@279.7 calendar@282.4
SOUND: tick
SRC: S&P Global, Nov 9, 2026

## Chapter: 04 / WHO GETS SQUEEZED  (mood: navy)

### L53 · 283.7 s
> But a licence system has another power. It can choose who gets squeezed.
SEE: One licence form splits into several, each pointing to a different flag.
PROP: licence-form [CUSTOM ep004.licence-form], flag [built]
TIMING: licence@284.4 squeezed@287.8
SOUND: whoosh

### L54 · 288.9 s
> Ten months after Busan, CSIS looked at China's exports of the controlled rare earth goods.
SEE: A CSIS data panel slides in with a bar chart frame.
PROP: stat-viz [built], document [built], oxide-jars [CUSTOM ep004.oxide-jars]
TIMING: Busan@289.9 CSIS@290.2 exports@291.5 rare@292.8
SOUND: paper
SRC: CSIS "One Year After Busan"

### L55 · 294.4 s
> Overall, they were down just two and a half percent.
SEE: Total bar barely shrinks: `-2.5%`.
PROP: stat-viz [built]
TIMING: Overall@294.4 two@295.5 half@296.2 percent@296.4
SOUND: tick
SRC: CSIS

### L56 · 297.4 s
> Shipments to the U.S. and Japan, added together, were down fifty-eight percent.
SEE: A second bar labelled `US + JAPAN` drops hard to `-58%`.
PROP: compare [built], container-ship [CUSTOM ep004.container-ship]
TIMING: Shipments@297.4 Japan@299.3 fifty-eight@301.2
SOUND: slam
SRC: CSIS

### L57 · 302.7 s
> Split those two, and nearly all of the drop was Japan.
SEE: The US+JAPAN bar splits into two: the Japan bar collapses, the U.S. bar stays.
PROP: compare [built], flag [built], flag [built]
TIMING: Split@302.7 Japan@305.5 drop@305.0
SOUND: whoosh
SRC: CSIS; our calculation
HEDGE: ACCORDING TO REPORTS

### L58 · 306.6 s
> Japan fell from about a thousand tonnes to about three hundred twenty-six.
SEE: Japan bar: `1,015 T → 326 T`.
PROP: compare [built]
TIMING: Japan@306.6 thousand@308.2 tonnes@308.5 three@309.5
SOUND: tick
SRC: CSIS tonnages

### L59 · 311.0 s
> America stayed about flat.
SEE: U.S. bar: `≈173 T → ≈174 T`; tag `CSIS DATA · OUR CALCULATION`.
PROP: compare [built], tag [built]
TIMING: America@311.0 flat@311.9
SOUND: tick
SRC: CSIS data; our calculation

### L60 · 313.0 s
> Why Japan? Look at the timing.
SEE: A timeline ribbon opens with a pin on `JAN 6, 2026`.
PROP: timeline [built]
TIMING: Japan@313.4 timing@314.9
SOUND: tick

### L61 · 316.0 s
> On January sixth, 2026, China banned dual-use exports to Japanese military users, after Prime Minister Takaichi's remarks on Taiwan.
SEE: Sanae Takaichi's real photo card; a licence form stamped `MILITARY END USE · BANNED`; Taiwan pin on the map.
PROP: card:photo [built], stamp [built], map [built]
TIMING: January@316.4 China@317.7 banned@318.1 exports@319.0 Japanese@319.9 Takaichi@322.4 Taiwan@323.7
SOUND: stamp
SRC: Al Jazeera, Jan 7, 2026; Caixin; Korea Times

### L62 · 324.8 s
> In the first half of that year, Japan's dysprosium imports fell eighty-two percent.
SEE: A Dy jar on a Japan flag drains to `-82% (H1 2026)`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], stat-viz [built]
TIMING: Japan's@327.2 dysprosium@327.6 eighty-two@328.6
SOUND: tick
SRC: TrendForce, Aug 17, 2026

### L63 · 330.2 s
> Japan had seen this before. In 2010, during an islands dispute, its rare earth shipments reportedly stalled.
SEE: Timeline jumps back to `2010`; a container ship stalls at a dock; tag `REPORTEDLY`.
PROP: timeline [built], container-ship [CUSTOM ep004.container-ship], oxide-jars [CUSTOM ep004.oxide-jars]
TIMING: 2010@332.3 rare@334.5 shipments@335.2 reportedly@335.5
SOUND: tick
SRC: CSIS; Kitco
HEDGE: ACCORDING TO REPORTS

### L64 · 336.6 s
> That's why Japan helped fund Lynas.
SEE: A string from the Japan flag to the Lynas plant in Malaysia.
PROP: string [built], separation-plant [CUSTOM ep004.separation-plant]
TIMING: Japan@337.2 Lynas@338.1
SOUND: marker
SRC: Lynas; JOGMEC and Sojitz (2011)

### L65 · 339.2 s
> Beijing says these are normal controls on military use and national security.
SEE: Statement card: `MILITARY END USE · NATIONAL SECURITY`.
PROP: document [built], tag [built]
TIMING: Beijing@339.2 controls@340.7 security@342.5
SOUND: paper
SRC: MOFCOM statement

### L66 · 343.3 s
> Tokyo called the January ban unacceptable.
SEE: Statement card on the other side: `"UNACCEPTABLE"`.
PROP: document [built], split-compare [built]
TIMING: Tokyo@343.3 January@344.5 unacceptable@345.3
SOUND: paper
SRC: Al Jazeera; Malay Mail

### L67 · 346.2 s
> And one trade monitor found that, overall, China kept its side of the Busan deal.
SEE: A third card: `GLOBAL TRADE ALERT: KEPT ITS WORD (OVERALL)`.
PROP: document [built], tag [built]
TIMING: trade@346.8 monitor@347.0 China@348.1 Busan@349.8
SOUND: tick
SRC: Global Trade Alert

### L68 · 350.9 s
> So the switch works both ways. It can stay on for some countries and go dim for others.
SEE: The flags on the board: one dimmed (Japan), others lit; a single switch in the centre.
PROP: flag [built], flag [built], tag [built]
TIMING: switch@351.6 countries@355.0
SOUND: tick

## Chapter: 05 / AMERICA'S DEADLINE  (mood: forest)

### L69 · 357.6 s
> Now go back to Washington, and the other date on the calendar.
SEE: Match cut: the `JAN 10` square slides left to reveal `JAN 1`; the Pentagon draws on behind it.
PROP: clock-calendar [built], tag [built]
TIMING: Washington@358.9 calendar@361.0
SOUND: whoosh

### L70 · 362.2 s
> From January first, defense contractors can't deliver these magnets if the rare earths in them were mined, refined or separated in China.
SEE: A magnet on a conveyor into the Pentagon hits a gate; three stamps on it: `MINED`, `REFINED`, `SEPARATED` with a crimson China tag.
PROP: pentagon [CUSTOM ep004.pentagon], magnet [CUSTOM ep004.magnet], stamp [built]
TIMING: January@362.6 defense@363.3 contractors@363.7 magnets@365.1 rare@366.2 mined@367.9 refined@368.3 China@369.7
SOUND: stamp
SRC: DFARS 252.225-7052; Federal Register 2024-11513

### L71 · 370.7 s
> The same goes for Russia, Iran and North Korea.
SEE: Three more flags join the gate list.
PROP: flag [built], flag [built], flag [built]
TIMING: Russia@371.9 Iran@372.2 Korea@373.1
SOUND: tick
SRC: DFARS 252.225-7052

### L72 · 374.3 s
> Congress set that date back in 2021. It hasn't moved.
SEE: Timeline: `2021 · SET` to `2027 · DUE`; a straight line with no detour.
PROP: timeline [built], building:capitol [built]
TIMING: Congress@374.3 2021@376.3
SOUND: tick
SRC: FY2021 NDAA, 10 U.S.C. 4872

### L73 · 378.8 s
> Defense contractors have reportedly lobbied for another delay. As of mid-November, there was no blanket extension.
SEE: Defense contractor silhouettes pass a letter to the Pentagon; the reply stamp reads `NO BLANKET EXTENSION · NOV 18`.
PROP: pentagon [CUSTOM ep004.pentagon], document [built], stamp [built]
TIMING: Defense@378.8 contractors@379.2 reportedly@380.0 lobbied@380.4 delay@381.5 November@382.7 extension@384.6
SOUND: stamp
SRC: Adamas; Rare Earth Exchanges; Meridian (trade press)
HEDGE: ACCORDING TO REPORTS

### L74 · 386.0 s
> So what's Washington's plan? It's betting on one company.
SEE: The board pans to a single company card: `MP MATERIALS`.
PROP: tag [built], card [built]
TIMING: Washington@386.8 plan@387.2 company@389.1
SOUND: tick

### L75 · 390.1 s
> In July 2025, the Pentagon bought four hundred million dollars of preferred stock in MP Materials.
SEE: A money stack flows from the Pentagon to MP; tag `$400M · JULY 2025`.
PROP: pentagon [CUSTOM ep004.pentagon], money-flow [built], tag [built]
TIMING: July@390.5 Pentagon@391.6 four@392.4 hundred@392.8 million@393.1 MP@395.4
SOUND: ping
SRC: MP release; Nasdaq

### L76 · 396.6 s
> MP runs the Mountain Pass mine in California.
SEE: Match cut back to the MINE station: `MOUNTAIN PASS`, now lit up.
PROP: rare-earth-mine [CUSTOM ep004.rare-earth-mine]
TIMING: MP@396.6 Mountain@397.4 Pass@397.7 mine@398.0 California@398.5
SOUND: whoosh
SRC: MP Materials 10-Q

### L77 · 400.1 s
> The deal also guarantees MP a floor price for neodymium and praseodymium: a hundred ten dollars a kilo, for ten years.
SEE: A price gauge with a crimson floor line at `$110/KG · 10 YEARS`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], stat-viz [built]
TIMING: floor@401.5 neodymium@402.2 praseodymium@402.6 hundred@403.1 ten@403.3
SOUND: tick
SRC: MP release; Columbia CGEP

### L78 · 405.6 s
> That matters because, according to one analysis, the Chinese price was under sixty dollars at the time.
SEE: Split gauge: `$110 FLOOR` vs `CHINA < $60 (ONE ANALYSIS)`.
PROP: split-compare [built], stat-viz [built]
TIMING: matters@406.1 analysis@408.5 Chinese@409.5 price@410.0 sixty@411.5
SOUND: tick
SRC: Columbia CGEP
HEDGE: ACCORDING TO REPORTS

### L79 · 414.6 s
> In other words, Washington is paying almost double so that it never has to ask Beijing again.
SEE: The gap between the two gauges fills crimson; tag `THE PRICE OF INDEPENDENCE`.
PROP: split-compare [built], tag [built]
TIMING: Washington@415.4 paying@416.0 double@416.5 Beijing@418.7
SOUND: tick
SRC: Analysis from the MP deal terms

### L80 · 420.2 s
> MP's big new magnet plant is meant to start up in 2028, at about ten thousand tonnes a year.
SEE: A magnet factory outline with a `2028` scaffold and a counter `≈10,000 T/YR (PLANNED)`.
PROP: magnet [CUSTOM ep004.magnet], tag [built]
TIMING: MP@420.2 magnet@421.0 plant@421.3 2028@423.2 ten@424.0 thousand@424.3
SOUND: tick
SRC: MP Materials projection (Columbia; Nasdaq)
HEDGE: CLAIMED

### L81 · 426.0 s
> That's a year after the Pentagon's deadline.
SEE: Timeline: `JAN 1, 2027` deadline pin, then `2028` plant pin one notch later.
PROP: timeline [built], pentagon [CUSTOM ep004.pentagon]
TIMING: year@426.6 Pentagon@427.4 deadline@427.7
SOUND: tick

### L82 · 428.8 s
> And this December, Energy Fuels says its mill in Utah is pausing rare earth processing to run uranium instead.
SEE: A mill in Utah switches its sign from `RARE EARTHS` to `URANIUM`; tag `DECEMBER (COMPANY RELEASE)`.
PROP: separation-plant [CUSTOM ep004.separation-plant], oxide-jars [CUSTOM ep004.oxide-jars], tag [built]
TIMING: December@429.5 Energy@429.8 Fuels@430.1 Utah@431.7 rare@432.7 processing@433.3 uranium@434.3
SOUND: tick
SRC: Oilprice.com, Nov 28, 2026 (company release)
HEDGE: CLAIMED

### L83 · 436.0 s
> Meanwhile, the metals cost more outside China.
SEE: A price board lights up beside the separation plant.
PROP: stat-viz [built]
TIMING: metals@436.8 cost@437.2 China@438.5
SOUND: tick

### L84 · 439.7 s
> Platts priced dysprosium oxide at four thousand one hundred dollars a kilo, delivered in North America, on October thirtieth.
SEE: Dy oxide jar with a price tag `$4,100/KG · CIF N. AMERICA · OCT 30`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], stat-viz [built]
TIMING: Platts@439.7 dysprosium@440.4 oxide@440.7 four@441.3 thousand@441.6
SOUND: ping
SRC: S&P Global Platts via S&P Global, Nov 9, 2026

### L85 · 446.6 s
> In Europe, buyers paid about sixteen times the price inside China.
SEE: Compare bars: `EUROPE` towering over `CHINA`, `≈16x`.
PROP: compare [built]
TIMING: Europe@446.9 sixteen@448.3 price@449.4 China@450.1
SOUND: slam
SRC: Benchmark Q3 2026 price review

### L86 · 451.5 s
> That's the bill for building a second supply chain.
SEE: The towering bar turns into an invoice slip labelled `SECOND SUPPLY CHAIN`.
PROP: tag [built], stat-viz [built]
TIMING: bill@452.0 supply@453.2 chain@453.5
SOUND: paper

## Chapter: 06 / NINE DAYS  (mood: plum)

### L87 · 455.0 s
> So here are the nine days.
SEE: The calendar from chapter 0 returns: `JAN 1` and `JAN 10`, nine squares between them.
PROP: clock-calendar [built]
TIMING: nine@456.2 days@456.4
SOUND: tick

### L88 · 457.3 s
> First comes Miami, on December fourteenth and fifteenth, where Trump and Xi are both expected.
SEE: Map pin on Miami; Trump and Xi photo cards; tag `EXPECTED`.
PROP: map [built], card:photo [built], card:photo [built], tag [built]
TIMING: Miami@458.0 December@458.8 Trump@460.6 Xi@461.4
SOUND: tick
SRC: Wikipedia 2026 G20 Miami summit; SAN
HEDGE: ACCORDING TO REPORTS

### L89 · 463.9 s
> There's one hint already. On November twenty-fourth, China extended a separate pause, on gallium, germanium and antimony, to January twenty-seventh.
SEE: Three oxide jars labelled Ga, Ge, Sb get a `PAUSED · JAN 27` tag.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], tag [built]
TIMING: hint@464.8 November@466.2 China@467.1 gallium@470.0 January@472.3
SOUND: tick
SRC: CASRAI; Seoul Economic Daily; metalscost

### L90 · 474.2 s
> If Beijing extends the rare earth pause too, January tenth comes and goes quietly.
SEE: The `JAN 10` square fades to grey; the licence form stays folded.
PROP: clock-calendar [built], oxide-jars [CUSTOM ep004.oxide-jars]
TIMING: Beijing@474.6 extends@474.9 rare@475.6 January@476.9
SOUND: tick
SRC: Scenario

### L91 · 479.7 s
> If it doesn't, the October licence rules come back.
SEE: The big October licence form unfolds again across the board.
PROP: licence-form [CUSTOM ep004.licence-form]
TIMING: October@481.0 rules@481.7
SOUND: stamp
SRC: Law-firm reading of the 0.1% rule

### L92 · 483.6 s
> Then a car factory in Germany, Japan or the U.S. could need Chinese paperwork for one magnet in one motor.
SEE: Three car factory icons; a thread from each to a single licence form; one magnet in one motor.
PROP: car-factory [CUSTOM ep004.car-factory], licence-form [CUSTOM ep004.licence-form], magnet [CUSTOM ep004.magnet], ev-motor [CUSTOM ep004.ev-motor]
TIMING: car@484.2 factory@484.6 Germany@485.2 paperwork@487.9 magnet@488.9 motor@489.8
SOUND: marker
SRC: Scenario from the 0.1% rule ("could")

### L93 · 491.0 s
> Dysprosium prices would likely jump again.
SEE: The Dy price gauge needle swings up; tag `LIKELY (ANALYSTS)`.
PROP: oxide-jars [CUSTOM ep004.oxide-jars], stat-viz [built]
TIMING: Dysprosium@491.0 prices@491.3
SOUND: tick
SRC: Analyst expectation
HEDGE: UNCONFIRMED

### L94 · 493.9 s
> Beijing would say it's doing what Washington already does with chips, using export controls as a normal security tool.
SEE: Split: Chinese licence form for magnets vs a U.S. export control form for chips.
PROP: split-compare [built], licence-form [CUSTOM ep004.licence-form]
TIMING: Beijing@493.9 Washington@495.7 chips@497.0 export@497.6 controls@497.9
SOUND: paper
SRC: MOFCOM statements (Oct 2025; June 2026)

### L95 · 500.9 s
> And on January first, the Pentagon's rule starts either way.
SEE: The `JAN 1` square lights crimson no matter what happens to `JAN 10`.
PROP: pentagon [CUSTOM ep004.pentagon], clock-calendar [built]
TIMING: January@501.6 Pentagon@502.6 rule@503.0
SOUND: tick
SRC: DFARS 252.225-7052

### L96 · 505.2 s
> Which brings us back to that car factory in Chicago, and one missing magnet.
SEE: Match cut back to the opening shot: the car factory line, the empty magnet slot.
PROP: car-factory [CUSTOM ep004.car-factory], magnet [CUSTOM ep004.magnet]
TIMING: Chicago@507.8 missing@508.7 magnet@509.0
SOUND: whoosh

### L97 · 510.3 s
> America is building its own magnet supply. The question is whether it's ready before the switch moves again.
SEE: The magnet slot slowly fills with a U.S.-made magnet, then stops half way; tag `READY?`.
PROP: magnet [CUSTOM ep004.magnet], tag [built]
TIMING: America@510.3 supply@513.0 switch@517.1
SOUND: tick

### L98 · 519.2 s
> Nobody can say for sure yet. Nine days in January will tell us.
SEE: The two calendar squares glow side by side; the board dims.
PROP: clock-calendar [built], tag [built]
TIMING: Nobody@519.2 Nine@520.9 January@521.7
