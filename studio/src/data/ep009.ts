import type {Scene} from '../types';
import {moodForChapter} from '../theme';
import TIMING from './ep009-timing.json';
import SBS from './ep009-soundbites.json';

// EP 009: Huawei vs Nvidia. Built from episodes/009-huawei-vs-nvidia/shot-list.md + visual-plan.md (line numbers = L<N>).
// One compose scene spans lines a..b; items land on their narrated word `at`. Moods navy/forest/plum/slate per chapter,
// no full-screen video/image backgrounds (stock only in framed half-screen cards), no burnt-in captions, no scene titles (DIRECTOR-NOTES 63, 48, 68).
type Spec = {a: number; b: number; items?: any[]; source?: string; component?: string; board?: number; x?: Record<string, any>};

const PAPER = '#F2EEE6';
const CRIMSON = '#C8141E';
// Real free-licence photos (R-REALPIC). Jensen Huang: Peter Dasilva, EU audiovisual service, CC BY 4.0, Wikimedia Commons
// "File:Jensen Huang (cropped) (2024).jpg". Donald Trump: official 2025 portrait by Daniel Torok, public domain (US government work),
// Wikimedia Commons "File:Donald Trump official portrait, 2025 (cropped headshot).jpg".
const P_HUANG = 'assets/ep009/photos/jensen-huang.jpg';
const P_TRUMP = 'assets/ep009/photos/donald-trump.jpg';
const huang = (x: number, at: any = 0, y = 540) => ({p: 'card', kind: 'photo', src: P_HUANG, name: 'JENSEN HUANG', role: 'CEO · NVIDIA', x, y, at, s: 1.05});
const trump = (x: number, at: any = 0, y = 540) => ({p: 'card', kind: 'photo', src: P_TRUMP, name: 'DONALD TRUMP', role: 'U.S. PRESIDENT', x, y, at, s: 1.05});
const flag = (name: string, file: string, x: number, at: any, y = 560, s = 0.8) => ({p: 'card', kind: 'photo', src: file.startsWith('flags/') ? file : `assets/ep009/photos/${file}`, fit: 'meet', name, role: '', x, y, at, s});
const tag = (text: string, x: number, y: number, at: any = 0) => ({p: 'tag', text, x, y, at});
const stamp = (text: string, x: number, y: number, at: any = 0, size = 90, r = -8) => ({p: 'stamp', text, x, y, at, size, r});
const text = (t: string, x: number, y: number, at: any, size = 150, color = PAPER) => ({p: 'text', text: t, x, y, at, size, color});
const C = (id: string, x: number, y: number, at: any, extra: any = {}) => ({p: `ep009.${id}`, x, y, at, ...extra});
const CORK = [{label: 'TENCENT'}, {label: 'ALIBABA'}, {label: 'BYTEDANCE'}, {label: 'HUAWEI'}, {label: 'NVIDIA'}];
const host = (cam: string, screens: any[], extra: any = {}) => ({component: 'ep009.host', x: {cam, screens, cork: CORK, ...extra}});
const stock = (clip: string, cardLabel: string, prop: any, extra: any = {}) => ({component: 'ep009.stock', x: {clip, cardLabel, prop, ...extra}});

// Animated ambient environment behind compose scenes (components/Ambient.tsx), one per chapter.
const ENV: ('net' | 'city' | 'dc' | 'capitol' | 'paper')[] = ['net', 'city', 'dc', 'capitol', 'paper', 'dc', 'capitol', 'net'];

const SPECS: Spec[] = [
  // ---- CHAPTER 0: THE MONEY MOVES ----
  {a: 0, b: 0, source: 'Reuters, Dec 2, 2026 · ACCORDING TO REPORTS', items: [C('gpu-board', 480, 830, 0, {label: 'NVIDIA'}), {p: 'money', x: 700, y: 640, x2: 1300, y2: 640, at: 'moving', text: '$'}, tag('TENCENT', 1560, 430, 'biggest'), tag('ALIBABA', 1560, 560, 'tech'), tag('BYTEDANCE', 1560, 690, 'companies'), tag('REPORTEDLY', 960, 340, 'reportedly')]},
  {a: 1, b: 1, items: [C('license-form', 560, 930, 'rules', {title: 'US EXPORT RULES', fields: ['ADVANCED AI CHIPS', 'CHINA: RESTRICTED']}), C('ascend-chip', 1360, 830, 'Huawei', {mode: 'glow', label: 'HUAWEI'}), tag('MAY BE THE REASON', 960, 340, 'reason')]},
  {a: 2, b: 2, ...host('close', [{at: 0, title: 'A CUSTOMER LIST?', rows: ['TENCENT', 'ALIBABA', 'BYTEDANCE']}])},
  {a: 3, b: 5, component: 'ep009.canvas', board: 1, source: 'Jensen Huang, public remarks · his own figures'},
  {a: 6, b: 6, items: [C('gpu-board', 480, 830, 0, {label: 'NVIDIA'}), {p: 'money', x: 700, y: 640, x2: 1400, y2: 640, at: 'moving', text: '$'}, tag('SOMEWHERE ELSE', 1400, 420, 'somewhere')]},
  {a: 7, b: 7, items: [C('ascend-chip', 420, 830, 'Huawei', {label: 'HUAWEI'}), C('ascend-chip', 960, 830, 'startups', {text: 'STARTUP', label: 'CHINESE STARTUPS'}), C('ascend-chip', 1500, 830, 'design', {text: 'IN-HOUSE', label: 'THEIR OWN DESIGNS'})]},
  {a: 8, b: 10, ...host('wide-push', [{at: 0, title: 'A PROBLEM IN BEIJING', big: '?'}, {at: 1, prop: 'ep009.fab', it: {mode: 'slow', text: 'CHINA', label: "CAN'T MAKE ENOUGH"}}, {at: 2, prop: 'ep009.budget-ledger', it: {title: 'TENCENT · BUDGET', row: 'AI CHIPS', text: '¥ ?'}}], {pointAt: [2]})},

  // ---- CHAPTER 1: THE BUDGET ----
  {a: 11, b: 12, component: 'ep009.map', board: 1, source: 'Reuters exclusive, Dec 2, 2026 · four people familiar with the plans'},
  {a: 13, b: 13, source: 'Reuters, Dec 2, 2026 · ACCORDING TO SOURCES', items: [C('budget-ledger', 640, 900, 'planned', {title: 'TENCENT · 2027 PLAN', row: 'NVIDIA CHIPS', text: '≥ ¥30 BN'}), C('gpu-board', 1400, 830, 'Nvidia', {label: 'NVIDIA'}), tag("REUTERS' SOURCES", 960, 340, 'sources')]},
  {a: 14, b: 14, items: [{p: 'stack', x: 400, y: 820, n: 4, label: 'ONE BUYER', at: 'billion'}, text('≈ $4.2 BN', 1100, 580, 'four point', 170), tag('1 BUYER', 900, 760, 'one buyer'), tag('1 YEAR', 1320, 760, 'one year')]},
  {a: 15, b: 15, source: 'Reuters, Dec 2, 2026 · ACCORDING TO REPORTS', items: [C('budget-ledger', 700, 900, 'half', {mode: 'tear', title: 'TENCENT · 2027 PLAN', row: 'NVIDIA CHIPS', text: 'UP TO HALF'}), {p: 'card', kind: 'text', text: 'CN', name: 'CHINESE SUPPLIERS', role: 'REPORTEDLY', x: 1500, y: 540, at: 'Chinese', s: 1}, tag('REPORTEDLY', 960, 340, 'reportedly')]},
  {a: 16, b: 16, items: [C('budget-ledger', 960, 900, 0, {mode: 'gap', title: 'TENCENT · 2027 PLAN', row: 'NVIDIA CHIPS', text: 'HALF →'})]},
  {a: 17, b: 17, source: 'Reuters, Dec 2, 2026', items: [C('ascend-chip', 760, 830, 'Huawei', {label: '#1 DOMESTIC SUPPLIER'}), tag('ACCORDING TO THE REPORT', 1400, 540, 'according')]},
  {a: 18, b: 18, source: 'Market data · Reuters, Dec 2, 2026', items: [{p: 'card', kind: 'text', text: 'ENFLAME', name: 'ENFLAME', role: 'TENCENT-BACKED', x: 520, y: 540, at: 'Enflame', s: 1}, {p: 'compare', x: 1300, y: 820, vals: [1, 1.2], nums: ['BEFORE', '≈ +20%'], labels: ['SHARES', 'ON THE NEWS'], at: 'shares', then: 'jumped', hot: 1}]},
  {a: 19, b: 19, component: 'ep009.map', board: 2, source: 'Reuters, Dec 2, 2026 · amount not given'},
  {a: 20, b: 20, items: [{p: 'card', kind: 'text', text: 'T-HEAD', name: 'T-HEAD', role: "ALIBABA'S CHIP UNIT", x: 560, y: 540, at: 'T-Head', s: 1}, C('ascend-chip', 1350, 830, 'chip unit', {text: 'T-HEAD', label: 'IN-HOUSE CHIP'})]},
  {a: 21, b: 21, component: 'ep009.map', board: 3, source: 'Reuters, Dec 2, 2026 · REPORTEDLY'},
  {a: 22, b: 22, items: [C('ascend-chip', 660, 830, 'Huawei', {label: 'HUAWEI'}), C('ascend-chip', 1260, 830, 'Cambricon', {text: 'CAMBRICON', label: 'CAMBRICON · BEIJING'})]},
  {a: 23, b: 25, ...host('close', [{at: 0, title: "WHAT THE REPORT DOESN'T SAY", prop: 'ep009.budget-ledger', it: {title: 'TENCENT · 2027 PLAN', row: 'NVIDIA CHIPS', text: '≥ ¥30 BN'}}, {at: 1, prop: 'ep009.budget-ledger', it: {title: 'TENCENT · 2027 PLAN', row: 'NVIDIA CHIPS', text: '≥ ¥30 BN', stamps: ['NOT FINAL', 'NO RESPONSE', 'DECLINED']}}, {at: 2, title: 'A PLAN DESCRIBED BY SOURCES', rows: ['PLAN: YES', 'SIGNED ORDER: NO']}], {source: 'Reuters, Dec 2, 2026 · Nvidia declined to comment'})},
  {a: 26, b: 26, items: [C('gpu-board', 960, 830, 'best chips', {label: 'THE BEST CHIPS MONEY CAN BUY'}), tag('3 OF THE RICHEST BUYERS', 960, 340, 'richest')]},
  {a: 27, b: 27, items: [flag('MALAYSIA', 'flag-malaysia.svg', 960, 'Malaysia', 560, 1), tag('THE ANSWER STARTS HERE', 960, 340, 'answer')]},

  // ---- CHAPTER 2: THE RENTED ROUTE ----
  {a: 28, b: 28, items: [text('THE WORKAROUND', 960, 600, 'workaround', 130), {p: 'icon', icon: 'route', x: 960, y: 800, size: 200, at: 'simple'}]},
  {a: 29, b: 29, items: [C('gpu-board', 580, 830, "couldn't buy", {label: "CAN'T BUY"}), stamp('BLOCKED', 580, 520, 'buy', 80), C('gpu-board', 1360, 830, 'rent', {label: 'FOR RENT'})]},
  {a: 30, b: 30, component: 'ep009.map', board: 4},
  {a: 31, b: 31, items: [C('remote-link', 960, 860, 'log in', {from: 'SHENZHEN', to: 'DATA CENTER · MALAYSIA'})]},
  {a: 32, b: 32, ...stock('server-hall', 'THE CHIPS NEVER LEFT', {p: 'ep009.remote-link', k: 0.95, from: 'CHINA', to: 'MALAYSIA'})},
  {a: 33, b: 33, items: [C('remote-link', 960, 860, 'legal', {mode: 'legal', from: 'SHENZHEN', to: 'MALAYSIA'}), tag('UNTIL LAST MONTH', 960, 340, 'Until')]},
  {a: 34, b: 34, source: 'U.S. Commerce Department rule, Nov 19, 2026', items: [C('remote-link', 860, 860, 'closed', {mode: 'cut', cutAt: 40, from: 'SHENZHEN', to: 'MALAYSIA'}), {p: 'calendar', label: 'NOV', flips: 19, x: 1700, y: 480, at: 'November', sub: '2026'}]},
  {a: 35, b: 35, source: 'U.S. Commerce Department (BIS) rule: "Addressing Remote Access to Advanced Semiconductors"', items: [C('license-form', 700, 940, 'rule', {title: 'COMMERCE · NEW RULE', fields: ['REMOTE ACCESS', 'DATA CENTERS', 'ANYWHERE']}), tag('ANYWHERE IN THE WORLD', 1400, 540, 'anywhere')]},
  {a: 36, b: 36, items: [C('license-form', 960, 940, 'license', {fields: ['HQ: CHINA', 'COMPUTE > LIMIT'], verdict: 'US LICENSE REQUIRED', verdictAt: 70})]},
  {a: 37, b: 37, items: [text('90 DAYS', 600, 600, 'ninety', 150), {p: 'calendar', label: 'FEB', flips: 17, x: 1300, y: 540, at: 'February', sub: '2027'}]},
  {a: 38, b: 38, items: [C('license-form', 960, 940, 'license', {title: 'LICENSE LIST', fields: ['+5 COUNTRIES', 'THESE CHIPS'], verdict: 'LICENSE NEEDED', verdictAt: 40})]},
  {a: 39, b: 39, items: [flag('MALAYSIA', 'flag-malaysia.svg', 260, 'Malaysia'), flag('SINGAPORE', 'flag-singapore.svg', 610, 'Singapore'), flag('THAILAND', 'flag-thailand.svg', 960, 'Thailand'), flag('INDONESIA', 'flag-indonesia.svg', 1310, 'Indonesia'), flag('BRAZIL', 'flag-brazil.svg', 1660, 'Brazil')]},
  {a: 40, b: 40, items: [{p: 'route', x: 260, y: 700, x2: 900, y2: 700, a: 'CHINA', b: 'RENTED', blocked: true, at: 'rented route'}, tag('SHUT', 580, 480, 'shut'), {p: 'route', x: 1060, y: 700, x2: 1700, y2: 700, a: 'BUY', b: '?', at: 'buying'}]},
  {a: 41, b: 41, source: 'White House / Commerce, Dec 2025', items: [trump(560, 'Trump'), C('gpu-board', 1360, 830, 'H200', {label: 'H200 · APPROVED BUYERS'}), tag('DECEMBER 2025', 960, 340, 'December')]},
  {a: 42, b: 42, items: [{p: 'compare', x: 960, y: 820, vals: [75, 25], nums: ['75%', '25%'], labels: ['NVIDIA KEEPS', 'US GOVERNMENT'], at: 'government', then: 'twenty-five', hot: 1}]},
  {a: 43, b: 43, source: 'ACCORDING TO REPORTS', items: [C('license-form', 640, 930, 'approved', {mode: 'pile', label: 'APPROVED'}), text('400,000+', 1350, 600, 'four hundred', 140), tag('REPORTEDLY', 960, 340, 'reportedly')]},
  {a: 44, b: 44, source: 'ACCORDING TO REPORTS', items: [{p: 'compare', x: 960, y: 820, vals: [400, 10], nums: ['400,000+', '~10,000'], labels: ['APPROVED', 'RECEIVED · EACH'], at: 'ByteDance', then: 'only', hot: 2}, tag('ACCORDING TO REPORTS', 960, 340, 'according')]},
  {a: 45, b: 47, ...host('close', [{at: 0, prop: 'ep009.license-form', it: {mode: 'pile', thin: true, label: 'APPROVED ON PAPER'}}, {at: 1, title: 'WHY TAKE SO FEW?', big: '?'}, {at: 2, title: "NOT IN WASHINGTON", rows: ['→ BEIJING']}])},

  // ---- CHAPTER 3: BEIJING'S ORDERS ----
  {a: 48, b: 48, source: 'ACCORDING TO REPORTS', items: [{p: 'card', kind: 'text', text: 'CAC', name: 'INTERNET REGULATOR', role: 'SEPTEMBER 2025', x: 640, y: 540, at: 'regulator', s: 1}, tag('A MESSAGE TO BIG TECH', 1360, 480, 'message'), tag('REPORTEDLY', 1360, 620, 'reportedly')]},
  {a: 49, b: 49, source: 'Financial Times · ACCORDING TO REPORTS', items: [C('gpu-board', 1360, 830, 'Nvidia chip', {label: 'MADE FOR CHINA'}), stamp('STOP BUYING · STOP TESTING', 700, 560, 'Stop', 56), tag('ACCORDING TO THE FT', 960, 340, 'Financial')]},
  {a: 50, b: 50, items: [C('gpu-board', 760, 830, 'designed', {label: 'BUILT TO FIT US RULES'}), stamp('BEIJING: NO', 1400, 560, "didn't", 70)]},
  {a: 51, b: 51, source: 'Reuters, Nov 2025', items: [{p: 'letter', x: 960, y: 820, at: 'Reuters', header: 'REUTERS · NOV 2025', lines: ['A SECOND ORDER']}, tag('TWO MONTHS LATER', 960, 340, 'Two months')]},
  {a: 52, b: 52, source: 'Reuters, Nov 2025 · footage: Pixabay (illustrative)', ...stock('data-hall', 'STATE-FUNDED DATA CENTERS', {p: 'ep009.ascend-chip', k: 1.35, text: 'CHINA', label: 'CHINESE AI CHIPS ONLY'})},
  {a: 53, b: 55, ...host('pan-screen', [{at: 0, title: 'TWO GOVERNMENTS', rows: ['WASHINGTON', 'BEIJING']}, {at: 1, title: 'SAME DIRECTION', prop: 'ep009.gpu-board', it: {label: 'AWAY FROM NVIDIA'}}, {at: 2, title: 'BOTH LIMIT IT', rows: ['US: LIMITS SELLING', 'CHINA: LIMITS BUYING']}])},
  {a: 56, b: 56, source: 'ACCORDING TO REPORTS', items: [C('license-form', 700, 940, 'approvals', {title: 'H200 APPROVAL', fields: ['APPROVED'], blank: 2, label: 'CONDITIONS: UNSETTLED'}), tag('REPORTS SAY', 1400, 540, 'Reports')]},
  {a: 57, b: 57, items: [{p: 'rack', x: 700, y: 840, slots: 6, label: 'PLANNED DATA CENTER', at: 'data center'}, text('?', 1300, 640, 'bet', 240, CRIMSON)]},
  {a: 58, b: 58, items: [C('gpu-board', 700, 830, 'H200s', {label: 'THE MISSING H200s'}), stamp('EXPLAINED', 700, 520, 'explains', 70), tag('THE NEXT STEP?', 1400, 540, 'next step')]},
  {a: 59, b: 59, items: [{p: 'rack', x: 960, y: 860, slots: 7, missing: [1, 3, 4, 6], label: 'WITHOUT NVIDIA', at: 'racks'}, text('?', 1500, 640, 'instead', 220, CRIMSON)]},

  // ---- CHAPTER 4: THE CHALLENGER ----
  {a: 60, b: 64, component: 'ep009.canvas', board: 2, source: 'US Entity List, 2019 · TSMC halt, 2020'},
  {a: 65, b: 65, items: [{p: 'money', x: 600, y: 640, x2: 1300, y2: 640, at: 'money', text: '$'}, tag('STARTING TO SHOW', 960, 340, 'starting')]},
  {a: 66, b: 67, source: 'ACCORDING TO REPORTS', items: [{p: 'compare', x: 960, y: 820, vals: [12, 7.5], nums: ['~$12 BN', '~$7.5 BN'], labels: ['2026 · EXPECTED', '2025'], at: 'twelve', then: 'seven', hot: 1}, tag('REPORTEDLY', 960, 340, 'reportedly')]},
  {a: 68, b: 68, items: [C('ascend-chip', 560, 830, 'small', {label: 'HUAWEI · SMALL'}), C('gpu-board', 1300, 830, 'Nvidia', {label: 'NVIDIA'}), tag("A MARKET NVIDIA CAN'T REACH", 960, 340, "can't reach")]},
  {a: 69, b: 70, source: 'Huawei roadmap, public', items: [C('ascend-chip', 520, 830, 'Ascend 950', {text: '950', label: 'ASCEND 950 · PRODUCTION'}), C('ascend-chip', 1060, 830, 'training', {text: 'TRAIN', label: 'TRAINING · BY YEAR END'}), C('ascend-chip', 1580, 830, '2027', {text: 'NEXT', label: '2027'})]},
  {a: 71, b: 71, ...host('close', [{at: 0, title: 'HOW DOES IT COMPETE?', prop: 'ep009.ascend-chip', it: {label: 'WEAKER CHIP'}}])},
  {a: 72, b: 72, items: [C('ascend-chip', 560, 830, 'One Ascend', {label: 'ONE ASCEND'}), C('gpu-board', 1320, 830, "Nvidia's best", {label: "NVIDIA'S BEST"}), tag('NOT ONE ON ONE', 960, 340, 'one on one')]},
  {a: 73, b: 75, component: 'ep009.parallax', board: 1, source: "Huawei's own claim"},
  {a: 76, b: 76, items: [{p: 'rack', x: 560, y: 860, slots: 6, label: 'ASCEND CLUSTERS', at: 'racks'}, C('fab', 1350, 880, 'make', {mode: 'slow', text: 'SMIC', label: 'ENOUGH OF THEM?', s: 0.8})]},

  // ---- CHAPTER 5: THE CATCH ----
  {a: 77, b: 77, ...host('punch', [{at: 0, title: "HERE'S THE CATCH", prop: 'ep009.hbm-stack', it: {label: 'MEMORY'}}], {punchAt: 6})},
  {a: 78, b: 79, component: 'ep009.parallax', board: 2},
  {a: 80, b: 80, source: 'U.S. Commerce Department, Dec 2024', items: [C('hbm-stack', 760, 860, 'memory', {mode: 'ban'}), {p: 'calendar', label: 'DEC', flips: 2, x: 1500, y: 520, at: 'December', sub: '2024'}]},
  {a: 81, b: 81, items: [C('hbm-stack', 760, 860, 'memory makers', {label: 'CHINESE HBM', n: 2}), tag('STILL CATCHING UP', 1400, 540, 'catching')]},
  {a: 82, b: 82, items: [C('hbm-stack', 960, 860, 'shortage', {mode: 'price', label: 'SHORTAGE'})]},
  {a: 83, b: 83, source: 'ACCORDING TO REPORTS', items: [C('ascend-chip', 640, 830, 'Huawei', {mode: 'price', label: 'HUAWEI'}), C('ascend-chip', 1280, 830, 'Cambricon', {mode: 'price', text: 'CAMBRICON', label: 'CAMBRICON'}), tag('REPORTEDLY', 960, 340, 'reportedly')]},
  {a: 84, b: 84, source: 'TrendForce · ACCORDING TO REPORTS · unverified', items: [C('hbm-stack', 760, 860, 'hidden', {mode: 'hidden', label: 'SERVER PACKAGE'}), tag('ACCORDING TO REPORTS', 1400, 480, 'According'), tag('TRENDFORCE', 1400, 600, 'TrendForce')]},
  {a: 85, b: 85, source: 'U.S. Senate Banking Committee hearing, Dec 3, 2026', items: [{p: 'card', kind: 'photo', src: P_HUANG, name: "NVIDIA'S CHIEF", role: 'JENSEN HUANG · CEO', x: 640, y: 540, at: 'chief', s: 1.05}, {p: 'calendar', label: 'DEC', flips: 3, x: 1300, y: 520, at: 'December', sub: 'SENATE · 2026'}, tag('HIS OWN WORDS', 1300, 820, 'senators')]},
  {a: 86, b: 86, ...host('close', [{at: 0, title: 'HOW MUCH?', big: '???'}], {whisper: true})},
  {a: 87, b: 88, source: 'Epoch AI estimate', items: [{p: 'card', kind: 'text', text: 'EPOCH', name: 'EPOCH AI', role: 'RESEARCH GROUP', x: 480, y: 540, at: 'Epoch', s: 1}, {p: 'compare', x: 1250, y: 820, vals: [4, 100], nums: ['< 4%', '100%'], labels: ['HUAWEI', 'NVIDIA'], at: 'estimates', then: 'computing', hot: 1}, tag('ESTIMATE', 1250, 340, 'estimates')]},
  {a: 89, b: 89, items: [text('4%', 600, 640, 'Four percent', 220, CRIMSON), C('budget-ledger', 1350, 900, 'budgets', {mode: 'float', title: 'NEW BUDGETS', row: 'CHINESE CHIPS', text: 'THE GAP'})]},
  {a: 90, b: 90, items: [C('hbm-stack', 960, 860, 'memory', {label: 'WALL 1 · MEMORY'}), tag('NOT THE ONLY WALL', 960, 340, 'only wall')]},
  {a: 91, b: 91, items: [C('dutch-machine', 620, 900, 'Dutch', {s: 0.75}), C('fab', 1420, 900, 'SMIC', {mode: 'empty-bay', text: 'SMIC', s: 0.7})]},
  {a: 92, b: 92, source: 'ACCORDING TO REPORTS', items: [C('fab', 960, 880, 'made', {mode: 'reject', text: 'SMIC', label: 'MORE STEPS'}), tag('REPORTEDLY', 960, 300, 'reportedly')]},
  {a: 93, b: 94, items: [C('cuda-wall', 960, 920, 'software', {chip: 'ASCEND'})]},
  {a: 95, b: 95, source: 'ACCORDING TO REPORTS', items: [{p: 'card', kind: 'text', text: 'DEEPSEEK', name: 'DEEPSEEK', role: 'AUG 2025 · REPORTEDLY', x: 380, y: 540, at: 'DeepSeek', s: 0.9}, C('ascend-chip', 960, 830, 'Huawei chips', {label: 'TRIED HUAWEI'}), C('gpu-board', 1540, 830, 'fell back', {label: 'FELL BACK'})]},
  {a: 96, b: 96, items: [C('ascend-chip', 760, 830, 'Chinese chips', {label: 'CHINESE CHIPS'}), text('?', 1400, 640, 'run', 240, CRIMSON)]},
  {a: 97, b: 99, ...host('wide', [{at: 0, title: 'A HUAWEI-LED TEAM SAYS', rows: ['"YES"'], stamp: 'CLAIMED'}, {at: 1, prop: 'ep009.ascend-chip', it: {mode: 'grid', cols: 8, rows: 3, label: '1,000+ ASCEND CHIPS'}, k: 0.5}, {at: 2, title: "THE TEAM'S OWN CLAIM", stamp: 'NOT INDEPENDENTLY TESTED'}], {hedge: 'CLAIMED · NOT INDEPENDENTLY TESTED', source: 'Huawei-led team, own claim'})},
  {a: 100, b: 100, source: "Reuters' sources", items: [{p: 'compare', x: 960, y: 820, vals: [1, 1.7], nums: ['SUPPLY', 'DEMAND'], labels: ["CHINA'S OWN CHIPS", 'WHAT FIRMS WANT'], at: 'supply', then: 'want', hot: 2}, tag("REUTERS' SOURCES", 960, 340, 'sources')]},
  {a: 101, b: 101, items: [flag('WASHINGTON', 'flags/flag-us.svg', 560, 'Washington', 560, 0.9), C('ascend-chip', 1360, 830, 'Huawei', {label: 'HUAWEI'}), tag('A WIN FOR?', 960, 340, 'win')]},

  // ---- CHAPTER 6: TWO READINGS ----
  {a: 102, b: 103, ...host('wide', [{at: 0, title: 'TWO FAIR READINGS', rows: ['1 · WASHINGTON HAWKS', '2 · NVIDIA']}, {at: 1, title: 'READING 1', rows: ['EXPORT-CONTROL', 'HAWKS']}])},
  {a: 104, b: 104, items: [C('ascend-chip', 960, 830, 'chips', {mode: 'idle', idleAt: 30, label: 'SLOWER · SCARCER'}), tag('THE RULES WORK, THEY SAY', 960, 340, 'they say')]},
  {a: 105, b: 105, source: "Reuters' sources", items: [{p: 'compare', x: 960, y: 820, vals: [1, 0.75], nums: ['', 'SLOWER'], labels: ['AI SPENDING', 'EXPECTED'], at: 'spending', then: 'slow', hot: 2}, tag("REUTERS' SOURCES", 960, 340, 'sources')]},
  {a: 106, b: 106, items: [{p: 'scales', left: "GOAL: SLOW CHINA'S AI", right: '', x: 960, y: 820, at: 'goal', tilt: -0.6}]},
  {a: 107, b: 107, items: [C('gpu-board', 960, 830, 'Nvidia', {label: 'READING 2 · NVIDIA'}), tag('THE SECOND READING', 960, 340, 'second')]},
  {a: 108, b: 108, source: 'Jensen Huang, Nov 2025 · his view', items: [huang(560, 'Huang'), text('"NANOSECONDS BEHIND"', 1260, 600, 'nanoseconds', 80), tag('HIS VIEW · NOV 2025', 1260, 760, 'November')]},
  {a: 109, b: 109, items: [C('gpu-board', 560, 830, "can't sell", {label: 'UNSOLD'}), text('→', 980, 660, 'becomes', 200), C('ascend-chip', 1400, 830, 'Huawei', {label: 'ORDER: HUAWEI'})]},
  {a: 110, b: 110, source: 'Jensen Huang, June 2026', items: [text('$0', 600, 640, 'money', 240), C('gpu-board', 1350, 830, 'H200', {label: 'H200 · CHINA'}), tag('HUANG · JUNE', 960, 340, 'June')]},
  {a: 111, b: 111, source: 'Nvidia guidance', items: [{p: 'letter', x: 960, y: 820, at: 'forecast', header: 'NVIDIA FORECAST', lines: ['DATA CENTER · CHINA: $0'], hl: [0]}]},
  {a: 112, b: 113, source: 'Morgan Stanley estimate', items: [{p: 'stack', x: 520, y: 820, n: 5, label: 'THE PRIZE', at: 'prize'}, text('~$67 BN', 1200, 600, 'sixty-seven', 160), tag('BY 2030 · ESTIMATE', 1200, 760, '2030')]},
  {a: 114, b: 114, source: 'Morgan Stanley estimate', items: [{p: 'compare', x: 960, y: 820, vals: [86, 14], nums: ['~86%', '~14%'], labels: ['CHINESE SUPPLIERS', 'EVERYONE ELSE'], at: 'eighty-six', then: 'Chinese', hot: 1}, tag('ESTIMATE', 960, 340, 'estimates')]},
  {a: 115, b: 117, ...host('push', [{at: 0, title: 'BOTH CAN BE TRUE', rows: ['TODAY: CHINA SLOWED', 'TOMORROW: SUPPLIERS GROW']}, {at: 2, title: 'THE TRADE-OFF', rows: ['WASHINGTON', 'LIVES WITH IT']}])},

  // ---- CHAPTER 7: WHAT TO WATCH ----
  {a: 118, b: 119, ...host('close', [{at: 0, title: "WHO'S WINNING?", big: '?'}, {at: 1, title: 'WATCH THESE THREE', rows: ['1 · FEB 17', '2 · THE TRAINING CHIP', '3 · TENCENT BUDGET']}])},
  {a: 120, b: 120, component: 'ep009.map', board: 5, source: 'U.S. Commerce Department rule, Nov 19, 2026'},
  {a: 121, b: 121, source: 'footage: Pixabay (illustrative)', ...stock('server-racks', 'DATA CENTERS · MALAYSIA', {p: 'ep009.license-form', k: 0.95, title: 'US LICENSE', fields: ['CHINESE CLIENTS'], verdict: 'APPROVED?', verdictAt: 40})},
  {a: 122, b: 122, items: [C('ascend-chip', 660, 830, 'training chip', {text: 'TRAIN', label: "HUAWEI'S TRAINING CHIP"}), C('hbm-stack', 1340, 860, 'memory', {label: 'ENOUGH MEMORY?'})]},
  {a: 123, b: 123, items: [C('ascend-chip', 400, 830, 'half', {label: 'HUAWEI', s: 0.8}), C('budget-ledger', 960, 900, 'budget', {mode: 'float', title: 'TENCENT · 2027', row: 'HALF', text: '→ ?'}), C('gpu-board', 1540, 830, 'Nvidia', {label: 'NVIDIA', s: 0.8})]},
  {a: 124, b: 124, component: 'ep009.map', board: 6},
  {a: 125, b: 125, items: [{p: 'stack', x: 560, y: 820, n: 4, label: '$4 BN', at: 'Four billion'}, C('fab', 1350, 880, 'make', {mode: 'slow', text: 'CHINA', label: "CAN'T YET MAKE ENOUGH", s: 0.85})]},
  {a: 126, b: 127, ...host('pull-out', [{at: 0, title: 'A WALL', rows: ['WASHINGTON  |  CHINA']}, {at: 1, title: 'A CUSTOMER LIST?', prop: 'ep009.ascend-chip', it: {mode: 'glow', label: 'HUAWEI'}}])},
];

const CHAPTERS: [number, string][] = [
  [0, '00 / THE MONEY MOVES'],
  [11, '01 / THE BUDGET'],
  [28, '02 / THE RENTED ROUTE'],
  [48, "03 / BEIJING'S ORDERS"],
  [60, '04 / THE CHALLENGER'],
  [77, '05 / THE CATCH'],
  [102, '06 / TWO READINGS'],
  [118, '07 / WHAT TO WATCH'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};
const N = 128;

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== N) throw new Error(`ep009: timing has ${t.length} lines, expected ${N}`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep009: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== N - 1) throw new Error(`ep009: scenes end at line ${prev}, expected ${N - 1}`);
  const scenes = SPECS.map((sp, k) => {
    const ci = [...CHAPTERS.keys()].reverse().find((i) => sp.a >= CHAPTERS[i][0])!;
    const start = k === 0 ? 0 : t[sp.a].start;
    const end = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
    const caption = t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' ');
    for (const it of sp.items ?? []) for (const w of [it.at, it.then]) if (typeof w === 'string' && !caption.toLowerCase().includes(w.toLowerCase())) throw new Error(`ep009: scene L${sp.a}-L${sp.b}: "at" word "${w}" is not in the caption`);
    const common = {mood: moodForChapter(ci), chapter: CHAPTERS[ci][1], caption, captions: false, titleSize: 'none', title: '', seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, lastLine: sp.b, backdrop: 'dossier', ep: '009', motion: true, quiet: true, source: sp.source ?? sp.x?.source};
    if (sp.component) {
      const beats = t.slice(sp.a, sp.b + 1).map((l, q) => (q === 0 ? 0 : l.start - start));
      const texts = t.slice(sp.a, sp.b + 1).map((l) => l.text);
      return {template: 'component', component: sp.component, board: sp.board, part: 0, beats, texts, t0abs: start, ...(sp.x ?? {}), ...common, smooth: true} as unknown as Scene;
    }
    const items = (sp.items ?? []).map((it) => (it.p === 'tag' && it.y < 300 ? {...it, y: 300} : it));
    return {template: 'recipe', recipe: 'compose', items, part: 0, env: ENV[ci], ...common, smooth: false} as unknown as Scene;
  });
  return insertSoundbites(scenes);
};

// Soundbites: after the narration line `after` the voice stops for PAD + clip + PAD seconds and the clip plays with its own audio
// in a framed card above the animated hearing room (DIRECTOR-NOTES 45; same component as EP 008, which shows the same hearing).
type SB = {id: string; after: number; start: number; dur: number; pad: number; speaker: string; role: string; words: string; licence: string; video: string; crop?: number};
const insertSoundbites = (scenes: Scene[]): Scene[] => {
  const byAfter = new Map((SBS as SB[]).map((b) => [b.after, b]));
  const out: Scene[] = [];
  let t = 0;
  for (const sc of scenes as any[]) {
    const sb = byAfter.get(sc.lastLine);
    if (!sb) { out.push(sc); t += sc.seconds; continue; }
    const cut = Math.max(0.5, sb.start - sb.pad - t);
    out.push({...sc, seconds: cut, speak: Math.min(sc.speak ?? cut, cut)});
    out.push({
      template: 'component', component: 'ep008.clipcourt', mood: sc.mood, chapter: sc.chapter, backdrop: sc.backdrop, ep: '009', motion: true, quiet: true, captions: false, titleSize: 'none', smooth: true,
      caption: sb.words, seconds: sc.seconds - cut, speak: sb.pad + sb.dur, line: sc.lastLine, lastLine: -1, part: 90, title: '',
      source: `Hearing footage: ${sb.speaker} · U.S. Senate hearing, Dec 3, 2026 · ${sb.licence}`,
      clip: {p: 'soundbite', src: sb.video, name: sb.speaker, role: sb.role, licence: 'U.S. Senate hearing', vstart: sb.pad, crop: sb.crop ?? 1},
    } as unknown as Scene);
    t += sc.seconds;
  }
  return out;
};
