import React from 'react';
import {AbsoluteFill, Loop, OffthreadVideo, interpolate, staticFile} from 'remotion';
import {grainTile} from '../kit/effects/overlay/shared';
import type {Mood} from '../theme';
import {Ambient, type AmbientKind} from './Ambient';

// Optional scene backdrops (scene.backdrop). Opt-in per episode: a scene without `backdrop` keeps the classic gradient + grid
// (EP 003 and older episodes render exactly as before). Owner picked Radar + Strata, dimmed (Nov 28, 2026); Sunburst and Desk were
// rejected as too harsh on the eyes. Decoration sits in one group at DIM opacity so the drawings always stay in front.
export type BackdropKind = 'radar' | 'strata' | 'dossier';
const DIM = 0.5;

const PAL: Record<Mood, {base: string; deep: string; ink: string; line: string; hot: string}> = {
  context: {base: '#16161A', deep: '#060607', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#C4151C'},
  danger: {base: '#A8111A', deep: '#4A050A', ink: '#F2EEE6', line: 'rgba(10,10,10,0.22)', hot: '#0A0A0A'},
  facts: {base: '#F2EDE3', deep: '#DAD2C2', ink: '#0E0E0E', line: 'rgba(14,14,14,0.10)', hot: '#C4151C'},
  navy: {base: '#12304F', deep: '#071524', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#E5232B'},
  slate: {base: '#34414E', deep: '#171E26', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#E5232B'},
  forest: {base: '#17402F', deep: '#08170F', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#E5232B'},
  plum: {base: '#3E1B4A', deep: '#180A1E', ink: '#F2EEE6', line: 'rgba(242,238,230,0.10)', hot: '#E5232B'},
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

// DOSSIER (EP 004 onward, Dec 1, 2026 owner: the radar/strata look was too empty and dim): a lit desk of printed paper under the
// drawings. Mood base colour with a soft key light, fine paper grain, a halftone dot field fading in from the bottom-left corner,
// registration marks and a few drifting dust specks, then a vignette. Cheap: one cached grain tile, CSS gradients, ~24 specks.
// Optional `footage`: a graded Pixabay loop (tools/pixabay_backdrops.py) laid behind a dark wash, so key scenes carry real texture.
const GRAIN = grainTile(0.8, 300);
const FOOT_SECONDS = 14;   // every graded loop is 14 s at 30 fps

export const FootageLayer: React.FC<{name: string; ep: string; opacity: number; fit?: 'contain'; rate?: number}> = ({name, ep, opacity, fit, rate}) => fit ? (
  <AbsoluteFill style={{opacity, background: '#F6F5F1', padding: '86px 0 96px'}}>
    <OffthreadVideo src={staticFile(`assets/ep${ep}/footage/${name}.mp4`)} muted playbackRate={rate ?? 1} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
  </AbsoluteFill>
) : (
  <AbsoluteFill style={{opacity}}>
    <Loop durationInFrames={FOOT_SECONDS * 30}>
      <OffthreadVideo src={staticFile(`assets/ep${ep}/footage/${name}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </Loop>
  </AbsoluteFill>
);

const Dossier: React.FC<{p: typeof PAL.context; mood: Mood; f: number; footage?: string; ep: string; cleanVideo?: boolean; fit?: 'contain'; rate?: number}> = ({p, mood, f, footage, ep, cleanVideo, fit, rate}) => {
  if (cleanVideo && footage) {
    return (
      <AbsoluteFill style={{background: '#08090B'}}>
        <FootageLayer name={footage} ep={ep} opacity={1} fit={fit} rate={rate} />
        {!fit && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.38) 100%)'}} />}
      </AbsoluteFill>
    );
  }
  const light = mood === 'facts';
  const dot = light ? 'rgba(14,14,14,0.16)' : 'rgba(242,238,230,0.13)';
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="dsBase" cx="38%" cy="30%" r="95%"><stop offset="0%" stopColor={p.base} /><stop offset="100%" stopColor={p.deep} /></radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#dsBase)" />
      </svg>
      {footage && <FootageLayer name={footage} ep={ep} opacity={light ? 0.22 : 0.5} />}
      {/* wash so drawings and titles always win over the footage */}
      {footage && <AbsoluteFill style={{background: light ? 'rgba(244,240,232,0.55)' : `linear-gradient(90deg, ${p.deep}CC 0%, ${p.deep}66 45%, ${p.deep}B3 100%)`}} />}
      {/* halftone field, strongest bottom-left, gone by mid-frame */}
      <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, ${dot} 32%, transparent 36%)`, backgroundSize: '14px 14px',
        WebkitMaskImage: 'radial-gradient(ellipse at 0% 100%, #000 0%, transparent 55%)', maskImage: 'radial-gradient(ellipse at 0% 100%, #000 0%, transparent 55%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={0.9}>
        {/* registration marks + a faint measuring grid in the safe margins */}
        {[[40, 110], [1880, 110], [40, 1040], [1880, 1040]].map(([x, y], i) => (
          <g key={i} stroke={p.line.replace('0.10', '0.5').replace('0.22', '0.5')} strokeWidth={2}><line x1={x - 14} y1={y} x2={x + 14} y2={y} /><line x1={x} y1={y - 14} x2={x} y2={y + 14} /><circle cx={x} cy={y} r={7} fill="none" /></g>
        ))}
        {Array.from({length: 24}).map((_, i) => (
          <circle key={i} cx={rnd(i) * 1920} cy={((rnd(i + 9) * 1080) - f * (0.12 + rnd(i + 2) * 0.22) + 2160) % 1080} r={1.2 + rnd(i + 4) * 2.4} fill={light ? '#0E0E0E' : '#F2EEE6'} opacity={0.05 + rnd(i + 6) * 0.10} />
        ))}
      </svg>
      <AbsoluteFill style={{backgroundImage: GRAIN, backgroundPosition: `${Math.floor(rnd(Math.floor(f / 2)) * 300)}px ${Math.floor(rnd(Math.floor(f / 2) + 77) * 300)}px`, mixBlendMode: light ? 'multiply' : 'overlay', opacity: light ? 0.16 : 0.30}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 48%, rgba(0,0,0,${light ? 0.22 : 0.55}) 100%)`}} />
    </AbsoluteFill>
  );
};

export const Backdrop: React.FC<{kind: BackdropKind; env?: AmbientKind; mood: Mood; f: number; footage?: string; ep?: string; cleanVideo?: boolean; fit?: 'contain'; rate?: number}> = ({kind, env, mood, f, footage, ep = '004', cleanVideo, fit, rate}) => (
  <AbsoluteFill>
    {kind === 'radar' && <Radar p={PAL[mood]} f={f} />}
    {kind === 'strata' && <Strata p={PAL[mood]} f={f} />}
    {kind === 'dossier' && <Dossier p={PAL[mood]} mood={mood} f={f} footage={footage} ep={ep} cleanVideo={cleanVideo} fit={fit} rate={rate} />}
    {env && <Ambient env={env} mood={mood} f={f} />}
  </AbsoluteFill>
);
