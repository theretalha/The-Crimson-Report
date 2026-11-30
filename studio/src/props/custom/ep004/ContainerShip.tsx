import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A container ship on the water stacked with boxes. It can sail across (dx), shrink its stack (to, shrinkAt) and show
// the faded outline of a full load behind (ghost).
// it: boxes (default 14) · to (boxes left after shrinking) · shrinkAt (s) · dx (px travelled over the scene) · travel (s) · ghost · crane · label
const HULL = 'M -270 -46 L 250 -46 L 214 0 L -240 0 Z';
const COLS = 7, ROWS = 3;
const BC = [KC.crimson, KC.cream3, KC.black3, KC.crimsonDeep, KC.cream];

export const ContainerShip: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const total = Math.min(COLS * ROWS, it.boxes ?? 14);
  const left = it.to !== undefined ? Math.round(total - (total - it.to) * prog(f, t0 + sec(it.shrinkAt ?? 1.0), 24)) : total;
  const go = prog(f, t0, sec(it.travel ?? 4), (x) => x);
  const dx = (it.dx ?? 0) * (go - 0.5);
  const y = bob(f, 4, 70);
  const pop = Math.min(1.1, overshoot(f, t0 + 6));
  const slot = (i: number) => ({x: -200 + (i % COLS) * 58, y: -46 - 32 - Math.floor(i / COLS) * 32});
  const crane = it.crane ? prog(f, t0 + sec(it.craneAt ?? 1.0), 20) : 0;
  return (
    <g transform={`translate(${dx} 0)`}>
      <ellipse {...groundShadowProps(270, 10)} fill={INK} />
      <g transform={`translate(0 ${y})`}>
        {it.ghost && Array.from({length: COLS * ROWS}).map((_, i) => {
          const s = slot(i);
          return <rect key={`g${i}`} x={s.x} y={s.y} width={54} height={30} fill="none" stroke={KC.cream3} strokeWidth={3} strokeDasharray="6 5" opacity={0.6 * prog(f, t0 + 4, 8)} />;
        })}
        {Array.from({length: total}).map((_, i) => {
          const s = slot(i);
          const a = t0 + 8 + i * 1.5;
          const p = Math.min(1.15, overshoot(f, a));
          const gone = i >= left;
          const lifted = it.crane && i === total - 1 ? crane * -90 : 0;
          return (
            <g key={i} transform={`translate(${s.x + 27} ${s.y + 30 + lifted}) scale(${Math.max(0, p)})`} opacity={gone ? 0 : prog(f, a, 3)}>
              <rect x={-27} y={-30} width={54} height={30} fill={BC[(i * 3) % BC.length]} stroke={INK} strokeWidth={3} />
              <line x1={-14} y1={-26} x2={-14} y2={-4} stroke={INK} strokeWidth={2} opacity={0.6} /><line x1={0} y1={-26} x2={0} y2={-4} stroke={INK} strokeWidth={2} opacity={0.6} /><line x1={14} y1={-26} x2={14} y2={-4} stroke={INK} strokeWidth={2} opacity={0.6} />
            </g>
          );
        })}
        {it.crane && <g opacity={prog(f, t0 + 10, 6)}><line x1={180} y1={-46} x2={180} y2={-260} stroke={fg} strokeWidth={6} /><line x1={120} y1={-260} x2={200} y2={-260} stroke={fg} strokeWidth={6} /><line x1={150} y1={-260} x2={150} y2={-200 - crane * 0} stroke={fg} strokeWidth={2} /></g>}
        <path d={HULL} transform="translate(8 8)" fill={INK} opacity={0.25} />
        <path d={HULL} fill={KC.black3} opacity={prog(f, t0 + 10, 8)} />
        <path d={HULL} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
        <path d="M -266 -46 L 248 -46" stroke={KC.crimson} strokeWidth={8} opacity={prog(f, t0 + 10, 8)} />
        <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -30})`} opacity={Math.min(1, pop)}>
          <rect x={200} y={-140} width={46} height={94} fill={KC.cream} stroke={INK} strokeWidth={W} />
          {[0, 1].map((k) => <rect key={k} x={208} y={-128 + k * 22} width={30} height={10} fill={INK} />)}
        </g>
        {it.label && <Label text={it.label} y={44} o={prog(f, t0 + 18, 8)} size={20} />}
      </g>
      <path d="M -320 8 Q -290 -2 -260 8 T -200 8 T -140 8 T -80 8 T -20 8 T 40 8 T 100 8 T 160 8 T 220 8 T 280 8 T 340 8" fill="none" stroke={fg} strokeWidth={4} strokeLinecap="round" opacity={0.6} {...drawOn(f, t0 + 4, 20)} />
    </g>
  );
};

export const shipEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -21, v: 2},
  {t: t + 0.35, kind: 'tick', db: -20, f: 523.3},
  {t: t + 0.55, kind: 'tick', db: -20, f: 659.3},
  ...(it?.to !== undefined ? [{t: t + (it.shrinkAt ?? 1.0), kind: 'slam', db: -14}] : []),
];
