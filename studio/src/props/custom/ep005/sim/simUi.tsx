import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';

// Shared screen-space furniture for the EP 005 simulations: the instrument window, HUD pills, label plates, gauges.
export const INK = KC.black, CREAM = KC.cream, RED = KC.crimson, ASH = KC.ash, YEL = '#F2D03B', ICE = '#8CC4FF';
export const WIN = {x: 80, y: 246, w: 1760, h: 744};
export const WC = {x: WIN.x + WIN.w / 2, y: WIN.y + WIN.h / 2};

/** the clipped instrument window with corner brackets and HUD pills; children are drawn in stage coordinates inside it */
export const Window: React.FC<{id: string; T: number; hud: string; right?: string; bg?: string; children: React.ReactNode}> = ({id, T, hud, right, bg = '#0B0C10', children}) => (
  <g>
    <defs><clipPath id={id}><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={18} /></clipPath></defs>
    <rect x={WIN.x - 8} y={WIN.y - 8} width={WIN.w + 16} height={WIN.h + 16} rx={24} fill={INK} opacity={0.5} />
    <g clipPath={`url(#${id})`}>
      <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={bg} />
      {children}
      <g fontFamily={KF.mono} fontSize={17} fontWeight={700} letterSpacing={3} fill={CREAM}>
        <rect x={WIN.x + 14} y={WIN.y + 14} width={hud.length * 11.6 + 112} height={42} rx={21} fill={INK} opacity={0.8} />
        <circle cx={WIN.x + 40} cy={WIN.y + 35} r={7} fill={RED} opacity={0.6 + 0.4 * Math.sin(T * 6)} />
        <text x={WIN.x + 60} y={WIN.y + 41}>{hud}</text>
        {right && <g><rect x={WIN.x + WIN.w - (right.length * 11.6 + 50)} y={WIN.y + 14} width={right.length * 11.6 + 36} height={42} rx={21} fill={INK} opacity={0.8} /><text x={WIN.x + WIN.w - 28} y={WIN.y + 41} textAnchor="end">{right}</text></g>}
      </g>
    </g>
    <g fill="none" stroke={CREAM} strokeWidth={3} opacity={0.65}>
      {[[WIN.x, WIN.y, 1, 1], [WIN.x + WIN.w, WIN.y, -1, 1], [WIN.x, WIN.y + WIN.h, 1, -1], [WIN.x + WIN.w, WIN.y + WIN.h, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M ${x} ${y + b * 40} V ${y} H ${x + a * 40}`} />)}
    </g>
  </g>
);

/** cream label plate with a crimson tab (same look as the callouts of the EUV sim) */
export const Plate: React.FC<{x: number; y: number; title: string; sub?: string; o?: number; s?: number; w?: number; red?: boolean}> = ({x, y, title, sub, o = 1, s = 1, w, red}) => {
  const ww = w ?? Math.max(240, title.length * 17 + 54, (sub?.length ?? 0) * 9.2 + 58);
  const h = sub ? 82 : 54;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={7} y={7} width={ww} height={h} fill={INK} opacity={0.4} />
      <rect width={ww} height={h} fill={red ? RED : CREAM} stroke={INK} strokeWidth={4} />
      <rect width={10} height={h} fill={red ? INK : RED} />
      <text x={26} y={sub ? 36 : 36} fontFamily={KF.head} fontWeight={700} fontSize={27} letterSpacing={2} fill={red ? CREAM : INK}>{title}</text>
      {sub && <text x={26} y={66} fontFamily={KF.mono} fontWeight={700} fontSize={14} letterSpacing={1} fill={red ? CREAM : KC.crimsonDeep}>{sub}</text>}
    </g>
  );
};

/** a vertical meter that fills (or drains) with a label above and a value text below */
export const Meter: React.FC<{x: number; y: number; h?: number; v: number; label: string; text: string; color?: string; o?: number}> = ({x, y, h = 270, v, label, text, color = RED, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-70} y={-70} width={140} height={h + 150} fill={INK} opacity={0.62} />
    <text x={0} y={-30} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={CREAM}>{label}</text>
    <rect x={-28} y={0} width={56} height={h} fill="#1B1C22" stroke={CREAM} strokeWidth={3} />
    <rect x={-28} y={h * (1 - v)} width={56} height={h * v} fill={color} />
    {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-28} x2={-10} y1={h * k} y2={h * k} stroke={CREAM} strokeWidth={2} opacity={0.5} />)}
    <text x={0} y={h + 48} textAnchor="middle" fontFamily={KF.display} fontSize={50} fill={color === RED ? CREAM : color}>{text}</text>
  </g>
);
