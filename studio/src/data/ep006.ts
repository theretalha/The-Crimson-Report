import type {Scene} from '../types';
import type {Mood} from '../theme';
import TIMING from './ep006-timing.json';

// EP 006: Warren Buffett. Built 1:1 from episodes/006-warren-buffett/shot-list.md (line numbers = L<N>).
// One compose scene spans lines a..b; items land on their narrated word `at`. No burnt-in bottom captions on long-form (DIRECTOR-NOTES 48).
type Spec = {footageFit?: 'contain'; footageRate?: number; a: number; b: number; title: string; items: any[]; mood?: Mood; source?: string; footage?: string; cleanVideo?: boolean; fx?: boolean; smooth?: boolean};

const P_WB = 'assets/ep006/photos/warren-buffett.jpg';
const P_ABEL = 'assets/ep006/photos/greg-abel.jpg';
const P_COOK = 'assets/ep006/photos/tim-cook.jpg';
const P_GRAHAM = 'assets/ep006/photos/benjamin-graham.jpg';
const P_MUNGER = 'assets/ep006/photos/charlie-munger.jpg';
const P_HOWARD = 'assets/ep006/photos/howard-buffett.jpg';
const MAP_US = 'assets/ep006/maps/usa-map.svg';

const expo = (n: number, a: number, b: number) => Array.from({length: n}, (_, i) => a * Math.pow(b / a, i / (n - 1)));
const lin = (n: number, a: number, b: number) => Array.from({length: n}, (_, i) => a + (b - a) * (i / (n - 1)));
const wob = (xs: number[], amp: number) => xs.map((v, i) => v * (1 + Math.sin(i * 1.7) * amp));

const wb = (x: number, role: string, at: any = 0, extra: any = {}) => ({p: 'card', kind: 'photo', src: P_WB, name: 'WARREN BUFFETT', role, x, y: 540, at, s: 1.1, ...extra});
const graham = (x: number, role: string, at: any = 0) => ({p: 'card', kind: 'photo', src: P_GRAHAM, name: 'BENJAMIN GRAHAM', role, x, y: 540, at, s: 1.1});
const sil = (x: number, name: string, role: string, at: any = 0, y = 540) => ({p: 'card', kind: 'person', name, role, x, y, at, s: 1});

const SPECS: Spec[] = [
  // ---- CHAPTER 0: THE LAST STATEMENT ----
  {a: 0, b: 0, title: 'WARREN BUFFETT · 1930–2026', mood: 'context', fx: true, source: 'Berkshire release, Business Wire, Dec 1, 2026 · Buffett on CNBC, Oct 2010 · Photo: USA International Trade Administration (public domain)', items: [
    wb(520, '1930–2026'),
    {p: 'ep006.stock-certificate', x: 1330, y: 800, at: 'dumbest', text: 'BERKSHIRE HATHAWAY INC.', shares: '1 SHARE', stamp: 'DUMBEST STOCK', stampAt: 0.7, s: 1.1},
  ]},
  {a: 1, b: 1, title: 'GRUDGE → $1.2 TRILLION?', mood: 'context', items: [
    {p: 'ep006.textile-mill', x: 470, y: 790, at: 'mill', mode: 'running', s: 0.85},
    {p: 'ep006.growth-chart', x: 1380, y: 800, at: 'trillion', points: expo(14, 1, 120), end: '$1.2T', s: 0.72, dur: 40},
    {p: 'tag', text: 'THE GRUDGE', x: 470, y: 330, at: 'grudge'},
  ]},
  {a: 2, b: 2, title: 'DECEMBER 1, 2026.', mood: 'context', source: 'Berkshire Hathaway press release, Business Wire, Dec 1, 2026', items: [
    {p: 'calendar', label: 'DEC', flips: 1, x: 520, y: 540, at: 'December', sub: 'TUE · 2026'},
    {p: 'ep006.press-statement', x: 1330, y: 810, at: 'statement', s: 0.95},
    {p: 'tag', text: 'OMAHA, NEBRASKA', x: 1330, y: 270, at: 'Omaha'},
  ]},
  {a: 3, b: 4, title: 'DIED PEACEFULLY · AGE 96.', mood: 'context', source: 'Business Wire, Dec 1, 2026', items: [
    wb(480, '1930–2026', 0, {s: 1}),
    {p: 'ep006.press-statement', x: 1330, y: 810, at: 'died', highlight: ['died', 'age'], hlAt: 0.5, blankStamp: 'NOT GIVEN', stampAt: 3.6, s: 0.95},
    {p: 'tag', text: 'AGE 96', x: 960, y: 330, at: 'ninety-six'},
  ]},
  {a: 5, b: 5, title: 'THE TRIBUTES.', mood: 'context', source: 'Yahoo Finance live blog, Dec 1–2, 2026 · Greg Abel: Wikimedia Commons (CC BY-SA 4.0) · Tim Cook: Dati Bendo / European Union (CC BY 4.0)', items: [
    {p: 'card', kind: 'photo', src: P_ABEL, name: 'GREG ABEL', role: 'CEO · BERKSHIRE', x: 640, y: 540, at: 'Greg', s: 1.1},
    {p: 'card', kind: 'photo', src: P_COOK, name: 'TIM COOK', role: 'CEO · APPLE', x: 1280, y: 540, at: 'Tim', s: 1.1},
    {p: 'ribbon', text: 'TRIBUTES · WITHIN HOURS', x: 1840, y: 245, at: 'hours'},
  ]},
  {a: 6, b: 7, title: 'WORTH $1.2 TRILLION.', mood: 'context', source: 'technology.org, Dec 2, 2026 · ACCORDING TO REPORTS', items: [
    {p: 'ep006.growth-chart', x: 560, y: 800, at: 'trillion', points: expo(16, 1, 120), end: '$1.2T', s: 0.74, dur: 40},
    {p: 'ep006.stock-certificate', x: 1400, y: 800, at: 'shares', mode: 'stack', n: 12, value: '$150B+', s: 1},
    {p: 'tag', text: 'ACCORDING TO REPORTS', x: 1400, y: 290, at: 'reportedly'},
  ]},
  {a: 8, b: 8, title: 'NONE FOR THE CHARITY.', mood: 'danger', source: 'Buffett statement to the Wall Street Journal, June 28, 2024', items: [
    {p: 'ep006.pledge-letter', x: 960, y: 800, at: 'none', mode: 'stop', header: 'PLEDGE', to: 'CHARITY', stopAt: 1.4, s: 1.1},
  ]},
  {a: 9, b: 9, title: 'WHO GETS IT?', mood: 'danger', items: [
    {p: 'ep006.trust-deed', x: 960, y: 760, at: 'who', mode: 'cards', s: 1.1},
    {p: 'tag', text: 'WHO GETS IT?', x: 960, y: 300, at: 'who'},
  ]},
  {a: 10, b: 10, title: 'SIX BOTTLES OF COKE.', mood: 'context', items: [
    {p: 'ep006.coke-bottles', x: 960, y: 790, at: 'bottles', mode: 'carton', s: 1.1},
    {p: 'tag', text: 'IT STARTS WITH A NICKEL', x: 960, y: 300, at: 'start'},
  ]},

  // ---- CHAPTER 1: THE BOY WITH THE BOTTLES ----
  {a: 11, b: 11, title: 'OMAHA · THE 1930s.', mood: 'facts', footage: 'small-town-1930s-prairie', fx: true, items: [
    {p: 'ribbon', text: 'OMAHA, NEBRASKA · 1930s', x: 1840, y: 245, at: 'Omaha'},
    {p: 'card', kind: 'photo', fit: 'meet', src: MAP_US, name: 'OMAHA, NEBRASKA', x: 1380, y: 600, at: 'Nebraska', s: 1.1},
  ]},
  {a: 12, b: 12, title: 'A QUARTER FOR SIX BOTTLES.', mood: 'facts', items: [
    sil(520, 'THE BOY', 'GRANDFATHER\'S STORE', 0),
    {p: 'ep006.coke-bottles', x: 1330, y: 800, at: 'quarter', mode: 'buy', s: 1.05},
  ]},
  {a: 13, b: 13, title: 'A NICKEL A BOTTLE.', mood: 'facts', items: [
    sil(480, 'THE BOY', 'THE NEIGHBORHOOD', 0),
    {p: 'ep006.coke-bottles', x: 1320, y: 800, at: 'bottle', mode: 'sell', s: 1.05},
  ]},
  {a: 14, b: 14, title: 'FIVE CENTS PROFIT.', mood: 'facts', items: [
    {p: 'compare', x: 960, y: 560, at: 0, then: 'profit', vals: [25, 30], nums: ['25¢', '30¢'], labels: ['COST', 'SALES'], hot: 1},
    {p: 'tag', text: '5¢ PROFIT A PACK', x: 960, y: 270, at: 'profit'},
  ]},
  {a: 15, b: 16, title: 'FIRST STOCK · AGE 11.', mood: 'facts', source: 'The Motley Fool, Sep 2013; Benzinga, Apr 2022', items: [
    {p: 'ribbon', text: '1942 · AGE 11', x: 1840, y: 245, at: 'eleven'},
    {p: 'ep006.stock-certificate', x: 960, y: 800, at: 'shares', text: 'CITIES SERVICE PREFERRED', n: 3, shares: '3 SHARES', price: '$38', s: 1.1},
  ]},
  {a: 17, b: 18, title: 'FALLS TO $27. SELLS AT $40.', mood: 'facts', source: 'The Motley Fool, Sep 2013', items: [
    {p: 'ep006.growth-chart', x: 960, y: 820, at: 0, points: [38, 34, 30, 27, 31, 36, 40], pins: [{i: 3, text: '$27'}, {i: 6, text: '$40'}], end: '$40', s: 0.95, dur: 50},
    {p: 'stamp', text: 'SOLD', x: 1500, y: 420, at: 'sells', size: 90},
  ]},
  {a: 19, b: 20, title: 'SOLD TOO EARLY.', mood: 'facts', source: 'The Motley Fool, Sep 2013 (exit price varies by source)', items: [
    {p: 'ep006.growth-chart', x: 960, y: 820, at: 0, points: [38, 34, 30, 27, 31, 36, 40, 70, 110, 150, 200], pins: [{i: 6, text: 'SOLD'}, {i: 10, text: '~$200'}], end: '~$200', gap: [6, 10], s: 0.95, dur: 55},
    {p: 'tag', text: 'TOO EARLY', x: 960, y: 290, at: 'early'},
  ]},
  {a: 21, b: 21, title: 'FATHER GOES TO CONGRESS.', mood: 'facts', items: [
    sil(520, 'HIS FATHER', 'CONGRESS · 1942', 0),
    {p: 'arrow', x: 700, y: 540, x2: 1180, y2: 540, at: 'Congress'},
    {p: 'building', kind: 'capitol', x: 1400, y: 780, at: 'Congress', label: 'WASHINGTON'},
    {p: 'ribbon', text: '1942', x: 1840, y: 245, at: 0.2},
  ]},
  {a: 22, b: 23, title: 'THE PAPER ROUTE.', mood: 'facts', source: 'The Snowball (Schroeder, 2008)', items: [
    sil(470, 'THE BOY', 'WASHINGTON', 0),
    {p: 'ep006.paper-route', x: 1280, y: 800, at: 'newspapers', night: true, count: 300, countLabel: 'HUNDREDS', s: 1},
  ]},
  {a: 24, b: 25, title: 'AGE 13: HIS FIRST TAX FORM.', mood: 'facts', source: 'The Snowball (Schroeder, 2008), widely reported · THE STORY GOES', items: [
    {p: 'ep006.tax-form', x: 1300, y: 810, at: 'taxes', mode: 'deduct', item: 'BICYCLE · BUSINESS EXPENSE', s: 1},
    {p: 'tag', text: 'AGE 13', x: 520, y: 400, at: 'thirteen'},
    {p: 'tag', text: 'THE STORY GOES', x: 520, y: 560, at: 'story', color: '#1a1410'},
  ]},
  {a: 26, b: 26, title: 'A USED PINBALL MACHINE.', mood: 'facts', source: 'Wikipedia (citing biographies)', items: [
    {p: 'ep006.pinball', x: 1300, y: 800, at: 'pinball', mode: 'one', s: 1},
    {p: 'tag', text: '$25', x: 1300, y: 270, at: 'Twenty-five'},
  ]},
  {a: 27, b: 27, title: 'SPLIT WITH THE BARBER.', mood: 'facts', items: [
    {p: 'ep006.pinball', x: 960, y: 800, at: 'coins', mode: 'coins', split: ['BARBER', 'US'], s: 1.05},
  ]},
  {a: 28, b: 28, title: 'THEN ANOTHER. THEN ANOTHER.', mood: 'facts', items: [
    {p: 'ep006.pinball', x: 960, y: 790, at: 'machine', mode: 'shops', n: 3, s: 0.95},
  ]},
  {a: 29, b: 29, title: '$9,800 SAVED.', mood: 'facts', source: 'Wikipedia', items: [
    {p: 'ep006.kinetic', x: 960, y: 560, at: 'hundred', value: 9800, prefix: '$', label: 'SAVED BY GRADUATION', size: 300},
  ]},
  {a: 30, b: 31, title: 'REJECTED.', mood: 'danger', items: [
    {p: 'card', kind: 'text', text: 'REJECTED', name: 'A TOP BUSINESS SCHOOL', role: 'TURNS HIM DOWN', x: 960, y: 540, at: 'school', w: 640, h: 380},
    {p: 'stamp', text: 'REJECTED', x: 960, y: 480, at: 'down', size: 110},
  ]},

  // ---- CHAPTER 2: THE TEACHER IN NEW YORK ----
  {a: 32, b: 32, title: 'HARVARD SAYS NO · 1950.', mood: 'facts', source: 'Wikipedia; biographies', items: [
    {p: 'ribbon', text: '1950 · HARVARD BUSINESS SCHOOL', x: 1840, y: 245, at: 'Harvard'},
    {p: 'card', kind: 'text', text: 'REJECTED', name: 'HARVARD BUSINESS SCHOOL', role: 'SHORT INTERVIEW', x: 960, y: 560, at: 'rejects', w: 620, h: 380},
  ]},
  {a: 33, b: 34, title: 'THE INTELLIGENT INVESTOR.', mood: 'facts', source: 'Benjamin Graham: Wikimedia Commons (public domain)', items: [
    {p: 'ep006.investor-book', x: 500, y: 800, at: 'Intelligent', mode: 'open', s: 1},
    graham(1260, 'TEACHES AT COLUMBIA', 'Graham'),
    {p: 'tag', text: 'COLUMBIA · NEW YORK', x: 1260, y: 270, at: 'Columbia'},
  ]},
  {a: 35, b: 36, title: 'PRICE VS. VALUE. THEN WAIT.', mood: 'facts', items: [
    {p: 'compare', x: 640, y: 560, at: 0, then: 'worth', vals: [1, 3], nums: ['$', '$$$'], labels: ['PRICE', 'VALUE'], hot: 1},
    {p: 'calendar', label: 'WAIT', flips: 4, x: 1450, y: 540, at: 'wait', sub: 'THEN WAIT'},
  ]},
  {a: 37, b: 37, title: 'CIGAR-BUTT INVESTING.', mood: 'facts', source: 'Berkshire Hathaway 1989 shareholder letter', items: [
    {p: 'ep006.cigar-butt', x: 960, y: 800, at: 'cigar-butt', s: 1.1},
    {p: 'tag', text: '"CIGAR-BUTT INVESTING"', x: 960, y: 290, at: 'cigar-butt'},
  ]},
  {a: 38, b: 39, title: 'ONE FREE PUFF.', mood: 'facts', items: [
    {p: 'ep006.cigar-butt', x: 960, y: 800, at: 'cigar', puffAt: 2.6, s: 1.2},
  ]},
  {a: 40, b: 40, title: 'GRAHAM\'S SMALL INSURER.', mood: 'facts', source: 'GEICO corporate history; Berkshire letters', items: [
    graham(520, 'HIS PORTFOLIO', 0),
    {p: 'card', kind: 'text', text: 'GEICO', name: 'CAR INSURER', role: 'IN GRAHAM\'S PORTFOLIO', x: 1380, y: 540, at: 'GEICO', w: 520, h: 340},
  ]},
  {a: 41, b: 41, title: 'SATURDAY, JANUARY 1951.', mood: 'facts', source: 'Buffett\'s own account (Berkshire letters); GEICO history', items: [
    {p: 'ribbon', text: 'JAN 1951 · SATURDAY', x: 1840, y: 245, at: 'January'},
    {p: 'ep006.train', x: 960, y: 800, at: 'train', mode: 'passenger', sign: 'NEW YORK - WASHINGTON', s: 0.95},
  ]},
  {a: 42, b: 42, title: 'THE CLOSED DOOR.', mood: 'facts', source: 'Buffett\'s own account', items: [
    sil(500, 'THE STUDENT', 'KNOCKS', 0),
    {p: 'door', x: 1300, y: 790, at: 'door', label: 'GEICO'},
  ]},
  {a: 43, b: 44, title: 'ONE MAN ON THE SIXTH FLOOR.', mood: 'facts', source: 'Buffett\'s own account; GEICO history', items: [
    sil(500, 'THE JANITOR', 'SIXTH FLOOR', 0),
    {p: 'tag', text: '6TH FLOOR', x: 960, y: 420, at: 'Sixth'},
    sil(1400, 'ONE MAN', 'LATER: RUNS THE COMPANY', 'company'),
  ]},
  {a: 45, b: 45, title: 'FOUR HOURS.', mood: 'facts', source: 'Buffett\'s own account', items: [
    {p: 'calendar', label: 'HOURS', flips: 4, x: 960, y: 540, at: 'four', sub: 'FOUR HOURS'},
    sil(480, 'THE STUDENT', 'AGE 20', 0),
    sil(1440, 'THE EXECUTIVE', 'GEICO', 0),
  ]},
  {a: 46, b: 47, title: 'GET PAID BEFORE YOU PAY.', mood: 'facts', items: [
    {p: 'ep006.float-tank', x: 960, y: 800, at: 'insurer', mode: 'fill', s: 1},
    {p: 'tag', text: 'REMEMBER THIS', x: 960, y: 270, at: 'Remember'},
  ]},
  {a: 48, b: 48, title: 'INTO GEICO, 1951.', mood: 'facts', source: 'GEICO corporate history (first purchase 1951)', items: [
    {p: 'ep006.stock-certificate', x: 960, y: 800, at: 'stock', text: 'GEICO', shares: '', s: 1.1},
    {p: 'tag', text: 'A BIG SLICE OF HIS SAVINGS', x: 960, y: 290, at: 'big'},
  ]},
  {a: 49, b: 50, title: 'GRAHAM SAYS NO. THEN YES.', mood: 'facts', items: [
    graham(500, 'THE TEACHER', 'Graham'),
    {p: 'tag', text: 'WORK FOR FREE', x: 1160, y: 430, at: 'free'},
    {p: 'stamp', text: 'NO', x: 1160, y: 560, at: 'no', size: 100},
    {p: 'ribbon', text: '1954 · HIRED', x: 1840, y: 245, at: '1954'},
  ]},
  {a: 51, b: 51, title: 'HOME TO OMAHA.', mood: 'facts', items: [
    graham(480, 'RETIRES 1956', 'Graham'),
    {p: 'arrow', x: 700, y: 540, x2: 1180, y2: 540, at: 'heads'},
    {p: 'card', kind: 'photo', fit: 'meet', src: MAP_US, name: 'OMAHA', x: 1420, y: 560, at: 'Omaha', s: 1.1},
  ]},
  {a: 52, b: 52, title: 'MAY 1956: A PARTNERSHIP.', mood: 'facts', source: 'Buffett partnership letters (via GuruFocus)', items: [
    {p: 'ribbon', text: 'MAY 1956', x: 1840, y: 245, at: 'May'},
    {p: 'card', kind: 'text', text: '7', name: 'PARTNERS', role: 'FAMILY AND FRIENDS', x: 960, y: 560, at: 'seven', w: 560, h: 380},
  ]},
  {a: 53, b: 54, title: '$105,000 VS. $100.', mood: 'facts', source: 'GuruFocus / ValueWalk', items: [
    {p: 'ep006.kinetic', x: 560, y: 600, at: 'hundred', value: 105000, prefix: '$', label: 'THE PARTNERS', size: 210},
    {p: 'ep006.kinetic', x: 1380, y: 600, at: 'puts', value: 100, prefix: '$', label: 'BUFFETT', size: 210},
  ]},
  {a: 55, b: 55, title: 'SMALLEST STAKE. WHO RUNS IT?', mood: 'facts', items: [
    {p: 'compare', x: 960, y: 580, at: 0, then: 'runs', vals: [1000, 10], nums: ['$105,000', '$100'], labels: ['PARTNERS', 'BUFFETT'], hot: 1},
    {p: 'tag', text: 'WHO RUNS IT?', x: 960, y: 270, at: 'runs'},
  ]},
  {a: 56, b: 57, title: 'SIX PERCENT FIRST.', mood: 'facts', source: 'Buffett partnership terms (ValueWalk)', items: [
    {p: 'ep006.kinetic', x: 560, y: 600, at: 'six', value: 6, suffix: '%', label: 'PARTNERS KEEP FIRST', size: 240},
    {p: 'ep006.kinetic', x: 1380, y: 600, at: 'quarter', value: 25, suffix: '%', label: 'HIS CUT OF THE EXTRA', size: 240},
  ]},
  {a: 58, b: 58, title: 'BEATING THE MARKET.', mood: 'facts', source: 'Buffett partnership letters', items: [
    {p: 'ep006.growth-chart', x: 960, y: 820, at: 'market', points: expo(14, 1, 26), series2: expo(14, 1, 8), end: 'PARTNERSHIP', end2: 'MARKET', s: 0.95, dur: 50},
    {p: 'tag', text: 'YEAR AFTER YEAR', x: 960, y: 270, at: 'Year'},
  ]},

  // ---- CHAPTER 3: THE SALAD OIL BET ----
  {a: 59, b: 59, title: 'LATE 1963: SALAD OIL.', mood: 'danger', source: 'Fortune, Nov 2012 / Sep 2024; Benzinga, 2021', items: [
    {p: 'ribbon', text: 'LATE 1963 · NEW JERSEY', x: 1840, y: 245, at: 'late'},
    {p: 'ep006.salad-oil-tank', x: 960, y: 800, at: 'tanks', mode: 'tanks', s: 1},
    {p: 'tag', text: 'SALAD OIL', x: 960, y: 300, at: 'salad'},
  ]},
  {a: 60, b: 60, title: 'MOSTLY SEAWATER.', mood: 'danger', source: 'Fortune, Sep 2024', items: [
    sil(480, 'INSPECTORS', 'OPEN THE TANKS', 0),
    {p: 'ep006.salad-oil-tank', x: 1280, y: 800, at: 'tanks', mode: 'reveal', revealAt: 0.9, s: 1},
    {p: 'tag', text: 'MOSTLY SEAWATER', x: 1280, y: 290, at: 'seawater'},
  ]},
  {a: 61, b: 62, title: 'MOST HATED STOCK. BUY?', mood: 'danger', source: 'Fortune, Nov 2012; Benzinga, 2021', items: [
    {p: 'card', kind: 'text', text: 'AMEX', name: 'AMERICAN EXPRESS', role: 'VOUCHED FOR THE OIL', x: 520, y: 540, at: 'American', w: 500, h: 340},
    {p: 'ep006.growth-chart', x: 1380, y: 800, at: 'stock', points: [100, 100, 99, 97, 80, 62, 60, 58], end: '−40%', s: 0.75, dur: 40},
    {p: 'tag', text: 'MOST HATED STOCK. BUY?', x: 960, y: 270, at: 'hated'},
  ]},
  {a: 63, b: 64, title: 'ROSS\'S STEAK HOUSE, OMAHA.', mood: 'danger', source: 'Fortune, Nov 21, 2012', items: [
    {p: 'ep006.charge-card', x: 1260, y: 800, at: 'cashier', n: 1, s: 1},
    sil(500, 'THE DINERS', 'LINING UP', 'diners'),
    {p: 'tag', text: 'ROSS\'S STEAK HOUSE · OMAHA', x: 960, y: 270, at: 'Steak'},
  ]},
  {a: 65, b: 65, title: 'STILL THE GREEN CARD.', mood: 'danger', source: 'Fortune, Nov 21, 2012', items: [
    {p: 'ep006.charge-card', x: 960, y: 800, at: 'green', n: 4, s: 1.15},
    {p: 'tag', text: 'STILL USING IT', x: 960, y: 280, at: 'still'},
  ]},
  {a: 66, b: 66, title: '40% INTO ONE STOCK.', mood: 'danger', source: 'Fortune; Motley Fool, 2017', items: [
    {p: 'ep006.kinetic', x: 960, y: 580, at: 'percent', value: 40, suffix: '%', label: 'OF THE PARTNERSHIP · AMERICAN EXPRESS', size: 340},
  ]},
  {a: 67, b: 67, title: 'THE STOCK RECOVERS.', mood: 'danger', items: [
    {p: 'ep006.growth-chart', x: 960, y: 820, at: 'stock', points: [58, 60, 65, 78, 95, 120, 150, 190], end: 'RECOVERS', s: 0.95, dur: 45},
    {p: 'tag', text: 'THE PARTNERS MAKE MILLIONS', x: 960, y: 270, at: 'millions'},
  ]},
  {a: 68, b: 69, title: 'A TEXTILE MILL: BERKSHIRE HATHAWAY.', mood: 'danger', items: [
    {p: 'ribbon', text: '1962 · NEW BEDFORD, MASSACHUSETTS', x: 1840, y: 245, at: 'since'},
    {p: 'ep006.textile-mill', x: 960, y: 800, at: 'textile', mode: 'running', sign: 'BERKSHIRE HATHAWAY', signAt: 2.6, s: 1},
  ]},
  {a: 70, b: 70, title: 'CIGAR BUTT OR WHOLE FACTORY?', mood: 'danger', items: [
    {p: 'ep006.cigar-butt', x: 500, y: 800, at: 'cigar-butt', s: 0.95},
    {p: 'ep006.textile-mill', x: 1380, y: 800, at: 'factory', mode: 'running', s: 0.85},
    {p: 'tag', text: 'CIGAR BUTT OR WHOLE FACTORY?', x: 960, y: 270, at: 'whole'},
  ]},

  // ---- CHAPTER 4: THE MILL IN NEW BEDFORD ----
  {a: 71, b: 72, title: 'THE MILL BUYS BACK ITS STOCK.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'ep006.textile-mill', x: 480, y: 800, at: 'plants', mode: 'dark', s: 0.85},
    {p: 'ep006.stock-certificate', x: 1140, y: 800, at: 'stock', text: 'BERKSHIRE HATHAWAY INC.', n: 3, shares: 'BUYBACK', s: 0.9},
    wb(1620, 'SELLS BACK AT A PROFIT', 'Buffett', {s: 0.8}),
  ]},
  {a: 73, b: 74, title: 'THE HANDSHAKE: $11.50.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'ribbon', text: '1964', x: 1840, y: 245, at: '1964'},
    sil(480, 'THE MILL\'S PRESIDENT', 'THE HANDSHAKE', 'president'),
    {p: 'ep006.kinetic', x: 1330, y: 600, at: 'Eleven', value: 11.5, decimals: 2, prefix: '$', label: 'A SHARE', size: 260},
  ]},
  {a: 75, b: 75, title: 'THE OFFER ARRIVES BY MAIL.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'ep006.tender-letter', x: 960, y: 800, at: 'mail', mode: 'mail', s: 1.1},
  ]},
  {a: 76, b: 76, title: 'ELEVEN AND THREE-EIGHTHS.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'ep006.tender-letter', x: 960, y: 800, at: 'three-eighths', mode: 'reveal', offer: '$11 3/8', promise: '$11.50', s: 1.1},
  ]},
  {a: 77, b: 77, title: 'AN EIGHTH LESS.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'compare', x: 960, y: 580, at: 0, then: 'less', vals: [1, 0.989], nums: ['$11.50', '$11.375'], labels: ['HANDSHAKE', 'LETTER'], hot: 1},
    {p: 'tag', text: '12.5¢ LESS', x: 960, y: 270, at: 'eighth'},
  ]},
  {a: 78, b: 79, title: 'FURIOUS. HE BUYS INSTEAD.', mood: 'danger', items: [
    wb(480, 'FURIOUS', 'Buffett'),
    {p: 'ep006.tender-letter', x: 1300, y: 800, at: 'furious', mode: 'reveal', offer: '$11 3/8', promise: '$11.50', s: 0.85},
    {p: 'stamp', text: 'BUY', x: 1300, y: 420, at: 'buys', size: 120},
  ]},
  {a: 80, b: 81, title: '1965: CONTROL.', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter', items: [
    {p: 'ribbon', text: '1965 · CONTROL', x: 1840, y: 245, at: '1965'},
    {p: 'ep006.textile-mill', x: 1300, y: 800, at: 'mill', mode: 'dark', s: 0.9},
    sil(480, 'THE PRESIDENT', 'OUT', 'president'),
    {p: 'stamp', text: 'CONTROL', x: 960, y: 400, at: 'control', size: 90},
  ]},
  {a: 82, b: 83, title: '"MONUMENTALLY STUPID."', mood: 'danger', source: 'Berkshire Hathaway 2014 shareholder letter (Feb 28, 2015); Fortune, Feb 28, 2015', items: [
    {p: 'letter', x: 560, y: 560, at: 'letter', header: 'BERKSHIRE 2014 LETTER', lines: ['■■■■■■ ■■■■ ■■■■■■■', 'A MONUMENTALLY STUPID DECISION', '■■■■ ■■■■■■ ■■■', '■■■■■■■ ■■■■■'], hl: [1], s: 1.2},
    {p: 'ep006.kinetic', x: 1400, y: 600, at: 'hundred', value: 100, prefix: '$', suffix: ' BILLION', label: 'FORTUNE: THE COST', size: 170},
  ]},
  {a: 84, b: 84, title: '1985: THE LOOMS STOP.', mood: 'danger', source: 'Berkshire history', items: [
    {p: 'ep006.textile-mill', x: 960, y: 800, at: 'looms', mode: 'dark', darkAt: 1.8, year: '1985', s: 1},
    {p: 'ribbon', text: '1985 · CLOSED', x: 1840, y: 245, at: 'stopped'},
  ]},
  {a: 85, b: 85, title: 'PIECE 1 OF 3: THE GRUDGE.', mood: 'danger', items: [
    {p: 'ep006.textile-mill', x: 480, y: 800, at: 'grudge', mode: 'shell', s: 0.8},
    {p: 'ep006.growth-chart', x: 1400, y: 800, at: 'trillion', points: expo(14, 1, 120), end: '$1.2T', s: 0.72, dur: 40},
    {p: 'tag', text: 'PIECE 1 OF 3: THE GRUDGE', x: 960, y: 270, at: 'grudge'},
  ]},

  // ---- CHAPTER 5: THE INSURANCE TRICK ----
  {smooth: true, a: 86, b: 87, title: 'AN OMAHA INSURER · 1967.', mood: 'facts', source: 'encyclopedia.com (Berkshire history)', items: [
    {p: 'ep006.float-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 88, b: 89, title: 'HERE\'S THE TRICK.', mood: 'facts', items: [
    {p: 'ep006.float-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 90, b: 91, title: 'CLAIMS COME LATER.', mood: 'facts', source: 'Berkshire letters (float)', items: [
    {p: 'ep006.float-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 92, b: 92, title: 'INVESTING THE FLOAT.', mood: 'facts', source: 'Berkshire letters', items: [
    {p: 'ep006.float-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 93, b: 93, title: 'THE MILL BECOMES A SHELL.', mood: 'facts', items: [
    {p: 'ep006.float-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {a: 94, b: 94, title: '1972: SEE\'S CANDIES.', mood: 'facts', source: 'Berkshire letters via encyclopedia.com', items: [
    {p: 'ribbon', text: '1972 · CALIFORNIA', x: 1840, y: 245, at: '1972'},
    {p: 'ep006.candy-box', x: 560, y: 800, at: 'Candies', mode: 'open', s: 1},
    {p: 'ep006.kinetic', x: 1400, y: 600, at: 'million', value: 25, prefix: '$', suffix: 'M', label: 'THE PRICE', size: 260},
  ]},
  {a: 95, b: 95, title: '$1.65B BACK BY 2011.', mood: 'facts', source: 'Berkshire letters (See\'s), via Fortune', items: [
    {p: 'ep006.candy-box', x: 960, y: 800, at: 'candy', mode: 'return', counter: '$1.65B PRETAX BY 2011', s: 1.05},
  ]},
  {a: 96, b: 98, title: 'MUNGER\'S RULE.', mood: 'facts', source: 'Wikimedia Commons (Munger: CC BY 2.0) · Berkshire 1989 letter', items: [
    {p: 'card', id: 'mun0', kind: 'photo', src: P_MUNGER, name: 'CHARLIE MUNGER', role: 'PARTNER', x: 520, y: 540, at: 'Munger', s: 1.1},
    {p: 'card', id: 'buf0', kind: 'photo', src: P_WB, name: 'WARREN BUFFETT', role: 'WROTE IT DOWN', x: 1400, y: 540, at: 'Buffett', s: 1.1},
    {p: 'string', from: 'mun0', to: 'buf0', at: 'Munger'},
  ]},
  {a: 99, b: 99, title: 'WONDERFUL COMPANY, FAIR PRICE.', mood: 'facts', source: 'Berkshire Hathaway 1989 shareholder letter', items: [
    {p: 'compare', x: 960, y: 580, at: 0, then: 'beats', vals: [3, 1], nums: ['WINS', 'LOSES'], labels: ['WONDERFUL CO · FAIR PRICE', 'FAIR CO · WONDERFUL PRICE'], hot: 0},
  ]},
  {a: 100, b: 100, title: '1988: COCA-COLA.', mood: 'facts', source: 'PBS NewsHour; Fortune', items: [
    {p: 'ribbon', text: '1988', x: 1840, y: 245, at: '1988'},
    {p: 'ep006.coke-bottles', x: 500, y: 800, at: 'Coca-Cola', mode: 'pie', slice: '~7%', s: 1},
    {p: 'ep006.kinetic', x: 1400, y: 600, at: 'billion', value: 1, prefix: '$', suffix: 'B+', label: 'JUST OVER', size: 280},
  ]},
  {a: 101, b: 101, title: 'THE NICKEL BOY, NOW A SHAREHOLDER.', mood: 'facts', items: [
    {p: 'ep006.coke-bottles', x: 960, y: 800, at: 'Coke', mode: 'carton', coin: true, s: 1.1},
    {p: 'tag', text: 'A SLICE OF IT', x: 960, y: 290, at: 'slice'},
  ]},
  {a: 102, b: 102, title: '1996: THE REST OF GEICO.', mood: 'facts', source: 'Berkshire history', items: [
    {p: 'ribbon', text: '1996 · GEICO', x: 1840, y: 245, at: '1996'},
    {p: 'ep006.train', x: 520, y: 790, at: 'train', mode: 'echo', s: 0.7},
    {p: 'ep006.float-tank', x: 1380, y: 800, at: 'float', mode: 'feed', to: 'INVESTMENTS', s: 0.9},
  ]},
  {a: 103, b: 104, title: 'RAILROADS, POWER, APPLE.', mood: 'facts', source: 'Berkshire filings', items: [
    {p: 'ep006.train', x: 560, y: 800, at: 'railroads', mode: 'freight', pass: true, s: 0.8},
    {p: 'tag', text: 'POWER COMPANIES', x: 1250, y: 400, at: 'power'},
    {p: 'card', kind: 'text', text: 'APPLE', name: 'LATER', role: 'A BET THAT SPLIT HIS FANS', x: 1400, y: 640, at: 'Apple', w: 440, h: 300},
    {p: 'tag', text: 'GENIUS OR LATE?', x: 1400, y: 300, at: 'splitting'},
  ]},
  {smooth: true, a: 105, b: 106, title: '+5,502,284% VS. +39,054%.', mood: 'facts', source: 'Berkshire 2024 letter (via Statista, NBC)', items: [
    {p: 'ep006.growth-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 107, b: 107, title: '20% A YEAR. AGAINST 10.', mood: 'facts', source: 'Berkshire 2024 letter · BERKSHIRE AFTER TAX · S&P PRE-TAX', items: [
    {p: 'ep006.growth-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {a: 108, b: 108, title: 'RICHEST PERSON ON EARTH · 2008.', mood: 'facts', source: 'Forbes, Mar 2008', items: [
    wb(960, 'FORBES · #1 · 2008', 'him', {name: 'HIM'}),
    {p: 'ribbon', text: '#1 · 2008', x: 1840, y: 245, at: 'Forbes'},
  ]},
  {a: 109, b: 109, title: 'AUTUMN 2008: THE BANKS FAIL.', mood: 'danger', items: [
    {p: 'building', kind: 'bank', x: 620, y: 780, at: 'banks', label: 'BANK'},
    {p: 'building', kind: 'bank', x: 1300, y: 780, at: 'failing', label: 'BANK'},
    {p: 'stamp', text: 'FAILING', x: 960, y: 470, at: 'failing', size: 110},
  ]},
  {a: 110, b: 111, title: '$5 BILLION INTO GOLDMAN.', mood: 'danger', source: 'Goldman Sachs press release, Sep 23, 2008', items: [
    {p: 'ribbon', text: 'SEPT 2008', x: 1840, y: 245, at: 'September'},
    {p: 'card', kind: 'text', text: 'GOLDMAN', name: 'GOLDMAN SACHS', role: 'SEPT 2008', x: 1450, y: 540, at: 'Goldman', w: 480, h: 320},
    {p: 'money', x: 640, y: 560, x2: 1180, y2: 560, text: '$5B', at: 'billion'},
    {p: 'tag', text: '10% DIVIDEND A YEAR', x: 960, y: 300, at: 'percent'},
  ]},
  {a: 112, b: 113, title: 'FEARFUL. GREEDY. SINCE 1986.', mood: 'facts', source: 'Berkshire Hathaway 1986 shareholder letter', items: [
    {p: 'card', kind: 'text', text: '1986', name: 'BERKSHIRE LETTER', role: 'THE RULE', x: 520, y: 540, at: 'rule', w: 460, h: 340},
    {p: 'card', kind: 'text', text: 'BE FEARFUL', name: 'WHEN OTHERS ARE GREEDY', x: 1300, y: 430, at: 'fearful', w: 520, h: 280},
    {p: 'card', kind: 'text', text: 'BE GREEDY', name: 'WHEN OTHERS ARE FEARFUL', x: 1300, y: 780, at: 'greedy', w: 520, h: 280},
  ]},

  // ---- CHAPTER 6: THE MAN IN THE OMAHA HOUSE ----
  {a: 114, b: 114, title: 'THE SAME HOUSE SINCE 1958.', mood: 'facts', items: [
    {p: 'ribbon', text: '1958', x: 1840, y: 245, at: '1958'},
    {p: 'ep006.omaha-house', x: 960, y: 810, at: 'house', year: 'SINCE 1958', s: 1.05},
  ]},
  {a: 115, b: 115, title: '$100,000 A YEAR. SINCE 1980.', mood: 'facts', source: 'SCMP, Mar 2021 (Berkshire proxy statements)', items: [
    {p: 'ep006.kinetic', x: 960, y: 580, at: 'hundred', value: 100000, prefix: '$', label: 'SALARY · UNCHANGED SINCE 1980', size: 250},
  ]},
  {a: 116, b: 117, title: 'BREAKFAST BY THE MARKET.', mood: 'facts', source: 'Becoming Warren Buffett (HBO, 2017), via Money, Jan 2017', items: [
    {p: 'ep006.breakfast-bag', x: 520, y: 800, at: 'breakfast', item: 'biscuit', prices: [], s: 1},
    {p: 'ep006.growth-chart', x: 1380, y: 800, at: 'market', points: wob(lin(12, 40, 60), 0.18), end: 'THE MARKET', s: 0.72, dur: 40},
    {p: 'tag', text: 'HBO · 2017', x: 1380, y: 270, at: 'HBO'},
  ]},
  {a: 118, b: 118, title: 'A GOOD DAY: $3.17.', mood: 'facts', source: 'HBO, 2017', items: [
    {p: 'ep006.breakfast-bag', x: 960, y: 800, at: 'biscuit', item: 'biscuit', prices: ['$3.17'], s: 1.1},
    {p: 'tag', text: 'MARKET UP', x: 960, y: 280, at: 'good'},
  ]},
  {a: 119, b: 119, title: 'A BAD DAY: $2.61.', mood: 'facts', source: 'HBO, 2017', items: [
    {p: 'ep006.breakfast-bag', x: 960, y: 800, at: 'sausage', item: 'sausage', prices: ['$2.61'], s: 1.1},
    {p: 'tag', text: 'MARKET DOWN', x: 960, y: 280, at: 'bad'},
  ]},
  {a: 120, b: 120, title: 'AND A COKE.', mood: 'facts', items: [
    {p: 'ep006.coke-bottles', x: 960, y: 800, at: 'Coke', mode: 'carton', n: 1, s: 1},
  ]},
  {a: 121, b: 122, title: 'THE $19 MILLION LUNCH.', mood: 'facts', source: 'Fortune, June 18, 2022', items: [
    {p: 'ribbon', text: 'SAN FRANCISCO · CHARITY', x: 1840, y: 245, at: 'San'},
    {p: 'ep006.lunch-auction', x: 960, y: 800, at: 'lunch', value: 19, slamAt: 3.4, s: 1.05},
  ]},
  {a: 123, b: 125, title: '', mood: 'facts', cleanVideo: true, footage: 'watcherguru-berkshire', footageFit: 'contain', footageRate: 2.25, source: "Chart animation: @WatcherGuru (used with permission) · Barron's analysis via Entrepreneur, 2025 · ONE ANALYSIS", items: [
    {p: 'tag', text: 'THE STRANGEST NUMBER?', x: 1180, y: 250, at: 'strangest'},
  ]},
  {a: 126, b: 126, title: 'RIGHT ABOUT EVERYTHING?', mood: 'facts', items: [
    wb(960, 'RIGHT ABOUT EVERYTHING?', 'right', {name: 'HE', s: 0.85, y: 470}),
    {p: 'tag', text: 'YES', x: 700, y: 860, at: 'everything', color: '#1a1410'},
    {p: 'tag', text: 'NO', x: 1220, y: 860, at: 'everything'},
  ]},

  // ---- CHAPTER 7: THE OTHER SIDE OF THE LEDGER ----
  {a: 127, b: 127, title: 'PIECE 2 OF 3: THE MISTAKES.', mood: 'danger', source: 'Berkshire shareholder letters', items: [
    {p: 'tag', text: 'PIECE 2 OF 3: THE MISTAKES', x: 960, y: 270, at: 'mistakes'},
    {p: 'letter', x: 960, y: 580, at: 'letters', header: 'ANNUAL LETTER · MISTAKES', lines: ['■■■■■■ ■■■■ ■■■■■■■', 'OUR MISTAKES, EVERY YEAR', '■■■■ ■■■■■■ ■■■', '■■■■■■■ ■■■■■'], hl: [1], s: 1.25},
  ]},
  {a: 128, b: 129, title: '1993: DEXTER SHOE.', mood: 'danger', source: 'Berkshire 2007 / 2014 letters', items: [
    {p: 'ribbon', text: '1993 · MAINE', x: 1840, y: 245, at: '1993'},
    {p: 'ep006.shoe-crush', x: 520, y: 800, at: 'shoemaker', mode: 'stand', text: 'MAINE · USA', s: 1},
    {p: 'ep006.kinetic', x: 1380, y: 600, at: 'million', value: 433, prefix: '$', suffix: 'M IN STOCK', label: 'THE PRICE', size: 160},
  ]},
  {a: 130, b: 130, title: 'CHEAP IMPORTS CRUSHED IT.', mood: 'danger', items: [
    {p: 'ep006.shoe-crush', x: 960, y: 800, at: 'imports', mode: 'crush', crushAt: 0.4, wave: 'IMPORTS', s: 1.1},
  ]},
  {a: 131, b: 132, title: 'THE WORST DEAL.', mood: 'danger', source: 'Berkshire Hathaway 2007 shareholder letter; 2014 letter', items: [
    {p: 'letter', x: 520, y: 560, at: 'letter', header: 'BERKSHIRE 2007 LETTER', lines: ['■■■■■■ ■■■■ ■■■■■■■', 'THE WORST DEAL I EVER MADE', '■■■■ ■■■■■■ ■■■', '■■■■■■■ ■■■■■'], hl: [1], s: 1.15},
    {p: 'ep006.growth-chart', x: 1400, y: 800, at: 'price', points: expo(12, 1, 20), end: 'COST ↑', s: 0.72, dur: 40},
  ]},
  {a: 133, b: 134, title: '1991: SALOMON ADMITS FALSE BIDS.', mood: 'danger', source: 'Salomon Brothers admission, Aug 1991 (NYT, Aug 1991)', items: [
    {p: 'ribbon', text: '1991', x: 1840, y: 245, at: '1991'},
    {p: 'ep006.bid-slips', x: 600, y: 800, at: 'bids', n: 6, stamp: 'FALSE BID · ADMITTED', stampAt: 2.2, s: 1},
    {p: 'card', id: 'brk0', kind: 'text', text: 'BERKSHIRE', name: 'BIG INVESTOR', x: 1440, y: 440, at: 'Berkshire', w: 440, h: 260},
    {p: 'card', id: 'sal0', kind: 'text', text: 'SALOMON', name: 'SALOMON BROTHERS', x: 1440, y: 820, at: 'Salomon', w: 400, h: 260},
    {p: 'string', from: 'brk0', to: 'sal0', at: 'investors'},
  ]},
  {a: 135, b: 135, title: 'INTERIM CHAIRMAN.', mood: 'danger', items: [
    wb(960, 'INTERIM CHAIRMAN', 'Buffett'),
    {p: 'tag', text: 'INTERIM CHAIRMAN', x: 960, y: 270, at: 'chairman'},
  ]},
  {a: 136, b: 136, title: 'FORGIVE MONEY, NOT REPUTATION.', mood: 'danger', source: 'Buffett testimony to Congress, Sep 1991 (paraphrased)', items: [
    {p: 'building', kind: 'capitol', x: 520, y: 790, at: 'Congress', label: 'CONGRESS'},
    {p: 'card', kind: 'text', text: 'LOSE MONEY', name: 'UNDERSTANDING', x: 1300, y: 430, at: 'money', w: 520, h: 260},
    {p: 'card', kind: 'text', text: 'LOSE REPUTATION', name: 'RUTHLESS', x: 1300, y: 780, at: 'reputation', w: 520, h: 260},
    {p: 'tag', text: 'PARAPHRASE', x: 1300, y: 280, at: 'forgive'},
  ]},
  {a: 137, b: 138, title: 'THE CRITICS.', mood: 'danger', source: 'Berkshire annual reports', items: [
    {p: 'ribbon', text: 'CRITICS', x: 1840, y: 245, at: 'critics'},
    {p: 'ep006.growth-chart', x: 960, y: 830, at: 'trailed', points: [100, 118, 135, 150, 170, 185, 200, 220], series2: [100, 124, 150, 175, 205, 235, 270, 310], end: 'BERKSHIRE', end2: 'S&P 500', yLabel: '2009–2022', s: 0.95, dur: 55},
  ]},
  {a: 139, b: 139, title: 'APPLE CAME LATE · 2016.', mood: 'danger', source: 'Berkshire 13F filings', items: [
    {p: 'ribbon', text: '2016', x: 1840, y: 245, at: 0.2},
    {p: 'card', kind: 'text', text: 'APPLE', name: 'BOUGHT 2016', role: 'AFTER THE TECH BOOM', x: 960, y: 560, at: 'Apple', w: 520, h: 360},
  ]},
  {a: 140, b: 140, title: '2024: SOLD TWO THIRDS.', mood: 'danger', source: 'Berkshire filings, 2024', items: [
    {p: 'tag', text: 'APPLE: SOLD ABOUT TWO THIRDS', x: 960, y: 270, at: 'sold'},
    {p: 'ep006.cash-vault', x: 960, y: 800, at: 'cash', value: 100, prefix: '$', suffix: 'B', s: 1},
  ]},
  {a: 141, b: 141, title: '$397 BILLION IN CASH.', mood: 'danger', source: 'Fortune / AP, May 2, 2026', items: [
    {p: 'ep006.cash-vault', x: 960, y: 800, at: 'billion', value: 397, prefix: '$', suffix: 'B', label: 'Q1 2026', s: 1.1},
  ]},
  {a: 142, b: 142, title: 'CAUTION OR LOST NERVE?', mood: 'danger', items: [
    {p: 'ep006.cash-vault', x: 960, y: 800, at: 'pile', value: 397, prefix: '$', suffix: 'B', s: 0.85},
    {p: 'tag', text: 'CAUTION', x: 520, y: 400, at: 'caution'},
    {p: 'tag', text: 'LOST NERVE', x: 1400, y: 400, at: 'nerve'},
  ]},
  {a: 143, b: 144, title: '17.4% VS. 33–41%.', mood: 'danger', source: 'Buffett, "Stop Coddling the Super-Rich", NYT, Aug 14, 2011', items: [
    {p: 'ep006.tax-form', x: 960, y: 820, at: 'tax', mode: 'rates', rates: [17.4, 33], labels: ['BUFFETT 17.4%', 'STAFF 33–41%'], s: 1.05},
    {p: 'ribbon', text: '2011', x: 1840, y: 245, at: '2011'},
  ]},
  {a: 145, b: 145, title: 'HONEST, OR JUST WRITE A BIGGER CHECK?', mood: 'danger', items: [
    {p: 'ep006.tax-form', x: 960, y: 820, at: 'check', mode: 'check', s: 1},
    {p: 'tag', text: 'HONEST', x: 520, y: 420, at: 'honest'},
    {p: 'tag', text: 'WRITE A BIGGER CHECK', x: 1400, y: 420, at: 'check'},
  ]},
  {a: 146, b: 146, title: 'WHO DECIDES?', mood: 'danger', items: [
    {p: 'ep006.trust-deed', x: 960, y: 770, at: 'who', mode: 'cards', s: 1.1},
    {p: 'tag', text: 'WHO DECIDES?', x: 960, y: 300, at: 'who'},
  ]},

  // ---- CHAPTER 8: WHERE THE MONEY GOES ----
  {smooth: true, a: 147, b: 147, title: 'PIECE 3 OF 3: THE FORTUNE.', mood: 'context', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 148, b: 148, title: '2006: MOST TO CHARITY.', mood: 'context', source: 'Buffett pledge letters, June 2006', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 149, b: 149, title: '2010: THE GIVING PLEDGE.', mood: 'context', source: 'givingpledge.org', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 150, b: 151, title: 'JUNE 2024: A NEW PLAN.', mood: 'context', source: 'WSJ interview, June 28, 2024', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 152, b: 152, title: 'NOTHING FOR GATES.', mood: 'context', source: 'WSJ, June 28, 2024; GeekWire, June 28, 2024', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {smooth: true, a: 153, b: 154, title: 'THREE CHILDREN. UNANIMOUS.', mood: 'context', source: 'Buffett statement, June 28, 2024', items: [
    {p: 'ep006.fortune-sim', x: 0, y: 0, at: 0, s: 1, sim: true},
  ]},
  {a: 155, b: 156, title: 'WHO RUNS BERKSHIRE NOW?', mood: 'context', source: 'Fortune, May 2026 · Greg Abel: Wikimedia Commons (CC BY-SA 4.0)', items: [
    {p: 'tag', text: 'WHO RUNS BERKSHIRE NOW?', x: 960, y: 270, at: 'who'},
    {p: 'chair', x: 520, y: 820, at: 'CEO'},
    {p: 'card', kind: 'photo', src: P_ABEL, name: 'GREG ABEL', role: 'CEO · JAN 2026', x: 1380, y: 560, at: 'Greg', s: 1.1},
  ]},
  {a: 157, b: 158, title: 'HOWARD TAKES THE CHAIR.', mood: 'context', source: 'NPR / PBS / AP, Sep 18, 2026 · Howard Buffett: Wikimedia Commons (CC0)', items: [
    {p: 'ribbon', text: 'SEP 2026', x: 1840, y: 245, at: 'September'},
    wb(520, 'CHAIRMAN EMERITUS', 'Buffett', {s: 1}),
    {p: 'card', kind: 'photo', src: P_HOWARD, name: 'HOWARD BUFFETT', role: 'CHAIRMAN', x: 1240, y: 540, at: 'Howard', s: 1.1},
    {p: 'tag', text: 'GUARDS THE CULTURE', x: 1240, y: 270, at: 'culture'},
  ]},
  {a: 159, b: 159, title: 'HONORED AT THE NEXT MEETING.', mood: 'context', source: 'Berkshire release, Business Wire, Dec 1, 2026', items: [
    {p: 'ribbon', text: 'NEXT ANNUAL MEETING · OMAHA', x: 1840, y: 245, at: 'annual'},
    {p: 'ep006.arena', x: 960, y: 800, at: 'annual', mode: 'fill', count: 0, s: 0.95},
  ]},
  {a: 160, b: 160, title: 'TENS OF THOUSANDS, FOR HOURS.', mood: 'context', footage: 'empty-arena-seats', items: [
    {p: 'ep006.arena', x: 960, y: 800, at: 'arena', mode: 'fill', count: 40000, s: 1},
  ]},
  {a: 161, b: 161, title: 'NOW ABEL ANSWERS ALONE.', mood: 'context', footage: 'empty-arena-seats', items: [
    {p: 'ep006.arena', x: 620, y: 800, at: 'alone', mode: 'alone', darkAt: 1.4, s: 0.85},
    {p: 'card', kind: 'photo', src: P_ABEL, name: 'GREG ABEL', role: 'CEO', x: 1420, y: 480, at: 'Abel', s: 0.9},
    {p: 'ep006.cash-vault', x: 1600, y: 850, at: 'billion', value: 400, prefix: '~$', suffix: 'B', s: 0.55},
  ]},
  {a: 162, b: 162, title: 'IT ALL STARTED WITH SIX BOTTLES.', mood: 'context', items: [
    {p: 'ep006.coke-bottles', x: 960, y: 800, at: 'bottles', mode: 'sell', coin: true, s: 1.1},
    {p: 'tag', text: 'A NICKEL EACH', x: 960, y: 290, at: 'nickel'},
  ]},
  {a: 163, b: 163, title: '1930–2026.', mood: 'context', fx: true, items: [
    wb(960, '1930–2026', 0, {s: 1.25, name: 'HIM'}),
    {p: 'tag', text: 'WHETHER HIS WAY OUTLIVES HIM: NOBODY CAN SAY YET', x: 960, y: 900, at: 'nobody'},
  ]},
];

const CHAPTERS: [number, string][] = [
  [0, '00 / THE LAST STATEMENT'],
  [11, '01 / THE BOY WITH THE BOTTLES'],
  [32, '02 / THE TEACHER IN NEW YORK'],
  [59, '03 / THE SALAD OIL BET'],
  [71, '04 / THE MILL IN NEW BEDFORD'],
  [86, '05 / THE INSURANCE TRICK'],
  [114, '06 / THE MAN IN THE OMAHA HOUSE'],
  [127, '07 / THE OTHER SIDE OF THE LEDGER'],
  [147, '08 / WHERE THE MONEY GOES'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== 164) throw new Error(`ep006: timing has ${t.length} lines, expected 164`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep006: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== 163) throw new Error(`ep006: scenes end at line ${prev}, expected 163`);
  return SPECS.map((sp, k) => {
    const ch = [...CHAPTERS].reverse().find(([s]) => sp.a >= s)!;
    const start = k === 0 ? 0 : t[sp.a].start;
    const end = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
    const caption = t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' ');
    // owner rule (DIRECTOR-NOTES 52): never a red or cream background, always the dark dossier like EP 005
    return {
      template: 'recipe', recipe: 'compose', items: sp.items.map((it) => (it.sim ? {...it, T0: start, dur: end - start} : it)), title: sp.title, source: sp.source,
      mood: 'context', chapter: ch[1], caption, captions: false,
      seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, part: 0,
      backdrop: 'dossier', footage: sp.footage, footageFit: sp.footageFit, footageRate: sp.footageRate, cleanVideo: sp.cleanVideo, ep: '006', fx: sp.fx, smooth: sp.smooth, motion: !sp.smooth, quiet: true,
    } as Scene;
  });
};
