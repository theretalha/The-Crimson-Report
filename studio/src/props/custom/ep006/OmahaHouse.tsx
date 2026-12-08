import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Modest 1920s two-storey stucco house: outline draws on, fills, porch light switches on at ~1 s. Ground at y=0.
// it: year ('SINCE 1958', sign stake) · price ('$31,500') · label
const OUT = 'M-150 0 L-150 -300 L-170 -295 L-20 -405 L130 -295 L110 -300 L110 0 Z';
export const OmahaHouse: CustomProp['Comp'] = ({f, t0, it}) => {
  const d = Math.max(0, f - t0);
  const fill = prog(f, t0 + 14, 12);
  const pop = Math.min(1.08, overshoot(f, t0 + 4));
  const flick = d >= sec(1) && d < sec(1) + 4 ? 0.5 : 1;
  const glow = prog(f, t0 + sec(1), 6) * flick;
  return (
    <g transform={`translate(0 ${bob(f, 1.5, 80)})`}>
      <ellipse {...groundShadowProps(300, 12)} fill={INK} />
      <g transform={`scale(${pop})`}>
        {/* tree */}
        <g opacity={prog(f, t0 + 8, 10)}>
          <rect x={-278} y={-150} width={22} height={150} fill={KC.black3} stroke={INK} strokeWidth={4} />
          {[[-267, -230, 70], [-300, -190, 48], [-232, -195, 48]].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx + 8} cy={cy + 8} r={r} fill={INK} opacity={0.22} />
              <circle cx={cx} cy={cy} r={r} fill={i === 0 ? KC.ash : KC.cream3} stroke={INK} strokeWidth={4} />
            </g>
          ))}
        </g>
        {/* chimney + body depth */}
        <rect x={50} y={-410} width={32} height={90} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} opacity={fill} />
        <path d={OUT} fill={INK} opacity={0.22 * fill} transform="translate(10 8)" />
        <path d={OUT} fill={KC.cream2} opacity={fill} />
        <path d="M-170 -295 L-20 -405 L130 -295 Z" fill={KC.crimson} opacity={fill} />
        <path d={OUT} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 24)} />
        <circle cx={-20} cy={-340} r={14} fill={KC.cream} stroke={INK} strokeWidth={4} opacity={fill} />
        {/* windows, door, porch */}
        <g opacity={fill}>
          {[-120, 20].map((x) => <rect key={x} x={x} y={-260} width={50} height={60} fill={KC.cream} stroke={INK} strokeWidth={4} />)}
          <rect x={-130} y={-125} width={60} height={64} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <line x1={-100} y1={-125} x2={-100} y2={-61} stroke={INK} strokeWidth={3} />
          <rect x={-70} y={-175} width={200} height={14} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} />
          <rect x={-60} y={-161} width={170} height={150} fill={KC.black3} />
          <rect x={10} y={-135} width={46} height={124} fill={KC.crimson} stroke={INK} strokeWidth={4} />
          {[-60, 110].map((x) => <rect key={x} x={x - 5} y={-161} width={10} height={150} fill={KC.cream3} stroke={INK} strokeWidth={3} />)}
          <rect x={-80} y={-12} width={200} height={12} fill={KC.ash} stroke={INK} strokeWidth={4} />
        </g>
        {/* porch light */}
        <rect x={78} y={-128} width={12} height={22} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={fill} />
        {[70, 52, 34, 20].map((r, i) => <circle key={r} cx={84} cy={-117} r={r} fill={KC.cream} opacity={[0.1, 0.14, 0.2, 0.3][i] * glow} />)}
        {/* sign stake + price */}
        {it.year && (
          <g opacity={prog(f, t0 + 20, 8)}>
            <rect x={-195} y={-70} width={8} height={70} fill={KC.black3} stroke={INK} strokeWidth={3} />
            <Label text={it.year} x={-191} y={-82} size={16} />
          </g>
        )}
        {it.price && <Label text={it.price} x={20} y={-445} size={24} red r={-3} o={prog(f, t0 + 24, 8)} />}
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const omahaHouseEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -19},
  {t: t + 1, kind: 'tick', db: -17, f: 1180},
];
