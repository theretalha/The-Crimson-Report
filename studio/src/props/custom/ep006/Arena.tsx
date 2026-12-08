import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Arena bowl from the front (curved tiers), a stage with a long table and two microphones. Ground at y=0.
// it: mode ('fill'|'alone') · count (number, shown as 'N SHAREHOLDERS') · darkAt (s, 1.0) · label · stamp · stampAt
const TIERS = [{ry: 70, rx: 290, n: 22}, {ry: 120, rx: 270, n: 20}, {ry: 170, rx: 250, n: 18}, {ry: 220, rx: 230, n: 16}];
const BASE = -150;

const Mic: React.FC<{x: number; dark: boolean}> = ({x, dark}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-20} y={-52} width={40} height={52} fill={dark ? KC.black3 : KC.crimsonDeep} stroke={INK} strokeWidth={4} />
    <line x1={10} y1={-60} x2={10} y2={-104} stroke={dark ? KC.ash : INK} strokeWidth={4} />
    <rect x={2} y={-122} width={16} height={22} rx={8} fill={dark ? KC.ash : KC.black3} stroke={INK} strokeWidth={3} />
  </g>
);

export const Arena: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const alone = it.mode === 'alone';
  const fillP = alone ? 1 : prog(f, t0 + 8, sec(2));
  const dark = alone ? prog(f, t0 + sec(it.darkAt ?? 1.0), 12) : 0;
  const count: number | undefined = it.count;
  const all = TIERS.reduce((s, t) => s + t.n, 0);
  let idx = 0;
  return (
    <g>
      <ellipse {...groundShadowProps(300, 13)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -40}) scale(${0.92 + 0.08 * pop})`} opacity={prog(f, t0, 4)}>
        <path d={`M-310 ${BASE} Q-300 ${BASE - 300} 0 ${BASE - 300} Q300 ${BASE - 300} 310 ${BASE} Z`} fill={INK} opacity={0.3} transform="translate(9 9)" />
        <path d={`M-310 ${BASE} Q-300 ${BASE - 300} 0 ${BASE - 300} Q300 ${BASE - 300} 310 ${BASE} Z`} fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 20)} />
        {TIERS.map((tr, r) => (
          <g key={r}>
            <path d={`M${-tr.rx - 20} ${BASE - tr.ry + 60} Q0 ${BASE - tr.ry - 10} ${tr.rx + 20} ${BASE - tr.ry + 60}`} fill="none" stroke={KC.ash} strokeWidth={3} {...drawOn(f, t0 + 4 + r * 3, 14)} />
            {Array.from({length: tr.n}).map((_, c) => {
              const k = idx++;
              const order = ((k * 37) % all) / all;
              if (order > fillP) return null;
              const u = (c + 0.5) / tr.n * 2 - 1;
              const x = u * tr.rx;
              const y = BASE - tr.ry + 50 - (1 - u * u) * 35 + bob(f, 1.2, 40, k * 7);
              return <circle key={c} cx={x} cy={y} r={7} fill={k % 5 === 0 ? KC.crimson : KC.cream3} opacity={1 - dark * 0.55} />;
            })}
          </g>
        ))}
        {/* stage + long table */}
        <rect x={-320} y={BASE} width={640} height={-BASE} fill={KC.cream3} stroke={INK} strokeWidth={W} />
        {/* chairs behind the table */}
        <rect x={-110} y={-150} width={60} height={46} fill={dark > 0.5 ? KC.black3 : KC.crimsonDeep} stroke={INK} strokeWidth={4} opacity={1 - dark * 0.4} />
        <rect x={50} y={-150} width={60} height={46} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} />
        <rect x={-200 + 7} y={-96} width={400} height={40} fill={INK} opacity={0.3} />
        <rect x={-200} y={-104} width={400} height={36} fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 8, 14)} />
        <line x1={-180} y1={-68} x2={-180} y2={0} stroke={INK} strokeWidth={W} />
        <line x1={180} y1={-68} x2={180} y2={0} stroke={INK} strokeWidth={W} />
        <g transform="translate(0 -104)">
          <Mic x={-80} dark={dark > 0.5} />
          <Mic x={80} dark={false} />
        </g>
        {alone && dark > 0 && (
          <path d="M60 -330 L130 -330 L170 -104 L20 -104 Z" fill={KC.cream} opacity={0.22 * dark + Math.sin(f / 14) * 0.03} />
        )}
      </g>
      {count !== undefined && (
        <text x={0} y={-470} textAnchor="middle" fontFamily={KF.display} fontSize={54} letterSpacing={3} fill={KC.crimson} opacity={prog(f, t0 + 8, 8)}>
          {`${Math.round(count * fillP).toLocaleString('en-US')} SHAREHOLDERS`}
        </text>
      )}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.2)} text={it.stamp} y={-300} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const arenaEvents: CustomProp['events'] = (t, it) => {
  const alone = it?.mode === 'alone';
  return [
    {t, kind: 'whoosh', db: -20},
    alone ? {t: t + (it?.darkAt ?? 1.0), kind: 'impact', db: -16} : {t: t + 1.2, kind: 'keys', db: -22},
    ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.2), kind: 'stamp', db: -10}] : []),
  ];
};
