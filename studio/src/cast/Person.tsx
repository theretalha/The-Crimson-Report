import React from 'react';

// Cast rig (DIRECTOR-NOTES 76, Dec 11, 2026): a simple 2D cartoon person for acted scenes. Round head, big eyes, thick ink lines,
// flat colours. Drawn front-on around its own origin: (0, 0) = the middle of the desk line under the chest; the head sits at y ≈ -370.
// Generic people only, or a trait caricature AFTER the real photo card (R-REALPIC). Never a likeness of a real face.

export const INK = '#16161A';

export type Look = {
  skin: string; skinD: string;   // face, shade
  hair: string; hairStyle: 'neat' | 'messy' | 'bald' | 'bob';
  shirt: string; shirtD: string;
  glasses?: boolean; tie?: string; collar?: string;
  hood?: string;      // cleanroom hood colour (covers the hair)
  mask?: string;      // face mask colour (covers the mouth)
  hardhat?: string;   // hard hat colour
};

export type Face = {
  look: [number, number];   // pupil offset -1..1 (x right, y down)
  lid: number;              // 0 open .. 1 closed (tired ≈ 0.35, blink = 1)
  worry: number;            // 0 calm .. 1 brows up in the middle, mouth down
  shock: number;            // 0 .. 1 eyes wide, small round mouth
  mouth: number;            // 0 closed .. 1 open (talking); from lipsync.ts mouthAt()
  round?: number;           // 0 wide .. 1 round mouth shape (varies while talking)
  sweat: number;            // 0 none .. 1 a full drop on the temple
  bags?: boolean;           // tired eye bags
  tilt?: number;            // head tilt in degrees
};

// Arms: shoulder -> elbow -> hand, in the person's own coordinates. Presets mixed with mixArms().
export type Arm = [number, number, number, number];   // elbow x, y, hand x, y
export type Arms = {l: Arm; r: Arm};
export const ARMS: Record<'rest' | 'type' | 'hold' | 'head' | 'point', Arms> = {
  rest: {l: [-190, -70, -120, 10], r: [190, -70, 120, 10]},
  type: {l: [-185, -60, -70, -20], r: [185, -60, 70, -20]},
  hold: {l: [-185, -60, -70, -20], r: [215, -120, 120, -300]},
  head: {l: [-235, -300, -112, -500], r: [235, -300, 112, -500]},
  point: {l: [-185, -60, -90, -10], r: [250, -160, 360, -250]},
};
export const mixArms = (a: Arms, b: Arms, u: number): Arms => {
  const m = (p: Arm, q: Arm) => p.map((v, i) => v + (q[i] - v) * u) as Arm;
  return {l: m(a.l, b.l), r: m(a.r, b.r)};
};

const Limb: React.FC<{sx: number; sy: number; a: Arm; look: Look; holding?: React.ReactNode}> = ({sx, sy, a, look, holding}) => {
  const [ex, ey, hx, hy] = a;
  const d = `M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" />
      <path d={d} fill="none" stroke={look.shirt} strokeWidth={52} strokeLinecap="round" />
      {holding && <g transform={`translate(${hx} ${hy - 92})`}>{holding}</g>}
      <circle cx={hx} cy={hy} r={29} fill={look.skin} stroke={INK} strokeWidth={6} />
      <path d={`M ${hx - 14} ${hy - 6} q 14 -8 28 0`} fill="none" stroke={look.skinD} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

const Eye: React.FC<{x: number; f: Face; look: Look}> = ({x, f, look}) => {
  const ry = 27 + f.shock * 8, rx = 23 + f.shock * 5;
  const lid = Math.min(1, Math.max(0, f.lid * (1 - f.shock)));
  const px = f.look[0] * 9, py = f.look[1] * 8 + lid * 6;
  const y = -378;
  const id = `eye-clip-${x}`;
  return (
    <g>
      <defs><clipPath id={id}><ellipse cx={x} cy={y} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#FBF8F2" stroke={INK} strokeWidth={5} />
      <g clipPath={`url(#${id})`}>
        <circle cx={x + px} cy={y + py} r={11 - f.shock * 2} fill={INK} />
        <circle cx={x + px + 4} cy={y + py - 4} r={3.2} fill="#fff" />
        {/* upper lid: skin falls over the eye */}
        <rect x={x - rx - 4} y={y - ry - 4} width={rx * 2 + 8} height={(ry * 2 + 8) * lid} fill={look.skin} />
      </g>
      {lid > 0.05 && <path d={`M ${x - rx} ${y - ry + (ry * 2) * lid} Q ${x} ${y - ry + (ry * 2) * lid + 5} ${x + rx} ${y - ry + (ry * 2) * lid}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      {f.bags && <path d={`M ${x - 18} ${y + ry + 7} Q ${x} ${y + ry + 15} ${x + 18} ${y + ry + 7}`} fill="none" stroke={look.skinD} strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};

const Hair: React.FC<{look: Look}> = ({look}) => {
  const s = {fill: look.hair, stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const};
  if (look.hairStyle === 'bald') return null;
  if (look.hairStyle === 'bob') return <path d="M -138 -330 Q -150 -500 0 -512 Q 150 -500 138 -330 Q 120 -420 40 -440 Q -40 -446 -96 -404 Q -124 -380 -138 -330 Z" {...s} />;
  if (look.hairStyle === 'messy') return <path d="M -128 -390 Q -150 -470 -90 -500 Q -60 -530 -10 -514 Q 30 -540 70 -512 Q 130 -506 136 -440 Q 140 -410 128 -388 Q 110 -440 60 -452 L 40 -430 L 20 -456 Q -40 -470 -80 -440 L -96 -416 Z" {...s} />;
  // neat: short, side part
  return <path d="M -130 -392 Q -140 -488 -40 -506 Q 60 -520 118 -474 Q 140 -450 132 -392 Q 120 -440 70 -456 Q 20 -470 -20 -460 L -60 -470 Q -110 -450 -130 -392 Z" {...s} />;
};

export const Person: React.FC<{look: Look; face: Face; arms: Arms; breathe?: number; holdR?: React.ReactNode}> = ({look, face, arms, breathe = 0, holdR}) => {
  const tilt = face.tilt ?? 0;
  const worryBrow = face.worry * 12;
  const mouthOpen = Math.max(face.mouth, face.shock * 0.7);
  return (
    <g>
      {/* torso */}
      <g transform={`translate(0 ${breathe * 3})`}>
        <path d="M -175 40 Q -182 -150 -120 -210 Q -60 -236 0 -238 Q 60 -236 120 -210 Q 182 -150 175 40 Z" fill={look.shirt} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -120 -180 Q -128 -60 -112 40" fill="none" stroke={look.shirtD} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        {/* collar */}
        <path d="M -52 -232 L 0 -170 L 52 -232" fill={look.collar ?? '#F4F1EA'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {look.tie && <path d="M 0 -170 L -18 -140 L 0 -40 L 18 -140 Z" fill={look.tie} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      </g>
      {/* neck */}
      <rect x={-34} y={-270} width={68} height={60} fill={look.skinD} stroke={INK} strokeWidth={6} />
      {/* head */}
      <g transform={`rotate(${tilt} 0 -270)`}>
        <ellipse cx={-128} cy={-368} rx={20} ry={30} fill={look.skin} stroke={INK} strokeWidth={6} />
        <ellipse cx={128} cy={-368} rx={20} ry={30} fill={look.skin} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-372} rx={128} ry={136} fill={look.skin} stroke={INK} strokeWidth={7} />
        <path d="M -96 -300 Q -60 -262 0 -258 Q 60 -262 96 -300" fill="none" stroke={look.skinD} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        {look.hood ? <path d="M -150 -330 Q -170 -540 0 -548 Q 170 -540 150 -330 L 150 -250 L 120 -250 Q 128 -420 0 -440 Q -128 -420 -120 -250 L -150 -250 Z" fill={look.hood} stroke={INK} strokeWidth={7} strokeLinejoin="round" /> : <Hair look={look} />}
        {look.hardhat && <g><path d="M -150 -440 Q -140 -560 0 -566 Q 140 -560 150 -440 Z" fill={look.hardhat} stroke={INK} strokeWidth={7} /><rect x={-176} y={-450} width={352} height={24} rx={10} fill={look.hardhat} stroke={INK} strokeWidth={6} /></g>}
        <Eye x={-46} f={face} look={look} />
        <Eye x={46} f={face} look={look} />
        {/* brows: the inner ends lift with worry, rise with shock */}
        <g stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d={`M -76 ${-422 - face.shock * 14} Q -50 ${-432 - face.shock * 14} -20 ${-424 - worryBrow - face.shock * 14}`} />
          <path d={`M 76 ${-422 - face.shock * 14} Q 50 ${-432 - face.shock * 14} 20 ${-424 - worryBrow - face.shock * 14}`} />
        </g>
        {look.glasses && (
          <g fill="none" stroke={INK} strokeWidth={5}>
            <circle cx={-46} cy={-378} r={38} /><circle cx={46} cy={-378} r={38} />
            <path d="M -8 -382 Q 0 -390 8 -382 M -84 -384 L -122 -392 M 84 -384 L 122 -392" />
            <path d="M -66 -400 L -52 -410 M 26 -400 L 40 -410" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
          </g>
        )}
        {/* nose */}
        <path d="M -4 -350 Q -14 -326 0 -322 Q 10 -322 12 -330" fill="none" stroke={look.skinD} strokeWidth={5} strokeLinecap="round" />
        {/* mouth */}
        {look.mask ? <path d="M -96 -334 Q 0 -348 96 -334 L 88 -276 Q 0 -244 -88 -276 Z" fill={look.mask} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          : mouthOpen > 0.08
          ? (() => { const r = face.round ?? 0.4; const rx = (24 - r * 10) * (0.7 + mouthOpen * 0.5) - face.shock * 4; const ry = 4 + mouthOpen * (12 + r * 6);
              return <g><ellipse cx={0} cy={-292} rx={rx} ry={ry} fill="#5A1E1E" stroke={INK} strokeWidth={5} />{mouthOpen > 0.45 && <path d={`M ${-rx * 0.6} ${-292 + ry * 0.45} Q 0 ${-292 + ry * 0.1} ${rx * 0.6} ${-292 + ry * 0.45}`} fill="#D9686A" />}{mouthOpen > 0.3 && <rect x={-rx * 0.55} y={-292 - ry + 3} width={rx * 1.1} height={Math.min(7, ry * 0.4)} fill="#fff" />}</g>; })()
          : <path d={`M -24 -290 Q 0 ${-290 - 10 + face.worry * 18} 24 -290`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
        {/* sweat drop */}
        {face.sweat > 0.02 && (
          <g transform={`translate(112 ${-450 + face.sweat * 26}) scale(${0.4 + face.sweat * 0.6})`}>
            <path d="M 0 -26 Q 16 -2 14 10 Q 10 24 0 24 Q -10 24 -14 10 Q -16 -2 0 -26 Z" fill="#8FD3F4" stroke={INK} strokeWidth={5} />
            <path d="M -5 4 Q -6 14 2 16" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
      </g>
      {/* arms on top of the torso */}
      <Limb sx={-150} sy={-190} a={arms.l} look={look} />
      <Limb sx={150} sy={-190} a={arms.r} look={look} holding={holdR} />
    </g>
  );
};
