import {add, dot, len, mul, polyLen, rot90, sub, unit, type V} from './simkit';

// Geometry of the EUV scanner cutaway (world units, y down). The plasma sits at the origin.
// The collector is a real ellipse with foci at the plasma and at the intermediate focus (IF), so every ray leaving the plasma and
// hitting it is reflected exactly through IF (the property of an ellipse). After IF the rays are traced mirror by mirror.

export const P: V = {x: 0, y: 0};            // plasma / first focus
export const IF: V = {x: 760, y: -200};       // intermediate focus / second focus

// ---- collector ellipse (foci P and IF)
const c = len(sub(IF, P)) / 2;
export const COLL_A = c + 170;                                // vertex 170 units behind the plasma
export const COLL_B = Math.sqrt(COLL_A * COLL_A - c * c);
const COLL_C: V = {x: (P.x + IF.x) / 2, y: (P.y + IF.y) / 2};
const U = unit(sub(IF, P));                                   // major axis
const Vv = rot90(U);
const collPoint = (t: number): V => add(add(COLL_C, mul(U, COLL_A * Math.cos(t))), mul(Vv, COLL_B * Math.sin(t)));
export const COLL_T0 = Math.PI - 1.0, COLL_T1 = Math.PI + 1.0;   // arc drawn (t = PI is the vertex behind the plasma)
export const collectorArc = (n = 40): V[] => Array.from({length: n + 1}, (_, i) => collPoint(COLL_T0 + ((COLL_T1 - COLL_T0) * i) / n));

// ---- mirror chain after IF: illuminator (M1, M2), reticle (R), six projection mirrors (P1..P6), wafer (W)
export type Mirror = {id: string; at: V; half: number; kind: 'illum' | 'reticle' | 'proj'};
const CHAIN: {id: string; at: V; w: number; kind: Mirror['kind']}[] = [
  {id: 'M1', at: {x: 1260, y: -560}, w: 150, kind: 'illum'},
  {id: 'M2', at: {x: 1800, y: -300}, w: 130, kind: 'illum'},
  {id: 'R', at: {x: 2260, y: -560}, w: 105, kind: 'reticle'},
  {id: 'P1', at: {x: 2150, y: -60}, w: 92, kind: 'proj'},
  {id: 'P2', at: {x: 2520, y: 60}, w: 80, kind: 'proj'},
  {id: 'P3', at: {x: 2150, y: 190}, w: 64, kind: 'proj'},
  {id: 'P4', at: {x: 2520, y: 320}, w: 50, kind: 'proj'},
  {id: 'P5', at: {x: 2150, y: 450}, w: 34, kind: 'proj'},
  {id: 'P6', at: {x: 2520, y: 580}, w: 22, kind: 'proj'},
];
export const WAFER: V = {x: 2335, y: 800};

export type MirrorGeo = Mirror & {tau: V; n: V; dIn: V; dOut: V};
const mirrors: MirrorGeo[] = [];
for (let i = 0; i < CHAIN.length; i++) {
  const prev = i === 0 ? IF : CHAIN[i - 1].at;
  const next = i === CHAIN.length - 1 ? WAFER : CHAIN[i + 1].at;
  const dIn = unit(sub(CHAIN[i].at, prev));
  const dOut = unit(sub(next, CHAIN[i].at));
  const n = unit(sub(dOut, dIn));          // mirror normal (pointing to the lit side)
  mirrors.push({id: CHAIN[i].id, at: CHAIN[i].at, half: CHAIN[i].w * 1.15, kind: CHAIN[i].kind, tau: rot90(n), n, dIn, dOut});
}
export const MIRRORS = mirrors;
export const mirror = (id: string) => mirrors.find((m) => m.id === id)!;

/** where a ray at lateral offset s (measured across the incoming beam) lands on mirror m */
const hit = (m: MirrorGeo, s: number): V => {
  const p = rot90(m.dIn);
  const lam = (-s * dot(p, m.n)) / dot(m.dIn, m.n);
  const a = s * dot(p, m.tau) + lam * dot(m.dIn, m.tau);
  return add(m.at, mul(m.tau, a));
};

// ---- rays. Collector side: six rays P -> collector -> IF (exact ellipse reflection). Beyond IF: three bundles (edge, centre, edge)
// traced mirror by mirror. Each mirror flips the beam, so the lateral order alternates; the sign per mirror is chosen so the
// edge rays never cross between two mirrors.
export const RAY_U = [-1, -0.6, -0.2, 0.2, 0.6, 1];
export type Ray = {u: number; pts: V[]; len: number};

export const RAYS: Ray[] = RAY_U.map((u) => {
  const E = collPoint(Math.PI + u * 0.85);
  const pts = [P, E, IF];
  return {u, pts, len: polyLen(pts)};
});

const segCross = (a: V, b: V, c: V, d: V) => {
  const o = (p: V, q: V, r: V) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
  return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
};
const BEYOND_U = [-1, 0, 1];
const stations = [...mirrors.map((m, i) => ({at: m.at, tau: m.tau, w: CHAIN[i].w * 0.9})), {at: WAFER, tau: rot90(mirrors[mirrors.length - 1].dOut), w: 6}];
const beyond: V[][] = BEYOND_U.map(() => [IF]);
let prevEdge = [IF, IF];
for (let i = 0; i < stations.length; i++) {
  const st = stations[i];
  const hits = (sg: number) => [-1, 0, 1].map((u) => add(st.at, mul(st.tau, u * st.w * sg)));
  let sg = 1;
  if (i > 0) {
    const c1 = hits(1), c2 = hits(-1);
    const cross1 = segCross(beyond[0][beyond[0].length - 1], c1[0], beyond[2][beyond[2].length - 1], c1[2]);
    sg = cross1 ? -1 : 1;
    void c2;
  }
  const h = hits(sg);
  h.forEach((q, j) => beyond[j].push(q));
  prevEdge = [h[0], h[2]];
}
void prevEdge;
export const BEYOND: V[][] = beyond;
export const CENTRAL_B = beyond[1];

// ---- the vacuum vessel (for the drawing) and the cabinet that surrounds it
export const VESSEL = {x0: -620, y0: -800, x1: 2860, y1: 1000};
export const CAB = {x0: -1500, y0: -1500, x1: 3700, y1: 2150};
