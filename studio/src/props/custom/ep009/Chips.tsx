import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW, Sheet, Bars, Plate} from '../ep008/parts';

// EP 009 chip props (flat linocut: thick ink, cream, crimson accent). Drawn around (0,0), ground at y = 0.
const GOLD = '#D9A441';

// ---------------------------------------------------------------- ep009.gpu-board
// A generic AI accelerator board: dark PCB, one big die, four memory blocks, gold edge connector. No logo.
const Board: React.FC<{f: number; t0: number; dim?: boolean}> = ({f, t0, dim}) => (
  <g opacity={dim ? 0.45 : 1}>
    <rect x={-230} y={-250} width={460} height={230} rx={12} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
    <rect x={-230} y={-250} width={460} height={230} rx={12} fill="#1E3A2E" opacity={0.85 * prog(f, t0 + 10, 10)} />
    <rect x={-80} y={-205} width={160} height={140} fill={KC.cream3} stroke={INK} strokeWidth={5} opacity={prog(f, t0 + 14, 8)} />
    <rect x={-56} y={-181} width={112} height={92} fill={dim ? '#666' : KC.crimsonDeep} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 18, 8)} />
    {[-150, -112, 112, 150].map((x, i) => <rect key={i} x={x - 16} y={-200} width={32} height={130} fill="#8A96A6" stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 20 + i * 2, 6)} />)}
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={-176 + i * 22} y={-26} width={12} height={22} fill={GOLD} stroke={INK} strokeWidth={2} opacity={prog(f, t0 + 24 + i, 5)} />)}
  </g>
);
export const GpuBoard: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0 + 6));
  return (
    <g>
      <ellipse {...groundShadowProps(250, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 4, 70)}) scale(${0.7 + 0.3 * pop})`}><Board f={f} t0={t0} dim={it.dim} /></g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 26} size={22} />}
    </g>
  );
};
export const gpuBoardEvents: CustomProp['events'] = (t) => [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.55, kind: 'tick', db: -19, f: 784}];

// ---------------------------------------------------------------- ep009.ascend-chip
// Square chip package with a plain ASCEND tag. modes: grid (field of small chips), idle (light dims), price (a tag that ticks up), glow.
const Package: React.FC<{f: number; t0: number; idle?: number; glow?: boolean; label?: string}> = ({f, t0, idle = 0, glow, label = 'ASCEND'}) => {
  const lamp = 1 - idle;
  return (
    <g>
      {Array.from({length: 9}).map((_, i) => (
        <g key={i} opacity={prog(f, t0 + 10 + i, 5)}>
          <rect x={-118 + i * 28} y={-26} width={12} height={20} fill={GOLD} stroke={INK} strokeWidth={2} />
          <rect x={-118 + i * 28} y={-266} width={12} height={20} fill={GOLD} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      <rect x={-130} y={-250} width={260} height={230} rx={14} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 18)} />
      <rect x={-130} y={-250} width={260} height={230} rx={14} fill="#2A2F38" opacity={prog(f, t0 + 8, 10)} />
      <rect x={-78} y={-200} width={156} height={124} fill="none" stroke={KC.crimson} strokeWidth={6} {...drawOn(f, t0 + 12, 16)} />
      <rect x={-78} y={-200} width={156} height={124} fill={KC.crimson} opacity={(glow ? 0.35 + 0.15 * Math.sin(f / 6) : 0.12) * prog(f, t0 + 20, 10)} />
      <text y={-128} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={34} letterSpacing={5} fill={KC.cream} opacity={prog(f, t0 + 22, 8)}>{label}</text>
      <circle cx={100} cy={-224} r={9} fill={lamp > 0.2 ? '#7CF29A' : '#3A3A3A'} opacity={0.3 + 0.7 * lamp} stroke={INK} strokeWidth={2} />
    </g>
  );
};
export const AscendChip: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  if (it.mode === 'grid') {
    const cols = it.cols ?? 10, rows = it.rows ?? 5;
    return (
      <g>
        <ellipse {...groundShadowProps(420, 14)} fill={INK} />
        {Array.from({length: cols * rows}).map((_, i) => {
          const c = i % cols, r = Math.floor(i / cols), s = Math.min(1.08, overshoot(f, t0 + i * 0.8));
          return <g key={i} transform={`translate(${(c - (cols - 1) / 2) * 84} ${-20 - (rows - 1 - r) * 76}) scale(${0.26 * s})`} opacity={Math.min(1, s)}><Package f={f} t0={t0 + i * 0.8} label="" /></g>;
        })}
        {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 40} size={24} />}
      </g>
    );
  }
  const pop = Math.min(1.1, overshoot(f, t0 + 4));
  const idle = it.mode === 'idle' ? prog(f, t0 + (it.idleAt ?? 30), 20) : 0;
  const price = it.mode === 'price' ? prog(f, t0 + 20, 30) : 0;
  return (
    <g>
      <ellipse {...groundShadowProps(170, 10)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)}) scale(${0.7 + 0.3 * pop})`}><Package f={f} t0={t0} idle={idle} glow={it.mode === 'glow'} label={it.text ?? 'ASCEND'} /></g>
      {it.mode === 'price' && (
        <g transform={`translate(170 ${-220}) rotate(${Math.sin(f / 9) * 6})`} opacity={prog(f, t0 + 16, 8)}>
          <line x1={-40} y1={0} x2={0} y2={0} stroke={INK} strokeWidth={4} />
          <rect x={0} y={-30} width={150} height={60} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <text x={75} y={12} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} fill={KC.crimson}>{`PRICE ${'▲'.repeat(1 + Math.round(price * 2))}`}</text>
        </g>
      )}
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 24} size={22} />}
    </g>
  );
};
export const ascendChipEvents: CustomProp['events'] = (t, it) => it.mode === 'grid'
  ? [{t, kind: 'keys', db: -22, count: 8}, {t: t + 1.4, kind: 'ping', db: -17, f: 659.3}]
  : [{t, kind: 'whoosh', db: -22, v: 2}, {t: t + 0.6, kind: 'ping', db: -18, f: 880}, ...(it.mode === 'price' ? [{t: t + 0.9, kind: 'tick', db: -18, f: 1318.5}] : [])];

// ---------------------------------------------------------------- ep009.hbm-stack
// Four thin memory layers drop beside a chip die one by one. modes: ban (inside a crate under a ban cross), price (tag), hidden (inside an open server box).
const Layers: React.FC<{f: number; t0: number; x: number; n?: number}> = ({f, t0, x, n = 4}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const s = overshoot(f, t0 + i * 6);
      const y = -26 - i * 30 - (1 - Math.min(1, s)) * 160;
      return <rect key={i} x={x - 60} y={y} width={120} height={24} fill={i % 2 ? '#8A96A6' : '#B6C2D0'} stroke={INK} strokeWidth={4} opacity={Math.min(1, s * 1.4)} />;
    })}
  </g>
);
export const HbmStack: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'die';
  if (mode === 'hidden' || mode === 'ban') {
    const open = prog(f, t0 + 4, 14);
    return (
      <g>
        <ellipse {...groundShadowProps(240, 12)} fill={INK} />
        <rect x={-200} y={-170} width={400} height={170} fill="#B98A55" stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 16)} />
        <path d={`M -200 -170 L ${-200 - 60 * open} ${-170 - 90 * open} L ${-10 - 60 * open} ${-170 - 90 * open} L -10 -170`} fill="#C99A62" stroke={INK} strokeWidth={4} />
        <path d={`M 200 -170 L ${200 + 60 * open} ${-170 - 90 * open} L ${10 + 60 * open} ${-170 - 90 * open} L 10 -170`} fill="#C99A62" stroke={INK} strokeWidth={4} />
        <g transform="translate(0 -60)"><Layers f={f} t0={t0 + 14} x={-70} /><Layers f={f} t0={t0 + 20} x={70} /></g>
        <text y={mode === 'ban' ? -300 : -200} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 34, 8)}>{mode === 'ban' ? 'HBM · EXPORT BLOCKED' : (it.label ?? 'SERVER PACKAGE')}</text>
        {mode === 'ban' && <g opacity={prog(f, t0 + 40, 6)} transform={`scale(${Math.min(1.1, overshoot(f, t0 + 40))})`}><path d="M -150 -250 L 150 20 M 150 -250 L -150 20" stroke={KC.crimson} strokeWidth={18} strokeLinecap="round" /></g>}
      </g>
    );
  }
  const pop = Math.min(1.1, overshoot(f, t0 + 2));
  return (
    <g>
      <ellipse {...groundShadowProps(260, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)}) scale(${0.8 + 0.2 * pop})`}>
        <rect x={-250} y={-30} width={500} height={30} fill="#1E3A2E" stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 16)} />
        <rect x={-90} y={-170} width={180} height={140} fill="#2A2F38" stroke={INK} strokeWidth={SW} opacity={prog(f, t0 + 6, 8)} />
        <rect x={-60} y={-140} width={120} height={80} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 10, 8) * (it.idle ? 0.4 + 0.6 * (1 - prog(f, t0 + 40, 20)) : 1)} />
        <Layers f={f} t0={t0 + 16} x={-170} n={it.n ?? 4} />
        <Layers f={f} t0={t0 + 22} x={170} n={it.n ?? 4} />
        {it.mode === 'price' && (
          <g transform={`translate(240 -150) rotate(${Math.sin(f / 9) * 6})`} opacity={prog(f, t0 + 36, 8)}>
            <rect x={0} y={-28} width={130} height={56} fill={KC.cream} stroke={INK} strokeWidth={4} />
            <text x={65} y={11} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} fill={KC.crimson}>COST ▲</text>
          </g>
        )}
      </g>
      <text y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={6} fill={fg} opacity={prog(f, t0 + 36, 8)}>{it.label ?? 'HBM MEMORY'}</text>
    </g>
  );
};
export const hbmStackEvents: CustomProp['events'] = (t, it) => [
  {t: t + 0.5, kind: 'tick', db: -19, f: 659.3}, {t: t + 0.7, kind: 'tick', db: -20, f: 784}, {t: t + 0.9, kind: 'tick', db: -21, f: 987.8},
  ...(it.mode === 'ban' ? [{t: t + 1.35, kind: 'stamp', db: -10}] : []),
  ...(it.mode === 'hidden' ? [{t, kind: 'paper', db: -15}] : []),
];

// ---------------------------------------------------------------- ep009.superpod
// Rows of cabinets fill with chips, cables draw on, the cluster glows; a power meter climbs.
export const Superpod: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const cab = it.cabinets ?? 6;
  const glow = prog(f, t0 + 50, 20);
  const meter = prog(f, t0 + 30, 60);
  return (
    <g>
      <ellipse {...groundShadowProps(520, 14)} fill={INK} />
      {Array.from({length: cab}).map((_, c) => {
        const x = (c - (cab - 1) / 2) * 150;
        return (
          <g key={c} transform={`translate(${x} 0)`}>
            <rect x={-60} y={-330} width={120} height={330} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0 + c * 3, 16)} />
            {Array.from({length: 8}).map((_, r) => <rect key={r} x={-46} y={-312 + r * 38} width={92} height={26} fill={r % 2 ? '#2A2F38' : '#333A44'} stroke={glow > 0.2 ? KC.crimson : INK} strokeWidth={3} opacity={prog(f, t0 + 8 + c * 3 + r * 2, 5)} />)}
            {c < cab - 1 && <path d="M 60 -170 Q 75 -120 90 -170" fill="none" stroke={KC.crimson} strokeWidth={5} {...drawOn(f, t0 + 34 + c * 3, 10)} />}
          </g>
        );
      })}
      <rect x={-cab * 75 - 10} y={-350} width={cab * 150 + 20} height={360} fill="none" stroke={KC.crimson} strokeWidth={6} opacity={glow * (0.6 + 0.3 * Math.sin(f / 8))} />
      {it.meter !== false && (
        <g transform={`translate(${cab * 75 + 90} -40)`} opacity={prog(f, t0 + 26, 8)}>
          <rect x={-22} y={-280} width={44} height={280} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <rect x={-14} y={-8 - 264 * meter} width={28} height={264 * meter} fill={KC.crimson} />
          <text y={40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={fg}>POWER</text>
        </g>
      )}
      {it.label && <Plate x={0} y={52} text={it.label} f={f} t0={t0 + 56} size={26} />}
    </g>
  );
};
export const superpodEvents: CustomProp['events'] = (t) => [{t, kind: 'keys', db: -22, count: 10}, {t: t + 1.2, kind: 'whoosh', db: -21, v: 3}, {t: t + 1.75, kind: 'ping', db: -16, f: 523.3}];

// ---------------------------------------------------------------- ep009.cuda-wall
// A brick wall whose bricks are lines of code, built row by row up a year ruler 2007 -> 2026; a small chip bumps against it.
export const CudaWall: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const rows = 8, cols = 5;
  return (
    <g>
      <ellipse {...groundShadowProps(380, 12)} fill={INK} />
      {Array.from({length: rows * cols}).map((_, i) => {
        const r = Math.floor(i / cols), c = i % cols, s = prog(f, t0 + r * 6 + c, 6);
        const x = -330 + c * 132 + (r % 2 ? 66 : 0) - (r % 2 && c === cols - 1 ? 0 : 0);
        return (
          <g key={i} opacity={s} transform={`translate(${x} ${-46 - r * 52 - (1 - s) * 30})`}>
            <rect x={0} y={0} width={124} height={44} fill={KC.cream} stroke={INK} strokeWidth={4} />
            <rect x={10} y={12} width={40 + ((i * 37) % 50)} height={7} fill={KC.crimson} opacity={0.7} />
            <rect x={10} y={26} width={60 + ((i * 53) % 40)} height={7} fill={INK} opacity={0.5} />
          </g>
        );
      })}
      <g transform="translate(-400 0)" opacity={prog(f, t0, 10)}>
        <line x1={0} y1={0} x2={0} y2={-470} stroke={fg} strokeWidth={4} />
        <text x={-14} y={-6} textAnchor="end" fontFamily={KF.head} fontWeight={700} fontSize={26} fill={fg}>2007</text>
        <text x={-14} y={-440} textAnchor="end" fontFamily={KF.head} fontWeight={700} fontSize={26} fill={fg} opacity={prog(f, t0 + 50, 8)}>2026</text>
      </g>
      {it.chip && <g transform={`translate(${470 - Math.abs(Math.sin((f - t0) / 10)) * 30} -10) scale(0.25)`} opacity={prog(f, t0 + 30, 8)}><rect x={-130} y={-250} width={260} height={230} rx={14} fill="#2A2F38" stroke={INK} strokeWidth={14} /><text y={-110} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={60} fill={KC.cream}>{it.chip}</text></g>}
      <text y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={6} fill={fg} opacity={prog(f, t0 + 40, 8)}>{it.label ?? 'CUDA · ~20 YEARS OF SOFTWARE'}</text>
    </g>
  );
};
export const cudaWallEvents: CustomProp['events'] = (t) => [{t, kind: 'keys', db: -21, count: 12}, {t: t + 1.7, kind: 'tick', db: -18, f: 523.3}];

export {Sheet, Bars};
