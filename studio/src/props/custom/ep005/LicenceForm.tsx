import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Dutch/EU export licence form with typed rows and ink stamp landing. Ground at y=0.
export const LicenceForm: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 2, 85);
  const W0 = 290;
  const H0 = 360;
  const rows: string[] = it.lines ?? ['EXPORTER: ASML', 'SYSTEM: EUV / DUV', 'DEST: CHINA'];
  const land = t0 + sec(it.stampAt ?? 0.8);
  return (
    <g>
      <ellipse {...groundShadowProps(170, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        <rect x={-W0 / 2 + 10} y={-H0 + 10} width={W0} height={H0} fill={INK} opacity={0.28} />
        <rect x={-W0 / 2} y={-H0} width={W0} height={H0} fill={KC.cream} opacity={fill} />
        <path d={`M ${-W0 / 2} ${-H0} L ${W0 / 2} ${-H0} L ${W0 / 2} 0 L ${-W0 / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
        <rect x={-W0 / 2} y={-H0} width={W0} height={54} fill={KC.crimson} stroke={INK} strokeWidth={W} opacity={fill} />
        <text x={0} y={-H0 + 36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={KC.cream} opacity={fill}>
          {it.header ?? 'EXPORT LICENCE'}
        </text>
        {rows.map((r, i) => (
          <g key={i} opacity={prog(f, t0 + 8 + i * 4, 6)}>
            <text x={-W0 / 2 + 22} y={-H0 + 100 + i * 54} fontFamily={KF.mono} fontWeight={700} fontSize={15} fill={INK}>{r}</text>
            <line x1={-W0 / 2 + 22} y1={-H0 + 114 + i * 54} x2={-W0 / 2 + 22 + (W0 - 44) * prog(f, t0 + 10 + i * 4, 8)} y2={-H0 + 114 + i * 54} stroke={KC.ash} strokeWidth={3} />
          </g>
        ))}
        <rect x={W0 / 2 - 135} y={-92} width={115} height={70} fill="none" stroke={KC.ash} strokeWidth={3} strokeDasharray="6 5" opacity={fill} />
        <StampPrint f={f} land={land} text={it.stamp ?? 'BLOCKED'} x={W0 / 2 - 78} y={-57} size={28} />
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const licenceFormEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.35, kind: 'keys', db: -24, count: 4},
  {t: t + (it?.stampAt ?? 0.8), kind: 'stamp', db: -9},
];
