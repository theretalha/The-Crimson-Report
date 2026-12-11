import React from 'react';
import {INK} from './Person';
import {F} from '../kit/theme';

// Reusable sets for acted scenes (DIRECTOR-NOTES 76): flat 2D rooms with one warm lamp, the four mood colours as the base light,
// a vignette. World coordinates are 1920 x 1080; a shot moves a camera over them.

export const NAVY = {wall: '#18263D', wallD: '#121D30', panel: '#1E2E48', sky: '#0C1526', skyLow: '#16243E', desk: '#6B4A2E', deskD: '#4A321F', deskEdge: '#80593A'};

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Shanghai at night, drawn (Oriental Pearl-style tower with two spheres, a tall twisted tower, blocks with lit windows).
export const Skyline: React.FC<{w: number; h: number; f: number}> = ({w, h, f}) => {
  const blocks = Array.from({length: 14}, (_, i) => ({x: i * (w / 13) - 20 + rnd(i) * 30, bw: 70 + rnd(i + 9) * 70, bh: 120 + rnd(i + 3) * 210}));
  return (
    <g>
      <rect width={w} height={h} fill={NAVY.sky} />
      <rect y={h * 0.55} width={w} height={h * 0.45} fill={NAVY.skyLow} />
      <circle cx={w * 0.16} cy={h * 0.2} r={34} fill="#F2E9C9" opacity={0.9} />
      {Array.from({length: 26}).map((_, i) => <circle key={i} cx={rnd(i + 40) * w} cy={rnd(i + 80) * h * 0.45} r={1.6 + rnd(i) * 1.4} fill="#E9E4D6" opacity={0.25 + 0.5 * Math.abs(Math.sin((f + i * 13) / 40))} />)}
      {/* the twisted tall tower */}
      <path d={`M ${w * 0.72} ${h} L ${w * 0.725} ${h * 0.18} Q ${w * 0.75} ${h * 0.1} ${w * 0.775} ${h * 0.16} L ${w * 0.79} ${h} Z`} fill="#22344F" stroke={INK} strokeWidth={4} />
      {/* the sphere tower */}
      <g fill="#253A58" stroke={INK} strokeWidth={4}>
        <rect x={w * 0.42 - 6} y={h * 0.08} width={12} height={h * 0.92} />
        <rect x={w * 0.42 - 30} y={h * 0.55} width={14} height={h * 0.45} transform={`rotate(-8 ${w * 0.42} ${h})`} />
        <rect x={w * 0.42 + 16} y={h * 0.55} width={14} height={h * 0.45} transform={`rotate(8 ${w * 0.42} ${h})`} />
        <circle cx={w * 0.42} cy={h * 0.62} r={46} fill="#B0283A" />
        <circle cx={w * 0.42} cy={h * 0.3} r={30} fill="#B0283A" />
        <circle cx={w * 0.42} cy={h * 0.17} r={10} fill="#B0283A" />
      </g>
      {blocks.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={h - b.bh} width={b.bw} height={b.bh} fill={i % 2 ? '#1A2A44' : '#203150'} stroke={INK} strokeWidth={4} />
          {Array.from({length: Math.floor(b.bh / 34) * 3}).map((_, k) => {
            const on = rnd(i * 50 + k) > 0.55;
            if (!on) return null;
            return <rect key={k} x={b.x + 12 + (k % 3) * (b.bw / 3.2)} y={h - b.bh + 16 + Math.floor(k / 3) * 34} width={12} height={14} fill="#F2C76B" opacity={0.55 + 0.35 * rnd(k + i)} />;
          })}
        </g>
      ))}
    </g>
  );
};

export const WallClock: React.FC<{x: number; y: number; r: number; f: number; spin?: number}> = ({x, y, r, f, spin = 0}) => {
  const mh = (f * spin * 6) % 360, hh = (f * spin * 0.5 + 300) % 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 10} fill="#2A2420" stroke={INK} strokeWidth={6} />
      <circle r={r} fill="#F1EBDD" stroke={INK} strokeWidth={5} />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-r * 0.82} x2={0} y2={-r * 0.95} stroke={INK} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hh})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${mh + 60})`} />
      <circle r={7} fill="#C4151C" stroke={INK} strokeWidth={3} />
    </g>
  );
};

export const DeskLamp: React.FC<{x: number; y: number; on?: number}> = ({x, y, on = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={70} ry={16} fill="#2B2B30" stroke={INK} strokeWidth={6} />
    <path d="M 0 -6 L 40 -230 L 150 -300" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 0 -6 L 40 -230 L 150 -300" fill="none" stroke="#3A5A46" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={40} cy={-230} r={13} fill="#3A5A46" stroke={INK} strokeWidth={5} />
    <g transform="translate(150 -300) rotate(28)">
      <path d="M -70 40 L -40 -40 L 40 -40 L 70 40 Z" fill="#2F6B4A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={0} cy={40} rx={70} ry={12} fill={on > 0.5 ? '#FFE2A0' : '#555'} stroke={INK} strokeWidth={5} />
    </g>
  </g>
);

// A warm light cone from the lamp shade down to the desk, and a soft glow (the one place this style uses soft light).
export const LampLight: React.FC<{x: number; y: number; to: [number, number]; w: number; on?: number}> = ({x, y, to, w, on = 1}) => (
  <g opacity={on} style={{mixBlendMode: 'screen'}}>
    <defs>
      <radialGradient id="lampglow"><stop offset="0" stopColor="#FFD890" stopOpacity={0.55} /><stop offset="1" stopColor="#FFD890" stopOpacity={0} /></radialGradient>
      <linearGradient id="lampcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFDFA0" stopOpacity={0.34} /><stop offset="1" stopColor="#FFDFA0" stopOpacity={0.06} /></linearGradient>
    </defs>
    <path d={`M ${x - 40} ${y} L ${x + 40} ${y} L ${to[0] + w / 2} ${to[1]} L ${to[0] - w / 2} ${to[1]} Z`} fill="url(#lampcone)" />
    <ellipse cx={to[0]} cy={to[1]} rx={w * 0.62} ry={56} fill="url(#lampglow)" />
    <circle cx={x} cy={y} r={120} fill="url(#lampglow)" />
  </g>
);

export const PaperStack: React.FC<{x: number; y: number; n: number; f: number; slide?: number; label?: string; note?: string}> = ({x, y, n, f, slide = 0, label, note}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={150} ry={14} fill="#000" opacity={0.25} />
    {Array.from({length: Math.floor(n)}).map((_, i) => {
      const top = i > n - 6;
      const off = top ? slide * (i - (n - 6)) * 34 : 0;
      const wob = Math.sin((f + i * 7) / 9) * (top ? 1.4 : 0.4) + (rnd(i) - 0.5) * 10;
      return (
        <g key={i} transform={`translate(${wob + off} ${-i * 9 + (top ? slide * slide * (i - (n - 6)) * 20 : 0)}) rotate(${(rnd(i + 5) - 0.5) * 4 + (top ? slide * 14 : 0)})`}>
          <rect x={-130} y={-9} width={260} height={10} fill={i % 2 ? '#F1ECE0' : '#E4DDCC'} stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    {label && <g transform={`translate(0 ${-Math.floor(n) * 4.5})`}><rect x={-96} y={-22} width={192} height={44} fill="#F4F1EA" stroke={INK} strokeWidth={4} /><text x={0} y={11} textAnchor="middle" fontFamily={F.mono} fontSize={26} fill={INK}>{label}</text></g>}
    {note && <g transform={`translate(${110 + slide * 40} ${-Math.floor(n) * 4.5 - 40}) rotate(${8 + slide * 20})`}><rect x={-62} y={-30} width={124} height={60} fill="#F2D03B" stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily={F.hand} fontSize={30} fill={INK}>{note}</text></g>}
  </g>
);

export const Mug: React.FC<{x: number; y: number; text?: string}> = ({x, y, text}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 40 -70 Q 78 -66 72 -38 Q 66 -16 40 -20" fill="none" stroke={INK} strokeWidth={12} />
    <path d="M 40 -70 Q 78 -66 72 -38 Q 66 -16 40 -20" fill="none" stroke="#C4151C" strokeWidth={5} />
    <rect x={-42} y={-90} width={84} height={90} rx={10} fill="#C4151C" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-90} rx={42} ry={10} fill="#3B2416" stroke={INK} strokeWidth={5} />
    {text && <text x={0} y={-36} textAnchor="middle" fontFamily={F.head} fontSize={22} fill="#F4F1EA">{text}</text>}
  </g>
);

// Laptop seen from the back (the lid faces the camera), with screen light spilling up.
export const LaptopBack: React.FC<{x: number; y: number; glow: number; stickers?: [string, string][]}> = ({x, y, glow, stickers = []}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -230 0 L 230 0 L 250 14 L -250 14 Z" fill="#9AA3AE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -210 0 L -190 -270 L 190 -270 L 210 0 Z" fill="#BCC4CE" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -170 -250 L 170 -250" stroke="#E4E9EF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    <circle cx={0} cy={-140} r={20} fill="#AEB6C0" stroke={INK} strokeWidth={4} />
    {stickers.map(([t, bg], i) => (
      <g key={t} transform={`translate(${i % 2 ? 95 : -95} ${i < 2 ? -205 : -75}) rotate(${i % 2 ? 7 : -6})`}>
        <rect x={-78} y={-28} width={156} height={56} rx={10} fill={bg} stroke={INK} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={F.head} fontSize={30} fill="#F4F1EA" letterSpacing={1}>{t}</text>
      </g>
    ))}
    <ellipse cx={0} cy={-290} rx={230} ry={50} fill="#7FE0A8" opacity={0.10 + glow * 0.08} />
  </g>
);

export const Vignette: React.FC<{k?: number}> = ({k = 0.75}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <defs><radialGradient id="vig" cx="50%" cy="48%" r="70%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={k} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#vig)" />
  </svg>
);

// The full room: wall panels, a window over the city, the clock, the desk. Children are drawn between the wall and the desk front
// (the person sits behind the desk), `front` on top of the desk.
export const OfficeNight: React.FC<{f: number; children?: React.ReactNode; front?: React.ReactNode; clockSpin?: number; note?: string[]}> = ({f, children, front, clockSpin = 0.02, note}) => (
  <g>
    <rect width={1920} height={1080} fill={NAVY.wall} />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 230 - 40} y={0} width={8} height={760} fill={NAVY.wallD} />)}
    <g transform="translate(1060 110)">
      <rect x={-18} y={-18} width={776} height={556} fill="#0B1220" stroke={INK} strokeWidth={8} />
      <svg x={0} y={0} width={740} height={520}><Skyline w={740} h={520} f={f} /></svg>
      <rect x={0} y={0} width={740} height={520} fill="none" stroke="#2C3E5C" strokeWidth={14} />
      <line x1={370} y1={0} x2={370} y2={520} stroke="#2C3E5C" strokeWidth={14} />
      <line x1={0} y1={260} x2={740} y2={260} stroke="#2C3E5C" strokeWidth={10} />
    </g>
    <WallClock x={330} y={230} r={78} f={f} spin={clockSpin} />
    <g transform="translate(700 150)">
      <rect x={0} y={0} width={210} height={150} fill="#E8E1D0" stroke={INK} strokeWidth={6} />
      {note ? note.map((t, i) => <text key={i} x={18} y={40 + i * 36} fontFamily={F.hand} fontSize={i ? 24 : 28} fill={i ? INK : '#C4151C'}>{t}</text>)
        : [30, 60, 90, 120].map((y) => <line key={y} x1={24} y1={y} x2={186} y2={y} stroke="#9C9384" strokeWidth={5} />)}
      <circle cx={190} cy={22} r={8} fill="#C4151C" stroke={INK} strokeWidth={3} />
    </g>
    {children}
    <rect x={-20} y={760} width={1960} height={36} fill={NAVY.deskEdge} stroke={INK} strokeWidth={6} />
    <rect x={-20} y={796} width={1960} height={300} fill={NAVY.deskD} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <line key={i} x1={-20} y1={840 + i * 70} x2={1940} y2={840 + i * 70} stroke="#3E2A1A" strokeWidth={4} opacity={0.6} />)}
    {front}
  </g>
);
