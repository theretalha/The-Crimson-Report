import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {Bars, INK, KC, KF, Sheet} from './parts';

// A ledger page titled NO-SELL LIST: rows of companies write on, then one row is stamped and struck off (`it.target`, `it.date`).
export const NoSellList: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const y = bob(f, 3, 70);
  const target = it.target ?? 'MEGASPEED';
  const hit = Math.min(1.2, overshoot(f, t0 + 40));
  const strike = prog(f, t0 + 52, 12);
  return (
    <g>
      <ellipse {...groundShadowProps(220, 10)} fill={INK} />
      <g transform={`translate(0 ${-250 + y})`}>
        <Sheet f={f} t0={t0} w={420} h={500}>
          <text y={-205} textAnchor="middle" fontFamily={KF.display} fontSize={38} letterSpacing={6} fill={INK} opacity={prog(f, t0 + 8, 8)}>NO-SELL LIST</text>
          <path d="M -180 -184 H 180" stroke={INK} strokeWidth={5} {...drawOn(f, t0 + 10, 12)} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} opacity={prog(f, t0 + 14 + i * 4, 8)}>
              <rect x={-180} y={-160 + i * 62} width={360} height={46} fill={i === 2 ? KC.cream3 : 'none'} stroke={INK} strokeWidth={3} />
              {i === 2 ? <text x={-160} y={-128 + i * 62} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={INK}>{target}</text> : <Bars f={f} t0={t0 + 14 + i * 4} x={-160} y={-142 + i * 62} w={200} n={1} />}
            </g>
          ))}
          <g transform={`translate(112 ${-128 + 2 * 62 + 4}) rotate(-8) scale(${hit})`} opacity={Math.min(1, hit)}>
            <rect x={-70} y={-24} width={140} height={48} fill="none" stroke={KC.crimson} strokeWidth={7} />
            <text y={14} textAnchor="middle" fontFamily={KF.display} fontSize={28} letterSpacing={3} fill={KC.crimson}>{it.date ?? 'JUNE 2025'}</text>
          </g>
          <path d="M -180 -97 H 180" stroke={KC.crimson} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - strike} transform="translate(0 62)" />
        </Sheet>
      </g>
      {it.label && <text y={36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 20, 10)}>{it.label}</text>}
    </g>
  );
};

export const noSellListEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -16},
  {t: t + 1.35, kind: 'stamp', db: -9},
  {t: t + 1.75, kind: 'marker', db: -20},
];
