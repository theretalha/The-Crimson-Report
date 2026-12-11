import type {Mood} from './theme';

export type IconName = 'pentagon' | 'shelf' | 'crash' | 'phoneChip' | 'folder' | 'admiral' | 'cia'
  | 'servers' | 'boxes' | 'idcard' | 'whitehouse' | 'capitol' | 'chip' | 'chartV' | 'radar' | 'magnifier'
  | 'photos' | 'petition' | 'scales' | 'letter' | 'doorShut';

export type Pin = {lon: number; lat: number; label: string};

export type Scene =
  // A hand-built technique scene (infinite canvas, map flyover, parallax): `component` names a React component in src/scenes/index.ts; `beats` = start of each narration line in seconds from the scene start (DIRECTOR-NOTES 55)
  | (Base & {template: 'component'; component: string; beats?: number[]; board?: number})
  | (Base & {template: 'title'; big: string; glitch?: boolean})
  | (Base & {template: 'icon'; icon: IconName})
  | (Base & {template: 'quote'; quote: string; speaker: string; role: string; icon: IconName})
  | (Base & {template: 'stat'; parts: string[]}) // e.g. ['2021', '+ 6', '= 2027'], last part is highlighted
  | (Base & {template: 'split'; left: string; right: string; sign: string})
  | (Base & {template: 'cards'; cards: string[]})
  | (Base & {template: 'map'; label?: string; center?: [number, number]; zoom?: number; pins?: Pin[]; highlight?: string[]; arrow?: boolean})
  | (Base & {template: 'timeline'; points: {label: string; sub?: string}[]})
  // Real NVDA price chart (src/data/nvda.json). Draws left to right with a live drop counter, event pins and an optional record slam.
  | (Base & {template: 'chart'; from: string; to: string; pins: {date: string; label: string}[]; counter?: boolean; slam?: {date: string; big: string; sub: string; tag: string}})
  // Real news clip: screenshot/thumbnail + outlet + real headline. Keep the URL as proof.
  | (Base & {template: 'headline'; outlet: string; date: string; headline: string; mark: string; image?: string; url: string})
  // Real document/transcript line, e.g. congressional testimony
  | (Base & {template: 'document'; docTitle: string; docMeta: string; quote: string; mark: string; url: string})
  // Real post from X. Fill it in from the actual post only, never invent one.
  // Photo cards on a dark board with typewriter name tags. Use only real, free-to-use photos.
  | (Base & {template: 'photos'; photos: {image: string; name: string; role: string; credit: string}[]})
  // Old newspaper scan (public domain / archive). underline = red pen lines, in % of the image.
  | (Base & {template: 'newspaper'; image: string; paper: string; date: string; underline: {x: number; y: number; w: number}[]; credit: string; url: string})
  // Hand-composed scene built from the Remotion kit effects (see templates/Recipes.tsx)
  | (Base & {template: 'recipe'; recipe: string; stage?: string; items?: any[]})
  // Connected hierarchy of people / companies / money (templates/EntityMap.tsx). `at` = the narrated word that triggers it.
  | (Base & {template: 'entities'; nodes: {id: string; at?: string; dim?: boolean; focus?: boolean}[]; links: {from: string; to: string; label: string; at?: string; dim?: boolean; arc?: number}[]; badge?: {value: number; prefix?: string; suffix?: string; sub?: string; at?: string}; callout?: {kicker: string; text: string; source?: string; at?: string; top?: number}})
  | (Base & {template: 'tweet'; name: string; handle: string; date: string; text: string; mark: string; url: string});

type Base = {
  mood: Mood;
  chapter: string; // e.g. "00 / THE 2027 PROBLEM"
  title?: string; // big headline top-left
  titleSize?: 'big' | 'small' | 'none'; // 'small' = short kicker label (owner, Dec 7, 2026; DIRECTOR-NOTES 68), 'none' = hidden; omitted = big, as before
  sub?: string; // small line under the headline
  caption: string; // narration line, shown as karaoke captions
  highlight?: string[]; // words to put in the crimson box
  source?: string; // source line bottom-left
  seconds: number; // how long the scene stays on screen
  speak?: number; // seconds of actual speech (captions finish by then)
  fx?: 'reveal' | 'twist'; // sound design: riser → drop-out → big hit exactly on this scene
  line?: number; // narration line this scene belongs to (used to find the pause before it)
  part?: number; // which visual of that line (0 = first)
  note?: string; // retention technique (only shown in the annotated version)
  motion?: boolean; // EP 005: items enter from alternating sides, float and sway, the stage drifts (Compose motion mode)
  quiet?: boolean; // EP 005: only stamps, slams and impacts make sound (DIRECTOR-NOTES 33-35)
  smooth?: boolean; // EP 005 simulations: no punch-in, fade-in or slow push on this scene, so a shot that spans several scenes stays continuous
  acted?: boolean; // acted cartoon scene (DIRECTOR-NOTES 76): counts toward the acted share that stage.py gates from EP 011
  captions?: boolean; // false = no burnt-in karaoke captions (DIRECTOR-NOTES 48: long-form uses the SRT); omitted = shown, as before
  footageFit?: 'contain'; // owner-supplied clip shown whole (not cropped), played once at footageRate, no loop
  footageRate?: number;
  footage?: string; // dossier backdrop only: a graded Pixabay loop name (public/assets/epNNN/footage/<name>.mp4)
  cleanVideo?: boolean; // full-bleed Pixabay hook video without wash or props
  ep?: string; // episode number for footage paths (default 004)
  env?: 'hearing' | 'city' | 'dc' | 'net' | 'capitol' | 'paper'; // animated ambient environment behind the drawings (components/Ambient.tsx, EP 008)
  backdrop?: 'radar' | 'strata' | 'dossier'; // optional scene background (components/Backdrops.tsx); omitted = classic grid
};
