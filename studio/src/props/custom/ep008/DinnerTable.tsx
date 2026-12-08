import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A round dinner table seen from the front: plates, glasses that clink, name tags. `it.tags` = how many seats carry a tag (default 4).
export const DinnerTable: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const seats = 6;
  const clink = prog(f, t0 + 40, 10);
  return (
    <g>
      <ellipse {...groundShadowProps(300, 14)} fill={INK} />
      <path d="M -260 -60 A 260 60 0 0 0 260 -60 L 240 -50 A 240 44 0 0 1 -240 -50 Z" fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
      <ellipse cx={0} cy={-62} rx={260} ry={54} fill={KC.cream3} stroke={INK} strokeWidth={SW} opacity={prog(f, t0 + 6, 10)} />
      {Array.from({length: seats}).map((_, i) => {
        const a = (i / seats) * Math.PI * 2 + Math.PI / 2;
        const x = Math.cos(a) * 190, y = -62 + Math.sin(a) * 36;
        const s = Math.min(1.1, overshoot(f, t0 + 12 + i * 4));
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, s)}>
            <ellipse rx={30} ry={9} fill={KC.cream} stroke={INK} strokeWidth={3} />
            {i < (it.tags ?? 4) && <g transform="translate(0 -20)"><rect x={-26} y={-9} width={52} height={18} fill={KC.crimson} stroke={INK} strokeWidth={3} /><rect x={-16} y={-2} width={32} height={4} fill={KC.cream} /></g>}
          </g>
        );
      })}
      {/* two glasses that meet in the middle */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * (46 - 34 * clink)} ${-86 + bob(f, 2, 50, d * 10)}) rotate(${d * -8 * clink})`} opacity={prog(f, t0 + 30, 8)}>
          <path d="M -14 -44 L 14 -44 L 8 -8 L -8 -8 Z" fill="none" stroke={fg} strokeWidth={4} />
          <line x1={0} y1={-8} x2={0} y2={10} stroke={fg} strokeWidth={4} /><line x1={-12} y1={10} x2={12} y2={10} stroke={fg} strokeWidth={4} />
        </g>
      ))}
      {it.label && <text y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 24, 10)}>{it.label}</text>}
    </g>
  );
};

export const dinnerTableEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -17},
  {t: t + 1.45, kind: 'ping', db: -17, f: 1318.5},
  {t: t + 1.5, kind: 'tick', db: -19, f: 1568},
];
