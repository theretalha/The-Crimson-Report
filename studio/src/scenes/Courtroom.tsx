import React from 'react';
import {Easing, interpolate} from 'remotion';

// EP 008: a full animated Senate hearing room, drawn in flat vector (no stock picture, DIRECTOR-NOTES 63). 1920 x 1080 stage.
// Back wall with seal, flags, clock and pendant lamps; a dais of seven senators (idle breathing, head turns, papers, the speaker's mouth moves);
// the witness table with Huang, two aides whispering and a water glass; a press gallery whose cameras flash. `build` = frame the room is drawn
// in over (0 = already built). `who` = which senator speaks ('witness' = Huang, a number = senator index, -1 = nobody).
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const E = Easing.out(Easing.cubic);
const PAPER = '#F2EEE6';
const ink = '#0A0A0A';
const MOOD: Record<string, {base: string; deep: string}> = {
  navy: {base: '#12304F', deep: '#071524'}, slate: {base: '#34414E', deep: '#171E26'}, forest: {base: '#17402F', deep: '#08170F'}, plum: {base: '#3E1B4A', deep: '#180A1E'},
};
const SKIN = ['#D9AE8F', '#C48E6E', '#E6C3A5', '#A87355', '#D2A184', '#8D5E43', '#E0B99B'];
const HAIR = ['#CFCFCF', '#2A2420', '#8E8E8E', '#4A3A2E', '#E8E8E8', '#1C1C1C', '#A9A39A'];
const SUIT = ['#1B2230', '#262B38', '#1F2733', '#2D2630', '#202A35', '#2A2F3A', '#1D2431'];
const TIE = ['#C4151C', '#2B4C7E', '#7A0C10', '#CFC9BB', '#C4151C', '#3E5C88', '#9B1218'];
export const SEN_X = [330, 540, 750, 960, 1170, 1380, 1590];

const ph = (f: number, i: number, p = 1) => Math.sin(f / 22 + i * 1.7) * p;
const rise = (f: number, build: number, at: number, len = 18) => (build <= 0 ? 1 : interpolate(f, [at, at + len], [0, 1], {...cl, easing: E}));

const Senator: React.FC<{i: number; f: number; build: number; speaking: boolean}> = ({i, f, build, speaking}) => {
  const x = SEN_X[i];
  const r = rise(f, build, 24 + i * 6);
  const dip = Math.max(0, Math.sin(f / 70 + i * 2.1)) > 0.93 ? 8 : 0;                              // glances down at papers now and then
  const turn = ph(f, i, 3) + (speaking ? Math.sin(f / 9) * 2.5 : 0);
  const mouth = speaking ? 3 + Math.abs(Math.sin(f / 4.2)) * 7 : 1.5;
  const blink = (f + i * 37) % 130 < 4 ? 0.5 : 6;
  const y0 = 640 + (1 - r) * 90;
  const breathe = Math.sin(f / 30 + i) * 1.6;
  return (
    <g transform={`translate(${x} ${y0})`} opacity={r}>
      {/* torso */}
      <path d={`M -86 0 L -78 -78 Q -70 -112 -30 -118 L 30 -118 Q 70 -112 78 -78 L 86 0 Z`} fill={SUIT[i]} transform={`translate(0 ${breathe})`} />
      <path d="M -24 -118 L 0 -64 L 24 -118 Z" fill={PAPER} opacity={0.92} />
      <path d="M -6 -108 L 6 -108 L 10 -66 L 0 -56 L -10 -66 Z" fill={TIE[i]} />
      {/* head */}
      <g transform={`translate(0 ${-150 + breathe + dip}) rotate(${turn})`}>
        <rect x={-10} y={26} width={20} height={26} fill={SKIN[i]} />
        <ellipse cx={0} cy={0} rx={33} ry={39} fill={SKIN[i]} />
        <path d={`M -35 -6 Q -36 -44 0 -44 Q 36 -44 35 -6 Q 26 -28 0 -28 Q -26 -28 -35 -6 Z`} fill={HAIR[i]} />
        <ellipse cx={-12} cy={-3} rx={3.6} ry={blink / 2} fill={ink} /><ellipse cx={12} cy={-3} rx={3.6} ry={blink / 2} fill={ink} />
        {i % 2 === 0 && <g stroke={ink} strokeWidth={2.2} fill="none"><circle cx={-12} cy={-3} r={8.5} /><circle cx={12} cy={-3} r={8.5} /><line x1={-3.5} y1={-3} x2={3.5} y2={-3} /></g>}
        <ellipse cx={0} cy={20} rx={9} ry={mouth / 2} fill={speaking ? '#4A1414' : '#9C5E4F'} />
      </g>
      {speaking && <g opacity={0.9}><circle cx={0} cy={-205} r={7} fill="#E5232B" opacity={0.5 + 0.5 * Math.sin(f / 5)} /></g>}
    </g>
  );
};

const Gallery: React.FC<{f: number; build: number}> = ({f, build}) => {
  const r = rise(f, build, 74, 24);
  const heads = Array.from({length: 17}, (_, i) => i);
  return (
    <g opacity={r} transform={`translate(0 ${(1 - r) * 60})`}>
      {heads.map((i) => {
        const x = 70 + i * 112 + (i % 2) * 18;
        const y = 1010 + (i % 3) * 18 + Math.sin(f / 26 + i) * 2;
        const cam = i % 4 === 1;
        const flash = ((f + i * 23) % 97) < 3;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M -62 90 Q -58 24 -24 12 L 24 12 Q 58 24 62 90 Z" fill="#05080C" />
            <circle cx={0} cy={-18} r={28} fill="#05080C" />
            {cam && (
              <g transform={`translate(${i % 8 < 4 ? 16 : -16} -24)`}>
                <rect x={-24} y={-14} width={48} height={30} fill="#10151C" stroke="#2B333D" strokeWidth={2} />
                <circle cx={0} cy={0} r={11} fill="#0A0E14" stroke="#4A5562" strokeWidth={2.5} />
                {flash && <circle cx={0} cy={0} r={70} fill={PAPER} opacity={0.42} />}
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

const Flag: React.FC<{x: number; f: number; dir: 1 | -1}> = ({x, f, dir}) => {
  const cols = 40, w = 150, h = 96;
  return (
    <g transform={`translate(${x} 300)`}>
      <rect x={-5} y={-10} width={10} height={360} fill="#6B5230" />
      <circle cx={0} cy={-18} r={11} fill="#C9A13B" />
      {Array.from({length: cols}, (_, c) => {
        const cx = dir * (6 + (c * w) / cols);
        const wave = Math.sin(f / 11 + c * 0.19) * (1.5 + c * 0.32);
        const stripe = (k: number) => (k % 2 === 0 ? '#B3202A' : PAPER);
        return (
          <g key={c} transform={`translate(${cx} ${wave})`}>
            {Array.from({length: 7}, (_, k) => <rect key={k} x={dir > 0 ? 0 : -w / cols - 0.5} y={k * (h / 7)} width={w / cols + 1} height={h / 7 + 0.5} fill={stripe(k)} />)}
            {c < 17 && <rect x={dir > 0 ? 0 : -w / cols - 0.5} y={0} width={w / cols + 1} height={h * 0.55} fill="#1D3A6B" />}
          </g>
        );
      })}
    </g>
  );
};

const Lamp: React.FC<{x: number; f: number; i: number}> = ({x, f, i}) => (
  <g transform={`translate(${x} 0)`}>
    <line x1={0} y1={0} x2={0} y2={96} stroke="#3A3F46" strokeWidth={4} />
    <path d="M -34 112 L 34 112 L 20 92 L -20 92 Z" fill="#2B2F36" />
    <ellipse cx={0} cy={114} rx={26} ry={6} fill="#FFE8B0" opacity={0.9} />
    <path d={`M -26 118 L 26 118 L ${130 + Math.sin(f / 40 + i) * 8} 640 L ${-130 - Math.sin(f / 40 + i) * 8} 640 Z`} fill="#FFE8B0" opacity={0.055} />
  </g>
);

export const Courtroom: React.FC<{f: number; mood?: string; who?: number | 'witness'; build?: number}> = ({f, mood = 'navy', who = -1, build = 0}) => {
  const P = MOOD[mood] ?? MOOD.navy;
  const wall = rise(f, build, 0, 22);
  const witnessSpeaks = who === 'witness';
  const aideLean = Math.sin(f / 38) * 3;
  const gl = rise(f, build, 56, 20);
  const speakerX = who === 'witness' ? 960 : typeof who === 'number' && who >= 0 ? SEN_X[who] : null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      {/* back wall: panels, cornice, lit seal */}
      <rect width={1920} height={1080} fill={P.deep} />
      <g opacity={wall}>
        {Array.from({length: 10}, (_, i) => (
          <g key={i} transform={`translate(${i * 192} 0)`}>
            <rect x={6} y={70} width={180} height={560} fill={P.base} opacity={0.62} />
            <rect x={22} y={92} width={148} height={516} fill="none" stroke={PAPER} strokeWidth={2} opacity={0.12} />
          </g>
        ))}
        <rect x={0} y={0} width={1920} height={62} fill={P.base} opacity={0.9} />
        <rect x={0} y={60} width={1920} height={8} fill="#C9A13B" opacity={0.55} />
      </g>
      <g opacity={wall}>
        <circle cx={960} cy={268} r={118} fill="none" stroke={PAPER} strokeWidth={6} opacity={0.5} strokeDasharray="740" strokeDashoffset={build > 0 ? 740 * (1 - interpolate(f, [8, 40], [0, 1], cl)) : 0} />
        <circle cx={960} cy={268} r={98} fill={P.deep} opacity={0.6} />
        {Array.from({length: 5}, (_, k) => {
          const a = (-90 + k * 72) * (Math.PI / 180), b = a + 36 * (Math.PI / 180);
          const pt = (rr: number, an: number) => `${960 + rr * Math.cos(an)},${268 + rr * Math.sin(an)}`;
          return <polygon key={k} points={`${pt(70, a)} ${pt(28, b)} ${pt(70, a + 72 * (Math.PI / 180))}`} fill="#C9A13B" opacity={0.0} />;
        })}
        <polygon points={Array.from({length: 10}, (_, k) => { const an = (-90 + k * 36) * (Math.PI / 180), rr = k % 2 === 0 ? 62 : 26; return `${960 + rr * Math.cos(an)},${268 + rr * Math.sin(an)}`; }).join(' ')} fill="#E5232B" opacity={0.85 + Math.sin(f / 30) * 0.08} />
      </g>
      <Flag x={470} f={f} dir={1} />
      <Flag x={1450} f={f} dir={1} />
      {/* clock */}
      <g transform="translate(1710 190)" opacity={wall}>
        <circle r={58} fill={PAPER} opacity={0.92} stroke="#3A3F46" strokeWidth={6} />
        {Array.from({length: 12}, (_, k) => <line key={k} x1={0} y1={-48} x2={0} y2={-42} stroke={ink} strokeWidth={3} transform={`rotate(${k * 30})`} />)}
        <line x1={0} y1={0} x2={0} y2={-30} stroke={ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${60 + f / 90})`} />
        <line x1={0} y1={0} x2={0} y2={-42} stroke={ink} strokeWidth={3} strokeLinecap="round" transform={`rotate(${(f / 30) * 6})`} />
        <circle r={4} fill="#C4151C" />
      </g>
      {[480, 960, 1440].map((x, i) => <Lamp key={x} x={x} f={f} i={i} />)}

      {/* floor with converging boards */}
      <g opacity={wall}>
        <rect x={0} y={700} width={1920} height={380} fill={ink} opacity={0.38} />
        {Array.from({length: 17}, (_, i) => <line key={i} x1={960 + (i - 8) * 28} y1={700} x2={960 + (i - 8) * 260} y2={1080} stroke={PAPER} strokeWidth={2} opacity={0.07} />)}
        {Array.from({length: 5}, (_, i) => <line key={i} x1={0} y1={760 + i * i * 22} x2={1920} y2={760 + i * i * 22} stroke={PAPER} strokeWidth={2} opacity={0.06} />)}
      </g>

      {/* dais: senators sit behind the bench */}
      {SEN_X.map((_, i) => <Senator key={i} i={i} f={f} build={build} speaking={who === i} />)}
      <g opacity={rise(f, build, 14, 20)}>
        <rect x={110} y={640} width={1700} height={128} fill="#2A1A12" />
        <rect x={110} y={640} width={1700} height={14} fill="#C9A13B" opacity={0.65} />
        <rect x={110} y={654} width={1700} height={6} fill={ink} opacity={0.5} />
        {Array.from({length: 11}, (_, k) => <rect key={k} x={150 + k * 150} y={684} width={108} height={64} fill="none" stroke="#C9A13B" strokeWidth={2} opacity={0.22} />)}
        {SEN_X.map((x, i) => (
          <g key={i} transform={`translate(${x} 700)`}>
            <rect x={-48} y={-14} width={96} height={30} fill={PAPER} stroke={ink} strokeWidth={2} />
            <rect x={-34} y={-6} width={68} height={5} fill={ink} opacity={0.55} /><rect x={-34} y={4} width={44} height={4} fill={ink} opacity={0.35} />
            {who === i && <rect x={-52} y={-18} width={104} height={38} fill="none" stroke="#E5232B" strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(f / 6)} />}
          </g>
        ))}
        {SEN_X.map((x, i) => (
          <g key={i} transform={`translate(${x + 56} 630)`}>
            <line x1={0} y1={10} x2={0} y2={-20} stroke="#222" strokeWidth={4} /><ellipse cx={0} cy={-26} rx={9} ry={11} fill="#333" stroke="#111" strokeWidth={2} />
          </g>
        ))}
        {/* papers on the bench that rustle */}
        {SEN_X.map((x, i) => <rect key={i} x={x - 128} y={632 + Math.sin(f / 15 + i) * 0.8} width={46} height={10} fill={PAPER} opacity={0.85} transform={`rotate(${-3 + ph(f, i, 1.6)} ${x - 105} 637)`} />)}
        {/* gavel */}
        <g transform={`translate(1700 632) rotate(${build > 0 ? interpolate(f, [30, 38, 46], [-50, 8, -50], cl) : -50} 0 0)`}>
          <rect x={-5} y={-48} width={10} height={50} fill="#8B6A3E" /><rect x={-22} y={-64} width={44} height={20} fill="#6B4E2A" stroke={ink} strokeWidth={2} />
        </g>
      </g>

      {/* witness side: aides, Huang, table */}
      <g opacity={rise(f, build, 46, 22)} transform={`translate(0 ${(1 - rise(f, build, 46, 22)) * 50})`}>
        {[{x: 760, c: 0, dir: 1}, {x: 1160, c: 2, dir: -1}].map((a, k) => (
          <g key={k} transform={`translate(${a.x} 862) rotate(${aideLean * a.dir} 0 100)`}>
            <path d="M -62 0 Q -58 -72 -26 -80 L 26 -80 Q 58 -72 62 0 Z" fill={SUIT[a.c + 3]} />
            <path d="M -16 -80 L 0 -44 L 16 -80 Z" fill={PAPER} opacity={0.9} />
            <ellipse cx={0} cy={-112} rx={25} ry={29} fill={SKIN[a.c + 1]} />
            <path d="M -27 -118 Q -26 -146 0 -146 Q 26 -146 27 -118 Q 18 -134 0 -134 Q -18 -134 -27 -118 Z" fill={HAIR[a.c + 2]} />
          </g>
        ))}
        {/* Huang */}
        <g transform={`translate(960 884)`}>
          <path d="M -104 0 L -94 -104 Q -84 -150 -36 -156 L 36 -156 Q 84 -150 94 -104 L 104 0 Z" fill="#1A2030" transform={`translate(0 ${Math.sin(f / 30) * 1.6})`} />
          <path d="M -30 -156 L 0 -88 L 30 -156 Z" fill={PAPER} />
          <path d="M -8 -146 L 8 -146 L 12 -92 L 0 -80 L -12 -92 Z" fill="#7A0C10" />
          <g transform={`translate(0 ${-196 + Math.sin(f / 30) * 1.6}) rotate(${witnessSpeaks ? Math.sin(f / 10) * 2.4 : Math.sin(f / 50) * 1.5})`}>
            <ellipse cx={0} cy={0} rx={37} ry={44} fill="#D8B196" />
            <path d="M -39 -4 Q -42 -52 0 -52 Q 42 -52 39 -4 Q 30 -36 0 -36 Q -30 -36 -39 -4 Z" fill="#C9C9C9" />
            <ellipse cx={-14} cy={-2} rx={3.6} ry={(f % 140) < 4 ? 0.6 : 3.6} fill={ink} /><ellipse cx={14} cy={-2} rx={3.6} ry={(f % 140) < 4 ? 0.6 : 3.6} fill={ink} />
            <g stroke={ink} strokeWidth={2.4} fill="none"><circle cx={-14} cy={-2} r={10} /><circle cx={14} cy={-2} r={10} /><line x1={-4} y1={-2} x2={4} y2={-2} /></g>
            <ellipse cx={0} cy={24} rx={10} ry={witnessSpeaks ? 2.5 + Math.abs(Math.sin(f / 4)) * 8 : 1.6} fill={witnessSpeaks ? '#4A1414' : '#9C5E4F'} />
          </g>
          {witnessSpeaks && <circle cx={0} cy={-262} r={8} fill="#E5232B" opacity={0.5 + 0.5 * Math.sin(f / 5)} />}
          {/* hands: one rises while he speaks */}
          <ellipse cx={-70} cy={witnessSpeaks ? -24 - Math.abs(Math.sin(f / 14)) * 22 : 4} rx={16} ry={12} fill="#D8B196" />
          <ellipse cx={70} cy={4} rx={16} ry={12} fill="#D8B196" />
        </g>
        {/* table */}
        <rect x={650} y={880} width={620} height={26} fill="#5A3B22" /><rect x={650} y={880} width={620} height={6} fill="#C9A13B" opacity={0.6} />
        <rect x={680} y={906} width={560} height={118} fill="#2A1A12" /><rect x={700} y={924} width={520} height={82} fill="none" stroke="#C9A13B" strokeWidth={2} opacity={0.25} />
        <g transform="translate(960 892)"><rect x={-70} y={-14} width={140} height={30} fill={PAPER} stroke={ink} strokeWidth={2} /><text y={8} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={18} letterSpacing={2} fill={ink}>MR. HUANG</text></g>
        <g transform="translate(1090 880)"><line x1={0} y1={0} x2={0} y2={-34} stroke="#222" strokeWidth={4} /><ellipse cx={0} cy={-42} rx={9} ry={11} fill="#333" stroke="#111" strokeWidth={2} /></g>
        <g transform="translate(790 880)"><path d="M -14 0 L 14 0 L 11 -38 L -11 -38 Z" fill="#CFE3F2" opacity={0.55} stroke={PAPER} strokeWidth={2} /></g>
      </g>

      {/* press gallery */}
      <g opacity={gl}><Gallery f={f} build={build} /></g>
      {/* speaker spot: a faint cone over whoever has the floor */}
      {speakerX !== null && <path d={`M ${speakerX - 40} 120 L ${speakerX + 40} 120 L ${speakerX + 190} ${who === 'witness' ? 1000 : 700} L ${speakerX - 190} ${who === 'witness' ? 1000 : 700} Z`} fill="#FFE8B0" opacity={0.045 + 0.015 * Math.sin(f / 9)} />}
    </svg>
  );
};
