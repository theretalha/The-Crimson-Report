import React from 'react';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from './parts';

// A supply chain that adds layers one by one: MAKER -> CUSTOMER -> SUBSIDIARY -> DISTRIBUTOR -> CLOUD -> "?" (the last box fades out of focus).
// `it.upTo` (1..6) limits how many boxes show.
const NAMES = ['MAKER', 'CUSTOMER', 'SUBSIDIARY', 'DISTRIBUTOR', 'CLOUD', '?'];
export const SupplyChain: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = Math.min(6, it.upTo ?? 6);
  const step = 150;
  const x0 = -((n - 1) * step) / 2;
  return (
    <g>
      <ellipse {...groundShadowProps(Math.max(200, n * 90), 10)} fill={INK} />
      {NAMES.slice(0, n).map((name, i) => {
        const t = t0 + (it.times ? it.times[i] ?? i * 14 : i * 14);
        const s = Math.min(1.12, overshoot(f, t));
        const last = i === 5;
        const x = x0 + i * step;
        return (
          <g key={i}>
            {i > 0 && <path d={`M ${x - step + 54} -50 L ${x - 54} -50`} stroke={fg} strokeWidth={5} markerEnd="" {...drawOn(f, t - 6, 10)} />}
            <g transform={`translate(${x} 0) scale(${s})`} opacity={last ? 0.55 * Math.min(1, s) : Math.min(1, s)} style={last ? {filter: 'blur(2px)'} : undefined}>
              <rect x={-60} y={-100} width={120} height={100} fill={last ? KC.cream : KC.cream3} stroke={INK} strokeWidth={SW} strokeDasharray={last ? '12 8' : undefined} />
              <rect x={-60} y={-100} width={120} height={22} fill={i === 0 ? KC.crimson : KC.black3} stroke={INK} strokeWidth={SW} />
              {last ? <text y={-26} textAnchor="middle" fontFamily={KF.display} fontSize={72} fill={KC.crimson}>?</text> : <text y={-40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={16} letterSpacing={1} fill={INK}>{name}</text>}
            </g>
          </g>
        );
      })}
      {it.label && <text y={48} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={fg} opacity={prog(f, t0 + n * 14, 10)}>{it.label}</text>}
    </g>
  );
};

export const supplyChainEvents: CustomProp['events'] = (t, it) => Array.from({length: Math.min(6, it.upTo ?? 6)}, (_, i) => ({t: t + i * 0.47, kind: i === 5 ? 'ping' : 'tick', db: -19, f: 440 * Math.pow(1.122, i)}));
