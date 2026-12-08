import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {drawOn, prog} from '../kit';

// Shared drawing pieces for the EP 008 custom props (flat linocut look: thick ink strokes, cream paper, crimson accent, no gradients).
export const INK = KC.black;
export const SW = 5;

/** A sheet of paper with a drop shadow; the outline draws on, the fill follows. Drawn around (0,0). */
export const Sheet: React.FC<{f: number; t0: number; w: number; h: number; fill?: string; rot?: number; children?: React.ReactNode}> = ({f, t0, w, h, fill = KC.cream, rot = 0, children}) => {
  const d = `M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`;
  return (
    <g transform={`rotate(${rot})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill={INK} opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fill} opacity={prog(f, t0 + 8, 10)} />
      <path d={d} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
      {children}
    </g>
  );
};

/** grey text-line bars inside a sheet, they write on one by one */
export const Bars: React.FC<{f: number; t0: number; x: number; y: number; w: number; n: number; gap?: number; color?: string}> = ({f, t0, x, y, w, n, gap = 22, color = INK}) => (
  <g>
    {Array.from({length: n}).map((_, i) => <rect key={i} x={x} y={y + i * gap} width={w * (i % 3 === 2 ? 0.62 : 1) * prog(f, t0 + i * 3, 10)} height={8} fill={color} opacity={0.55} />)}
  </g>
);

/** a flat label plate (cream box, ink text) */
export const Plate: React.FC<{x: number; y: number; text: string; f: number; t0: number; color?: string; fg?: string; size?: number}> = ({x, y, text, f, t0, color = KC.cream, fg = INK, size = 22}) => {
  const w = text.length * (size * 0.62) + 34;
  return (
    <g transform={`translate(${x} ${y})`} opacity={prog(f, t0, 8)}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.8} fill={color} stroke={INK} strokeWidth={4} />
      <text y={size * 0.34} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={size} letterSpacing={3} fill={fg}>{text}</text>
    </g>
  );
};

export {KC, KF};
