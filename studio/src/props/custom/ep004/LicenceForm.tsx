import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// An export licence form: lines type on, a rubber stamp hovers over it (never lands) or lands a status.
// it: header (default EXPORT LICENCE) · stamp (APPROVED / WAITING / SLOWER / TEMPORARY ...) · hover (stamp hovers, does not land) · stampAt (s)
//     n (a stack of n forms) · band (diagonal band text, e.g. PAUSED) · bandAt (s) · lines (typed rows) · label
export const LicenceForm: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = Math.min(8, it.n ?? 1);
  const p = Math.min(1.1, overshoot(f, t0));
  const W0 = 300, H0 = 390;
  const rows: string[] = it.lines ?? ['EXPORTER', 'MATERIAL', 'END USER', 'QUANTITY'];
  const land = t0 + sec(it.stampAt ?? 0.9);
  const bandP = it.band ? prog(f, t0 + sec(it.bandAt ?? 0.8), 10) : 0;
  const y = bob(f, 2, 90);
  return (
    <g>
      <ellipse {...groundShadowProps(190, 12)} fill={INK} />
      {Array.from({length: n - 1}).map((_, k) => (
        <rect key={k} x={-W0 / 2 + (n - 1 - k) * 10} y={-H0 - (n - 1 - k) * 12} width={W0} height={H0} fill={KC.cream2} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + k * 3, 6)} />
      ))}
      <g transform={`translate(0 ${(1 - Math.min(1, p)) * -60 + y}) rotate(${(1 - Math.min(1, p)) * -5})`} opacity={prog(f, t0, 4)}>
        <rect x={-W0 / 2 + 10} y={-H0 + 12} width={W0} height={H0} fill={INK} opacity={0.28} />
        <rect x={-W0 / 2} y={-H0} width={W0} height={H0} fill={KC.cream} />
        <path d={`M ${-W0 / 2} ${-H0} L ${W0 / 2} ${-H0} L ${W0 / 2} 0 L ${-W0 / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 14)} />
        <rect x={-W0 / 2} y={-H0} width={W0} height={58} fill={KC.crimson} stroke={INK} strokeWidth={W} opacity={prog(f, t0 + 6, 6)} />
        <text x={0} y={-H0 + 38} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={it.header && it.header.length > 18 ? 19 : 24} letterSpacing={2} fill={KC.cream} opacity={prog(f, t0 + 8, 6)}>{it.header ?? 'EXPORT LICENCE'}</text>
        {rows.map((r, i) => {
          const a = t0 + 10 + i * 5;
          return (
            <g key={i} opacity={prog(f, a, 3)}>
              <text x={-W0 / 2 + 22} y={-H0 + 100 + i * 52} fontFamily={KF.mono} fontWeight={700} fontSize={15} fill={INK}>{r}</text>
              <line x1={-W0 / 2 + 22} y1={-H0 + 114 + i * 52} x2={-W0 / 2 + 22 + (W0 - 44) * prog(f, a, 10)} y2={-H0 + 114 + i * 52} stroke={KC.ash} strokeWidth={3} />
            </g>
          );
        })}
        <rect x={W0 / 2 - 140} y={-96} width={118} height={74} fill="none" stroke={KC.ash} strokeWidth={3} strokeDasharray="6 5" opacity={prog(f, t0 + 20, 6)} />
        {it.stamp && <StampPrint f={f} land={land} hover={it.hover} text={it.stamp} x={W0 / 2 - 81} y={-59} size={it.stamp.length > 8 ? 24 : 30} />}
        {!it.stamp && it.hover && <StampPrint f={f} land={land} hover text="" x={W0 / 2 - 81} y={-59} />}
        {bandP > 0 && (
          <g transform={`rotate(-24) scale(${0.6 + 0.4 * bandP}, 1)`} opacity={bandP}>
            <rect x={-W0 * 0.72} y={-H0 / 2 - 30} width={W0 * 1.44} height={62} fill={INK} stroke={KC.cream} strokeWidth={3} />
            <text x={0} y={-H0 / 2 + 14} textAnchor="middle" fontFamily={KF.stamp} fontSize={40} letterSpacing={6} fill={KC.cream}>{it.band}</text>
          </g>
        )}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 18, 8)} />}
    </g>
  );
};

export const formEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.35, kind: 'keys', db: -24, count: 5},
  ...(it?.stamp && !it.hover ? [{t: t + (it.stampAt ?? 0.9), kind: 'stamp', db: -8}] : [{t: t + 0.9, kind: 'tick', db: -20, f: 392}]),
  ...(it?.band ? [{t: t + (it.bandAt ?? 0.8), kind: 'slam', db: -13}] : []),
];
