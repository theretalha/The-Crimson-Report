import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// A lunch table for two (plates, steak, glasses) under a hovering auction gavel; the bid climbs, the gavel slams, SOLD. Ground at y=0.
// it: value (millions, 19) · prefix ('$') · suffix ('M') · decimals (0) · slamAt (s, 1.2) · label · stamp · stampAt (s, slamAt + 0.4)
export const LunchAuction: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const sa = t0 + sec(it.slamAt ?? 1.2);
  const value: number = it.value ?? 19;
  const climb = prog(f, t0 + 6, Math.max(6, sa - t0 - 8));
  const shown = (value * climb).toFixed(it.decimals ?? 0);
  const fall = prog(f, sa - 5, 5);
  const hit = f >= sa ? Math.min(1, overshoot(f, sa)) : 0;
  const gy = f < sa ? -340 + bob(f, 8, 30) + fall * 90 : -250 - (1 - hit) * 14;
  const rot = f < sa ? 28 + Math.sin(f / 8) * 6 - fall * 28 : 0;
  const shake = f >= sa && f < sa + 6 ? Math.sin((f - sa) * 3) * 4 : 0;
  return (
    <g>
      <ellipse {...groundShadowProps(260, 12)} fill={INK} />
      <g transform={`translate(${shake} ${(1 - Math.min(1, pop)) * -40})`} opacity={prog(f, t0, 4)}>
        {/* table */}
        <rect x={-14} y={-160} width={28} height={160} fill={KC.black3} stroke={INK} strokeWidth={W} />
        <rect x={-110} y={-14} width={220} height={14} fill={KC.black3} stroke={INK} strokeWidth={W} />
        <path d="M-250 -170 L250 -170 L230 -200 L-230 -200 Z" fill={INK} opacity={0.3} transform="translate(8 8)" />
        <path d="M-250 -170 L250 -170 L230 -200 L-230 -200 Z" fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
        <rect x={-250} y={-170} width={500} height={24} fill={KC.cream2} stroke={INK} strokeWidth={W} />
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 110} -192)`}>
            <ellipse cx={0} cy={0} rx={62} ry={14} fill={KC.cream3} stroke={INK} strokeWidth={4} />
            <path d="M-30 -4 Q-34 -22 -6 -22 Q26 -24 30 -8 Q20 2 -30 -4 Z" fill={KC.crimsonDeep} stroke={INK} strokeWidth={3} />
            <g transform={`translate(${s * 84} 0)`}>
              <path d="M-12 -60 L12 -60 L8 -24 L-8 -24 Z" fill="none" stroke={INK} strokeWidth={3} />
              <path d="M-10 -46 L10 -46 L8 -24 L-8 -24 Z" fill={KC.crimson} opacity={0.8} />
              <line x1={0} y1={-24} x2={0} y2={-4} stroke={INK} strokeWidth={3} />
              <line x1={-10} y1={-2} x2={10} y2={-2} stroke={INK} strokeWidth={3} />
            </g>
          </g>
        ))}
        {/* sound block + gavel */}
        <ellipse cx={0} cy={-206} rx={40} ry={10} fill={KC.black3} stroke={INK} strokeWidth={4} />
        <g transform={`translate(40 ${gy}) rotate(${rot})`}>
          <rect x={-6} y={-6} width={130} height={14} fill={INK} opacity={0.3} transform="translate(6 6)" />
          <rect x={-2} y={-6} width={130} height={14} rx={6} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} />
          <rect x={-72} y={-28} width={74} height={58} rx={8} fill={KC.crimson} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 6, 14)} />
          <line x1={-58} y1={-28} x2={-58} y2={30} stroke={INK} strokeWidth={3} />
          <line x1={-12} y1={-28} x2={-12} y2={30} stroke={INK} strokeWidth={3} />
        </g>
        {f >= sa && f < sa + 8 && [0, 1, 2, 3, 4, 5].map((k) => {
          const a = (k / 6) * Math.PI - Math.PI;
          const r1 = 60 + (f - sa) * 6;
          return <line key={k} x1={Math.cos(a) * r1 * 0.6} y1={-210 + Math.sin(a) * r1 * 0.6} x2={Math.cos(a) * r1} y2={-210 + Math.sin(a) * r1} stroke={KC.crimson} strokeWidth={5} />;
        })}
      </g>
      {/* bid counter */}
      <g transform={`translate(-170 ${-420 + bob(f, 2, 60)})`} opacity={prog(f, t0 + 4, 6)}>
        <rect x={-96} y={-38} width={200} height={70} fill={INK} opacity={0.3} transform="translate(6 6)" />
        <rect x={-100} y={-42} width={200} height={70} fill={KC.black3} stroke={INK} strokeWidth={W} />
        <text x={0} y={10} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={40} fill={KC.cream}>{`${it.prefix ?? '$'}${shown}${it.suffix ?? 'M'}`}</text>
        <text x={0} y={-50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={18} letterSpacing={3} fill={KC.crimson}>WINNING BID</text>
      </g>
      {f >= sa && (
        <g transform={`translate(170 -420) rotate(-6) scale(${1 + 0.4 * (1 - hit)})`} opacity={prog(f, sa, 3)}>
          <rect x={-92} y={-42} width={184} height={72} fill={KC.crimson} stroke={INK} strokeWidth={W} />
          <text y={18} textAnchor="middle" fontFamily={KF.stamp} fontSize={50} letterSpacing={4} fill={KC.cream}>SOLD</text>
        </g>
      )}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? (it.slamAt ?? 1.2) + 0.4)} text={it.stamp} y={-90} size={32} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const lunchAuctionEvents: CustomProp['events'] = (t, it) => {
  const sa = t + (it?.slamAt ?? 1.2);
  return [
    {t, kind: 'whoosh', db: -20},
    {t: t + 0.5, kind: 'tick', db: -22, f: 1046},
    {t: sa, kind: 'slam', db: -10},
    ...(it?.stamp ? [{t: t + (it.stampAt ?? (it?.slamAt ?? 1.2) + 0.4), kind: 'stamp', db: -10}] : []),
  ];
};
