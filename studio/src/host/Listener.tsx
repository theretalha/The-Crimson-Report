import React from 'react';
import {C as KC, F as KF} from '../kit/theme';

// The Listener (owner, Dec 10, 2026; DIRECTOR-NOTES 72, "build it"): the viewer's stand-in who asks the Q: lines, voiced by Puck.
// A younger 2D flat-linocut character next to the analyst host: short curly hair, round glasses, mustard hoodie. Drawn around its own origin
// (the seat, bust cropped by the desk). Episode-agnostic; the scene supplies the pose. Never a real person, never a generated face.

const INK = '#16161A';
const SKIN = '#B07850';
const SKIN_D = '#8E5C3B';
const HAIR = '#1E1612';
const HOOD = '#D9A441';
const HOOD_D = '#B5852B';

export type ListenerPose = {
  mouth: number;   // 0..1 (from the Puck voice loudness)
  blink: number;   // 0 open .. 1 closed
  brow: number;    // 0 rest .. 1 raised (a doubt)
  tilt: number;    // head tilt in degrees
  lean: number;    // 0 upright .. 1 leaning in
  hand: number;    // 0 hand on the desk .. 1 hand raised with a finger up
  look: number;    // -1 at the host .. 0 camera .. 1 at the screen
  breathe: number; // -1..1
};

const Head: React.FC<{p: ListenerPose}> = ({p}) => {
  const open = Math.max(0, Math.min(1, p.mouth));
  const eyeRy = Math.max(0.6, 9 * (1 - p.blink));
  const browY = -p.brow * 11;
  const ex = p.look * 6;
  return (
    <g>
      {/* hood behind the neck */}
      <path d="M -130 40 Q -150 -20 -110 -50 L -90 60 Z M 130 40 Q 150 -20 110 -50 L 90 60 Z" fill={HOOD_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={-98} cy={4} rx={16} ry={26} fill={SKIN_D} stroke={INK} strokeWidth={4} />
      <ellipse cx={98} cy={4} rx={16} ry={26} fill={SKIN_D} stroke={INK} strokeWidth={4} />
      {/* face */}
      <path d="M -92 -56 Q -94 64 -38 104 Q 0 124 38 104 Q 94 64 92 -56 Q 84 -122 0 -124 Q -84 -122 -92 -56 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      {/* short curly hair: a cap of bumps */}
      <path d="M -98 -52 Q -112 -128 -52 -150 Q -20 -172 24 -156 Q 84 -152 100 -90 Q 106 -66 96 -48 Q 82 -88 50 -96 Q 10 -112 -30 -98 Q -70 -90 -84 -46 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[[-70, -126], [-34, -150], [6, -158], [46, -150], [80, -124]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill={HAIR} stroke={INK} strokeWidth={4} />)}
      {/* brows */}
      <g transform={`translate(0 ${browY})`}>
        <path d="M -70 -44 Q -50 -56 -26 -46" fill="none" stroke={HAIR} strokeWidth={10} strokeLinecap="round" />
        <path d="M 26 -46 Q 50 -56 70 -44" fill="none" stroke={HAIR} strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* eyes */}
      <ellipse cx={-44} cy={-14} rx={13} ry={eyeRy} fill={KC.cream} />
      <ellipse cx={44} cy={-14} rx={13} ry={eyeRy} fill={KC.cream} />
      {p.blink < 0.7 && <><circle cx={-44 + ex} cy={-13} r={6} fill={INK} /><circle cx={44 + ex} cy={-13} r={6} fill={INK} /></>}
      {/* round glasses */}
      <circle cx={-44} cy={-14} r={30} fill="#BFD4E6" fillOpacity={0.16} stroke={INK} strokeWidth={6} />
      <circle cx={44} cy={-14} r={30} fill="#BFD4E6" fillOpacity={0.16} stroke={INK} strokeWidth={6} />
      <path d="M -14 -16 Q 0 -24 14 -16" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M -74 -18 L -92 -12 M 74 -18 L 92 -12" stroke={INK} strokeWidth={5} />
      {/* nose + mouth (lip-sync) */}
      <path d="M -3 -2 Q -12 26 -2 32 Q 8 34 12 28" fill="none" stroke={SKIN_D} strokeWidth={6} strokeLinecap="round" />
      <g transform="translate(0 68)">
        {open < 0.08
          ? <path d="M -20 0 Q 0 8 20 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          : <g>
              <ellipse rx={13 + 10 * open} ry={3 + 15 * open} fill="#4A1518" stroke={INK} strokeWidth={4} />
              {open > 0.45 && <ellipse cy={6 + 8 * open} rx={8 + 4 * open} ry={4 * open} fill="#C25A5E" />}
              {open > 0.3 && <rect x={-9 - 5 * open} y={-1 - 15 * open + 2} width={18 + 10 * open} height={5} fill={KC.cream} opacity={0.9} />}
            </g>}
      </g>
    </g>
  );
};

export const Listener: React.FC<{p: ListenerPose}> = ({p}) => {
  const lift = p.breathe * 3;
  const ua = 20 - 190 * p.hand;   // the raised arm swings straight up beside the head (a question)
  const fa = -30 + 10 * p.hand;
  return (
    <g transform={`translate(${p.lean * 26} 0)`}>
      {/* torso: hoodie */}
      <g transform={`translate(0 ${lift})`}>
        <path d="M -230 300 Q -230 140 -140 112 Q -76 96 -40 88 L 40 88 Q 76 96 140 112 Q 230 140 230 300 Z" fill={HOOD} stroke={INK} strokeWidth={6} />
        <path d="M -44 -30 L -44 98 L 44 98 L 44 -30" fill={SKIN_D} stroke={INK} strokeWidth={5} />
        <path d="M -70 90 Q 0 160 70 90 L 52 70 Q 0 120 -52 70 Z" fill={HOOD_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -16 112 L -16 190 M 16 112 L 16 190" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <rect x={-100} y={216} width={200} height={54} rx={14} fill={HOOD_D} stroke={INK} strokeWidth={5} />
        {/* left arm on the desk */}
        <path d="M -190 150 Q -250 230 -200 300 L -112 300 Q -140 250 -130 190 Z" fill={HOOD} stroke={INK} strokeWidth={6} />
        <ellipse cx={-146} cy={300} rx={40} ry={23} fill={SKIN} stroke={INK} strokeWidth={5} />
      </g>
      {/* right arm: up with a finger when asking */}
      <g transform={`translate(176 ${146 + lift}) rotate(${ua})`}>
        <rect x={-32} y={0} width={64} height={132} rx={28} fill={HOOD} stroke={INK} strokeWidth={6} />
        <g transform={`translate(0 122) rotate(${fa})`}>
          <rect x={-28} y={0} width={56} height={112} rx={24} fill={HOOD} stroke={INK} strokeWidth={6} />
          <g transform="translate(0 124)">
            <ellipse rx={30} ry={24} fill={SKIN} stroke={INK} strokeWidth={5} />
            {p.hand > 0.4 && <rect x={-7} y={10} width={14} height={44} rx={7} fill={SKIN} stroke={INK} strokeWidth={4} />}
          </g>
        </g>
      </g>
      <g transform={`translate(${p.look * 4} ${-50 + lift * 0.6}) rotate(${p.tilt})`}>
        <Head p={p} />
      </g>
    </g>
  );
};

/** the "?" bubble that pops over the Listener when he asks */
export const AskBubble: React.FC<{k: number}> = ({k}) => (
  <g transform={`translate(70 -250) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <path d="M -70 -64 Q -70 -110 0 -110 Q 70 -110 70 -64 Q 70 -22 24 -20 L 6 14 L -6 -20 Q -70 -22 -70 -64 Z" fill={KC.cream} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text y={-46} textAnchor="middle" fontFamily={KF.display} fontSize={96} fill={KC.crimson}>?</text>
  </g>
);
