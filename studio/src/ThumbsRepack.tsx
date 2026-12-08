import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './kit/theme';
import {Crates} from './props/art2';

// Repackage of the already-published Nvidia CEO video (Nov 29, 2026 channel audit, DIRECTOR-NOTES 26-27).
// New file on purpose: src/Thumbs.tsx (EP 003's own thumbnails) stays untouched.
// Rules: ONE concrete object, 2-4 words in ONE line, crimson + cream, allegations as questions, a geopolitics look (not an HR story).
const Base: React.FC<{children: React.ReactNode; glow?: string; gx?: string}> = ({children, glow = 'rgba(196,21,28,0.6)', gx = '72%'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at ${gx} 55%, ${glow} 0%, #1a0405 42%, #0A0A0A 100%)`, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(196,21,28,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(196,21,28,0.16) 2px, transparent 2px)', backgroundSize: '72px 72px'}} />
    {children}
  </AbsoluteFill>
);
const Line: React.FC<{parts: [string, string][]; size: number; x: number; y: number}> = ({parts, size, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: F.display, fontSize: size, lineHeight: 0.9, whiteSpace: 'nowrap', letterSpacing: 2, textShadow: '9px 9px 0 rgba(0,0,0,0.75)'}}>
    {parts.map(([t, c], i) => <span key={i} style={{color: c}}>{t}</span>)}
  </div>
);
const Stamp: React.FC<{t: string; x: number; y: number; size: number; rot?: number}> = ({t, x, y, size, rot = -8}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg)`, border: `${size / 9}px solid ${C.crimson}`, padding: `${size / 14}px ${size / 5}px`,
    fontFamily: F.stamp, fontSize: size, color: C.crimson, background: 'rgba(10,10,10,0.85)', letterSpacing: 4, whiteSpace: 'nowrap'}}>{t}</div>
);
// Jensen Huang, CC BY 4.0 (Anderseidesvik): gritty high-contrast cut-out, crimson rim.
const Face: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', boxShadow: `0 0 0 10px ${C.cream}, 18px 20px 0 10px rgba(0,0,0,0.6)`}}>
    <Img src={staticFile('photos/jensen-huang.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.65) brightness(0.92)'}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(196,21,28,0) 55%, rgba(196,21,28,0.7) 100%)', mixBlendMode: 'multiply'}} />
    {/* documentary redaction bar over the eyes (owner request, Nov 29, 2026) */}
    <div style={{position: 'absolute', left: 212, top: 245, width: 188, height: 40, background: C.crimson, transform: 'rotate(-6deg)', boxShadow: '6px 8px 0 rgba(0,0,0,0.55)'}} />
  </div>
);
// A generic AI accelerator (no logo): package, die, contact pads, crimson heat glow. Drawn around its centre.
const Chip: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-250} y={-250} width={500} height={500} rx={18} fill="rgba(196,21,28,0.35)" transform="translate(22 26)" />
    {Array.from({length: 11}, (_, i) => -220 + i * 44).map((p) => (
      <g key={p} stroke={C.cream} strokeWidth={10} strokeLinecap="square">
        <line x1={p} y1={-250} x2={p} y2={-290} /><line x1={p} y1={250} x2={p} y2={290} />
        <line x1={-250} y1={p} x2={-290} y2={p} /><line x1={250} y1={p} x2={290} y2={p} />
      </g>
    ))}
    <rect x={-250} y={-250} width={500} height={500} rx={18} fill="#161616" stroke={C.cream} strokeWidth={12} />
    <rect x={-150} y={-150} width={300} height={300} fill={C.crimson} stroke="#0A0A0A" strokeWidth={10} />
    {[-90, -30, 30, 90].map((p) => <g key={p} stroke="#0A0A0A" strokeWidth={6} opacity={0.55}><line x1={-150} y1={p} x2={150} y2={p} /><line x1={p} y1={-150} x2={p} y2={150} /></g>)}
    <text x={0} y={215} textAnchor="middle" fontFamily={F.mono.toString()} fontWeight={700} fontSize={34} letterSpacing={6} fill={C.cream}>AI CHIP</text>
  </g>
);

// R1: face + the chip, the debate as a question. Pair: "Nvidia CEO Scandal: Spy Case or Political Weapon?"
export const RepackR1: React.FC = () => (
  <Base>
    <Face x={70} y={250} w={620} h={700} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <path d="M 700 600 Q 900 520 1080 610" fill="none" stroke={C.crimson} strokeWidth={14} strokeLinecap="round" strokeDasharray="2 30" />
      <g transform="translate(1400 640)"><Chip s={0.92} /></g>
    </svg>
    <Line parts={[['SPY ', C.cream], ['OR ', C.cream], ['WEAPON?', C.crimson]]} size={250} x={70} y={20} />
    <Stamp t="UNPROVEN" x={1400} y={980} size={70} rot={-4} />
  </Base>
);

// R2: the dossier (no face). Pair: "Jensen Huang Scandal: Who Started the Spy Claim?"
export const RepackR2: React.FC = () => (
  <Base gx="40%">
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(760 700) rotate(-5)">
        <rect x={-430} y={-300} width={860} height={600} fill="rgba(0,0,0,0.6)" transform="translate(24 26)" />
        <path d="M -430 -300 L -170 -300 L -130 -350 L 120 -350 L 160 -300 L 430 -300 L 430 300 L -430 300 Z" fill="#C9A66B" stroke="#0A0A0A" strokeWidth={10} />
        <rect x={-380} y={-250} width={760} height={500} fill={C.cream} stroke="#0A0A0A" strokeWidth={8} />
        {[-180, -110, -40, 30, 100, 170].map((y, i) => <rect key={y} x={-320} y={y} width={i % 2 ? 420 : 560} height={30} fill="#0A0A0A" opacity={i === 2 ? 1 : 0.22} />)}
        <g transform="translate(250 120) scale(0.34) rotate(10)"><Chip /></g>
      </g>
    </svg>
    <Stamp t="UNCONFIRMED" x={720} y={620} size={110} rot={-12} />
    <Line parts={[['WHO ', C.cream], ['SAID ', C.cream], ['SPY?', C.crimson]]} size={250} x={70} y={20} />
    <div style={{position: 'absolute', right: 56, bottom: 60, fontFamily: F.head, fontWeight: 700, fontSize: 60, letterSpacing: 5, color: C.cream, background: C.black, padding: '6px 24px'}}>NVIDIA · WASHINGTON</div>
  </Base>
);

// R3: the sealed chip boxes, one text line. Pair: "Nvidia CEO Scandal: The Sealed Chip Boxes in Malaysia"
export const RepackR3: React.FC = () => (
  <Base gx="35%">
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(640 1040) scale(1.55)"><Crates f={999} t0={0} n={6} sealed /></g>
    </svg>
    <Stamp t="CHINA?" x={640} y={640} size={140} rot={-10} />
    <Line parts={[['SEALED ', C.cream], ['CHIPS', C.crimson]]} size={250} x={70} y={20} />
    <div style={{position: 'absolute', right: 56, bottom: 60, fontFamily: F.head, fontWeight: 700, fontSize: 60, letterSpacing: 5, color: C.cream, background: C.black, padding: '6px 24px'}}>NVIDIA · MALAYSIA</div>
  </Base>
);
