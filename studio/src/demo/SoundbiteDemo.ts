import type {Scene} from '../types';
import {withSoundbites, type Soundbite} from '../data/soundbites';

// Preview of the soundbite scene (DIRECTOR-NOTES 45): `npx remotion still src/index.ts Demo-Soundbite out/sb.png --frame=120`.
// public/demo/soundbite-sample.mp4 is a synthetic test pattern standing in for a real clip.
const line = (text: string, i: number, seconds: number): Scene => ({
  template: 'recipe', recipe: 'compose', mood: 'context', chapter: '00 / DEMO', caption: text, seconds, speak: seconds - 0.4, line: i, part: 0,
  items: [{p: 'tag', text: 'NARRATION', x: 960, y: 500, at: 0}],
});
const SB: Soundbite[] = [{
  id: 'demo', after: 0, start: 2.75, dur: 5, pad: 0.45, speaker: 'Jane Roe', role: 'Treasury Secretary',
  words: 'We will not be the first to move on this.', licence: 'PD-USGov', src: 'https://home.treasury.gov/demo.mp4', video: 'demo/soundbite-sample.mp4',
}];
export const SOUNDBITE_DEMO = withSoundbites([line("Here's how the Treasury Secretary put it.", 0, 2.3 + 5.9), line('That was the Treasury Secretary, in September.', 1, 3)], SB);
