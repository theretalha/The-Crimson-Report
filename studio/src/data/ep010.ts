import type {Scene} from '../types';
import {moodForChapter} from '../theme';
import TIMING from './ep010-timing.json';

// EP 010: Huawei vs Nvidia CUDA. Built from episodes/010-huawei-vs-cuda/shot-list.md (line numbers = L<N>).
// One compose scene spans lines a..b; items land on their narrated word `at`. Moods navy/forest/plum/slate per chapter, no full-screen video/image
// backgrounds, no burnt-in captions, no scene titles (DIRECTOR-NOTES 63, 48, 68). Eric Xu and Ian Buck: no free-licence photo exists, so they get
// name-and-role quote cards (DIRECTOR-NOTES 24). Companies are text tags, never logos.
type Spec = {a: number; b: number; items?: any[]; source?: string; component?: string; board?: number};

const PAPER = '#F2EEE6';
const CRIMSON = '#C8141E';
const GREENT = '#6FD99A';
const tag = (text: string, x: number, y: number, at: any = 0) => ({p: 'tag', text, x, y, at});
const stamp = (text: string, x: number, y: number, at: any = 0, size = 90, r = -8) => ({p: 'stamp', text, x, y, at, size, r});
const text = (t: string, x: number, y: number, at: any, size = 150, color = PAPER) => ({p: 'text', text: t, x, y, at, size, color});
const C = (id: string, x: number, y: number, at: any, extra: any = {}) => ({p: `ep010.${id}`, x, y, at, ...extra});
const qMark = (x = 1500, y = 640, at: any = 0) => ({...text('?', x, y, at, 260, CRIMSON), q: true});
const ncard = (name: string, role: string, x: number, at: any) => ({p: 'card', kind: 'text', text: name.split(' ').map((w) => w[0]).join(''), name, role, x, y: 540, at, s: 1});
const flag = (name: string, file: string, x: number, at: any, y = 560, s = 0.85) => ({p: 'card', kind: 'photo', src: `assets/ep010/photos/${file}`, fit: 'meet', name, role: '', x, y, at, s});

const ENV: ('net' | 'city' | 'dc' | 'capitol' | 'paper')[] = ['net', 'city', 'dc', 'capitol', 'paper', 'dc', 'capitol', 'net'];

const SPECS: Spec[] = [
  // ---- CHAPTER 0: THE WALL ----
  {a: 0, b: 3, component: 'ep010.canvas', board: 1, source: 'IDC via Reuters, Oct 13, 2026 · estimate'},
  {a: 4, b: 4, items: [C('ascend-chip', 380, 830, "Huawei's", {mode: 'pile', n: 8, s: 0.7, label: 'HUAWEI'}), tag('ARRIVING', 380, 520, 'arriving'), C('ai-model', 900, 830, 'biggest models', {label: 'THE BIGGEST MODELS', s: 0.9}), C('ascend-chip', 1400, 830, 'Nvidia hardware', {mode: 'pile', n: 10, tone: 'nvidia', s: 0.7, label: 'STILL ON NVIDIA'})]},
  {a: 5, b: 5, source: 'South China Morning Post, Oct 2026 · ACCORDING TO REPORTS', items: [C('dev-desk', 520, 830, 'researcher', {label: 'AI RESEARCHER'}), tag('SHANGHAI', 520, 340, 'Shanghai'), tag('SOUTH CHINA MORNING POST', 1360, 420, 'South China'), tag('ACCORDING TO REPORTS', 1360, 540, 'told'), C('cuda-wall', 1400, 830, 'CUDA', {s: 0.6, label: 'CUDA'})]},
  {a: 6, b: 6, items: [C('code-port', 600, 830, 'Moving', {s: 1.0}), C('ascend-chip', 1500, 830, 'Huawei', {s: 0.9, label: 'HUAWEI'}), tag('MOVING IT TO HUAWEI', 1050, 360, 'Moving'), text('+50%', 960, 640, 'fifty', 300, CRIMSON), tag('TIME AND COST', 960, 760, 'time')]},
  {a: 7, b: 7, items: [C('code-port', 760, 830, 'rewrite', {mode: 'misfit', s: 0.8}), qMark(1500, 640, 'Then')]},
  {a: 8, b: 8, items: [C('cuda-wall', 620, 830, 'CUDA', {s: 0.85, label: 'CUDA'}), C('dev-desk', 1450, 830, 'engineers', {mode: 'row', s: 0.7, label: 'MILLIONS OF ENGINEERS'})]},
  {a: 9, b: 9, component: 'ep010.map', board: 1},
  {a: 10, b: 10, items: [C('gpu-card', 960, 830, 'graphics card', {mode: 'spin', s: 1.15}), tag('BUILT FOR VIDEO GAMES', 960, 340, 'video games')]},

  // ---- CHAPTER 1: THE GAMBLE ----
  {a: 11, b: 11, source: 'Nvidia, CUDA announcement, Nov 2006', items: [{p: 'calendar', label: 'NOV', flips: 6, x: 1500, y: 480, at: 'November', sub: '2006'}, C('gpu-card', 560, 830, 'graphics chips', {mode: 'bench'}), text('CUDA', 1060, 640, 'CUDA', 150, GREENT)]},
  {a: 12, b: 12, items: [C('gpu-card', 960, 830, 'graphics card', {mode: 'spin', s: 1.1}), tag('ONE JOB: DRAW PIXELS', 960, 340, 'pixels')]},
  {a: 13, b: 13, items: [C('gpu-card', 520, 830, 'card', {mode: 'bench', s: 0.85}), C('dev-desk', 1180, 830, 'chemist', {s: 0.85, label: 'CHEMIST'}), C('dev-desk', 1580, 830, 'physicist', {s: 0.85, label: 'PHYSICIST'})]},
  {a: 14, b: 14, items: [C('gpu-card', 600, 830, 'consumer cards', {mode: 'pair', s: 0.85, label: 'CHEAP CONSUMER CARDS'}), text('MILLIONS OF HOME PCs', 1380, 600, 'millions', 80), tag('SAME CODE, EVERY CARD', 1380, 760, 'run')]},
  {a: 15, b: 15, items: [C('gpu-card', 760, 830, 'Gaming cards', {s: 0.95, label: 'A GAMING CARD'}), qMark(1450, 640, 'Wait')]},
  {a: 16, b: 16, component: 'ep010.map', board: 2},
  {a: 17, b: 17, items: [C('contest-board', 960, 860, 'contest', {})]},
  {a: 18, b: 18, items: [C('gpu-card', 520, 830, 'Nvidia cards', {mode: 'pair', s: 0.75, label: 'NVIDIA CARDS'}), C('dev-desk', 1380, 830, 'researchers', {mode: 'row', s: 0.7, label: 'RESEARCHERS EVERYWHERE'}), tag('THEY ALL LEARNED CUDA', 960, 340, 'learned')]},
  {a: 19, b: 19, source: 'Nvidia, CUDA at 20, Nov 2026 · CLAIMED', items: [text('11,000,000+', 620, 580, 'eleven', 150), tag('DEVELOPERS', 620, 700, 'developers'), tag("NVIDIA'S OWN COUNT · CLAIMED", 620, 330, 'Nvidia says'), C('cuda-wall', 1400, 830, 'thousand', {s: 0.7, label: '1,000+ LIBRARIES'})]},
  {a: 20, b: 20, items: [C('cuda-wall', 960, 830, 'code', {s: 0.95, label: 'AI CODE ASSUMES CUDA'}), tag("NVIDIA'S COUNT HAS CHANGED", 960, 340, 'changed')]},
  {a: 21, b: 21, items: [C('cuda-wall', 800, 830, 'CUDA', {mode: 'gate', s: 0.95, label: 'CUDA'}), C('gpu-card', 1560, 830, 'Nvidia chips', {s: 0.55, label: 'NVIDIA ONLY'}), tag('THE CATCH FOR CHINA', 960, 330, 'catch')]},
  {a: 22, b: 22, source: "Tom's Hardware, Mar 2024 (Nvidia CUDA license terms) · REPORTERS SPOTTED", items: [C('license-terms', 520, 860, 'license', {s: 0.95}), tag('NVIDIA LICENSE TERMS', 1350, 400, 'license terms'), text('NO TRANSLATING', 1350, 620, 'bars', 90, CRIMSON)]},
  {a: 23, b: 23, items: [C('ascend-chip', 520, 830, 'Huawei chips', {mode: 'pile', n: 8, s: 0.8, label: 'HUAWEI CHIPS'}), C('code-port', 1400, 830, 'code', {mode: 'misfit', s: 0.85})]},
  {a: 24, b: 24, items: [C('code-port', 760, 830, 'rewriting', {s: 0.9}), qMark(1500, 640, 'How')]},
  {a: 25, b: 25, items: [C('dev-desk', 960, 830, 'engineers', {mode: 'row', label: 'ENGINEERS WHO TRIED IT'})]},

  // ---- CHAPTER 2: THE REWRITE ----
  {a: 26, b: 26, items: [C('superpod', 640, 830, 'thousands', {cabinets: 5, s: 0.8}), C('cuda-wall', 1500, 830, 'CUDA', {s: 0.7, label: 'EVERY CHIP OBEYS CUDA'})]},
  {a: 27, b: 27, items: [C('code-port', 560, 830, 'code', {s: 0.9}), C('gpu-card', 1420, 830, 'chip next', {mode: 'pair', s: 0.65}), tag('SPLIT · PASS ON', 1000, 360, 'pass')]},
  {a: 28, b: 28, items: [C('gpu-card', 520, 830, 'chips speak', {s: 0.8, label: 'NVIDIA · CUDA'}), C('ascend-chip', 1400, 830, "Huawei's", {s: 0.9, label: 'HUAWEI · CANN'}), tag('A DIFFERENT LANGUAGE', 960, 340, 'different language')]},
  {a: 29, b: 29, source: 'South China Morning Post · the researcher says', items: [C('code-port', 640, 830, 'CUDA code', {s: 0.95}), stamp('EXTENSIVE REWRITING', 1400, 560, 'rewriting', 56)]},
  {a: 30, b: 30, items: [C('code-port', 700, 830, 'tools', {s: 0.9}), tag('BUILT FOR NVIDIA FIRST', 1400, 540, 'Nvidia first')]},
  {a: 31, b: 31, items: [C('ai-model', 600, 830, 'closed model', {mode: 'sealed', s: 0.9}), text('THE BILL GROWS', 1400, 620, 'bill', 110)]},
  {a: 32, b: 32, source: "one engineer's estimate", items: [C('dev-desk', 520, 830, 'engineers', {mode: 'queue', s: 0.8}), {p: 'calendar', label: '6+', flips: 6, x: 1550, y: 480, at: 'six months', sub: 'MONTHS'}, tag("ONE ENGINEER'S ESTIMATE", 960, 340, 'estimated'), tag('KIMI · MOONSHOT AI', 1350, 700, 'Kimi')]},
  {a: 33, b: 33, items: [C('ai-model', 520, 830, 'Open models', {mode: 'glass', s: 0.85, label: 'OPEN MODEL'}), C('dev-desk', 1250, 830, 'Engineers', {mode: 'row', s: 0.65}), {p: 'calendar', label: 'WEEKS', flips: 3, x: 1620, y: 480, at: 'weeks', sub: 'A FEW'}]},
  {a: 34, b: 34, items: [C('code-port', 760, 830, 'switch', {s: 0.9}), qMark(1500, 640, 'So did')]},
  {a: 35, b: 35, items: [C('ai-model', 700, 830, 'DeepSeek', {text: 'DEEPSEEK', s: 1}), tag('HANGZHOU', 1400, 540, 'famous')]},

  // ---- CHAPTER 3: THE CRASH TEST ----
  {a: 36, b: 36, items: [{p: 'calendar', label: 'JAN', flips: 1, x: 560, y: 480, at: 'January', sub: '2025'}, C('ai-model', 1350, 830, 'model', {text: 'DEEPSEEK', s: 0.9, label: 'CHEAP · POWERFUL'}), tag('WALL STREET', 1350, 340, 'Wall Street')]},
  {a: 37, b: 37, items: [C('gpu-card', 520, 830, 'Nvidia', {s: 0.7, label: 'NVIDIA'}), text('-$589B', 1250, 600, 'six hundred', 190, CRIMSON), tag('IN ONE DAY · MARKET VALUE', 1250, 760, 'day')]},
  {a: 38, b: 38, items: [C('ai-model', 600, 830, "DeepSeek's", {text: 'R2', s: 0.9}), C('ascend-chip', 1400, 830, 'Chinese chips', {s: 0.9, label: 'CHINESE CHIPS'}), tag('MADE ON CHINESE CHIPS?', 960, 340, 'prove')]},
  {a: 39, b: 39, source: 'Financial Times, Aug 2025 · ACCORDING TO REPORTS', items: [ncard('FINANCIAL TIMES', 'AUG 2025', 520, 'Financial Times'), C('ascend-chip', 1380, 830, "Huawei's", {s: 0.85, label: 'ASCEND'}), tag('AUTHORITIES URGED', 1380, 340, 'urged'), tag('ACCORDING TO THE FT', 1380, 460, 'reported')]},
  {a: 40, b: 40, items: [C('dev-desk', 560, 830, 'engineers', {mode: 'row', s: 0.8, label: 'HUAWEI ENGINEERS'}), tag("DEEPSEEK'S OFFICE", 1380, 540, "DeepSeek's")]},
  {a: 41, b: 41, items: [C('training-run', 960, 860, 'training', {s: 1.05, title: 'DEEPSEEK · ASCEND'})]},
  {a: 42, b: 42, items: [C('training-run', 560, 860, 'chips', {s: 0.75, title: 'DEEPSEEK · ASCEND'}), tag('UNSTABLE CHIPS', 1400, 420, 'unstable'), tag('SLOW LINKS', 1400, 540, 'slower links'), tag('CANN SOFTWARE GAPS', 1330, 660, 'gaps')]},
  {a: 43, b: 43, items: [C('ai-model', 460, 830, 'DeepSeek', {text: 'R2', s: 0.75}), C('gpu-card', 960, 830, 'Nvidia', {mode: 'board', s: 0.75, label: 'TRAINED ON NVIDIA'}), C('ascend-chip', 1480, 830, "Huawei's", {s: 0.75, label: 'RUNS THE FINISHED MODEL'})]},
  {a: 44, b: 44, items: [C('ascend-chip', 760, 830, 'chips', {s: 0.95, label: 'HUAWEI'}), qMark(1450, 640, 'So')]},
  {a: 45, b: 45, items: [C('cuda-wall', 700, 830, 'CUDA', {s: 0.95, label: 'CUDA'}), tag('CANN SOFTWARE GAPS', 1330, 540, 'software')]},
  {a: 46, b: 46, items: [C('cuda-wall', 960, 830, 'CUDA', {mode: 'outline', s: 1, label: "HUAWEI'S CUDA?"})]},

  // ---- CHAPTER 4: HUAWEI'S ANSWER ----
  {a: 47, b: 47, items: [C('code-port', 960, 830, 'software', {mode: 'box', s: 1.1})]},
  {a: 48, b: 48, source: 'Huawei, Aug 2025', items: [{p: 'calendar', label: 'AUG', flips: 8, x: 520, y: 480, at: 'August', sub: '2025'}, C('code-port', 1300, 830, 'CANN', {mode: 'box', s: 0.95}), tag('ANY OUTSIDE DEVELOPER', 1300, 340, 'developer')]},
  {a: 49, b: 49, items: [C('cuda-wall', 620, 830, 'CUDA', {s: 0.85, label: 'CUDA · $0 · CORE CODE PRIVATE'}), C('code-port', 1450, 830, 'code', {mode: 'box', s: 0.85, label: 'CANN · OPEN'})]},
  {a: 50, b: 50, source: 'Huawei, Huawei Connect, Sep 2026 · CLAIMED', items: [text('5,200', 620, 600, 'five thousand', 200), tag('DEVELOPERS · EVERY MONTH', 620, 720, 'every month'), tag("HUAWEI'S FIGURE · CLAIMED", 620, 330, 'says'), C('dev-desk', 1400, 830, 'developers', {mode: 'row', s: 0.7})]},
  {a: 51, b: 51, items: [C('dev-desk', 960, 830, 'outside', {mode: 'row', label: 'MOST WORK OUTSIDE HUAWEI'}), tag('FIRST TIME', 960, 340, 'first time')]},
  {a: 52, b: 52, items: [C('dev-desk', 760, 830, 'developers', {mode: 'row', s: 0.85}), qMark(1500, 640, 'Is')]},
  {a: 53, b: 53, items: [{p: 'compare', x: 960, y: 820, vals: [100, 3], nums: ['11,000,000', '5,200'], labels: ["NVIDIA'S COUNT", "HUAWEI'S COUNT"], at: 'Eleven', then: 'five thousand', hot: 1}]},
  {a: 54, b: 54, items: [{p: 'compare', x: 620, y: 820, vals: [100, 3], nums: ['11M', '5.2K'], labels: ['NVIDIA', 'HUAWEI'], at: 'bar', then: 'taller', hot: 1}, text('~2,000× TALLER', 1450, 600, 'two thousand', 120), tag('COUNTED DIFFERENTLY', 960, 340, 'different ways')]},
  {a: 55, b: 56, component: 'ep010.parallax', board: 1, source: 'Huawei Connect · Huawei says'},
  {a: 57, b: 57, source: 'Eric Xu, Huawei Connect, Sep 17, 2026', items: [ncard('ERIC XU', "HUAWEI'S ROTATING CHAIRMAN", 520, 'Eric Xu'), C('superpod', 1300, 830, 'SuperPoDs', {cabinets: 5, s: 0.7, label: 'ASCEND 950 SUPERPODS'}), tag('NEXT YEAR · AI TRAINING', 1400, 340, 'next year')]},
  {a: 58, b: 58, source: 'TechCrunch, Sep 17, 2026', items: [C('ascend-chip', 620, 830, 'Ascend 960', {text: '960', s: 0.95, label: 'ASCEND 960 · NEXT TRAINING CHIP'}), {p: 'calendar', label: 'Q1', flips: 1, x: 1450, y: 480, at: 'early 2027', sub: '2027'}]},
  {a: 59, b: 59, items: [C('ascend-chip', 960, 830, 'Huawei', {mode: 'conveyor', s: 0.85, label: 'ENOUGH OF THEM?'}), qMark(1560, 520, 'But')]},
  {a: 60, b: 60, source: 'Eric Xu, Huawei · his own account', items: [C('ascend-chip', 960, 830, "Huawei's", {mode: 'conveyor', s: 0.85}), tag('DEMAND > SUPPLY', 960, 340, 'demand'), tag('ERIC XU · HUAWEI', 960, 460, 'Eric Xu')]},
  {a: 61, b: 61, items: [C('code-port', 560, 830, 'software', {mode: 'box', s: 0.9}), C('dev-desk', 1350, 830, 'labs', {mode: 'row', s: 0.7, label: "CHINA'S AI LABS"})]},

  // ---- CHAPTER 5: THE ALLIES ----
  {a: 62, b: 62, component: 'ep010.map', board: 3, source: 'DeepSeek, Sep 30, 2026'},
  {a: 63, b: 63, items: [C('gpu-card', 440, 830, 'Nvidia', {s: 0.7, label: 'BUILT FOR NVIDIA'}), C('code-port', 960, 830, 'package', {mode: 'box', s: 0.8}), C('ascend-chip', 1500, 830, 'Ascend', {s: 0.75, label: 'NOW ON ASCEND'})]},
  {a: 64, b: 64, items: [C('code-port', 640, 830, 'TileLang', {s: 0.85, label: 'TILELANG'}), C('cuda-wall', 1480, 830, 'CUDA', {s: 0.75, label: 'CUDA'}), tag('DEEPSEEK CALLS IT SIMPLER', 1060, 340, 'simpler')]},
  {a: 65, b: 65, items: [C('ai-model', 560, 830, 'lab', {text: 'DEEPSEEK', s: 0.9}), C('cuda-wall', 1380, 830, 'software', {mode: 'outline', s: 0.8, label: "HUAWEI'S CUDA?"})]},
  {a: 66, b: 66, component: 'ep010.map', board: 4, source: 'Shenzhen government · claim'},
  {a: 67, b: 67, source: 'Shenzhen government, via SCMP, 2026 · CLAIMED', items: [C('ai-model', 520, 830, 'model', {text: 'DEEPSEEK', s: 0.8}), C('ascend-chip', 1350, 830, 'Ascend chips', {mode: 'grid', cols: 8, rows: 3, s: 0.6, label: '1,000+ ASCEND CHIPS'}), tag('SHENZHEN GOVERNMENT CLAIM', 960, 340, 'team')]},
  {a: 68, b: 68, items: [C('ai-model', 520, 830, 'Post-training', {mode: 'polish', s: 0.85, label: 'POST-TRAINING = POLISH'}), C('ai-model', 1400, 830, 'scratch', {mode: 'blueprint', text: 'SCRATCH', s: 0.85, label: 'FROM SCRATCH = BUILD'})]},
  {a: 69, b: 69, items: [C('ai-model', 700, 830, 'DeepSeek', {text: 'DEEPSEEK', s: 0.9}), stamp('NOT INDEPENDENTLY CHECKED', 1300, 560, 'checked', 52)]},
  {a: 70, b: 70, items: [C('ai-model', 760, 830, 'model', {mode: 'blueprint', text: 'SCRATCH', s: 0.9}), qMark(1450, 640, 'So')]},
  {a: 71, b: 71, source: 'STAR Market Daily, about Nov 3, 2026 · UNCONFIRMED', items: [ncard('STAR MARKET DAILY', 'CHINESE FINANCIAL PAPER', 520, 'financial paper'), {p: 'calendar', label: 'NOV', flips: 11, x: 1450, y: 480, at: 'November', sub: '2026'}, tag('UNCONFIRMED', 1450, 700, 'plan')]},
  {a: 72, b: 72, items: [C('ai-model', 520, 830, 'V5', {mode: 'blueprint', text: 'V5', s: 0.85}), C('ascend-chip', 1400, 830, 'Ascend 950', {mode: 'grid', cols: 6, rows: 3, s: 0.6, label: 'ASCEND 950'}), stamp('FROM SCRATCH', 960, 560, 'scratch', 70)]},
  {a: 73, b: 73, component: 'ep010.map', board: 5, source: 'Some reports · UNCONFIRMED'},
  {a: 74, b: 74, items: [stamp('UNCONFIRMED', 1300, 560, 'confirmed', 80), ncard('BLOOMBERG', 'REPORTED THE OPPOSITE PLAN', 560, 'Bloomberg')]},
  {a: 75, b: 75, items: [C('cuda-wall', 640, 830, 'crack', {mode: 'crack', s: 0.95}), C('training-run', 1450, 860, 'run', {mode: 'ok', s: 0.75, title: 'A TOP MODEL · ON ASCEND'})]},

  // ---- CHAPTER 6: TWO READINGS ----
  {a: 76, b: 76, items: [{p: 'card', kind: 'text', text: '?', name: "WHO'S WINNING?", role: 'TWO NUMBERS · TWO READINGS', x: 960, y: 540, at: 0, s: 1.1}, tag('WHICH NUMBER?', 960, 340, 'number')]},
  {a: 77, b: 77, source: 'IDC via Reuters, Oct 13, 2026 · estimate', items: [C('gpu-card', 380, 830, "Nvidia's", {s: 0.6, label: 'NVIDIA'}), {p: 'compare', x: 1250, y: 820, vals: [100, 56], nums: ['A YEAR AGO', '-44%'], labels: ['NVIDIA · CHINA', 'NOW'], at: 'forty-four', then: 'year', hot: 1}, tag('IDC ESTIMATE', 960, 340, 'IDC')]},
  {a: 78, b: 78, items: [C('ascend-chip', 380, 830, "Huawei's", {mode: 'pile', n: 8, s: 0.6, label: 'HUAWEI'}), {p: 'compare', x: 1250, y: 820, vals: [100, 158], nums: ['A YEAR AGO', '50%+ UP'], labels: ['HUAWEI · CHINA', 'NOW'], at: 'half', then: 'Fast', hot: 1}]},
  {a: 79, b: 79, source: 'Huawei Connect, Sep 2026 · CLAIMED (no data given)', items: [C('ascend-chip', 460, 830, 'Ascend', {s: 0.75, label: 'HUAWEI CLAIMS'}), text('"ASCEND HAS PASSED NVIDIA"', 1250, 560, 'passed', 74), stamp('NO FIGURES GIVEN', 1250, 760, 'figures', 70)]},
  {a: 80, b: 80, source: 'South China Morning Post · top labs', items: [C('superpod', 540, 830, 'training', {cabinets: 5, s: 0.75}), C('gpu-card', 1450, 830, 'Nvidia', {mode: 'board', s: 0.75, label: 'MOST TRAINING: NVIDIA'}), tag('SOUTH CHINA MORNING POST', 960, 340, 'South China')]},
  {a: 81, b: 81, source: 'Ian Buck (Nvidia), 2026 · his view', items: [ncard('IAN BUCK', 'NVIDIA · CUDA CHIEF', 520, 'Ian Buck'), C('cuda-wall', 1400, 830, 'CUDA', {s: 0.85, label: 'CUDA SPREADS FASTER'}), tag('AI CODING AGENTS', 1400, 340, 'agents')]},
  {a: 82, b: 82, items: [C('code-port', 620, 830, 'code', {mode: 'robot', s: 0.85}), C('ascend-chip', 1450, 830, 'Huawei', {s: 0.75, label: 'HUAWEI'}), qMark(1050, 560, 'Wait')]},
  {a: 83, b: 83, items: [C('code-port', 600, 830, 'code', {mode: 'robot', s: 0.85, label: 'AN AI THAT WRITES CHIP CODE'}), tag('BYTEDANCE', 1350, 420, 'ByteDance'), tag('TSINGHUA UNIVERSITY', 1350, 560, 'Tsinghua')]},
  {a: 84, b: 84, items: [C('cuda-wall', 620, 830, 'twenty years', {mode: 'shrink', s: 0.85}), C('code-port', 1450, 830, 'rewrite', {mode: 'robot', s: 0.7})]},
  {a: 85, b: 85, items: [C('gpu-card', 460, 830, "Nvidia's", {mode: 'board', s: 0.7, label: 'TOP NVIDIA BOARD'}), stamp('EXPORT RULES', 1180, 560, 'export rules', 80), flag('WASHINGTON', 'flag-us.svg', 1600, "Washington's", 560, 0.8)]},
  {a: 86, b: 86, items: [C('dev-desk', 460, 830, 'lab', {mode: 'row', s: 0.65, label: 'EVERY CHINESE LAB'}), {p: 'arrow', x: 900, y: 660, x2: 1200, y2: 660, at: 'toward'}, C('ascend-chip', 1500, 830, 'Huawei', {s: 0.8, label: 'HUAWEI'})]},
  {a: 87, b: 87, items: [C('cuda-wall', 600, 830, 'CUDA', {s: 0.8, label: 'TODAY: LABS STAY ON NVIDIA'}), C('code-port', 1450, 830, 'tools', {mode: 'robot', s: 0.7, label: 'TOMORROW: AI WEARS IT DOWN'}), tag('TODAY', 600, 340, 'Today'), tag('TOMORROW', 1450, 340, 'Tomorrow')]},

  // ---- CHAPTER 7: WHAT TO WATCH ----
  {a: 88, b: 91, component: 'ep010.canvas', board: 2},
  {a: 92, b: 92, items: [C('gpu-card', 760, 830, 'Nvidia', {mode: 'board', s: 0.95, label: 'NVIDIA'}), qMark(1450, 640, 'And')]},
  {a: 93, b: 93, source: 'Nvidia earnings guidance (see EP 009 fact-check)', items: [C('gpu-card', 480, 830, 'Nvidia', {s: 0.75, label: 'CHINA DATA CENTER: $0'}), C('dev-desk', 1350, 830, 'engineers', {mode: 'class', s: 0.8})]},
  {a: 94, b: 94, items: [C('dev-desk', 560, 830, 'researcher', {s: 1, label: 'THE SHANGHAI RESEARCHER'}), text('+50%', 1330, 600, 'half again', 220, CRIMSON), tag('TIME AND MONEY', 1330, 740, 'time')]},
  {a: 95, b: 95, items: [C('ascend-chip', 960, 830, "Huawei's", {mode: 'slot', s: 0.9}), text('$0 TO MOVE', 960, 520, 'nothing', 110)]},
  {a: 96, b: 97, component: 'ep010.canvas', board: 3},
];

const CHAPTERS: [number, string][] = [
  [0, '00 / THE WALL'], [11, '01 / THE GAMBLE'], [26, '02 / THE REWRITE'], [36, '03 / THE CRASH TEST'],
  [47, "04 / HUAWEI'S ANSWER"], [62, '05 / THE ALLIES'], [76, '06 / TWO READINGS'], [88, '07 / WHAT TO WATCH'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};
const N = 98;

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== N) throw new Error(`ep010: timing has ${t.length} lines, expected ${N}`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep010: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== N - 1) throw new Error(`ep010: scenes end at line ${prev}, expected ${N - 1}`);
  // ---- scene plan (DIRECTOR-NOTES 74): technique scenes stay; every Q: line becomes a host scene (the Listener asks, the host answers on his
  // screen); every other run of lines becomes ONE canvas journey whose camera travels between the lines' pictures.
  const chapterOf = (a: number) => [...CHAPTERS.keys()].reverse().find((i) => a >= CHAPTERS[i][0])!;
  const isQ = (sp: Spec) => (sp.items ?? []).some((it) => it.q);
  type Plan = {kind: 'tech' | 'host' | 'journey'; specs: Spec[]};
  const plan: Plan[] = [];
  for (let i = 0; i < SPECS.length; i++) {
    const sp = SPECS[i];
    if (sp.component) { plan.push({kind: 'tech', specs: [sp]}); continue; }
    if (isQ(sp)) {
      const nx = SPECS[i + 1];
      if (nx && !nx.component && !isQ(nx) && chapterOf(nx.a) === chapterOf(sp.a)) { plan.push({kind: 'host', specs: [sp, nx]}); i++; } else plan.push({kind: 'host', specs: [sp]});
      continue;
    }
    const last = plan[plan.length - 1];
    if (last && last.kind === 'journey' && last.specs.length < 7 && chapterOf(last.specs[0].a) === chapterOf(sp.a)) last.specs.push(sp);
    else plan.push({kind: 'journey', specs: [sp]});
  }
  const clampTags = (items: any[]) => items.map((it) => (it.p === 'tag' && it.y < 300 ? {...it, y: 300} : it));
  const checkWords = (sp: Spec, caption: string) => { for (const it of sp.items ?? []) for (const w of [it.at, it.then]) if (typeof w === 'string' && !caption.toLowerCase().includes(w.toLowerCase())) throw new Error(`ep010: scene L${sp.a}-L${sp.b}: "at" word "${w}" is not in the caption`); };
  let sceneNo = 0;
  return plan.map((pl) => {
    const first = pl.specs[0], lastSp = pl.specs[pl.specs.length - 1];
    const ci = chapterOf(first.a);
    const start = sceneNo === 0 ? 0 : t[first.a].start;
    sceneNo++;
    const end = lastSp.b + 1 < t.length ? t[lastSp.b + 1].start : t[lastSp.b].next;
    const caption = t.slice(first.a, lastSp.b + 1).map((l) => l.text).join(' ');
    const sources = pl.specs.map((sp) => sp.source).filter(Boolean) as string[];
    const common = {mood: moodForChapter(ci), chapter: CHAPTERS[ci][1], caption, captions: false, titleSize: 'none', title: '', seconds: end - start, speak: t[lastSp.b].speechEnd - start, line: first.a, lastLine: lastSp.b, backdrop: 'dossier', ep: '010', motion: true, quiet: true};
    if (pl.kind === 'tech') {
      const sp = first;
      checkWords(sp, caption);
      const beats = t.slice(sp.a, sp.b + 1).map((l, q) => (q === 0 ? 0 : l.start - start));
      const texts = t.slice(sp.a, sp.b + 1).map((l) => l.text);
      // chip piles in the canvas pop in one by one with a pop sound (same times as Ep010Canvas)
      const pops = (t0: number, n: number) => Array.from({length: n}, (_, i) => ({t: t0 + (i * 5) / 30, kind: 'pop', db: -20, f: 520 + (i % 6) * 48}));
      const events = sp.component === 'ep010.canvas' && sp.board === 1 ? [...pops(4 / 30, 10), ...pops(75 / 30, 12), ...pops(beats[2] ?? 13, 12)] : undefined;
      return {template: 'component', component: sp.component, board: sp.board, part: 0, beats, texts, t0abs: start, ...common, source: sp.source, smooth: true, ...(events ? {events} : {})} as unknown as Scene;
    }
    if (pl.kind === 'host') {
      const ans = pl.specs[1];
      const beats = [0, ...(ans ? [t[ans.a].start - start] : [])];
      const texts = t.slice(first.a, lastSp.b + 1).map((l) => l.text);
      const items = (ans?.items ?? []).filter((it) => !it.q);
      const heroIt = items.find((it) => typeof it.p === 'string' && it.p.startsWith('ep010.'));
      const rows = items.filter((it) => ['tag', 'stamp', 'text'].includes(it.p) && it.text).map((it) => String(it.text));
      const hedge = rows.find((r) => /UNCONFIRMED|ACCORDING TO|CLAIMED/.test(r));
      const hero = heroIt ? {id: heroIt.p, it: Object.fromEntries(Object.entries(heroIt).filter(([k]) => !['p', 'x', 'y', 'at', 's'].includes(k)))} : undefined;
      return {template: 'component', component: 'ep010.host', part: 0, beats, texts, t0abs: start, screen: {hero, rows: rows.filter((r) => r !== hedge)}, hedge, ...common, source: ans?.source, smooth: true} as unknown as Scene;
    }
    // journey
    const stops = pl.specs.map((sp, i) => {
      checkWords(sp, t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' '));
      const s0 = t[sp.a].start, e0 = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
      const stopScene = {template: 'recipe', recipe: 'compose', items: clampTags(sp.items ?? []), caption: t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' '), seconds: e0 - s0, speak: t[sp.b].speechEnd - s0, mood: common.mood, smooth: false, motion: true, quiet: true, source: sp.source};
      const row = (i + first.a) % 3;
      return {t0: i === 0 ? 0 : s0 - start, x: i * 2250, y: (row - 1) * 300, scene: stopScene};
    });
    return {template: 'component', component: 'ep010.journey', part: 0, stops, srcOwn: true, ...common, source: sources.join(' | ') || undefined, smooth: true} as unknown as Scene;
  });
};
