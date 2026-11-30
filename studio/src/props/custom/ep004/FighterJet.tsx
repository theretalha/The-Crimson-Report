import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A stealth-style fighter jet in side view. Banks in from the left with a contrail; magnet pieces light up inside the fuselage.
// it: label (tag, e.g. F-35) · litAt (s, magnets light up) · dotted (fades to an outline at dottedAt s) · weight (tag text, e.g. 417 KG) · weightAt (s)
const BODY = 'M -260 -10 L -200 -30 L 120 -36 L 200 -24 L 262 -6 L 200 10 L -200 14 Z';
const WING = 'M -60 0 L 70 0 L -20 70 L -110 70 Z';
const TAIL = 'M -250 -14 L -210 -90 L -170 -90 L -180 -20 Z';
const CANOPY = 'M 90 -34 Q 140 -62 190 -26 Z';

export const FighterJet: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const fly = prog(f, t0, 22);
  const bank = (1 - Math.min(1, overshoot(f, t0))) * -14;
  const y = bob(f, 6, 70) - 150;
  const dotted = it.dotted ? prog(f, t0 + sec(it.dottedAt ?? 1.0), 16) : 0;
  const lit = t0 + sec(it.litAt ?? 0.8);
  const mags = [-150, -90, -30, 30, 90];
  const solid = 1 - dotted;
  return (
    <g>
      <ellipse {...groundShadowProps(220, 10)} fill={INK} opacity={0.12} />
      <g transform={`translate(${(1 - fly) * -620} ${y}) rotate(${bank})`}>
        {/* contrail */}
        <path d="M -270 -4 L -900 -4" stroke={fg} strokeWidth={10} strokeLinecap="round" opacity={0.35 * solid} {...drawOn(f, t0 + 4, 20)} />
        <path d={BODY} transform="translate(8 10)" fill={INK} opacity={0.25 * solid} />
        <path d={WING} fill={KC.black3} opacity={solid} stroke={INK} strokeWidth={W} />
        <path d={TAIL} fill={KC.black3} opacity={solid} stroke={INK} strokeWidth={W} />
        <path d={BODY} fill={KC.ash} opacity={solid} />
        <path d={BODY} fill="none" stroke={dotted > 0.5 ? KC.cream3 : INK} strokeWidth={W} strokeLinejoin="round" {...(dotted > 0.5 ? {strokeDasharray: '10 8'} : drawOn(f, t0, 18))} />
        {dotted > 0.5 && <><path d={WING} fill="none" stroke={KC.cream3} strokeWidth={4} strokeDasharray="10 8" /><path d={TAIL} fill="none" stroke={KC.cream3} strokeWidth={4} strokeDasharray="10 8" /></>}
        <path d={CANOPY} fill={KC.cream3} stroke={INK} strokeWidth={4} opacity={solid} />
        <path d="M -200 -2 L 200 -6" stroke={KC.crimson} strokeWidth={4} opacity={0.8 * solid} />
        {mags.map((x, i) => {
          const a = lit + i * 4;
          const s = Math.min(1.25, overshoot(f, a));
          return <rect key={i} x={x - 14} y={-22} width={28} height={20} transform={`translate(${x} -12) scale(${Math.max(0, s)}) translate(${-x} 12)`} fill={KC.crimson} stroke={INK} strokeWidth={3} opacity={prog(f, a, 3) * (0.85 + 0.15 * Math.sin((f + i * 8) / 5))} />;
        })}
        {it.label && <Label text={it.label} x={-160} y={-110} o={prog(f, t0 + 18, 8)} size={24} />}
      </g>
      {it.weight && <Label text={it.weight} x={180} y={-300} red size={34} o={prog(f, t0 + sec(it.weightAt ?? 1.2), 6)} r={-4 + Math.sin(f / 6) * (it.wobble ? 3 : 0)} />}
    </g>
  );
};

export const jetEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -18, v: 2},
  {t: t + (it?.litAt ?? 0.8), kind: 'tick', db: -19, f: 880},
  {t: t + (it?.litAt ?? 0.8) + 0.27, kind: 'tick', db: -19, f: 1046.5},
  ...(it?.weight ? [{t: t + (it.weightAt ?? 1.2), kind: 'ping', db: -16, f: 659.3}] : []),
];
