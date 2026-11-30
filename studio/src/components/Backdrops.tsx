import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Mood} from '../theme';

// Optional scene backdrops (scene.backdrop). Opt-in per episode: a scene without `backdrop` keeps the classic gradient + grid
// (EP 003 and older episodes render exactly as before). Owner picked Radar + Strata, dimmed (Nov 28, 2026); Sunburst and Desk were
// rejected as too harsh on the eyes. Decoration sits in one group at DIM opacity so the drawings always stay in front.
export type BackdropKind = 'radar' | 'strata';
const DIM = 0.5;

const PAL: Record<Mood, {base: string; deep: string; ink: string; line: string; hot: string}> = {
  context: {base: '#16161A', deep: '#060607', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#C4151C'},
  danger: {base: '#A8111A', deep: '#4A050A', ink: '#F2EEE6', line: 'rgba(10,10,10,0.22)', hot: '#0A0A0A'},
  facts: {base: '#F2EDE3', deep: '#DAD2C2', ink: '#0E0E0E', line: 'rgba(14,14,14,0.10)', hot: '#C4151C'},
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// SITUATION ROOM: concentric range rings, a slow radar sweep, bearing ticks and contact blips that glow as the sweep passes.
const Radar: React.FC<{p: typeof PAL.context; f: number}> = ({p, f}) => {
  const cx = 1180, cy = 600, sweep = (f * 0.9) % 360;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="bgR" cx="60%" cy="55%" r="75%"><stop offset="0%" stopColor={p.base} /><stop offset="100%" stopColor={p.deep} /></radialGradient>
        <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={p.hot} stopOpacity={0} /><stop offset="100%" stopColor={p.hot} stopOpacity={0.28} /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#bgR)" />
      <g opacity={DIM}>
        {[140, 280, 420, 560, 700, 840].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={p.line} strokeWidth={i % 2 ? 2 : 3} strokeDasharray={i % 2 ? '4 10' : undefined} />)}
        {Array.from({length: 72}).map((_, i) => {
          const a = (i / 72) * Math.PI * 2, r1 = 840, r2 = i % 6 ? 822 : 800;
          return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={p.line} strokeWidth={3} />;
        })}
        <line x1={cx - 900} y1={cy} x2={cx + 900} y2={cy} stroke={p.line} strokeWidth={2} />
        <line x1={cx} y1={cy - 900} x2={cx} y2={cy + 900} stroke={p.line} strokeWidth={2} />
        <g transform={`rotate(${sweep} ${cx} ${cy})`}>
          <path d={`M ${cx} ${cy} L ${cx + 900} ${cy} A 900 900 0 0 0 ${cx + 900 * Math.cos(-0.5)} ${cy + 900 * Math.sin(-0.5)} Z`} fill="url(#sw)" />
          <line x1={cx} y1={cy} x2={cx + 900} y2={cy} stroke={p.hot} strokeOpacity={0.45} strokeWidth={3} />
        </g>
        {Array.from({length: 14}).map((_, i) => {
          const a = rnd(i) * Math.PI * 2, r = 160 + rnd(i + 40) * 640;
          const deg = ((a * 180) / Math.PI + 360) % 360;
          const glow = Math.max(0, 1 - ((sweep - deg + 360) % 360) / 200);
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          return <rect key={i} x={x - 5} y={y - 5} width={10} height={10} fill={p.hot} opacity={0.15 + 0.55 * glow} transform={`rotate(45 ${x} ${y})`} />;
        })}
      </g>
    </svg>
  );
};

// GEOLOGIC STRATA: drifting contour lines (the ground the metals come out of), one crimson seam, slow falling ore flecks.
const Strata: React.FC<{p: typeof PAL.context; f: number}> = ({p, f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs><radialGradient id="bgS" cx="55%" cy="50%" r="80%"><stop offset="0%" stopColor={p.base} /><stop offset="100%" stopColor={p.deep} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#bgS)" />
    <g opacity={DIM}>
      {Array.from({length: 22}).map((_, i) => {
        const y0 = 40 + i * 50, ph = f / 90 + i * 0.6, seam = i === 15;
        const d = Array.from({length: 25}).map((__, k) => `${k ? 'L' : 'M'} ${k * 80} ${(y0 + Math.sin(k * 0.45 + ph) * 18 + Math.sin(k * 0.17 + i * 1.3) * 34).toFixed(1)}`).join(' ');
        return <path key={i} d={d} fill="none" stroke={seam ? p.hot : p.ink} strokeOpacity={seam ? 0.55 : 0.07 + (i % 4 === 0 ? 0.06 : 0)} strokeWidth={seam ? 6 : i % 4 === 0 ? 3 : 2} strokeLinejoin="round" />;
      })}
      {Array.from({length: 40}).map((_, i) => (
        <rect key={i} x={rnd(i) * 1920} y={((rnd(i + 7) * 1080) + f * (0.15 + rnd(i + 3) * 0.2)) % 1080} width={6 + rnd(i + 1) * 8} height={6 + rnd(i + 1) * 8}
          transform={`rotate(${rnd(i + 2) * 90} ${rnd(i) * 1920} ${rnd(i + 7) * 1080})`} fill={i % 5 ? p.ink : p.hot} opacity={i % 5 ? 0.06 : 0.25} />
      ))}
    </g>
  </svg>
);

export const Backdrop: React.FC<{kind: BackdropKind; mood: Mood; f: number}> = ({kind, mood, f}) => (
  <AbsoluteFill>
    {kind === 'radar' && <Radar p={PAL[mood]} f={f} />}
    {kind === 'strata' && <Strata p={PAL[mood]} f={f} />}
  </AbsoluteFill>
);
