import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {overshoot, prog} from '../kit';

// Shared linocut primitives for EP 005 custom props (flat black, crimson, cream, ash).
export const INK = KC.black;
export const W = 5;
export const sec = (s: number) => Math.round(s * 30);

export const Label: React.FC<{text: string; x?: number; y?: number; o?: number; red?: boolean; size?: number; r?: number}> = ({text, x = 0, y = 30, o = 1, red, size = 22, r = 0}) => {
  const w = text.length * size * 0.6 + 34;
  const h = size * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w} height={h} fill={INK} opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={red ? KC.crimson : KC.cream} stroke={INK} strokeWidth={4} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={size} letterSpacing={2} fill={red ? KC.cream : INK}>{text}</text>
    </g>
  );
};

export const StampPrint: React.FC<{f: number; land: number; text: string; hover?: boolean; x?: number; y?: number; r?: number; size?: number}> = ({f, land, text, hover, x = 0, y = 0, r = -8, size = 36}) => {
  const w = text.length * size * 0.72 + 40;
  const h = size * 1.7;
  if (hover || f < land) {
    const lift = hover ? 68 + Math.sin(f / 9) * 12 : 68 * (1 - prog(f, land - 8, 8));
    return (
      <g transform={`translate(${x} ${y - lift})`} opacity={prog(f, land - 20, 6)}>
        <ellipse cx={0} cy={lift} rx={64} ry={9} fill={INK} opacity={0.16} />
        <rect x={-60} y={-24} width={120} height={24} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W} />
        <rect x={-13} y={-80} width={26} height={56} fill={KC.black3} stroke={INK} strokeWidth={W} />
        <circle cx={0} cy={-92} r={20} fill={KC.crimson} stroke={INK} strokeWidth={W} />
      </g>
    );
  }
  const s = 1 + 0.45 * (1 - Math.min(1, overshoot(f, land)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={prog(f, land, 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={KC.crimson} strokeWidth={7} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} fill="none" stroke={KC.crimson} strokeWidth={3} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={KF.stamp} fontSize={size} letterSpacing={2} fill={KC.crimson}>{text}</text>
    </g>
  );
};
