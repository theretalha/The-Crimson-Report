import type {Scene} from '../types';
import type {Mood} from '../theme';
import TIMING from './ep005-timing.json';

// EP 005 v3 (Dec 3, 2026): ASML and the MATCH Act in the Investigative Cinema style. Built 1:1 from episodes/005-asml-match-act/shot-list.md.
// One compose scene spans lines a..b; items land on their narrated word `at`. Four colours per chapter (DIRECTOR-NOTES 54), motion mode
// and match-cut continuity (53/55), no captions (48), no chapter sound (57). The v1 recorded version is archived in v1-recorded/.
type Spec = {a: number; b: number; title: string; items: any[]; source?: string; fx?: boolean; why?: string; component?: string};
type It = Record<string, any>;

const PH = 'assets/ep005/photos/';
const FL = 'assets/ep005/flags/';
const PHOTO_CREDIT = 'Photos: Wikimedia Commons (credits in assets/ep005/CREDITS.md)';
const photo = (file: string, name: string, role: string, x: number, at: any = 0, extra: It = {}): It => ({p: 'card', kind: 'photo', src: PH + file, name, role, x, y: 540, at, s: 1.05, ...extra});
const flag = (file: string, name: string, x: number, y = 600, at: any = 0, extra: It = {}): It => ({p: 'card', kind: 'photo', fit: 'meet', src: FL + file, name, x, y, at, s: 0.75, ...extra});
const tag = (text: string, x: number, y: number, at: any = 0, extra: It = {}): It => ({p: 'tag', text, x, y, at, ...extra});
const big = (text: string, x: number, y: number, at: any = 0, size = 260): It => ({p: 'text', text, x, y, at, size, color: '#F2EEE6'});
const stamp = (text: string, x: number, y: number, at: any = 0.3, size = 100): It => ({p: 'stamp', text, x, y, r: -8, at, size});
const cal = (label: string, sub: string, x: number, at: any = 0, extra: It = {}): It => ({p: 'calendar', label, sub, flips: 1, x, y: 560, at, s: 1.25, ...extra});
const cmp = (vals: number[], nums: string[], labels: string[], then: any, extra: It = {}): It => ({p: 'compare', x: 960, y: 800, vals, nums, labels, hot: 1, then, at: 0, ...extra});
const days = (x: number, at: any, label: string, extra: It = {}): It => ({p: 'ep005.kinetic', x, y: 540, at, value: 150, suffix: ' DAYS', label, size: 280, ...extra});

const SPECS: Spec[] = [
  // ---- CHAPTER 0: THE CALL FROM BRUSSELS (navy) ----
  {a: 0, b: 0, title: 'NOVEMBER 30 · THE CALL.', component: 'ep005.callmap', source: 'SCMP; Taipei Times; Euronext, Nov 30, 2026', items: []},
  {a: 1, b: 1, title: 'JAMIESON GREER.', source: `SCMP, Nov 30, 2026 · ${PHOTO_CREDIT}`, items: [photo('jamieson-greer.jpg', 'JAMIESON GREER', 'U.S. TRADE REPRESENTATIVE', 960, 'Jamieson', {s: 1.1})]},
  {a: 2, b: 2, title: '"AGREED, NOT IMPOSED."', source: `SCMP; Daily Star, Nov 30, 2026 · ${PHOTO_CREDIT}`, items: [
    photo('maros-sefcovic.jpg', 'MAROŠ ŠEFČOVIČ', 'EU TRADE CHIEF', 560, 'Šefčovič'),
    tag('"CONTROLS BETWEEN ALLIES MUST BE AGREED, NOT IMPOSED"', 1380, 540, 'Controls', {w: 640}),
  ]},
  {why: "'the machine' is the EUV scanner shown banned", a: 3, b: 4, title: 'BANNED FROM CHINA · STILL CHASED?', source: 'ASML.com; Federal Register', items: [
    {p: 'ep005.lithography-rig', x: 520, y: 760, at: 'machine', kind: 'EUV', stamp: 'BANNED', stampAt: 0.9, s: 0.95},
    flag('flag-china.svg', 'CHINA', 1380, 560, 'China'),
    big('?', 960, 300, 'chasing', 280),
  ]},
  {a: 5, b: 6, title: 'NOT THE BOSS OF VELDHOVEN.', source: `Taipei Times; AA; Tweakers, Nov 26, 2026 · ${PHOTO_CREDIT}`, items: [
    photo('sjoerd-sjoerdsma.jpg', 'SJOERD SJOERDSMA', 'DUTCH TRADE MINISTER', 560, 'Sjoerdsma'),
    tag('"THE US IS NOT THE BOSS OF VELDHOVEN"', 1380, 540, 'boss', {w: 600}),
    tag('NOV 26 · THE HAGUE', 1380, 330, 'Hague'),
  ]},
  {a: 7, b: 7, title: 'VELDHOVEN · THE NETHERLANDS.', component: 'ep005.veldhoven', items: []},
  {a: 8, b: 8, title: 'THE MATCH ACT · 150 DAYS.', source: 'Congress.gov H.R. 8170; S. 4281', items: [
    {p: 'ep005.bill-ndaa', x: 460, y: 740, at: 'MATCH', header: 'MATCH ACT', sub: 'BIPARTISAN US BILL', s: 1.1},
    days(1380, 'hundred', 'TO STOP SERVICING', {sub: 'MATCH ACT · COULD'}),
    {p: 'ep005.service-kit', x: 960, y: 850, at: 'servicing', s: 0.5},
  ]},
  {why: "'the machine' = the scanner we are about to open; the doors slide open into chapter 1", a: 9, b: 9, title: 'OPEN THE MACHINE.', items: [{p: 'ep005.lithography-rig', x: 960, y: 760, at: 'machine', kind: 'EUV', s: 1.05}]},

  // ---- CHAPTER 1: THE MACHINE IN VELDHOVEN (forest) ----
  {a: 10, b: 12, title: 'THE EUV SCANNER.', source: 'ASML.com', items: [
    {p: 'ep005.chip-fab', x: 400, y: 770, at: 'cleanroom', s: 0.6, label: 'ASML CLEANROOM'},
    {p: 'ep005.lithography-rig', x: 1100, y: 760, at: 'scanner', kind: 'EUV', s: 1.15, label: 'EUV SCANNER · SIZE OF A CITY BUS'},
    tag('HOW DOES IT MAKE LIGHT?', 960, 300, 'simple'),
  ]},
  {a: 13, b: 17, title: 'FOLLOW THE LIGHT.', component: 'ep005.light', source: 'ASML.com; Brookings; Zeiss', items: []},
  {a: 18, b: 20, title: 'THE LIGHT SOURCE: AMERICAN.', component: 'ep005.cymer', source: 'ASML.com; Cymer; BIS (FDPR, 15 CFR)', items: []},
  {why: "the 2019 block is a Dutch licence; the line says 'kept out of China'", a: 21, b: 21, title: 'SINCE 2019: BLOCKED.', source: 'ASML.com; CSIS', items: [
    {p: 'ep005.lithography-rig', x: 520, y: 760, at: 'EUV', kind: 'EUV', stamp: 'BLOCKED', stampAt: 0.7, s: 0.95},
    {p: 'ep005.licence-form', x: 1380, y: 750, at: '2019', header: 'DUTCH LICENCE · 2019', stamp: 'BLOCKED', stampAt: 0.5, s: 1.0},
  ]},
  {a: 22, b: 22, title: 'HOW DOES CHINA STILL PRINT?', items: [
    {p: 'ep005.cartoon-fab-crew', x: 620, y: 750, at: 'chips', s: 1.05, label: 'CHINESE FAB'},
    big('?', 1400, 420, 'how', 300),
  ]},

  // ---- CHAPTER 2: THE WATER TRICK (plum) ----
  {why: "'an older machine' = the older DUV scanner", a: 23, b: 23, title: 'AN OLDER MACHINE.', items: [
    {p: 'ep005.lithography-rig', x: 960, y: 760, at: 'older', kind: 'DUV', s: 1.0, label: 'DUV · THE OLDER SCANNER'},
  ]},
  {a: 24, b: 25, title: 'LIGHT THROUGH WATER.', source: 'Tom\'s Hardware; EDN', items: [
    {p: 'ep005.water-lens', x: 640, y: 760, at: 'immersion', s: 1.0},
    {p: 'ep005.silicon-wafer', x: 1480, y: 780, at: 'wafer', s: 0.65},
    tag('193 nm · THROUGH PURE WATER', 960, 340, 'light'),
  ]},
  {a: 26, b: 27, title: 'SEVEN NM: ONE WAFER, MANY PASSES.', source: 'Tom\'s Hardware; Asia Times · ACCORDING TO REPORTS', items: [
    {p: 'ep005.water-lens', x: 520, y: 760, at: 'seven', s: 0.8},
    {p: 'ep005.silicon-wafer', x: 1380, y: 760, at: 'wafer', s: 0.95},
    tag('SMIC · MULTI-PATTERNING', 960, 280, 'SMIC'),
  ]},
  {a: 28, b: 28, title: 'BUT IT WORKS.', items: [
    {p: 'ep005.silicon-wafer', x: 960, y: 760, at: 'works', s: 1.1},
    stamp('STILL PRINTS', 1380, 360, 0.4, 100),
  ]},
  {a: 29, b: 30, title: 'A FLEET ALREADY INSIDE CHINA.', component: 'ep005.fleet', source: 'ASML.com; CSIS · ACCORDING TO REPORTS', items: []},
  {a: 31, b: 33, title: 'THE MACHINES NEED ASML.', component: 'ep005.wire', items: []},
  {why: "'lines slow down' = the fab lines of the previous lines", a: 34, b: 34, title: 'DEFECTS CLIMB · LINES SLOW.', items: [
    {p: 'ep005.chip-fab', x: 960, y: 750, at: 'Lines', halted: true, s: 0.95, label: 'DEFECTS CLIMB'},
  ]},
  {a: 35, b: 35, title: 'THE WIRE THE BILL WOULD CUT.', items: [
    {p: 'ep005.service-kit', x: 960, y: 760, at: 'wire', cut: true, stamp: 'NO PARTS', stampAt: 1.3, s: 1.0},
    {p: 'ep005.bill-ndaa', x: 460, y: 740, at: 'MATCH', header: 'MATCH ACT', sub: 'CUTS THE LINK', s: 0.85},
  ]},

  // ---- CHAPTER 3: THE 150-DAY CLOCK (slate) ----
  {a: 36, b: 37, title: 'APRIL 2026 · THE MATCH ACT.', source: `Congress.gov; FDD Action · ${PHOTO_CREDIT}`, items: [
    photo('michael-baumgartner.jpg', 'MICHAEL BAUMGARTNER', 'U.S. HOUSE', 400, 'Baumgartner', {s: 0.95}),
    {p: 'ep005.bill-ndaa', x: 960, y: 740, at: 'MATCH', header: 'MATCH ACT', sub: 'H.R. 8170 · S. 4281', s: 0.9},
    photo('pete-ricketts.jpg', 'PETE RICKETTS', 'U.S. SENATE', 1520, 'Pete', {s: 0.95}),
    cal('APR', '2026', 960, 'April', {s: 0.6, y: 330}),
  ]},
  {a: 38, b: 39, title: 'FRONT COMPANIES · BACK DOORS.', source: `Ricketts release; House.gov, Apr 2026 · ${PHOTO_CREDIT} · CLAIMED`, items: [
    photo('pete-ricketts.jpg', 'PETE RICKETTS', 'U.S. SENATE', 480, 'Ricketts'),
    photo('michael-baumgartner.jpg', 'MICHAEL BAUMGARTNER', 'U.S. HOUSE', 1440, 'Baumgartner'),
    tag('"FRONT COMPANIES"', 480, 250, 'front'), tag('"CLOSES THE BACK DOORS, WITH ALLIES"', 1440, 250, 'closes', {w: 600}),
  ]},
  {a: 40, b: 41, title: 'THE TARGETS: DUV SALES · SERVICING.', source: 'HKTDC; Tom\'s Hardware; Reuters on the revised April draft · ACCORDING TO REPORTS', items: [
    {p: 'ep005.bill-ndaa', x: 520, y: 740, at: 'bill', header: 'MATCH ACT', sub: 'SMIC · HUAWEI · YMTC · CXMT', s: 1.0},
    {p: 'ep005.lithography-rig', x: 1380, y: 760, at: 'DUV', kind: 'DUV', stamp: 'SALES BANNED', stampAt: 1.2, s: 0.9},
    tag('SERVICING: IN REPORTED VERSIONS', 1380, 300, 'servicing'),
  ]},
  {a: 42, b: 45, title: 'THE 150-DAY CLOCK.', component: 'ep005.clock', source: 'House.gov / FDD Action; Congress.gov H.R. 8170', items: []},
  {a: 46, b: 47, title: 'DECEMBER: THE DEFENSE BILL.', source: 'Clash Report; Dealroom; Euronext (late Nov 2026) · ACCORDING TO REPORTS', items: [
    cal('DEC', 'NDAA', 480, 'November'),
    {p: 'ep005.bill-ndaa', x: 1360, y: 740, at: 'weighing', header: 'FY NDAA · DEC', sub: 'MATCH ACT ATTACHED?', stamp: 'WEIGHING', stampAt: 0.9, s: 1.0},
  ]},
  {why: "the report is ASML's annual report, 'look at ASML's books'", a: 48, b: 48, title: 'LOOK AT ASML\'S BOOKS.', items: [
    {p: 'letter', x: 960, y: 800, at: 'books', header: 'ASML · 2025 ANNUAL REPORT', lines: ['net sales', 'installed base management'], hl: [1], w: 560},
  ]},

  // ---- CHAPTER 4: THE MONEY (navy) ----
  {a: 49, b: 50, title: '€32.7B · ABOUT 30% CHINA.', source: 'ASML 2025 Annual Report', items: [
    cmp([32.7, 9.5], ['€32.7B', '≈ €9.5B'], ['TOTAL NET SALES 2025', 'FROM CHINA · ≈30%'], 'thirty'),
  ]},
  {a: 51, b: 53, title: 'SERVICING: €8.19B A YEAR.', source: 'ASML 2025 Annual Report', items: [
    {p: 'letter', x: 520, y: 800, at: 'Installed', header: 'INSTALLED BASE MANAGEMENT', lines: ['servicing + spare parts'], hl: [0], w: 540},
    {p: 'ep005.kinetic', x: 1380, y: 540, at: 'eight', value: 8.19, prefix: '€', suffix: 'B', label: 'IN ONE YEAR', size: 280},
  ]},
  {a: 54, b: 54, title: 'STEADY MONEY.', items: [
    {p: 'ep005.service-kit', x: 960, y: 760, at: 'servicing', s: 1.0, label: 'ONE MACHINE · DECADES OF SERVICE'},
  ]},
  {a: 55, b: 57, title: 'JPMORGAN: ≈ -10% IN 2028.', source: 'JPMorgan note via DutchNews; OnInvest (late 2026) · ACCORDING TO REPORTS', items: [
    cmp([100, 90], ['2028 FORECAST', '≈ -10%'], ['BASE CASE', 'DOWNSIDE · ONE BANK\'S ESTIMATE'], 'ten'),
    {p: 'ep005.bill-ndaa', x: 280, y: 800, at: 'MATCH', header: 'MATCH ACT', sub: 'JPMORGAN MODEL', s: 0.6},
    tag('JPMORGAN · MATCH ACT', 960, 250, 'JPMorgan'),
  ]},
  {why: "Sjoerdsma is the Dutch minister the line names ('the Dutch minister made clear')", a: 58, b: 60, title: 'WHO WRITES DUTCH LAW?', source: `Taipei Times, Nov 26, 2026 · ${PHOTO_CREDIT} · CLAIMED`, items: [
    photo('sjoerd-sjoerdsma.jpg', 'SJOERD SJOERDSMA', 'DUTCH TRADE MINISTER', 520, 'Dutch'),
    {p: 'ep005.bill-ndaa', x: 1380, y: 740, at: 'law', header: 'DUTCH LAW?', sub: 'MATCH ACT', s: 1.0},
    tag('"JEALOUSY"', 1380, 300, 'jealousy'),
  ]},

  // ---- CHAPTER 5: TWO SIDES OF THE WRENCH (forest) ----
  {a: 61, b: 63, title: 'WASHINGTON\'S SIDE.', source: 'House.gov / FDD Action · CLAIMED', items: [
    {p: 'ep005.cartoon-diplomats', x: 560, y: 750, at: 'Washington', mode: 'congress', s: 1.05, label: 'US LAWMAKERS'},
    {p: 'ep005.lithography-rig', x: 1380, y: 760, at: 'DUV', kind: 'DUV', s: 0.9, label: 'CLAIMED: AIDS 7NM AI CHIPS'},
  ]},
  {a: 64, b: 66, title: 'VELDHOVEN\'S SIDE.', source: `Semafor Future Proof, late Nov 2026 · ${PHOTO_CREDIT} · CLAIMED`, items: [
    photo('christophe-fouquet.jpg', 'CHRISTOPHE FOUQUET', 'CEO · ASML', 520, 'Christophe'),
    {p: 'ep005.service-kit', x: 1380, y: 760, at: 'tools', cut: true, s: 0.95, label: 'CHINA R&D 2–3X FASTER'},
  ]},
  {a: 67, b: 68, title: 'SMEE · AND THE RESEARCH BUDGET.', source: 'TrendForce; Tom\'s Hardware', items: [
    {p: 'ep005.lithography-rig', x: 520, y: 760, at: 'scanners', kind: 'DUV', s: 0.85, label: 'SMEE · HOMEGROWN'},
    {p: 'ep005.service-kit', x: 1380, y: 760, at: 'Servicing', s: 0.8, label: 'PAYS FOR HIGH-NA'},
    tag('INTEL · TSMC COUNT ON IT', 1380, 300, 'Intel'),
  ]},
  {a: 69, b: 72, title: 'EUROPE\'S TWO SHIELDS.', source: 'EU Blocking Statute (Reg. 2271/96); Anti-Coercion Instrument (Reg. 2023/2675); EUBizNews; Daily Star, Nov 30, 2026', items: [
    {p: 'ep005.eu-shield', x: 960, y: 740, at: 'Blocking', double: true, s: 1.15, label: 'EU COUNTERMEASURES'},
    tag('RAISED · NOT USED', 960, 270, 'Officials'),
  ]},

  // ---- CHAPTER 6: WHAT HAPPENS NEXT (plum) ----
  {a: 73, b: 77, title: 'THREE PATHS OUT OF DECEMBER.', component: 'ep005.paths', source: `SCMP; Euronext, Nov 30, 2026`, items: []},
  {a: 78, b: 80, title: 'WHO HOLDS THE WRENCH.', component: 'ep005.floor', items: []},
];

const CHAPTERS: [number, string, Mood][] = [
  [0, '00 / THE CALL FROM BRUSSELS', 'navy'], [10, '01 / THE MACHINE IN VELDHOVEN', 'forest'], [23, '02 / THE WATER TRICK', 'plum'], [36, '03 / THE 150-DAY CLOCK', 'slate'],
  [49, '04 / THE MONEY', 'navy'], [61, '05 / TWO SIDES OF THE WRENCH', 'forest'], [73, '06 / WHAT HAPPENS NEXT', 'plum'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};

// Match-cut continuity (DIRECTOR-NOTES 53/55): a prop on screen in the previous scene too starts where it ended and glides to its new place.
const REDRAW = ['tag', 'stamp', 'text', 'arrow', 'string', 'compare', 'letter', 'calendar', 'ep005.kinetic'];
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
  if (t.length !== 81) throw new Error(`ep005: timing has ${t.length} lines, expected 81`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep005: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== 80) throw new Error(`ep005: scenes end at line ${prev}, expected 80`);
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
        template: 'component', component: sp.component, board: 0, part: 0, beats, title: sp.title, source: sp.source,
        mood: ch[2], chapter: ch[1], caption, captions: false, seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a,
        backdrop: 'dossier', ep: '005', motion: true, smooth: true, quiet: true,
      } as unknown as Scene;
    }
    return {
      template: 'recipe', recipe: 'compose', items, title: sp.title, source: sp.source,
      mood: ch[2], chapter: ch[1], caption, captions: false,
      seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, part: 0,
      why: sp.why, backdrop: 'dossier', ep: '005', fx: sp.fx, motion: true, smooth: hasMatch(k) || hasMatch(k + 1), quiet: true,
    } as Scene;
  });
};
