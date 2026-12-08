import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './kit/theme';

// EP 004 thumbnails v4 (packaging.md; DIRECTOR-NOTES 61, 65). Built after studying the YouTube home feed and Johnny Harris / MagnatesMedia / Vox /
// PolyMatter thumbnails (Dec 4, 2026): brighter and more saturated, bigger faces, 2-3 huge words with a thick black outline and ONE yellow/red key word,
// a hand-drawn red circle or arrow on the thing that matters. Generated no-text plates (Google Flow) + studio text and real photos.
const RED = '#FF2A2A', YEL = '#FFD21F', WHITE = '#FFFFFF';
const Plate: React.FC<{src: string}> = ({src}) => (
  <AbsoluteFill>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(1.22) saturate(1.35) contrast(1.1)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>
);
const Words: React.FC<{lines: [string, string][]; size: number; x: number; y: number}> = ({lines, size, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: F.display, fontSize: size, lineHeight: 0.92, whiteSpace: 'nowrap', letterSpacing: 3}}>
    {lines.map(([t, c], i) => (
      <div key={i} style={{color: c, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '10px 10px 0 rgba(0,0,0,0.8)'} as React.CSSProperties}>{t}</div>
    ))}
  </div>
);
const Circle: React.FC<{cx: number; cy: number; rx: number; ry: number; rot?: number}> = ({cx, cy, rx, ry, rot = -6}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} fill="none" stroke="#000" strokeWidth={26} opacity={0.6} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} fill="none" stroke={RED} strokeWidth={16} strokeDasharray="1400 60" strokeLinecap="round" />
  </svg>
);
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 46;
  const p = (t: number) => [x2 - h * Math.cos(a + t), y2 - h * Math.sin(a + t)];
  const [ax, ay] = p(0.45), [bx, by] = p(-0.45);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {[['#000', 26, 0.6], [RED, 16, 1]].map(([c, w, o], i) => (
        <g key={i} stroke={c as string} strokeWidth={w as number} strokeLinecap="round" fill="none" opacity={o as number}><path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 30} ${(y1 + y2) / 2 - 30} ${x2} ${y2}`} /><path d={`M ${ax} ${ay} L ${x2} ${y2} L ${bx} ${by}`} /></g>
      ))}
    </svg>
  );
};
const Face: React.FC<{src: string; x: number; y: number; w: number; h: number; tint: string; pos?: string}> = ({src, x, y, w, h, tint, pos = 'center 16%'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', boxShadow: `0 0 0 10px ${WHITE}, 18px 20px 0 10px rgba(0,0,0,0.7)`}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: 'grayscale(1) contrast(1.35) brightness(1.05)'}} />
    <div style={{position: 'absolute', inset: 0, background: tint, mixBlendMode: 'soft-light'}} />
  </div>
);

// C (lead): ONE MAGNET. ONE WEEK. Pair: T1
export const ThumbE4C: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Plate src="assets/ep004/thumbs/plate-c.jpg" />
    <Circle cx={1600} cy={600} rx={360} ry={165} />
    <Words lines={[['ONE MAGNET.', WHITE], ['ONE WEEK.', YEL]]} size={215} x={880} y={30} />
  </AbsoluteFill>
);

// B: BLINK FIRST? Two real photos kept apart (they are only "expected" at the G20), the magnet in the crack. Pair: T1 or T2
export const ThumbE4B: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Plate src="assets/ep004/thumbs/plate-b.jpg" />
    <Face src="assets/ep004/photos/donald-trump.jpg" x={30} y={235} w={760} h={845} tint="rgba(40,110,255,0.55)" />
    <Face src="assets/ep004/photos/xi-jinping.jpg" x={1130} y={235} w={760} h={845} tint="rgba(255,140,20,0.55)" />
    <Circle cx={960} cy={560} rx={150} ry={190} rot={8} />
    <Words lines={[['BLINK ', WHITE]]} size={235} x={445} y={0} />
    <Words lines={[['FIRST?', YEL]]} size={235} x={915} y={0} />
  </AbsoluteFill>
);

// A: WHO PULLS IT? Pair: T1 or T2
export const ThumbE4A: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Plate src="assets/ep004/thumbs/plate-a.jpg" />
    <Circle cx={600} cy={430} rx={175} ry={270} rot={4} />
    <Words lines={[['WHO PULLS', WHITE], ['IT?', YEL]]} size={235} x={920} y={25} />
    <Arrow x1={1130} y1={520} x2={760} y2={470} />
  </AbsoluteFill>
);

// ---- Chibi set v6 (packaging.md, DIRECTOR-NOTES 66): feed-style caricature plates from Google Flow + studio text.
const Chibi: React.FC<{src: string; zoom?: number; ox?: string; oy?: string}> = ({src, zoom = 1, ox = '50%', oy = '50%'}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `${ox} ${oy}`, filter: 'saturate(1.12) contrast(1.05)'}} />
  </AbsoluteFill>
);
// N3 (lead): ONE MAGNET = 1 WEEK. Pair: T4
export const ThumbE4N3: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Chibi src="assets/ep004/thumbs/plate-n3.jpg" />
    <Words lines={[['ONE MAGNET', WHITE], ['= 1 WEEK', YEL]]} size={215} x={1000} y={25} />
  </AbsoluteFill>
);
// N2: 9 DAYS. Pair: T5
export const ThumbE4N2: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Chibi src="assets/ep004/thumbs/plate-n2.jpg" />
    <Words lines={[['9', YEL], ['DAYS', WHITE]]} size={285} x={1250} y={20} />
  </AbsoluteFill>
);
// N1: BLINK FIRST? Pair: T6
export const ThumbE4N1: React.FC = () => (
  <AbsoluteFill style={{background: '#050506'}}>
    <Chibi src="assets/ep004/thumbs/plate-n1.jpg" zoom={1.2} oy="75%" />
    <Words lines={[['BLINK ', WHITE]]} size={250} x={430} y={0} />
    <Words lines={[['FIRST?', YEL]]} size={250} x={960} y={0} />
  </AbsoluteFill>
);
