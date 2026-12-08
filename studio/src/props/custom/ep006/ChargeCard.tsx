import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Steak-house cashier counter with a cash register; a generic charge card slides across it n times, a counter ticks up. Ground at y=0.
// it: n (3) · every (s between swipes, 0.6) · label · stamp · stampAt (s, after the last swipe)
export const ChargeCard: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const n: number = Math.max(1, Math.min(8, it.n ?? 3));
  const every = sec(it.every ?? 0.6);
  const s0 = t0 + 10;
  const k = Math.min(n - 1, Math.max(0, Math.floor((f - s0) / every)));
  const local = (f - s0 - k * every) / every;
  const cardX = f < s0 ? -260 : -260 + Math.min(1, Math.max(0, local * 1.5)) * 520;
  const swipes = f < s0 ? 0 : Math.min(n, Math.floor((f - s0 - every * 0.66) / every) + 1);
  return (
    <g>
      <ellipse {...groundShadowProps(290, 13)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -40})`} opacity={prog(f, t0, 4)}>
        {/* sign */}
        <g transform={`translate(-150 ${-400 + bob(f, 2, 80)})`}>
          <line x1={-50} y1={-60} x2={-50} y2={-30} stroke={INK} strokeWidth={3} />
          <line x1={50} y1={-60} x2={50} y2={-30} stroke={INK} strokeWidth={3} />
          <rect x={-110} y={-30} width={220} height={50} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W} />
          <text y={5} textAnchor="middle" fontFamily={KF.display} fontSize={34} letterSpacing={4} fill={KC.cream}>STEAK HOUSE</text>
        </g>
        {/* register */}
        <g transform="translate(150 -170)">
          <path d="M-90 0 L-70 -110 L70 -110 L90 0 Z" fill={INK} opacity={0.3} transform="translate(7 7)" />
          <path d="M-90 0 L-70 -110 L70 -110 L90 0 Z" fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 16)} />
          <rect x={-50} y={-150} width={100} height={40} fill={KC.cream3} stroke={INK} strokeWidth={4} />
          <text y={-122} textAnchor="middle" fontFamily={KF.mono} fontSize={20} fill={INK}>{swipes > 0 ? 'PAID' : '- - -'}</text>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
            <rect key={`${r}${c}`} x={-52 + c * 27} y={-92 + r * 26} width={20} height={16} fill={KC.cream2} stroke={INK} strokeWidth={2} />
          )))}
        </g>
        {/* counter */}
        <rect x={-300 + 8} y={-170 + 8} width={600} height={170} fill={INK} opacity={0.3} />
        <rect x={-300} y={-170} width={600} height={170} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
        <rect x={-316} y={-186} width={632} height={22} fill={KC.cream3} stroke={INK} strokeWidth={W} />
        {[-200, -60, 80, 220].map((x) => <line key={x} x1={x} y1={-150} x2={x} y2={-20} stroke={INK} strokeWidth={3} opacity={0.5} />)}
        {/* card, flat on the counter top */}
        {f >= s0 - 4 && (
          <g transform={`translate(${cardX} -205)`}>
            <rect x={-56} y={-26} width={112} height={44} rx={6} fill={INK} opacity={0.3} transform="translate(5 5)" />
            <rect x={-56} y={-26} width={112} height={44} rx={6} fill={KC.cream} stroke={INK} strokeWidth={4} />
            <rect x={-56} y={-14} width={112} height={10} fill={KC.crimson} />
            <text x={-46} y={12} fontFamily={KF.head} fontWeight={700} fontSize={14} letterSpacing={2} fill={INK}>CARD</text>
          </g>
        )}
      </g>
      {swipes > 0 && (
        <g transform={`scale(${1 + 0.15 * (1 - Math.min(1, prog(f, s0 + (swipes - 1) * every + every * 0.66, 6)))})`}>
          <Label text={`${swipes} SWIPE${swipes === 1 ? '' : 'S'}`} x={0} y={-290} red size={26} />
        </g>
      )}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? (0.33 + (n - 1) * (it.every ?? 0.6) + 0.8))} text={it.stamp} y={-90} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const chargeCardEvents: CustomProp['events'] = (t, it) => {
  const nv = Math.max(1, Math.min(8, it?.n ?? 3));
  const n = Math.min(4, nv);
  const every = it?.every ?? 0.6;
  const s0 = t + 0.33;
  return [
    ...Array.from({length: n}).map((_, i) => ({t: s0 + i * every + every * 0.66, kind: i === n - 1 ? 'ping' : 'tick', db: i === n - 1 ? -18 : -20, f: 880 + i * 110})),
    ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.33 + (nv - 1) * every + 0.8), kind: 'stamp', db: -10}] : []),
  ];
};
