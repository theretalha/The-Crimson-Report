import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Congressional MATCH Act bill clipped to an NDAA defense budget binder. Ground at y=0.
// it: header · sub · stamp · strip (bill pulled out) · fdpr · label
export const BillNdaa: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 2.5, 85);
  const pullY = it.strip ? -110 * prog(f, t0 + 12, 16) : 0;
  const W0 = 280;
  const H0 = 340;
  return (
    <g>
      <ellipse {...groundShadowProps(190, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -55 + y})`} opacity={prog(f, t0, 4)}>
        {/* NDAA defense binder behind */}
        <rect x={-W0 / 2 - 22} y={-H0 - 20} width={W0 + 44} height={H0 + 20} rx={6} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={fill} />
        <rect x={-W0 / 2 - 22} y={-H0 - 20} width={34} height={H0 + 20} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W} opacity={fill} />
        {/* MATCH Act bill sheet */}
        <g transform={`translate(0 ${pullY})`}>
          <rect x={-W0 / 2 + 8} y={-H0 + 10} width={W0} height={H0} fill={INK} opacity={0.28} />
          <rect x={-W0 / 2} y={-H0} width={W0} height={H0} fill={KC.cream} opacity={fill} />
          <path d={`M ${-W0 / 2} ${-H0} L ${W0 / 2} ${-H0} L ${W0 / 2} 0 L ${-W0 / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
          <rect x={-W0 / 2} y={-H0} width={W0} height={56} fill={KC.crimson} stroke={INK} strokeWidth={W} opacity={fill} />
          <text x={0} y={-H0 + 36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={KC.cream} opacity={fill}>
            {it.header ?? 'MATCH ACT'}
          </text>
          <text x={0} y={-H0 + 86} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={15} fill={KC.crimsonDeep} opacity={fill}>
            {it.sub ?? 'H.R. 8170 · S. 4281'}
          </text>
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={-W0 / 2 + 24} y1={-H0 + 116 + k * 34} x2={-W0 / 2 + 24 + (W0 - 48) * prog(f, t0 + 10 + k * 3, 10) * (k === 3 ? 0.65 : 1)} y2={-H0 + 116 + k * 34} stroke={KC.ash} strokeWidth={5} />
          ))}
          {it.fdpr && (
            <rect x={-W0 / 2 + 18} y={-H0 + 140} width={W0 - 36} height={36} fill="#F2D03B" opacity={0.85 * prog(f, t0 + 14, 8)} />
          )}
          {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.85)} text={it.stamp} x={0} y={-76} size={32} />}
        </g>
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const billNdaaEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -14},
  {t: t + 0.35, kind: 'keys', db: -24, count: 4},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.85), kind: 'stamp', db: -9}] : [{t: t + 0.7, kind: 'slam', db: -14}]),
];
