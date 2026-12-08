import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Treasury auction bid slips dropping and stacking; the top slip takes the stamp. Ground at y=0.
// it: n (6) · stamp · stampAt (s, 1.8) · label · amounts (string[] written on the slips, optional)
const SW = 300, SH = 170;
export const BidSlips: CustomProp['Comp'] = ({f, t0, it}) => {
  const n: number = Math.max(1, Math.min(12, it.n ?? 6));
  const step = Math.max(3, Math.round(sec(1.5) / n));
  const amounts: string[] = it.amounts ?? ['$1,000,000,000', '$750,000,000', '$2,300,000,000', '$500,000,000', '$1,250,000,000', '$900,000,000'];
  const y0 = bob(f, 2, 80);
  const topY = -(n - 1) * 16 - SH;
  return (
    <g>
      <ellipse {...groundShadowProps(190, 12)} fill={INK} />
      {Array.from({length: n}).map((_, i) => {
        const a = t0 + i * step;
        if (f < a - 1) return null;
        const p = Math.min(1.08, overshoot(f, a));
        const r = ((i * 37) % 9) - 4;
        const dx = ((i * 53) % 31) - 15;
        const yy = -i * 16 - SH - (1 - Math.min(1, p)) * 160 + (i === n - 1 ? y0 : 0);
        return (
          <g key={i} transform={`translate(${dx} ${yy}) rotate(${r * (2 - p)})`} opacity={prog(f, a, 3)}>
            <rect x={-SW / 2 + 7} y={7} width={SW} height={SH} fill={INK} opacity={0.3} />
            <rect x={-SW / 2} y={0} width={SW} height={SH} fill={i % 2 ? KC.cream : KC.cream2} stroke={INK} strokeWidth={W} {...drawOn(f, a, 10)} />
            <rect x={-SW / 2} y={0} width={SW} height={36} fill={KC.black3} />
            <text x={-SW / 2 + 14} y={27} fontFamily={KF.display} fontSize={30} letterSpacing={3} fill={KC.cream}>BID</text>
            <text x={SW / 2 - 14} y={25} textAnchor="end" fontFamily={KF.mono} fontSize={14} fill={KC.cream3}>U.S. TREASURY</text>
            <text x={-SW / 2 + 16} y={78} fontFamily={KF.mono} fontSize={20} fill={INK}>{amounts[i % amounts.length]}</text>
            {[100, 126, 152].map((ly) => <line key={ly} x1={-SW / 2 + 16} y1={ly} x2={SW / 2 - 16} y2={ly} stroke={KC.ash} strokeWidth={2.5} />)}
          </g>
        );
      })}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.8)} text={it.stamp} y={topY + SH / 2 + 10} size={30} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 10, 8)} />}
    </g>
  );
};

export const bidSlipsEvents: CustomProp['events'] = (t, it) => {
  const n = Math.max(1, Math.min(12, it?.n ?? 6));
  const step = Math.max(3, Math.round(45 / n)) / 30;
  return [
    {t, kind: 'paper', db: -18},
    {t: t + step * Math.floor(n / 2), kind: 'paper', db: -20},
    {t: t + step * (n - 1), kind: 'tick', db: -22, f: 988},
    ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.8), kind: 'stamp', db: -10}] : []),
  ];
};
