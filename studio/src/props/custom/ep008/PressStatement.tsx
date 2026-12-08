import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {Bars, INK, KC, KF, Sheet} from './parts';

// A one-page company statement. `it.word` = the stamped word (default NORMAL); `it.strike` = a crossed strip under it (NOT DISCLOSED).
export const PressStatement: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const y = bob(f, 3, 70);
  const stampT = t0 + 26;
  const st = Math.min(1.25, overshoot(f, stampT));
  const strikeP = prog(f, t0 + 54, 14);
  return (
    <g>
      <ellipse {...groundShadowProps(220, 10)} fill={INK} />
      <g transform={`translate(0 ${-250 + y})`}>
        <Sheet f={f} t0={t0} w={400} h={500}>
          <rect x={-170} y={-210} width={120} height={14} fill={INK} opacity={prog(f, t0 + 10, 8)} />
          <Bars f={f} t0={t0 + 12} x={-170} y={-170} w={340} n={9} />
          <path d="M -170 100 H 170" stroke={INK} strokeWidth={4} {...drawOn(f, t0 + 22, 14)} />
          <g transform={`translate(0 150) rotate(-8) scale(${st})`} opacity={Math.min(1, st)}>
            <rect x={-130} y={-40} width={260} height={80} fill="none" stroke={KC.crimson} strokeWidth={8} />
            <text y={20} textAnchor="middle" fontFamily={KF.display} fontSize={64} letterSpacing={6} fill={KC.crimson}>{it.word ?? 'NORMAL'}</text>
          </g>
          {it.strike && (
            <g opacity={strikeP}>
              <rect x={-190} y={188} width={380} height={44} fill={KC.black3} stroke={INK} strokeWidth={4} />
              <text y={220} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={KC.cream}>{it.strike}</text>
              <path d="M -170 170 L 170 170" stroke={KC.crimson} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - strikeP} />
            </g>
          )}
        </Sheet>
      </g>
      {it.label && <text y={36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 20, 10)}>{it.label}</text>}
    </g>
  );
};

export const pressStatementEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.9, kind: 'stamp', db: -9},
  ...(it.strike ? [{t: t + 1.8, kind: 'slam', db: -12}] : []),
];
