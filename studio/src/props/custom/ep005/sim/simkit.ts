import {Easing} from 'remotion';
import TIMING from '../../../../data/ep005-timing.json';

// Motion-design toolkit shared by the EP 005 simulations (EUV light path, DUV immersion, service fleet, paths, sales).
// Everything is a pure function of ABSOLUTE episode time T (seconds), so a simulation that spans several scenes stays continuous
// across the scene cuts: the camera, the particles and the counters never restart.

export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const ioc = Easing.bezier(0.65, 0, 0.35, 1);          // in-out, strong
export const soft = Easing.bezier(0.4, 0, 0.2, 1);           // in-out, gentle
export const eo = Easing.out(Easing.cubic);
export const eoq = Easing.out(Easing.quad);
export const back = Easing.out(Easing.back(1.6));

/** progress 0..1 of absolute time T between a and b */
export const win = (T: number, a: number, b: number, e: (n: number) => number = eo) => e(clamp01((T - a) / Math.max(1e-6, b - a)));

/** start time (s) of narration line i of EP 005 */
export const L = (i: number) => (TIMING as {start: number}[])[i].start;

export const FPS = 30;
/** absolute episode time of the current frame for a prop whose scene started at T0 */
export const absT = (f: number, T0: number | undefined) => (T0 ?? 0) + f / FPS;

// ---------------------------------------------------------------- camera
export type Cam = {x: number; y: number; z: number; ox?: number; oy?: number; rot?: number};
export type CamKey = Cam & {t: number; e?: (n: number) => number};

/** piecewise camera, zoom interpolated in log space so a long push-in feels constant-speed */
export const camAt = (keys: CamKey[], T: number): Required<Cam> => {
  const k0 = keys[0], kn = keys[keys.length - 1];
  const fill = (k: Cam): Required<Cam> => ({x: k.x, y: k.y, z: k.z, ox: k.ox ?? 0, oy: k.oy ?? 0, rot: k.rot ?? 0});
  if (T <= k0.t) return fill(k0);
  if (T >= kn.t) return fill(kn);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (T >= a.t && T <= b.t) {
      const t = (b.e ?? ioc)(clamp01((T - a.t) / (b.t - a.t)));
      return {
        x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), t)),
        ox: lerp(a.ox ?? 0, b.ox ?? 0, t), oy: lerp(a.oy ?? 0, b.oy ?? 0, t), rot: lerp(a.rot ?? 0, b.rot ?? 0, t),
      };
    }
  }
  return fill(kn);
};

// ---------------------------------------------------------------- geometry helpers
export type V = {x: number; y: number};
export const sub = (a: V, b: V): V => ({x: a.x - b.x, y: a.y - b.y});
export const add = (a: V, b: V): V => ({x: a.x + b.x, y: a.y + b.y});
export const mul = (a: V, k: number): V => ({x: a.x * k, y: a.y * k});
export const dot = (a: V, b: V) => a.x * b.x + a.y * b.y;
export const len = (a: V) => Math.hypot(a.x, a.y);
export const unit = (a: V): V => { const l = len(a) || 1; return {x: a.x / l, y: a.y / l}; };
export const rot90 = (a: V): V => ({x: -a.y, y: a.x});

export const polyLen = (p: V[]) => p.reduce((s, q, i) => (i ? s + len(sub(q, p[i - 1])) : 0), 0);
/** the polyline cut off after distance d (for pulses that die at an absorber) */
export const polyUpTo = (p: V[], d: number): V[] => {
  const out: V[] = [p[0]];
  let run = 0;
  for (let i = 1; i < p.length; i++) {
    const seg = len(sub(p[i], p[i - 1]));
    if (run + seg >= d) { out.push(add(p[i - 1], mul(unit(sub(p[i], p[i - 1])), d - run))); return out; }
    out.push(p[i]); run += seg;
  }
  return out;
};
export const toPath = (p: V[]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
/** point at distance d along a polyline */
export const polyAt = (p: V[], d: number): V => { const c = polyUpTo(p, d); return c[c.length - 1]; };

/** screen-pixel stroke width expressed in world units at zoom z */
export const sw = (px: number, z: number) => px / z;

// ---------------------------------------------------------------- counters / type
export const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US');
