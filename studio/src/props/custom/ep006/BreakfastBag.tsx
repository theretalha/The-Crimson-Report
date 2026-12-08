import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Plain paper breakfast bag (no logo) on the edge of a car seat; a wrapper opens to show the order with small price tags. Ground at y=0.
// it: item ('biscuit'|'sausage'|'both') · prices (string[]) · openAt (s, 0.5) · label · stamp · stampAt (s, 1.4)
const Biscuit: React.FC = () => (
  <g>
    <ellipse cx={0} cy={-14} rx={52} ry={18} fill={KC.cream3} stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-30} width={100} height={12} fill={KC.crimsonDeep} stroke={INK} strokeWidth={3} />
    <ellipse cx={0} cy={-34} rx={52} ry={18} fill={KC.cream2} stroke={INK} strokeWidth={4} />
    <path d="M-24 -38 Q0 -46 24 -38" fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
  </g>
);
const Patties: React.FC = () => (
  <g>
    {[-30, 30].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={-12} rx={34} ry={13} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} />
        <path d={`M${x - 16} -14 l8 -3 M${x + 2} -10 l8 -3`} stroke={KC.cream3} strokeWidth={2} />
      </g>
    ))}
  </g>
);

export const BreakfastBag: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const oa = t0 + sec(it.openAt ?? 0.5);
  const open = Math.min(1.06, overshoot(f, oa));
  const kind: string = it.item ?? 'biscuit';
  const items: string[] = kind === 'both' ? ['biscuit', 'sausage'] : [kind];
  const prices: string[] = it.prices ?? [];
  const y = bob(f, 2, 70);
  return (
    <g>
      <ellipse {...groundShadowProps(280, 12)} fill={INK} />
      {/* car seat edge: cushion + backrest */}
      <g opacity={prog(f, t0, 4)}>
        <path d="M-300 -330 Q-300 -360 -270 -360 L-200 -360 Q-170 -360 -175 -330 L-190 -120 L-300 -120 Z" fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
        <path d="M-300 -120 L280 -120 Q300 -120 300 -100 L300 -40 Q300 0 260 0 L-300 0 Z" fill={INK} opacity={0.3} transform="translate(8 8)" />
        <path d="M-300 -120 L280 -120 Q300 -120 300 -100 L300 -40 Q300 0 260 0 L-300 0 Z" fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 3, 18)} />
        {[-180, -40, 100, 240].map((x) => <line key={x} x1={x} y1={-112} x2={x} y2={-8} stroke={KC.ash} strokeWidth={2.5} strokeDasharray="8 8" />)}
      </g>
      {/* bag */}
      <g transform={`translate(-80 ${-120 + (1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0 + 2, 4)}>
        <path d="M-70 0 L-62 -200 L62 -200 L70 0 Z" fill={INK} opacity={0.3} transform="translate(7 7)" />
        <path d="M-70 0 L-62 -200 L62 -200 L70 0 Z" fill={KC.cream3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 16)} />
        <path d="M-62 -200 L-60 -228 L60 -228 L62 -200 Z" fill={KC.cream2} stroke={INK} strokeWidth={W} />
        <path d="M-60 -214 L60 -214" stroke={INK} strokeWidth={2.5} />
        <path d="M-40 -120 L-34 -40 M40 -120 L34 -40" stroke={INK} strokeWidth={2.5} opacity={0.4} />
      </g>
      {/* opened wrapper with the order */}
      <g transform={`translate(110 ${-120 + y * 0.5}) scale(${0.6 + 0.4 * open})`} opacity={prog(f, oa, 4)}>
        <path d="M-150 0 L-120 -26 L120 -26 L150 0 Z" fill={KC.cream} stroke={INK} strokeWidth={W} />
        <path d="M-150 0 L-170 -30 M150 0 L170 -30" stroke={INK} strokeWidth={4} />
        {items.map((name, i) => {
          const x = items.length > 1 ? (i - 0.5) * 140 : 0;
          return (
            <g key={name} transform={`translate(${x} -16)`}>
              {name === 'sausage' ? <Patties /> : <Biscuit />}
              {prices[i] && (
                <g transform={`translate(0 ${-92 + bob(f, 2, 50, i * 20)}) rotate(${i % 2 ? 5 : -5})`} opacity={prog(f, oa + 8 + i * 5, 6)}>
                  <line x1={0} y1={18} x2={0} y2={40} stroke={INK} strokeWidth={2.5} />
                  <rect x={-46} y={-20} width={92} height={38} fill={KC.crimson} stroke={INK} strokeWidth={4} />
                  <text y={8} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={22} fill={KC.cream}>{prices[i]}</text>
                </g>
              )}
            </g>
          );
        })}
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.4)} text={it.stamp} y={-380} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const breakfastBagEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + (it?.openAt ?? 0.5), kind: 'paper', db: -20},
  ...((it?.prices ?? []).length ? [{t: t + (it?.openAt ?? 0.5) + 0.3, kind: 'tick', db: -22, f: 1175}] : []),
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.4), kind: 'stamp', db: -10}] : []),
];
