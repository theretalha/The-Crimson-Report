import type {Scene} from '../types';
import {moodForChapter} from '../theme';
import TIMING from './ep008-timing.json';
import SBS from './ep008-soundbites.json';

// EP 008: Nvidia CEO Senate hearing. Built from episodes/008-nvidia-senate-hearing/shot-list.md (line numbers = L<N>). Owner-supplied script, gates waived (Dec 5).
// One compose scene spans lines a..b; items land on their narrated word `at`. Moods navy/forest/plum/slate per chapter, no video/image backgrounds, no burnt-in captions.
type Spec = {a: number; b: number; title: string; items?: any[]; source?: string; component?: string; board?: number};

const P_REED = 'assets/ep008/photos/jack-reed.jpg';
const P_HOLLEN = 'assets/ep008/photos/chris-van-hollen.jpg';
const P_KENNEDY = 'assets/ep008/photos/john-kennedy.jpg';
// Jensen Huang: the fetched Commons image was wrong (Dec 5) and removed. Silhouette card until a real free-licence photo is added at assets/ep008/photos/jensen-huang.jpg.
const huang = (x: number, at: any = 0, y = 540) => ({p: 'card', kind: 'person', name: 'JENSEN HUANG', role: 'CEO · NVIDIA', x, y, at, s: 1});
const alice = (x: number, at: any = 0, y = 540) => ({p: 'card', kind: 'person', name: 'ALICE HUANG', role: 'FORMER MEGASPEED EXEC.', x, y, at, s: 1});
const photo = (src: string, name: string, role: string, x: number, at: any = 0, y = 540) => ({p: 'card', kind: 'photo', src, name, role, x, y, at, s: 1.1});
const tag = (text: string, x: number, y: number, at: any = 0) => ({p: 'tag', text, x, y, at});
const stamp = (text: string, x: number, y: number, at: any = 0, size = 90, r = -8) => ({p: 'stamp', text, x, y, at, size, r});
const scales = (left: string, right: string, x: number, y: number, at: any, tilt = 0) => ({p: 'scales', left, right, x, y, at, tilt});
const C = (id: string, x: number, y: number, at: any, extra: any = {}) => ({p: `ep008.${id}`, x, y, at, ...extra});


// Animated ambient environment behind each compose scene (components/Ambient.tsx): [first line, last line, environment].
const ENVS: [number, number, 'hearing' | 'city' | 'dc' | 'net' | 'capitol' | 'paper'][] = [
  [5, 5, 'paper'], [6, 6, 'hearing'], [7, 7, 'paper'], [8, 9, 'hearing'], [10, 10, 'city'], [11, 11, 'paper'], [12, 13, 'hearing'], [14, 14, 'paper'], [15, 16, 'net'],
  [19, 20, 'hearing'], [21, 23, 'dc'], [28, 28, 'dc'], [29, 31, 'capitol'], [36, 40, 'net'], [41, 42, 'capitol'], [43, 45, 'hearing'], [46, 51, 'city'],
  [52, 55, 'hearing'], [56, 58, 'paper'], [59, 62, 'city'], [63, 65, 'net'], [66, 69, 'paper'], [70, 75, 'hearing'], [76, 77, 'paper'], [78, 92, 'hearing'],
  [93, 95, 'city'], [96, 97, 'dc'], [105, 105, 'hearing'], [106, 110, 'paper'], [111, 117, 'net'], [118, 122, 'hearing'], [123, 126, 'city'], [127, 129, 'hearing'],
  [130, 131, 'paper'], [132, 134, 'capitol'], [135, 141, 'city'], [142, 144, 'paper'], [145, 146, 'city'], [147, 149, 'paper'], [150, 151, 'hearing'], [152, 155, 'paper'], [156, 157, 'city'],
  [164, 168, 'net'], [169, 177, 'capitol'], [178, 180, 'dc'], [181, 187, 'hearing'], [188, 190, 'net'], [191, 192, 'city'], [198, 201, 'capitol'], [202, 204, 'paper'], [205, 210, 'dc'], [211, 212, 'city'],
];
const envFor = (a: number) => ENVS.find(([x, y]) => a >= x && a <= y)?.[2] ?? 'hearing';

const SPECS: Spec[] = [
  // ---- CHAPTER 0: THE QUESTION NOBODY EXPECTED ----
  {a: 0, b: 0, title: '', source: 'Senate Banking Committee hearing, Dec 3, 2026 · CNBC, NPR, CBS News', component: 'ep008.courtroom', board: 1},
  {a: 1, b: 4, title: 'THE SUBJECT.', items: [stamp('AI', 400, 560, 'Artificial', 110, -6), stamp('CHINA', 860, 600, 'China.', 110, 5), stamp('NATIONAL SECURITY', 1340, 560, 'National', 50, -4)]},
  {a: 5, b: 5, title: 'A RELATIONSHIP HE NEVER DISCLOSED.', items: [{p: 'letter', x: 960, y: 770, at: 0, header: 'UNDISCLOSED', lines: ['RELATIONSHIP: ▮▮▮▮▮▮', 'NOT PUBLIC'], hl: [0]}, tag('NEVER PUBLICLY DISCLOSED', 960, 360, 'never')]},
  {a: 6, b: 6, title: 'DECEMBER 3, 2026.', source: 'CNBC, NPR · Dec 3, 2026', items: [{p: 'calendar', label: 'DEC', flips: 3, x: 520, y: 540, at: 'December', sub: 'THU · 2026'}, huang(1280, 'Jensen'), {p: 'ribbon', text: 'FACING SENATORS', x: 1840, y: 245, at: 'faced'}]},
  {a: 7, b: 7, title: 'THE QUESTIONING MOVED.', items: [{p: 'icon', icon: 'magnifier', x: 960, y: 600, size: 280, at: 0}, tag('SOMEWHERE UNEXPECTED', 960, 360, 'somewhere')]},
  {a: 8, b: 9, title: 'ALICE HUANG.', source: 'Huang testimony, Senate Banking hearing · NPR · ACCORDING TO HIS TESTIMONY · no free-licence photo exists: name card only', items: [alice(640, 'Alice'), tag('MORE THAN A YEAR', 1300, 540, 'more than')]},
  {a: 10, b: 10, title: 'A RISK?', items: [alice(620, 'personal'), {p: 'building', kind: 'office', label: 'NVIDIA', x: 1300, y: 800, at: 'strategically'}, tag('RISKS?', 960, 360, 'risks')]},
  {a: 11, b: 11, title: 'THE HEADLINE.', items: [{p: 'ribbon', text: 'HEADLINES', x: 1840, y: 245, at: 'headlines'}, {p: 'text', text: 'A SENTENCE', x: 960, y: 600, size: 150, at: 'sentence', color: '#F2EEE6'}]},
  {a: 12, b: 13, title: 'ACKNOWLEDGED. NOT DISCLOSED.', source: 'Senate testimony · CNBC, NPR, Dec 3, 2026 · ACCORDING TO HIS TESTIMONY', items: [C('press-statement', 620, 830, 'previously', {word: 'NORMAL', strike: 'NOT DISCLOSED', s: 0.8}), huang(1360, 'Huang'), tag('ACKNOWLEDGED A RELATIONSHIP', 1360, 360, 'acknowledged')]},
  {a: 14, b: 14, title: 'ONLY ONE PART.', items: [{p: 'icon', icon: 'folder', x: 960, y: 620, size: 260, at: 0}, tag('ONE PART OF THE STORY', 960, 360, 'part')]},
  {a: 15, b: 16, title: 'MEGASPEED.', source: 'CBS News, NPR · ACCORDING TO REPORTS · Megaspeed denies wrongdoing', items: [{p: 'card', kind: 'text', text: 'MEGASPEED', name: 'MEGASPEED', role: 'UNDER SCRUTINY', x: 520, y: 540, at: 'Megaspeed', s: 1}, {p: 'route', x: 1000, y: 720, x2: 1700, y2: 720, a: 'SINGAPORE', b: 'CHINA', n: 3, at: 'diversion'}, tag('ACCORDING TO REPORTS', 960, 360, 'scrutiny')]},
  {a: 17, b: 18, title: 'THE GLOBAL AI RACE.', component: 'ep008.canvas', board: 1},
  {a: 19, b: 20, title: 'ONE PERSON, ONE STRUGGLE.', items: [scales('ONE PERSON', 'A GEOPOLITICAL STRUGGLE', 960, 790, 'matter', 0.6)]},
  {a: 21, b: 21, title: 'THE COMPANY FIRST.', items: [C('gpu-card', 960, 830, 'company', {label: 'NVIDIA', s: 1.2})]},

  // ---- CHAPTER 1: THE COMPANY THAT BECAME A NATIONAL SECURITY ASSET ----
  {a: 22, b: 23, title: 'GRAPHICS CARDS.', items: [C('gpu-card', 960, 830, 'graphics', {label: 'GRAPHICS CARD', s: 1.2}), tag('MADE GAMES LOOK REAL', 960, 360, 'realistic')]},
  {a: 24, b: 27, title: 'THEN AI CHANGED EVERYTHING.', component: 'ep008.parallax', board: 1},
  {a: 28, b: 28, title: 'WHO USES THE CHIPS.', items: [{p: 'building', kind: 'datacenter', label: 'DATA CENTERS', x: 400, y: 800, at: 'data centers'}, {p: 'building', kind: 'tower', label: 'CLOUD', x: 800, y: 800, at: 'cloud'}, {p: 'building', kind: 'office', label: 'LABS', x: 1200, y: 800, at: 'research'}, {p: 'building', kind: 'tower', label: 'TECH GIANTS', x: 1600, y: 800, at: 'largest'}]},
  {a: 29, b: 31, title: 'STRATEGIC ASSETS.', source: 'U.S. Commerce export-control framework', items: [{p: 'building', kind: 'capitol', label: 'WASHINGTON', x: 560, y: 800, at: 'Washington'}, C('gpu-card', 1300, 830, 'ordinary', {s: 1}), stamp('STRATEGIC ASSET', 1300, 420, 'strategic', 80, -6)]},
  {a: 32, b: 35, title: 'EXPORT RESTRICTIONS.', component: 'ep008.map', board: 1, source: 'U.S. Commerce Department export rules'},
  {a: 36, b: 38, title: 'ONE COUNTRY → ANOTHER.', items: [C('chip-route', 960, 830, 'manufactured', {stops: 3, label: 'MADE HERE · SOLD THERE', s: 1.2})]},
  {a: 39, b: 40, title: 'AND THEN?', items: [C('chip-route', 960, 830, 'eventually', {stops: 4, dashed: true, label: 'WHERE DID IT END UP?', s: 1.2})]},
  {a: 41, b: 42, title: 'RIGHT IN THE MIDDLE.', items: [{p: 'building', kind: 'office', label: 'NVIDIA', x: 960, y: 810, at: 'Washington'}, tag('THE PROBLEM WASHINGTON FACES', 960, 360, 'problem')]},
  {a: 43, b: 44, title: 'DECEMBER 2026.', items: [{p: 'text', text: 'DEC 2026', x: 520, y: 600, size: 130, at: 'December', color: '#F2EEE6'}, {p: 'icon', icon: 'capitol', x: 1300, y: 560, size: 260, at: 'national security'}, tag('EXPORT CONTROLS = NATIONAL SECURITY', 960, 360, 'export controls')]},
  {a: 45, b: 45, title: 'A GEOPOLITICAL CONFLICT.', items: [huang(560, 'asked'), scales('A TECH BUSINESS', 'A GEOPOLITICAL CONFLICT', 1350, 790, 'geopolitical', -0.5)]},

  // ---- CHAPTER 2: ENTER ALICE ----
  {a: 46, b: 46, title: 'NOT IN A BOARDROOM.', items: [C('boardroom', 960, 830, 0, {folder: false, s: 1.1}), tag('IT DID NOT BEGIN HERE', 960, 360, 'did not')]},
  {a: 47, b: 48, title: 'END OF 2023.', source: 'Huang testimony · ACCORDING TO HIS TESTIMONY · the dinner detail is not confirmed in the coverage checked', items: [{p: 'text', text: '2023', x: 520, y: 620, size: 200, at: '2023', color: '#F2EEE6'}, C('dinner-table', 1330, 830, 'dinner', {s: 1.1}), tag('ACCORDING TO HIS TESTIMONY', 960, 360, 'According')]},
  {a: 49, b: 51, title: 'NOTHING UNUSUAL.', items: [C('dinner-table', 960, 830, 'gathering', {tags: 6, s: 1.2}), tag('NEW CLOUD CUSTOMERS', 960, 360, 'cloud')]},
  {a: 52, b: 53, title: 'THEN IT BECAME PERSONAL.', source: 'Senate testimony · ACCORDING TO HIS TESTIMONY', items: [{...huang(560, 'Senate'), id: 'j'}, {...alice(1360, 'personal'), id: 'a'}, {p: 'string', from: 'j', to: 'a', at: 'acknowledged'}]},
  {a: 54, b: 55, title: 'LATE 2024 → EARLY 2026.', source: 'NPR, Dec 3, 2026 · HE SAID', items: [{p: 'text', text: 'LATE 2024', x: 520, y: 620, size: 140, at: 'began', color: '#F2EEE6'}, {p: 'text', text: 'EARLY 2026', x: 1400, y: 620, size: 140, at: 'continued', color: '#F2EEE6'}, tag('HE SAID', 960, 360, 'said')]},
  {a: 56, b: 57, title: 'NOT A MINOR MISTAKE.', source: 'Huang opening statement, Senate hearing, Dec 3, 2026 · paraphrase', items: [{p: 'letter', x: 960, y: 770, at: 'actions', header: 'OPENING STATEMENT', lines: ['HURT HIS WIFE', 'HIS CHILDREN', 'THEIR FAMILIES'], hl: [0]}, tag('PARAPHRASE OF HIS STATEMENT', 960, 360, 'opening')]},
  {a: 58, b: 58, title: 'HE EXPRESSED REGRET.', source: 'Huang opening statement, Senate hearing, Dec 3, 2026', items: [{p: 'text', text: 'REGRET', x: 960, y: 600, size: 190, at: 'regret', color: '#F2EEE6'}, tag('HE EXPRESSED REGRET', 960, 360, 'regret')]},
  {a: 59, b: 62, title: 'WHO WAS ALICE?', items: [alice(960, 'Who was', 650), tag('WHO?', 520, 400, 'Who was'), tag('WHAT ROLE?', 960, 400, 'What was'), tag('WHY IT MATTERS?', 1400, 400, 'And why')]},
  {a: 63, b: 65, title: 'MEGASPEED.', source: 'CBS News, NPR · ACCORDING TO REPORTS · Megaspeed denies wrongdoing', items: [{p: 'card', kind: 'text', text: 'MEGASPEED', name: 'MEGASPEED', role: 'SINGAPORE-BASED', x: 520, y: 540, at: 'Megaspeed', s: 1}, C('chip-route', 1300, 830, 'diverted', {stops: 4, dashed: true, label: 'ALLEGED · DENIED', s: 0.9}), tag('ACCORDING TO REPORTS', 960, 360, 'reports')]},
  {a: 66, b: 67, title: 'ALLEGATION, NOT PROOF.', source: 'Reported State Department memo (spring 2026) · CIA and DOJ have not confirmed · ACCORDING TO REPORTS', items: [C('classified-memo', 620, 830, 'officials', {band: 'CLASSIFIED', label: 'REPORTED U.S. MEMO', s: 0.8}), tag('U.S. OFFICIALS ALLEGE', 1330, 540, 'possible'), tag('UNCONFIRMED', 1330, 650, 'allegation')]},
  {a: 68, b: 69, title: 'SUSPECTED IS NOT PROVEN.', items: [scales('SUSPECTED', 'PROVEN', 800, 790, 'not the same', 0.8), stamp('NOT PROVEN', 1500, 560, 'proven', 80, 8)]},
  {a: 70, b: 72, title: 'WHAT HUANG SAID.', source: 'Huang testimony, Dec 1 and Dec 3 · HIS ACCOUNT', items: [huang(520, 'Huang'), tag('NOT A SPY: HIS VIEW', 1300, 420, 'believe'), tag('NO DEFENSIVE BRIEFING', 1300, 540, 'briefing'), tag('NO CONFIDENTIAL DATA', 1300, 660, 'denied')]},
  {a: 73, b: 75, title: 'THE REAL QUESTION.', items: [scales('A RELATIONSHIP', 'A RISK', 960, 790, 'whether', 0.9)]},

  // ---- CHAPTER 3: THE SENTENCE THAT CHANGED THE HEARING ----
  {a: 76, b: 77, title: 'THE "NORMAL" STATEMENT.', source: "Nvidia's earlier statement, as described in hearing coverage · exact wording unverified", items: [C('press-statement', 620, 830, 'described', {word: 'NORMAL', s: 0.8}), tag("NVIDIA'S EARLIER STATEMENT", 1300, 540, 'earlier')]},
  {a: 78, b: 79, title: 'SENATOR JACK REED.', source: 'U.S. Senate official portrait (public domain) · this exchange is not confirmed in the coverage checked: verify before upload', items: [photo(P_REED, 'SEN. JACK REED', 'D-RI', 960, 'Reed')]},
  {a: 80, b: 83, title: 'THE GAP.', source: 'Senate testimony · CNBC, NPR · ACCORDING TO HIS TESTIMONY', items: [C('press-statement', 620, 830, 'extraordinary', {word: 'NORMAL', strike: 'NOT DISCLOSED', s: 0.8}), scales('TOLD TO THE PUBLIC', 'WHAT HE ACKNOWLEDGED', 1360, 790, 'gap', 0.7)]},
  {a: 84, b: 87, title: 'THREE QUESTIONS.', items: [photo(P_REED, 'SEN. JACK REED', 'D-RI', 960, 'Reed', 660), tag('MISLEADING?', 520, 400, 'misleading'), tag('INCOMPLETE?', 960, 400, 'incomplete'), tag('NOT CORRECTED?', 1400, 400, 'corrected')]},
  {a: 88, b: 88, title: 'NOT SHARED.', items: [huang(760, 'Huang'), stamp('NOT SHARED', 1400, 540, 'not shared', 90, -8)]},
  {a: 89, b: 89, title: 'SENATOR VAN HOLLEN.', source: 'Senate Banking hearing, CBS News, NPR · A SENATOR\'S QUESTION, NOT AN ESTABLISHED FACT', items: [photo(P_HOLLEN, 'SEN. CHRIS VAN HOLLEN', 'D-MD', 560, 'Chris'), tag('COULD SHE PULL STRINGS?', 1300, 540, 'major recipient'), tag('ASKED, NOT ESTABLISHED', 1300, 650, 'questioned')]},
  {a: 90, b: 92, title: 'PERSONAL VS BUSINESS.', source: 'Huang testimony · HIS ACCOUNT', items: [scales('PERSONAL', 'BUSINESS TEAM', 960, 790, 'separate', 0), tag('HE SAID: HIS BUSINESS TEAM MANAGED IT', 960, 360, 'managed')]},
  {a: 93, b: 95, title: 'THE GOVERNANCE QUESTION.', source: 'Analysis', items: [C('boardroom', 960, 830, 'governance', {folder: true, s: 1.1}), tag('CONFLICTS OF INTEREST', 520, 360, 'conflicts'), tag('DISCLOSURE', 960, 360, 'discloses'), tag('SAFEGUARDS', 1400, 360, 'safeguards')]},

  // ---- CHAPTER 4: THE CHIPS THAT COULD REACH CHINA ----
  {a: 96, b: 97, title: 'MEGASPEED.', items: [{p: 'text', text: 'MEGASPEED', x: 960, y: 520, size: 150, at: 'Megaspeed', color: '#F2EEE6'}, C('gpu-card', 960, 850, 0, {s: 1}), tag('SINGAPORE-BASED', 960, 360, 'business')]},
  {a: 98, b: 99, title: 'SINGAPORE → CHINA?', component: 'ep008.map', board: 2, source: 'CBS News, NPR · ACCORDING TO REPORTS · Megaspeed denies wrongdoing'},
  {a: 100, b: 103, title: 'THE SUPPLY CHAIN.', component: 'ep008.canvas', board: 2},
  {a: 104, b: 104, title: '', source: 'Senate Banking hearing, Dec 3, 2026', component: 'ep008.courtroom', board: 2},
  {a: 105, b: 105, title: 'WHAT DID NVIDIA KNOW?', source: 'Huang testimony · HIS ACCOUNT · the 2024 date is not confirmed in coverage (Commerce asked for sales records in May 2025)', items: [huang(560, 'Huang'), {p: 'text', text: '2024', x: 1400, y: 620, size: 200, at: '2024', color: '#F2EEE6'}, tag('GOVERNMENT SCRUTINY: HIS ACCOUNT', 1400, 420, 'scrutiny')]},
  {a: 106, b: 107, title: 'COULD NOT SUBSTANTIATE.', source: 'Huang testimony · HIS ACCOUNT · Megaspeed denies wrongdoing', items: [{p: 'icon', icon: 'folder', x: 560, y: 560, size: 260, at: 'investigation'}, {p: 'letter', x: 1300, y: 770, at: 'substantiate', header: 'NVIDIA REVIEW', lines: ['CLAIM: DIVERSION TO CHINA', 'RESULT: NOT SUBSTANTIATED'], hl: [1]}, tag('HUANG SAID', 960, 360, 'Huang said')]},
  {a: 108, b: 110, title: 'THE NO-SELL LIST.', source: 'CBS News, NPR, Dec 3, 2026', items: [C('no-sell-list', 960, 830, 'no-sell', {target: 'MEGASPEED', date: 'JUNE 2025', s: 0.8}), tag('A COMPLIANCE CONCERN', 960, 360, 'compliance')]},
  {a: 111, b: 112, title: 'SMUGGLED.', source: 'NPR, Yahoo Finance live blog, Dec 3, 2026 · ACCORDING TO HIS TESTIMONY', items: [{p: 'crates', x: 620, y: 810, at: 'smuggled', n: 4}, tag('HE ACKNOWLEDGED SMUGGLING', 1320, 540, 'acknowledged')]},
  {a: 113, b: 113, title: 'A SHIFT.', source: 'NPR, Yahoo Finance live blog, Dec 3, 2026', items: [scales('EARLIER CONFIDENCE', 'SMUGGLING ACKNOWLEDGED', 960, 790, 'shift', 0.6), tag('A SHIFT FROM EARLIER CONFIDENCE', 960, 400, 'shift')]},
  {a: 114, b: 115, title: 'HIS OWN SALES, NOT THE REST.', items: [C('chip-route', 960, 830, 'control', {stops: 4, dashed: true, label: 'CONTROLLED   ·   NOT CONTROLLED', s: 1.2}), tag('STRONGER MONITORING', 960, 360, 'monitoring')]},
  {a: 116, b: 117, title: 'HOW EFFECTIVE ARE EXPORT CONTROLS?', source: 'Analysis', items: [scales('CONTROL', 'LEAKS', 960, 790, 'cannot', -0.6), tag('HOW EFFECTIVE?', 960, 360, 'how effective')]},

  // ---- CHAPTER 5: THE WARNING SIGNS ----
  {a: 118, b: 119, title: 'SENATOR KENNEDY.', source: 'CNBC, Dec 3, 2026 · QUOTED · U.S. Senate official portrait (public domain)', items: [photo(P_KENNEDY, 'SEN. JOHN KENNEDY', 'R-LA', 620, 'Kennedy'), tag("\"YOU WANT US TO BELIEVE YOU'RE THIS NAIVE?\"", 1340, 540, 'challenged')]},
  {a: 120, b: 122, title: 'ACCESS AND SCALE.', items: [alice(620, 'Alice'), tag('ACCESS', 1340, 420, 'access'), tag('BUSINESS CONNECTIONS', 1340, 540, 'connections'), tag('SCALE OF ACTIVITY', 1340, 660, 'scale')]},
  {a: 123, b: 126, title: 'THE CEO STILL OWNS THE CULTURE.', source: 'Analysis', items: [{p: 'person', x: 960, y: 830, name: 'CEO', role: 'RESPONSIBLE FOR OVERSIGHT', at: 'responsible'}, tag('SALES', 520, 440, 'sales departments'), tag('COMPLIANCE', 820, 440, 'compliance teams'), tag('LAWYERS', 1120, 440, 'lawyers'), tag('CONTROLS', 1420, 440, 'internal controls')]},
  {a: 127, b: 127, title: 'HIS ANSWERS.', source: 'Huang testimony · HIS ACCOUNT', items: [huang(520, 'Huang'), tag('SHOULD HAVE BEEN MORE CAREFUL', 1340, 540, 'careful')]},
  {a: 128, b: 129, title: 'HIS ANSWERS.', source: 'Huang testimony · HIS ACCOUNT', items: [huang(520, 0), tag('NO CONFIDENTIAL INFORMATION', 1340, 480, 'confidential'), tag('NOT A SPY: HIS VIEW', 1340, 620, 'maintained')]},
  {a: 130, b: 131, title: 'NOT JUST "ILLEGAL?"', source: 'Analysis', items: [scales('ILLEGAL?', 'UNDERSTOOD THE RISK?', 960, 790, 'illegal', 0.7), tag("THE COMMITTEE'S QUESTION", 960, 360, 'committee')]},
  {a: 132, b: 134, title: 'GEOPOLITICAL RISKS.', items: [{p: 'route', x: 560, y: 740, x2: 1360, y2: 740, a: 'BUSINESS RISK', b: 'GEOPOLITICAL RISK', n: 3, at: 'geopolitical'}, tag('WHO BENEFITS? HOW IT MOVES?', 960, 360, 'who benefits')]},

  // ---- CHAPTER 6: THE BOARD, THE WIFE, AND THE CEO ----
  {a: 135, b: 136, title: 'GOVERNANCE.', items: [C('boardroom', 960, 830, 'Corporate', {folder: false, s: 1.1}), tag('GOVERNANCE', 960, 360, 'Corporate')]},
  {a: 137, b: 139, title: 'WHAT THE BOARD KNEW.', items: [C('boardroom', 620, 830, 'board', {folder: true, s: 0.9}), huang(1360, 'Huang'), tag('DID THE BOARD GET ACCURATE INFORMATION?', 960, 360, 'accurate')]},
  {a: 140, b: 141, title: 'NOT VOLUNTEERED.', source: 'Huang testimony · HIS ACCOUNT · not confirmed in the coverage checked: verify before upload', items: [C('boardroom', 620, 830, 'volunteered', {folder: false, s: 0.9}), stamp('NOT VOLUNTEERED', 1360, 520, 'volunteered', 70, -6), tag('NOT ASKED UNTIL RECENTLY', 1360, 660, 'recently')]},
  {a: 142, b: 144, title: 'SILENCE IS NOT A FALSE STATEMENT.', source: 'Analysis', items: [scales('NOT VOLUNTEERING', 'A FALSE STATEMENT', 960, 790, 'not necessarily', 0), tag('ANALYSIS: NOT THE SAME THING', 960, 360, 'distinction')]},
  {a: 145, b: 146, title: 'WHO DECIDES?', items: [C('boardroom', 960, 830, 'overlaps', {folder: true, s: 1.1}), tag('WHAT SHOULD THE BOARD HEAR?', 960, 360, 'what information'), tag('WHO DECIDES?', 960, 470, 'who decides')]},
  {a: 147, b: 149, title: 'SECURITY CLEARANCE.', source: 'Huang testimony · ACCORDING TO HUANG · not confirmed in the coverage checked: verify before upload', items: [{p: 'icon', icon: 'idcard', x: 560, y: 580, size: 260, at: 'clearance'}, {p: 'letter', x: 1300, y: 770, at: 'lawyers', header: 'LEGAL ADVICE', lines: ['NO NEED TO DISCLOSE', '(HIS ACCOUNT)'], hl: [0]}, tag('ACCORDING TO HUANG', 960, 360, 'advised')]},
  {a: 150, b: 151, title: 'A DIFFERENT STANDARD?', items: [alice(560, 'someone'), {p: 'icon', icon: 'magnifier', x: 1300, y: 580, size: 260, at: 'national security'}, tag('UNDER NATIONAL SECURITY SCRUTINY', 960, 360, 'scrutiny')]},
  {a: 152, b: 155, title: 'HIS OWN OPENING STATEMENT.', source: 'Huang opening statement, Senate hearing, Dec 3, 2026 · paraphrase', items: [{p: 'letter', x: 960, y: 770, at: 'damage', header: 'OPENING STATEMENT', lines: ['SERIOUS MISTAKES', 'UNFAITHFUL TO HIS WIFE', 'ACCEPTS RESPONSIBILITY'], hl: [0, 2]}, tag('PARAPHRASE', 960, 360, 'damage')]},
  {a: 156, b: 157, title: 'WHAT THE BOARD CANNOT SEE.', items: [C('boardroom', 960, 830, 'leadership', {folder: false, s: 1.1}), tag('DECISIONS NOT ALWAYS VISIBLE', 960, 360, 'visible')]},

  // ---- CHAPTER 7: WASHINGTON, BEIJING, AND THE POLITICS OF AI ----
  {a: 158, b: 163, title: 'WASHINGTON · BEIJING · THE CHIPS.', component: 'ep008.parallax', board: 2},
  {a: 164, b: 165, title: 'AMERICAN TECH EVERYWHERE?', source: "Huang's public position", items: [{p: 'route', x: 560, y: 740, x2: 1360, y2: 740, a: 'U.S. CHIPS', b: 'GLOBAL AI', n: 3, at: 'foundation'}, tag('HIS ARGUMENT', 960, 360, 'argument')]},
  {a: 166, b: 168, title: 'A DIFFERENT CONCERN.', items: [C('chip-route', 960, 830, 'restricted destinations', {stops: 4, dashed: true, label: 'WHERE DOES IT END UP?', s: 1.2}), tag('THE POLICY CONFLICT', 960, 360, 'policy conflict')]},
  {a: 169, b: 170, title: 'TWO SIDES.', items: [scales('COMMERCIAL LEADERSHIP', 'CONTROL AND SECURITY', 960, 790, 'One side', 0)]},
  {a: 171, b: 173, title: 'THE TRUMP ADMINISTRATION.', source: 'Senate hearing · HIS DENIAL · not confirmed in the coverage checked: verify before upload', items: [{p: 'building', kind: 'whitehouse', label: 'WHITE HOUSE', x: 620, y: 810, at: 'Trump'}, tag('HE DENIED SPECIAL TREATMENT', 1340, 540, 'denied'), tag('ACCORDING TO HUANG', 1340, 650, 'improper')]},
  {a: 174, b: 177, title: 'A POLITICAL FIGURE.', source: 'Analysis', items: [{p: 'person', x: 560, y: 830, name: 'CEO', role: 'NOT A PUBLIC OFFICIAL', at: 'public office'}, scales('COMPANY DECISIONS', 'BALANCE OF TECH POWER', 1350, 790, 'balance', 0.5), tag('ANALYSIS', 960, 360, 'inevitably')]},
  {a: 178, b: 180, title: 'THE REAL QUESTION.', items: [C('gpu-card', 960, 830, 'chips', {label: 'THE CHIPS', s: 1.2}), tag('COULD AMERICA TRUST THE SYSTEMS?', 960, 360, 'trust')]},

  // ---- CHAPTER 8: THE REAL STORY BEHIND THE SCANDAL ----
  {a: 181, b: 184, title: 'WHAT HE ACKNOWLEDGED.', source: 'Senate hearing, Dec 3, 2026 · CNBC, NPR, CBS recaps · HIS TESTIMONY', items: [huang(520, 'acknowledged'), tag('ACKNOWLEDGED THE RELATIONSHIP', 1340, 420, 'acknowledged'), tag('UNFAITHFUL TO HIS WIFE', 1340, 540, 'unfaithful'), tag('NOT SHARED WHEN NVIDIA SAID "NORMAL"', 1340, 660, 'shared')]},
  {a: 185, b: 187, title: 'WHAT HE DENIED.', source: 'Senate hearing, Dec 3, 2026 · HIS TESTIMONY', items: [huang(520, 'denied'), tag('NO CONFIDENTIAL INFORMATION', 1340, 420, 'confidential'), tag('NOT A SPY: HIS VIEW', 1340, 540, 'spy'), tag('NO KNOWING SALES FOR DIVERSION', 1340, 660, 'knowingly')]},
  {a: 188, b: 190, title: 'DIFFICULT QUESTIONS.', items: [tag('WHAT DID NVIDIA KNOW ABOUT MEGASPEED?', 960, 400, 'What did NVIDIA know'), tag('CAN IT TRACK WHERE CHIPS GO?', 960, 510, 'How effectively'), C('chip-route', 960, 830, 'final destinations', {stops: 4, dashed: true, s: 1.1})]},
  {a: 191, b: 192, title: 'DIFFICULT QUESTIONS.', items: [tag('ARE INTERNAL CONTROLS STRONG ENOUGH?', 960, 400, 'internal controls'), tag('DID THE BOARD GET THE INFORMATION?', 960, 510, 'did the CEO'), C('boardroom', 960, 830, 'board', {folder: true, s: 1.1})]},
  {a: 193, b: 197, title: 'THE AI ECONOMY.', component: 'ep008.canvas', board: 3},
  {a: 198, b: 201, title: 'THE BIGGER ISSUE.', items: [scales('PRIVATE CORPORATE POWER', 'PUBLIC NATIONAL SECURITY', 960, 790, 'larger issue', 0), tag('A COMPANY WORTH HUNDREDS OF BILLIONS', 960, 360, 'hundreds')]},
  {a: 202, b: 204, title: 'THE LESSON.', items: [tag('TRANSPARENCY', 520, 540, 'transparency'), tag('OVERSIGHT', 960, 540, 'oversight'), tag('ACCOUNTABILITY', 1400, 540, 'accountability'), {p: 'icon', icon: 'scales', x: 960, y: 760, size: 240, at: 'lesson'}]},
  {a: 205, b: 208, title: 'CHIPS ALONE?', items: [C('gpu-card', 560, 830, 'chips alone', {s: 1}), tag('PEOPLE · COMPANIES · GOVERNMENTS · INSTITUTIONS', 1340, 520, 'people'), tag('A PRIVATE DECISION → A SECURITY QUESTION', 1340, 650, 'private business')]},
  {a: 209, b: 210, title: 'STRONG ENOUGH?', items: [C('gpu-card', 560, 830, 'next generation', {s: 1}), tag('ARE THE SYSTEMS STRONG ENOUGH?', 1340, 540, 'strong enough')]},
  {a: 211, b: 212, title: 'THE CRIMSON FORECAST.', items: [{p: 'text', text: 'THE CRIMSON FORECAST', x: 960, y: 580, size: 120, at: 'This is', color: '#F2EEE6'}, tag('THE NEXT CHAPTER OF THE AI RACE', 960, 720, 'next chapter')]},
];

const CHAPTERS: [number, string][] = [
  [0, '00 / THE QUESTION NOBODY EXPECTED'],
  [22, '01 / THE COMPANY THAT BECAME A NATIONAL SECURITY ASSET'],
  [46, '02 / ENTER ALICE'],
  [76, '03 / THE SENTENCE THAT CHANGED THE HEARING'],
  [96, '04 / THE CHIPS THAT COULD REACH CHINA'],
  [118, '05 / THE WARNING SIGNS'],
  [135, '06 / THE BOARD, THE WIFE, AND THE CEO'],
  [158, '07 / WASHINGTON, BEIJING, AND THE POLITICS OF AI'],
  [181, '08 / THE REAL STORY BEHIND THE SCANDAL'],
];

type Line = {text: string; start: number; speechEnd: number; next: number};

export const build = (): Scene[] => {
  const t = TIMING as Line[];
  if (t.length !== 213) throw new Error(`ep008: timing has ${t.length} lines, expected 213`);
  let prev = -1;
  for (const sp of SPECS) { if (sp.a !== prev + 1) throw new Error(`ep008: scene gap/overlap at line ${sp.a} (previous scene ended at ${prev})`); prev = sp.b; }
  if (prev !== 212) throw new Error(`ep008: scenes end at line ${prev}, expected 212`);
  const scenes = SPECS.map((sp, k) => {
    const ci = [...CHAPTERS.keys()].reverse().find((i) => sp.a >= CHAPTERS[i][0])!;
    const start = k === 0 ? 0 : t[sp.a].start;
    const end = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
    const caption = t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' ');
    for (const it of sp.items ?? []) for (const w of [it.at, it.then]) if (typeof w === 'string' && !caption.toLowerCase().includes(w.toLowerCase())) throw new Error(`ep008: scene L${sp.a}-L${sp.b}: "at" word "${w}" is not in the caption`);
    const common = {mood: moodForChapter(ci), chapter: CHAPTERS[ci][1], caption, captions: false, seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, lastLine: sp.b, backdrop: 'dossier', ep: '008', motion: true, quiet: true, title: sp.title, source: sp.source};
    if (sp.component) {
      const beats = t.slice(sp.a, sp.b + 1).map((l, q) => (q === 0 ? 0 : l.start - start));
      return {template: 'component', component: sp.component, board: sp.board, part: 0, beats, ...common, smooth: true} as unknown as Scene;
    }
    const items = (sp.items ?? []).map((it) => (it.p === 'tag' && it.y < 340 ? {...it, y: 340} : it));
    return {template: 'recipe', recipe: 'compose', items, part: 0, env: envFor(sp.a), ...common, smooth: false} as Scene;
  });
  return insertSoundbites(scenes);
};

// Soundbites: after the narration line `after` the voice stops for PAD + clip + PAD seconds and the clip plays with its own audio, in a card above the animated hearing room.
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
      template: 'component', component: 'ep008.clipcourt', mood: sc.mood, chapter: sc.chapter, backdrop: sc.backdrop, ep: '008', motion: true, quiet: true, captions: false, smooth: true,
      caption: sb.words, seconds: sc.seconds - cut, speak: sb.pad + sb.dur, line: sc.lastLine, lastLine: -1, part: 90, title: '',
      source: `Hearing footage: ${sb.speaker} · U.S. Senate Banking Committee, Dec 3, 2026 · ${sb.licence}`,
      clip: {p: 'soundbite', src: sb.video, name: sb.speaker, role: sb.role, licence: 'U.S. Senate hearing', vstart: sb.pad, crop: sb.crop ?? 1},
    } as unknown as Scene);
    t += sc.seconds;
  }
  return out;
};

