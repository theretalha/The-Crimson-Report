import type {Scene} from '../types';
import type {Mood} from '../theme';
import TIMING from './ep004-timing.json';

// EP 004 v3 (Dec 3, 2026): rare earth deadline in the Investigative Cinema style. Built 1:1 from episodes/004-rare-earth-deadline/shot-list.md
// (line numbers = L<N>). One compose scene spans lines a..b; items land on their narrated word `at`.
// Look: four colours rotated per chapter (DIRECTOR-NOTES 54), motion mode and match-cut continuity (53/55), no captions (48), no chapter sound (57).
type Spec = {a: number; b: number; title: string; items: any[]; source?: string; fx?: boolean; why?: string; component?: string; part?: number};
type It = Record<string, any>;

const PH = 'assets/ep004/photos/';
const FL = 'assets/ep004/flags/';
const MAP_WORLD = 'assets/ep004/maps/world-map.svg';
const photo = (file: string, name: string, role: string, x: number, at: any = 0, extra: It = {}): It => ({p: 'card', kind: 'photo', src: PH + file, name, role, x, y: 540, at, s: 1.05, ...extra});
const flag = (file: string, name: string, x: number, y = 600, at: any = 0, extra: It = {}): It => ({p: 'card', kind: 'photo', fit: 'meet', src: FL + file, name, x, y, at, s: 0.8, ...extra});
const tag = (text: string, x: number, y: number, at: any = 0, extra: It = {}): It => ({p: 'tag', text, x, y, at, ...extra});
const big = (text: string, x: number, y: number, at: any = 0, size = 260, extra: It = {}): It => ({p: 'text', text, x, y, at, size, color: '#F2EEE6', ...extra});
const stamp = (text: string, x: number, y: number, at: any = 0.3, size = 100, extra: It = {}): It => ({p: 'stamp', text, x, y, r: -8, at, size, ...extra});
const cal = (label: string, sub: string, x: number, at: any = 0, extra: It = {}): It => ({p: 'calendar', label, sub, flips: 1, x, y: 560, at, s: 1.3, ...extra});
const cmp = (vals: number[], nums: string[], labels: string[], then: any, extra: It = {}): It => ({p: 'compare', x: 960, y: 800, vals, nums, labels, hot: 1, then, at: 0, ...extra});

const SPECS: Spec[] = [
  // ---- CHAPTER 0: ONE MISSING MAGNET (navy) ----
  {a: 0, b: 0, title: 'MAY 2025 · CHICAGO.', fx: true, source: 'CBS News; KBB (NYT); Fortune, May 2025', items: [
    {p: 'ep004.car-factory', x: 1000, y: 800, at: 'Ford', stopAt: 2.2, label: 'FORD · CHICAGO', stopTag: 'ONE WEEK', s: 0.95},
    {p: 'ep004.magnet', x: 420, y: 780, at: 'magnet', s: 0.7, label: 'ONE MISSING MAGNET'},
  ]},
  {a: 1, b: 1, title: 'A MAGNET.', items: [
    {p: 'ep004.magnet', x: 960, y: 780, at: 'magnet', s: 1.35},
    tag('NOT AN ENGINE · NOT A CHIP', 960, 320, 'engine'),
  ]},
  {a: 2, b: 2, title: 'THE HOLD-UP: A LICENCE.', source: 'CBS News; Farley interviews, 2025', items: [
    {p: 'ep004.magnet', x: 520, y: 780, at: 0, s: 0.8},
    {p: 'ep004.licence-form', x: 1380, y: 820, at: 'licence', header: 'EXPORT LICENCE', stamp: 'PENDING', stampAt: 1.4, s: 0.95},
  ]},
  {a: 3, b: 3, title: 'JANUARY 2027.', items: [cal('JAN', '2027', 960, 'calendar', {s: 1.5})]},
  {a: 4, b: 4, title: 'JAN 1 · THE PENTAGON RULE.', source: 'DFARS 252.225-7052; Federal Register 2024-11513', items: [
    cal('JAN', '1', 480, 0, {s: 1.2}),
    {p: 'ep004.pentagon', x: 1360, y: 800, at: 'Pentagon', page: 'NEW RULE', pageAt: 1.4, s: 0.95},
    {p: 'ep004.magnet', x: 920, y: 800, at: 'magnets', s: 0.7},
  ]},
  {a: 5, b: 5, title: 'NINE DAYS LATER.', source: 'MOFCOM via S&P Global, Nov 9, 2026', items: [
    cal('JAN', '10', 480, 0, {flips: 9, s: 1.2}),
    {p: 'ep004.licence-form', x: 1360, y: 820, at: 'pause', header: 'PAUSE ENDS', stamp: 'JAN 10', stampAt: 1.6, s: 0.95},
  ]},
  {why: "the door is Washington walking away from its supplier; the line says 'turns away'", a: 6, b: 6, title: 'WHO BLINKS?', items: [
    {p: 'door', x: 480, y: 800, at: 'turns', label: 'WASHINGTON'},
    {p: 'ep004.container-ship', x: 1300, y: 780, at: 'supplier', boxes: 8, s: 0.9, label: 'THE SUPPLIER IT CAN\'T YET REPLACE'},
    tag('BEIJING · HAND ON THE SWITCH', 1300, 330, 'switch'),
  ]},
  {a: 7, b: 7, title: 'MIAMI · DEC 14.', source: 'Wikipedia 2026 G20 Miami summit; Seoul Economic Daily, Nov 24, 2026 · ACCORDING TO REPORTS', items: [
    photo('donald-trump.jpg', 'DONALD TRUMP', 'PRESIDENT', 560, 'Trump', {s: 1}),
    photo('xi-jinping.jpg', 'XI JINPING', 'PRESIDENT OF CHINA', 1360, 'Xi', {s: 1}),
    tag('G20 · DEC 14-15 · EXPECTED', 960, 270, 'Miami'),
  ]},
  {a: 8, b: 8, title: 'WHO BLINKS FIRST?', items: [
    {p: 'ep004.magnet', x: 960, y: 800, at: 0, s: 1.2},
    big('?', 960, 360, 'walks', 340),
  ]},

  // ---- CHAPTER 1: THE METAL (forest) ----
  {a: 9, b: 9, title: 'START WITH THE MAGNET.', items: [{p: 'ep004.magnet', x: 960, y: 780, at: 'magnet', s: 1.4}]},
  {a: 10, b: 11, title: 'ELECTRICITY IN · MOVEMENT OUT.', items: [
    {p: 'ep004.ev-motor', x: 700, y: 800, at: 'electric motor', s: 1.35},
    {p: 'ep004.magnet', x: 1420, y: 780, at: 'magnet', s: 0.6},
    {p: 'arrow', x: 1240, y: 540, x2: 1560, y2: 540, at: 'Electricity'},
    tag('ELECTRICITY IN', 1240, 470, 'Electricity'), tag('MOVEMENT OUT', 1560, 610, 'Movement'),
  ]},
  {a: 12, b: 12, title: '17 ELEMENTS.', source: 'USGS; IEA', items: [
    {p: 'ep004.oxide-jars', x: 960, y: 790, at: 'seventeen', jars: ['La', 'Ce', 'Pr', 'Nd', 'Sm', 'Gd', 'Dy', 'Tb'], stepS: 0.15, s: 1.1, label: 'THE RARE-EARTH FAMILY · 17'},
  ]},
  {a: 13, b: 14, title: 'NOT RARE · HARD TO SEPARATE.', source: 'USGS (general)', items: [
    {p: 'ep004.oxide-jars', x: 520, y: 790, at: 'rare', jars: ['Nd', 'Dy'], s: 0.9, label: 'ALMOST IDENTICAL'},
    {p: 'ep004.separation-plant', x: 1360, y: 800, at: 'separating', n: 4, s: 0.85, label: 'SEPARATING: HARD'},
    tag('MOST AREN\'T RARE', 520, 330, 'catch'),
  ]},
  {a: 15, b: 15, title: 'THE STRONGEST MAGNETS.', source: 'USGS; IEA', items: [
    {p: 'ep004.oxide-jars', x: 520, y: 790, at: 'Neodymium', jars: ['Nd', 'Pr'], s: 1.0, label: 'Nd + Pr'},
    {p: 'ep004.magnet', x: 1380, y: 780, at: 'magnets', s: 1.0},
  ]},
  {a: 16, b: 16, title: 'DYSPROSIUM: HEAT-PROOF.', source: 'USGS; IEA', items: [
    {p: 'ep004.ev-motor', x: 600, y: 800, at: 'motor', s: 1.1},
    {p: 'ep004.oxide-jars', x: 1360, y: 790, at: 'dysprosium', jars: ['Dy'], s: 1.1, label: 'A PINCH OF Dy'},
  ]},
  {a: 17, b: 17, title: '≈1.5 KG PER ELECTRIC CAR.', source: 'Thunder Said Energy data review · ACCORDING TO REPORTS', items: [
    {p: 'ep004.ev-motor', x: 640, y: 800, at: 0, car: true, s: 1.0, label: 'ONE CAR'},
    big('≈1.5 KG', 1380, 520, 'kilos', 230),
    tag('ONE DATA REVIEW', 1380, 340, 'review'),
  ]},
  {a: 18, b: 18, title: 'WIND TURBINES: BY THE TONNE.', source: 'IEA (general)', items: [
    {p: 'ep004.wind-turbine', x: 960, y: 830, at: 'Wind turbines', s: 0.85, openAt: 1.6},
  ]},
  {a: 19, b: 20, title: '417 KG PER F-35?', source: 'Adamas Intelligence; Rare Earth Exchanges', items: [
    {p: 'ep004.fighter-jet', x: 560, y: 640, at: 'fighter', s: 0.9},
    big('417 KG', 1400, 640, 'Four', 300),
    tag('THE NUMBER EVERYONE QUOTES', 1400, 330, 'number'),
  ]},
  {a: 21, b: 21, title: 'FROM ONE STUDY · 2012.', source: 'Adamas Intelligence; Rare Earth Exchanges · UNCONFIRMED', items: [
    {p: 'ep004.pentagon', x: 520, y: 800, at: 'Pentagon', s: 0.85},
    stamp('NEVER RELEASED', 1300, 640, 'released', 72),
    big('417 KG?', 1380, 400, 'figure', 170),
  ]},
  {a: 22, b: 22, title: 'NOBODY CAN SAY.', source: 'Adamas Intelligence · UNCONFIRMED', items: [
    {p: 'ep004.fighter-jet', x: 960, y: 640, at: 'weapons', s: 0.9},
    big('?', 960, 330, 'jet', 260),
  ]},

  // ---- CHAPTER 2: THE GRIP (plum) ----
  // Chapter 2 is built with the technique scenes (src/scenes/Ep004Scenes.tsx): one infinite-canvas board the camera travels (mine -> separation -> magnet),
  // an animated map flyover for the ore routes and a 2.5D parallax shot of Mountain Pass.
  {a: 23, b: 26, component: 'ep004.canvas', part: 1, title: 'FOLLOW IT FROM THE GROUND.', source: 'IEA via S&P Global (2024)', items: []},
  {a: 27, b: 27, component: 'ep004.map', title: 'ORE → SEPARATION PLANTS.', source: 'USGS Mineral Commodity Summaries', items: []},
  {a: 28, b: 28, component: 'ep004.canvas', part: 2, title: 'MOST PLANTS ARE IN CHINA.', source: 'General history (Mountain Pass separation closed 2002)', items: []},
  {a: 29, b: 30, component: 'ep004.parallax', title: 'MOUNTAIN PASS → CHINA.', source: 'MP Materials Q1 2025 10-Q (SEC)', items: []},
  {a: 31, b: 36, component: 'ep004.canvas', part: 3, title: 'THE GRIP IS IN THE MIDDLE.', source: 'Rare Earth Exchanges (industry estimate, UNCONFIRMED); Lynas; Fastmarkets', items: []},

  // ---- CHAPTER 3: THE PAPERWORK (slate) ----
  {a: 37, b: 37, title: 'APRIL 2025.', items: [
    cal('APR', '2025', 520, 'April'),
    {p: 'ep004.rare-earth-mine', x: 1380, y: 800, at: 'mine', s: 0.8, label: 'STILL OPEN'},
  ]},
  {a: 38, b: 38, title: 'LICENCES ON 7 RARE EARTHS.', source: 'CSIS; Bloomberg Law; AP', items: [
    {p: 'ep004.licence-form', x: 700, y: 820, at: 'licences', n: 7, header: '7 MEDIUM + HEAVY RARE EARTHS', hover: true, s: 0.95},
    {p: 'ep004.magnet', x: 1500, y: 780, at: 'magnets', s: 0.8, label: 'AND THE MAGNETS'},
  ]},
  {a: 39, b: 39, title: 'NOTHING WAS BANNED.', source: 'CSIS', items: [
    {p: 'ep004.container-ship', x: 1300, y: 780, at: 'shipment', boxes: 6, s: 0.85},
    {p: 'ep004.licence-form', x: 520, y: 820, at: 'licence', header: 'SIGNATURE NEEDED', stamp: 'WAITING', stampAt: 2.0, s: 0.9},
  ]},
  {a: 40, b: 41, title: 'FORD: HAND TO MOUTH.', source: 'Mining.com; CBS News; Fortune', items: [
    photo('jim-farley.jpg', 'JIM FARLEY', 'CEO · FORD', 560, 'Farley'),
    {p: 'ep004.licence-form', x: 1380, y: 820, at: 'approvals', n: 3, hover: true, header: 'ONE AT A TIME', s: 0.9},
    tag('"HAND TO MOUTH"', 1380, 300, 'hand'),
  ]},
  {a: 42, b: 42, title: 'SUZUKI SWIFT · MAY 26.', source: 'Reuters (snippet) · ACCORDING TO REPORTS', items: [
    {p: 'ep004.car-factory', x: 960, y: 800, at: 'Suzuki', stopAt: 1.6, label: 'SUZUKI SWIFT · JAPAN', stopTag: 'MAY 26, 2025', s: 0.95},
  ]},
  {a: 43, b: 43, title: 'EUROPE: LINES SHUT.', source: 'CLEPA statement, June 4, 2025', items: [
    {p: 'ep004.car-factory', x: 420, y: 800, at: 'June', stopAt: 1.2, s: 0.6, label: 'SUPPLIER'},
    {p: 'ep004.car-factory', x: 960, y: 800, at: 'suppliers', stopAt: 2.0, s: 0.6, label: 'SUPPLIER'},
    {p: 'ep004.car-factory', x: 1500, y: 800, at: 'production', stopAt: 2.8, s: 0.6, label: 'SUPPLIER'},
  ]},
  {a: 44, b: 44, title: 'OCTOBER 2025: FURTHER.', items: [
    cal('OCT', '2025', 520, 'October'),
    {p: 'ep004.licence-form', x: 1380, y: 820, at: 'reached', n: 5, hover: true, header: 'MUCH WIDER', s: 1.0},
  ]},
  {a: 45, b: 45, title: 'THE 0.1% RULE.', source: 'Jones Day; Mayer Brown (law-firm reading) · ACCORDING TO REPORTS', items: [
    {p: 'ep004.licence-form', x: 520, y: 820, at: 'licence', header: 'FOREIGN-MADE GOODS', stamp: '0.1%', stampAt: 1.5, s: 0.95},
    big('0.1%', 1380, 500, 'tenth', 300),
    tag('CHINESE RARE EARTH CONTENT', 1380, 320, 'Chinese'),
  ]},
  {a: 46, b: 46, title: 'A CAR BUILT IN GERMANY?', source: 'Scenario from the 0.1% rule', items: [
    flag('flag-germany.svg', 'GERMANY', 480, 600, 'Germany'),
    {p: 'ep004.car-factory', x: 1280, y: 800, at: 'car', stopAt: -1, s: 0.85, label: 'IN THEORY'},
  ]},
  {a: 47, b: 47, title: '100% TARIFF THREAT.', source: 'Widely reported (S&P 500 about -2.7%, Oct 10, 2025)', items: [
    photo('donald-trump.jpg', 'DONALD TRUMP', 'PRESIDENT', 520, 'Trump', {s: 1}),
    big('100%', 1380, 650, 'hundred', 340),
    tag('TARIFF THREAT · STOCKS FELL', 1380, 320, 'stocks'),
  ]},
  {why: "two governments' claims are weighed side by side: 'limited scope' vs 'coercion' (the next line says both)", a: 48, b: 49, title: 'CHINA vs. THE U.S.', source: 'MOFCOM statement (Oct 2025); Treasury remarks, Oct 15, 2025 (paraphrase)', items: [
    {p: 'scales', x: 960, y: 800, at: 'Beijing', left: 'CHINA: LIMITED SCOPE', right: 'U.S.: COERCION', tilt: 0, s: 1.0},
  ]},
  {a: 50, b: 50, title: 'BUSAN · OCT 30.', source: 'White House fact sheet; Al Jazeera', items: [
    cal('OCT', '30', 480, 'Busan', {s: 1.2}),
    flag('flag-south-korea.svg', 'BUSAN · SOUTH KOREA', 1300, 600, 'Busan'),
    tag('21 DAYS LATER', 960, 280, 'Twenty-one'),
  ]},
  {why: "the U.S. rule that was also paused is shown as a struck-through letter", a: 51, b: 51, title: 'BOTH SIDES PAUSE.', source: 'White House fact sheet', items: [
    {p: 'ep004.licence-form', x: 520, y: 820, at: 'China', header: 'OCT 2025 RULES', stamp: 'PAUSED 1 YEAR', stampAt: 1.2, s: 0.95},
    {p: 'letter', x: 1380, y: 800, at: 'Washington', header: 'U.S. AFFILIATES RULE', lines: ['paused'], strike: [0], w: 520},
  ]},
  {a: 52, b: 52, title: 'JANUARY 10, 2027.', source: 'S&P Global, Nov 9, 2026', items: [cal('JAN', '2027', 960, 'January', {flips: 10, s: 1.5})]},

  // ---- CHAPTER 4: WHO GETS SQUEEZED (navy) ----
  {why: "the flags of Japan and China frame the question of who gets squeezed", a: 53, b: 53, title: 'WHO GETS SQUEEZED?', items: [
    {p: 'ep004.licence-form', x: 960, y: 820, at: 'licence', n: 4, hover: true, header: 'LICENCES', s: 0.95},
    flag('flag-japan.svg', 'JAPAN', 480, 560, 'chooses', {s: 0.7}),
    flag('flag-china.svg', 'CHINA', 1440, 560, 'who', {s: 0.7}),
  ]},
  {a: 54, b: 56, title: 'TOTAL -2.5% · U.S. + JAPAN -58%.', source: 'CSIS "One Year After Busan"', items: [
    cmp([2.5, 58], ['-2.5%', '-58%'], ['ALL CONTROLLED EXPORTS', 'U.S. + JAPAN COMBINED'], 'fifty-eight'),
  ]},
  {a: 57, b: 58, title: 'JAPAN: 1,015 T → 326 T.', source: 'CSIS tonnages', items: [
    flag('flag-japan.svg', 'JAPAN', 480, 520, 'Japan', {s: 0.7}),
    cmp([1015, 326], ['1,015 T', '326 T'], ['JAPAN · BEFORE', 'JAPAN · AFTER'], 'three', {x: 1180}),
  ]},
  {why: "the CSIS comparison shows the U.S. figure beside Japan's", a: 59, b: 59, title: 'THE U.S.: ABOUT FLAT.', source: 'CSIS data · our calculation (U.S. = combined minus Japan)', items: [
    flag('flag-us.svg', 'UNITED STATES', 480, 520, 'America', {s: 0.7}),
    cmp([173, 174], ['≈173 T', '≈174 T'], ['U.S. · BEFORE', 'U.S. · AFTER'], 'flat', {x: 1180}),
    tag('CSIS DATA · OUR CALCULATION', 1480, 470, 0.5, {w: 520}),
  ]},
  {a: 60, b: 60, title: 'WHY JAPAN?', items: [cal('JAN', '2026', 960, 'timing', {s: 1.3}), big('?', 1500, 420, 'Why', 280)]},
  {why: "the licence form is the January ban on dual-use exports to Japanese military users", a: 61, b: 61, title: 'JAN 6: MILITARY USERS BANNED.', source: 'Al Jazeera, Jan 7, 2026; Caixin; Korea Times', items: [
    photo('sanae-takaichi.jpg', 'SANAE TAKAICHI', 'PRIME MINISTER · JAPAN', 560, 'Takaichi', {s: 1}),
    {p: 'ep004.licence-form', x: 1380, y: 820, at: 'banned', header: 'DUAL-USE EXPORTS', stamp: 'MILITARY END USE', stampAt: 1.6, s: 0.95},
  ]},
  {a: 62, b: 62, title: 'JAPAN\'S Dy IMPORTS: -82%.', source: 'TrendForce, Aug 17, 2026', items: [
    {p: 'ep004.oxide-jars', x: 560, y: 790, at: 'dysprosium', jars: ['Dy'], s: 1.1, label: 'DYSPROSIUM'},
    big('-82%', 1400, 650, 'eighty-two', 320),
    tag('FIRST HALF OF 2026', 1400, 320, 'first'),
  ]},
  {a: 63, b: 63, title: '2010: SHIPMENTS REPORTEDLY STALLED.', source: 'CSIS; Kitco · ACCORDING TO REPORTS', items: [
    cal('2010', 'ISLANDS DISPUTE', 520, '2010', {flips: 1}),
    {p: 'ep004.container-ship', x: 1380, y: 780, at: 'stalled', boxes: 6, ghost: true, s: 0.85, label: 'REPORTEDLY STALLED'},
  ]},
  {a: 64, b: 64, title: 'JAPAN HELPED FUND LYNAS.', source: 'Lynas; JOGMEC and Sojitz (2011)', items: [
    flag('flag-japan.svg', 'JAPAN', 520, 580, 'Japan'),
    {p: 'ep004.separation-plant', x: 1380, y: 800, at: 'Lynas', n: 3, s: 0.8, label: 'LYNAS'},
    {p: 'arrow', x: 780, y: 580, x2: 1120, y2: 640, at: 'fund'},
  ]},
  {why: "two governments' positions weighed side by side (Beijing vs Tokyo)", a: 65, b: 67, title: 'BEIJING · TOKYO · THE MONITOR.', source: 'MOFCOM statement; Al Jazeera; Malay Mail; Global Trade Alert', items: [
    {p: 'scales', x: 960, y: 800, at: 'Beijing', left: 'BEIJING: SECURITY', right: 'TOKYO: UNACCEPTABLE', tilt: 0, s: 1.0},
    tag('GLOBAL TRADE ALERT: KEPT ITS WORD (OVERALL)', 960, 280, 'monitor'),
  ]},
  {why: "countries' flags with Japan dimmed: the switch works both ways", a: 68, b: 68, title: 'THE SWITCH WORKS BOTH WAYS.', items: [
    flag('flag-us.svg', 'U.S.', 340, 600, 'countries', {s: 0.6}), flag('flag-germany.svg', 'GERMANY', 700, 600, 'countries', {s: 0.6}),
    flag('flag-japan.svg', 'JAPAN', 1060, 600, 'dim', {s: 0.6, dim: true}), flag('flag-south-korea.svg', 'S. KOREA', 1420, 600, 'countries', {s: 0.6}),
    tag('THE SWITCH', 960, 300, 'switch'),
  ]},

  // ---- CHAPTER 5: AMERICA'S DEADLINE (forest) ----
  {why: "the Pentagon is the 'other date on the calendar': Washington's rule", a: 69, b: 69, title: 'THE OTHER DATE.', items: [
    cal('JAN', '1', 480, 'calendar', {s: 1.2}),
    {p: 'ep004.pentagon', x: 1360, y: 800, at: 'Washington', s: 0.9},
  ]},
  {a: 70, b: 70, title: 'MINED · REFINED · SEPARATED.', source: 'DFARS 252.225-7052; Federal Register 2024-11513', items: [
    {p: 'ep004.pentagon', x: 520, y: 800, at: 'contractors', s: 0.85},
    {p: 'ep004.magnet', x: 1300, y: 780, at: 'magnets', s: 0.9},
    tag('MINED', 1000, 360, 'mined'), tag('REFINED', 1300, 300, 'refined'), tag('SEPARATED', 1600, 360, 'separated'),
    stamp('CHINA', 1300, 560, 'China', 90),
  ]},
  {a: 71, b: 71, title: 'ALSO RUSSIA · IRAN · N. KOREA.', source: 'DFARS 252.225-7052', items: [
    flag('flag-russia.svg', 'RUSSIA', 520, 600, 'Russia'), flag('flag-iran.svg', 'IRAN', 960, 600, 'Iran'), flag('flag-north-korea.svg', 'NORTH KOREA', 1400, 600, 'North'),
  ]},
  {a: 72, b: 72, title: 'SET IN 2021 · NOT MOVED.', source: 'FY2021 NDAA, 10 U.S.C. 4872', items: [
    cal('2021', 'SET BY CONGRESS', 520, '2021'),
    cal('2027', 'DUE', 1380, 'hasn\'t'),
  ]},
  {why: "the contractors' request letter ('reportedly lobbied')", a: 73, b: 73, title: 'NO BLANKET EXTENSION.', source: 'Adamas; Rare Earth Exchanges; Meridian (trade press) · ACCORDING TO REPORTS', items: [
    {p: 'ep004.pentagon', x: 520, y: 800, at: 'contractors', s: 0.85},
    {p: 'letter', x: 1380, y: 800, at: 'lobbied', header: 'REQUEST: SECOND DELAY', lines: ['no blanket extension', 'as of Nov 18'], hl: [1], w: 560},
    tag('REPORTEDLY LOBBIED', 1380, 300, 'reportedly'),
  ]},
  {a: 74, b: 75, title: 'WASHINGTON\'S BET: MP MATERIALS.', source: 'MP release; Nasdaq (July 2025)', items: [
    {p: 'ep004.pentagon', x: 480, y: 800, at: 'plan', s: 0.8},
    {p: 'card', kind: 'text', text: 'MP', name: 'MP MATERIALS', x: 960, y: 540, at: 'company', s: 1.0},
    {p: 'stack', x: 1440, y: 800, n: 5, at: 'four', label: '$400M · JULY 2025'},
  ]},
  {a: 76, b: 76, title: 'MOUNTAIN PASS.', source: 'MP Materials 10-Q', items: [
    {p: 'ep004.rare-earth-mine', x: 960, y: 800, at: 'Mountain', s: 1.0, label: 'MOUNTAIN PASS · MP'},
  ]},
  {a: 77, b: 79, title: '$110 FLOOR vs. < $60.', source: 'MP release; Columbia CGEP · ACCORDING TO REPORTS', items: [
    cmp([110, 60], ['$110/KG', '< $60/KG'], ['U.S. FLOOR · 10 YEARS', 'CHINA · ONE ANALYSIS'], 'sixty'),
    tag('THE PRICE OF INDEPENDENCE', 960, 250, 'double'),
  ]},
  {a: 80, b: 81, title: 'THE PLANT: 2028.', source: 'MP Materials projection (Columbia; Nasdaq)', items: [
    {p: 'ep004.magnet', x: 520, y: 780, at: 'magnet', s: 0.8, label: 'MP MAGNET PLANT'},
    cal('2028', 'PLANNED', 1380, '2028'),
    tag('≈10,000 T / YEAR · PLANNED', 960, 300, 'ten'),
  ]},
  {a: 82, b: 82, title: 'UTAH: RARE EARTHS → URANIUM.', source: 'Oilprice.com, Nov 28, 2026 (company release)', items: [
    {p: 'ep004.separation-plant', x: 960, y: 800, at: 'mill', n: 3, s: 0.85, label: 'ENERGY FUELS · UTAH'},
    tag('DECEMBER · PAUSED', 960, 300, 'pausing'),
  ]},
  {a: 83, b: 84, title: 'DYSPROSIUM: $4,100 / KG.', source: 'S&P Global Platts, via S&P Global, Nov 9, 2026', items: [
    {p: 'ep004.oxide-jars', x: 520, y: 790, at: 'dysprosium', jars: ['Dy'], s: 1.1, label: 'Dy OXIDE'},
    big('$4,100/KG', 1400, 520, 'four', 200),
    tag('CIF NORTH AMERICA · OCT 30', 1400, 340, 'October'),
  ]},
  {a: 85, b: 85, title: 'EUROPE PAYS ≈16×.', source: 'Benchmark Q3 2026 price review', items: [
    cmp([16.3, 1], ['≈16×', '1×'], ['EUROPE', 'INSIDE CHINA'], 'sixteen', {hot: 0}),
  ]},
  {a: 86, b: 86, title: 'THE BILL FOR A SECOND SUPPLY CHAIN.', items: [
    {p: 'stack', x: 960, y: 800, n: 6, at: 'bill', label: 'SECOND SUPPLY CHAIN'},
  ]},

  // ---- CHAPTER 6: NINE DAYS (plum) ----
  {a: 87, b: 87, title: 'THE NINE DAYS.', items: [
    cal('JAN', '1', 480, 'nine', {s: 1.2}),
    cal('JAN', '10', 1380, 'nine', {s: 1.2, flips: 9}),
  ]},
  {a: 88, b: 88, title: 'FIRST: MIAMI.', source: 'Wikipedia 2026 G20 Miami summit; SAN · ACCORDING TO REPORTS', items: [
    photo('donald-trump.jpg', 'DONALD TRUMP', 'PRESIDENT', 560, 'Trump', {s: 1}),
    photo('xi-jinping.jpg', 'XI JINPING', 'PRESIDENT OF CHINA', 1360, 'Xi', {s: 1}),
    tag('G20 · DEC 14-15 · EXPECTED', 960, 270, 'Miami'),
  ]},
  {a: 89, b: 89, title: 'A HINT: JAN 27.', source: 'CASRAI; Seoul Economic Daily; metalscost', items: [
    {p: 'ep004.oxide-jars', x: 960, y: 790, at: 'gallium', jars: ['Ga', 'Ge', 'Sb'], s: 1.1, label: 'PAUSED TO JAN 27'},
    tag('NOV 24', 960, 300, 'November'),
  ]},
  {a: 90, b: 91, title: 'EXTEND, OR THE RULES RETURN.', source: 'Law-firm reading of the 0.1% rule', items: [
    cal('JAN', '10', 520, 'January', {s: 1.1}),
    {p: 'ep004.licence-form', x: 1380, y: 820, at: 'rules', n: 6, hover: true, header: 'OCTOBER RULES', s: 1.0},
  ]},
  {a: 92, b: 92, title: 'ONE MAGNET · ONE MOTOR.', source: 'Scenario from the 0.1% rule ("could")', items: [
    {p: 'ep004.car-factory', x: 420, y: 800, at: 'Germany', stopAt: -1, s: 0.6, label: 'GERMANY'},
    {p: 'ep004.car-factory', x: 960, y: 800, at: 'Japan', stopAt: -1, s: 0.6, label: 'JAPAN'},
    {p: 'ep004.car-factory', x: 1500, y: 800, at: 'U.S.', stopAt: -1, s: 0.6, label: 'U.S.'},
    {p: 'ep004.magnet', x: 780, y: 360, at: 'magnet', s: 0.5, label: 'ONE MAGNET'},
    {p: 'ep004.ev-motor', x: 1220, y: 400, at: 'motor', s: 0.5, label: 'ONE MOTOR'},
  ]},
  {a: 93, b: 93, title: 'Dy PRICES LIKELY JUMP.', source: 'Analyst expectation · UNCONFIRMED', items: [
    {p: 'ep004.oxide-jars', x: 700, y: 790, at: 'Dysprosium', jars: ['Dy'], s: 1.1, label: 'Dy'},
    big('↑', 1380, 500, 'jump', 340),
    tag('LIKELY (ANALYSTS)', 1380, 300, 'likely'),
  ]},
  {why: "Beijing's magnet controls weighed against the U.S. chip controls the line compares them to", a: 94, b: 94, title: 'BEIJING: A NORMAL SECURITY TOOL.', source: 'MOFCOM statements (Oct 2025; June 2026)', items: [
    {p: 'scales', x: 960, y: 800, at: 'Beijing', left: 'CHINA: MAGNET CONTROLS', right: 'U.S.: CHIP CONTROLS', tilt: 0, s: 1.0},
  ]},
  {a: 95, b: 95, title: 'JAN 1 STARTS EITHER WAY.', source: 'DFARS 252.225-7052', items: [
    {p: 'ep004.pentagon', x: 960, y: 800, at: 'Pentagon', s: 1.0},
    cal('JAN', '1', 480, 'January', {s: 1.1}),
  ]},
  {a: 96, b: 96, title: 'BACK TO CHICAGO.', items: [
    {p: 'ep004.car-factory', x: 1000, y: 800, at: 'Chicago', stopAt: 1.5, label: 'FORD · CHICAGO · MAY 2025', s: 0.95},
    {p: 'ep004.magnet', x: 420, y: 780, at: 'magnet', s: 0.7},
  ]},
  {a: 97, b: 97, title: 'READY BEFORE THE SWITCH MOVES?', items: [
    {p: 'ep004.magnet', x: 960, y: 780, at: 'supply', s: 1.2},
    tag('READY?', 960, 320, 'ready'),
  ]},
  {a: 98, b: 98, title: 'NINE DAYS IN JANUARY.', items: [
    cal('JAN', '1', 520, 'Nine', {s: 1.2}),
    cal('JAN', '10', 1380, 'January', {s: 1.2}),
  ]},
];

const CHAPTERS: [number, string, Mood][] = [
  [0, '00 / ONE MISSING MAGNET', 'navy'], [9, '01 / THE METAL', 'forest'], [23, '02 / THE GRIP', 'plum'], [37, '03 / THE PAPERWORK', 'slate'],
  [53, '04 / WHO GETS SQUEEZED', 'navy'], [69, "05 / AMERICA'S DEADLINE", 'forest'], [87, '06 / NINE DAYS', 'plum'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};

// Match-cut continuity (DIRECTOR-NOTES 53/55): a prop that is on screen in the previous scene too starts where it ended (`matchFrom`)
// and glides to its new place instead of popping in again. Tags, stamps, text and arrows are redrawn.
const REDRAW = ['tag', 'stamp', 'text', 'arrow', 'string', 'compare', 'letter'];
const withContinuity = (scenes: Spec[]): Spec[] => scenes.map((sp, k) => {
  if (k === 0) return sp;
  const prev = scenes[k - 1].items;
  const used = new Set<number>();
  const items = sp.items.map((it) => {
    if (REDRAW.includes(it.p) || it.nocarry) return it;
    const j = prev.findIndex((q, qi) => q.p === it.p && !used.has(qi) && q.kind === it.kind && q.src === it.src);
    if (j < 0) return it;
    used.add(j);
    const was = prev[j];
    if (was.x === it.x && was.y === it.y && (was.s ?? 1) === (it.s ?? 1)) return {...it, at: 0};
    return {...it, at: 0, matchFrom: {x: was.x, y: was.y, s: was.s ?? 1, r: was.r ?? 0}, matchDur: 16};
  });
  return {...sp, items};
});

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== 99) throw new Error(`ep004: timing has ${t.length} lines, expected 99`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep004: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== 98) throw new Error(`ep004: scenes end at line ${prev}, expected 98`);
  const specs = withContinuity(SPECS);
  const hasMatch = (k: number) => !!specs[k]?.items.some((it) => it.matchFrom);
  return specs.map((sp, k) => {
    const ch = [...CHAPTERS].reverse().find(([s]) => sp.a >= s)!;
    const start = k === 0 ? 0 : t[sp.a].start;
    const end = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
    const caption = t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' ');
    const items = sp.items.map((it) => (it.p === 'tag' && it.y < 340 ? {...it, y: 340} : it.p === 'text' && it.y < 400 ? {...it, y: 400} : it));
    if (sp.component) {
      const beats = t.slice(sp.a, sp.b + 1).map((l, q) => (q === 0 ? 0 : l.start - start));
      return {
        template: 'component', component: sp.component, board: sp.part, part: 0, beats, title: sp.title, source: sp.source,
        mood: ch[2], chapter: ch[1], caption, captions: false, seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a,
        backdrop: 'dossier', ep: '004', motion: true, smooth: true, quiet: true,
      } as unknown as Scene;
    }
    return {
      template: 'recipe', recipe: 'compose', items, title: sp.title, source: sp.source,
      mood: ch[2], chapter: ch[1], caption, captions: false,
      seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, part: 0,
      why: sp.why, backdrop: 'dossier', ep: '004', fx: sp.fx, motion: true, smooth: hasMatch(k) || hasMatch(k + 1), quiet: true,
    } as Scene;
  });
};
