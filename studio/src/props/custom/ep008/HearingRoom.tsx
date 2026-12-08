import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A flat Senate hearing room: raised dais with name plates, a witness table with one microphone. Drawn around (0,0): the floor is y = 0, about 700 px wide.
export const HearingRoom: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = it.seats ?? 5;
  const pop = Math.min(1.1, overshoot(f, t0 + 14));
  const mic = bob(f, 3, 50);
  return (
    <g>
      <ellipse {...groundShadowProps(340, 12)} fill={INK} />
      {/* dais */}
      <path d="M -330 -150 L 330 -150 L 330 -30 L -330 -30 Z" fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 22)} />
      <rect x={-330} y={-150} width={660} height={16} fill={KC.crimsonDeep} opacity={prog(f, t0 + 14, 8)} />
      {Array.from({length: n}).map((_, i) => {
        const s = Math.min(1.12, overshoot(f, t0 + 16 + i * 3));
        const x = -250 + i * (500 / Math.max(1, n - 1));
        return (
          <g key={i} transform={`translate(${x} -92) scale(${s})`} opacity={Math.min(1, s)}>
            <rect x={-40} y={-18} width={80} height={36} fill={KC.cream} stroke={INK} strokeWidth={4} />
            <rect x={-30} y={-6} width={60} height={6} fill={INK} opacity={0.6} />
            <rect x={-30} y={6} width={40} height={5} fill={INK} opacity={0.4} />
          </g>
        );
      })}
      {/* witness table */}
      <g transform={`translate(0 ${(1 - pop) * 40})`} opacity={Math.min(1, pop)}>
        <rect x={-150} y={-70} width={300} height={22} fill={KC.cream3} stroke={INK} strokeWidth={SW} />
        <rect x={-130} y={-48} width={16} height={48} fill={INK} /><rect x={114} y={-48} width={16} height={48} fill={INK} />
        <g transform={`translate(0 ${mic})`}>
          <line x1={0} y1={-70} x2={0} y2={-108} stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={-116} rx={10} ry={13} fill={fg} stroke={INK} strokeWidth={4} />
        </g>
        <rect x={-62} y={-66} width={64} height={26} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 28, 8)} />
      </g>
      {it.label && <text y={46} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 24, 10)}>{it.label}</text>}
    </g>
  );
};

export const hearingRoomEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -17},
  {t: t + 0.45, kind: 'tick', db: -19, f: 659.3},
  {t: t + 0.9, kind: 'impact', db: -15},
];
