// Two-voice narration (DIRECTOR-NOTES 72). A `Q:` line in narration-tts.txt is spoken by the second voice (the Listener);
// align_ep.py marks it in src/data/epNNN-timing.json as voice: 'q'. On screen a Q line gets a small question cue (never a
// caption): the host listens with his mouth shut (mouth_env.py), or a '?' tag pops in on the line's first word.
export type TimingLine = {text: string; start: number; speechEnd: number; next: number; voice?: 'n' | 'q'};

export const isQ = (t: TimingLine | undefined): boolean => t?.voice === 'q';

// A compose item for the question cue: a '?' tag (the built-in `tag` prop) placed in the upper third, clear of the action.
export const qTag = (at: any = 0, x = 1640, y = 250, text = '?') => ({p: 'tag', text, x, y, at});

// Indices of the Listener's lines, for building scenes from the timing file.
export const qLines = (timing: TimingLine[]): number[] => timing.flatMap((t, i) => (isQ(t) ? [i] : []));
