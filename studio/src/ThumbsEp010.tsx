import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {WorldMap} from './kit/effects/map/WorldMap';

// EP 010 thumbnails (packaging.md concepts A/B/C; skill crimson-thumbnail-strategy, DIRECTOR-NOTES 61, 65).
// Title (lead): "Huawei vs Nvidia CUDA: Why China Still Can't Break Free" -> no thumbnail word repeats a title content word.
// Drawn in the studio (no generated plates, no real person, no logos, no readable code). Text in Luckiest Guy, white with one yellow key word.
if (typeof document !== 'undefined') {
  const h = delayRender('Loading thumbnail fonts');
  const lg = new FontFace('Luckiest Guy', `url(${staticFile('fonts/LuckiestGuy-Regular.ttf')})`);
  document.fonts.add(lg);
  lg.load().then(() => continueRender(h)).catch(() => continueRender(h));
}
const RED = '#FF2A2A', YEL = '#FFD21F', WHITE = '#FFFFFF', INK = '#0A0A0E', GREEN = '#3DFF8A', GREEN_D = '#0E2A1C';
const FONT = "'Luckiest Guy', Impact, sans-serif";
const outline = (w: number) => ({WebkitTextStroke: `${w}px #000`, paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties);

const Words: React.FC<{lines: [string, string, number?][]; size: number; x: number; y: number; rot?: number}> = ({lines, size, x, y, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, lineHeight: 0.98, whiteSpace: 'nowrap', letterSpacing: 2, transform: `rotate(${rot}deg)`, transformOrigin: 'left top'}}>
    {lines.map(([t, c, k], i) => <div key={i} style={{fontSize: size * (k ?? 1), color: c, ...outline(16)}}>{t}</div>)}
  </div>
);

// A processor chip seen from the top: green board, dark die, gold pins, crimson edge light.
const Chip: React.FC<{x: number; y: number; s: number; r?: number; die?: string; edge?: string}> = ({x, y, s, r = 0, die = '#1d2430', edge = RED}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((sd) => Array.from({length: 9}, (_, i) => -200 + i * 50).map((p) => (
      <g key={`${sd}${p}`}>
        <rect x={p - 9} y={sd > 0 ? 260 : -300} width={18} height={40} rx={5} fill="#E8B84A" stroke={INK} strokeWidth={5} />
        <rect x={sd > 0 ? 260 : -300} y={p - 9} width={40} height={18} rx={5} fill="#E8B84A" stroke={INK} strokeWidth={5} />
      </g>
    )))}
    <rect x={-270} y={-270} width={540} height={540} rx={34} fill="#1F5A3A" stroke={edge} strokeWidth={16} />
    <rect x={-250} y={-250} width={500} height={500} rx={24} fill="none" stroke="#2F7A52" strokeWidth={6} />
    <rect x={-120} y={-150} width={240} height={300} rx={14} fill={die} stroke={INK} strokeWidth={12} />
    <path d="M -96 -120 L 70 -120" stroke="#5d6b80" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
  </g>
);

const Defs: React.FC = () => (
  <defs>
    <filter id="blur"><feGaussianBlur stdDeviation="30" /></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="10" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <radialGradient id="redglow"><stop offset="0" stopColor="#FF2A2A" stopOpacity="0.45" /><stop offset="1" stopColor="#FF2A2A" stopOpacity="0" /></radialGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9EDF2" /><stop offset="0.5" stopColor="#9AA3AF" /><stop offset="1" stopColor="#5C6470" /></linearGradient>
  </defs>
);

// ===================== A: the 20-year wall across the map. Text 20-YEAR WALL
const Wall: React.FC = () => (
  <g filter="url(#glow)" transform="translate(40 560) rotate(-3)">
    {Array.from({length: 5}).map((_, row) => Array.from({length: 11}).map((__, c) => {
      const x = c * 172 - (row % 2 ? 86 : 0), y = row * 96;
      return (
        <g key={`${row}-${c}`} transform={`translate(${x} ${y})`}>
          <rect width={164} height={88} rx={6} fill={GREEN_D} stroke={GREEN} strokeWidth={6} />
          <path d={`M 16 ${24 + ((c + row) % 3) * 4} L ${70 + ((c * 7 + row * 5) % 50)} ${24 + ((c + row) % 3) * 4} M 16 48 L ${54 + ((c * 11 + row * 3) % 70)} 48 M 16 68 L ${40 + ((c * 5 + row * 9) % 60)} 68`} stroke={GREEN} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        </g>
      );
    }))}
  </g>
);
export const ThumbE10A: React.FC = () => (
  <AbsoluteFill style={{background: '#071524', overflow: 'hidden'}}>
    <WorldMap from={{center: [112, 30], zoom: 3.4}} highlight={['China']} ocean="#08203a" land="#2A4E78" graticule />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 100%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Defs />
      <circle cx={1500} cy={480} r={26} fill={RED} stroke={INK} strokeWidth={8} />
      <circle cx={1500} cy={480} r={60} fill="none" stroke={RED} strokeWidth={8} opacity={0.6} />
      <Wall />
    </svg>
    <Words lines={[['20-YEAR', WHITE], ['WALL', YEL, 1.12]]} size={230} x={60} y={30} rot={-2} />
  </AbsoluteFill>
);

// ===================== B: chips on the shelf, code stuck. Text ~570K CHIPS. STUCK?
const Laptop: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 L 300 0 L 360 60 L -360 60 Z" fill="#BFC5CE" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-270} y={-380} width={540} height={380} rx={20} fill="#15171C" stroke={INK} strokeWidth={12} />
    <rect x={-240} y={-350} width={480} height={320} rx={8} fill="#06130C" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M -210 ${-318 + i * 36} L ${-210 + 60 + ((i * 53) % 260)} ${-318 + i * 36}`} stroke={GREEN} strokeWidth={10} strokeLinecap="round" opacity={0.9} />)}
  </g>
);
export const ThumbE10B: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 70%, #2a1216 0%, #0c0c12 60%, #050508 100%)', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Defs />
      <ellipse cx={560} cy={1010} rx={620} ry={46} fill="#000" opacity={0.55} />
      {/* the chip mountain: three rows, pyramid */}
      {[[300, 930, 0.4, -6], [640, 945, 0.4, 4], [980, 930, 0.4, -3],
        [470, 740, 0.4, 5], [820, 745, 0.4, -5],
        [640, 555, 0.4, 3]].map(([x, y, s, r], i) => <Chip key={i} x={x} y={y} s={s} r={r} die={i % 2 ? '#3a0c12' : '#1d2430'} />)}
      <circle cx={640} cy={800} r={420} fill="url(#redglow)" />
      {/* the laptop and the cut cable */}
      <Laptop x={1510} y={880} s={1.05} />
      <path d="M 1190 880 C 1150 960 1090 980 1060 950" fill="none" stroke="#000" strokeWidth={22} strokeLinecap="round" />
      <path d="M 1190 880 C 1170 915 1150 930 1140 935" fill="none" stroke="#2c2c34" strokeWidth={12} strokeLinecap="round" />
      <path d="M 1100 975 L 1070 945 L 1120 943 L 1090 913" fill="none" stroke={YEL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <g stroke={YEL} strokeWidth={9} strokeLinecap="round"><path d="M 1130 920 L 1154 895" /><path d="M 1145 950 L 1180 955" /><path d="M 1090 895 L 1080 865" /></g>
    </svg>
    <Words lines={[['~570K CHIPS.', WHITE, 0.92], ['STUCK?', YEL, 1.25]]} size={190} x={60} y={30} rot={-2} />
  </AbsoluteFill>
);

// ===================== C (lead): the $0 lock. Text THE $0 LOCK
export const ThumbE10C: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 50%, #1b2430 0%, #0a0d14 55%, #020305 100%)', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Defs />
      <g opacity={0.5} filter="url(#blur)"><circle cx={1320} cy={600} r={380} fill="#1f6a45" /></g>
      <Chip x={1300} y={640} s={1.12} die="#1d2430" />
      {/* the padlock: green circuit-trace shackle through the chip, steel body */}
      <g transform="translate(1300 520)" filter="url(#glow)">
        <path d="M -150 40 L -150 -150 A 150 150 0 0 1 150 -150 L 150 40" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
        <path d="M -150 40 L -150 -150 A 150 150 0 0 1 150 -150 L 150 40" fill="none" stroke={GREEN} strokeWidth={44} strokeLinecap="round" />
        <path d="M -150 20 L -150 -140 A 150 150 0 0 1 150 -140 L 150 20" fill="none" stroke="#BFFFD9" strokeWidth={10} strokeLinecap="round" strokeDasharray="30 22" />
        {[[-150, -60], [-150, -170], [0, -300], [150, -170], [150, -60]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={14} fill={INK} stroke="#BFFFD9" strokeWidth={6} />)}
      </g>
      <g transform="translate(1300 690)">
        <rect x={-250} y={-60} width={500} height={380} rx={44} fill="url(#steel)" stroke={INK} strokeWidth={18} />
        <rect x={-220} y={-30} width={120} height={320} rx={30} fill="#FFFFFF" opacity={0.28} />
        <circle cx={0} cy={100} r={52} fill={INK} />
        <path d="M -22 120 L 22 120 L 34 240 L -34 240 Z" fill={INK} />
        <rect x={-250} y={-60} width={500} height={380} rx={44} fill="none" stroke={RED} strokeWidth={6} opacity={0.5} />
      </g>
    </svg>
    <Words lines={[['THE', WHITE, 0.85], ['$0', YEL, 1.6], ['LOCK', WHITE, 1.05]]} size={210} x={60} y={20} rot={-2} />
  </AbsoluteFill>
);

// ===================== Chibi set (packaging.md "Chibi set"): generated no-text plates + studio text. Plates in assets/ep010/thumbs/.
import {Img} from 'remotion';
const Plate: React.FC<{src: string}> = ({src}) => <Img src={staticFile(`assets/ep010/thumbs/${src}`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover'}} />;
const Block: React.FC<{lines: [string, string, number?][]; size: number; x: number; y: number; rot?: number}> = ({lines, size, x, y, rot = -2}) => (
  <Words lines={lines} size={size} x={x} y={y} rot={rot} />
);

// D (lead): the $0 trap.
export const ThumbE10D: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-d.jpg" />
    <Block lines={[['THE', WHITE, 0.8], ['$0', YEL, 1.5], ['TRAP', WHITE, 1.05]]} size={200} x={1180} y={20} />
  </AbsoluteFill>
);

// E: 570K chips, code stuck.
export const ThumbE10E: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-e.jpg" />
    <Block lines={[['~570K CHIPS', WHITE, 0.82], ['STUCK?', YEL, 1.3]]} size={190} x={880} y={30} />
  </AbsoluteFill>
);

// F: the 20-year wall.
export const ThumbE10F: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-f.jpg" />
    <Block lines={[['20-YEAR', WHITE], ['WALL', YEL, 1.2]]} size={210} x={1000} y={30} />
  </AbsoluteFill>
);

// Chibi set 2 (G, the EP 009 street copy, is retired). Plates have no text; words and the $0 tag are added here.
export const ThumbE10H: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-h.jpg" />
    <Block lines={[['THE', WHITE, 0.8], ['$0', YEL, 1.5], ['TRAP', WHITE, 1.05]]} size={200} x={1180} y={20} />
  </AbsoluteFill>
);
export const ThumbE10I: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-i.jpg" />
    <div style={{position: 'absolute', left: 120, top: 18, display: 'flex', gap: 30, transform: 'rotate(-2deg)', fontFamily: FONT, fontSize: 175, lineHeight: 1, letterSpacing: 2, whiteSpace: 'nowrap'}}>
      <span style={{color: WHITE, ...outline(16)}}>NO</span>
      <span style={{color: YEL, ...outline(16)}}>TRANSLATOR?</span>
    </div>
  </AbsoluteFill>
);
export const ThumbE10J: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-j.jpg" />
    <Block lines={[['20-YEAR', WHITE], ['CAGE', YEL, 1.25]]} size={210} x={1080} y={30} />
  </AbsoluteFill>
);

// K (lead): engineers build the red chip, the CEO pulls the CUDA rope tied round it. Plate has a blank rope tag; CUDA is added here.
export const ThumbE10K: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-k.jpg" />
    <SignTag t="CUDA" x={738} y={722} bg={GREEN} size={60} />
    <div style={{position: 'absolute', left: 50, top: 14, display: 'flex', gap: 30, transform: 'rotate(-2deg)', fontFamily: FONT, fontSize: 168, lineHeight: 1, letterSpacing: 2, whiteSpace: 'nowrap'}}>
      <span style={{color: WHITE, ...outline(16)}}>CAN'T</span>
      <span style={{color: YEL, ...outline(16)}}>LEAVE?</span>
    </div>
  </AbsoluteFill>
);

const SignTag: React.FC<{t: string; x: number; y: number; bg?: string; fg?: string; size?: number}> = ({t, x, y, bg = '#fff', fg = '#0A0A0E', size = 46}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <div style={{background: bg, color: fg, border: '7px solid #000', borderRadius: 14, fontFamily: FONT, fontSize: size, letterSpacing: 2, padding: '2px 18px', boxShadow: '6px 6px 0 rgba(0,0,0,0.7)', whiteSpace: 'nowrap'}}>{t}</div>
    <div style={{width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: '22px solid #000', margin: '0 0 0 36px'}} />
  </div>
);

// Set 3 (packaging.md "Set 3"): one huge face + one object + a number. Plates plate-l/m/n.jpg (no text); words added here, positions tuned once the plates exist.
const Row: React.FC<{parts: [string, string, number?][]; x: number; y: number; size: number}> = ({parts, x, y, size}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'baseline', gap: 26, transform: 'rotate(-2deg)', fontFamily: FONT, fontSize: size, lineHeight: 1, letterSpacing: 2, whiteSpace: 'nowrap'}}>
    {parts.map(([t, c, k = 1], i) => <span key={i} style={{color: c, fontSize: size * k, ...outline(16)}}>{t}</span>)}
  </div>
);
export const ThumbE10N: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-n.jpg" />
    <Row parts={[['11M', WHITE, 1.15], ['vs', WHITE, 0.55], ['5,200?', YEL, 1.15]]} x={70} y={20} size={190} />
  </AbsoluteFill>
);
export const ThumbE10L: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-l.jpg" />
    <Block lines={[['REWRITE', WHITE], ['ALL?', YEL, 1.3]]} size={200} x={60} y={20} />
  </AbsoluteFill>
);
export const ThumbE10M: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-m.jpg" />
    <Row parts={[['IT', WHITE], ['CRASHED?', YEL, 1.1]]} x={60} y={20} size={190} />
  </AbsoluteFill>
);
