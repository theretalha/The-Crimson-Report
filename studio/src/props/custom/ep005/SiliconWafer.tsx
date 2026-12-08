import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Spinning silicon wafer with etched die grid and pulsing UV exposure spot. Ground at y=0.
// it: halted (yield drops / red dead dies) · stamp · label
export const SiliconWafer: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 3, 72);
  const rot = (f - t0) * 0.45;
  const R = 148;
  const grid = [-105, -70, -35, 0, 35, 70, 105];
  const sweep = Math.sin((f - t0) / 10) * 80;
  return (
    <g>
      <ellipse {...groundShadowProps(170, 12)} fill={INK} />
      <g transform={`translate(0 ${-160 + (1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        <circle cx={8} cy={10} r={R} fill={INK} opacity={0.28} />
        <circle cx={0} cy={0} r={R} fill={KC.black3} opacity={fill} />
        <circle cx={0} cy={0} r={R} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
        <g transform={`rotate(${rot})`} opacity={fill}>
          {grid.map((g, i) => {
            const h = Math.sqrt(Math.max(0, R * R - g * g)) - 10;
            return (
              <g key={i}>
                <line x1={g} y1={-h} x2={g} y2={h} stroke={KC.cream3} strokeWidth={2.5} opacity={0.5} />
                <line x1={-h} y1={g} x2={h} y2={g} stroke={KC.cream3} strokeWidth={2.5} opacity={0.5} />
              </g>
            );
          })}
          {it.halted && [-52, 18, -18].map((dx, k) => (
            <rect key={k} x={dx} y={(k - 1) * 35} width={35} height={35} fill={KC.crimson} opacity={0.85} />
          ))}
        </g>
        {!it.halted && (
          <g transform={`translate(${sweep} ${Math.cos((f - t0) / 13) * 55})`}>
            <circle cx={0} cy={0} r={24} fill={KC.crimson} opacity={0.45} />
            <circle cx={0} cy={0} r={8} fill={KC.cream} />
          </g>
        )}
        {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.8)} text={it.stamp} x={0} y={0} size={38} />}
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const waferEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -18},
  {t: t + 0.35, kind: 'tick', db: -20, f: 1046},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.8), kind: 'stamp', db: -10}] : []),
];
