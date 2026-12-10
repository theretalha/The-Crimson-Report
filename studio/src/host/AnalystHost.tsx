import React from 'react';
import {C as KC, F as KF} from '../kit/theme';

// The Crimson Forecast analyst host (owner, Dec 7, 2026; DIRECTOR-NOTES 69): a 2D flat-linocut analyst in his podcast office.
// Episode-agnostic: the wall takes the chapter mood colour, the screen and the corkboard take this episode's content.
// Drawn on a 1920x1080 stage; the camera (push-in, close-up ...) is applied by the scene that uses it.
// Look (agreed with the owner): wolf-cut hair, handlebar moustache, rectangular glasses, headphones, charcoal knit sweater over a white collar.

const INK = '#16161A';
const SKIN = '#D9A882';
const SKIN_D = '#B98463';
const HAIR = '#2E2119';
const SWEATER = '#3A3E46';
const SWEATER_D = '#2B2E35';
const WOOD = '#7A5236';
const WOOD_D = '#5E3E28';

export type HostPose = {
  mouth: number;      // 0..1 mouth openness (from the voice loudness)
  blink: number;      // 0 open .. 1 closed
  brow: number;       // 0 rest .. 1 raised
  look: number;       // -1 at the corkboard .. 0 camera .. 1 at the screen
  point: number;      // 0 hands on desk .. 1 right hand pointing at the screen
  nod: number;        // head tilt in degrees
  breathe: number;    // -1..1 slow breathing
};

export type HostSet = {
  wall: string;            // chapter mood colour
  wallDark: string;        // a darker step of it for panels
  f: number;               // frame (clocks, lamp flicker, ON AIR)
  screen?: React.ReactNode; // drawn inside the screen, local box 0..640 x 0..380
  cork?: {label: string; sub?: string}[]; // name cards pinned on the corkboard (real photos only when the episode has them)
  onAir?: boolean;
};

// ------------------------------------------------------------------ the office
const Foam: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: 12}).map((_, i) => {
      const cx = (i % 3) * 64, cy = Math.floor(i / 3) * 64;
      return (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <rect width={60} height={60} fill={c} stroke={INK} strokeWidth={3} />
          {i % 2 ? <path d="M 8 12 L 52 12 M 8 30 L 52 30 M 8 48 L 52 48" stroke={INK} strokeWidth={2} opacity={0.35} /> : <path d="M 12 8 L 12 52 M 30 8 L 30 52 M 48 8 L 48 52" stroke={INK} strokeWidth={2} opacity={0.35} />}
        </g>
      );
    })}
  </g>
);

const Clock: React.FC<{x: number; label: string; offset: number; f: number}> = ({x, label, offset, f}) => {
  const base = 9 * 60 + 41 + f / 30 / 60; // minutes; a slow, real-looking sweep
  const m = (base + offset * 60) % 720;
  const ha = (m / 720) * 360, ma = ((m % 60) / 60) * 360;
  return (
    <g transform={`translate(${x} 112)`}>
      <circle r={38} fill={KC.cream} stroke={INK} strokeWidth={5} />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-30} x2={0} y2={-25} stroke={INK} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-17} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-27} stroke={KC.crimson} strokeWidth={3} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={4} fill={INK} />
      <text y={66} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={3} fill={KC.cream} opacity={0.85}>{label}</text>
    </g>
  );
};

const Office: React.FC<HostSet> = ({wall, wallDark, f, screen, cork = [], onAir = true}) => {
  const glow = 0.85 + 0.15 * Math.sin(f / 11);
  return (
    <g>
      <rect width={1920} height={1080} fill={wall} />
      {/* skirting + wall seam */}
      <rect y={760} width={1920} height={320} fill={wallDark} />
      <Foam x={1700} y={250} c={wallDark} />
      <g data-probe-skip="set">
      {/* ON AIR */}
      <g transform="translate(110 70)">
        <rect width={190} height={70} rx={10} fill={onAir ? KC.crimson : '#4A1A1C'} stroke={INK} strokeWidth={5} opacity={onAir ? glow : 1} />
        <text x={95} y={47} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={36} letterSpacing={6} fill={KC.cream}>ON AIR</text>
      </g>
      {/* world clocks */}
      <Clock x={420} label="NEW YORK" offset={0} f={f} />
      <Clock x={560} label="LONDON" offset={5} f={f} />
      <Clock x={700} label="BEIJING" offset={13} f={f} />
      {/* corkboard */}
      <g transform="translate(70 230)">
        <rect width={400} height={330} fill="#B98A55" stroke={INK} strokeWidth={6} />
        <rect x={10} y={10} width={380} height={310} fill="#C99A62" />
        {Array.from({length: 26}).map((_, i) => <circle key={i} cx={20 + ((i * 97) % 360)} cy={20 + ((i * 61) % 290)} r={2.4} fill={WOOD_D} opacity={0.6} />)}
        {cork.slice(0, 5).map((c, i) => {
          const x = 30 + (i % 3) * 120 + (i > 2 ? 60 : 0), y = 30 + Math.floor(i / 3) * 150;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${((i * 37) % 9) - 4})`}>
              <rect width={110} height={110} fill={KC.cream} stroke={INK} strokeWidth={3} />
              <rect x={8} y={8} width={94} height={60} fill={i % 2 ? '#8A96A6' : '#A8B3C0'} />
              <text x={55} y={90} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={c.label.length > 8 ? 15 : 19} fill={INK}>{c.label}</text>
              {c.sub && <text x={55} y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={14} fill={KC.cream}>{c.sub}</text>}
              <circle cx={55} cy={4} r={7} fill={KC.crimson} stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
        {cork.length > 1 && <path d={`M 85 34 L 205 34 L 325 34 M 205 34 L 145 184 M 205 34 L 265 184`} fill="none" stroke={KC.crimson} strokeWidth={3} />}
      </g>
      </g>
      {/* the screen */}
      <g transform="translate(1020 170)">
        <rect x={-14} y={-14} width={668} height={408} rx={12} fill={INK} />
        <rect width={640} height={380} fill="#0E1A2A" />
        <svg x={0} y={0} width={640} height={380} viewBox="0 0 640 380" overflow="hidden">{screen}</svg>
        <rect width={640} height={380} fill="none" stroke="#2A3A4E" strokeWidth={3} />
        <rect x={300} y={394} width={40} height={60} fill={INK} />
      </g>
      {/* plant (right of desk) */}
      <g transform="translate(1640 800)">
        <path d="M -40 0 L 40 0 L 30 70 L -30 70 Z" fill="#B0563A" stroke={INK} strokeWidth={4} />
        {[-60, -30, 0, 30, 60].map((a, i) => <path key={i} d={`M 0 0 Q ${a * 0.8} -80 ${a * 1.6} ${-130 - (i % 2) * 40}`} fill="none" stroke="#3E7A4A" strokeWidth={14} strokeLinecap="round" transform={`rotate(${Math.sin((f + i * 20) / 70) * 2})`} />)}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ the analyst
const Head: React.FC<{p: HostPose}> = ({p}) => {
  const eyeX = p.look * 7;
  const eyeRy = Math.max(0.6, 9 * (1 - p.blink));
  const browY = -p.brow * 10;
  const open = Math.max(0, Math.min(1, p.mouth));
  return (
    <g>
      {/* hair back (wolf cut, shaggy to the jaw) */}
      <path d="M -122 -30 Q -140 -150 -60 -185 Q 10 -215 80 -185 Q 150 -150 124 -30 L 132 40 L 106 20 L 112 70 L 84 34 L -84 34 L -112 70 L -106 20 L -132 40 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* ears */}
      <ellipse cx={-104} cy={0} rx={18} ry={28} fill={SKIN_D} stroke={INK} strokeWidth={4} />
      <ellipse cx={104} cy={0} rx={18} ry={28} fill={SKIN_D} stroke={INK} strokeWidth={4} />
      {/* face */}
      <path d="M -98 -60 Q -100 70 -40 110 Q 0 132 40 110 Q 100 70 98 -60 Q 90 -130 0 -132 Q -90 -130 -98 -60 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      <path d="M -60 96 Q 0 128 60 96" fill="none" stroke={SKIN_D} strokeWidth={6} opacity={0.7} />
      {/* fringe: layered wolf-cut strands */}
      <path d="M -104 -54 Q -96 -140 -10 -146 Q 70 -150 104 -54 L 86 -76 L 76 -46 L 56 -86 L 34 -54 L 16 -94 L -6 -60 L -28 -96 L -46 -58 L -66 -90 L -80 -48 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* brows */}
      <g transform={`translate(0 ${browY})`}>
        <path d="M -76 -42 Q -52 -56 -24 -46" fill="none" stroke={HAIR} strokeWidth={11} strokeLinecap="round" />
        <path d="M 24 -46 Q 52 -56 76 -42" fill="none" stroke={HAIR} strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* eyes */}
      <ellipse cx={-48} cy={-14} rx={13} ry={eyeRy} fill={KC.cream} />
      <ellipse cx={48} cy={-14} rx={13} ry={eyeRy} fill={KC.cream} />
      {p.blink < 0.7 && <><circle cx={-48 + eyeX} cy={-13} r={6} fill={INK} /><circle cx={48 + eyeX} cy={-13} r={6} fill={INK} /></>}
      {/* rectangular glasses */}
      <rect x={-84} y={-38} width={70} height={48} rx={8} fill="#BFD4E6" fillOpacity={0.18} stroke={INK} strokeWidth={6} />
      <rect x={14} y={-38} width={70} height={48} rx={8} fill="#BFD4E6" fillOpacity={0.18} stroke={INK} strokeWidth={6} />
      <path d="M -14 -20 Q 0 -28 14 -20" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M -84 -22 L -100 -18 M 84 -22 L 100 -18" stroke={INK} strokeWidth={5} />
      {/* nose */}
      <path d="M -4 -4 Q -14 30 -2 38 Q 8 40 14 34" fill="none" stroke={SKIN_D} strokeWidth={6} strokeLinecap="round" />
      {/* mouth (lip-sync) */}
      <g transform="translate(0 76)">
        {open < 0.08
          ? <path d="M -22 0 Q 0 6 22 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          : <g>
              <ellipse rx={14 + 10 * open} ry={3 + 15 * open} fill="#4A1518" stroke={INK} strokeWidth={4} />
              {open > 0.45 && <ellipse cy={6 + 8 * open} rx={8 + 4 * open} ry={4 * open} fill="#C25A5E" />}
              {open > 0.3 && <rect x={-10 - 5 * open} y={-3 - 15 * open + 2} width={20 + 10 * open} height={5} fill={KC.cream} opacity={0.9} />}
            </g>}
      </g>
      {/* handlebar moustache (sits above the mouth, never covers it) */}
      <path d="M 0 52 Q -26 44 -50 56 Q -66 66 -74 54 Q -70 70 -52 70 Q -30 66 -6 62 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 0 52 Q 26 44 50 56 Q 66 66 74 54 Q 70 70 52 70 Q 30 66 6 62 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* headphones */}
      <path d="M -126 -10 Q -136 -190 0 -196 Q 136 -190 126 -10" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M -126 -10 Q -136 -190 0 -196 Q 136 -190 126 -10" fill="none" stroke="#454A53" strokeWidth={8} strokeLinecap="round" />
      <rect x={-146} y={-34} width={40} height={74} rx={14} fill={KC.crimson} stroke={INK} strokeWidth={5} />
      <rect x={106} y={-34} width={40} height={74} rx={14} fill={KC.crimson} stroke={INK} strokeWidth={5} />
    </g>
  );
};

const Analyst: React.FC<{p: HostPose}> = ({p}) => {
  const lift = p.breathe * 3;
  // right arm (viewer's right) swings from the desk to point at the screen
  const ua = -10 - 70 * p.point;     // upper arm angle (deg from straight down, negative = up/right)
  const fa = -40 - 50 * p.point;     // forearm
  return (
    <g>
      {/* torso */}
      <g transform={`translate(0 ${lift})`}>
        <path d="M -250 300 Q -250 140 -150 110 Q -80 92 -40 84 L 40 84 Q 80 92 150 110 Q 250 140 250 300 Z" fill={SWEATER} stroke={INK} strokeWidth={6} />
        {/* knit ribs */}
        {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-180 + i * 45} 150 L ${-184 + i * 46} 300`} stroke={SWEATER_D} strokeWidth={4} opacity={0.7} />)}
        {/* neck + white collar */}
        <path d="M -44 -40 L -44 96 L 44 96 L 44 -40" fill={SKIN_D} stroke={INK} strokeWidth={5} />
        <path d="M -38 0 Q 0 26 38 0" fill="none" stroke={INK} strokeWidth={4} opacity={0.35} />
        <path d="M -44 84 L 0 132 L 44 84 L 30 70 L 0 104 L -30 70 Z" fill={KC.cream} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -70 92 Q 0 150 70 92" fill="none" stroke={SWEATER_D} strokeWidth={10} />
        {/* left arm resting on the desk */}
        <path d="M -200 150 Q -260 230 -210 300 L -120 300 Q -150 250 -140 190 Z" fill={SWEATER} stroke={INK} strokeWidth={6} />
        <ellipse cx={-150} cy={300} rx={42} ry={24} fill={SKIN} stroke={INK} strokeWidth={5} />
      </g>
      {/* right arm */}
      <g transform={`translate(190 ${150 + lift}) rotate(${ua})`}>
        <rect x={-34} y={0} width={68} height={140} rx={30} fill={SWEATER} stroke={INK} strokeWidth={6} />
        <g transform={`translate(0 130) rotate(${fa})`}>
          <rect x={-30} y={0} width={60} height={120} rx={26} fill={SWEATER} stroke={INK} strokeWidth={6} />
          <rect x={-28} y={100} width={56} height={14} fill={SWEATER_D} />
          <g transform="translate(0 132)">
            <ellipse rx={32} ry={26} fill={SKIN} stroke={INK} strokeWidth={5} />
            {p.point > 0.4 && <rect x={-8} y={10} width={16} height={46} rx={8} fill={SKIN} stroke={INK} strokeWidth={4} />}
          </g>
        </g>
      </g>
      {/* head */}
      <g transform={`translate(${p.look * 6} ${-52 + lift * 0.6}) rotate(${p.nod + p.look * 3})`}>
        <Head p={p} />
      </g>
    </g>
  );
};

const Desk: React.FC<{f: number; lampX?: number}> = ({f, lampX = 230}) => (
  <g>
    {/* lamp light pool */}
    <path d="M 300 680 L 160 930 L 560 930 Z" fill={KC.cream} opacity={0.07 + 0.01 * Math.sin(f / 9)} />
    <rect x={0} y={880} width={1920} height={200} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={0} y={880} width={1920} height={18} fill="#9A6C49" />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${i * 340 + 40} 930 Q ${i * 340 + 200} ${940 + (i % 2) * 12} ${i * 340 + 320} 930`} fill="none" stroke={WOOD_D} strokeWidth={4} opacity={0.6} />)}
    {/* crimson desk lamp */}
    <g transform={`translate(${lampX} 880)`}>
      <ellipse cx={0} cy={-6} rx={70} ry={14} fill={INK} />
      <path d="M 0 -10 L -40 -130 L 50 -210" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 -10 L -40 -130 L 50 -210" fill="none" stroke={KC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 24 -236 L 124 -196 L 74 -126 Z" fill={KC.crimson} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
    {/* mug with a crimson mark */}
    <g transform="translate(1240 880)">
      <rect x={-40} y={-96} width={80} height={96} rx={8} fill={KC.cream} stroke={INK} strokeWidth={5} />
      <path d="M 40 -70 Q 74 -60 40 -24" fill="none" stroke={INK} strokeWidth={8} />
      <rect x={-24} y={-66} width={48} height={36} fill={KC.crimson} />
      <path d={`M -10 -110 Q 0 ${-130 + Math.sin(f / 14) * 6} -6 -150`} fill="none" stroke={KC.cream} strokeWidth={4} opacity={0.35} />
    </g>
    {/* papers */}
    <g transform="translate(470 896) rotate(-4)">
      <rect width={200} height={40} fill={KC.cream} stroke={INK} strokeWidth={4} />
      <rect x={14} y={12} width={140} height={6} fill={INK} opacity={0.4} />
    </g>
  </g>
);

const Mic: React.FC = () => (
  <g>
    {/* boom arm from the right edge, the capsule sits below the chin so the mouth stays visible */}
    <rect x={1150} y={862} width={60} height={26} fill={INK} />
    <path d="M 1180 866 L 1130 720 L 940 690" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 1180 866 L 1130 720 L 940 690" fill="none" stroke="#4A4F58" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(905 690) rotate(-62)">
      <rect x={-34} y={-70} width={68} height={140} rx={30} fill="#2B2E35" stroke={INK} strokeWidth={6} />
      {Array.from({length: 5}).map((_, i) => <line key={i} x1={-24} x2={24} y1={-46 + i * 18} y2={-46 + i * 18} stroke="#5A606B" strokeWidth={4} />)}
    </g>
  </g>
);

/** The whole set + the analyst. `hostX` places him on the desk (default 760). */
export const AnalystHost: React.FC<{pose: HostPose; set: HostSet; hostX?: number; beside?: React.ReactNode}> = ({pose, set, hostX = 760, beside}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
    <Office {...set} />
    <g transform={`translate(${hostX} 600)`}><Analyst p={pose} /></g>
    {beside}
    <Desk f={set.f} lampX={beside ? 1540 : 230} />
    <g transform={`translate(${hostX - 760} 0)`}><Mic /></g>
  </svg>
);

/** focus points for the virtual camera, in stage pixels */
export const HOST_FOCUS = {head: {x: 760, y: 470}, screen: {x: 1340, y: 360}, cork: {x: 270, y: 400}, room: {x: 960, y: 540}};
