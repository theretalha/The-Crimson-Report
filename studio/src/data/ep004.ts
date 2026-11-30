import type {Scene} from '../types';
import type {Mood} from '../theme';
import TIMING from './ep004-timing.json';

// EP 004: "China's Rare Earth Clock" (episodes/004-china-rare-earth-clock). One compose scene per narration line, built
// from shot-list.md. Custom props live in src/props/custom/ep004 (ids ep004.*). Items appear on the narrated word `at`.
// A custom prop is only placed on a line whose words justify it (its `evidence`; director.py R-REUSE checks this).

type Spec = {title?: string; sub?: string; mood?: Mood; source?: string; items: any[]};
const BLACK = '#0A0A0A', RED = '#C4151C';

const X = (slug: string, x: number, y: number, at?: string | number, o: any = {}) => ({p: `ep004.${slug}`, x, y, at, ...o});
const TAG = (text: string, x: number, y: number, at?: string | number, o: any = {}) => ({p: 'tag', text, x, y, at, ...o});
const BT = (text: string, x: number, y: number, at?: string | number) => TAG(text, x, y, at, {color: BLACK});
const RIB = (text: string, at?: string | number, y = 250) => ({p: 'ribbon', text, x: 1860, y, at});
const HEDGE = (at: string | number = 0) => RIB('ACCORDING TO REPORTS', at, 250);
const STAMP = (text: string, x: number, y: number, at?: string | number, size = 90) => ({p: 'stamp', text, x, y, at, size});
const CAL = (label: string, day: number, x: number, y: number, at?: string | number, o: any = {}) => ({p: 'calendar', label, flips: day, x, y, at, ...o});
const CARD = (text: string, name: string, x: number, y: number, at?: string | number, o: any = {}) => ({p: 'card', kind: 'text', text, name, x, y, at, ...o});
const BIG = (text: string, x: number, y: number, at?: string | number, size = 170, color = RED) => ({p: 'text', text, x, y, at, size, color});
// REAL PICTURE FIRST for PEOPLE (DIRECTOR-NOTES 24): a named person is a real free-licence photo card, never a silhouette.
const PH = (src: string, name: string, role: string, x: number, y: number, at?: string | number, o: any = {}) => ({p: 'card', kind: 'photo', src, name, role, x, y, at, ...o});
const TRUMP = (x: number, y: number, at?: string | number, o: any = {}) => PH('photos/donald-trump.jpg', 'DONALD TRUMP', 'US PRESIDENT', x, y, at, o);
const XI = (x: number, y: number, at?: string | number, o: any = {}) => PH('photos/xi-jinping-2019.jpg', 'XI JINPING', 'CHINA’S PRESIDENT', x, y, at, o);
const FARLEY = 'assets/ep004/photos/jim-farley.jpg', BESSENT = 'assets/ep004/photos/scott-bessent.jpg';
const CR_TX = 'Trump: White House portrait, public domain · Xi: Kremlin.ru, CC BY 4.0';
// Real flags instead of text country codes (public/flags + assets/ep004/flags, free licence via Wikimedia Commons).
const FLAGS: Record<string, string> = {CN: 'flags/flag-china.svg', US: 'flags/flag-us.svg', JP: 'assets/ep004/flags/flag-japan.svg', EU: 'assets/ep004/flags/flag-europe.svg', MY: 'assets/ep004/flags/flag-malaysia.svg'};
const FLAG = (code: string, name: string, x: number, y: number, at?: string | number, o: any = {}) => ({p: 'card', kind: 'photo', fit: 'meet', src: FLAGS[code], name, x, y, at, ...o});
// Split data panels (DIRECTOR-NOTES 30 + 44): left lands on `at`, right on `then`; `hot` side is crimson.
const VS = (vals: number[], nums: string[], labels: string[], then: string | number, o: any = {}) => ({p: 'compare', x: 960, y: 790, at: 0, then, vals, nums, labels, ...o});
const S = (title: string, items: any[], o: Partial<Spec> = {}): Spec => ({title, items, ...o});

const SPECS: Spec[] = [
  // ---------------------------------------------------------------- 00 NINE DAYS
  /* 0 */ S('ONE MAGNET. ONE FACTORY.', [X('car-factory', 1200, 790, 0, {s: 1.15, label: 'FORD · CHICAGO', stopAt: 1.3}), X('magnet', 480, 780, 'magnet', {s: 0.8}), TAG('FORD EXPLORER', 1200, 380, 'Ford'), BT('● CHICAGO', 1600, 300, 'Chicago')], {mood: 'danger', source: 'Ford / CBS News: Chicago Explorer plant idled about a week, May 2025'}),
  /* 1 */ S('STUCK IN CHINA.', [X('magnet', 480, 780, 0, {s: 0.8, label: 'ONE SMALL MAGNET'}), X('licence-form', 1320, 810, 'export', {stamp: 'WAITING', hover: true}), BT('● CHINA', 1320, 330, 'China'), RIB('MAY 2025', 'May')], {source: 'Ford CEO Jim Farley, CBS News / Mining.com, June 2025'}),
  /* 2 */ S('A NEW DATE.', [CAL('JAN', 10, 1240, 620, 0, {s: 1.5, sub: 'CHINA’S DATE'}), FLAG('CN', 'CHINA', 520, 600, 'China'), TAG('10 JANUARY', 1240, 290, 'tenth')]),
  /* 3 */ S('NINE DAYS EARLIER.', [CAL('JAN', 10, 1360, 620, 0, {s: 1.3, sub: 'CHINA'}), CAL('JAN', 1, 560, 620, 'nine', {s: 1.3, sub: 'AMERICA'}), TAG('9 DAYS', 960, 380, 'nine days'), BT('A US DEADLINE', 560, 300, 'deadline')]),
  /* 4 */ S('WHY THESE NINE DAYS?', [CAL('JAN', 1, 560, 620, 0, {s: 1.3, sub: 'AMERICA'}), CAL('JAN', 10, 1360, 620, 0, {s: 1.3, sub: 'CHINA'}), BIG('?', 960, 700, 'watching', 260), TAG('9 DAYS', 960, 380, 'nine')], {mood: 'danger'}),
  /* 5 */ S('NOVEMBER 9.', [X('ministry-building', 960, 800, 0, {s: 1.15}), BT('● BEIJING', 520, 330, 'commerce'), RIB('NOV 9, 2026', 'ninth'), STAMP('EXTENDED', 1520, 560, 'announced', 80)], {source: 'China commerce ministry notice, Nov 9, 2026 (via S&P Global, Global Trade Alert)'}),
  /* 6 */ S('SUSPENDED, FOR NOW.', [X('oxide-jars', 560, 780, 0, {label: 'RARE EARTHS'}), TAG('BATTERY MATERIALS', 1320, 520, 'battery'), TAG('PROCESSING EQUIPMENT', 1320, 620, 'processing'), STAMP('SUSPENDED', 1320, 760, 'suspended', 80), RIB('UNTIL 10 JAN', 'tenth')], {source: 'S&P Global, Nov 9, 2026; Benchmark Minerals'}),
  /* 7 */ S('TWO MONTHS.', [CAL('MONTHS', 2, 640, 620, 0, {s: 1.4, sub: 'MORE'}), CARD('2', 'YEARS', 1300, 600, 'Not', {dim: true}), STAMP('NO', 1300, 600, 'years', 110)]),
  /* 8 */ S('START WITH THE MAGNET.', [X('magnet', 960, 760, 0, {s: 1.4}), TAG('RATIONED', 1450, 360, 'rationed')], {mood: 'danger'}),
  // ---------------------------------------------------------------- 01 THE SEVENTEEN METALS
  /* 9 */ S('SEVENTEEN METALS.', [X('oxide-jars', 960, 780, 0, {jars: ['La', 'Ce', 'Pr', 'Nd', 'Sm', 'Dy', 'Tb'], stepS: 0.2, s: 1.1, label: 'RARE EARTHS'}), TAG('17 METALS', 960, 330, 'seventeen')]),
  /* 10 */ S('NOT ACTUALLY RARE.', [X('rare-earth-mine', 960, 780, 0, {mode: 'rock', mixAt: 3.0, s: 1.3, label: 'ONE ROCK, ALL MIXED'}), TAG('NOT RARE', 560, 360, 'rare'), BT('BURIED · MIXED', 1380, 360, 'buried')]),
  /* 11 */ S('MANY ROUNDS.', [X('separation-plant', 960, 790, 0, {n: 5, counter: 'MANY ROUNDS OF CHEMISTRY', s: 1.1, split: false}), BT('PULL ONE METAL OUT', 560, 300, 'pull')]),
  /* 12 */ S('THE STRONGEST MAGNETS.', [X('magnet', 960, 790, 0, {chips: ['Nd', 'Pr'], chipAt: [1.2, 2.0], s: 1.2}), TAG('STRONGEST IN EVERYDAY USE', 1300, 300, 'strongest')]),
  /* 13 */ S('THE HEAT PROBLEM.', [X('magnet', 600, 790, 0, {chips: ['Dy'], chipAt: [0.5], hot: true, hotAt: 3.2}), X('ev-motor', 1360, 800, 'motor', {hot: true, s: 0.9}), TAG('RUNNING HOT', 1360, 320, 'hot')]),
  /* 14 */ S('INSIDE THE CAR.', [X('ev-motor', 960, 800, 0, {car: true, carAt: 0.2, s: 1.4}), X('magnet', 1640, 790, 'magnet ring', {s: 0.5}), TAG('MAGNET RING', 1560, 330, 'magnet ring'), BT('SPINNING ROTOR', 480, 330, 'rotor')]),
  /* 15 */ S('ABOUT 1.5 KG.', [X('magnet', 600, 790, 0, {label: '≈ 1.5 KG PER CAR'}), X('ev-motor', 1360, 800, 'electric car', {car: true, s: 0.95}), BT('ONE DATA REVIEW', 960, 330, 'data review'), HEDGE('data review')], {source: 'Thunder Said Energy data review (average; range 0 to 4 kg per car)'}),
  /* 16 */ S('THE F-35.', [X('fighter-jet', 900, 640, 0, {label: 'F-35', litAt: 3.0, weight: '417 KG', weightAt: 5.4, s: 1.3}), X('magnet', 1560, 820, 'rare earth', {n: 3, s: 0.6}), HEDGE('widely')], {source: 'Widely quoted figure; origin traced by Adamas Intelligence'}),
  /* 17 */ S('WHERE IS IT FROM?', [X('magnet', 960, 760, 0, {n: 5, q: true, qAt: 0.9, label: '417 KG?'})], {mood: 'danger'}),
  /* 18 */ S('ONE REPORT.', [{p: 'letter', header: 'PENTAGON REPORT · 2012', lines: ['F-35 MATERIALS', 'RARE EARTH CONTENT', 'NOT RELEASED'], x: 600, y: 560, at: 0}, X('pentagon', 1340, 800, 'Pentagon', {s: 0.9}), STAMP('NEVER MADE PUBLIC', 620, 640, 'public', 66), BT('ADAMAS INTELLIGENCE', 1340, 360, 'Adamas'), HEDGE('research')], {source: "Adamas Intelligence, 'How much rare earths does an F-35 really contain'"}),
  /* 19 */ S('A ROUGH GUIDE.', [X('magnet', 960, 760, 0, {n: 5, label: 'MAGNETS INSIDE'}), STAMP('ROUGH GUIDE', 960, 420, 'rough', 90), BT('NOT A FACT', 1500, 600, 'not a fact')]),
  /* 20 */ S('WHO MINES IT.', [X('rare-earth-mine', 680, 790, 0, {label: 'CHINA', tag: 'MINED IN 2024'}), BIG('≈60%', 1340, 640, 'sixty', 200), BT('IEA · 2024 DATA', 1340, 360, 'Energy Agency')], {mood: 'facts', source: 'International Energy Agency, 2024 data (via S&P Global)'}),
  /* 21 */ S('WHO REFINES IT.', [X('separation-plant', 680, 790, 0, {n: 4, label: 'REFINING', split: false}), BIG('≈91%', 1340, 640, 'ninety-one', 220), BT('MINED: ≈60%', 1340, 360, 0)], {mood: 'facts', source: 'International Energy Agency, 2024 data (via S&P Global)'}),
  /* 22 */ S('MORE THAN ITS MINES.', [X('rare-earth-mine', 560, 790, 0, {tag: 'MINES: 60%'}), {p: 'arrow', x: 860, y: 560, x2: 1180, y2: 560, at: 'control'}, BIG('91%', 1400, 640, 'control', 200), BIG('?', 1020, 420, 'produce', 160)], {mood: 'facts'}),
  // ---------------------------------------------------------------- 02 THE MIDDLE STOP
  /* 23 */ S('THREE STOPS.', [X('rare-earth-mine', 380, 800, 0, {s: 0.72}), X('separation-plant', 960, 800, 'separation', {n: 3, s: 0.75, split: false}), X('magnet', 1540, 800, 'magnet factory', {s: 0.72}), TAG('1 · MINE', 380, 380, 'A mine'), TAG('2 · SEPARATION', 960, 380, 'separation'), TAG('3 · MAGNETS', 1540, 380, 'magnet factory')]),
  /* 24 */ S('STOP 1: THE MINE.', [X('rare-earth-mine', 960, 800, 0, {s: 1.3, tag: 'THE EASY STOP'}), BT('MANY COUNTRIES HAVE ORE', 1300, 300, 'countries')]),
  /* 25 */ S('STOP 2: SEPARATION.', [X('separation-plant', 820, 790, 0, {n: 4, s: 1.1, splitAt: 3.3, label: 'ONE METAL AT A TIME'}), X('oxide-jars', 1620, 790, 'one metal', {jars: ['Nd', 'Pr', 'Dy'], s: 0.6}), BT('MIXED POWDER IN', 420, 330, 'powder')]),
  /* 26 */ S('ROCK IN, JARS OUT.', [X('rare-earth-mine', 420, 800, 0, {mode: 'rock', s: 0.8, label: 'ROCK IN'}), {p: 'arrow', x: 640, y: 640, x2: 900, y2: 640, at: 'goes in'}, X('oxide-jars', 1320, 800, 'Jars', {jars: ['La', 'Ce', 'Nd', 'Pr', 'Dy'], s: 1.1, label: 'SINGLE-METAL OXIDE'})]),
  /* 27 */ S('MELTED, PRESSED, CUT.', [X('oxide-jars', 400, 800, 0, {jars: ['Nd'], lift: 0, liftAt: 0.6}), TAG('MELTED', 760, 380, 'melted'), TAG('PRESSED', 1060, 380, 'pressed'), TAG('CUT', 1340, 380, 'cut into'), X('magnet', 1380, 800, 'magnets', {n: 4, s: 0.9})]),
  /* 28 */ S('THE HEAVY ONES.', [X('oxide-jars', 560, 800, 0, {jars: ['Dy', 'Tb'], s: 1.3, label: 'HEAVY RARE EARTHS'}), BIG('≈99%', 1340, 660, 'ninety-nine', 220), BT('ONE INDUSTRY ESTIMATE', 1340, 380, 'industry estimate'), HEDGE('estimate')], {source: 'Industry estimate, Rare Earth Exchanges (heavy rare earth separation)'}),
  /* 29 */ S('LYNAS.', [X('separation-plant', 660, 790, 0, {n: 2, label: 'LYNAS · MALAYSIA', splitAt: 2.0}), X('oxide-jars', 1380, 790, 'dysprosium', {jars: ['Dy']}), BT('● MALAYSIA', 1380, 360, 'Malaysia'), RIB('MAY 2025', 'May')], {source: 'Lynas Rare Earths, reported by Fastmarkets, Mining Technology'}),
  /* 30 */ S('EIGHT TONNES.', [X('oxide-jars', 960, 790, 0, {jars: ['Dy', 'Tb', 'Dy', 'Tb', 'Dy', 'Tb', 'Dy', 'Tb'], stepS: 0.25, label: '8 TONNES · 3 MONTHS'}), BT('FASTMARKETS', 560, 330, 'Fastmarkets'), RIB('Q1 2026', 'first three')], {source: 'Fastmarkets, reporting on Lynas Q1 2026 output'}),
  /* 31 */ S('FOURTEEN A MONTH.', [X('container-ship', 860, 770, 0, {boxes: 14, dx: 360, travel: 7, s: 1.1, label: 'CHINA → JAPAN'}), TAG('14 TONNES', 560, 340, 'fourteen'), CAL('MONTH', 1, 1620, 460, 'every single month', {s: 0.8, sub: 'EVERY MONTH'}), RIB('2024', '2024')], {source: 'Fastmarkets (China exports to Japan, 2024)'}),
  /* 32 */ S('THE GAP.', [VS([8 / 3, 14], ['8 t', '14 t'], ['LYNAS · IN 3 MONTHS', 'CHINA → JAPAN · 1 MONTH'], 'Fourteen'), BT('PER MONTH: ≈2.7 t vs 14 t', 960, 300, 'Fourteen')], {mood: 'facts'}),
  /* 33 */ S('ONE FORM, ONE FACTORY.', [X('licence-form', 560, 810, 0, {id: 'f', hover: true, stamp: '', s: 0.95}), X('car-factory', 1380, 800, 'car factory', {id: 'c', stopAt: 0.7, s: 0.9}), {p: 'string', from: 'f', to: 'c', at: 'car factory'}, BT('● BEIJING', 560, 300, 'Beijing'), BT('● CHICAGO', 1380, 300, 'Chicago')]),
  /* 34 */ S('THE FORM.', [X('licence-form', 960, 820, 0, {s: 1.3, hover: true, stamp: ''}), BT('HOW DID IT WORK?', 1480, 400, 'work')]),
  // ---------------------------------------------------------------- 03 THE LICENCE FORM
  /* 35 */ S('APRIL 2025.', [X('licence-form', 500, 820, 0, {header: 'EXPORT LICENCE REQUIRED'}), X('oxide-jars', 1260, 560, 'seven', {jars: ['Sm', 'Gd', 'Tb', 'Dy', 'Lu', 'Sc', 'Y'], s: 0.85, stepS: 0.12}), X('magnet', 1260, 820, 'magnets made', {s: 0.6}), RIB('APRIL 2025', 'April')], {source: 'Reuters / CSIS: April 2025 controls on seven medium and heavy rare earths and magnets'}),
  /* 36 */ S('A STAMP FOR EVERY SHIPMENT.', [X('container-ship', 560, 780, 0, {boxes: 9, dx: 160, travel: 4.5, s: 0.85}), X('ministry-building', 1400, 800, 'commerce', {s: 0.85, stamp: 'APPROVAL', stampAt: 1.4}), TAG('STAMP OF APPROVAL', 960, 330, 'approval')]),
  /* 37 */ S('ONE AT A TIME.', [PH(FARLEY, 'JIM FARLEY', 'FORD CEO', 540, 590, 0, {s: 1.2}), X('licence-form', 1320, 820, 'applications', {n: 5, stamp: 'APPROVED', stampAt: 2.6}), TAG('ONE AT A TIME', 1320, 300, 'one at a time')], {source: 'Jim Farley, Ford CEO, as quoted by Mining.com / Fortune, June 2025 · Photo: Ford, CC BY-SA 4.0'}),
  /* 38 */ S('HAND TO MOUTH.', [PH(FARLEY, 'FORD CEO', 'JIM FARLEY', 520, 590, 0, {s: 1.1}), BT('“HAND TO MOUTH”', 520, 300, 'hand to mouth'), X('car-factory', 1320, 800, 'factory', {stopAt: 0.5, stopTag: 'SHUT ≈ 1 WEEK', s: 0.95})], {source: 'Jim Farley, Ford CEO, CBS News, June 2025 · Photo: Ford, CC BY-SA 4.0'}),
  /* 39 */ S('TEMPORARY LICENCES.', [X('licence-form', 960, 820, 0, {n: 3, stamp: 'TEMPORARY', stampAt: 1.2, s: 0.9}), X('magnet', 420, 790, 'magnet suppliers', {s: 0.75}), X('ev-motor', 1500, 800, 'carmakers', {car: true, s: 0.75, label: 'TOP 3 US CARMAKERS'}), RIB('JUNE 2025', 'June')], {source: 'Reuters, June 2025'}),
  /* 40 */ S('LINES STOP.', [X('car-factory', 600, 800, 0, {car: 'hatch', stopAt: 0.9, stopTag: 'SWIFT LINE HALTED', label: 'SUZUKI', s: 0.95}), X('car-factory', 1420, 780, 'plants', {plants: 4, darkAt: 0.4, label: 'EUROPEAN SUPPLIERS', s: 0.9}), RIB('FROM 26 MAY 2025', 'twenty-sixth')], {source: 'Reuters (Suzuki Swift, May 26, 2025); CLEPA (June 4, 2025)'}),
  /* 41 */ S('BEIJING GOES FURTHER.', [CAL('OCT', 9, 560, 620, 0, {s: 1.3, sub: '2025'}), X('ministry-building', 1320, 800, 'Beijing', {stamp: 'NEW RULES', stampAt: 0.8, s: 0.9})], {mood: 'danger', source: 'China commerce ministry announcements, Oct 9, 2025'}),
  /* 42 */ S('ONE PART IN A THOUSAND.', [X('magnet', 540, 790, 0, {s: 0.85, label: 'MADE ANYWHERE'}), X('licence-form', 1340, 820, 'Chinese licence', {header: 'CHINESE LICENCE', s: 0.95}), TAG('0.1% OF VALUE', 960, 380, 'one part in a thousand'), HEDGE('Law firms')], {source: 'Jones Day, Mayer Brown analyses of the Oct 9, 2025 rules'}),
  /* 43 */ S('“LIMITED”.', [X('ministry-building', 600, 800, 0, {s: 0.9}), X('licence-form', 1340, 820, 'licensing', {header: 'MINISTRY STATEMENT', lines: ['SCOPE: LIMITED', 'EASIER LICENSING'], stamp: 'PROMISED', stampAt: 0.6, s: 0.95}), BT('CHINA’S MINISTRY SAYS', 960, 300, 'said')], {source: 'China Ministry of Commerce statement, Oct 2025'}),
  /* 44 */ S('BUSAN.', [TRUMP(560, 600, 'Trump', {r: -3, s: 1.15}), XI(1360, 600, 'Xi', {r: 3, s: 1.15}), TAG('21 DAYS LATER', 960, 760, 0), BT('BUSAN, SOUTH KOREA', 960, 330, 'Busan'), RIB('OCT 30, 2025', 'Twenty-one')], {source: `Al Jazeera, Oct 30, 2025 · ${CR_TX}`}),
  /* 45 */ S('ONE YEAR.', [CAL('YEAR', 1, 560, 620, 0, {s: 1.3, sub: 'SUSPENDED'}), CARD('OCT', 'OCT 2025 EXPANSION', 1320, 600, 'suspend'), STAMP('PAUSED', 1320, 600, 'expansion', 100)], {source: 'White House fact sheet; China commerce ministry, Oct 30 to Nov 7, 2025'}),
  /* 46 */ S('WASHINGTON PAUSES TOO.', [FLAG('US', 'WASHINGTON', 560, 600, 0), CARD('50%', 'AFFILIATES RULE', 1320, 600, 'affiliates', {w: 300}), STAMP('PAUSED', 1320, 600, 'blacklisted', 100), BT('US PAUSES TOO', 960, 300, 'paused')], {source: 'US Commerce BIS affiliates rule pause'}),
  /* 47 */ S('A CLEAN SWAP?', [FLAG('US', 'TARIFFS', 520, 600, 0, {role: 'CUT'}), FLAG('CN', 'METALS', 1400, 600, 'metals'), {p: 'arrow', x: 700, y: 540, x2: 1220, y2: 540, at: 'tariffs'}, {p: 'arrow', x: 1220, y: 680, x2: 700, y2: 680, at: 'metals'}, TAG('CLEAN SWAP?', 960, 330, 'clean swap')]),
  /* 48 */ S('THE APRIL LICENCES STAYED.', [X('licence-form', 600, 820, 0, {header: 'OCT 2025 EXPANSION', band: 'PAUSED', bandAt: 0.6, s: 0.95}), X('licence-form', 1320, 820, 'April', {header: 'APRIL 2025 LICENCES', stamp: 'STILL ON', stampAt: 1.0, s: 0.95}), BT('STILL REQUIRED', 1320, 300, 'go away')], {mood: 'danger', source: 'Bloomberg Law; CSIS; Oregon Group'}),
  /* 49 */ S('FLOWING AGAIN?', [X('magnet', 960, 760, 0, {n: 5, q: true, qAt: 1.8, label: 'FLOWING AGAIN?'})]),
  // ---------------------------------------------------------------- 04 TWO READOUTS
  /* 50 */ S('THE BEIJING SUMMIT.', [TRUMP(420, 590, 'Trump', {r: -3}), X('summit-readout', 960, 820, 'summit', {side: 'both', s: 0.75, mark: false}), XI(1500, 590, 'Xi', {r: 3}), RIB('MID-MAY 2026', 'mid-May'), BT('BEIJING', 960, 330, 'Beijing')], {mood: 'facts', source: `Al Jazeera, May 15, 2026; Foreign Policy, May 12, 2026 · ${CR_TX}`}),
  /* 51 */ S('THE US VERSION.', [{p: 'building', kind: 'whitehouse', x: 520, y: 800, at: 0, s: 0.9}, X('oxide-jars', 1320, 780, 'rare earth', {jars: ['Nd', 'Pr', 'Dy'], label: 'PLEDGED TO EASE'}), BT('PROCESSING EQUIPMENT', 1320, 400, 'processing'), HEDGE('said')], {mood: 'facts', source: 'White House fact sheet via S&P Global, May 18, 2026'}),
  /* 52 */ S('THE CHINESE VERSION.', [X('ministry-building', 520, 800, 0, {s: 0.85}), X('summit-readout', 1320, 820, 'summary', {side: 'right', hlAt: 1.0}), X('oxide-jars', 1700, 560, 'Rare earths', {jars: ['?'], empty: true, emptyAt: 0.4, s: 0.6}), RIB('MAY 16, 2026', 'summary')], {mood: 'facts', source: 'China Ministry of Commerce summary, May 16, 2026 (via S&P Global, Mining.com)'}),
  /* 53 */ S('NO DEAL CONFIRMED.', [CARD('NO DEAL', 'MINING.COM', 600, 600, 0, {w: 380, role: 'MAY 2026'}), X('oxide-jars', 1340, 790, 'rare earth', {jars: ['Nd', 'Dy']}), STAMP('NOT CONFIRMED', 1340, 420, 'confirmed', 70)], {mood: 'facts', source: 'Mining.com, May 2026'}),
  /* 54 */ S('TWO READOUTS.', [X('summit-readout', 960, 830, 0, {side: 'both', s: 1.15, hlAt: 0.5}), TAG('SAME MEETING', 960, 300, 'same meeting'), X('oxide-jars', 1640, 600, 'rare earths', {jars: ['Dy'], s: 0.6})], {mood: 'facts'}),
  /* 55 */ S('SHENZHEN.', [TRUMP(560, 600, 'Trump', {r: -3, s: 1.15}), XI(1360, 600, 'Xi', {r: 3, s: 1.15}), BT('SHENZHEN', 960, 330, 'Shenzhen'), RIB('LAST WEEK · NOV 2026', 'Last week')], {source: `CNBC, Nov 20, 2026 · ${CR_TX}`}),
  /* 56 */ S('A DRAFT PLAN.', [CARD('CNBC', 'STABILITY ACTION PLAN', 900, 600, 0, {w: 320, role: 'TO BE DRAFTED'}), STAMP('DRAFT', 1380, 640, 'draft', 90), HEDGE(0)], {source: 'CNBC, Nov 20, 2026'}),
  /* 57 */ S('LEFT OUT AGAIN.', [X('summit-readout', 680, 820, 0, {side: 'right', hlAt: 0.4}), X('oxide-jars', 1300, 800, 'rare earths', {jars: ['Dy', 'Tb'], empty: true, emptyAt: 0.8, s: 0.9}), CAL('JAN', 10, 1560, 470, 'deadline', {s: 0.8, sub: 'NOT SETTLED'}), HEDGE('summary')], {mood: 'facts', source: 'CNBC, Nov 20, 2026; US News, Nov 21, 2026'}),
  /* 58 */ S('FAR BELOW.', [{p: 'card', kind: 'person', name: 'ANALYSTS', role: 'AS REPORTED', x: 440, y: 590, at: 0, s: 0.9}, X('container-ship', 1220, 780, 'shipments', {boxes: 5, ghost: true, s: 1.05, label: 'BELOW PRE-TRADE-WAR LEVELS'}), HEDGE('Analysts')], {source: 'Analyst commentary reported by CNBC and U.S. News, Nov 2026'}),
  /* 59 */ S('WHICH READOUT?', [X('summit-readout', 560, 820, 0, {side: 'both', s: 0.72, mark: false}), X('container-ship', 1360, 780, 'shipped', {boxes: 12, s: 0.9, label: 'WHAT ACTUALLY SHIPPED'}), BT('CUSTOMS DATA', 1360, 330, 'customs data')]),
  // ---------------------------------------------------------------- 05 THE CUSTOMS DATA
  /* 60 */ S('ONE YEAR AFTER BUSAN.', [CARD('CSIS', 'ONE YEAR AFTER BUSAN', 600, 600, 0, {role: 'CSIS REPORT'}), CARD('DATA', 'CHINA’S CUSTOMS', 1320, 600, 'customs', {r: 3}), RIB('NOV 2025 → AUG 2026', 'analysts')], {source: 'CSIS, One Year After Busan: Has China Kept Its Rare Earth Promises?'}),
  /* 61 */ S('TOTAL: −2.5%.', [X('container-ship', 960, 770, 0, {boxes: 21, to: 20, shrinkAt: 3.4, s: 1.3, label: 'TOTAL EXPORTS'}), BIG('−2.5%', 1400, 400, 'two and a half', 150), RIB('10 MONTHS AFTER THE DEAL', 'ten months')], {mood: 'facts', source: 'CSIS One Year After Busan (Nov 2025 to Aug 2026)'}),
  /* 62 */ S('US + JAPAN: −58%.', [X('container-ship', 560, 780, 0, {boxes: 12, to: 5, shrinkAt: 2.6, s: 0.85, label: '→ UNITED STATES'}), X('container-ship', 1360, 780, 'Japan', {boxes: 12, to: 5, shrinkAt: 1.0, s: 0.85, label: '→ JAPAN'}), BIG('−58%', 960, 400, 'fifty-eight', 150)], {mood: 'facts', source: 'CSIS One Year After Busan'}),
  /* 63 */ S('THE DESTINATIONS MOVED.', [VS([2.5, 58], ['−2.5%', '−58%'], ['TOTAL EXPORTS', 'TO US + JAPAN'], 'destinations')], {mood: 'facts'}),
  /* 64 */ S('SAME DATA, TWO READINGS.', [CARD('GTA', 'GLOBAL TRADE ALERT', 600, 600, 0, {role: 'KEPT ITS WORD OVERALL'}), CARD('CSIS', 'CSIS', 1320, 600, 'differently', {role: 'DESTINATIONS FELL'}), HEDGE(0)], {source: "Global Trade Alert, 'Divide and Rule' report"}),
  /* 65 */ S('MAGNETS: UP AND DOWN.', [X('magnet', 560, 780, 0, {n: 3, label: 'MAGNET EXPORTS +13%'}), X('container-ship', 1360, 780, 'American', {boxes: 12, to: 10, shrinkAt: 1.2, s: 0.85, label: 'US IMPORTS −11%'}), RIB('AFTER THE TRUCE', 'truce')], {source: 'CSIS, Rare Earth Export Restrictions One Year Later'}),
  /* 66 */ S('EUROPE: +60%.', [X('container-ship', 900, 770, 0, {boxes: 14, s: 1.15, label: 'TO EUROPE', dx: 260, travel: 3.2}), BIG('+60%', 1560, 360, 'sixty', 150), FLAG('EU', 'EUROPE', 1560, 640, 'Europe', {s: 0.6})], {source: 'CSIS, Rare Earth Export Restrictions One Year Later'}),
  /* 67 */ S('PAUSE AND SQUEEZE.', [X('ministry-building', 960, 800, 0, {q: true, qAt: 2.6, s: 1.1, stamp: 'PAUSE', stampAt: 1.6}), BT('THE SQUEEZE STAYS', 1520, 560, 'squeeze')], {mood: 'danger'}),
  /* 68 */ S('JAPAN.', [CAL('JAN', 6, 560, 620, 0, {s: 1.2, sub: '2026'}), FLAG('JP', 'JAPAN’S MILITARY', 1320, 600, "Japan's military"), STAMP('DUAL-USE EXPORTS BARRED', 1320, 600, 'barred', 56), RIB('JAN 6, 2026', 'sixth')], {mood: 'danger', source: "Al Jazeera, Jan 7, 2026; CSIS, 'China's Rare Earth Campaign Against Japan'"}),
  /* 69 */ S('LIKE 2010?', [X('container-ship', 600, 780, 0, {boxes: 6, s: 0.9, label: 'HELD UP · 2010'}), X('magnet', 1360, 780, 'magnet', {n: 4, label: 'WAITING'}), HEDGE('reportedly'), RIB('2010 SEA DISPUTE', '2010', 320)], {source: "CSIS; Kitco, May 22, 2026 ('repeat of 2010 showdown')"}),
  /* 70 */ S('ZERO.', [X('oxide-jars', 960, 790, 0, {jars: ['Dy', 'Tb'], empty: true, emptyAt: 3.4, s: 1.4, label: 'TO JAPAN IN 2026: NONE'}), BT('FASTMARKETS · CHINESE CUSTOMS', 960, 330, 0)], {mood: 'danger', source: 'Fastmarkets, citing Chinese customs data'}),
  /* 71 */ S('−82%.', [X('oxide-jars', 600, 790, 0, {jars: ['Dy', 'Dy', 'Dy', 'Dy', 'Dy'], empty: true, emptyFrom: 1, emptyAt: 2.2, label: 'JAPAN’S Dy IMPORTS'}), BIG('−82%', 1360, 640, 'eighty-two', 200), BT('TRENDFORCE', 1360, 360, 'TrendForce'), RIB('H1 2026', 'first half')], {mood: 'danger', source: 'TrendForce, Aug 17, 2026'}),
  /* 72 */ S('CHINA’S CASE.', [FLAG('CN', 'CHINA SAYS', 960, 600, 0), TAG('MILITARY USE', 560, 420, 'military'), TAG('NATIONAL SECURITY', 1380, 420, 'national security')], {source: 'China Ministry of Commerce, Jan 2026 (Al Jazeera, NPR)'}),
  /* 73 */ S('JAPAN’S CASE.', [FLAG('JP', 'TOKYO', 760, 600, 0), STAMP('UNACCEPTABLE', 1300, 600, 'unacceptable', 80), BT('JAPAN SAYS', 760, 300, 0)], {source: 'Malay Mail / Kyodo, Jan 7, 2026'}),
  /* 74 */ S('THE PRICE TAGS.', [X('oxide-jars', 900, 790, 0, {jars: ['Dy', 'Dy', 'Dy', 'Dy'], tags: ['$', '$$', '$$$', '$$$$'], tagAt: 0.6, s: 1.3, label: 'OUTSIDE CHINA'}), {p: 'arrow', x: 1480, y: 760, x2: 1600, y2: 420, at: 'climbed'}], {source: 'Benchmark Minerals Q3 2026 Rare Earths Price Review'}),
  /* 75 */ S('+150%.', [CARD('+150%', 'DY OXIDE · EUROPE', 960, 600, 0, {w: 320}), {p: 'money', x: 420, y: 760, x2: 760, y2: 760, at: 'rose', text: 'PRICE'}, BT('BENCHMARK MINERALS', 1400, 360, 'Benchmark'), RIB('Q3 2026', 'European')], {mood: 'facts', source: 'Benchmark Minerals, Q3 2026 review (Dy oxide CIF Europe +150%)'}),
  /* 76 */ S('$3,500 A KILO.', [CARD('$3,500', 'PER KG · EUROPE', 700, 600, 0, {w: 340}), {p: 'money', x: 1100, y: 640, x2: 1500, y2: 640, at: 'price', text: 'SEPT AVG'}, BT('S&P GLOBAL', 700, 300, 'S&P'), RIB('SEPT 2026', 'September')], {mood: 'facts', source: 'S&P Global, Sept 18, 2026 (Dy oxide CIF Europe avg $3,500/kg)'}),
  /* 77 */ S('$4,100 A KILO.', [VS([3500, 4100], ['$3,500', '$4,100'], ['EUROPE · SEPT AVG', 'N. AMERICA · OCT 30'], 'forty-one'), BT('DY OXIDE · PER KG · PLATTS', 960, 300, 'Platts'), RIB('OCT 30, 2026', 'Platts')], {mood: 'facts', source: 'S&P Global / Platts, Oct 30, 2026 (Dy oxide CIF North America $4,100/kg)'}),
  /* 78 */ S('SIXTEEN TIMES.', [VS([1, 16.3], ['1×', '16×'], ['CHINESE PRICE', 'EUROPE PAYS'], 'sixteen'), BT('SAME METAL', 960, 300, 'same metal')], {mood: 'facts', source: 'Benchmark Minerals Q3 2026 review (CIF Europe about 16.3 times DDP China)'}),
  /* 79 */ S('WHY SIXTEEN TIMES?', [CARD('16×', 'OUTSIDE CHINA', 900, 600, 0, {w: 320, s: 1.2}), BIG('?', 1420, 640, 'why', 260)], {mood: 'danger'}),
  /* 80 */ S('TWO REASONS.', [CARD('1', 'TIGHTLY LICENSED', 560, 600, 0, {role: 'CHINESE SUPPLY'}), X('magnet', 1360, 780, 'magnet makers', {n: 4, label: 'BIDDING FOR EVERY KG'}), TAG('2 · NEW MAGNET MAKERS', 1360, 420, 'magnet makers')], {source: 'Benchmark Minerals; S&P Global (Jan 27, 2026)'}),
  // ---------------------------------------------------------------- 06 THE AMERICAN DEADLINE
  /* 81 */ S('JANUARY 1, 2027.', [CAL('JAN', 1, 560, 620, 0, {s: 1.3, sub: '2027'}), X('pentagon', 1320, 800, 'Pentagon', {page: 'RULE · 1 JAN 2027', pageAt: 0.4, s: 0.9}), RIB('THE OTHER END OF THE NINE DAYS', 'nine days')], {source: 'DFARS 225.7018 / 10 U.S.C. 4872'}),
  /* 82 */ S('MAGNETS FROM CHINA: OUT.', [{p: 'card', kind: 'person', name: 'DEFENSE CONTRACTOR', role: 'US DEFENSE SUPPLIERS', x: 540, y: 590, at: 0}, X('magnet', 1320, 780, 'magnets', {label: 'MINED OR PROCESSED IN CHINA'}), STAMP('NOT ALLOWED', 1320, 460, 'China', 80), HEDGE('Trade press')], {mood: 'danger', source: 'Trade press: Rare Earth Exchanges, JD Supra (final DFARS rule)'}),
  /* 83 */ S('CERTIFY OR LOSE IT.', [CARD('W', 'TUNGSTEN', 400, 600, 0, {s: 0.8}), CARD('Ta', 'TANTALUM', 760, 600, 'tantalum', {s: 0.8}), X('magnet', 1360, 790, 'magnets', {label: 'NOT CERTIFIED'}), STAMP('CONTRACT LOST', 1360, 430, 'lose the contract', 66), HEDGE(0)], {mood: 'danger', source: 'DFARS 252.225-7052, via Rare Earth Exchanges and JD Supra'}),
  /* 84 */ S('A SECOND DELAY?', [CAL('JAN', 1, 760, 620, 0, {s: 1.3, sub: '2027'}), STAMP('2ND DELAY?', 1320, 600, 'second delay', 90), HEDGE('According')], {source: "Adamas Intelligence, 'Defense contractors seek second DFARS delay'"}),
  /* 85 */ S('NOT YET BUILT.', [X('rare-earth-mine', 560, 800, 0, {dotted: true, tag: 'OUTSIDE CHINA'}), {p: 'arrow', x: 860, y: 640, x2: 1100, y2: 640, at: 'to magnet'}, X('magnet', 1360, 790, 'magnet', {dotted: true, label: 'OUTSIDE CHINA'}), BT('DOESN’T EXIST YET', 960, 320, 'exist')], {source: 'Defense contractors, as reported by industry press'}),
  /* 86 */ S('IN TIME?', [CAL('JAN', 1, 900, 620, 0, {s: 1.4, sub: '2027'}), BIG('?', 1400, 640, 'in time', 260)], {mood: 'danger'}),
  /* 87 */ S('$400 MILLION.', [X('pentagon', 520, 800, 0, {s: 0.8}), {p: 'stack', x: 1060, y: 700, at: 'four hundred', n: 4, label: '$400M'}, CARD('MP', 'MP MATERIALS', 1500, 600, 'MP Materials', {s: 0.9}), RIB('JULY 2025', 'July')], {source: 'US Dept of Defense / MP Materials, July 10, 2025'}),
  /* 88 */ S('MOUNTAIN PASS.', [X('rare-earth-mine', 960, 800, 0, {label: 'MOUNTAIN PASS', s: 1.35}), BT('● CALIFORNIA', 1480, 330, 'California')], {source: 'MP Materials (Mountain Pass, California)'}),
  /* 89 */ S('A PRICE FLOOR.', [X('magnet', 1000, 780, 0, {chips: ['Nd', 'Pr'], chipAt: [5.2, 5.6], label: 'FLOOR: $110 / KG'}), X('pentagon', 420, 800, 'Pentagon', {dim: true, s: 0.6}), STAMP('10 YEARS', 1500, 520, 'ten-year', 90)], {source: 'Nasdaq / Columbia Center on Global Energy Policy, July 2025'}),
  /* 90 */ S('UNDER $60.', [VS([110, 60], ['$110', '<$60'], ['US FLOOR · PER KG', 'CHINESE PRICE'], 'Chinese price', {hot: 0}), HEDGE('analysis')], {mood: 'facts', source: 'Columbia Center on Global Energy Policy; Nasdaq'}),
  /* 91 */ S('THE NEW MAGNET PLANT.', [X('magnet', 1040, 780, 0, {n: 6, label: '10,000 TONNES A YEAR'}), CARD('MP', 'MP MATERIALS 10X', 380, 560, 0, {s: 0.8}), RIB('DUE 2028', '2028')], {source: 'MP Materials 10X facility (commissioning 2028, 10,000 t)'}),
  /* 92 */ S('MORE THAN A YEAR LATE.', [CAL('JAN', 1, 560, 620, 0, {s: 1.2, sub: '2027 · BAN'}), CARD('2028', 'MAGNET PLANT', 1360, 600, 'year after', {w: 300}), {p: 'arrow', x: 760, y: 560, x2: 1180, y2: 560, at: 'year after'}, TAG('MORE THAN A YEAR', 960, 330, 'more than a year')]),
  /* 93 */ S('THE GAP.', [CAL('JAN', 1, 500, 620, 0, {s: 1.2, sub: 'US BAN'}), CAL('JAN', 10, 1420, 620, 'nine days later', {s: 1.2, sub: 'PAUSE ENDS'}), STAMP('THE GAP', 960, 600, 'supply', 100), TAG('9 DAYS', 960, 330, 'nine days')], {mood: 'danger'}),
  /* 94 */ S('THE TENTH.', [X('ministry-building', 900, 800, 0, {q: true, qAt: 1.0, s: 1.1}), CAL('JAN', 10, 1600, 470, 0, {s: 0.8})], {mood: 'danger'}),
  // ---------------------------------------------------------------- 07 THREE ENDINGS
  /* 95 */ S('ENDING ONE.', [CARD('1', 'ANOTHER EXTENSION', 560, 600, 0, {s: 1.05}), CARD('2', 'ENDING TWO', 960, 600, 0, {dim: true, s: 0.85}), CARD('3', 'ENDING THREE', 1360, 600, 0, {dim: true, s: 0.85}), TAG('ENDING 1', 560, 300, 'First')]),
  /* 96 */ S('NOT SURE.', [{p: 'building', kind: 'treasury', x: 480, y: 800, at: 0, s: 0.85}, PH(BESSENT, 'SCOTT BESSENT', 'TREASURY SECRETARY', 1000, 590, 'Bessent', {s: 1.15}), TAG('BIGGER DEAL?', 1500, 460, 'bigger deal'), BT('ANOTHER EXTENSION?', 1500, 560, 'another extension'), RIB('SEPT 2026', 'September')], {source: 'Korea Times / Bloomberg, Sept 24, 2026 · Photo: US Treasury, public domain'}),
  /* 97 */ S('ENDING TWO.', [CARD('1', 'ENDING ONE', 500, 600, 0, {dim: true, s: 0.85}), CARD('2', 'CONTROLS SNAP BACK', 960, 600, 0, {s: 1.1}), CARD('3', 'ENDING THREE', 1420, 600, 0, {dim: true, s: 0.85}), STAMP('SNAP BACK', 960, 560, 'snap back', 100)], {mood: 'danger'}),
  /* 98 */ S('THE 0.1% RULE RETURNS.', [CAL('OCT', 9, 600, 620, 0, {s: 1.2, sub: '2025 RULES'}), CARD('0.1%', 'OF A PRODUCT’S VALUE', 1320, 600, 'one-part', {w: 320}), HEDGE(0)], {mood: 'danger', source: 'Jones Day / Mayer Brown (Oct 2025 rules)'}),
  /* 99 */ S('CARS ALREADY BUILT.', [X('ev-motor', 560, 800, 0, {car: true, s: 0.9, label: 'ALREADY BUILT'}), X('licence-form', 1320, 820, 'licences', {hover: true, stamp: '', s: 0.9}), BT('EUROPE · ASIA', 560, 330, 'Europe and Asia'), HEDGE(0)], {source: 'Law-firm reading of the Oct 2025 rule'}),
  /* 100 */ S('CHICAGO, AGAIN?', [X('car-factory', 960, 800, 0, {stopAt: 1.4, s: 1.3, label: 'CHICAGO', stopTag: 'AGAIN?'})], {mood: 'danger'}),
  /* 101 */ S('ENDING THREE.', [X('licence-form', 960, 820, 0, {n: 6, stamp: 'SLOWER', stampAt: 3.8, s: 1.05}), TAG('ENDING 3', 520, 330, 'Third'), BT('NOTHING ANNOUNCED', 1440, 330, 'announced')]),
  /* 102 */ S('ALREADY HAPPENING?', [X('container-ship', 600, 780, 0, {boxes: 15, to: 8, shrinkAt: 2.4, s: 0.9, label: 'MAGNET SHIPMENTS'}), X('magnet', 1380, 780, 'magnet', {n: 3}), BT('CUSTOMS DATA', 960, 330, 'customs data')], {source: 'CSIS One Year After Busan'}),
  /* 103 */ S('PAUSE AND CONTROL.', [CARD('II', 'THE PAUSE', 560, 600, 0, {role: 'KEEPS TALKS ALIVE'}), X('licence-form', 1320, 820, 'licence form', {hover: true, stamp: '', s: 0.95, label: 'KEEPS THE CONTROL'}), HEDGE('Analysts')], {source: 'Analyst reading; see CSIS and Foreign Policy (Sept 22, 2026)'}),
  /* 104 */ S('BEIJING’S VIEW.', [X('ministry-building', 600, 800, 0, {s: 0.95}), FLAG('CN', 'CHINA’S VIEW', 1360, 600, 'normal tool', {role: 'A NORMAL TOOL'}), TAG('NATIONAL SECURITY', 1360, 300, 'national security'), BT('NON-PROLIFERATION', 960, 300, 'non-proliferation')], {source: 'China Ministry of Commerce (Oct 2025; June 2026)'}),
  /* 105 */ S('WASHINGTON AND TOKYO.', [FLAG('US', 'WASHINGTON', 400, 600, 0, {s: 0.8}), FLAG('JP', 'TOKYO', 720, 600, 'Tokyo', {s: 0.8}), X('car-factory', 1360, 800, 'factory', {stopAt: 0.6, stopTag: 'ONE AT A TIME', s: 0.9}), TAG('PRESSURE', 960, 300, 'pressure')]),
  /* 106 */ S('BUILD AROUND IT?', [X('magnet', 960, 780, 0, {q: true, qAt: 1.5, label: 'CHINESE MAGNETS', s: 1.2}), BT('BUILD AROUND?', 1460, 340, 'build around')], {mood: 'danger'}),
  /* 107 */ S('NO RARE EARTHS?', [X('ev-motor', 960, 800, 0, {noMagnet: true, s: 1.2, label: 'TESLA · NEW MOTOR'}), X('magnet', 1560, 790, 'rare earths', {dotted: true, s: 0.6}), HEDGE('reported'), RIB('SEPT 2026', 'September', 320)], {source: 'Electrek, Sept 4, 2026'}),
  /* 108 */ S('A BIGGER LYNAS PLANT.', [X('separation-plant', 560, 790, 0, {n: 2, s: 0.8, label: 'TODAY', split: false}), X('separation-plant', 1300, 790, 'bigger', {n: 4, s: 0.9, label: 'HEAVY RARE EARTH PLANT'}), BT('● MALAYSIA', 960, 330, 'Malaysia'), TAG('WITHIN TWO YEARS', 1300, 440, 'within two years')], {source: 'Lynas Rare Earths / Mining Technology; Malay Mail, April 9, 2026'}),
  /* 109 */ S('FOR YEARS.', [CARD('BMI', 'RESEARCH FIRM', 600, 600, 0), STAMP('FOR YEARS', 1300, 600, 'years', 100), BT('CHINA’S GRIP', 1300, 360, 'grip')], {source: 'BMI (Fitch Solutions) via Mining.com, May 2026'}),
  /* 110 */ S('NOT BY THE TENTH.', [X('magnet', 660, 780, 0, {n: 3, label: 'NOT ROLLING YET'}), CAL('JAN', 10, 1380, 620, 0, {s: 1.1})]),
  /* 111 */ S('WATCH THREE THINGS.', [X('licence-form', 420, 820, 'licences', {stamp: 'APPROVED?', stampAt: 0.8, s: 0.8}), X('oxide-jars', 960, 800, 'dysprosium', {jars: ['Dy'], tags: ['$?'], tagAt: 0.4, s: 1.1, label: 'DY PRICE'}), CAL('MEET', 1, 1500, 620, 'meeting', {sub: 'NEW DATE?'}), TAG('WATCH 3 THINGS', 960, 300, 'three things')]),
  /* 112 */ S('OUR FORECAST.', [X('ministry-building', 900, 800, 0, {stamp: 'EXTENDED', stampAt: 1.0, s: 1.1}), TAG('OUR FORECAST', 1520, 400, 'forecast')], {source: 'Our forecast (opinion)'}),
  /* 113 */ S('WEEKS VERSUS YEARS.', [CAL('WEEKS', 3, 560, 620, 0, {s: 1.1, sub: 'EACH EXTENSION'}), X('magnet', 1340, 790, 'magnet plants', {n: 3, dotted: true, label: 'PLANTS NEED YEARS'})]),
  /* 114 */ S('IN YOUR DRIVEWAY.', [X('ev-motor', 900, 800, 0, {car: true, s: 1.4, label: 'IN YOUR DRIVEWAY'}), X('magnet', 1600, 790, 'magnets', {s: 0.55})]),
  /* 115 */ S('WHICH ENDING?', [X('ministry-building', 900, 800, 0, {q: true, qAt: 2.6, s: 1.1}), BT('WHICH ENDING?', 1540, 420, 'which ending')], {mood: 'danger'}),
  /* 116 */ S('THE TENTH OF JANUARY.', [CAL('JAN', 10, 600, 620, 0, {s: 1.3, sub: 'NEXT DATE'}), X('licence-form', 1320, 820, 'licence', {hover: true, stamp: '', s: 0.95})], {mood: 'danger'}),
];

const CHAPTERS: [number, string, Mood][] = [
  [0, '00 / NINE DAYS', 'context'], [9, '01 / THE SEVENTEEN METALS', 'context'], [23, '02 / THE MIDDLE STOP', 'facts'],
  [35, '03 / THE LICENCE FORM', 'context'], [50, '04 / TWO READOUTS', 'context'], [60, '05 / THE CUSTOMS DATA', 'context'],
  [81, '06 / THE AMERICAN DEADLINE', 'context'], [95, '07 / THREE ENDINGS', 'context'],
];
const KEY = /^(china|china's|chinese|beijing|magnets?|licen[cs]es?|rare|earths?|dysprosium|neodymium|pentagon|ford|trump|xi|japan|tenth|january|nine|paused?|ending)[.,?!"’']*$/i;

type Line = {text: string; start: number; speechEnd: number; next: number};

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== SPECS.length) throw new Error(`ep004: timing has ${t.length} lines, specs ${SPECS.length}`);
  return t.map((line, i) => {
    const ch = [...CHAPTERS].reverse().find(([s]) => i >= s)!;
    const end = i + 1 < t.length ? t[i + 1].start : line.next;
    const start = i === 0 ? 0 : line.start;
    const sp = SPECS[i];
    return {
      template: 'recipe', recipe: 'compose', items: sp.items, title: sp.title, sub: sp.sub, source: sp.source,
      mood: sp.mood ?? ch[2], chapter: ch[1], caption: line.text,
      highlight: line.text.split(' ').filter((w) => KEY.test(w) || /\d/.test(w)),
      seconds: end - start, speak: line.speechEnd - start, line: i, part: 0,
      backdrop: i >= 9 && i <= 34 ? 'strata' : 'radar', // owner: Radar + Strata, dimmed (Strata = chapters 01-02, the ground the metals come from)
    } as Scene;
  });
};
