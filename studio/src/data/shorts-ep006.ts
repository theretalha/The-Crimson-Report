import type {Scene} from '../types';
import T1 from './short-ep006-1-timing.json';
import T2 from './short-ep006-2-timing.json';
import T3 from './short-ep006-3-timing.json';
import T4 from './short-ep006-4-timing.json';
import T5 from './short-ep006-5-timing.json';
import T6 from './short-ep006-6-timing.json';
import T7 from './short-ep006-7-timing.json';
import T8 from './short-ep006-8-timing.json';

// EP 006 Shorts (Warren Buffett), 8 own-script Shorts in the Investigative Cinema style (DIRECTOR-NOTES 58).
// One scene per spoken sentence; timing from tools/align_short.py on the owner's TTS (public/audio/short-ep006-N.wav).
// Vertical 1080x1920; safe zone: nothing important in the top 200 px, right 120 px, or below y ~1480.
// Four-colour moods (note 54), dossier backdrop, no burnt-in captions (note 48), real photos for named people (note 24).
type Ph = {start: number; speechEnd: number; next: number; text: string};
type It = Record<string, any>;
const X = 480;
const P_WB = 'assets/ep006/photos/warren-buffett.jpg';
const P_MUNGER = 'assets/ep006/photos/charlie-munger.jpg';
const CR_WB = 'Photo: USA International Trade Administration (public domain)';
const CR_MUNGER = 'Photo: Nick, CC BY 2.0, Wikimedia Commons';
const expo = (n: number, a: number, b: number) => Array.from({length: n}, (_, i) => a * Math.pow(b / a, i / (n - 1)));

const WB = (role: string, extra: It = {}): It => ({p: 'card', kind: 'photo', src: P_WB, name: 'WARREN BUFFETT', role, x: X, y: 900, s: 1.35, at: 0, ...extra});
const TAG = (text: string, y = 560, at: any = 0, extra: It = {}): It => ({p: 'tag', text, x: X, y, at, ...extra});
const STAMP = (text: string, y = 760, at: any = 0.3, size = 92): It => ({p: 'stamp', text, x: X + 40, y, r: -8, size, at});
const C = (p: string, extra: It = {}): It => ({p, x: X, y: 1250, s: 1.05, at: 0, ...extra});

type Def = [title: string, items: It[], photo?: 'wb' | 'munger'];
type ShortSpec = {n: number; id: string; name: string; mood: 'navy' | 'forest' | 'plum' | 'slate'; source: string; timing: Ph[]; defs: Def[]};

const SPECS: ShortSpec[] = [
  {n: 1, id: 'wb1-eighth', name: 'THE EIGHTH OF A DOLLAR', mood: 'navy', timing: T1 as any, source: 'Berkshire Hathaway 2014 shareholder letter', defs: [
    ['1964 · $11.50', [C('ep006.tender-letter', {mode: 'mail'}), TAG('THE HANDSHAKE: $11.50')]],
    ['THE LETTER.', [C('ep006.tender-letter', {mode: 'mail'})]],
    ['$11 3/8.', [C('ep006.tender-letter', {mode: 'reveal', offer: '$11 3/8', promise: '$11.50'})]],
    ['AN EIGHTH LESS.', [C('ep006.tender-letter', {mode: 'reveal', offer: '$11 3/8', promise: '$11.50'}), TAG('-12.5¢', 560, 0.2)]],
    ['THE CATCH.', [WB('1964')], 'wb'],
    ['NO SALE.', [WB('1964'), STAMP('REFUSED', 760, 0.4)], 'wb'],
    ['HE BOUGHT IT ALL.', [C('ep006.textile-mill', {mode: 'running', s: 0.95}), STAMP('CONTROL', 620, 'whole')]],
    ['BERKSHIRE HATHAWAY.', [C('ep006.textile-mill', {mode: 'running', sign: 'BERKSHIRE HATHAWAY', signAt: 0.3, s: 0.95})]],
    ['"MONUMENTALLY STUPID."', [WB('HIS 2014 LETTER'), TAG('HIS OWN WORDS', 520, 0.2)], 'wb'],
    ['GRUDGE → $1 TRILLION?', [C('ep006.growth-chart', {points: expo(14, 1, 120), end: '$1.2T', s: 0.62, dur: 40})]],
  ]},
  {n: 2, id: 'wb2-float', name: 'THE INSURANCE TRICK', mood: 'forest', timing: T2 as any, source: 'Berkshire shareholder letters; Berkshire history (1967)', defs: [
    ['HIS TRICK: FLOAT.', [WB('BERKSHIRE HATHAWAY'), TAG('FLOAT', 520, 'float')], 'wb'],
    ['HOW INSURANCE WORKS.', [C('ep006.float-tank', {mode: 'fill'})]],
    ['PREMIUMS: TODAY.', [C('ep006.float-tank', {mode: 'fill'}), TAG('PREMIUMS IN')]],
    ['CLAIMS: YEARS LATER.', [C('ep006.float-tank', {mode: 'fill'}), TAG('CLAIMS OUT · YEARS LATER')]],
    ['THE MONEY SITS.', [C('ep006.float-tank', {mode: 'fill'})]],
    ['HE INVESTED IT.', [C('ep006.float-tank', {mode: 'fill'}), STAMP('INVESTED', 620, 0.3)]],
    ['1967 · OMAHA.', [{p: 'ep006.kinetic', x: X, y: 800, at: 0, value: 8.5, prefix: '$', suffix: 'M', label: 'AN OMAHA INSURER · 1967', size: 220}]],
    ["SEE'S · COKE · GEICO.", [C('ep006.float-tank', {mode: 'fill', s: 0.8}), TAG("SEE'S CANDIES", 520, "See's"), TAG('COCA-COLA', 620, 'Coca'), TAG('GEICO', 720, 'GEICO')]],
    ['WHO PAID FOR IT?', [C('ep006.float-tank', {mode: 'fill'}), TAG('WHO FUNDED BERKSHIRE?', 560)]],
    ['ITS CUSTOMERS.', [C('ep006.float-tank', {mode: 'fill'}), STAMP('ITS CUSTOMERS', 640, 0.1)]],
  ]},
  {n: 3, id: 'wb3-first-stock', name: 'SOLD TOO EARLY', mood: 'plum', timing: T3 as any, source: 'Motley Fool (2013); Benzinga (2022)', defs: [
    ['HIS FIRST STOCK.', [WB('AGE 11 · FIRST TRADE'), TAG('A PROFIT, AND A LESSON', 520, 0.3)], 'wb'],
    ['AGE 11 · $38.', [C('ep006.stock-certificate', {text: 'CITIES SERVICE PREFERRED', n: 3, shares: '3 SHARES', price: '$38'})]],
    ['DOWN TO $27.', [C('ep006.growth-chart', {points: [38, 34, 30, 27], pins: [{i: 3, text: '$27'}], end: '$27', s: 0.62, dur: 30})]],
    ['HE HELD ON.', [C('ep006.growth-chart', {points: [38, 34, 30, 27, 27], pins: [{i: 3, text: '$27'}], end: '$27', s: 0.62, dur: 10}), TAG('HELD ON')]],
    ['SOLD AT $40.', [C('ep006.growth-chart', {points: [38, 34, 30, 27, 31, 36, 40], pins: [{i: 3, text: '$27'}, {i: 6, text: '$40'}], end: '$40', s: 0.62, dur: 30}), STAMP('SOLD', 600, 'sold')]],
    ['THEN: $200.', [C('ep006.growth-chart', {points: [38, 34, 30, 27, 31, 36, 40, 70, 110, 150, 200], pins: [{i: 6, text: 'SOLD'}, {i: 10, text: '~$200'}], end: '~$200', gap: [6, 10], s: 0.62, dur: 45})]],
    ['TOO EARLY.', [C('ep006.growth-chart', {points: [38, 34, 30, 27, 31, 36, 40, 70, 110, 150, 200], pins: [{i: 6, text: 'SOLD'}, {i: 10, text: '~$200'}], end: '~$200', gap: [6, 10], s: 0.62, dur: 1}), STAMP('TOO EARLY', 600, 0.2)]],
    ['A RULE FOR LIFE.', [WB('THE LESSON')], 'wb'],
    ['BUY WELL. THEN WAIT.', [TAG('BUY WELL', 720, 0), TAG('THEN WAIT', 860, 'wait')]],
  ]},
  {n: 4, id: 'wb4-who-gets-it', name: 'WHO GETS HIS BILLIONS', mood: 'slate', timing: T4 as any, source: 'Buffett statement / WSJ, June 28, 2024; technology.org, Dec 2, 2026 (stake value: ACCORDING TO REPORTS)', defs: [
    ['$150 BILLION+.', [C('ep006.stock-certificate', {mode: 'stack', n: 12, value: '$150B+'}), TAG('ACCORDING TO REPORTS', 520)]],
    ['A FORTUNE THAT SIZE.', [C('ep006.cash-vault', {value: 150, prefix: '$', suffix: 'B'})]],
    ['THE GATES FOUNDATION.', [C('ep006.pledge-letter', {mode: 'stop', header: 'PLEDGE', to: 'GATES FOUNDATION', stopAt: 99})]],
    ['2024: IT STOPS.', [C('ep006.pledge-letter', {mode: 'stop', header: 'PLEDGE', to: 'GATES FOUNDATION', stopAt: 0.6}), TAG('HIS 2024 STATEMENT', 520)]],
    ['A TRUST · 3 CHILDREN.', [C('ep006.trust-deed', {})]],
    ['THE CATCH.', [C('ep006.trust-deed', {mode: 'cards'})]],
    ['ALL THREE MUST AGREE.', [C('ep006.trust-deed', {mode: 'cards'}), STAMP('UNANIMOUS', 600, 'agree')]],
    ['WHAT IF THEY DON\'T?', [C('ep006.trust-deed', {mode: 'cards'}), TAG('WHAT IF THEY DISAGREE?', 560)]],
  ]},
  {n: 5, id: 'wb5-fearful', name: 'BE FEARFUL WHEN OTHERS ARE GREEDY', mood: 'navy', timing: T5 as any, source: 'Goldman Sachs press release, Sep 23, 2008; Berkshire 1986 shareholder letter', defs: [
    ['SEP 2008 · PANIC.', [C('building', {kind: 'bank', label: 'GOLDMAN SACHS', s: 1.0}), TAG('$5 BILLION', 520, 'five')]],
    ['10% EVERY YEAR.', [{p: 'ep006.kinetic', x: X, y: 800, at: 0, value: 10, suffix: '%', label: 'DIVIDEND · EVERY YEAR', size: 260}]],
    ['HIS 1986 RULE.', [WB('1986 SHAREHOLDER LETTER'), TAG('WRITTEN DOWN · 1986', 520, 0.2)], 'wb'],
    ['THE RULE.', [TAG('BE FEARFUL', 640, 0), TAG('WHEN OTHERS ARE GREEDY', 740, 0.6), TAG('BE GREEDY', 900, 'and', {color: '#0A0A0A'}), TAG('WHEN OTHERS ARE FEARFUL', 1000, 'others are fearful', {color: '#0A0A0A'})]],
    ['PANIC = BARGAINS.', [C('ep006.growth-chart', {points: [100, 82, 64, 48, 40, 36], end: 'BARGAIN', s: 0.62, dur: 35})]],
    ['WHICH SIDE ARE YOU?', [C('scales', {left: 'FEARFUL', right: 'GREEDY', tilt: 0, s: 0.85, y: 1000})]],
  ]},
  {n: 6, id: 'wb6-wonderful', name: 'A WONDERFUL COMPANY AT A FAIR PRICE', mood: 'forest', timing: T6 as any, source: "Berkshire letters via Fortune (See's Candies); Berkshire 1989 shareholder letter", defs: [
    ["1972 · SEE'S CANDIES.", [C('ep006.candy-box', {mode: 'open'}), TAG('$25 MILLION', 520, 'twenty')]],
    ['$1.65B BACK.', [C('ep006.candy-box', {mode: 'return', counter: '$1.65B PRETAX BY 2011'})]],
    ['CHARLIE MUNGER.', [{p: 'card', kind: 'photo', src: P_MUNGER, name: 'CHARLIE MUNGER', role: 'HIS PARTNER', x: X, y: 900, s: 1.35, at: 0}], 'munger'],
    ['HE WROTE IT DOWN.', [WB('1989 SHAREHOLDER LETTER'), TAG('WRITTEN DOWN · 1989', 520, 0.2)], 'wb'],
    ['THE RULE.', [TAG('WONDERFUL COMPANY · FAIR PRICE', 640, 0), TAG('BEATS', 760, 'beats', {color: '#0A0A0A'}), TAG('FAIR COMPANY · WONDERFUL PRICE', 880, 'fair company', {color: '#0A0A0A'})]],
    ['QUALITY PAYS FOR DECADES.', [C('ep006.growth-chart', {points: expo(12, 1, 60), end: 'DECADES', s: 0.62, dur: 40})]],
    ['CHEAP OR GREAT?', [C('scales', {left: 'CHEAP', right: 'GREAT', tilt: 0, s: 0.85, y: 1000})]],
  ]},
  {n: 7, id: 'wb7-dexter', name: 'HIS WORST DEAL', mood: 'plum', timing: T7 as any, source: 'Berkshire Hathaway 2007 and 2014 shareholder letters', defs: [
    ['1993 · DEXTER SHOE.', [C('ep006.shoe-crush', {mode: 'stand', text: 'MAINE · 1993'})]],
    ['$433M IN STOCK.', [C('ep006.stock-certificate', {mode: 'stack', n: 6, value: '$433M', text: 'BERKSHIRE HATHAWAY INC.'})]],
    ['CHEAP IMPORTS.', [C('ep006.shoe-crush', {mode: 'crush', crushAt: 0.3, wave: 'IMPORTS'})]],
    ['"THE WORST DEAL."', [WB('2007 SHAREHOLDER LETTER'), STAMP('WORST DEAL', 600, 'worst')], 'wb'],
    ['THE CATCH.', [C('ep006.stock-certificate', {mode: 'stack', n: 6, value: '$433M', text: 'BERKSHIRE HATHAWAY INC.'})]],
    ['THE COST KEPT GROWING.', [C('ep006.growth-chart', {points: expo(12, 1, 30), end: 'COST ↑', s: 0.62, dur: 40})]],
    ['PAY WITH YOUR OWN STOCK?', [C('ep006.stock-certificate', {text: 'BERKSHIRE HATHAWAY INC.', shares: ''}), TAG('WHAT DOES IT REALLY COST?', 560)]],
  ]},
  {n: 8, id: 'wb8-oil-top', name: 'HE BOUGHT OIL AT THE TOP', mood: 'slate', timing: T8 as any, source: 'Berkshire 2008 shareholder letter (via CNBC, Mar 1, 2009; PropertyCasualty360, Mar 3, 2009)', defs: [
    ['2008 · CONOCOPHILLIPS.', [C('ep006.stock-certificate', {text: 'CONOCOPHILLIPS', shares: 'A LARGE STAKE'})]],
    ['OIL NEAR ITS PEAK.', [C('ep006.growth-chart', {points: [40, 52, 66, 84, 104, 128, 140], pins: [{i: 6, text: 'PEAK'}], end: 'PEAK', s: 0.62, dur: 35})]],
    ['THEN IT FELL.', [C('ep006.growth-chart', {points: [40, 52, 66, 84, 104, 128, 140, 110, 70, 45], pins: [{i: 6, text: 'BOUGHT'}], end: '↓', s: 0.62, dur: 40})]],
    ['"A MAJOR MISTAKE."', [WB('2008 SHAREHOLDER LETTER'), STAMP('MAJOR MISTAKE', 600, 'major')], 'wb'],
    ['SEVERAL BILLION DOLLARS.', [TAG('TERRIBLE TIMING', 640, 'terrible'), TAG('SEVERAL BILLION DOLLARS', 780, 'several', {color: '#0A0A0A'})]],
    ['IN WRITING.', [WB('2008 LETTER'), TAG('TO EVERY SHAREHOLDER', 520, 0.2)], 'wb'],
    ['TIME THE MARKET?', [C('ep006.growth-chart', {points: [40, 52, 66, 84, 104, 128, 140, 110, 70, 45], pins: [{i: 6, text: 'BOUGHT'}], end: '?', s: 0.62, dur: 1}), TAG('SHOULD ANYONE TRY?', 560)]],
  ]},
];

// Motion toolbox (DIRECTOR-NOTES 53/55): every scene runs in Compose motion mode (items glide in, float and sway, the stage drifts)
// and `smooth` (no punch-in or fade on the cut, so a picture can carry across). When the same prop is on screen in the next
// sentence it is a MATCH CUT: it starts where it ended (`matchFrom`), fully drawn, and glides to its new place instead of popping
// in again. A chart whose line changes is the exception: it redraws, because the new line is the point.
const sameish = (a: It, b: It) => JSON.stringify({...a, at: 0, matchFrom: 0}) === JSON.stringify({...b, at: 0, matchFrom: 0});
const withContinuity = (defs: Def[]): Def[] => defs.map(([title, items, photo], i) => {
  if (i === 0) return [title, items, photo];
  const prev = defs[i - 1][1];
  const out = items.map((it) => {
    if (['tag', 'stamp', 'string', 'arrow'].includes(it.p)) return it;
    const was = prev.find((q) => q.p === it.p);
    if (!was) return it;
    if (it.p === 'ep006.growth-chart' && !sameish(was, it)) return it;
    return {...it, at: 0, matchFrom: {x: was.x, y: was.y, s: was.s ?? 1, r: was.r ?? 0}, matchDur: 14};
  });
  return [title, out, photo];
});

const build = (sp0: ShortSpec) => {
  const sp = {...sp0, defs: withContinuity(sp0.defs)};
  const P = sp.timing;
  const scenes: Scene[] = sp.defs.map(([title, items, photo], i) => {
    const p = P[i];
    const last = i === sp.defs.length - 1;
    const seconds = last ? p.speechEnd - p.start + 1.0 : P[i + 1].start - p.start;
    const credit = photo === 'wb' ? ` · ${CR_WB}` : photo === 'munger' ? ` · ${CR_MUNGER}` : '';
    return {template: 'recipe', recipe: 'compose', items, mood: sp.mood, backdrop: 'dossier', captions: false, ep: '006', motion: true, smooth: true,
      chapter: `SHORT · ${sp.name}`, title, caption: p.text, seconds, speak: p.speechEnd - p.start, line: i, part: 0,
      source: sp.source + credit} as any;
  });
  return {id: sp.id, n: sp.n, name: sp.name, scenes, total: scenes.reduce((a, s) => a + s.seconds, 0),
    voiceFile: `public/audio/short-ep006-${sp.n}.wav`, voiceOffset: -P[0].start};
};

export const SHORTS_EP006 = SPECS.map(build);
