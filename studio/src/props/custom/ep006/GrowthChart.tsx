import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W} from './parts';

// Framed growth chart (~900 x 420), origin bottom-centre. Crimson line draws left to right with a dot on the tip.
// it: points · dur (frames) · log · xLabels · end · pins {i,text}[] · series2 · end2 · yLabel · dips · gap [i0,i1] · label
const X0 = -370, X1 = 350, Y0 = -56, Y1 = -366;
const DEF = Array.from({length: 30}, (_, i) => 100 * Math.pow(1.2, i));
type Pt = [number, number];

export const GrowthChart: CustomProp['Comp'] = ({f, t0, it}) => {
  const pts: number[] = it.points ?? DEF, s2: number[] | undefined = it.series2, log = !!it.log;
  const sc = (v: number) => (log ? Math.log10(Math.max(v, 1e-9)) : v);
  const all = [...pts, ...(s2 ?? [])].map(sc);
  const lo = log ? Math.floor(Math.min(...all)) : Math.min(0, ...all);
  let hi = Math.max(...all);
  if (log) hi = Math.ceil(hi);
  if (hi === lo) hi = lo + 1;
  const yOf = (v: number) => Y0 + ((Y1 - Y0) * (sc(v) - lo)) / (hi - lo);
  const line = (a: number[]): Pt[] => a.map((v, i) => [X0 + (i / Math.max(1, a.length - 1)) * (X1 - X0), yOf(v)]);
  const P = line(pts), Q = s2 ? line(s2) : null;
  const cum = [0];
  P.slice(1).forEach((q, i) => cum.push(cum[i] + Math.hypot(q[0] - P[i][0], q[1] - P[i][1])));
  const total = cum[cum.length - 1] || 1;
  const a = t0 + 8, dur = it.dur ?? 45, p = prog(f, a, dur, Easing.inOut(Easing.cubic)), d = p * total;
  let k = 0;
  while (k < P.length - 2 && cum[k + 1] < d) k++;
  const seg = (cum[k + 1] - cum[k]) || 1, u = Math.min(1, Math.max(0, (d - cum[k]) / seg));
  const tip: Pt = [P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u];
  const path = (L: Pt[]) => L.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const pop = Math.min(1.1, overshoot(f, t0));
  const cid = `gc${t0}`, xs: string[] = it.xLabels ?? [];
  const e1 = P[P.length - 1], e2 = Q ? Q[Q.length - 1] : null, dir = e2 && e2[1] < e1[1] ? -1 : 1;
  const clampX = (x: number, t: string, size: number) => {
    const w = t.length * size * 0.6 + 34;
    return Math.max(-450 + w / 2 + 6, Math.min(450 - w / 2 - 6, x));
  };
  let band: string | null = null;
  if (it.dips) {
    if (it.gap) {
      const xa = P[Math.min(it.gap[0], P.length - 1)][0], xb = P[Math.min(it.gap[1], P.length - 1)][0];
      band = `M${xa} ${Y1} H${xb} V${Y0} H${xa} Z`;
    } else if (Q) band = `${path(P)} L${[...Q].reverse().map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L')} Z`;
  }
  return (
    <g>
      <ellipse {...groundShadowProps(430, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 2, 80)}) scale(${pop})`} opacity={prog(f, t0, 4)}>
        <rect x={-450 + 12} y={-420 + 12} width={900} height={420} fill={INK} opacity={0.3} />
        <rect x={-450} y={-420} width={900} height={420} fill={KC.black2} opacity={prog(f, t0 + 2, 8)} />
        <rect x={-450} y={-420} width={900} height={420} fill="none" stroke={KC.cream} strokeWidth={W} {...drawOn(f, t0, 16)} />
        <defs><clipPath id={cid}><rect x={X0 - 12} y={-420} width={Math.max(0, tip[0] - X0 + 12)} height={420} /></clipPath></defs>
        <g opacity={prog(f, t0 + 6, 10)}>
          {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={X0} x2={X1 + 30} y1={Y0 + (Y1 - Y0) * g} y2={Y0 + (Y1 - Y0) * g} stroke={KC.ash} strokeWidth={1.5} opacity={0.4} />)}
          <path d={`M${X0} ${Y1 - 10} V${Y0} H${X1 + 30}`} fill="none" stroke={KC.cream} strokeWidth={4} />
          {xs.map((s, i) => <text key={i} x={X0 + (i / Math.max(1, xs.length - 1)) * (X1 - X0)} y={Y0 + 30} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={18} fill={KC.cream}>{s}</text>)}
          {it.yLabel && <text x={X0 + 12} y={-392} fontFamily={KF.mono} fontSize={16} letterSpacing={2} fill={KC.ash}>{String(it.yLabel).toUpperCase()}</text>}
        </g>
        <g clipPath={`url(#${cid})`}>
          {band && <path d={band} fill={KC.crimson} opacity={0.28} />}
          {Q && <path d={path(Q)} fill="none" stroke={KC.cream} strokeWidth={4} strokeDasharray="14 10" />}
          <path d={path(P)} fill="none" stroke={KC.crimson} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
        </g>
        {p > 0 && <circle cx={tip[0]} cy={tip[1]} r={10 + Math.sin(f / 4) * 1.5} fill={KC.crimson} stroke={KC.cream} strokeWidth={4} />}
        {(it.pins ?? []).map((pin: {i: number; text: string}, n: number) => {
          const i = Math.min(P.length - 1, pin.i), s = Math.min(1, Math.max(0, (d - cum[i]) / 50)), h = (44 + (n % 2) * 40) * s;
          if (s <= 0) return null;
          return (
            <g key={n} opacity={s}>
              <line x1={P[i][0]} y1={P[i][1]} x2={P[i][0]} y2={P[i][1] - h} stroke={KC.cream} strokeWidth={3} />
              <Label text={pin.text} x={clampX(P[i][0], pin.text, 16)} y={P[i][1] - h - 14} size={16} />
            </g>
          );
        })}
        {it.end && p > 0.97 && <Label text={it.end} x={clampX(e1[0], it.end, 22)} y={e1[1] - dir * 34} red size={22} o={prog(f, a + dur, 6)} />}
        {it.end2 && e2 && p > 0.97 && <Label text={it.end2} x={clampX(e2[0], it.end2, 20)} y={e2[1] + dir * 34} size={20} o={prog(f, a + dur + 4, 6)} />}
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const growthChartEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22},
  {t: t + 0.3, kind: 'tick', db: -22, f: 880},
  {t: t + 0.3 + (it?.dur ?? 45) / 30, kind: 'ping', db: -18, f: 1175},
];
