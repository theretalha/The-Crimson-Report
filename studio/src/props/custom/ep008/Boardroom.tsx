import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A boardroom table with chairs (one stays empty) and a folder that slides across to the empty seat. `it.folder` = false hides the folder.
export const Boardroom: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const seats = [-240, -120, 0, 120, 240];
  const slide = prog(f, t0 + 36, 30);
  return (
    <g>
      <ellipse {...groundShadowProps(330, 12)} fill={INK} />
      <path d="M -300 -80 L 300 -80 L 270 -40 L -270 -40 Z" fill={KC.cream3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 22)} />
      <rect x={-270} y={-40} width={540} height={14} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 12, 8)} />
      <rect x={-200} y={-26} width={14} height={26} fill={INK} /><rect x={186} y={-26} width={14} height={26} fill={INK} />
      {seats.map((x, i) => {
        const s = Math.min(1.1, overshoot(f, t0 + 12 + i * 4));
        const empty = i === 4;
        return (
          <g key={i} transform={`translate(${x} ${-130 + bob(f, 2, 70, i * 11)}) scale(${s})`} opacity={Math.min(1, s)}>
            <rect x={-30} y={-60} width={60} height={64} rx={10} fill={empty ? 'none' : KC.black3} stroke={empty ? fg : INK} strokeWidth={4} strokeDasharray={empty ? '10 8' : undefined} />
            {!empty && <circle cx={0} cy={-80} r={18} fill={KC.cream} stroke={INK} strokeWidth={4} />}
          </g>
        );
      })}
      {it.folder !== false && (
        <g transform={`translate(${-120 + 360 * slide} -92)`} opacity={prog(f, t0 + 34, 6)}>
          <rect x={-34} y={-22} width={68} height={44} fill={KC.crimson} stroke={INK} strokeWidth={4} />
          <rect x={-34} y={-30} width={30} height={10} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        </g>
      )}
      {it.label && <text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 24, 10)}>{it.label}</text>}
    </g>
  );
};

export const boardroomEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -17},
  {t: t + 1.2, kind: 'whoosh', db: -22, v: 1},
  {t: t + 2.2, kind: 'tick', db: -18, f: 523.3},
];
