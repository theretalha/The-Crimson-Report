import React from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';

// EP 004 chibi thumbnails v7 (owner request, Dec 5, 2026): heavier font (Anton), the headline sits BEHIND the character (a cut-out layer on top),
// and sticker "tags" on the picture. Several tag/font variants per thumbnail so the owner can choose.
// Plates: Google Flow. Cut-outs: tools/cutout.py (rembg).
if (typeof document !== 'undefined') {
  const h = delayRender('Loading thumbnail fonts');
  const face = new FontFace('Anton', `url(${staticFile('fonts/anton.woff2')}) format('woff2')`);
  document.fonts.add(face);
  face.load().then(() => continueRender(h)).catch(() => continueRender(h));
}
const RED = '#FF2A2A', YEL = '#FFD21F', WHITE = '#FFFFFF', BLK = '#0A0A0A';
type FontKey = 'anton' | 'impact' | 'arial';
const FONT: Record<FontKey, string> = {anton: 'Anton, Impact, sans-serif', impact: 'Impact, Anton, sans-serif', arial: '"Arial Black", Impact, sans-serif'};

const Layer: React.FC<{src: string; zoom?: number; ox?: string; oy?: string}> = ({src, zoom = 1, ox = '50%', oy = '50%'}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `${ox} ${oy}`}} />
  </AbsoluteFill>
);
const Words: React.FC<{lines: [string, string][]; size: number; x: number; y: number; font?: FontKey; rot?: number; stroke?: number}> = ({lines, size, x, y, font = 'anton', rot = 0, stroke = 16}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT[font], fontSize: size, lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: 2, transform: `rotate(${rot}deg)`, transformOrigin: 'left top'}}>
    {lines.map(([t, c], i) => (
      <div key={i} style={{color: c, WebkitTextStroke: `${stroke}px #000`, paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>{t}</div>
    ))}
  </div>
);
// sticker tag: a rounded label with a thick white outline, slightly rotated (the feed's "callout")
const Tag: React.FC<{text: string; x: number; y: number; bg?: string; fg?: string; size?: number; rot?: number; font?: FontKey}> = ({text, x, y, bg = RED, fg = WHITE, size = 70, rot = -6, font = 'anton'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, background: bg, color: fg, fontFamily: FONT[font], fontSize: size, lineHeight: 1, padding: `${size * 0.1}px ${size * 0.28}px`, borderRadius: size * 0.22, border: `${Math.max(6, size / 9)}px solid #fff`, boxShadow: '8px 10px 0 rgba(0,0,0,0.75)', whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</div>
);
const Burst: React.FC<{text: string; x: number; y: number; size?: number; bg?: string; fg?: string}> = ({text, x, y, size = 150, bg = YEL, fg = BLK}) => (
  <div style={{position: 'absolute', left: x, top: y, width: size * 1.7, height: size * 1.7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.anton, fontSize: size * 0.62, color: fg, textAlign: 'center', lineHeight: 0.95, whiteSpace: 'pre', background: bg, filter: 'drop-shadow(8px 10px 0 rgba(0,0,0,0.75))', clipPath: 'polygon(50% 0%, 61% 14%, 79% 8%, 82% 27%, 100% 32%, 90% 50%, 100% 68%, 82% 73%, 79% 92%, 61% 86%, 50% 100%, 39% 86%, 21% 92%, 18% 73%, 0% 68%, 10% 50%, 0% 32%, 18% 27%, 21% 8%, 39% 14%)'}}>{text}</div>
);
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string}> = ({x1, y1, x2, y2, c = RED}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 52;
  const p = (t: number) => [x2 - h * Math.cos(a + t), y2 - h * Math.sin(a + t)];
  const [ax, ay] = p(0.45), [bx, by] = p(-0.45);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {[['#000', 30, 0.65], [c, 18, 1]].map(([col, w, o], i) => (
        <g key={i} stroke={col as string} strokeWidth={w as number} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={o as number}><path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 40} ${(y1 + y2) / 2 - 40} ${x2} ${y2}`} /><path d={`M ${ax} ${ay} L ${x2} ${y2} L ${bx} ${by}`} /></g>
      ))}
    </svg>
  );
};
const Q: React.FC<{x: number; y: number; size?: number}> = ({x, y, size = 190}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT.anton, fontSize: size, color: YEL, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '8px 8px 0 rgba(0,0,0,0.8)', transform: 'rotate(10deg)'} as React.CSSProperties}>?</div>
);

const N3 = 'assets/ep004/thumbs/plate-n3.jpg', N3C = 'assets/ep004/thumbs/cut-n3.png';
const N2 = 'assets/ep004/thumbs/plate-n2.jpg', N2C = 'assets/ep004/thumbs/cut-n2.png';
const N1 = 'assets/ep004/thumbs/plate-n1.jpg', N1C = 'assets/ep004/thumbs/cut-n1.png';

// ---------------- N3 (T4): the worker and the magnet, headline behind them
export const V7N3a: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N3} />
    <Words lines={[['ONE MAGNET', WHITE], ['= 1 WEEK', YEL]]} size={300} x={520} y={150} />
    <Layer src={N3C} />
    <Tag text="LINE STOPPED" x={1330} y={690} size={86} rot={-5} />
    <Burst text={'1\nWEEK'} x={1560} y={40} size={120} />
  </AbsoluteFill>
);
export const V7N3b: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N3} />
    <Words lines={[['ONE', WHITE], ['MAGNET', YEL], ['= 1 WEEK', WHITE]]} size={250} x={780} y={40} font="impact" stroke={14} />
    <Layer src={N3C} />
    <Tag text="LICENCE HELD" x={1300} y={780} bg={YEL} fg={BLK} size={74} rot={4} font="impact" />
    <Q x={1700} y={300} />
  </AbsoluteFill>
);
export const V7N3c: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N3} />
    <Words lines={[['1 MAGNET', WHITE], ['1 WEEK DOWN', RED]]} size={235} x={430} y={190} font="arial" stroke={12} />
    <Layer src={N3C} />
    <Tag text="MADE IN CHINA?" x={60} y={840} bg={WHITE} fg={RED} size={70} rot={-4} font="arial" />
    <Arrow x1={560} y1={880} x2={620} y2={690} />
  </AbsoluteFill>
);

// ---------------- N2 (T5): the leader and the switch, headline behind him
export const V7N2a: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N2} />
    <Words lines={[['9 DAYS', YEL]]} size={520} x={560} y={40} />
    <Layer src={N2C} />
    <Tag text="JAN 1" x={1260} y={700} bg={BLK} fg={WHITE} size={78} rot={-4} />
    <Tag text="JAN 10" x={1470} y={820} size={78} rot={5} />
  </AbsoluteFill>
);
export const V7N2b: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N2} />
    <Words lines={[['THE', WHITE], ['SWITCH', RED]]} size={330} x={880} y={30} font="impact" stroke={14} />
    <Layer src={N2C} />
    <Tag text="ONE HAND" x={1280} y={800} bg={YEL} fg={BLK} size={74} rot={-4} font="impact" />
    <Q x={1730} y={640} size={170} />
  </AbsoluteFill>
);
export const V7N2c: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N2} />
    <Words lines={[['LIGHTS OFF', WHITE], ['IN 9 DAYS?', YEL]]} size={215} x={780} y={55} font="arial" stroke={12} />
    <Layer src={N2C} />
    <Tag text="DEFENSE + CARS" x={1020} y={850} bg={RED} fg={WHITE} size={64} rot={-3} font="arial" />
  </AbsoluteFill>
);

// ---------------- N1 (T6): the tug of war, headline behind the magnet and the rope
export const V7N1a: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N1} zoom={1.2} oy="75%" />
    <Words lines={[['BLINK FIRST?', WHITE]]} size={330} x={200} y={380} />
    <Layer src={N1C} zoom={1.2} oy="75%" />
    <Tag text="DEC 14 · G20" x={760} y={60} bg={YEL} fg={BLK} size={72} rot={-2} />
  </AbsoluteFill>
);
export const V7N1b: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N1} zoom={1.2} oy="75%" />
    <Words lines={[['WHO', WHITE], ['GIVES WAY?', YEL]]} size={290} x={280} y={20} font="impact" stroke={14} />
    <Layer src={N1C} zoom={1.2} oy="75%" />
    <Tag text="EXPECTED" x={90} y={720} bg={WHITE} fg={RED} size={64} rot={-6} font="impact" />
    <Tag text="EXPECTED" x={1520} y={700} bg={WHITE} fg={RED} size={64} rot={6} font="impact" />
  </AbsoluteFill>
);
export const V7N1c: React.FC = () => (
  <AbsoluteFill style={{background: BLK}}>
    <Layer src={N1} zoom={1.2} oy="75%" />
    <Words lines={[['THE MAGNET', WHITE], ['TUG OF WAR', RED]]} size={250} x={330} y={80} font="arial" stroke={12} />
    <Layer src={N1C} zoom={1.2} oy="75%" />
    <Burst text={'9\nDAYS'} x={820} y={650} size={110} bg={RED} fg={WHITE} />
  </AbsoluteFill>
);

// ---- Font test (owner, Dec 5, 2026: only the font changes for now; no cut-outs, no new tags). 3 thumbnails x 3 fonts.
const SC: Record<FontKey, number> = {anton: 1, impact: 1, arial: 0.82};
const Right: React.FC<{lines: [string, string][]; size: number; right: number; y: number; font: FontKey}> = ({lines, size, right, y, font}) => (
  <div style={{position: 'absolute', right, top: y, textAlign: 'right', fontFamily: FONT[font], fontSize: size, lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: 2}}>
    {lines.map(([t, c], i) => <div key={i} style={{color: c, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>{t}</div>)}
  </div>
);
const Centre: React.FC<{parts: [string, string][]; size: number; y: number; font: FontKey}> = ({parts, size, y, font}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT[font], fontSize: size, lineHeight: 1, whiteSpace: 'pre', letterSpacing: 2}}>
    {parts.map(([t, c], i) => <span key={i} style={{color: c, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>{t}</span>)}
  </div>
);
export const FONT_TEST = (['N3', 'N2', 'N1'] as const).flatMap((n) => (['anton', 'impact', 'arial'] as FontKey[]).map((f) => ({id: `Thumb-E4F-${n}-${f}`, C: () => {
  const k = SC[f];
  return (
    <AbsoluteFill style={{background: BLK}}>
      {n === 'N3' && <><Layer src={N3} /><Right lines={[['ONE MAGNET', WHITE], ['= 1 WEEK', YEL]]} size={200 * k} right={45} y={25} font={f} /></>}
      {n === 'N2' && <><Layer src={N2} /><Right lines={[['9', YEL], ['DAYS', WHITE]]} size={270 * k} right={60} y={5} font={f} /></>}
      {n === 'N1' && <><Layer src={N1} zoom={1.2} oy="75%" /><Centre parts={[['BLINK ', WHITE], ['FIRST?', YEL]]} size={250 * k} y={0} font={f} /></>}
    </AbsoluteFill>
  );
}})));


// ---- FINAL text (owner, Dec 5, 2026): Anton; no "9 DAYS", no "BLINK FIRST?", no "= 1 WEEK".
export const FinalN3: React.FC = () => (<AbsoluteFill style={{background: BLK}}><Layer src={N3} /><Right lines={[['ONE MAGNET', WHITE], ['STOPPED FORD', YEL]]} size={152} right={35} y={30} font="anton" /></AbsoluteFill>);
export const FinalN2: React.FC = () => (<AbsoluteFill style={{background: BLK}}><Layer src={N2} /><Right lines={[['ONE SWITCH.', WHITE], ['LIGHTS OUT?', YEL]]} size={170} right={45} y={20} font="anton" /></AbsoluteFill>);
export const FinalN1: React.FC = () => (<AbsoluteFill style={{background: BLK}}><Layer src={N1} zoom={1.2} oy="75%" /><Centre parts={[['WHO ', WHITE], ['BACKS DOWN?', YEL]]} size={235} y={0} font="anton" /></AbsoluteFill>);
