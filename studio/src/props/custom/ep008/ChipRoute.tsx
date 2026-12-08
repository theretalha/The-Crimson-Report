import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A chip's journey: factory -> truck -> relay warehouse -> final box with a "?" that drifts toward the right (the unknown destination).
// `it.stops` (default 4) = how many stops draw; `it.dashed` = dashed final leg (alleged / denied); `it.label` = caption under the route.
const Stop: React.FC<{f: number; t0: number; x: number; kind: number; q?: boolean}> = ({f, t0, x, kind, q}) => {
  const s = Math.min(1.12, overshoot(f, t0));
  return (
    <g transform={`translate(${x} 0) scale(${s})`} opacity={Math.min(1, s)}>
      {kind === 0 && <g><rect x={-46} y={-70} width={92} height={70} fill={KC.cream3} stroke={INK} strokeWidth={SW} /><path d="M -46 -70 L -22 -100 L 0 -70 L 24 -100 L 46 -70" fill={KC.crimson} stroke={INK} strokeWidth={4} /><rect x={-10} y={-34} width={20} height={34} fill={INK} /></g>}
      {kind === 1 && <g><rect x={-54} y={-62} width={70} height={48} fill={KC.cream} stroke={INK} strokeWidth={SW} /><rect x={16} y={-48} width={34} height={34} fill={KC.cream3} stroke={INK} strokeWidth={SW} /><circle cx={-30} cy={-8} r={12} fill={INK} /><circle cx={30} cy={-8} r={12} fill={INK} /></g>}
      {kind === 2 && <g><rect x={-52} y={-64} width={104} height={64} fill={KC.black3} stroke={INK} strokeWidth={SW} /><rect x={-40} y={-50} width={80} height={36} fill={KC.cream3} stroke={INK} strokeWidth={4} /></g>}
      {kind === 3 && <g><rect x={-44} y={-64} width={88} height={64} fill={q ? KC.cream : KC.cream3} stroke={INK} strokeWidth={SW} strokeDasharray={q ? '12 8' : undefined} /><text y={-16} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={KC.crimson}>?</text></g>}
    </g>
  );
};

export const ChipRoute: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = Math.min(4, it.stops ?? 4);
  const xs = Array.from({length: n}, (_, i) => (n === 1 ? 0 : -330 + (660 * i) / (n - 1)));
  const kinds = n === 3 ? [0, 1, 2] : n === 2 ? [0, 3] : [0, 1, 2, 3];
  const chipX = (() => { const u = prog(f, t0 + 10, 70); const seg = Math.min(n - 1, Math.floor(u * (n - 1))); const l = u * (n - 1) - seg; return seg >= n - 1 ? xs[n - 1] : xs[seg] + (xs[seg + 1] - xs[seg]) * l; })();
  return (
    <g>
      <ellipse {...groundShadowProps(420, 12)} fill={INK} />
      <line x1={xs[0]} y1={6} x2={xs[n - 1]} y2={6} stroke={fg} strokeWidth={5} strokeDasharray={it.dashed ? '16 14' : '1 1'} pathLength={it.dashed ? undefined : 1} strokeDashoffset={it.dashed ? 0 : 1 - prog(f, t0 + 8, 60)} opacity={0.8} />
      {xs.slice(0, n).map((x, i) => <Stop key={i} f={f} t0={t0 + 6 + i * 16} x={x} kind={kinds[i]} q={!!it.dashed && i === n - 1} />)}
      {/* the chip riding the route */}
      <g transform={`translate(${chipX} ${-110 + bob(f, 4, 40)})`} opacity={prog(f, t0 + 10, 6)}>
        <rect x={-18} y={-18} width={36} height={36} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        <rect x={-8} y={-8} width={16} height={16} fill={KC.cream} stroke={INK} strokeWidth={3} />
        {[-12, 0, 12].map((p) => <g key={p}><line x1={p} y1={-18} x2={p} y2={-26} stroke={INK} strokeWidth={3} /><line x1={p} y1={18} x2={p} y2={26} stroke={INK} strokeWidth={3} /></g>)}
      </g>
      {it.label && <text y={54} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 50, 10)}>{it.label}</text>}
    </g>
  );
};

export const chipRouteEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'tick', db: -19, f: 523.3},
  {t: t + 0.55, kind: 'tick', db: -19, f: 659.3},
  {t: t + 1.1, kind: 'tick', db: -19, f: 784},
  {t: t + 1.7, kind: it.dashed ? 'ping' : 'whoosh', db: -18, f: 392, v: 1},
];
