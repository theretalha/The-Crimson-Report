import React from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';
import {WorldMap, useMap} from './kit/effects/map/WorldMap';

// EP 009 thumbnails (packaging.md concepts A/B/C; skill crimson-thumbnail-strategy, DIRECTOR-NOTES 61, 65).
// Title (lead): "Huawei vs Nvidia: Why China's AI Giants Are Switching" -> no thumbnail word repeats a title content word.
// No generated plates: drawn in the studio. The only person is Jensen Huang's real photo
// (Peter Dasilva / European Union, CC BY 4.0, Wikimedia Commons), black and white, no eye bar (he is not accused).
if (typeof document !== 'undefined') {
  const h = delayRender('Loading thumbnail fonts');
  const face = new FontFace('Anton', `url(${staticFile('fonts/anton.woff2')}) format('woff2')`);
  document.fonts.add(face);
  const lg = new FontFace('Luckiest Guy', `url(${staticFile('fonts/LuckiestGuy-Regular.ttf')})`);
  document.fonts.add(lg);
  Promise.all([face.load(), lg.load()]).then(() => continueRender(h)).catch(() => continueRender(h));
}
const RED = '#FF2A2A', YEL = '#FFD21F', WHITE = '#FFFFFF', INK = '#0A0A0E';
const FONT = "'Luckiest Guy', Anton, Impact, sans-serif"; // owner pick (Dec 7): Luckiest Guy, Google Fonts, OFL/Apache

const Words: React.FC<{lines: [string, string, number?][]; size: number; x: number; y: number; rot?: number; align?: 'left' | 'center'}> = ({lines, size, x, y, rot = 0, align = 'left'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, lineHeight: 0.98, whiteSpace: 'nowrap', letterSpacing: 2, textAlign: align, transform: `rotate(${rot}deg)`, transformOrigin: 'left top'}}>
    {lines.map(([t, c, k], i) => (
      <div key={i} style={{fontSize: size * (k ?? 1), color: c, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>{t}</div>
    ))}
  </div>
);

// A chip package seen from the top: substrate, die, gold pins. hbm = 4 memory slots (true = filled).
const Chip: React.FC<{x: number; y: number; s: number; die?: string; hbm?: boolean[]; glow?: string}> = ({x, y, s, die = '#1d2430', hbm, glow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <rect x={-330} y={-330} width={660} height={660} rx={80} fill={glow} opacity={0.35} filter="url(#blur)" />}
    {[-1, 1].map((sd) => Array.from({length: 9}, (_, i) => -200 + i * 50).map((p) => (
      <g key={`${sd}${p}`}>
        <rect x={p - 9} y={sd > 0 ? 260 : -300} width={18} height={40} rx={5} fill="#E8B84A" stroke={INK} strokeWidth={5} />
        <rect x={sd > 0 ? 260 : -300} y={p - 9} width={40} height={18} rx={5} fill="#E8B84A" stroke={INK} strokeWidth={5} />
      </g>
    )))}
    <rect x={-270} y={-270} width={540} height={540} rx={34} fill="#1F5A3A" stroke={INK} strokeWidth={14} />
    <rect x={-250} y={-250} width={500} height={500} rx={24} fill="none" stroke="#2F7A52" strokeWidth={6} />
    <rect x={-120} y={-150} width={240} height={300} rx={14} fill={die} stroke={INK} strokeWidth={12} />
    <path d="M -96 -120 L 70 -120" stroke="#5d6b80" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
    {hbm && [[-200, -95], [-200, 95], [200, -95], [200, 95]].map(([hx, hy], i) => {
      const on = hbm[i];
      return (
        <g key={i}>
          <rect x={hx - 52} y={hy - 70} width={104} height={140} rx={10} fill={on ? '#8FA3BF' : '#05070a'} stroke={on ? INK : RED} strokeWidth={on ? 10 : 9} strokeDasharray={on ? undefined : '18 12'} />
          {on && [0, 1, 2, 3].map((k) => <rect key={k} x={hx - 40} y={hy - 58 + k * 30} width={80} height={20} rx={4} fill="#C9D6E8" stroke={INK} strokeWidth={4} />)}
        </g>
      );
    })}
  </g>
);

const Lock: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -10 L -70 -90 A 70 70 0 0 1 70 -90 L 70 -10" fill="none" stroke="#C9CFD8" strokeWidth={34} strokeLinecap="round" />
    <path d="M -70 -10 L -70 -90 A 70 70 0 0 1 70 -90 L 70 -10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    <rect x={-120} y={-20} width={240} height={200} rx={26} fill={RED} stroke={INK} strokeWidth={14} />
    <rect x={-100} y={0} width={70} height={160} rx={14} fill="#ff6a6a" opacity={0.5} />
    <circle cx={0} cy={60} r={26} fill={INK} />
    <path d="M -12 70 L 12 70 L 18 128 L -18 128 Z" fill={INK} />
  </g>
);

// ===================== A: the closed loophole (map: China -> Malaysia data line, padlock over the sea). Text LOOPHOLE CLOSED
const LoopholeOverlay: React.FC = () => {
  const {project, zoom} = useMap();
  const a = project([113.9, 22.5]); // Shenzhen
  const b = project([103.7, 1.5]); // Johor, Malaysia
  const mx = (a[0] + b[0]) / 2 + 60 / zoom, my = (a[1] + b[1]) / 2 - 10 / zoom;
  const ctrl: [number, number] = [mx + 110 / zoom, my - 40 / zoom];
  const w = 14 / zoom;
  const lp = project([110.4, 12.6]);
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${ctrl[0]} ${ctrl[1]} ${b[0]} ${b[1]}`} fill="none" stroke="#7FD9FF" strokeWidth={w * 2.2} opacity={0.25} />
      <path d={`M ${a[0]} ${a[1]} Q ${ctrl[0]} ${ctrl[1]} ${b[0]} ${b[1]}`} fill="none" stroke={WHITE} strokeWidth={w} strokeDasharray={`${w * 1.6} ${w * 1.4}`} strokeLinecap="round" />
      {[a, b].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={20 / zoom} fill={i ? WHITE : YEL} stroke={INK} strokeWidth={6 / zoom} />)}
      <g transform={`translate(${lp[0]} ${lp[1]}) scale(${1 / zoom})`}>
        <path d="M -150 -150 L 150 150 M 150 -150 L -150 150" stroke={RED} strokeWidth={0} />
        <Lock x={0} y={-30} s={1.25} />
      </g>
    </g>
  );
};
export const ThumbE9A: React.FC = () => (
  <AbsoluteFill style={{background: '#071524', overflow: 'hidden'}}>
    <WorldMap from={{center: [104, 13], zoom: 4.6}} highlight={['China', 'Malaysia']} ocean="#08203a" land="#2A4E78" graticule>
      <LoopholeOverlay />
    </WorldMap>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)'}} />
    <Words lines={[['LOOPHOLE', WHITE], ['CLOSED', RED, 1.08]]} size={200} x={70} y={60} rot={-2} />
  </AbsoluteFill>
);

// ===================== B: 95% -> 0 (lead). Huang's real photo + his own figure.
export const ThumbE9B: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(100deg, #0c0c10 0%, #16161c 46%, #3a0a10 100%)', overflow: 'hidden'}}>
    <Img src={staticFile('assets/ep009/photos/jensen-huang.jpg')} style={{position: 'absolute', left: -40, top: 0, width: 860, height: 1080, objectFit: 'cover', objectPosition: '50% 18%', filter: 'grayscale(1) contrast(1.25) brightness(0.95)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(12,12,16,0.85) 42%, rgba(12,12,16,0) 44%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><filter id="blur"><feGaussianBlur stdDeviation="40" /></filter></defs>
      <path d="M 820 0 L 790 180 L 840 330 L 780 520 L 830 700 L 790 880 L 820 1080" fill="none" stroke={RED} strokeWidth={14} strokeLinejoin="round" />
      {/* crimson-lit chip rising behind the numbers */}
      <g opacity={0.95}><Chip x={1330} y={730} s={0.52} die="#2a0c10" glow={RED} /></g>
      {/* hand-drawn circle round the 0 */}
      <path d="M 1740 150 C 1880 160 1900 330 1870 420 C 1830 540 1650 550 1610 440 C 1570 330 1600 170 1760 165" fill="none" stroke={YEL} strokeWidth={16} strokeLinecap="round" />
      <g transform="translate(1520 330)"><path d="M -40 0 L 60 0" stroke="#000" strokeWidth={46} strokeLinecap="round" /><path d="M 30 -50 L 90 0 L 30 50" fill="none" stroke="#000" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M -40 0 L 60 0" stroke={YEL} strokeWidth={24} strokeLinecap="round" /><path d="M 30 -50 L 90 0 L 30 50" fill="none" stroke={YEL} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
    <Words lines={[['95%', WHITE]]} size={265} x={840} y={150} />
    <Words lines={[['0', RED]]} size={300} x={1660} y={140} />
    <div style={{position: 'absolute', left: 40, top: 960, fontFamily: FONT, fontSize: 58, color: WHITE, letterSpacing: 3, WebkitTextStroke: '8px #000', paintOrder: 'stroke fill'} as React.CSSProperties}>HIS OWN NUMBERS</div>
  </AbsoluteFill>
);

// ===================== C: the missing piece (chip with three empty memory slots, tweezers holding one stack). Text MISSING PIECE?
export const ThumbE9C: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 55%, #1b2c48 0%, #0b1424 55%, #04070d 100%)', overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><filter id="blur"><feGaussianBlur stdDeviation="40" /></filter></defs>
      {Array.from({length: 7}, (_, i) => <rect key={i} x={40 + i * 280} y={120} width={200} height={760} fill="#0f1b2e" stroke="#1d2e48" strokeWidth={6} opacity={0.6} />)}
      <Chip x={1180} y={560} s={1.2} die="#1d2430" hbm={[true, false, false, false]} glow="#3d7bff" />
      {/* tweezers holding a memory stack just short of the empty slot */}
      <g transform="translate(1660 300) rotate(28)">
        <path d="M 0 0 L 420 -40 L 430 -10 L 10 40 Z" fill="#C9CFD8" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M 0 60 L 420 70 L 420 100 L 0 100 Z" fill="#AEB6C2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <g transform="translate(-70 50) rotate(-28)">
          <rect x={-62} y={-84} width={124} height={168} rx={10} fill="#8FA3BF" stroke={INK} strokeWidth={10} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-48} y={-70 + k * 36} width={96} height={24} rx={4} fill="#C9D6E8" stroke={INK} strokeWidth={4} />)}
        </g>
      </g>
      <path d="M 1400 340 C 1530 330 1560 460 1490 520 C 1420 580 1330 520 1340 430" fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" />
    </svg>
    <Words lines={[['MISSING', WHITE], ['PIECE?', YEL, 1.05]]} size={210} x={60} y={70} rot={-2} />
  </AbsoluteFill>
);

// ===================== Chibi set (packaging.md "Chibi set"): generated no-text plates + studio text. Plates in assets/ep009/thumbs/.
const Plate: React.FC<{src: string}> = ({src}) => <Img src={staticFile(`assets/ep009/thumbs/${src}`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover'}} />;
const Neon: React.FC<{x: number; y: number; w: number; h: number; t: string; c: string; bg: string; size: number}> = ({x, y, w, h, t, c, bg, size}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: bg, border: `8px solid ${c}`, borderRadius: 14, boxShadow: `0 0 40px ${c}, inset 0 0 30px ${c}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: size, letterSpacing: 6, color: c, textShadow: `0 0 24px ${c}`}}>{t}</div>
);
const Stamp: React.FC<{t: string; x: number; y: number; r?: number}> = ({t, x, y, r = -6}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg)`, border: `10px solid ${RED}`, background: 'rgba(0,0,0,0.65)', color: RED, fontFamily: FONT, fontSize: 70, letterSpacing: 6, padding: '2px 26px'}}>{t}</div>
);

// D (lead): face-off. Text 95% -> 0 + hedge stamp (95% is Huang's own figure).
export const ThumbE9D: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-d.jpg" />
    <div style={{position: 'absolute', left: 840, top: -140, width: 1080, height: 700, background: 'radial-gradient(ellipse closest-side at 50% 50%, rgb(37,34,40) 62%, rgba(37,34,40,0) 100%)'}} />
    <div style={{position: 'absolute', left: 930, top: 40, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 235, lineHeight: 1}}>
      <span style={{color: WHITE, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>95%</span>
      <span style={{color: YEL, fontSize: 170, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill'} as React.CSSProperties}>→</span>
      <span style={{color: RED, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>0</span>
    </div>
    <Stamp t="HIS CLAIM" x={1330} y={330} />
  </AbsoluteFill>
);

// E: customers walking out. Plate signs (NVIDIA / DOMESTIC CHIPS, cartons CHIPS) were edited in the image generator.
export const ThumbE9E: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0b10', overflow: 'hidden'}}>
    <Plate src="plate-e.jpg" />
    {[['TENCENT', 905, 480], ['ALIBABA', 1175, 330], ['BYTEDANCE', 1440, 385]].map(([t, x, y]) => (
      <div key={t as string} style={{position: 'absolute', left: x as number, top: y as number}}>
        <div style={{background: '#fff', color: '#0A0A0E', border: '7px solid #000', borderRadius: 14, fontFamily: FONT, fontSize: 46, letterSpacing: 2, padding: '2px 18px', boxShadow: '6px 6px 0 rgba(0,0,0,0.7)', whiteSpace: 'nowrap'}}>{t}</div>
        <div style={{width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: '22px solid #000', margin: '0 0 0 36px'}} />
      </div>
    ))}
    <Words lines={[['WALKING', WHITE]]} size={190} x={60} y={36} rot={-2} />
    <div style={{position: 'absolute', left: 905, top: 30, transform: 'rotate(-2deg)', fontFamily: FONT, fontSize: 215, lineHeight: 0.98, letterSpacing: 2, color: YEL, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '12px 12px 0 rgba(0,0,0,0.85)'} as React.CSSProperties}>OUT?</div>
  </AbsoluteFill>
);

// F: the missing piece.
export const ThumbE9F: React.FC = () => (
  <AbsoluteFill style={{background: '#04070d', overflow: 'hidden'}}>
    <Plate src="plate-f.jpg" />
    <Words lines={[['MISSING', WHITE], ['PIECE?', YEL, 1.05]]} size={175} x={50} y={36} rot={-2} />
  </AbsoluteFill>
);
