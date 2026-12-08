import type {Scene} from '../types';

// Reference scene for the CUSTOM prop system (src/props/custom). Render a still to see it:
//   npx remotion still src/index.ts Example-CustomProp out/example-tanker.png --frame=75
// A real episode's data file (src/data/epNNN.ts) passes items like this: {p: 'epNNN.<slug>', x, y, at: '<narrated word>'}.
export const EXAMPLE_CUSTOM: Scene[] = [{
  template: 'recipe', recipe: 'compose', mood: 'context', chapter: 'EXAMPLE / CUSTOM PROP',
  title: 'ONE TANKER, ONE STRAIT', sub: 'Reference scene for src/props/custom', source: 'Illustration',
  caption: 'A tanker sat anchored near the shore, engines off.', seconds: 4, speak: 3.4, line: 0, part: 0,
  items: [
    {p: 'example.tanker', x: 960, y: 640, at: 'tanker', label: 'ILLUSTRATION', s: 1.5},
    {p: 'tag', x: 960, y: 770, text: 'ENGINES OFF', at: 'engines'},
  ],
} as any];

// MATCH CUT demo (Compose `matchFrom`): scene 2's tanker starts exactly where scene 1's ended, then glides to its own place.
//   npx remotion still src/index.ts Example-MatchCut out/matchcut-a.png --frame=135   (scene 2 start: tanker still big, centre)
//   npx remotion still src/index.ts Example-MatchCut out/matchcut-b.png --frame=160   (mid-morph)
const MC = {template: 'recipe', recipe: 'compose', mood: 'context', chapter: 'EXAMPLE / MATCH CUT', source: 'Illustration', line: 0, part: 0} as const;
export const EXAMPLE_MATCHCUT: Scene[] = [
  {...MC, title: 'ONE TANKER', caption: 'A tanker sat anchored near the shore.', seconds: 4.5, speak: 3.4, items: [{p: 'example.tanker', x: 960, y: 640, at: 'tanker', s: 1.5}]},
  {...MC, title: 'THE SAME TANKER, SMALLER', caption: 'Now it is one of forty ships waiting in the strait.', seconds: 4, speak: 3.4, items: [
    {p: 'example.tanker', x: 560, y: 700, s: 0.8, at: 'one', matchFrom: {x: 960, y: 640, s: 1.5}, matchDur: 16},
    {p: 'tag', x: 1300, y: 780, text: 'FORTY SHIPS', at: 'forty'},
  ]},
] as any;

// 30 s MATCH CUT demo: tanker -> smaller tanker -> crates -> rack -> scales -> door -> tanker, each cut carries the previous prop's end transform.
//   npx remotion render src/index.ts Example-MatchCut30 out/matchcut-demo.mp4 --scale=0.5
const T = (title: string, caption: string, items: any[]) => ({...MC, backdrop: 'dossier', title, caption, seconds: 4.3, speak: 3.6, smooth: true, items});
export const EXAMPLE_MATCHCUT30: Scene[] = [
  T('ONE TANKER', 'A tanker sat anchored near the shore.', [{p: 'example.tanker', x: 960, y: 640, s: 1.5, at: 'tanker'}]),
  T('FORTY SHIPS', 'Now it is one of forty ships in the strait.', [{p: 'example.tanker', x: 560, y: 700, s: 0.8, at: 'one', matchFrom: {x: 960, y: 640, s: 1.5}, matchDur: 16}, {p: 'tag', x: 1300, y: 780, text: 'FORTY SHIPS', at: 'forty'}]),
  T('THE CARGO', 'Every hull carries the same sealed crates.', [{p: 'crates', x: 960, y: 700, s: 1.4, at: 'crates', matchFrom: {x: 560, y: 700, s: 0.8}, matchDur: 16}]),
  T('THE WAREHOUSE', 'They end up on a shelf in a warehouse.', [{p: 'rack', x: 960, y: 720, s: 1.3, at: 'shelf', matchFrom: {x: 960, y: 700, s: 1.4}, matchDur: 16}]),
  T('THE JUDGEMENT', 'A court weighs who owns what is on that shelf.', [{p: 'scales', x: 960, y: 720, s: 1.3, at: 'weighs', left: 'BUYER', right: 'SELLER', matchFrom: {x: 960, y: 720, s: 1.3}, matchDur: 16}]),
  T('THE DOOR', 'The verdict closes the door on the deal.', [{p: 'door', x: 960, y: 740, s: 1.3, at: 'door', matchFrom: {x: 960, y: 720, s: 1.3}, matchDur: 16}]),
  T('BACK TO SEA', 'And the tanker sails out again.', [{p: 'example.tanker', x: 960, y: 640, s: 1.5, at: 'tanker', matchFrom: {x: 960, y: 740, s: 1.3}, matchDur: 16}]),
] as any;

// BACKGROUND samples (components/Backdrops.tsx): the same tanker on each backdrop. Stills: frame = 90*i + 50.
const B = (title: string, extra: any) => ({...MC, title, caption: 'A tanker sat anchored near the shore.', seconds: 3, speak: 2.6, items: [{p: 'example.tanker', x: 960, y: 700, s: 1.4, at: 'tanker'}], ...extra});
export const EXAMPLE_BACKDROPS: Scene[] = [
  B('1 CLASSIC GRID (now)', {}),
  B('2 DOSSIER', {backdrop: 'dossier'}),
  B('3 RADAR', {backdrop: 'radar'}),
  B('4 STRATA', {backdrop: 'strata'}),
  B('5 DOSSIER + GLOBE', {backdrop: 'dossier', footage: 'globe-asia', ep: '004'}),
  B('6 DOSSIER + PORT NIGHT', {backdrop: 'dossier', footage: 'port-night', ep: '004'}),
  B('7 DOSSIER + EUROPE GLOBE', {backdrop: 'dossier', footage: 'europe-globe-dark', ep: '005'}),
  B('8 DOSSIER + OCEAN SHIP', {backdrop: 'dossier', footage: 'container-ship-ocean', ep: '005'}),
] as any;

// BACKGROUND COLOUR samples: same scene, different mood. Stills: frame = 90*i + 50.
const K = (title: string, mood: string) => ({...MC, mood, backdrop: 'dossier', title, caption: 'A tanker sat anchored near the shore.', seconds: 3, speak: 2.6, items: [{p: 'example.tanker', x: 960, y: 700, s: 1.4, at: 'tanker'}, {p: 'tag', x: 1400, y: 380, text: 'ACCORDING TO REPORTS', at: 'near'}]});
export const EXAMPLE_COLOURS: Scene[] = [K('NAVY BLUE', 'navy'), K('SLATE GREY', 'slate'), K('DEEP GREEN', 'forest'), K('PLUM', 'plum'), K('WARM PAPER', 'facts'), K('CRIMSON', 'danger')] as any;

// 30 s EXPLAINER-STYLE demo in the four colours (navy, forest, plum, slate): route draw-on, compare panels, match cuts, string board, calendar, stamp.
//   npx remotion render src/index.ts Example-Explainer30 out/explainer-demo.mp4 --scale=0.5
const E = (mood: string, title: string, caption: string, items: any[], extra: any = {}) => ({...MC, mood, backdrop: 'dossier', title, caption, seconds: 3.75, speak: 3.2, captions: false, ...extra, items});
export const EXAMPLE_EXPLAINER30: Scene[] = [
  E('navy', 'THE ROUTE', 'Every tanker takes one route through the strait.', [{p: 'route', x: 420, y: 640, x2: 1500, y2: 640, a: 'HORMUZ', b: 'ROTTERDAM', at: 'route'}, {p: 'tag', x: 960, y: 400, text: 'ACCORDING TO REPORTS', at: 'strait'}]),
  E('navy', 'THE SHARE', 'Its share jumped from twenty to forty five percent.', [{p: 'compare', x: 960, y: 600, vals: [20, 45], nums: ['20%', '45%'], labels: ['BEFORE', 'AFTER'], then: 'forty', hot: 1, at: 'share'}]),
  E('forest', 'THE CARGO', 'Each hull carries sealed crates.', [{p: 'crates', x: 960, y: 700, s: 1.4, n: 6, at: 'crates'}], {smooth: true}),
  E('forest', 'THE WAREHOUSE', 'They end up on a warehouse shelf.', [{p: 'rack', x: 960, y: 720, s: 1.3, at: 'shelf', matchFrom: {x: 960, y: 700, s: 1.4}, matchDur: 16}], {smooth: true}),
  E('plum', 'THE LINK', 'Two executives and one shell company.', [{id: 'a', p: 'card', kind: 'person', x: 560, y: 600, name: 'EXECUTIVE A', role: 'ALLEGED', at: 'executives'}, {id: 'b', p: 'card', kind: 'person', x: 1360, y: 600, name: 'EXECUTIVE B', role: 'ALLEGED', at: 'and'}, {p: 'string', from: 'a', to: 'b', at: 'shell'}, {p: 'tag', x: 960, y: 800, text: 'SHELL COMPANY', at: 'shell'}]),
  E('plum', 'THE DEADLINE', 'The deadline was set for the first of March.', [{p: 'calendar', x: 960, y: 560, flips: 3, label: 'MARCH', sub: 'DEADLINE', at: 'deadline'}, {p: 'stamp', x: 1400, y: 460, text: 'CLASSIFIED', at: 'March', r: -8, size: 90}]),
  E('slate', 'THE VERDICT', 'A court weighs who owns what is on that shelf.', [{p: 'scales', x: 960, y: 720, s: 1.3, at: 'weighs', left: 'BUYER', right: 'SELLER'}], {smooth: true}),
  E('slate', 'BACK TO SEA', 'And the tanker sails out again.', [{p: 'example.tanker', x: 960, y: 640, s: 1.5, at: 'tanker', matchFrom: {x: 960, y: 720, s: 1.3}, matchDur: 16}], {smooth: true}),
] as any;
