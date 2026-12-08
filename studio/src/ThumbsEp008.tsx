import React from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';

// EP 008 (Jensen Huang Senate hearing) chibi thumbnails (owner, Dec 5, 2026; DIRECTOR-NOTES 66, skill section 2e).
// Flat vector characters drawn here (no generated image, no real face): generic trait-based caricatures, text composited in the studio.
// Title: "Jensen Huang Under Oath: Did AI Chips Reach China?" -> thumbnail words never repeat title words.
if (typeof document !== 'undefined') {
  const h = delayRender('Loading thumbnail fonts');
  const face = new FontFace('Anton', `url(${staticFile('fonts/anton.woff2')}) format('woff2')`);
  document.fonts.add(face);
  face.load().then(() => continueRender(h)).catch(() => continueRender(h));
}
const RED = '#FF2A2A', YEL = '#FFD21F', WHITE = '#FFFFFF', INK = '#0E0E12', SKIN = '#F7CBA3';
const FONT = 'Anton, Impact, sans-serif';

const Words: React.FC<{lines: [string, string, number?][]; size: number; x: number; y: number; rot?: number}> = ({lines, size, x, y, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, lineHeight: 0.98, whiteSpace: 'nowrap', letterSpacing: 2, transform: `rotate(${rot}deg)`, transformOrigin: 'left top'}}>
    {lines.map(([t, c, k], i) => (
      <div key={i} style={{fontSize: size * (k ?? 1), color: c, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>{t}</div>
    ))}
  </div>
);

const Rays: React.FC<{cx: number; cy: number; n?: number; a?: number}> = ({cx, cy, n = 20, a = 0.1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: n}, (_, i) => {
      const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n, R = 2600;
      return <path key={i} d={`M ${cx} ${cy} L ${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} L ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} Z`} fill={`rgba(255,255,255,${a})`} />;
    })}
  </svg>
);

const Drop: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 -44 C 24 -8 34 8 34 26 A 34 34 0 0 1 -34 26 C -34 8 -24 -8 0 -44 Z" fill="#7FD9FF" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -12 12 C -14 24 -8 32 2 34" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" />
  </g>
);

// ---------- the CEO: black leather jacket, swept dark hair, silver streaks (generic traits, drawn facing right)
const Ceo: React.FC<{x: number; y: number; s: number; flip?: boolean; mood: 'sorry' | 'shock'; heart?: boolean}> = ({x, y, s, flip, mood, heart}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* body */}
    <rect x={-44} y={120} width={88} height={90} fill="#E6B88F" stroke={INK} strokeWidth={14} />
    <path d="M -250 400 Q -270 200 -130 175 L 130 175 Q 270 200 250 400 Z" fill="#1d1d24" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
    <path d="M -56 175 L 0 300 L 56 175 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -130 175 L -56 175 L 0 300 L -86 390 L -200 270 Z" fill="#2c2c36" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 130 175 L 56 175 L 0 300 L 86 390 L 200 270 Z" fill="#2c2c36" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -190 235 Q -160 205 -120 200" stroke="#5a5a68" strokeWidth={9} strokeLinecap="round" fill="none" />
    {/* ears */}
    <ellipse cx={-236} cy={30} rx={32} ry={46} fill={SKIN} stroke={INK} strokeWidth={12} />
    <ellipse cx={236} cy={30} rx={32} ry={46} fill={SKIN} stroke={INK} strokeWidth={12} />
    {/* head */}
    <ellipse cx={0} cy={0} rx={236} ry={216} fill={SKIN} stroke={INK} strokeWidth={14} />
    {/* hair */}
    <path d="M -244 -20 C -270 -230 -70 -290 80 -262 C 220 -240 266 -120 244 -16 C 214 -96 150 -150 50 -150 C -50 -146 -156 -128 -244 -20 Z" fill="#17171d" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -150 -190 Q -60 -240 40 -222" stroke="#D9DDE6" strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M 70 -230 Q 150 -214 196 -150" stroke="#D9DDE6" strokeWidth={12} strokeLinecap="round" fill="none" />
    {/* blush */}
    <ellipse cx={-150} cy={104} rx={44} ry={24} fill="#FF8F8F" opacity={0.65} />
    <ellipse cx={150} cy={104} rx={44} ry={24} fill="#FF8F8F" opacity={0.65} />
    {/* eyes */}
    {[-1, 1].map((sx) => (
      <g key={sx}>
        <ellipse cx={sx * 92} cy={6} rx={68} ry={82} fill="#fff" stroke={INK} strokeWidth={12} />
        <circle cx={sx * 92 + (mood === 'sorry' ? 14 : -6)} cy={mood === 'sorry' ? 26 : 8} r={mood === 'sorry' ? 40 : 28} fill="#2a1d14" />
        <circle cx={sx * 92 + (mood === 'sorry' ? 14 : -6)} cy={mood === 'sorry' ? 26 : 8} r={mood === 'sorry' ? 20 : 14} fill={INK} />
        <circle cx={sx * 92 + (mood === 'sorry' ? 2 : -14)} cy={mood === 'sorry' ? 8 : -8} r={13} fill="#fff" />
        <circle cx={sx * 92 + (mood === 'sorry' ? 26 : 6)} cy={mood === 'sorry' ? 44 : 24} r={6} fill="#fff" />
      </g>
    ))}
    {/* brows: worried = inner ends up */}
    <path d="M -168 -62 L -40 -128" stroke={INK} strokeWidth={20} strokeLinecap="round" />
    <path d="M 168 -62 L 40 -128" stroke={INK} strokeWidth={20} strokeLinecap="round" />
    {/* mouth */}
    {mood === 'sorry'
      ? <path d="M -56 150 Q -28 112 0 140 Q 28 112 56 150" stroke={INK} strokeWidth={14} strokeLinecap="round" fill="none" />
      : <g><ellipse cx={0} cy={150} rx={42} ry={50} fill="#5a1020" stroke={INK} strokeWidth={12} /><path d="M -26 170 Q 0 150 26 170 Q 0 196 -26 170 Z" fill="#FF7B8A" /></g>}
    {/* tear + sweat */}
    {mood === 'sorry' && <path d="M 150 80 C 168 112 176 132 160 150 C 144 132 140 112 150 80 Z" fill="#7FD9FF" stroke={INK} strokeWidth={7} />}
    {heart && (
      <g transform="translate(-80 330)">
        <circle cx={0} cy={0} r={64} fill={SKIN} stroke={INK} strokeWidth={12} />
        {[-30, -8, 14].map((dx) => <path key={dx} d={`M ${dx} -52 L ${dx + 4} -12`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
      </g>
    )}
  </g>
);

// ---------- the senator: grey side-parted hair, heavy brows, suit and red tie (generic traits, drawn facing right)
const Senator: React.FC<{x: number; y: number; s: number; flip?: boolean}> = ({x, y, s, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-44} y={120} width={88} height={90} fill="#E6B88F" stroke={INK} strokeWidth={14} />
    <path d="M -260 400 Q -280 200 -140 175 L 140 175 Q 280 200 260 400 Z" fill="#26324f" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
    <path d="M -62 175 L 0 292 L 62 175 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -14 200 L 14 200 L 24 330 L 0 358 L -24 330 Z" fill="#D92D2D" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -140 175 L -62 175 L 0 292 L -100 396 L -214 270 Z" fill="#33426a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 140 175 L 62 175 L 0 292 L 100 396 L 214 270 Z" fill="#33426a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <ellipse cx={-236} cy={30} rx={32} ry={46} fill={SKIN} stroke={INK} strokeWidth={12} />
    <ellipse cx={236} cy={30} rx={32} ry={46} fill={SKIN} stroke={INK} strokeWidth={12} />
    <ellipse cx={0} cy={0} rx={236} ry={216} fill={SKIN} stroke={INK} strokeWidth={14} />
    {/* grey hair, side part */}
    <path d="M -246 -10 C -276 -220 -60 -292 90 -266 C 226 -242 270 -120 246 -8 C 224 -84 170 -130 96 -134 C 20 -138 -60 -170 -92 -210 C -120 -140 -190 -100 -246 -10 Z" fill="#C9CEDA" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -92 -210 Q -40 -186 20 -170" stroke="#8a90a3" strokeWidth={10} strokeLinecap="round" fill="none" />
    <ellipse cx={-150} cy={112} rx={44} ry={24} fill="#FF8F8F" opacity={0.55} />
    <ellipse cx={150} cy={112} rx={44} ry={24} fill="#FF8F8F" opacity={0.55} />
    {/* half-lidded skeptical eyes */}
    {[-1, 1].map((sx) => (
      <g key={sx}>
        <ellipse cx={sx * 92} cy={14} rx={64} ry={56} fill="#fff" stroke={INK} strokeWidth={12} />
        <circle cx={sx * 92 - 10} cy={26} r={30} fill="#3b2a1d" />
        <circle cx={sx * 92 - 10} cy={26} r={15} fill={INK} />
        <circle cx={sx * 92 - 20} cy={14} r={9} fill="#fff" />
        <path d={`M ${sx * 92 - 70} -8 Q ${sx * 92} -22 ${sx * 92 + 70} -8 L ${sx * 92 + 66} -34 Q ${sx * 92} -52 ${sx * 92 - 66} -34 Z`} fill={SKIN} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
      </g>
    ))}
    {/* one brow up, one brow down */}
    <path d="M -170 -92 Q -100 -138 -30 -100" stroke="#8a90a3" strokeWidth={26} strokeLinecap="round" fill="none" />
    <path d="M 30 -78 Q 100 -64 170 -84" stroke="#8a90a3" strokeWidth={26} strokeLinecap="round" fill="none" />
    {/* smirk */}
    <path d="M -50 150 Q 10 176 70 128" stroke={INK} strokeWidth={14} strokeLinecap="round" fill="none" />
  </g>
);

// ---------- the Elvis idea: pompadour + sunglasses on a gold face, icon only
const ElvisIcon: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={86} ry={100} fill="#F9D7AE" stroke={INK} strokeWidth={9} />
    <path d="M -100 -10 C -128 -150 10 -220 112 -140 C 150 -104 124 -48 100 -10 C 72 -70 -20 -88 -100 -10 Z" fill="#14141a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-96} y={8} width={26} height={70} rx={8} fill="#14141a" />
    <rect x={70} y={8} width={26} height={70} rx={8} fill="#14141a" />
    <rect x={-74} y={-14} width={62} height={42} rx={14} fill="#111" stroke="#111" strokeWidth={6} />
    <rect x={12} y={-14} width={62} height={42} rx={14} fill="#111" stroke="#111" strokeWidth={6} />
    <path d="M -12 -2 L 12 -2" stroke="#111" strokeWidth={8} />
    <path d="M -58 -6 L -34 -6 M 28 -6 L 52 -6" stroke="#6b6b7a" strokeWidth={6} strokeLinecap="round" />
    <path d="M -30 66 Q -6 88 30 60" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
  </g>
);

const Gavel: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-26} y={-30} width={52} height={420} rx={22} fill="#C7792E" stroke={INK} strokeWidth={14} />
    <rect x={-8} y={0} width={14} height={340} rx={7} fill="#E7A35C" />
    <rect x={-170} y={-150} width={340} height={150} rx={30} fill="#8A4B1C" stroke={INK} strokeWidth={14} />
    <rect x={-170} y={-150} width={60} height={150} rx={22} fill="#5d3010" stroke={INK} strokeWidth={14} />
    <rect x={110} y={-150} width={60} height={150} rx={22} fill="#5d3010" stroke={INK} strokeWidth={14} />
    <rect x={-100} y={-128} width={150} height={26} rx={13} fill="#C98847" />
  </g>
);

const Bench: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <rect x={0} y={880} width={1920} height={200} fill="#8A4B1C" />
    <rect x={0} y={880} width={1920} height={30} fill="#C7792E" stroke={INK} strokeWidth={10} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 240 + 30} 920 L ${i * 240 + 30} 1080`} stroke="#6d3a14" strokeWidth={10} />)}
  </svg>
);

// ===================== A: the apology (lead). Text SORRY?
export const ThumbE8A: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 38% 45%, #3f6bff 0%, #1c2fc4 48%, #0b1068 100%)', overflow: 'hidden'}}>
    <Rays cx={620} cy={520} n={22} a={0.09} />
    <Bench />
    <Words lines={[['SORRY?', YEL]]} size={330} x={870} y={90} rot={-3} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Gavel x={1420} y={650} s={1.15} r={36} />
      <g transform="translate(1720 620) scale(1.3)"><path d="M 0 -70 L 24 -22 L 76 -30 L 40 10 L 70 56 L 14 36 L -10 84 L -22 30 L -76 28 L -38 -8 L -64 -56 L -10 -34 Z" fill={YEL} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>
      <Ceo x={470} y={500} s={1.55} mood="sorry" heart />
      <Drop x={150} y={330} s={1.4} r={-14} />
      <Drop x={225} y={230} s={0.95} r={10} />
    </svg>
  </AbsoluteFill>
);

// ===================== B: the shipment question. Text WHO SHIPPED IT?
export const ThumbE8B: React.FC = () => (
  <AbsoluteFill style={{background: '#101a8f', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'linear-gradient(105deg, #2b49e6 0%, #14208f 52%, #14208f 52.2%, #ff7a1a 52.4%, #d3300f 100%)'}} />
    <Rays cx={1300} cy={760} n={22} a={0.08} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {/* crate (right) */}
      <g transform="translate(1330 760)">
        <path d="M -250 -40 L 250 -40 L 250 250 L -250 250 Z" fill="#C7792E" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
        {[-170, -60, 50, 160].map((px, i) => <path key={i} d={`M ${px} -40 L ${px} 250`} stroke="#8A4B1C" strokeWidth={12} />)}
        <path d="M -250 -40 L 250 250 M 250 -40 L -250 250" stroke="#8A4B1C" strokeWidth={14} />
        <rect x={-190} y={72} width={380} height={86} fill="#F6F0E2" stroke={INK} strokeWidth={10} />
        <text x={0} y={140} textAnchor="middle" fontFamily={FONT} fontSize={76} letterSpacing={6} fill={INK}>SERVERS</text>
        {/* lid ajar */}
        <g transform="translate(0 -40) rotate(-14 -250 0)">
          <path d="M -250 -50 L 250 -50 L 250 0 L -250 0 Z" fill="#E7A35C" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
        </g>
        {/* chip peeking out */}
        <g transform="translate(40 -112)">
          <rect x={-86} y={-86} width={172} height={172} rx={16} fill="#14161b" stroke={INK} strokeWidth={10} />
          <rect x={-44} y={-44} width={88} height={88} rx={8} fill="#39FF8A" stroke={INK} strokeWidth={8} />
          {[-60, -20, 20, 60].map((p) => <g key={p}><path d={`M ${p} -86 L ${p} -112`} stroke="#F1C54B" strokeWidth={9} strokeLinecap="round" /><path d={`M ${p} 86 L ${p} 112`} stroke="#F1C54B" strokeWidth={9} strokeLinecap="round" /></g>)}
        </g>
      </g>
      <Ceo x={470} y={520} s={1.55} mood="shock" />
      <Drop x={130} y={330} s={1.4} r={-14} />
      <Drop x={760} y={380} s={1.1} r={16} />
    </svg>
    <Words lines={[['WHO SHIPPED', WHITE, 1], ['IT?', YEL, 1.6]]} size={165} x={930} y={50} rot={-2} />
  </AbsoluteFill>
);

// ===================== C: the weird question. Text IS ELVIS ALIVE?
export const ThumbE8C: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 48%, #c43bff 0%, #6a1fc9 48%, #240a63 100%)', overflow: 'hidden'}}>
    <Rays cx={1390} cy={520} n={22} a={0.08} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {/* thought bubble trail */}
      <circle cx={1130} cy={400} r={22} fill="#fff" stroke={INK} strokeWidth={8} />
      <circle cx={1070} cy={340} r={32} fill="#fff" stroke={INK} strokeWidth={8} />
      <ellipse cx={900} cy={190} rx={210} ry={150} fill="#fff" stroke={INK} strokeWidth={11} />
      <ElvisIcon x={900} y={205} s={0.85} />
      <Senator x={1420} y={540} s={1.5} flip />
    </svg>
    <Words lines={[['IS ELVIS', WHITE], ['ALIVE?', YEL, 1.12]]} size={270} x={60} y={390} rot={-2} />
  </AbsoluteFill>
);

// ===================== A (Flow plate): 3D chibi CEO in the hearing room, SORRY? on the senators' side
const Plate: React.FC<{src: string; shade?: number}> = ({src, shade = 0.55}) => (
  <AbsoluteFill>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(0,0,0,0) 38%, rgba(5,10,40,${shade}) 62%, rgba(5,10,40,${shade + 0.1}) 100%)`}} />
  </AbsoluteFill>
);
const FlowThumb: React.FC<{lines: [string, string, number?][]; size: number; x: number; y: number; rot?: number}> = ({lines, size, x, y, rot = -3}) => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    <Plate src="assets/ep008/thumbs/plate-a.jpg" />
    <Words lines={lines} size={size} x={x} y={y} rot={rot} />
  </AbsoluteFill>
);
// Text stays right of the face (face ends about x = 930 of 1920). Words are real quotes or a question (accuracy beats CTR).
export const ThumbE8Aflow: React.FC = () => <FlowThumb lines={[['SORRY?', YEL]]} size={250} x={1000} y={250} />;
export const ThumbE8Bflow: React.FC = () => <FlowThumb lines={[['MY ACTIONS', WHITE, 1], ['HURT HER', YEL, 1.25]]} size={175} x={980} y={190} />;
export const ThumbE8Cflow: React.FC = () => <FlowThumb lines={[['I TAKE', WHITE, 1.5], ['RESPONSIBILITY', YEL, 1]]} size={130} x={980} y={200} />;
