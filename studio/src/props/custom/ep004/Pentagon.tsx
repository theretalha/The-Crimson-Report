import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, W, sec} from './parts';

// The Pentagon from above (tilted, so it sits on the ground line): five-sided rings drawn on stroke by stroke, a small flag,
// and a rule page that can drop onto it.
// it: page (text on the dropped page, e.g. RULE · 1 JAN 2027) · pageAt (s) · dim (only the outline, faded) · label
const pent = (r: number) => Array.from({length: 5}).map((_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * 0.55).toFixed(1)}`;
}).join(' L ');

export const Pentagon: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const rings = [230, 175, 120, 70];
  const pa = t0 + sec(it.pageAt ?? 0.9);
  const drop = Math.min(1.1, overshoot(f, pa));
  const dim = it.dim ? 0.55 : 1;
  return (
    <g opacity={dim}>
      <ellipse {...groundShadowProps(250, 14)} fill={INK} />
      <g transform="translate(0 -130)">
        <path d={`M ${pent(236)} Z`} transform="translate(10 12)" fill={INK} opacity={0.3} />
        {rings.map((r, i) => (
          <g key={r}>
            <path d={`M ${pent(r)} Z`} fill={i % 2 ? KC.cream3 : KC.cream2} opacity={it.dim ? 0 : prog(f, t0 + 6 + i * 4, 8)} />
            <path d={`M ${pent(r)} Z`} fill="none" stroke={it.dim ? KC.cream3 : INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0 + i * 5, 18)} />
          </g>
        ))}
        <path d={`M ${pent(40)} Z`} fill={KC.crimsonDeep} opacity={it.dim ? 0 : prog(f, t0 + 22, 8)} stroke={INK} strokeWidth={3} />
        <line x1={0} y1={-126} x2={0} y2={-220} stroke={fg} strokeWidth={5} {...drawOn(f, t0 + 18, 8)} />
        <rect x={0} y={-220} width={46} height={28} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 24, 6)} />
        <rect x={0} y={-220} width={46} height={9} fill={KC.crimson} opacity={prog(f, t0 + 24, 6)} />
        {it.label && <text x={0} y={180} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 20, 8)}>{it.label}</text>}
      </g>
      {it.page && (
        <g transform={`translate(150 ${-150 + (1 - Math.min(1, drop)) * -260}) rotate(${8 - 4 * Math.min(1, drop)})`} opacity={prog(f, pa, 3)}>
          <rect x={-100 + 8} y={-130 + 8} width={200} height={260} fill={INK} opacity={0.3} />
          <rect x={-100} y={-130} width={200} height={260} fill={KC.cream} stroke={INK} strokeWidth={W} />
          <rect x={-100} y={-130} width={200} height={44} fill={INK} />
          <text x={0} y={-100} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={KC.cream}>{it.page}</text>
          {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-76} y1={-56 + k * 34} x2={-76 + 152 * prog(f, pa + 6 + k * 3, 8) * (k === 4 ? 0.6 : 1)} y2={-56 + k * 34} stroke={KC.ash} strokeWidth={4} />)}
        </g>
      )}
    </g>
  );
};

export const pentagonEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 1},
  {t: t + 0.2, kind: 'tick', db: -19, f: 659.3},
  {t: t + 0.4, kind: 'tick', db: -19, f: 784},
  ...(it?.page ? [{t: t + (it.pageAt ?? 0.9), kind: 'slam', db: -12}, {t: t + (it.pageAt ?? 0.9) + 0.1, kind: 'paper', db: -18}] : []),
];
