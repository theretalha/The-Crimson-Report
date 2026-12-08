import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './kit/theme';

// EP 006 (Warren Buffett) thumbnails, DIRECTOR-NOTES 26-27 and 52: ONE recognisable subject, 2-3 words in one block, dark base, crimson only as accent.
// Obituary exception: no redaction bar over the eyes. Photo: USA International Trade Administration (public domain), Wikimedia Commons.
const PHOTO = 'assets/ep006/photos/warren-buffett.jpg';
const Base: React.FC<{children: React.ReactNode; gx?: string}> = ({children, gx = '75%'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at ${gx} 60%, #2a0a0d 0%, #111114 46%, #060607 100%)`, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(242,238,230,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(242,238,230,0.05) 2px, transparent 2px)', backgroundSize: '72px 72px'}} />
    {children}
  </AbsoluteFill>
);
const Words: React.FC<{lines: [string, string][]; size: number; x: number; y: number}> = ({lines, size, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: F.display, fontSize: size, lineHeight: 0.92, whiteSpace: 'nowrap', letterSpacing: 2, textShadow: '9px 9px 0 rgba(0,0,0,0.8)'}}>
    {lines.map(([t, c], i) => <div key={i} style={{color: c}}>{t}</div>)}
  </div>
);
const Face: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', boxShadow: `0 0 0 10px ${C.cream}, 18px 20px 0 10px rgba(0,0,0,0.6)`}}>
    <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.35) brightness(1.02)'}} />
    {/* RIP band (owner request, Dec 2): respectful, below the face, never over the eyes */}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(10,10,10,0.88)', borderTop: `${Math.max(5, w / 90)}px solid ${C.crimson}`, textAlign: 'center', padding: `${w / 60}px 0 ${w / 70}px`}}>
      <div style={{fontFamily: F.display, fontSize: w / 8.2, lineHeight: 1, color: C.cream, letterSpacing: 3, whiteSpace: 'nowrap'}}>RIP WARREN BUFFETT</div>
      <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: w / 26, color: C.crimson, letterSpacing: 6, marginTop: w / 110}}>1930 – 2026</div>
    </div>
  </div>
);
const Bottle: React.FC<{x: number; y: number; s: number; r?: number}> = ({x, y, s, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -22 -230 L 22 -230 L 22 -190 C 22 -150 70 -130 70 -60 L 70 160 Q 70 190 40 190 L -40 190 Q -70 190 -70 160 L -70 -60 C -70 -130 -22 -150 -22 -190 Z" fill="#F2EEE6" stroke="#0A0A0A" strokeWidth={10} strokeLinejoin="round" />
    <path d="M -70 -20 L 70 -20 L 70 100 L -70 100 Z" fill={C.crimson} stroke="#0A0A0A" strokeWidth={8} />
    <rect x={-26} y={-250} width={52} height={26} fill="#0A0A0A" />
  </g>
);

// A: Buffett + a single bottle with a nickel price tag. Pair: "Warren Buffett Dies at 96: How a Paperboy Built Berkshire"
export const ThumbE6A: React.FC = () => (
  <Base>
    <Face x={1000} y={30} w={830} h={1020} />
    <Words lines={[['HOW HE', C.cream], ['STARTED', C.crimson]]} size={340} x={50} y={250} />
  </Base>
);

// B: a torn letter with $11 3/8 circled, mill silhouette behind, small portrait. Pair: "Warren Buffett's Life: The 12-Cent Grudge Behind Berkshire"
export const ThumbE6B: React.FC = () => (
  <Base gx="45%">
    <Face x={1290} y={200} w={540} h={700} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(120 1010)" fill="#1b1b20" stroke="#2c2c34" strokeWidth={6}>
        <path d="M 0 0 L 0 -430 L 120 -520 L 120 -430 L 240 -520 L 240 -430 L 360 -520 L 360 -430 L 480 -520 L 480 -430 L 760 -430 L 760 0 Z" />
        <rect x={800} y={-640} width={70} height={640} />
        {[0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={50 + i * 140} y={-390 + j * 120} width={70} height={80} fill="#0A0A0A" stroke="none" />))}
      </g>
      <g transform="translate(760 590) rotate(-5)">
        <path d="M -330 -230 L 330 -230 L 330 -40 L 290 -10 L 330 30 L 330 230 L -330 230 Z" fill="#F2EEE6" stroke="#0A0A0A" strokeWidth={10} />
        <g fill="#0A0A0A">
          {[-170, -110, -50, 150, 195].map((y, i) => <rect key={i} x={-280} y={y} width={i % 2 ? 420 : 520} height={26} />)}
        </g>
        <text x={0} y={95} textAnchor="middle" fontFamily={F.display.toString()} fontSize={150} fill="#0A0A0A">$11 3/8</text>
        <ellipse cx={0} cy={55} rx={285} ry={92} fill="none" stroke={C.crimson} strokeWidth={13} />
      </g>
    </svg>
    <Words lines={[['12 CENTS', C.cream]]} size={280} x={50} y={30} />
  </Base>
);

// C: the fortune split in two: three heirs vs a crossed-out charity box. Pair: "Warren Buffett's Fortune: Who Gets His Billions Now?"
export const ThumbE6C: React.FC = () => (
  <Base gx="60%">
    <Face x={60} y={250} w={620} h={760} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(1000 560)">
        <g transform="translate(-30 0) rotate(-6)">
          <path d="M -250 -170 L 0 -170 L -20 -80 L 20 0 L -20 80 L 0 170 L -250 170 Z" fill="#F2EEE6" stroke="#0A0A0A" strokeWidth={9} />
          <text x={-125} y={-40} textAnchor="middle" fontFamily={F.stamp.toString()} fontSize={38} fill="#0A0A0A">SHARES</text>
          <text x={-125} y={40} textAnchor="middle" fontFamily={F.display.toString()} fontSize={90} fill={C.crimson}>$150B</text>
        </g>
        <g transform="translate(30 0) rotate(7)">
          <path d="M 0 -170 L 250 -170 L 250 170 L 0 170 L 20 80 L -20 0 L 20 -80 Z" fill="#E8E2D6" stroke="#0A0A0A" strokeWidth={9} />
          <text x={120} y={10} textAnchor="middle" fontFamily={F.stamp.toString()} fontSize={30} fill="#0A0A0A">BERKSHIRE</text>
        </g>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${1430 + i * 130} 360)`}>
          <circle r={40} fill="#F2EEE6" stroke="#0A0A0A" strokeWidth={7} />
          <path d="M -62 90 Q 0 20 62 90 L 62 140 L -62 140 Z" fill="#F2EEE6" stroke="#0A0A0A" strokeWidth={7} />
        </g>
      ))}
      <path d="M 1130 520 Q 1280 470 1380 400" fill="none" stroke={C.crimson} strokeWidth={12} strokeLinecap="round" strokeDasharray="2 26" />
      <g transform="translate(1560 800)">
        <rect x={-150} y={-90} width={300} height={180} fill="#1b1b20" stroke="#F2EEE6" strokeWidth={8} />
        <text y={20} textAnchor="middle" fontFamily={F.head.toString()} fontWeight={700} fontSize={50} letterSpacing={4} fill="#F2EEE6">CHARITY</text>
        <line x1={-170} y1={-110} x2={170} y2={110} stroke={C.crimson} strokeWidth={22} />
        <line x1={170} y1={-110} x2={-170} y2={110} stroke={C.crimson} strokeWidth={22} />
      </g>
    </svg>
    <Words lines={[['WHO GETS IT?', C.cream]]} size={250} x={50} y={20} />
  </Base>
);
