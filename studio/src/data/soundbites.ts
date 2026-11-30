import type {Scene} from '../types';

// Soundbites (DIRECTOR-NOTES 45, tools/soundbites.py). align_ep.py writes src/data/epNNN-soundbites.json: one entry per
// `[SOUNDBITE id]` line, with the clip's start in the joined audio. withSoundbites() cuts the scene of the narration line before
// each clip at the gap and inserts a `soundbite` compose scene there, so the total timeline does not change.
//   import SB from './ep005-soundbites.json';
//   export const build = (): Scene[] => withSoundbites(lines.map(...), SB as Soundbite[]);
export type Soundbite = {
  id: string; after: number; start: number; dur: number; pad: number;
  speaker: string; role: string; words: string; licence: string; src: string; side?: string; video: string;
};

const host = (u: string) => (u.match(/^https?:\/\/(?:www\.)?([^/]+)/)?.[1] ?? (u.startsWith('File:') ? 'Wikimedia Commons' : u));

export const withSoundbites = (scenes: Scene[], sbs: Soundbite[]): Scene[] => {
  if (!sbs?.length) return scenes;
  const byAfter = new Map(sbs.map((s) => [s.after, s]));
  const out: Scene[] = [];
  let t = 0;
  scenes.forEach((sc, i) => {
    const sb = sc.line !== undefined ? byAfter.get(sc.line) : undefined;
    const lastOfLine = i === scenes.length - 1 || scenes[i + 1].line !== sc.line;
    if (!sb || !lastOfLine) { out.push(sc); t += sc.seconds; return; }
    const cut = Math.max(0.5, sb.start - sb.pad - t);           // the narration scene ends where the gap starts
    out.push({...sc, seconds: cut, speak: Math.min(sc.speak ?? cut, cut)});
    out.push({
      template: 'recipe', recipe: 'compose', mood: sc.mood, chapter: sc.chapter, backdrop: sc.backdrop,
      caption: sb.words, highlight: [], seconds: sc.seconds - cut, speak: sb.pad + sb.dur, line: sc.line, part: 90,
      source: `Footage: ${sb.speaker} · ${host(sb.src)} · ${sb.licence}`,
      items: [{p: 'soundbite', x: 960, y: 520, at: 0, src: sb.video, name: sb.speaker, role: sb.role, licence: sb.licence, vstart: sb.pad}],
    } as Scene);
    t += sc.seconds;
  });
  return out;
};
