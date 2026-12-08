import TIMING from '../../../../data/ep006-timing.json';
// EP 006 simulation toolkit: the EP 005 helpers (easing, win(), camera, polyline maths ...) plus L() bound to EP 006's narration timing.
export * from '../../ep005/sim/simkit';
/** start time (s) of narration line i of EP 006 (shadows the EP 005 one) */
export const L = (i: number) => (TIMING as {start: number}[])[i].start;
/** end of speech (s) of narration line i */
export const LE = (i: number) => (TIMING as {speechEnd: number}[])[i].speechEnd;
/** start of the line after i (or end of last line) */
export const LN = (i: number) => (TIMING as {next: number}[])[i].next;
