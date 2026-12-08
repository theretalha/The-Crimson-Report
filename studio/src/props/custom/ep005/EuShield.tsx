import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W} from './parts';

// European 12-star Blocking Statute / Anti-Coercion shield deflecting U.S. sanction arrow. Ground at y=0.
// it: title · double (twin shields) · label
const SingleShield: React.FC<{f: number; t0: number; title: string; x?: number; crimson?: boolean}> = ({f, t0, title, x = 0, crimson}) => {
  const fill = prog(f, t0 + 8, 10);
  const path = 'M -120 -290 L 120 -290 L 120 -150 Q 120 -40 0 0 Q -120 -40 -120 -150 Z';
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={path} transform="translate(8 10)" fill={INK} opacity={0.28} />
      <path d={path} fill={crimson ? KC.crimson : KC.black3} opacity={fill} />
      <path d={path} fill="none" stroke={KC.cream} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={Math.cos(a) * 62} cy={-165 + Math.sin(a) * 62} r={5} fill="#F2D03B" opacity={prog(f, t0 + 10 + i, 5)} />;
      })}
      <text x={0} y={-160} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={KC.cream} opacity={fill}>{title}</text>
    </g>
  );
};

export const EuShield: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.12, overshoot(f, t0));
  const y = bob(f, 3, 72);
  return (
    <g>
      <ellipse {...groundShadowProps(it.double ? 260 : 150, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {it.double ? (
          <>
            <SingleShield f={f} t0={t0} title="BLOCKING STATUTE" x={-140} />
            <SingleShield f={f} t0={t0 + 6} title="ANTI-COERCION" x={140} crimson />
          </>
        ) : (
          <SingleShield f={f} t0={t0} title={it.title ?? 'EU BLOCKING STATUTE'} />
        )}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const euShieldEvents: CustomProp['events'] = (t) => [
  {t, kind: 'whoosh', db: -20, v: 1},
  {t: t + 0.35, kind: 'slam', db: -11},
];
