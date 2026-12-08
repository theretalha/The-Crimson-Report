import type {Scene} from '../types';
import T4_1 from './short-ep004-1-timing.json';
import T4_2 from './short-ep004-2-timing.json';
import T4_3 from './short-ep004-3-timing.json';
import T4_4 from './short-ep004-4-timing.json';
import T5_1 from './short-ep005-1-timing.json';
import T5_2 from './short-ep005-2-timing.json';
import T5_3 from './short-ep005-3-timing.json';
import T5_4 from './short-ep005-4-timing.json';

// EP 004 and EP 005 Shorts (own scripts, Investigative Cinema, DIRECTOR-NOTES 58). Every scene is a technique scene (map flyover, infinite canvas,
// 2.5D parallax; notes 53-55, 62) from src/scenes/PortraitScenes.tsx, driven by `params`; `beats` come from the word-accurate timing
// (tools: faster-whisper). Four mood colours (54), no captions (48), no video or image backgrounds (63), real photos for named people (24).
// Portrait scene box: x 653-1267, y 250-820 (headline = one line at the top, source line at the bottom). Board views: station ground y 600,
// camera y 490, views 1400 apart along x. Plate text <= 16 characters, sub <= 28; pills at y 205 over a prop, y 700-760 over a map or alone.
type Ph = {start: number; speechEnd: number; next: number; text: string};
type Mood = 'navy' | 'forest' | 'plum' | 'slate';
type Sc = {a: number; b: number; title: string; comp: 'p.map' | 'p.board' | 'p.parallax'; params: any; source?: string};
type Spec = {ep: '004' | '005'; n: number; id: string; name: string; mood: Mood; source: string; timing: Ph[]; scenes: Sc[]};

const PAL: Record<Mood, {ocean: string; land: string; far: string; mid: string; floor: string}> = {
  navy: {ocean: '#0c1a30', land: '#2c4668', far: '#10203a', mid: '#0b1730', floor: '#070d1a'},
  forest: {ocean: '#0e2a22', land: '#2e5a48', far: '#173528', mid: '#102a1f', floor: '#08150f'},
  plum: {ocean: '#160d20', land: '#4b3260', far: '#2d1a3a', mid: '#24122f', floor: '#150a1d'},
  slate: {ocean: '#141a22', land: '#3a4655', far: '#27303a', mid: '#1d252e', floor: '#10151b'},
};
const G = 600, CY = 490, X1 = 1400, X2 = 2800;
const cam = (x: number, a: any = {}) => ({x, y: CY, zoom: 1, ...a});
const map = (mood: Mood, o: any) => ({ocean: PAL[mood].ocean, land: PAL[mood].land, ...o});
const prop = (n: string, x: number, a: any = {}) => ({t: 'prop', n, x, y: G, ...a});
const plate = (x: number, text: string, sub: string | undefined, a: any = {}) => ({t: 'plate', x, y: G - 25, text, sub, ...a});

const SPECS: Spec[] = [
  // =============================================================== EP 005
  {ep: '005', n: 1, id: 'asml1-not-the-boss', name: 'NOT THE BOSS OF VELDHOVEN', mood: 'navy', source: 'SCMP; Daily Star, Nov 30, 2026; Taipei Times, Nov 26, 2026; Congress.gov H.R. 8170 / S. 4281', timing: T5_1 as any, scenes: [
    {a: 0, b: 2, title: 'THE CALL.', comp: 'p.map', params: {view: {from: {center: [-36.3, 46], zoom: 1.0}, to: {center: [-36.3, 46], zoom: 1.05}, dur: 10}, ...map('navy', {}), highlight: ['Belgium', 'United States of America'],
      pins: [{at: [4.35, 50.85], label: 'BRUSSELS', sub: 'EU MINISTERS', side: 'left', b: 0, d: 0.4}, {at: [-77.04, 38.9], label: 'WASHINGTON', side: 'right', b: 0, d: 1.2}],
      routes: [{points: [[4.35, 50.85], [-30, 58], [-77.04, 38.9]], b: 0, d: 1.6, dur: 2.6}],
      pills: [{text: 'VIDEO CALL · NOV 30', b: 0, d: 0.3, until: {b: 1, d: 0.6}, y: 215}, {text: '"AGREED, NOT IMPOSED"', sub: 'EU TRADE CHIEF · ON ALLIES', b: 2, d: 0.1, hot: true, fs: 38, y: 215}]}},
    {a: 3, b: 5, title: 'VELDHOVEN.', comp: 'p.map', params: {view: {from: {center: [-5, 50], zoom: 3}, to: {center: [4.85, 51.75], zoom: 12}, at: {b: 0, d: 0.2}, dur: 3.4}, ...map('navy', {}), highlight: ['Netherlands'],
      pins: [{at: [4.3, 52.08], label: 'THE HAGUE', sub: 'NOV 26', side: 'left', b: 0, d: 3.0}, {at: [5.4, 51.41], label: 'VELDHOVEN', side: 'right', b: 1, d: 0.2}],
      pills: [{text: '"NOT THE BOSS OF VELDHOVEN"', sub: 'DUTCH MINISTER · AS REPORTED', b: 0, d: 0.3, until: {b: 1}, fs: 36, y: 215}, {text: 'ASML BUILDS THE MACHINES FOR THE MOST ADVANCED CHIPS', b: 2, d: 0.1, hot: true, fs: 32, y: 215}]}},
    {a: 6, b: 7, title: 'THE 150-DAY CLOCK.', comp: 'p.board', params: {
      cam: [cam(0), cam(0, {b: 0, d: 3.0}), cam(X1, {b: 0, d: 4.2}), cam(X1, {b: 1, d: -0.3}), cam(X2, {b: 1, d: 1.0})],
      items: [prop('bill', 0, {k: 1.0, it: {header: 'MATCH ACT', sub: 'U.S. CONGRESS'}}), plate(0, 'THE MATCH ACT', 'A U.S. BILL', {b: 0, d: 0.2}),
        {t: 'ring', x: X1, y: 500, pct: 100, label: '150', sub: 'DAYS TO MATCH U.S. RULES', b: 0, d: 3.6},
        prop('licence', X2, {k: 0.95, b: 1, d: 1.0, it: {header: 'U.S. EXPORT LAW', stamp: 'APPLIED', stampAt: 1.0}}), plate(X2, 'ON DUTCH FIRMS', 'ITS OWN EXPORT LAW', {b: 1, d: 1.2})],
      pills: [{text: 'THE NETHERLANDS: MATCH THE RULES', b: 0, d: 3.8, until: {b: 1}, fs: 34, y: 215}]}},
    {a: 8, b: 9, title: 'WHAT IT SHOWS.', comp: 'p.parallax', params: {push: 0.3, driftX: -90, layers: [
      {kind: 'disc', depth: 0, x: 1400, y: 330, r: 130}, {kind: 'range', depth: 0.25, y: 700, color: PAL.navy.far, seed: 2, amp: 200},
      {kind: 'props', depth: 0.5, items: [{n: 'fab', x: 830, y: 680, k: 0.45}, {n: 'fab', x: 1090, y: 680, k: 0.45}]},
      {kind: 'props', depth: 0.75, items: [{n: 'rig', x: 960, y: 755, k: 0.72, it: {kind: 'EUV', n: 3}}]}, {kind: 'floor', depth: 1, y: 765, color: PAL.navy.floor}],
      pills: [{text: 'HERE\'S WHAT IT SHOWS', b: 0, d: 0.1, until: {b: 1}, y: 215}, {text: 'ONE TOWN · ONE MACHINE', sub: 'EVERYONE NEEDS IT', b: 1, d: 0.2, until: {b: 1, d: 2.6}, y: 215}, {text: 'EVEN ALLIES STOP BEING POLITE', b: 1, d: 2.8, hot: true, y: 215, fs: 36}]}},
  ]},
  {ep: '005', n: 2, id: 'asml2-american-part', name: 'AN AMERICAN PART INSIDE', mood: 'forest', source: 'ASML.com (Cymer, 2013); BIS Foreign Direct Product Rule; Brookings', timing: T5_2 as any, scenes: [
    {a: 0, b: 1, title: 'A DUTCH MACHINE.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('rig', 0, {k: 1.0, it: {kind: 'EUV', open: true}}), plate(0, 'MOST ADVANCED', 'CHIP MACHINE ON EARTH', {b: 0, d: 0.3})],
      pills: [{text: 'MADE BY ASML · THE NETHERLANDS', b: 1, d: 0.1, hot: true, y: 205, fs: 34}]}},
    {a: 2, b: 3, title: 'CYMER · SAN DIEGO.', comp: 'p.map', params: {view: {from: {center: [-112, 36], zoom: 4}, to: {center: [-55.8, 42], zoom: 0.8}, at: {b: 0, d: 2.6}, dur: 3.2}, ...map('forest', {}), highlight: ['United States of America', 'Netherlands'],
      pins: [{at: [-117.16, 32.72], label: 'CYMER', sub: 'SAN DIEGO · BOUGHT 2013', side: 'right', b: 0, d: 0.5}, {at: [5.4, 51.41], label: 'ASML', sub: 'VELDHOVEN', side: 'left', b: 1, d: -0.4}],
      routes: [{points: [[-117.16, 32.72], [-60, 50], [5.4, 51.41]], b: 0, d: 5.6, dur: 1.8}],
      pills: [{text: 'CYMER BUILDS THE LIGHT SOURCE', b: 1, d: 0.0, hot: true, fs: 34, y: 215}]}},
    {a: 4, b: 4, title: 'TIN INTO PLASMA.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 0, d: 3.4}), cam(0, {b: 0, d: 4.4, y: 880})],
      items: [prop('tin', 0, {k: 1.0, hide: {b: 0, d: 3.4}, it: {mode: 'plasma'}}), plate(0, '1 · TIN → PLASMA', 'THE LIGHT SOURCE', {b: 0, d: 0.3, hide: {b: 0, d: 3.4}}),
        {t: 'card', x: 0, y: 770, w: 540, k: 'MOLTEN TIN DROPLETS', big: '50,000', size: 110, s: 'HIT BY A LASER · EVERY SECOND', b: 0, d: 4.0}]}},
    {a: 5, b: 6, title: 'WHOSE RULES?', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.4}), cam(X1, {b: 1, d: 0.6})],
      items: [{t: 'flag', kind: 'us', x: 0, y: 300, k: 0.9, b: 0, d: 0.2}, {t: 'card', x: 0, y: 540, w: 560, k: 'WASHINGTON SAYS', big: 'RULES FOLLOW THE PART', size: 50, b: 0, d: 1.6},
        {t: 'flag', kind: 'nl', x: X1, y: 300, k: 0.9, b: 1, d: 0.8}, {t: 'card', x: X1, y: 540, w: 560, k: 'THE DUTCH SAY', big: 'WE DECIDE WHO GETS THEM', size: 46, b: 1, d: 1.4}]}},
    {a: 7, b: 9, title: 'ONE BOX.', comp: 'p.board', params: {cam: [cam(0)], items: [{t: 'big', x: 0, y: 300, text: '2 GOVERNMENTS', size: 84, b: 0, d: 0.1}, {t: 'big', x: 0, y: 410, text: '1 BOX', size: 200, color: '#DC2626', b: 0, d: 0.5}],
      pills: [{text: 'BUY A PART', sub: '...AND YOU MAY BUY', b: 2, d: 0.2, until: {b: 2, d: 1.8}, y: 700}, {text: 'SOMEONE ELSE\'S RULEBOOK', b: 2, d: 1.9, hot: true, y: 700, fs: 38}]}},
  ]},
  {ep: '005', n: 3, id: 'asml3-servicing-loophole', name: 'THE SERVICING LOOPHOLE', mood: 'plum', source: 'ASML.com; CSIS; Tom\'s Hardware; Asia Times (ACCORDING TO REPORTS on methods and fleet size)', timing: T5_3 as any, scenes: [
    {a: 0, b: 1, title: 'BANNED IN 2019.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [prop('rig', 0, {k: 1.0, it: {kind: 'EUV', stamp: 'BANNED', stampAt: 1.2}}), plate(0, 'THE BEST MACHINE', 'KEPT OUT OF CHINA · 2019', {b: 0, d: 0.2}),
        prop('water', X1, {k: 1.0, b: 1, d: 0.8}), plate(X1, 'OLDER + WATER', 'DUV IMMERSION', {b: 1, d: 1.0})]}},
    {a: 2, b: 3, title: 'LIGHT THROUGH WATER.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [prop('water', 0, {k: 1.0, it: {multipass: false}}), plate(0, 'LIGHT + WATER', 'THE LINES COME OUT FINER', {b: 0, d: 0.3}),
        prop('wafer', X1, {k: 1.0, b: 1, d: 0.8}), plate(X1, 'AGAIN AND AGAIN', 'EACH WAFER · REPORTS SAY', {b: 1, d: 1.0})]}},
    {a: 4, b: 7, title: 'IT WORKS.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('wafer', 0, {k: 1.0, it: {}})],
      pills: [{text: 'IT\'S SLOW', b: 0, d: 0.0, until: {b: 1}, y: 215}, {text: 'IT WASTES SILICON', b: 1, d: 0.0, until: {b: 2}, y: 215}, {text: 'MORE CHIPS COME OUT BROKEN', b: 2, d: 0.0, until: {b: 3}, y: 215, fs: 36}, {text: 'BUT IT WORKS', b: 3, d: 0.0, hot: true, y: 215}]}},
    {a: 8, b: 12, title: 'NOT ON THEIR OWN.', comp: 'p.map', params: {view: {from: {center: [63.5, 41], zoom: 0.8}, to: {center: [63.5, 40], zoom: 0.85}, dur: 11}, ...map('plum', {}), highlight: ['Netherlands', 'China'],
      pins: [{at: [5.4, 51.41], label: 'VELDHOVEN', side: 'right', b: 1, d: 0.0}, {at: [121.5, 31.2], label: 'CHINESE FABS', side: 'left', b: 1, d: 2.2}],
      routes: [{points: [[5.4, 51.41], [60, 55], [121.5, 31.2]], b: 1, d: 0.4, dur: 3.0}],
      pills: [{text: 'THEY DON\'T RUN ALONE', b: 1, d: 0.0, until: {b: 2}, y: 215}, {text: 'MIRRORS DRIFT', b: 2, d: 0.0, until: {b: 3}, y: 215}, {text: 'PARTS WEAR OUT', b: 3, d: 0.0, until: {b: 4}, y: 215}, {text: 'MOST OF THE FIXING COMES FROM ASML', b: 4, d: 0.1, hot: true, y: 215, fs: 34}]}},
    {a: 13, b: 16, title: 'THE WRENCH.', comp: 'p.parallax', params: {push: 0.35, driftX: -90, layers: [
      {kind: 'disc', depth: 0, x: 1450, y: 320, r: 120}, {kind: 'props', depth: 0.3, items: [{n: 'fab', x: 830, y: 640, k: 0.45}]},
      {kind: 'props', depth: 0.6, items: [{n: 'rig', x: 960, y: 755, k: 0.75, it: {kind: 'DUV', n: 3}}]}, {kind: 'floor', depth: 0.9, y: 765, color: PAL.plum.floor}, {kind: 'wrench', depth: 0.9, x: 1080, y: 770, k: 0.55, b: 3}],
      pills: [{text: 'THE WIRE THE MATCH ACT WANTS TO CUT', b: 0, d: 0.1, until: {b: 2}, y: 215, fs: 32}, {text: 'BAN A SALE ≠ BAN A REPAIR', b: 2, d: 0.1, until: {b: 3}, y: 215, fs: 36}, {text: 'WHO HOLDS THE WRENCH?', b: 3, d: 0.1, hot: true, y: 215}]}},
  ]},
  {ep: '005', n: 4, id: 'asml4-who-holds-the-wrench', name: 'WHO HOLDS THE WRENCH', mood: 'slate', source: 'ASML 2025 Annual Report; JPMorgan estimate via DutchNews (one bank\'s estimate); Semafor, Nov 2026', timing: T5_4 as any, scenes: [
    {a: 0, b: 1, title: '€8.19 BILLION.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [prop('kit', 0, {k: 0.65}), {t: 'big', x: 0, y: 215, text: '€8.19B', size: 130, b: 0, d: 0.2, sub: 'IN ONE YEAR'}, plate(0, 'FIXING + UPGRADING', undefined, {b: 0, d: 1.5}),
        {t: 'card', x: X1, y: 400, w: 560, k: 'ANNUAL REPORT · 2025', big: 'INSTALLED BASE MANAGEMENT', size: 54, s: 'SERVICING + SPARE PARTS', b: 1, d: 0.9}]}},
    {a: 2, b: 3, title: 'STEADY MONEY.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('rig', 0, {k: 1.0, it: {kind: 'DUV'}}), plate(0, 'SOLD ONCE', 'SERVICED FOR DECADES', {b: 0, d: 0.3})],
      pills: [{text: 'STEADY MONEY', b: 1, d: 0.0, hot: true, y: 205}]}},
    {a: 4, b: 6, title: 'ONE BANK\'S ESTIMATE.', comp: 'p.board', params: {cam: [cam(0, {y: 520})], items: [{t: 'bars', x: 0, y: 700, max: 100, a: {v: 100, text: '100', label: '2028 FORECAST', b: 1, d: 0.2}, c: {v: 90, text: '≈ -10%', label: 'DOWNSIDE', b: 1, d: 1.4}}],
      pills: [{text: 'JPMORGAN · IF THE MATCH ACT PASSES', b: 0, d: 0.1, until: {b: 2}, y: 215, fs: 32}, {text: 'ONE ESTIMATE · NOT A FORECAST', b: 2, d: 0.2, hot: true, y: 215, fs: 34}]}},
    {a: 7, b: 7, title: 'THE CEO\'S WARNING.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('fab', 0, {k: 1.0}), plate(0, 'ITS OWN TOOLS', 'CHINA, FASTER', {b: 0, d: 2.2})],
      pills: [{text: 'ASML\'S CEO WARNS', sub: 'PUSH TOO FAR...', b: 0, d: 0.2, until: {b: 0, d: 2.4}, y: 205}]}},
    {a: 8, b: 10, title: 'THE REPAIR CONTRACT.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('licence', 0, {k: 0.85, it: {header: 'SERVICE CONTRACT', stamp: 'RENEWED', stampAt: 1.5}})],
      pills: [{text: 'NOT ONLY IN THE MACHINE', b: 1, d: 0.0, until: {b: 2}, y: 205}, {text: 'IT\'S IN THE REPAIR CONTRACT', b: 2, d: 0.0, hot: true, y: 205, fs: 36}]}},
  ]},
  // =============================================================== EP 004
  {ep: '004', n: 1, id: 'rare1-two-deadlines', name: 'TWO DEADLINES, NINE DAYS APART', mood: 'plum', source: 'CBS News; DFARS 252.225-7052; MOFCOM via S&P Global; G20 Miami reports (Trump and Xi expected, not confirmed)', timing: T4_1 as any, scenes: [
    {a: 0, b: 1, title: 'ONE MISSING MAGNET.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [prop('factory', 0, {k: 0.7, it: {stopAt: 2.2, stopTag: 'ONE WEEK', label: 'FORD · CHICAGO'}}), plate(0, 'MAY 2025', 'ABOUT A WEEK', {b: 0, d: 0.3}),
        {t: 'big', x: X1, y: 300, text: '9 DAYS', size: 170, b: 1, d: 0.9, sub: 'APART'}, {t: 'big', x: X1, y: 560, text: 'TWO DEADLINES', size: 70, b: 1, d: 1.6}]}},
    {a: 2, b: 3, title: 'JAN 1 · JAN 10.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.4}), cam(X1, {b: 1, d: 0.6})],
      items: [prop('jet', 0, {k: 0.9}), plate(0, 'JAN 1 · U.S. RULE', 'NO CHINESE MAGNET MATERIAL', {b: 0, d: 0.3}),
        {t: 'flag', kind: 'china', x: X1, y: 290, k: 0.9, b: 1, d: 0.8}, {t: 'card', x: X1, y: 530, w: 560, k: 'CHINA · PAUSE ENDS', big: 'JAN 10', size: 110, s: 'ON TOUGH EXPORT CONTROLS', b: 1, d: 1.2}]}},
    {a: 4, b: 4, title: 'THE ONE SUPPLIER.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('magnet', 0, {k: 1.0}), plate(0, 'ONE SUPPLIER', 'IT CAN\'T YET REPLACE', {b: 0, d: 0.3})],
      pills: [{text: 'BEIJING GETS ITS HAND BACK ON THE SWITCH', b: 0, d: 3.8, hot: true, y: 205, fs: 32}]}},
    {a: 5, b: 5, title: 'G20 · MIAMI.', comp: 'p.board', params: {cam: [cam(0)], items: [
      {t: 'photo', src: 'assets/ep004/photos/donald-trump.jpg', name: 'DONALD TRUMP', x: -165, y: 340, w: 300, h: 240, b: 0, d: 0.2}, {t: 'photo', src: 'assets/ep004/photos/xi-jinping.jpg', name: 'XI JINPING', x: 165, y: 340, w: 300, h: 240, b: 0, d: 0.6}],
      pills: [{text: 'DEC 14 · G20 MIAMI', sub: 'BOTH EXPECTED · NOT CONFIRMED', b: 0, d: 1.0, y: 205, fs: 38}]}},
    {a: 6, b: 7, title: 'WHO BLINKS FIRST?', comp: 'p.board', params: {cam: [cam(0)], items: [{t: 'big', x: 0, y: 320, text: 'ONE SUPPLIER', size: 100, b: 1, d: 0.0}, {t: 'big', x: 0, y: 470, text: 'ONE CALENDAR', size: 100, color: '#DC2626', b: 1, d: 1.0}],
      pills: [{text: 'HERE\'S WHAT TO WATCH', b: 0, d: 0.1, until: {b: 1}, y: 700}, {text: 'THE CALENDAR DECIDES WHO BLINKS FIRST', b: 1, d: 2.2, hot: true, y: 700, fs: 34}]}},
  ]},
  {ep: '004', n: 2, id: 'rare2-the-middle', name: 'THE GRIP IS IN THE MIDDLE', mood: 'forest', source: 'USGS; IEA via S&P Global (2024); Rare Earth Exchanges (industry estimate, UNCONFIRMED)', timing: T4_2 as any, scenes: [
    {a: 0, b: 1, title: 'NOT ACTUALLY RARE.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('jars', 0, {k: 1.0, it: {jars: ['Nd', 'Pr', 'Dy']}})],
      pills: [{text: 'NOT GEOLOGICALLY RARE', b: 0, d: 0.1, until: {b: 1}, y: 205}, {text: 'THE HARD PART IS THE MIDDLE', b: 1, d: 0.1, hot: true, y: 205, fs: 36}]}},
    {a: 2, b: 3, title: '61% · 91%.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [{t: 'ring', x: 0, y: 520, pct: 61, label: '61%', sub: 'CHINA · MINED (2024)', b: 0, d: 0.2}, {t: 'ring', x: X1, y: 520, pct: 91, label: '91%', sub: 'CHINA · PROCESSED', b: 1, d: 0.9}]}},
    {a: 4, b: 4, title: 'ORE TO SEPARATION.', comp: 'p.map', params: {view: {from: {center: [114, 15], zoom: 1.25}, to: {center: [114, 15], zoom: 1.35}, dur: 8}, ...map('forest', {}), highlight: ['China'],
      pins: [{at: [96, 21], label: 'MYANMAR', side: 'right', b: 0, d: 1.2}, {at: [133, -25], label: 'AUSTRALIA', side: 'left', b: 0, d: 2.8}, {at: [112, 34], label: 'SEPARATION', sub: 'PLANTS · MOSTLY CHINA', side: 'right', b: 0, d: 5.0}],
      routes: [{points: [[96, 21], [112, 34]], b: 0, d: 1.4, dur: 1.4}, {points: [[133, -25], [123, -4], [112, 34]], b: 0, d: 3.0, dur: 1.8}],
      pills: [{text: 'ORE FROM AUSTRALIA · MYANMAR · EVEN CALIFORNIA', b: 0, d: 0.2, until: {b: 0, d: 5.0}, y: 215, fs: 32}, {text: 'MIXING TANKS IN A ROW', b: 0, d: 5.4, hot: true, y: 215}]}},
    {a: 5, b: 6, title: 'THE HEAVY ONES.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 0, d: 2.0}), cam(0, {b: 0, d: 2.9, y: 900})],
      items: [prop('jars', 0, {k: 1.0, hide: {b: 0, d: 2.0}, it: {jars: ['Dy', 'Tb']}}), plate(0, 'HEAVY ONES', 'DYSPROSIUM · TERBIUM', {b: 0, d: 0.3, hide: {b: 0, d: 2.0}}), {t: 'card', x: 0, y: 780, w: 560, k: 'ONE INDUSTRY ESTIMATE', big: '≈ 99%', size: 130, s: 'UNCONFIRMED', b: 0, d: 2.9}]}},
    {a: 7, b: 9, title: 'THE GRIP.', comp: 'p.board', params: {cam: [cam(0)], items: [prop('sep', 0, {k: 0.7, it: {n: 3}}), plate(0, 'THE GRIP', 'IS IN THE MIDDLE', {b: 2, d: 0.2})],
      pills: [{text: 'OWNING THE MINE', b: 1, d: 0.1, until: {b: 2}, y: 205}, {text: '≠ OWNING THE SUPPLY CHAIN', b: 1, d: 1.6, hot: true, y: 205, until: {b: 2}, fs: 36}]}},
  ]},
  {ep: '004', n: 3, id: 'rare3-the-switch-picks', name: 'THE SWITCH PICKS ITS TARGETS', mood: 'slate', source: 'CSIS "One Year After Busan"; US split = CSIS DATA · OUR CALCULATION; Al Jazeera; MOFCOM', timing: T4_3 as any, scenes: [
    {a: 0, b: 1, title: '-58%. WHO GOT HIT?', comp: 'p.board', params: {cam: [cam(0, {y: 540})], items: [{t: 'bars', x: 0, y: 700, max: 1200, a: {v: 1188, text: '≈1,188 t', label: 'BEFORE', b: 0, d: 0.3}, c: {v: 500, text: '≈500 t', label: 'AFTER', b: 0, d: 2.2}}],
      pills: [{text: 'US + JAPAN · COMBINED', b: 0, d: 0.1, y: 215, until: {b: 1}}, {text: 'SO WHO GOT HIT?', b: 1, d: 0.1, hot: true, y: 215}]}},
    {a: 2, b: 5, title: 'ALMOST ALL JAPAN.', comp: 'p.map', params: {view: {from: {center: [125, 34], zoom: 2.0}, to: {center: [125, 34], zoom: 2.1}, dur: 14}, ...map('slate', {}), highlight: ['Japan', 'China'],
      pins: [{at: [110, 34], label: 'CHINA', side: 'left', b: 0, d: 0.2}, {at: [138, 36], label: 'JAPAN', side: 'right', b: 1, d: 0.0}],
      routes: [{points: [[110, 34], [138, 36]], b: 0, d: 0.5, dur: 2.0}],
      pills: [{text: 'ALMOST ALL OF IT: JAPAN', b: 0, d: 0.3, until: {b: 1}, y: 715, fs: 36}, {text: '≈1,000 t → ≈326 t', b: 1, d: 0.2, until: {b: 2}, y: 715, hot: true}, {text: 'AMERICA: ABOUT FLAT', b: 2, d: 0.2, until: {b: 3}, y: 715}, {text: 'OUR CALCULATION · CSIS DATA', b: 3, d: 0.2, y: 715, fs: 34}]}},
    {a: 6, b: 8, title: 'A ROW OVER TAIWAN.', comp: 'p.map', params: {view: {from: {center: [128, 32], zoom: 1.8}, to: {center: [128, 32], zoom: 1.9}, dur: 9}, ...map('slate', {}), highlight: ['Japan', 'China', 'Taiwan'],
      pins: [{at: [116.4, 39.9], label: 'BEIJING', side: 'left', b: 0, d: 0.2}, {at: [139.7, 35.7], label: 'TOKYO', side: 'right', b: 0, d: 0.8}, {at: [121, 23.7], label: 'TAIWAN', side: 'left', b: 0, d: 1.4}],
      pills: [{text: 'THE TIMING FOLLOWS A ROW WITH TOKYO', b: 0, d: 0.2, until: {b: 1}, y: 715, fs: 32}, {text: 'BEIJING: MILITARY END USE', b: 1, d: 0.2, until: {b: 2}, y: 715, fs: 36}, {text: 'TOKYO: "UNACCEPTABLE"', b: 2, d: 0.2, hot: true, y: 715}]}},
    {a: 9, b: 11, title: 'IT PICKS TARGETS.', comp: 'p.board', params: {cam: [cam(0)], items: [{t: 'flag', kind: 'japan', x: -175, y: 380, k: 0.62, b: 1, d: 0.3, label: 'FEELS IT'}, {t: 'flag', kind: 'us', x: 175, y: 380, k: 0.62, b: 1, d: 0.9, label: 'SPARED'}],
      pills: [{text: 'A SUPPLY SWITCH', b: 1, d: 0.1, until: {b: 2}, y: 700}, {text: 'DOESN\'T TURN EVERYONE OFF', b: 1, d: 2.0, until: {b: 2}, y: 700, fs: 36}, {text: 'IT CAN PICK WHO FEELS IT', b: 2, d: 0.0, hot: true, y: 700}]}},
  ]},
  {ep: '004', n: 4, id: 'rare4-the-mine-that-shipped', name: 'AMERICA\'S MINE SHIPPED ITS ORE TO CHINA', mood: 'navy', source: 'MP Materials Q1 2025 10-Q (SEC); MP/DoD agreement (July 2025); DFARS 252.225-7052', timing: T4_4 as any, scenes: [
    {a: 0, b: 2, title: 'MOUNTAIN PASS.', comp: 'p.parallax', params: {push: 0.32, driftX: -120, layers: [
      {kind: 'disc', depth: 0, x: 1400, y: 320, r: 150}, {kind: 'range', depth: 0.22, y: 640, color: PAL.navy.far, seed: 1, amp: 230}, {kind: 'range', depth: 0.42, y: 720, color: PAL.navy.mid, seed: 4, amp: 170},
      {kind: 'props', depth: 0.62, items: [{n: 'mine', x: 960, y: 740, k: 0.75, it: {}}]},
      {kind: 'props', depth: 0.8, items: [{n: 'ship', x: 760, y: 770, k: 0.42, drift: 220, it: {boxes: 9}}]}, {kind: 'floor', depth: 1, y: 775, color: PAL.navy.floor}],
      pills: [{text: 'AMERICA\'S ONLY BIG RARE EARTH MINE', b: 0, d: 0.2, until: {b: 1}, y: 215, fs: 32}, {text: 'APRIL 2025: IT STOPPED', b: 1, d: 0.1, until: {b: 2}, y: 215, hot: true}, {text: 'MOUNTAIN PASS · CALIFORNIA', b: 2, d: 0.1, y: 215, fs: 36}]}},
    {a: 3, b: 3, title: 'ACROSS THE PACIFIC.', comp: 'p.map', params: {view: {from: {center: [-105, 37], zoom: 2.4}, to: {center: [-105, 37], zoom: 2.4}, dur: 4}, ...map('navy', {}), highlight: ['United States of America'],
      pins: [{at: [-115.5, 35.5], label: 'MOUNTAIN PASS', sub: 'MP MATERIALS', side: 'right', b: 0, d: 0.4}],
      routes: [{points: [[-115.5, 35.5], [-140, 41], [-178, 40]], b: 0, d: 1.6, dur: 2.6}],
      pills: [{text: 'CONCENTRATE → CHINA, TO BE SEPARATED', b: 0, d: 0.6, y: 715, fs: 32}]}},
    {a: 4, b: 4, title: 'THEN THE TARIFFS.', comp: 'p.map', params: {view: {from: {center: [118, 34], zoom: 3.0}, to: {center: [118, 34], zoom: 3.1}, dur: 4}, ...map('navy', {}), highlight: ['China'],
      pins: [{at: [112, 34], label: 'SEPARATION', sub: 'CHINA', side: 'right', b: 0, d: 0.3}],
      routes: [{points: [[178, 40], [150, 38], [112, 34]], b: 0, d: 0.2, dur: 1.4}],
      pills: [{text: 'CHINA\'S TARIFFS HIT', b: 0, d: 1.6, y: 700, hot: true}, {text: 'SHIPMENTS STOPPED', b: 0, d: 2.4, y: 780, fs: 36}]}},
    {a: 5, b: 6, title: '$400 MILLION.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [prop('pentagon', 0, {k: 0.7}), {t: 'big', x: 0, y: 215, text: '$400M', size: 140, b: 0, d: 0.4, sub: 'PENTAGON → MP MATERIALS'},
        prop('magnet', X1, {k: 1.0, b: 1, d: 0.7}), plate(X1, 'BIG MAGNET PLANT', 'DUE IN 2028', {b: 1, d: 0.9})]}},
    {a: 7, b: 9, title: 'JANUARY FIRST.', comp: 'p.board', params: {cam: [cam(0), cam(0, {b: 1, d: -0.3}), cam(X1, {b: 1, d: 0.7})],
      items: [{t: 'card', x: 0, y: 400, w: 560, k: 'DEFENSE CONTRACTORS', big: 'JAN 1', size: 150, s: 'THE DEADLINE', b: 0, d: 0.2},
        {t: 'big', x: X1, y: 330, text: 'DIG IT AT HOME', size: 80, b: 2, d: 0.4}, {t: 'big', x: X1, y: 450, text: 'STILL DEPEND ON', size: 60, b: 2, d: 1.2}, {t: 'big', x: X1, y: 540, text: 'SOMEONE TO FINISH IT', size: 52, color: '#DC2626', b: 2, d: 1.8}]}},
  ]},
];

type Out = {id: string; ep: string; n: number; name: string; scenes: Scene[]; total: number; voiceFile: string; voiceOffset: number};
const build = (sp: Spec): Out => {
  const P = sp.timing;
  const scenes: Scene[] = sp.scenes.map((s, k) => {
    const last = k === sp.scenes.length - 1;
    const start = k === 0 ? 0 : P[s.a].start;
    const end = last ? P[s.b].speechEnd + 1.0 : P[sp.scenes[k + 1].a].start;
    const beats = P.slice(s.a, s.b + 1).map((p, q) => (q === 0 ? 0 : p.start - start));
    return {template: 'component', component: s.comp, params: s.params, beats, mood: sp.mood, backdrop: 'dossier', captions: false, ep: sp.ep, motion: true, smooth: true, quiet: true,
      chapter: `SHORT · ${sp.name}`, title: s.title, caption: P.slice(s.a, s.b + 1).map((p) => p.text).join(' '), seconds: end - start, speak: P[s.b].speechEnd - start, line: s.a, part: 0, board: 0,
      source: s.source ?? sp.source} as any;
  });
  return {id: sp.id, ep: sp.ep, n: sp.n, name: sp.name, scenes, total: scenes.reduce((a, s) => a + s.seconds, 0), voiceFile: `public/audio/short-ep${sp.ep.padStart(3, '0')}-${sp.n}.wav`, voiceOffset: -P[0].start};
};
const ALL = SPECS.map(build);
export const SHORTS_EP004 = ALL.filter((s) => s.ep === '004');
export const SHORTS_EP005 = ALL.filter((s) => s.ep === '005');
