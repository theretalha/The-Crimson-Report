import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A graphics card (two spinning fans, ports, gold pins). `it.mode === 'cluster'` draws a grid of small cards (a GPU cluster) instead.
const Card: React.FC<{f: number; t0: number; k?: number}> = ({f, t0, k = 0}) => {
  const spin = (f - t0) * (k % 2 ? 9 : 7);
  return (
    <g>
      <rect x={-200} y={-120} width={400} height={110} rx={10} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
      <rect x={-200} y={-30} width={400} height={20} fill={KC.crimsonDeep} opacity={prog(f, t0 + 14, 8)} />
      {[-95, 95].map((x, i) => (
        <g key={i} transform={`translate(${x} -66)`} opacity={prog(f, t0 + 10 + i * 4, 8)}>
          <circle r={44} fill={KC.cream3} stroke={INK} strokeWidth={4} />
          <g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 14 -22 6 -38 Q -10 -26 0 0" fill={INK} />)}</g>
          <circle r={7} fill={KC.crimson} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={-150 + i * 21} y={-8} width={10} height={14} fill="#D9A441" stroke={INK} strokeWidth={2} opacity={prog(f, t0 + 18 + i, 6)} />)}
    </g>
  );
};

export const GpuCard: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0 + 8));
  if (it.mode === 'cluster') {
    const cols = 4, rows = 3;
    return (
      <g>
        <ellipse {...groundShadowProps(380, 12)} fill={INK} />
        {Array.from({length: cols * rows}).map((_, i) => {
          const c = i % cols, r = Math.floor(i / cols), s = Math.min(1.08, overshoot(f, t0 + i * 3));
          return <g key={i} transform={`translate(${(c - 1.5) * 190} ${-330 + r * 120 + bob(f, 2, 60, i * 9)}) scale(${0.44 * s})`} opacity={Math.min(1, s)}><Card f={f} t0={t0 + i * 3} k={i} /></g>;
        })}
        {it.label && <text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 40, 10)}>{it.label}</text>}
      </g>
    );
  }
  return (
    <g>
      <ellipse {...groundShadowProps(240, 10)} fill={INK} />
      <g transform={`translate(0 ${-30 + bob(f, 4, 70)}) scale(${0.7 + 0.3 * pop})`}><Card f={f} t0={t0} /></g>
      {it.label && <text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 24, 10)}>{it.label}</text>}
    </g>
  );
};

export const gpuCardEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 1},
  {t: t + 0.5, kind: 'tick', db: -19, f: 784},
  ...(it.mode === 'cluster' ? [{t: t + 0.9, kind: 'ping', db: -17, f: 523.3}] : []),
];
