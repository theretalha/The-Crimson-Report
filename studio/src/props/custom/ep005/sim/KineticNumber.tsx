import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import {bob, overshoot, prog, type CustomProp} from '../../kit';

// Kinetic number: a big figure that counts up, slams in with overshoot and sends out a ring (hook and key facts).
// it: value (number) · prefix · suffix · label · sub · decimals · dur (frames of the count)
export const KineticNumber: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const dur = it.dur ?? 28;
  const p = prog(f, t0, dur);
  const v = (it.value ?? 0) * p;
  const pop = Math.min(1.18, overshoot(f, t0));
  const txt = `${it.prefix ?? ''}${it.decimals ? v.toFixed(it.decimals) : Math.round(v).toLocaleString('en-US')}${it.suffix ?? ''}`;
  const ring = prog(f, t0 + 6, 22);
  const size = it.size ?? 330;
  const w = Math.max(520, txt.length * size * 0.46);
  return (
    <g transform={`translate(0 ${bob(f, 4, 80)})`} opacity={prog(f, t0, 4)}>
      <circle r={120 + ring * 520} cy={-size * 0.35} fill="none" stroke={KC.crimson} strokeWidth={8 * (1 - ring)} opacity={1 - ring} />
      <g transform={`scale(${0.55 + 0.45 * Math.min(1, pop)})`}>
        <text textAnchor="middle" fontFamily={KF.display} fontSize={size} fill="#000" opacity={0.5} x={9} y={13}>{txt}</text>
        <text textAnchor="middle" fontFamily={KF.display} fontSize={size} fill={KC.cream} stroke={KC.black} strokeWidth={10} paintOrder="stroke">{txt}</text>
      </g>
      <rect x={-w / 2} y={26} width={w * prog(f, t0 + 10, 14)} height={14} fill={KC.crimson} stroke={KC.black} strokeWidth={4} />
      {it.label && <text y={104} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={50} letterSpacing={9} fill={fg} opacity={prog(f, t0 + 12, 10)} stroke={KC.black} strokeWidth={6} paintOrder="stroke">{it.label}</text>}
      {it.sub && <text y={160} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={26} letterSpacing={3} fill={KC.cream3} opacity={prog(f, t0 + 18, 10)}>{it.sub}</text>}
    </g>
  );
};
export const kineticEvents: CustomProp['events'] = (t) => [
  {t: t + 0.4, kind: 'slam', db: -12},
];
