import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// One-page release sliding out of a fax-style tray. Ground at y=0.
// it: highlight (['died','age','cause']) · hlAt (0.5) · blankStamp ('NOT GIVEN') · stampAt (1.8) · label
const ROWS = [
  {k: 'died', y: -318, t: 'WARREN E. BUFFETT DIED PEACEFULLY', w: 296},
  {k: 'age', y: -280, t: 'AGE 96', w: 90},
  {k: 'cause', y: -242, t: 'CAUSE: ________', w: 200},
];
const BARS: [number, number][] = [[-204, 270], [-184, 200], [-154, 260], [-134, 230], [-104, 150], [-84, 250]];
export const PressStatement: CustomProp['Comp'] = ({f, t0, it}) => {
  const hl: string[] = it.highlight ?? [];
  const pop = Math.min(1.1, overshoot(f, t0));
  const lift = (1 - prog(f, t0 + 4, 22)) * 150;
  return (
    <g transform={`translate(0 ${bob(f, 2, 70)}) scale(${pop})`} opacity={prog(f, t0, 4)}>
      <ellipse {...groundShadowProps(210, 12)} fill={INK} />
      <rect x={-196} y={-74} width={392} height={74} fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
      <g transform={`translate(0 ${lift})`}>
        <rect x={-154} y={-394} width={320} height={340} fill={INK} opacity={0.25} />
        <rect x={-160} y={-400} width={320} height={340} fill={KC.cream} stroke={INK} strokeWidth={W} />
        <text x={0} y={-372} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={13} letterSpacing={1.5} fill={INK}>BERKSHIRE HATHAWAY INC. · OMAHA, NE</text>
        <text x={0} y={-354} textAnchor="middle" fontFamily={KF.type} fontSize={13} fill={KC.ash}>DEC 1, 2026</text>
        <line x1={-140} y1={-344} x2={140} y2={-344} stroke={INK} strokeWidth={3} />
        {ROWS.map((r) => {
          const i = hl.indexOf(r.k);
          const p = i < 0 ? 0 : prog(f, t0 + sec((it.hlAt ?? 0.5) + i * 0.6), 10);
          return (
            <g key={r.k}>
              <rect x={-148} y={r.y - 17} width={r.w * p} height={24} fill={KC.crimson} opacity={0.5} />
              <text x={-144} y={r.y} fontFamily={KF.type} fontWeight={700} fontSize={r.k === 'died' ? 15 : 17} fill={INK}>{r.t}</text>
            </g>
          );
        })}
        {BARS.map(([y, w], i) => <rect key={i} x={-144} y={y} width={w} height={14} fill={INK} opacity={prog(f, t0 + 18 + i * 3, 5)} />)}
        {it.blankStamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.8)} text={it.blankStamp} x={90} y={-214} r={-10} size={22} />}
      </g>
      <rect x={-210} y={-58} width={420} height={58} fill={KC.black} stroke={INK} strokeWidth={W} />
      <rect x={-150} y={-40} width={300} height={8} fill={KC.crimson} />
      <circle cx={170} cy={-28} r={7} fill={KC.cream} stroke={INK} strokeWidth={3} />
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const pressStatementEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -18},
  {t: t + 0.3, kind: 'tick', db: -21, f: 900, count: 3},
  ...(it?.highlight?.length ? [{t: t + (it.hlAt ?? 0.5), kind: 'marker', db: -19}] : []),
  ...(it?.blankStamp ? [{t: t + (it.stampAt ?? 1.8), kind: 'stamp', db: -12}] : []),
];
