import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A three-blade wind turbine: tower draws on, the nacelle pops with overshoot, blades spin up; the nacelle opens on
// `openAt` to show a crimson magnet ring (direct-drive generator). Ground at y = 0, about 500 px tall.
// it: label (tag) · openAt (s, magnet ring revealed) · n (turbines in a row, 1-3)
const H = 430;

const One: React.FC<{f: number; t0: number; x: number; s: number; open: number; fg: string}> = ({f, t0, x, s, open, fg}) => {
  const pop = Math.max(0, Math.min(1.15, overshoot(f, t0 + 14)));
  const spin = (f - t0) * 4 * prog(f, t0 + 16, 40) + x;
  return (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <ellipse {...groundShadowProps(70, 9)} fill={INK} />
      <path d={`M -16 0 L -7 ${-H} L 7 ${-H} L 16 0 Z`} fill={KC.cream} stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
      <g transform={`translate(0 ${-H}) scale(${pop})`}>
        <rect x={-30} y={-26} width={92} height={40} rx={10} fill={KC.ash} stroke={INK} strokeWidth={W} />
        {/* the opened nacelle shows the magnet ring */}
        <g opacity={open}>
          <rect x={4} y={-20} width={52} height={28} fill={KC.black3} stroke={INK} strokeWidth={3} />
          <circle cx={30} cy={-6} r={11} fill="none" stroke={KC.crimson} strokeWidth={7} />
        </g>
        <g transform={`translate(-30 -6) rotate(${spin})`}>
          {[0, 120, 240].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M 0 -8 Q 30 -100 6 -190 Q -8 -100 -10 -8 Z" fill={KC.cream} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          ))}
          <circle r={13} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        </g>
      </g>
      <path d={`M -120 0 L 120 0`} stroke={fg} strokeWidth={4} opacity={0.4} />
    </g>
  );
};

export const WindTurbine: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = Math.max(1, Math.min(3, it.n ?? 1));
  const open = it.openAt != null ? prog(f, t0 + sec(it.openAt), 10) : 0;
  const xs = n === 1 ? [0] : n === 2 ? [-150, 150] : [-260, 0, 260];
  return (
    <g transform={`translate(0 ${bob(f, 2, 90)})`}>
      {xs.map((x, i) => <One key={i} f={f} t0={t0 + i * 6} x={x} s={i === Math.floor(n / 2) ? 1 : 0.78} open={open} fg={fg} />)}
      {it.label && <Label text={it.label} x={0} y={60} o={prog(f, t0 + 20, 8)} size={24} />}
    </g>
  );
};

export const turbineEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -19, v: 1},
  {t: t + 0.5, kind: 'tick', db: -21, f: 784},
  ...(it?.openAt != null ? [{t: t + it.openAt, kind: 'ping', db: -17, f: 659.3}] : []),
];
