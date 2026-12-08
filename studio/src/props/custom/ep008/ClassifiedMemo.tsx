import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {Bars, INK, KC, KF, Sheet} from './parts';

// A classified memo: a CLASSIFIED band, redaction bars that slam over the lines, a highlighter sweep. `it.band` = band text.
export const ClassifiedMemo: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const y = bob(f, 3, 70);
  const rows = [0, 1, 2, 3, 4];
  const hl = prog(f, t0 + 58, 16);
  return (
    <g>
      <ellipse {...groundShadowProps(210, 10)} fill={INK} />
      <g transform={`translate(0 ${-250 + y}) rotate(-2)`}>
        <Sheet f={f} t0={t0} w={400} h={500}>
          <rect x={-200} y={-226} width={400} height={44} fill={KC.crimson} stroke={INK} strokeWidth={5} opacity={prog(f, t0 + 8, 8)} />
          <text y={-194} textAnchor="middle" fontFamily={KF.display} fontSize={34} letterSpacing={8} fill={KC.cream} opacity={prog(f, t0 + 10, 8)}>{it.band ?? 'CLASSIFIED'}</text>
          <Bars f={f} t0={t0 + 14} x={-170} y={-150} w={340} n={11} gap={24} />
          {rows.map((i) => {
            const s = Math.min(1, overshoot(f, t0 + 30 + i * 5));
            return <rect key={i} x={-170} y={-152 + i * 48} width={(i % 2 ? 230 : 300) * s} height={22} fill={INK} stroke={INK} strokeWidth={2} />;
          })}
          <rect x={-170} y={-8} width={340 * hl} height={26} fill="#FFD84A" opacity={0.55} />
          <path d="M -170 220 H 170" stroke={INK} strokeWidth={4} {...drawOn(f, t0 + 24, 14)} />
        </Sheet>
      </g>
      {it.label && <text y={36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 20, 10)}>{it.label}</text>}
    </g>
  );
};

export const classifiedMemoEvents: CustomProp['events'] = (t) => [
  {t, kind: 'paper', db: -16},
  {t: t + 1.0, kind: 'slam', db: -13},
  {t: t + 1.35, kind: 'slam', db: -15},
  {t: t + 2.0, kind: 'marker', db: -21},
];
