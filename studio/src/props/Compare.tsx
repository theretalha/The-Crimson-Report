import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {C as KC, F as KF} from '../kit/theme';

// SPLIT DATA COMPARISON (DIRECTOR-NOTES 30 + 44): two side-by-side panels, big numerals, bars that grow with overshoot.
// Compose item: {p: 'compare', x, y, at, then?, vals: [a, b], nums: ['8 t', '14 t'], labels: ['LYNAS · 3 MONTHS', 'CHINA → JAPAN · 1 MONTH'], hot?: 0 | 1}
// Drawn around its own origin: baseline at y = 0, about 760 px wide, bars up to 330 px tall (numerals above them).
// `hot` = the side shown in crimson (default 1, the right side); the other side is slate. `then` = the word the right side lands on.
const FPS = 30;
const W = 300, GAP = 160, HMAX = 330;

// count-up that keeps the label's own prefix/suffix and decimals: '−58%', '$4,100', '16×', '<$60'
const countUp = (s: string, p: number) => {
  const m = s.match(/(\d[\d,]*\.?\d*)/);
  if (!m) return s;
  const n = parseFloat(m[1].replace(/,/g, ''));
  const dec = (m[1].split('.')[1] ?? '').length;
  const v = (n * p).toFixed(dec);
  const out = m[1].includes(',') ? Number(v).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : v;
  return s.replace(m[1], out);
};

export const Compare: React.FC<{f: number; t0: number; t1: number; fg: string; vals: number[]; nums: string[]; labels: string[]; hot?: number}> = ({f, t0, t1, fg, vals, nums, labels, hot = 1}) => {
  const max = Math.max(...vals.map(Math.abs), 1e-6);
  const side = (i: number) => {
    const start = i === 0 ? t0 : t1;
    const grow = spring({frame: f - start, fps: FPS, config: {damping: 11, stiffness: 120, mass: 0.8}}); // overshoot
    const count = interpolate(f, [start, start + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
    const edge = interpolate(f, [start, start + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); // draw-on outline
    const h = Math.max(14, (Math.abs(vals[i]) / max) * HMAX) * grow;
    const x = i === 0 ? -GAP / 2 - W : GAP / 2;
    const red = i === hot;
    const idle = f > start + 30 ? Math.sin((f - start) / 22 + i) * 2 : 0; // a held chart is never frozen
    return (
      <g key={i} opacity={f >= start ? 1 : 0}>
        <rect x={x + 12} y={-h + 12} width={W} height={h} fill={KC.black} opacity={0.35} />
        <rect x={x} y={-h - idle} width={W} height={h + idle} fill={red ? KC.crimson : KC.black3} />
        <rect x={x} y={-h - idle} width={W} height={h + idle} fill="none" stroke={fg} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - edge} />
        {!red && [0.25, 0.5, 0.75].map((k) => <line key={k} x1={x + 18} x2={x + W - 18} y1={-h * k - idle} y2={-h * k - idle} stroke={KC.ash} strokeWidth={2} opacity={0.35} />)}
        <text x={x + W / 2} y={-h - idle - 34} textAnchor="middle" fontFamily={KF.display} fontSize={red ? 124 : 104} fill={red ? KC.crimson : fg}>{countUp(nums[i] ?? '', count)}</text>
        <text x={x + W / 2} y={58} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={2} fill={fg}>{labels[i] ?? ''}</text>
      </g>
    );
  };
  const vs = interpolate(f, [t1 - 4, t1 + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <g>
      <line x1={-GAP / 2 - W - 30} x2={GAP / 2 + W + 30} y1={0} y2={0} stroke={fg} strokeWidth={6} strokeLinecap="round" />
      {side(0)}
      {side(1)}
      <g opacity={vs} transform="translate(0 -60)">
        <circle r={40} fill={KC.black} stroke={fg} strokeWidth={4} />
        <text y={12} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={32} fill={KC.cream}>VS</text>
      </g>
    </g>
  );
};
