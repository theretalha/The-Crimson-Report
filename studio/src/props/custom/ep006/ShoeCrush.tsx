import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// A leather shoe on a plain shoebox. mode 'crush': a wave of cheap shoes slides in and the box squashes flat. Ground at y=0.
// it: mode ('stand'|'crush') · crushAt (s, 0.8) · text (box end, 'MAINE · USA') · wave ('IMPORTS') · label · stamp · stampAt
const Shoe: React.FC<{s?: number; fill: string; sole: string; d?: object}> = ({s = 1, fill, sole, d}) => (
  <g transform={`scale(${s})`}>
    <path d="M-110 -6 L-110 -70 Q-104 -84 -84 -84 L-40 -84 Q-24 -60 10 -52 L70 -40 Q112 -32 112 -8 L112 -6 Z" fill={INK} opacity={0.3} transform="translate(7 7)" />
    <path d="M-110 -6 L-110 -70 Q-104 -84 -84 -84 L-40 -84 Q-24 -60 10 -52 L70 -40 Q112 -32 112 -8 L112 -6 Z" fill={fill} stroke={INK} strokeWidth={W} strokeLinejoin="round" {...d} />
    <rect x={-112} y={-10} width={226} height={14} fill={sole} stroke={INK} strokeWidth={W} />
    <path d="M-28 -66 L10 -50 M-18 -74 L18 -56" stroke={INK} strokeWidth={3} />
  </g>
);

export const ShoeCrush: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const y = bob(f, 3, 70);
  const crush = it.mode === 'crush';
  const ca = t0 + sec(it.crushAt ?? 0.8);
  const slide = crush ? prog(f, ca - 10, 14) : 0;
  const sq = crush ? prog(f, ca + 4, 6) : 0;
  const boxH = 120 * (1 - 0.82 * sq);
  const tilt = sq * 24;
  const text: string = it.text ?? 'MAINE · USA';
  const wave: string = it.wave ?? 'IMPORTS';
  return (
    <g>
      <ellipse {...groundShadowProps(240, 12)} fill={INK} />
      <g transform={`translate(${-60} ${(1 - Math.min(1, pop)) * -40}) scale(${0.9 + 0.1 * pop})`} opacity={prog(f, t0, 4)}>
        <rect x={-150 + 8} y={-boxH + 8} width={300} height={boxH} fill={INK} opacity={0.3} />
        <rect x={-150} y={-boxH} width={300} height={boxH} fill={KC.cream2} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
        <rect x={-150} y={-boxH} width={300} height={Math.max(6, boxH * 0.22)} fill={KC.cream3} stroke={INK} strokeWidth={W} />
        {sq < 0.6 && <text x={0} y={-boxH * 0.38} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={INK} opacity={1 - sq}>{text}</text>}
        <g transform={`translate(${tilt * 2} ${-boxH + y * (1 - sq) + sq * 10}) rotate(${tilt})`}>
          <Shoe fill={KC.crimsonDeep} sole={KC.black3} d={drawOn(f, t0 + 6, 18)} />
        </g>
      </g>
      {crush && slide > 0 && (
        <g transform={`translate(${520 - slide * 300} 0)`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${(i % 3) * 70 - 40} ${-(Math.floor(i / 3)) * 44 + bob(f, 2, 24, i * 9)})`}>
              <Shoe s={0.42} fill={KC.cream} sole={KC.ash} />
            </g>
          ))}
          <Label text={wave} x={30} y={-140} red size={20} o={prog(f, ca, 6)} />
        </g>
      )}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={-60} y={-200} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const shoeCrushEvents: CustomProp['events'] = (t, it) => {
  const ca = t + (it?.crushAt ?? 0.8);
  return [
    {t, kind: 'paper', db: -18},
    ...(it?.mode === 'crush' ? [{t: ca - 0.3, kind: 'whoosh', db: -20}, {t: ca + 0.15, kind: 'slam', db: -12}] : []),
    ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -10}] : []),
  ];
};
