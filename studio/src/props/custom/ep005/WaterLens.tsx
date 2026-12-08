import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W} from './parts';

// 193nm DUV water-immersion lens hovering over pure water above a silicon wafer. Ground at y=0.
// it: multipass (4 shifted mask layers) · gauges (chemicals/yield/wear) · label
export const WaterLens: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 3, 75);
  return (
    <g>
      <ellipse {...groundShadowProps(210, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* optical lens housing */}
        <path d="M -95 -290 L 95 -290 L 62 -175 L -62 -175 Z" fill={KC.cream2} opacity={fill} />
        <path d="M -95 -290 L 95 -290 L 62 -175 L -62 -175 Z" fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 16)} />
        <text x={0} y={-230} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} fill={INK} opacity={fill}>193 NM LENS</text>

        {/* pure water meniscus */}
        <path d="M -86 -175 Q -105 -125 -125 -74 L 125 -74 Q 105 -125 86 -175 Z" fill="#5D9CEC" opacity={0.45 * fill} />
        <path d="M -86 -175 Q -105 -125 -125 -74 L 125 -74 Q 105 -125 86 -175 Z" fill="none" stroke={KC.cream} strokeWidth={4} {...drawOn(f, t0 + 8, 14)} />

        {/* bent refractive rays */}
        {[-36, 0, 36].map((rx, k) => (
          <line key={k} x1={rx} y1={-175} x2={rx * 0.45} y2={-74} stroke={KC.crimson} strokeWidth={5} {...drawOn(f, t0 + 12 + k * 3, 12)} />
        ))}

        {/* wafer base */}
        <rect x={-165} y={-74} width={330} height={24} rx={6} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={fill} />
        <text x={0} y={-56} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={14} fill={KC.cream3} opacity={fill}>PURE WATER IMMERSION</text>

        {it.multipass && (
          <g transform="translate(0 -16)" opacity={prog(f, t0 + 14, 10)}>
            {[0, 1, 2, 3].map((p) => (
              <rect key={p} x={-140 + p * 74} y={-14} width={60} height={14} fill={p % 2 ? KC.crimson : KC.cream} stroke={INK} strokeWidth={3} />
            ))}
          </g>
        )}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const waterLensEvents: CustomProp['events'] = (t) => [
  {t, kind: 'whoosh', db: -21, v: 2},
  {t: t + 0.4, kind: 'tick', db: -19, f: 988},
];
