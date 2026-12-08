import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Semiconductor cleanroom fab building with rooftop air ducts and glowing lithography bay. Ground at y=0.
// it: halted (crimson stopped bay) · stamp · label
export const ChipFab: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 2.5, 80);
  const w = 360;
  const h = 220;
  return (
    <g>
      <ellipse {...groundShadowProps(220, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* 3D shadow and side wall */}
        <rect x={-w / 2 + 12} y={-h + 12} width={w} height={h} fill={INK} opacity={0.28} />
        <path d={`M ${w / 2} ${-h} L ${w / 2 + 36} ${-h - 22} L ${w / 2 + 36} -22 L ${w / 2} 0 Z`} fill={KC.ash} stroke={INK} strokeWidth={W} opacity={fill} />
        <path d={`M ${-w / 2} ${-h} L ${-w / 2 + 36} ${-h - 22} L ${w / 2 + 36} ${-h - 22} L ${w / 2} ${-h} Z`} fill={KC.cream3} stroke={INK} strokeWidth={W} opacity={fill} />
        {/* rooftop HEPA ducts */}
        {[-120, -20, 80].map((dx, i) => (
          <rect key={i} x={dx} y={-h - 46} width={54} height={46} fill={KC.cream2} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 10 + i * 3, 6)} />
        ))}
        {/* main cleanroom front */}
        <rect x={-w / 2} y={-h} width={w} height={h} fill={KC.cream} opacity={fill} />
        <path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 L ${-w / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
        {/* yellow/crimson lithography cleanroom window */}
        <rect x={-145} y={-178} width={290} height={96} fill={it.halted ? KC.crimsonDeep : '#E6B84C'} stroke={INK} strokeWidth={4} opacity={fill * (0.85 + 0.1 * Math.sin(f / 6))} />
        {[-80, 0, 80].map((mx, k) => (
          <rect key={k} x={mx - 22} y={-158} width={44} height={60} fill={KC.black3} stroke={INK} strokeWidth={3} opacity={fill} />
        ))}
        {/* cleanroom airlock gate */}
        <rect x={-48} y={-68} width={96} height={68} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={fill} />
        <text x={0} y={-28} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={14} fill={KC.cream}>CLEANROOM</text>
        {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.8)} text={it.stamp} x={0} y={-120} size={36} />}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const chipFabEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.25, kind: 'tick', db: -19, f: 659.3},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.8), kind: 'stamp', db: -9}] : []),
];
