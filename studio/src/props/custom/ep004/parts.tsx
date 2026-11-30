import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {overshoot, prog} from '../kit';

// Shared bits for the EP 004 custom props (labels, question mark, hovering rubber stamp). Flat linocut: black, crimson, cream.
export const INK = KC.black;
export const W = 5;
export const sec = (s: number) => Math.round(s * 30);

/** small label plate (cream, or crimson when red) with a print shadow */
export const Label: React.FC<{text: string; x?: number; y?: number; o?: number; red?: boolean; size?: number; r?: number}> = ({text, x = 0, y = 30, o = 1, red, size = 22, r = 0}) => {
  const w = text.length * size * 0.6 + 34, h = size * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w} height={h} fill={INK} opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={red ? KC.crimson : KC.cream} stroke={INK} strokeWidth={4} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={size} letterSpacing={2} fill={red ? KC.cream : INK}>{text}</text>
    </g>
  );
};

/** red question mark that pops with overshoot and then pulses */
export const QMark: React.FC<{f: number; a: number; x?: number; y?: number; size?: number}> = ({f, a, x = 0, y = 0, size = 150}) => {
  const s = Math.min(1.15, overshoot(f, a)) * (1 + 0.04 * Math.sin((f - a) / 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`} opacity={prog(f, a, 4)}>
      <text x={6} y={size * 0.36 + 6} textAnchor="middle" fontFamily={KF.display} fontSize={size} fill={INK} opacity={0.35}>?</text>
      <text y={size * 0.36} textAnchor="middle" fontFamily={KF.display} fontSize={size} fill={KC.crimson} stroke={INK} strokeWidth={3}>?</text>
    </g>
  );
};

/** rubber stamp: hovers (bobbing, never lands) or slams down at frame `land` and leaves its print */
export const StampPrint: React.FC<{f: number; land: number; text: string; hover?: boolean; x?: number; y?: number; r?: number; size?: number}> = ({f, land, text, hover, x = 0, y = 0, r = -8, size = 40}) => {
  const w = text.length * size * 0.72 + 40, h = size * 1.7;
  if (hover || f < land) {
    const lift = hover ? 70 + Math.sin(f / 9) * 14 : 70 * (1 - prog(f, land - 8, 8));
    return (
      <g transform={`translate(${x} ${y - lift})`} opacity={prog(f, land - 20, 6)}>
        <ellipse cx={0} cy={lift} rx={70} ry={10} fill={INK} opacity={0.15} />
        <rect x={-64} y={-26} width={128} height={26} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W} />
        <rect x={-14} y={-84} width={28} height={58} fill={KC.black3} stroke={INK} strokeWidth={W} />
        <circle cx={0} cy={-96} r={22} fill={KC.crimson} stroke={INK} strokeWidth={W} />
      </g>
    );
  }
  const s = 1 + 0.5 * (1 - Math.min(1, overshoot(f, land)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={prog(f, land, 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={KC.crimson} strokeWidth={7} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} fill="none" stroke={KC.crimson} strokeWidth={3} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={KF.stamp} fontSize={size} letterSpacing={2} fill={KC.crimson}>{text}</text>
    </g>
  );
};
