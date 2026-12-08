# EP 006: Shot list

Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`). Line times are exact from `src/data/ep006-timing.json` (Stage 2, Dec 2); word @times are interpolated inside each line.
Look: 2D dossier on the dark grid (`backdrop: 'dossier'`), graded Pixabay loops only on key openings and place beats (`<= 20%` of runtime), real free-licence photos for every named person (`R-REALPIC`: Warren Buffett, Greg Abel, Tim Cook, Benjamin Graham, Charlie Munger, Howard Buffett; the GEICO executive and the mill president are not named, so silhouettes), no logos or trademarked packaging drawn (generic bottles, shoe box, candy box), no burnt-in bottom captions (rule 48), never static over 5 s, SFX 18-24 dB under voice, zero risers.
Tone: an obituary week. Calm, no celebration or mockery; the balance chapter (05) is mandatory.

## Chapter: 00 / THE LAST STATEMENT

### L0 · 0.0 s
> Warren Buffett is dead, and the company that made him a legend started as the dumbest stock he'd ever bought.
SEE: Frame 0: Warren Buffett's real photo (B&W) with crimson `1930-2026` tag; beside him an engraved Berkshire share certificate stamped `"DUMBEST STOCK"` slams in.
PROP: card:photo [built], stock-certificate [CUSTOM ep006.stock-certificate], stamp [built], tag [built]
TIMING: Buffett@0.3 dead@0.9 company@1.9 dumbest@4.7 stock@5.0
SOUND: impact, paper
SRC: Berkshire release, Business Wire, Dec 1, 2026; Buffett on CNBC, Oct 2010

### L1 · 7.4 s
> So how does a grudge over one textile mill become a company worth more than a trillion dollars?
SEE: On-screen question `GRUDGE -> $1.2 TRILLION?`: a small brick mill on the left, a stack-chart tower rising to `$1.2T` on the right.
PROP: textile-mill [CUSTOM ep006.textile-mill], stock-chart [built], split-compare [partial]
TIMING: grudge@8.7 mill@10.0 trillion@12.4
SOUND: whoosh, tick

### L2 · 14.3 s
> On Tuesday, December first, Berkshire Hathaway sent out a short statement from Omaha.
SEE: Dossier calendar flips to `TUE DEC 1, 2026`; Omaha pin pulses; the Berkshire press release slides out of a fax-style tray, 90% redacted.
PROP: clock-calendar [built], map [built], press-statement [CUSTOM ep006.press-statement]
TIMING: Tuesday@14.6 December@14.9 Berkshire@15.5 statement@17.4 Omaha@18.0
SOUND: paper, tick
SRC: Berkshire Hathaway press release, Business Wire, Dec 1, 2026

### L3 · 19.3 s
> Warren Buffett had died peacefully. He was ninety-six.
SEE: Highlighter sweeps the release: `DIED PEACEFULLY` and `AGE 96`; Buffett photo card desaturates to grey.
PROP: press-statement [CUSTOM ep006.press-statement], card:photo [built]
TIMING: died@20.2 ninety-six@21.5
SOUND: paper
SRC: Business Wire, Dec 1, 2026

### L4 · 22.9 s
> No cause of death.
SEE: The release's `CAUSE` field stays blank; a small grey stamp `NOT GIVEN` lands beside it.
PROP: press-statement [CUSTOM ep006.press-statement], stamp [built]
TIMING: cause@23.0 death@23.2
SOUND: tick
SRC: Business Wire, Dec 1, 2026

### L5 · 24.5 s
> Within hours, tributes poured in from CEO Greg Abel and Apple's Tim Cook.
SEE: Two real photo cards pin to the board: Greg Abel (`GREG ABEL · CEO, BERKSHIRE`) and Tim Cook (`TIM COOK · CEO, APPLE`); quote tags flutter in under each.
PROP: card:photo [built], card:photo [built], tag [built]
TIMING: hours@24.8 Greg@26.8 Abel@27.1 Tim@28.1 Cook@28.5
SOUND: paper, tick
SRC: Yahoo Finance live blog, Dec 1-2, 2026

### L6 · 29.7 s
> That evening the company was worth about one point two trillion dollars.
SEE: Market-value counter climbs to `$1.2 TRILLION` above a Berkshire stock-chart line.
PROP: stock-chart [built], stat-viz [built]
TIMING: evening@30.1 company@30.7 trillion@32.9
SOUND: tick
SRC: technology.org, Dec 2, 2026

### L7 · 34.5 s
> His own shares? Reportedly over a hundred fifty billion.
SEE: Buffett's share certificate stack grows to a `$150B+` label; small `ACCORDING TO REPORTS` tag.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], stat-viz [built], tag [built]
TIMING: shares@35.1 reportedly@35.5 hundred@36.5 fifty@36.8 billion@37.1
SOUND: paper
SRC: technology.org, Dec 2, 2026
HEDGE: ACCORDING TO REPORTS

### L8 · 38.9 s
> And none of it goes to the charity that once expected most of it.
SEE: A charity pledge letter is pulled back from an outstretched hand; the stream of shares toward it stops.
PROP: pledge-letter [CUSTOM ep006.pledge-letter]
TIMING: none@39.1 charity@40.1 expected@40.7
SOUND: paper
SRC: Buffett statement to WSJ, June 28, 2024

### L9 · 42.4 s
> So who gets it instead?
SEE: Binary on-screen question `WHO GETS IT?`: three blank name cards face down under a crimson question mark.
PROP: trust-deed [CUSTOM ep006.trust-deed], tag [built]
TIMING: who@42.6 instead@43.1
SOUND: tick

### L10 · 44.6 s
> To see how he piled up all that, you've got to start with six bottles of Coke.
SEE: Camera pulls back from the `$150B+` counter and lands on six glass Coke bottles in a carton (generic bottles, no logo).
PROP: coke-bottles [CUSTOM ep006.coke-bottles], stat-viz [built]
TIMING: piled@45.4 bottles@47.5 Coke@47.9
SOUND: whoosh

## Chapter: 01 / THE BOY WITH THE BOTTLES

### L11 · 49.4 s
> Omaha, Nebraska, in the 1930s.
SEE: Graded Pixabay loop: 1930s prairie town (black/crimson wash); map pin `OMAHA, NEBRASKA` and timeline ribbon `1930s`.
PROP: map [built], timeline [built]
TIMING: Omaha@49.4 Nebraska@49.8 1930s@51.2
SOUND: whoosh

### L12 · 52.6 s
> A boy buys a six-pack of Coke at his grandfather's grocery store for a quarter.
SEE: A boy figure at a grocery counter; a quarter coin slides across, six-pack of bottles lifts off the shelf.
PROP: person [built], coke-bottles [CUSTOM ep006.coke-bottles]
TIMING: boy@52.8 six-pack@53.6 grocery@55.1 quarter@56.0
SOUND: tick, paper

### L13 · 57.7 s
> He walks the neighborhood and sells each bottle for a nickel.
SEE: Boy walks past drawn porches; at each one a bottle leaves the carton and a nickel drops into a jar.
PROP: coke-bottles [CUSTOM ep006.coke-bottles], person [built]
TIMING: neighborhood@58.3 bottle@59.2 nickel@59.9
SOUND: tick

### L14 · 61.2 s
> Five cents profit a pack.
SEE: Split ledger: `COST 25¢ / SALES 30¢ = 5¢ PROFIT` per pack.
PROP: split-compare [partial], stat-viz [built]
TIMING: Five@61.2 cents@61.5 profit@61.7
SOUND: tick

### L15 · 63.6 s
> At eleven, he buys his first stock.
SEE: Timeline `1942 · AGE 11`; an engraved share certificate prints on.
PROP: timeline [built], stock-certificate [CUSTOM ep006.stock-certificate]
TIMING: eleven@63.8 first@64.6 stock@64.8
SOUND: paper

### L16 · 66.3 s
> Three shares of Cities Service Preferred, at thirty-eight dollars each.
SEE: Three certificates fan out: `CITIES SERVICE PREFERRED · 3 SHARES · $38`.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], tag [built]
TIMING: Three@66.3 shares@66.7 Cities@67.3 Service@67.6 thirty-eight@68.7
SOUND: paper, tick
SRC: Fool, Sep 2013; Benzinga, Apr 2022

### L17 · 71.2 s
> The price falls to about twenty-seven.
SEE: Stock-chart line dips to `$27`; the certificates tremble.
PROP: stock-chart [built]
TIMING: price@71.5 falls@71.7 twenty-seven@72.6
SOUND: tick

### L18 · 74.3 s
> He waits. When it's back to about forty, he sells.
SEE: Line recovers to `$40`; a `SOLD` stamp lands on the certificates.
PROP: stock-chart [built], stamp [built]
TIMING: waits@74.5 forty@76.2 sells@76.7
SOUND: slam

### L19 · 78.4 s
> Then it keeps climbing, to around two hundred dollars a share.
SEE: Chart keeps climbing past the SOLD mark to `~$200`; gap shaded crimson.
PROP: stock-chart [built], tag [built]
TIMING: climbing@79.2 two@80.0 hundred@80.2 share@81.0
SOUND: tick
SRC: Fool, Sep 2013 (exit price varies by source)

### L20 · 82.9 s
> He'd sold too early. He won't forget it.
SEE: Crimson gap labelled `TOO EARLY` holds; slow push in.
PROP: stock-chart [built], tag [built]
TIMING: sold@83.1 early@83.6 forget@84.3

### L21 · 86.8 s
> In 1942 his father wins a seat in Congress, and the family moves to Washington.
SEE: Map route Omaha -> Washington; small Capitol building and a man silhouette (`HIS FATHER · CONGRESS 1942`).
PROP: map [built], building:capitol [built], person [built]
TIMING: 1942@87.1 father@87.6 Congress@89.0 Washington@90.7
SOUND: whoosh

### L22 · 92.4 s
> He hates it there. So he throws himself into newspapers.
SEE: Boy figure at a window, then a stack of newspapers thumps down in front of him.
PROP: person [built], paper-route [CUSTOM ep006.paper-route]
TIMING: hates@92.4 newspapers@92.8
SOUND: paper

### L23 · 93.7 s
> He's soon running delivery routes for the Washington Post, hundreds of papers before school.
SEE: Bicycle with a canvas bag rides a dotted pre-dawn route; papers arc onto porches, counter `HUNDREDS`.
PROP: paper-route [CUSTOM ep006.paper-route]
TIMING: delivery@94.8 routes@95.1 Washington@96.2 Post@96.5 papers@97.6 school@98.3
SOUND: whoosh, paper

### L24 · 99.7 s
> At thirteen, he files taxes.
SEE: A plain tax form (no real form text) types on with `AGE 13`.
PROP: tax-form [CUSTOM ep006.tax-form]
TIMING: thirteen@99.9 taxes@100.6
SOUND: tick

### L25 · 102.3 s
> The story goes that he deducts his bicycle as a business expense.
SEE: A bicycle line item writes itself on the form: `BICYCLE · BUSINESS EXPENSE`; tag `THE STORY GOES`.
PROP: tax-form [CUSTOM ep006.tax-form], paper-route [CUSTOM ep006.paper-route], tag [built]
TIMING: deducts@104.5 bicycle@105.4 business@106.8 expense@107.2
SOUND: paper
SRC: The Snowball (Schroeder, 2008), widely reported

### L26 · 109.4 s
> In high school, he and a friend buy a used pinball machine. Twenty-five dollars.
SEE: A used pinball machine draws on; price tag `$25`; two boy figures.
PROP: pinball [CUSTOM ep006.pinball], person [built], tag [built]
TIMING: high@109.6 school@109.8 friend@110.5 pinball@111.2 Twenty-five@111.5
SOUND: tick
SRC: Wikipedia (citing biographies)

### L27 · 112.9 s
> They put it in a barbershop and split the coins with the barber.
SEE: Barbershop pole and chair; coins drop from the pinball slot and split into two piles.
PROP: pinball [CUSTOM ep006.pinball]
TIMING: barbershop@114.3 coins@115.5 barber@114.3
SOUND: tick, paper

### L28 · 118.0 s
> Soon there's a machine in another shop. Then another.
SEE: Second, then third pinball machine pops in other shop fronts along a street.
PROP: pinball [CUSTOM ep006.pinball]
TIMING: machine@118.8 shop@119.6 another@119.3
SOUND: tick

### L29 · 121.9 s
> By the time he finishes college, he's saved about ninety-eight hundred dollars.
SEE: Savings counter climbs to `$9,800`; graduation cap tag.
PROP: stat-viz [built], tag [built]
TIMING: college@123.3 ninety-eight@124.4 hundred@124.7 dollars@124.9
SOUND: tick
SRC: Wikipedia

### L30 · 126.8 s
> Then a top business school turns him down.
SEE: A rejection letter slides in; `REJECTED` stamp slams.
PROP: document [built], stamp [built]
TIMING: school@127.7 turns@127.9 down@128.3
SOUND: slam

### L31 · 130.4 s
> That rejection changes everything.
SEE: Hold on the stamp; slow push, dossier grid breathes.
PROP: stamp [built], tag [built]
TIMING: rejection@130.7 changes@131.0

## Chapter: 02 / THE TEACHER IN NEW YORK

### L32 · 133.0 s
> In 1950, Harvard Business School rejects him after a short interview.
SEE: Timeline `1950`; Harvard building card with the rejection letter pinned to it; a short clock sweep for the interview.
PROP: timeline [built], map [built], document [built], clock-calendar [built]
TIMING: 1950@133.4 Harvard@133.8 Business@134.1 School@134.4 interview@136.4
SOUND: paper
SRC: Wikipedia; biographies

### L33 · 137.9 s
> So he picks up a book instead. The Intelligent Investor, by Benjamin Graham.
SEE: A plain book (generic cover `THE INTELLIGENT INVESTOR`) opens; Benjamin Graham's real photo card pins beside it.
PROP: investor-book [CUSTOM ep006.investor-book], card:photo [built]
TIMING: book@139.6 Intelligent@140.6 Investor@141.0 Benjamin@141.7 Graham@142.0
SOUND: paper
SRC: Wikimedia Commons (Graham portrait)

### L34 · 143.6 s
> Graham teaches at Columbia. Buffett enrolls.
SEE: Map pin `COLUMBIA · NEW YORK`; red string from Graham's card to a small student figure.
PROP: map [built], string [built], person [built]
TIMING: Graham@143.6 Columbia@144.8 Buffett@145.2
SOUND: whoosh

### L35 · 147.5 s
> Graham's idea is simple. Buy a business for far less than it's worth.
SEE: Split card: `PRICE $` small bar vs `VALUE $$$` tall bar.
PROP: split-compare [partial], stat-viz [built]
TIMING: idea@147.6 simple@147.8 business@148.1 worth@148.7
SOUND: tick

### L36 · 149.8 s
> Then wait.
SEE: Clock hands sweep slowly; bars hold.
PROP: clock-calendar [built]
TIMING: wait@150.6

### L37 · 152.9 s
> Buffett later called it cigar-butt investing.
SEE: Tag `"CIGAR-BUTT INVESTING"` with source `BERKSHIRE 1989 LETTER`.
PROP: cigar-butt [CUSTOM ep006.cigar-butt], tag [built]
TIMING: cigar-butt@155.0 investing@155.7
SOUND: paper
SRC: Berkshire Hathaway 1989 shareholder letter

### L38 · 157.8 s
> You find a soggy cigar on the sidewalk with one free puff left in it.
SEE: A soggy cigar stub lies on a drawn sidewalk; one thin wisp hovers.
PROP: cigar-butt [CUSTOM ep006.cigar-butt]
TIMING: cigar@158.6 sidewalk@159.3 puff@160.2
SOUND: tick

### L39 · 162.1 s
> You take the puff.
SEE: The single puff rises and fades.
PROP: cigar-butt [CUSTOM ep006.cigar-butt]
TIMING: puff@162.4

### L40 · 163.9 s
> Then he spots something in Graham's own portfolio. A small car insurer called GEICO.
SEE: Graham's photo card; a typed holdings list slides out beside it, one row highlights `GEICO · CAR INSURER`.
PROP: card:photo [built], document [built], tag [built]
TIMING: Graham@164.9 portfolio@165.2 GEICO@166.4
SOUND: paper
SRC: GEICO corporate history; Berkshire letters

### L41 · 167.4 s
> One Saturday in January 1951, Buffett takes the train to Washington to see it.
SEE: Timeline `JAN 1951 · SATURDAY`; a train crosses the map from New York to Washington.
PROP: timeline [built], train [CUSTOM ep006.train], map [built]
TIMING: Saturday@167.8 1951@168.9 train@170.3 Washington@171.0
SOUND: whoosh
SRC: Buffett's own account (Berkshire letters); GEICO history

### L42 · 173.2 s
> The office is closed. He bangs on the door until a janitor lets him in.
SEE: A closed office door; a young figure knocks; the door cracks open and a janitor figure appears.
PROP: door [built], person [built], person [built]
TIMING: office@173.4 closed@173.8 door@175.0 janitor@175.7
SOUND: tick, slam
SRC: Buffett's own account

### L43 · 177.5 s
> Is anyone working? One man, the janitor says. Sixth floor.
SEE: Janitor figure points up; floor numbers tick to `6`; one lit window.
PROP: person [built], tag [built], arrow [built]
TIMING: working@178.1 janitor@179.5 Sixth@180.2 floor@180.6
SOUND: tick

### L44 · 182.1 s
> That man would later run the whole company.
SEE: Silhouette at a desk on the sixth floor, tag `LATER: RUNS THE COMPANY` (not named on screen).
PROP: person [built], building:office [built], tag [built]
TIMING: man@182.3 company@183.9
SOUND: paper
SRC: GEICO history

### L45 · 185.5 s
> He sits with the twenty-year-old student for about four hours.
SEE: Clock sweeps four hours while the two figures talk across the desk.
PROP: clock-calendar [built], person [built], person [built]
TIMING: twenty-year-old@186.1 student@186.3 four@186.7 hours@186.9
SOUND: tick
SRC: Buffett's own account

### L46 · 188.4 s
> Buffett walks out knowing how an insurer gets paid before it pays a single claim.
SEE: Float tank preview: premium coins drop in before any claim leaves.
PROP: float-tank [CUSTOM ep006.float-tank]
TIMING: insurer@189.4 paid@189.8 claim@190.8
SOUND: tick

### L47 · 192.0 s
> Remember that. It'll make him a fortune.
SEE: Tag `REMEMBER THIS` pins over the float tank; dossier grid pulses once.
PROP: tag [built], stamp [built]
TIMING: Remember@192.0 fortune@194.8

### L48 · 196.6 s
> That same year, he puts a big slice of his savings into GEICO stock.
SEE: A share certificate `GEICO` prints; savings bar shifts heavily into it.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], stat-viz [built]
TIMING: year@197.5 savings@200.8 GEICO@201.6 stock@202.1
SOUND: paper
SRC: GEICO corporate history (first purchase 1951)

### L49 · 203.9 s
> He offers to work for Graham for free. Graham says no.
SEE: Two figures across a desk: offer card `WORK FOR FREE`; Graham's side flips a `NO` tag.
PROP: person [built], person [built], tag [built]
TIMING: work@204.3 Graham@204.5 free@204.8 no@205.1
SOUND: tick

### L50 · 206.1 s
> In 1954 Graham finally hires him.
SEE: Timeline `1954`; `HIRED` tag clips onto the student figure next to Graham's photo.
PROP: timeline [built], card:photo [built], tag [built]
TIMING: 1954@206.2 Graham@206.2 hires@206.4
SOUND: paper

### L51 · 207.7 s
> Two years later Graham retires, and Buffett heads home to Omaha.
SEE: Route New York -> Omaha draws west; Graham card dims (`RETIRES 1956`).
PROP: map [built], card:photo [built]
TIMING: Graham@208.3 retires@208.5 Omaha@209.6
SOUND: whoosh

### L52 · 211.0 s
> In May 1956 he starts a partnership with seven family members and friends.
SEE: Timeline `MAY 1956`; seven small partner figures line up around a table.
PROP: timeline [built], person [built], table [built]
TIMING: May@211.2 1956@211.4 partnership@212.2 seven@212.7 family@212.9 friends@213.5
SOUND: paper
SRC: Buffett partnership letters (via gurufocus)

### L53 · 214.9 s
> They put in a hundred five thousand dollars.
SEE: Seven coin stacks merge into a counter `$105,000`.
PROP: stat-viz [built], money-flow [built]
TIMING: hundred@216.8 five@217.2 thousand@217.8 dollars@218.2
SOUND: tick
SRC: gurufocus / valuewalk

### L54 · 220.1 s
> He puts in a hundred.
SEE: One tiny coin stack `$100` drops beside the big pile; scale contrast.
PROP: split-compare [partial], stat-viz [built]
TIMING: puts@220.4 hundred@221.2
SOUND: tick
SRC: gurufocus / valuewalk

### L55 · 222.5 s
> So how does the man with the smallest share end up running the money?
SEE: On-screen question `SMALLEST STAKE. WHO RUNS IT?` over the two piles.
PROP: tag [built], split-compare [partial]
TIMING: smallest@224.7 share@225.0 money@226.6
SOUND: tick

### L56 · 228.1 s
> Simple. His partners keep every dollar of gains up to six percent a year.
SEE: Fee chart: gains bar with a line at `6%`; everything below it stays with the partners.
PROP: stat-viz [built], split-compare [partial]
TIMING: partners@228.7 gains@230.0 six@230.9 percent@231.1
SOUND: tick
SRC: Buffett partnership terms (valuewalk)

### L57 · 233.1 s
> He only takes a quarter of what's above that.
SEE: Above the 6% line a quarter slice peels off toward Buffett's figure: `25% OF THE EXTRA`.
PROP: stat-viz [built], person [built]
TIMING: quarter@233.8 above@234.2
SOUND: tick
SRC: valuewalk

### L58 · 235.6 s
> Year after year, it beats the market.
SEE: Stock-chart: partnership line beats a grey market line year after year.
PROP: stock-chart [built]
TIMING: year@235.6 market@237.3
SOUND: whoosh
SRC: Buffett partnership letters

## Chapter: 03 / THE SALAD OIL BET

### L59 · 238.5 s
> Then, in late 1963, a New Jersey company borrows millions against tanks it says are full of salad oil.
SEE: Timeline `LATE 1963`; map pin `NEW JERSEY`; rows of storage tanks labelled `SALAD OIL`; a loan document clips on.
PROP: timeline [built], map [built], salad-oil-tank [CUSTOM ep006.salad-oil-tank], document [built]
TIMING: 1963@239.7 New@240.3 Jersey@240.7 company@241.0 tanks@242.5 salad@244.6 oil@245.0
SOUND: paper
SRC: Fortune, Nov 2012 / Sep 2024; Benzinga, 2021

### L60 · 246.6 s
> Inspectors open the tanks. They're mostly seawater.
SEE: Inspector figures open a hatch: water sloshes, a thin oil film on top; tag `MOSTLY SEAWATER`.
PROP: salad-oil-tank [CUSTOM ep006.salad-oil-tank], person [built], tag [built]
TIMING: Inspectors@246.6 tanks@247.1 seawater@247.5
SOUND: impact
SRC: Fortune, Sep 2024

### L61 · 248.5 s
> American Express had vouched for that oil, and its stock drops by about forty percent.
SEE: American Express card on the board; its stock line drops about 40%.
PROP: stock-chart [built], salad-oil-tank [CUSTOM ep006.salad-oil-tank], tag [built]
TIMING: American@248.5 Express@248.8 oil@249.9 stock@250.7 forty@251.6 percent@251.9
SOUND: tick
SRC: Fortune, Nov 2012; Benzinga, 2021

### L62 · 253.0 s
> Wall Street wants out. So why would anyone buy the most hated stock in America?
SEE: On-screen question `MOST HATED STOCK. BUY?` over the falling line.
PROP: stock-chart [built], tag [built]
TIMING: Wall@253.0 Street@253.2 hated@256.0 stock@256.3 America@256.8
SOUND: tick

### L63 · 258.1 s
> Buffett walks into Ross's Steak House in Omaha and sits by the cashier.
SEE: Map pin `ROSS'S STEAK HOUSE · OMAHA`; a figure sits beside a cashier's counter.
PROP: map [built], charge-card [CUSTOM ep006.charge-card], person [built]
TIMING: Ross's@259.5 Steak@259.9 House@260.3 Omaha@261.3 cashier@263.5
SOUND: paper
SRC: Fortune, Nov 21, 2012

### L64 · 265.4 s
> He watches the diners pay.
SEE: Diner figures line up at the counter, wallets out.
PROP: charge-card [CUSTOM ep006.charge-card], person [built]
TIMING: watches@265.5 diners@265.9 pay@266.0
SOUND: tick

### L65 · 267.3 s
> They're still handing over the green card.
SEE: Close-up: a generic green charge card slides across the counter again and again; tag `STILL USING IT`.
PROP: charge-card [CUSTOM ep006.charge-card], tag [built]
TIMING: green@268.2 card@268.3
SOUND: tick
SRC: Fortune, Nov 21, 2012

### L66 · 269.6 s
> So he puts about forty percent of the partnership into American Express.
SEE: Partnership pie: a 40% slice lifts out and lands on the American Express card.
PROP: stat-viz [built], split-compare [partial]
TIMING: forty@270.7 percent@271.0 partnership@271.9 American@272.4 Express@272.7
SOUND: slam
SRC: Fortune; Motley Fool, 2017

### L67 · 274.2 s
> When the stock recovers, his partners make millions.
SEE: Stock line recovers; coins flow back to the seven partner figures.
PROP: stock-chart [built], money-flow [built]
TIMING: stock@274.7 recovers@274.9 partners@275.4 millions@276.0
SOUND: tick

### L68 · 277.7 s
> Meanwhile, since 1962, it's been buying a struggling textile company in New Bedford, Massachusetts.
SEE: Timeline rewinds to `1962`; map pin `NEW BEDFORD, MASSACHUSETTS`; a brick textile mill draws on.
PROP: timeline [built], map [built], textile-mill [CUSTOM ep006.textile-mill]
TIMING: Meanwhile@277.7 1962@278.4 textile@280.6 New@281.8 Bedford@282.1 Massachusetts@282.5
SOUND: whoosh, paper

### L69 · 284.1 s
> Its name is Berkshire Hathaway.
SEE: Mill sign paints on: `BERKSHIRE HATHAWAY`.
PROP: textile-mill [CUSTOM ep006.textile-mill], tag [built]
TIMING: Berkshire@285.0 Hathaway@285.3
SOUND: paper

### L70 · 286.9 s
> So why would a cigar-butt hunter end up owning the whole factory?
SEE: On-screen question `CIGAR BUTT OR WHOLE FACTORY?`; cigar stub left, mill right.
PROP: cigar-butt [CUSTOM ep006.cigar-butt], textile-mill [CUSTOM ep006.textile-mill], split-compare [partial]
TIMING: cigar-butt@287.9 factory@289.6
SOUND: tick

## Chapter: 04 / THE MILL IN NEW BEDFORD

### L71 · 291.7 s
> The mill keeps shutting plants. Each time, it buys back some of its stock.
SEE: Mill windows go dark one by one; share certificates flow back into the mill office.
PROP: textile-mill [CUSTOM ep006.textile-mill], stock-certificate [CUSTOM ep006.stock-certificate]
TIMING: mill@292.0 plants@292.9 stock@295.5
SOUND: tick
SRC: Berkshire 2014 letter

### L72 · 296.8 s
> Buffett's plan is easy. He'll sell his shares back at a profit.
SEE: Buffett's young figure holds certificates; arrow to the mill: `SELL BACK AT A PROFIT`.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], person [built], arrow [built]
TIMING: plan@297.1 shares@299.0 profit@300.2
SOUND: paper

### L73 · 301.7 s
> In 1964 he meets the mill's president, and they agree on a price.
SEE: Timeline `1964`; two figures shake hands in the mill office (`THE MILL'S PRESIDENT` silhouette, unnamed).
PROP: timeline [built], person [built], tender-letter [CUSTOM ep006.tender-letter]
TIMING: 1964@302.1 president@303.5 price@305.3
SOUND: tick
SRC: Berkshire 2014 letter

### L74 · 306.5 s
> Eleven dollars and fifty cents a share.
SEE: Handshake price card slams: `$11.50`.
PROP: tender-letter [CUSTOM ep006.tender-letter], stat-viz [built]
TIMING: Eleven@306.5 fifty@307.1 share@307.8
SOUND: slam
SRC: Berkshire 2014 letter

### L75 · 309.2 s
> A few weeks later, the formal offer arrives in the mail.
SEE: An envelope lands in an Omaha mailbox, flap opens.
PROP: tender-letter [CUSTOM ep006.tender-letter]
TIMING: weeks@309.6 offer@310.4 mail@311.3
SOUND: paper
SRC: Berkshire 2014 letter

### L76 · 312.5 s
> It's eleven and three-eighths.
SEE: The letter unfolds, 90% redacted; highlighter reveals `$11 3/8`.
PROP: tender-letter [CUSTOM ep006.tender-letter]
TIMING: eleven@312.8 three-eighths@313.3
SOUND: paper, tick
SRC: Berkshire 2014 letter

### L77 · 314.9 s
> That's an eighth of a dollar less than the handshake.
SEE: Split: `HANDSHAKE $11.50` vs `LETTER $11.375`; gap labelled `12.5¢`.
PROP: tender-letter [CUSTOM ep006.tender-letter], split-compare [partial]
TIMING: eighth@315.3 dollar@315.8 handshake@316.5
SOUND: tick
SRC: Berkshire 2014 letter

### L78 · 317.8 s
> Buffett's furious.
SEE: Buffett's figure crumples the letter.
PROP: person [built], tender-letter [CUSTOM ep006.tender-letter]
TIMING: furious@318.1
SOUND: impact

### L79 · 319.7 s
> Instead of selling, he buys.
SEE: Arrow flips from `SELL` to `BUY`; certificates pour toward Buffett instead.
PROP: arrow [built], person [built]
TIMING: selling@320.4 buys@321.0
SOUND: whoosh

### L80 · 322.6 s
> In 1965 his partnership takes control of Berkshire. The president's out.
SEE: Timeline `1965`; `CONTROL` stamp lands on the Berkshire entity card; the president's silhouette walks off frame.
PROP: timeline [built], entity-map [built], stamp [built], person [built]
TIMING: 1965@322.9 partnership@323.7 control@324.4 Berkshire@325.1 president@325.8
SOUND: slam
SRC: Berkshire 2014 letter

### L81 · 327.9 s
> He owns a dying mill.
SEE: Mill chimney smoke thins; looms slow.
PROP: textile-mill [CUSTOM ep006.textile-mill]
TIMING: dying@328.4 mill@328.5

### L82 · 330.0 s
> Decades later, in his fiftieth-anniversary letter, he called it a monumentally stupid decision.
SEE: Letter page (`BERKSHIRE 2014 LETTER`) with highlighter on `MONUMENTALLY STUPID DECISION`.
PROP: letter [built], document [built]
TIMING: letter@331.7 monumentally@333.4 stupid@333.8 decision@334.2
SOUND: paper
SRC: Berkshire Hathaway 2014 shareholder letter (Feb 28, 2015)

### L83 · 335.8 s
> Fortune put the cost of that blunder at about a hundred billion dollars.
SEE: Fortune headline clip `$100 BILLION BLUNDER` with counter.
PROP: headline-clip [built], stat-viz [built]
TIMING: Fortune@335.8 blunder@337.2 hundred@338.1 billion@338.4
SOUND: tick
SRC: Fortune, Feb 28, 2015

### L84 · 340.2 s
> The looms in New Bedford lost money for years. The last ones stopped in 1985.
SEE: Looms inside the mill clatter and stop; timeline `1985` and a `CLOSED` tag.
PROP: textile-mill [CUSTOM ep006.textile-mill], timeline [built], tag [built]
TIMING: looms@340.5 New@341.0 Bedford@341.4 money@342.0 1985@344.3
SOUND: slam
SRC: Berkshire history

### L85 · 346.1 s
> That explains the grudge. It doesn't explain the trillion dollars.
SEE: Checkpoint tracker `PIECE 1 OF 3: THE GRUDGE` ticks; question `WHERE DID $1.2T COME FROM?`.
PROP: tag [built], stat-viz [built]
TIMING: grudge@347.0 trillion@348.5
SOUND: tick

## Chapter: 05 / THE INSURANCE TRICK

### L86 · 351.2 s
> The answer is a small insurance company in Omaha.
SEE: Omaha pin; a small insurance office building with a sign `INSURANCE`.
PROP: map [built], float-tank [CUSTOM ep006.float-tank]
TIMING: insurance@352.5 company@352.7 Omaha@353.2
SOUND: whoosh

### L87 · 354.6 s
> In 1967 Berkshire buys National Indemnity and a sister insurer for about eight and a half million dollars.
SEE: Timeline `1967`; `NATIONAL INDEMNITY` card + sister insurer card; price counter `~$8.5M`.
PROP: timeline [built], float-tank [CUSTOM ep006.float-tank], stat-viz [built]
TIMING: 1967@354.9 National@355.8 Indemnity@356.2 insurer@357.4 million@359.7
SOUND: paper, tick
SRC: encyclopedia.com (Berkshire history)

### L88 · 361.5 s
> Here's the trick.
SEE: Spotlight on a tank labelled `FLOAT` (empty).
PROP: float-tank [CUSTOM ep006.float-tank]
TIMING: trick@361.7
SOUND: tick

### L89 · 362.5 s
> Customers pay their premiums today.
SEE: Customer figures drop premium coins into the tank's top pipe.
PROP: float-tank [CUSTOM ep006.float-tank], person [built]
TIMING: Customers@362.5 premiums@363.5 today@363.8
SOUND: tick

### L90 · 365.1 s
> Claims arrive later, sometimes years later.
SEE: A slow drain valve at the bottom drips claims; calendar flips years.
PROP: float-tank [CUSTOM ep006.float-tank], clock-calendar [built]
TIMING: Claims@365.1 later@366.1 years@367.1
SOUND: tick

### L91 · 369.0 s
> In between, the money sits with the insurer. Buffett calls it float.
SEE: Tank level holds high in the middle; label `FLOAT` glows.
PROP: float-tank [CUSTOM ep006.float-tank], tag [built]
TIMING: money@369.8 insurer@370.8 float@371.9
SOUND: paper
SRC: Berkshire letters (float)

### L92 · 373.3 s
> He can invest that float. If the policies don't lose money, it's almost free.
SEE: Side pipe from the tank feeds a stock chart; tag `COST ≈ 0 IF POLICIES PROFIT`.
PROP: float-tank [CUSTOM ep006.float-tank], stock-chart [built]
TIMING: invest@374.0 float@374.6 policies@375.6 free@377.5
SOUND: tick
SRC: Berkshire letters

### L93 · 379.3 s
> The mill becomes a shell. Insurance money flows in, and he buys whole companies with it.
SEE: The mill becomes a hollow shell; pipes from the tank run through it out to company buildings.
PROP: textile-mill [CUSTOM ep006.textile-mill], float-tank [CUSTOM ep006.float-tank], entity-map [built]
TIMING: mill@379.6 shell@380.5 insurance@380.8 companies@383.0
SOUND: whoosh

### L94 · 385.1 s
> In 1972 he pays twenty-five million dollars for See's Candies in California.
SEE: Timeline `1972`; a candy box opens; price tag `$25M`; map pin California.
PROP: timeline [built], candy-box [CUSTOM ep006.candy-box], tag [built], map [built]
TIMING: 1972@385.4 twenty-five@386.4 million@386.7 See's@387.6 Candies@388.0 California@388.7
SOUND: paper, tick
SRC: Berkshire letters via encyclopedia.com

### L95 · 390.1 s
> By 2011 that candy maker had sent back more than one and a half billion dollars in pretax earnings.
SEE: Money flows back from the candy box into the tank; counter `$1.65B PRETAX BY 2011`.
PROP: candy-box [CUSTOM ep006.candy-box], money-flow [built], stat-viz [built]
TIMING: 2011@390.4 candy@390.9 billion@393.6 earnings@394.7
SOUND: tick
SRC: Berkshire letters (See's), via Fortune

### L96 · 396.1 s
> His partner Charlie Munger had pushed him toward businesses like that.
SEE: Charlie Munger's real photo card pins beside Buffett's; red string between them.
PROP: card:photo [built], card:photo [built], string [built]
TIMING: partner@396.4 Charlie@396.6 Munger@396.9 businesses@398.0
SOUND: paper
SRC: Wikimedia Commons (Munger)

### L97 · 399.9 s
> Munger had a rule.
SEE: Munger card; a folded note flips over.
PROP: card:photo [built], tag [built]
TIMING: Munger@399.9 rule@400.3
SOUND: tick

### L98 · 401.4 s
> Buffett wrote it down himself.
SEE: Buffett's hand writes on a letter page.
PROP: letter [built], person [built]
TIMING: Buffett@401.4 wrote@401.6
SOUND: paper
SRC: Berkshire 1989 letter

### L99 · 403.6 s
> A wonderful company at a fair price beats a fair company at a wonderful price.
SEE: Pull-quote card: `WONDERFUL COMPANY, FAIR PRICE` vs `FAIR COMPANY, WONDERFUL PRICE` on scales.
PROP: scales [built], tag [built]
TIMING: wonderful@403.9 company@404.2 fair@405.2 price@405.5
SOUND: paper
SRC: Berkshire Hathaway 1989 shareholder letter

### L100 · 409.2 s
> In 1988 Berkshire starts buying Coca-Cola. Just over a billion dollars. About seven percent.
SEE: Timeline `1988`; generic Coke bottles return big; pie slice `~7%`, counter `$1B+`.
PROP: timeline [built], coke-bottles [CUSTOM ep006.coke-bottles], stat-viz [built]
TIMING: 1988@409.5 Coca-Cola@410.7 billion@411.8 seven@412.7 percent@413.0
SOUND: tick, paper
SRC: PBS NewsHour; Fortune

### L101 · 414.6 s
> The boy who sold Coke for a nickel now owns a slice of it.
SEE: Callback: the boy's nickel jar morphs into a slice of the bottle pie.
PROP: coke-bottles [CUSTOM ep006.coke-bottles], stat-viz [built]
TIMING: boy@414.8 Coke@415.4 nickel@416.0 slice@416.8
SOUND: whoosh

### L102 · 418.6 s
> In 1996 Berkshire buys the rest of GEICO, the insurer he'd visited by train at twenty. The float grows again.
SEE: Timeline `1996`; car-insurer card `GEICO`; a small train echo of 1951 passes; the float tank level rises.
PROP: timeline [built], float-tank [CUSTOM ep006.float-tank], train [CUSTOM ep006.train]
TIMING: 1996@418.9 GEICO@420.9 train@422.8 float@424.1
SOUND: tick
SRC: Berkshire history

### L103 · 426.3 s
> Then come railroads and power companies. And later, Apple.
SEE: A freight train rolls across, power-company pylon silhouettes on a ridge, then an apple-shaped stock card (no logo) pins up.
PROP: train [CUSTOM ep006.train], entity-map [built], tag [built]
TIMING: railroads@426.9 power@427.6 companies@427.9 Apple@428.8
SOUND: whoosh
SRC: Berkshire filings

### L104 · 430.5 s
> That last bet would end up splitting his fans.
SEE: On-screen question `GENIUS OR LATE?` under the Apple card.
PROP: tag [built], split-compare [partial]
TIMING: bet@430.9 splitting@431.7 fans@432.1
SOUND: tick

### L105 · 433.5 s
> From 1965 through 2024, Berkshire's stock rose about five point five million percent.
SEE: Log-scale chart: Berkshire line soars to `+5,502,284%`.
PROP: stock-chart [built], stat-viz [built]
TIMING: 1965@433.9 2024@434.7 stock@435.5 million@437.9 percent@438.2
SOUND: tick
SRC: Berkshire 2024 letter (via Statista, NBC)

### L106 · 440.1 s
> The S&P 500, with dividends, rose about thirty-nine thousand percent.
SEE: Grey S&P line beside it: `+39,054%`; split panels crimson vs slate.
PROP: split-compare [partial], stock-chart [built]
TIMING: S&P@440.4 500@440.8 dividends@441.5 thousand@443.0 percent@443.3
SOUND: tick
SRC: Berkshire 2024 letter (via Statista, NBC)

### L107 · 445.0 s
> Twenty percent a year. Against ten.
SEE: Big kinetic numerals: `19.9%` vs `10.4%` a year; note `BERKSHIRE AFTER TAX · S&P PRE-TAX`.
PROP: split-compare [partial], stat-viz [built]
TIMING: Twenty@445.0 percent@445.2 ten@446.3
SOUND: slam
SRC: Berkshire 2024 letter

### L108 · 447.8 s
> In 2008 Forbes ranked him the richest person on Earth.
SEE: Forbes list card with Buffett at `#1 · 2008`.
PROP: headline-clip [built], card:photo [built]
TIMING: 2008@448.1 Forbes@448.3 richest@449.4
SOUND: paper
SRC: Forbes, Mar 2008

### L109 · 451.6 s
> That same autumn, the banks are failing.
SEE: Bank building cards crack; stock-chart plunges `SEPT 2008`.
PROP: building:bank [built], stock-chart [built]
TIMING: autumn@452.0 banks@452.4 failing@452.8
SOUND: impact

### L110 · 454.1 s
> In September 2008, he's putting five billion dollars into Goldman Sachs.
SEE: Money flow from the Berkshire node into a `GOLDMAN SACHS` card: `$5,000,000,000`.
PROP: money-flow [built], entity-map [built], stat-viz [built]
TIMING: September@454.5 2008@454.8 five@455.7 billion@456.1 Goldman@457.0 Sachs@457.3
SOUND: slam
SRC: Goldman Sachs press release, Sep 23, 2008

### L111 · 458.7 s
> In return he gets a ten percent dividend every year.
SEE: Tag `10% DIVIDEND A YEAR` ticks onto the flow line.
PROP: stat-viz [built], tag [built]
TIMING: ten@459.8 percent@460.0 dividend@460.3 year@460.7
SOUND: tick
SRC: Goldman Sachs press release, Sep 23, 2008

### L112 · 462.0 s
> The rule dates to 1986.
SEE: Timeline flicks back to `1986`; a letter page (`BERKSHIRE 1986 LETTER`) slides up.
PROP: timeline [built], document [built]
TIMING: rule@462.3 1986@463.1
SOUND: paper
SRC: Berkshire Hathaway 1986 shareholder letter

### L113 · 464.5 s
> Be fearful when others are greedy, and greedy when others are fearful.
SEE: Split pull-quote: `FEARFUL WHEN OTHERS ARE GREEDY` / `GREEDY WHEN OTHERS ARE FEARFUL`.
PROP: split-compare [partial], tag [built]
TIMING: fearful@464.8 greedy@465.8
SOUND: paper
SRC: Berkshire Hathaway 1986 shareholder letter

## Chapter: 06 / THE MAN IN THE OMAHA HOUSE

### L114 · 469.0 s
> He's still living in the Omaha house he bought in 1958.
SEE: A modest Omaha house draws on; timeline `1958`; his photo card small at the door.
PROP: omaha-house [CUSTOM ep006.omaha-house], timeline [built], card:photo [built]
TIMING: Omaha@470.4 house@470.7 1958@471.8
SOUND: paper

### L115 · 473.1 s
> His Berkshire salary? A hundred thousand dollars a year, unchanged since 1980.
SEE: Pay stub card `SALARY $100,000 / YEAR` with timeline `SINCE 1980` (no raise).
PROP: stat-viz [built], tag [built], timeline [built]
TIMING: Berkshire@473.5 salary@473.9 hundred@474.6 thousand@475.1 1980@477.4
SOUND: tick
SRC: SCMP, Mar 2021 (Berkshire proxy statements)

### L116 · 479.4 s
> Breakfast was McDonald's, on the drive to the office.
SEE: A paper breakfast bag (generic, no logo) on a car's passenger seat; drive line to an office.
PROP: breakfast-bag [CUSTOM ep006.breakfast-bag]
TIMING: Breakfast@479.4 McDonald's@479.9 office@481.3
SOUND: paper

### L117 · 482.7 s
> In a 2017 HBO documentary, he said the stock market picked his order.
SEE: Market ticker above the bag: green or red decides the order; tag `HBO, 2017`.
PROP: stock-chart [built], breakfast-bag [CUSTOM ep006.breakfast-bag], tag [built]
TIMING: 2017@483.3 HBO@483.5 documentary@483.8 stock@484.9 market@485.2 order@486.0
SOUND: tick
SRC: Becoming Warren Buffett (HBO, 2017), via Money, Jan 2017

### L118 · 487.5 s
> On a good day, a bacon, egg and cheese biscuit for three seventeen.
SEE: Green ticker: biscuit wrapper opens, price tag `$3.17`.
PROP: breakfast-bag [CUSTOM ep006.breakfast-bag], tag [built]
TIMING: good@488.0 bacon@488.6 egg@488.8 cheese@489.3 biscuit@489.5 three@490.0 seventeen@490.2
SOUND: tick
SRC: HBO, 2017

### L119 · 491.6 s
> On a bad day, two sausage patties for two sixty-one.
SEE: Red ticker: two sausage patties, price tag `$2.61`.
PROP: breakfast-bag [CUSTOM ep006.breakfast-bag], tag [built]
TIMING: bad@492.1 sausage@492.9 patties@493.2 two@492.6 sixty-one@493.9
SOUND: tick
SRC: HBO, 2017

### L120 · 495.4 s
> And a Coke.
SEE: A generic soda cup / bottle slides next to the bag.
PROP: coke-bottles [CUSTOM ep006.coke-bottles]
TIMING: Coke@495.6

### L121 · 496.9 s
> Every year he'd auction off a lunch with himself for a San Francisco charity.
SEE: Map pin `SAN FRANCISCO`; an auction gavel over a lunch table for two.
PROP: map [built], lunch-auction [CUSTOM ep006.lunch-auction]
TIMING: lunch@498.2 San@499.4 Francisco@499.6 charity@499.8
SOUND: paper
SRC: Fortune, June 18, 2022

### L122 · 501.2 s
> The last one, in 2022, sold for nineteen million dollars.
SEE: Gavel slams; counter `$19,000,000 · 2022 · THE LAST ONE`.
PROP: lunch-auction [CUSTOM ep006.lunch-auction], stat-viz [built]
TIMING: 2022@502.6 nineteen@503.5 million@503.9
SOUND: slam
SRC: Fortune, June 18, 2022

### L123 · 505.9 s
> And here's the strangest number of all.
SEE: On-screen question `THE STRANGEST NUMBER?`; a blank counter waits.
PROP: tag [built], stat-viz [built]
TIMING: strangest@506.6 number@506.8

### L124 · 508.5 s
> By one analysis, about ninety-five percent of his fortune came after his sixty-fifth birthday.
SEE: Wealth curve by age: flat for decades, then near-vertical after 65; shaded `~95% AFTER 65` with tag `ONE ANALYSIS`.
PROP: stock-chart [built], stat-viz [built], tag [built]
TIMING: ninety-five@509.8 percent@510.1 fortune@511.1 sixty-fifth@512.4
SOUND: tick
SRC: Barron's analysis via Entrepreneur, 2025

### L125 · 514.3 s
> That's compounding. Time did most of the work.
SEE: Clock hands spin over the curve; tag `COMPOUNDING`.
PROP: clock-calendar [built], stock-chart [built]
TIMING: compounding@514.6 Time@514.9

### L126 · 517.7 s
> So was he right about everything?
SEE: Binary question `RIGHT ABOUT EVERYTHING?` with YES/NO tags.
PROP: tag [built], split-compare [partial]
TIMING: right@518.4 everything@518.9
SOUND: tick

## Chapter: 07 / THE OTHER SIDE OF THE LEDGER

### L127 · 520.9 s
> No. He wrote his mistakes down every year, in the same letters.
SEE: Checkpoint `PIECE 2 OF 3: THE MISTAKES`; a stack of annual letters fans open.
PROP: letter [built], tag [built]
TIMING: No@520.9 mistakes@521.8 letters@523.5
SOUND: paper
SRC: Berkshire shareholder letters

### L128 · 524.9 s
> In 1993 he bought Dexter Shoe, a shoemaker in Maine.
SEE: Timeline `1993`; map pin `MAINE`; a shoe on a shoebox (generic) labelled `DEXTER SHOE`.
PROP: timeline [built], map [built], shoe-crush [CUSTOM ep006.shoe-crush]
TIMING: 1993@525.2 Dexter@526.0 Shoe@526.3 shoemaker@526.9 Maine@527.5
SOUND: paper
SRC: Berkshire 2007 letter

### L129 · 528.8 s
> He paid about four hundred thirty-three million dollars. In Berkshire stock.
SEE: Berkshire share certificates (not cash) slide toward the shoebox: `~$433M IN STOCK`.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], stat-viz [built]
TIMING: four@529.9 hundred@530.2 thirty-three@530.5 million@530.9 stock@532.3
SOUND: tick
SRC: Berkshire 2007 / 2014 letters

### L130 · 534.0 s
> Cheap imports crushed it.
SEE: A wave of cheap shoes pours in and flattens the box.
PROP: shoe-crush [CUSTOM ep006.shoe-crush]
TIMING: imports@534.3 crushed@534.5
SOUND: impact

### L131 · 536.2 s
> In his 2007 letter, he called Dexter the worst deal he'd made.
SEE: Letter page `2007` with highlighter on `WORST DEAL`.
PROP: letter [built], document [built]
TIMING: 2007@536.7 letter@536.9 Dexter@537.7 worst@538.1 deal@538.4
SOUND: paper
SRC: Berkshire Hathaway 2007 shareholder letter

### L132 · 540.2 s
> And since he'd paid in shares, the real cost kept growing as Berkshire's price climbed.
SEE: The certificates given away keep growing on a rising Berkshire price line; counter `COST ↑`.
PROP: stock-certificate [CUSTOM ep006.stock-certificate], stock-chart [built]
TIMING: shares@541.6 cost@542.3 Berkshire@543.4 price@543.6 climbed@543.9
SOUND: tick
SRC: Berkshire 2014 letter

### L133 · 545.3 s
> In 1991, Salomon Brothers admitted that one of its traders had placed false bids at U.S. Treasury auctions.
SEE: Timeline `1991`; Treasury auction bid slips stack up; one slip stamped `FALSE BID · ADMITTED`.
PROP: timeline [built], bid-slips [CUSTOM ep006.bid-slips], building:treasury [built]
TIMING: 1991@545.6 Salomon@545.9 Brothers@546.2 traders@547.9 bids@549.0 Treasury@550.1 auctions@550.4
SOUND: paper, slam
SRC: Salomon Brothers admission, Aug 1991 (NYT, Aug 1991)

### L134 · 551.7 s
> Berkshire was one of Salomon's biggest investors.
SEE: Entity map: Berkshire node linked to `SALOMON BROTHERS` with a thick investor arrow.
PROP: entity-map [built], string [built]
TIMING: Berkshire@551.7 Salomon@552.7 investors@553.2
SOUND: tick

### L135 · 554.5 s
> Buffett stepped in as interim chairman.
SEE: Buffett's photo card slides into a chair labelled `INTERIM CHAIRMAN`.
PROP: card:photo [built], tag [built]
TIMING: Buffett@554.5 interim@555.3 chairman@555.5
SOUND: paper

### L136 · 556.8 s
> He told Congress he'd forgive lost money, but not a lost shred of reputation.
SEE: Capitol building; split card `LOSE MONEY: UNDERSTANDING` vs `LOSE REPUTATION: RUTHLESS` (paraphrase tag).
PROP: building:capitol [built], split-compare [partial], tag [built]
TIMING: Congress@557.5 money@558.9 reputation@561.3
SOUND: tick
SRC: Buffett testimony to Congress, Sep 1991 (paraphrased)

### L137 · 562.7 s
> His record's got critics too.
SEE: Ledger flips to its red side: `CRITICS`.
PROP: split-compare [partial], tag [built]
TIMING: record@563.2 critics@564.0
SOUND: paper

### L138 · 565.9 s
> In many years from 2009 into the early 2020s, Berkshire's stock trailed the S&P 500.
SEE: Two lines, `2009-2022`: Berkshire dips below the S&P in many years (bars marked).
PROP: stock-chart [built], split-compare [partial]
TIMING: 2009@566.4 2020s@566.9 stock@567.1 S&P@567.5 500@567.6
SOUND: tick
SRC: Berkshire annual reports

### L139 · 568.7 s
> He'd sat out the early tech boom. Apple came late, in 2016.
SEE: Timeline: tech boom bubble passes by; Apple card pins at `2016`.
PROP: timeline [built], tag [built]
TIMING: tech@570.0 boom@570.3 Apple@570.5 2016@571.6
SOUND: whoosh
SRC: Berkshire 13F filings

### L140 · 573.0 s
> Then in 2024 he sold about two thirds of it. The cash piled up.
SEE: Apple card shrinks by two thirds (`2024`); the cut flows into a growing cash vault.
PROP: tag [built], cash-vault [CUSTOM ep006.cash-vault]
TIMING: 2024@573.6 two@574.6 thirds@574.9 cash@576.0 piled@576.3
SOUND: tick
SRC: Berkshire filings, 2024

### L141 · 578.0 s
> By early 2026 Berkshire held about three hundred ninety-seven billion dollars in cash.
SEE: Cash vault counter lands at `$397B · Q1 2026`.
PROP: cash-vault [CUSTOM ep006.cash-vault], stat-viz [built]
TIMING: 2026@578.7 Berkshire@579.0 three@580.1 hundred@580.5 ninety-seven@580.8 billion@581.2 cash@582.3
SOUND: slam
SRC: Fortune / AP, May 2, 2026

### L142 · 583.8 s
> Some investors called that pile caution. Others said he'd lost his nerve.
SEE: Scales: `CAUTION` vs `LOST NERVE` tags tip back and forth over the vault.
PROP: split-compare [partial], cash-vault [CUSTOM ep006.cash-vault]
TIMING: investors@584.1 pile@584.7 caution@585.0 nerve@586.4
SOUND: tick

### L143 · 587.7 s
> Taxes split people too.
SEE: A tax form slides in.
PROP: tax-form [CUSTOM ep006.tax-form]
TIMING: Taxes@587.7
SOUND: paper

### L144 · 589.6 s
> In 2011 he wrote that he paid a lower tax rate than anyone else in his office.
SEE: Office bar chart: Buffett `17.4%` vs staff `33-41%`.
PROP: tax-form [CUSTOM ep006.tax-form], split-compare [partial]
TIMING: 2011@589.8 tax@591.5 rate@591.7 office@592.9
SOUND: tick
SRC: Buffett, "Stop Coddling the Super-Rich", NYT, Aug 14, 2011

### L145 · 594.1 s
> Supporters called that honest. Critics said a billionaire could just write a bigger check.
SEE: Scales: `HONEST` vs `WRITE A BIGGER CHECK`; a blank check flutters onto the critics' pan.
PROP: split-compare [partial], tag [built], tax-form [CUSTOM ep006.tax-form]
TIMING: Supporters@594.1 honest@595.3 Critics@595.7 billionaire@596.8 check@599.1
SOUND: tick

### L146 · 600.8 s
> So when a fortune like his ends, who decides where it goes?
SEE: Question `WHO DECIDES?` over the three face-down cards and a blank trust deed.
PROP: trust-deed [CUSTOM ep006.trust-deed], tag [built]
TIMING: fortune@601.3 decides@602.3
SOUND: tick

## Chapter: 08 / WHERE THE MONEY GOES

### L147 · 603.9 s
> He'd decided that years ago. On paper.
SEE: Checkpoint `PIECE 3 OF 3: THE FORTUNE`; a pledge letter signs itself.
PROP: pledge-letter [CUSTOM ep006.pledge-letter], tag [built]
TIMING: decided@604.2 paper@605.8
SOUND: paper

### L148 · 607.6 s
> In 2006 he pledged most of his Berkshire stock to charity, much of it to the Gates Foundation.
SEE: Timeline `2006`; share blocks flow from Buffett's card into a `GATES FOUNDATION` box (text label, no logo).
PROP: timeline [built], pledge-letter [CUSTOM ep006.pledge-letter], money-flow [built]
TIMING: 2006@607.9 pledged@608.4 Berkshire@609.5 stock@609.7 charity@610.2 Gates@611.8 Foundation@612.1
SOUND: paper, tick
SRC: Buffett pledge letters, June 2006

### L149 · 613.6 s
> In 2010 he helped launch the Giving Pledge, asking billionaires to give most of their wealth away.
SEE: Timeline `2010`; `THE GIVING PLEDGE` letter with many signature lines.
PROP: timeline [built], pledge-letter [CUSTOM ep006.pledge-letter]
TIMING: 2010@613.9 Giving@615.3 Pledge@615.6 billionaires@616.1 wealth@617.7
SOUND: paper
SRC: givingpledge.org

### L150 · 619.5 s
> More shares, every summer.
SEE: Calendar flips summers; a block of shares leaves each time.
PROP: clock-calendar [built], pledge-letter [CUSTOM ep006.pledge-letter]
TIMING: shares@619.7 summer@619.9
SOUND: tick

### L151 · 620.8 s
> But in June 2024 he changed the plan for after he's gone.
SEE: Timeline `JUNE 2024`; the pledge letter gets a crimson revision mark.
PROP: timeline [built], pledge-letter [CUSTOM ep006.pledge-letter]
TIMING: June@620.9 2024@621.0 plan@621.1
SOUND: paper
SRC: WSJ interview, June 28, 2024

### L152 · 622.5 s
> He told the Wall Street Journal the Gates Foundation has no money coming after he dies.
SEE: Newspaper clip (WSJ, June 2024) redacted; highlighter on `NO MONEY COMING AFTER MY DEATH`; the Gates box closes.
PROP: headline-clip [built], pledge-letter [CUSTOM ep006.pledge-letter]
TIMING: Wall@624.0 Street@624.4 Journal@624.9 Gates@625.8 Foundation@626.3 money@627.7
SOUND: paper, slam
SRC: WSJ, June 28, 2024; GeekWire, June 28, 2024

### L153 · 631.5 s
> Instead, his estate goes to a new charitable trust run by his three children.
SEE: The three face-down cards from L9 flip: a trust deed with three signature lines `HIS THREE CHILDREN`.
PROP: trust-deed [CUSTOM ep006.trust-deed]
TIMING: estate@632.0 charitable@633.1 trust@633.4 children@634.5
SOUND: paper, tick
SRC: Buffett statement, June 28, 2024

### L154 · 635.8 s
> They'll have to agree unanimously on every gift.
SEE: Three pens must all sign before a `GIFT` stamp can fall: `UNANIMOUS`.
PROP: trust-deed [CUSTOM ep006.trust-deed], stamp [built]
TIMING: agree@636.5 unanimously@636.7 gift@637.3
SOUND: slam
SRC: Buffett statement, June 28, 2024

### L155 · 638.9 s
> So who's running Berkshire now?
SEE: Question `WHO RUNS BERKSHIRE NOW?` over an empty chair at a board table.
PROP: empty-chair [built], tag [built]
TIMING: running@639.2 Berkshire@639.4
SOUND: tick

### L156 · 640.9 s
> The handover's already done. Greg Abel became CEO at the start of 2026.
SEE: Greg Abel's real photo card takes the CEO seat; timeline `JAN 2026`.
PROP: card:photo [built], timeline [built]
TIMING: Greg@642.1 Abel@642.4 CEO@643.0 2026@644.5
SOUND: paper
SRC: Fortune, May 2026

### L157 · 646.0 s
> In September, Buffett stepped down as chairman, and his son Howard took the seat.
SEE: Timeline `SEP 2026`; Buffett's card slides to `CHAIRMAN EMERITUS`; Howard Buffett's real photo card takes the chairman chair.
PROP: timeline [built], chair [built], card:photo [built]
TIMING: September@646.2 Buffett@646.4 stepped@646.7 down@646.9 chairman@647.4 Howard@648.4
SOUND: paper
SRC: NPR / PBS / AP, Sep 18, 2026

### L158 · 650.7 s
> Howard doesn't run the businesses. His job's to guard the culture.
SEE: Howard's card with tag `NO MANAGEMENT ROLE · GUARDS THE CULTURE`.
PROP: card:photo [built], tag [built]
TIMING: Howard@650.7 businesses@651.6 culture@653.0
SOUND: tick
SRC: AP / Fortune, Sep 18, 2026

### L159 · 654.6 s
> Berkshire says it'll honor Warren Buffett at its next annual meeting in Omaha.
SEE: Arena in Omaha draws on, lights dim; timeline `NEXT ANNUAL MEETING`.
PROP: arena [CUSTOM ep006.arena], timeline [built], map [built]
TIMING: Berkshire@654.6 annual@656.7 meeting@656.9 Omaha@657.4
SOUND: whoosh
SRC: Berkshire release, Business Wire, Dec 1, 2026

### L160 · 658.9 s
> For decades, tens of thousands of shareholders filled an arena there. They'd listen to him for hours.
SEE: Arena fills with tiny crowd dots; a long table on stage with two microphones.
PROP: arena [CUSTOM ep006.arena]
TIMING: decades@659.1 shareholders@660.6 arena@661.4 hours@663.4
SOUND: paper

### L161 · 665.0 s
> Now Abel answers them alone. Nearly four hundred billion dollars is waiting to be spent.
SEE: One microphone goes dark; Abel's card at the table; cash vault behind him reads `~$400B`.
PROP: arena [CUSTOM ep006.arena], card:photo [built], cash-vault [CUSTOM ep006.cash-vault]
TIMING: Abel@665.3 alone@666.2 four@666.9 hundred@667.2 billion@667.5
SOUND: tick

### L162 · 670.9 s
> It all started with six bottles of Coke. A nickel each.
SEE: Callback: six glass bottles and a nickel on the dark grid.
PROP: coke-bottles [CUSTOM ep006.coke-bottles]
TIMING: six@671.8 bottles@672.0 Coke@672.5 nickel@673.0

### L163 · 674.8 s
> Whether his way of investing outlives him, nobody can say yet.
SEE: Slow fade: Buffett's photo card dims to the grid; small tag `1930-2026`.
PROP: card:photo [built], tag [built]
TIMING: investing@675.8 nobody@676.5
