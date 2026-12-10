import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW} from '../ep008/parts';
import {AscendChip as AscendBase, ascendChipEvents as ascendBaseEvents, Superpod as SuperpodBase, superpodEvents as superpodBaseEvents} from '../ep009/Chips';

// EP 010 custom props (Huawei vs Nvidia CUDA). Flat linocut: thick ink, cream, crimson accent, green only for CUDA code.
// Everything is generic: no logos, no real product photos, no faces. Drawn around (0,0), ground at y = 0, up is negative.
const GREEN = '#3FA66B';
const GOLD = '#D9A441';
const STEEL = '#8A96A6';
type Comp = CustomProp['Comp'];
type Evs = CustomProp['events'];

// code lines inside a block: widths in px, drawn as thick strokes
const CodeLines: React.FC<{f: number; t0: number; x: number; y: number; w: number; rows: number; color?: string; gap?: number}> = ({f, t0, x, y, w, rows, color = GREEN, gap = 14}) => (
  <g>
    {Array.from({length: rows}).map((_, i) => {
      const ww = w * (0.45 + ((i * 37) % 55) / 100);
      return <line key={i} x1={x} y1={y + i * gap} x2={x + ww} y2={y + i * gap} stroke={color} strokeWidth={5} strokeLinecap="round" opacity={prog(f, t0 + i * 2, 6)} />;
    })}
  </g>
);

// ------------------------------------------------------------------ ep010.cuda-wall
// A brick wall of green code lines, built row by row, with a 2006 -> 2026 ruler. modes: build (default), gate, outline, crack, shrink.
const Plate: React.FC<{x: number; y: number; text: string; f: number; t0: number; size?: number}> = ({x, y, text, f, t0, size = 22}) => {
  const w = text.length * (size * 0.74 + 3) + 40;
  return (
    <g transform={`translate(${x} ${y})`} opacity={prog(f, t0, 8)}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} fill={KC.cream} stroke={INK} strokeWidth={4} />
      <text y={size * 0.34} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={size} letterSpacing={3} fill={INK}>{text}</text>
    </g>
  );
};

export const CudaWall: Comp = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'build';
  const rows = 6, cols = 5, bw = 92, bh = 46;
  const x0 = -(cols * bw) / 2;
  const shrink = mode === 'shrink' ? 1 - prog(f, t0 + 24, 40) * 0.55 : 1;
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const off = r % 2 ? bw / 2 : 0;
    const x = x0 + c * bw + off - (r % 2 ? bw / 2 : 0);
    const y = -(r + 1) * bh;
    const gate = mode === 'gate' && r < 2 && c === 2;
    if (gate) continue;
    if (mode === 'outline' && !(r === 0 && (c === 0 || c === 4))) continue;
    const a = t0 + 6 + r * 5 + c;
    const s = Math.min(1.1, overshoot(f, a));
    bricks.push(
      <g key={`${r}-${c}`} transform={`translate(${x + bw / 2} ${y + bh / 2}) scale(${s})`} opacity={Math.min(1, s)}>
        <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} fill={KC.black3} stroke={INK} strokeWidth={4} {...drawOn(f, a, 12)} />
        <line x1={-30} y1={-8} x2={22} y2={-8} stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
        <line x1={-30} y1={8} x2={4} y2={8} stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
      </g>,
    );
  }
  const labelT = prog(f, t0 + 8, 10);
  return (
    <g>
      <ellipse {...groundShadowProps(300, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 2, 80)})`}>
        {mode === 'outline' && <rect x={x0} y={-rows * bh} width={cols * bw} height={rows * bh} fill="none" stroke={KC.crimson} strokeWidth={6} strokeDasharray="22 14" {...{opacity: prog(f, t0, 14)}} />}
        {bricks}
        {mode === 'crack' && <path d={`M 0 ${-rows * bh} L -18 ${-rows * bh + 60} L 14 ${-rows * bh + 120} L -22 ${-rows * bh + 190} L 10 ${-rows * bh + 250} L -8 0`} fill="none" stroke={KC.crimson} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" {...drawOn(f, t0 + 12, 26)} />}
        {mode === 'gate' && (
          <g>
            <rect x={-bw / 2 - 6} y={-2 * bh - 6} width={bw + 12} height={2 * bh + 6} fill="none" stroke={GOLD} strokeWidth={5} strokeDasharray="10 8" opacity={prog(f, t0 + 20, 8)} />
            <rect x={-300 + prog(f, t0 + 30, 22) * 160} y={-70} width={60} height={60} fill={KC.crimson} stroke={INK} strokeWidth={5} opacity={prog(f, t0 + 28, 6)} transform={`translate(${-Math.sin(prog(f, t0 + 50, 10) * Math.PI) * 24} 0)`} />
            <text x={-270} y={-90} fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={fg} opacity={prog(f, t0 + 34, 8)}>NO PASS</text>
          </g>
        )}
        {it.label && <Plate x={0} y={-rows * bh - 30} text={it.label} f={f} t0={t0 + 14} size={22} />}
      </g>
      {/* ruler 2006 -> 2026 */}
      <g opacity={prog(f, t0 + 16, 10)}>
        <line x1={x0} y1={38} x2={x0 + cols * bw * shrink} y2={38} stroke={fg} strokeWidth={5} />
        <circle cx={x0} cy={38} r={9} fill={KC.crimson} stroke={INK} strokeWidth={3} />
        <circle cx={x0 + cols * bw * shrink} cy={38} r={9} fill={KC.crimson} stroke={INK} strokeWidth={3} />
        <text x={x0} y={82} textAnchor="middle" fontFamily={KF.display} fontSize={40} fill={fg}>2006</text>
        <text x={x0 + cols * bw * shrink} y={82} textAnchor="middle" fontFamily={KF.display} fontSize={40} fill={fg}>2026</text>
      </g>
    </g>
  );
};
export const cudaWallEvents: Evs = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.3, kind: 'tick', db: -20, f: 523.3}, {t: t + 0.55, kind: 'tick', db: -20, f: 659.3},
  ...(it.mode === 'crack' ? [{t: t + 0.6, kind: 'impact', db: -16}] : []),
  ...(it.mode === 'gate' ? [{t: t + 1.0, kind: 'impact', db: -18}] : []),
];

// ------------------------------------------------------------------ ep010.gpu-card
// A generic gaming graphics card: shroud, two fans, gold edge connector. modes: spin, bench, pair, board.
const Fan: React.FC<{cx: number; spin: number; dark?: boolean}> = ({cx, spin, dark}) => (
  <g transform={`translate(${cx} -92)`}>
    <circle r={52} fill={dark ? '#222' : KC.black3} stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${spin})`}>
      {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 Q 22 -16 14 -44 Q -6 -34 0 0 Z" fill={KC.cream3} stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}
    </g>
    <circle r={9} fill={KC.crimson} stroke={INK} strokeWidth={3} />
  </g>
);
const Card: React.FC<{f: number; t0: number; mode: string; dx?: number}> = ({f, t0, mode, dx = 0}) => {
  const spin = mode === 'spin' ? (f - t0) * 22 * prog(f, t0 + 4, 20) : (f - t0) * 4;
  const dark = mode === 'board';
  return (
    <g transform={`translate(${dx} 0)`}>
      <rect x={-210} y={-170} width={420} height={140} rx={14} fill={dark ? '#14181F' : KC.cream} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
      <rect x={-210} y={-170} width={420} height={140} rx={14} fill={dark ? '#14181F' : KC.crimsonDeep} opacity={0.9 * prog(f, t0 + 10, 10)} />
      <Fan cx={-100} spin={spin} dark={dark} />
      <Fan cx={100} spin={-spin} dark={dark} />
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={-170 + i * 26} y={-30} width={14} height={20} fill={GOLD} stroke={INK} strokeWidth={2} opacity={prog(f, t0 + 12 + i, 5)} />)}
      {mode === 'bench' && <text x={0} y={-150} textAnchor="middle" fontFamily={KF.type} fontSize={22} fill={KC.cream} opacity={prog(f, t0 + 22, 8)}>F = m · a</text>}
    </g>
  );
};
export const GpuCard: Comp = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'spin';
  const pop = Math.min(1.1, overshoot(f, t0 + 6));
  return (
    <g>
      <ellipse {...groundShadowProps(mode === 'pair' ? 400 : 240, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 4, 70)}) scale(${0.7 + 0.3 * pop})`}>
        {mode === 'pair' ? <><Card f={f} t0={t0} mode="pair" dx={-230} /><Card f={f} t0={t0 + 6} mode="pair" dx={230} /></> : <Card f={f} t0={t0} mode={mode} />}
        {mode === 'spin' && Array.from({length: 8}).map((_, i) => {
          const u = prog(f, t0 + 18 + i * 3, 30);
          return <rect key={i} x={-60 + i * 18 + u * (i % 2 ? 90 : -90)} y={-190 - u * 150 - (i % 3) * 14} width={14} height={14} fill={i % 2 ? KC.crimson : KC.cream3} stroke={INK} strokeWidth={2} opacity={1 - u} />;
        })}
      </g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 26} size={22} />}
    </g>
  );
};
export const gpuCardEvents: Evs = (t, it) => [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.5, kind: 'tick', db: -19, f: 659.3}, ...(it.mode === 'spin' ? [{t: t + 0.7, kind: 'ping', db: -18, f: 784}] : [])];

// ------------------------------------------------------------------ ep010.ascend-chip
// Wraps the EP 009 chip package and adds modes: pile (a pile that rises), conveyor (belt + buyer queue), slot (BACKUP -> DEFAULT). Others (grid, glow, idle) pass through.
// A flat 2D chip seen from the top: ink-outlined package, bevel line, die with a fine grid, gold pins on all four sides, pin-1 dot, flat offset shadow.
// tone 'ascend' = crimson package (Huawei), 'nvidia' = slate package with a green die. Drawn around (0,0) = the chip's centre, 104 px package.
const TONES = {
  ascend: {body: KC.crimsonDeep, bevel: '#B3262C', die: '#E8D9C2', dieLine: KC.crimson, dot: '#F2EEE6'},
  nvidia: {body: '#3B4757', bevel: '#5B6B80', die: '#1F6B47', dieLine: '#8FE3B1', dot: '#8FE3B1'},
} as const;
type Tone = keyof typeof TONES;
export const ChipArt: React.FC<{tone?: Tone}> = ({tone = 'ascend'}) => {
  const c = TONES[tone];
  const pins = [-36, -18, 0, 18, 36];
  return (
    <g strokeLinejoin="round">
      <rect x={-52 + 7} y={-52 + 9} width={104} height={104} rx={14} fill={INK} opacity={0.22} />
      {pins.map((q) => (
        <g key={q} fill={GOLD} stroke={INK} strokeWidth={2.5}>
          <rect x={q - 5} y={-66} width={10} height={16} rx={2.5} /><rect x={q - 5} y={50} width={10} height={16} rx={2.5} />
          <rect x={-66} y={q - 5} width={16} height={10} rx={2.5} /><rect x={50} y={q - 5} width={16} height={10} rx={2.5} />
        </g>
      ))}
      <rect x={-52} y={-52} width={104} height={104} rx={14} fill={c.body} stroke={INK} strokeWidth={4.5} />
      <rect x={-43} y={-43} width={86} height={86} rx={9} fill="none" stroke={c.bevel} strokeWidth={2.5} />
      <rect x={-26} y={-26} width={52} height={52} rx={6} fill={c.die} stroke={INK} strokeWidth={3.5} />
      {[-8, 8].map((q) => <g key={q} stroke={c.dieLine} strokeWidth={2.2} strokeLinecap="round" opacity={0.85}><line x1={-17} y1={q} x2={17} y2={q} /><line x1={q} y1={-17} x2={q} y2={17} /></g>)}
      <circle cx={-37} cy={-37} r={4.5} fill={c.dot} stroke={INK} strokeWidth={1.8} />
    </g>
  );
};
// One chip pops in: it drops a little, overshoots, settles, with a small ring of sparks; paired with a 'pop' sound (pileEvents).
const MiniChip: React.FC<{x: number; y: number; f: number; a: number; s?: number; tone?: Tone; i?: number}> = ({x, y, f, a, s = 1, tone = 'ascend', i = 0}) => {
  const k = Math.min(1.14, overshoot(f, a)), u = prog(f, a, 14), burst = prog(f, a, 10);
  const c = TONES[tone];
  return (
    <g transform={`translate(${x} ${y})`}>
      {f >= a && burst < 1 && Array.from({length: 6}).map((_, q) => {
        const ang = (q / 6) * Math.PI * 2 + 0.3, r0 = 62 * s + burst * 22, r1 = r0 + 14 * (1 - burst);
        return <line key={q} x1={Math.cos(ang) * r0} y1={-52 * s + Math.sin(ang) * r0} x2={Math.cos(ang) * r1} y2={-52 * s + Math.sin(ang) * r1} stroke={tone === 'ascend' ? KC.crimson : c.dieLine} strokeWidth={4} strokeLinecap="round" opacity={1 - burst} />;
      })}
      <g transform={`translate(0 ${-52 * s - (1 - u) * 26 * s}) rotate(${(1 - u) * (i % 2 ? -9 : 9)}) scale(${s * k})`} opacity={Math.min(1, k * 1.4)}>
        <ChipArt tone={tone} />
      </g>
    </g>
  );
};
export const PILE_STEP = 5; // frames between chips
export const pileEvents = (t: number, n: number): {t: number; kind: string; db: number; f: number}[] =>
  Array.from({length: n}, (_, i) => ({t: t + (i * PILE_STEP) / 30, kind: 'pop', db: -20, f: 520 + (i % 6) * 48}));
export const AscendChip: Comp = (p) => {
  const {f, t0, fg, it} = p;
  const mode = it.mode;
  if (mode === 'pile') {
    const n = it.n ?? 10, tone: Tone = it.tone === 'nvidia' ? 'nvidia' : 'ascend';
    return (
      <g>
        <ellipse {...groundShadowProps(640, 12)} fill={INK} />
        {Array.from({length: n}).map((_, i) => <MiniChip key={i} x={-264 + (i % 5) * 132 + (Math.floor(i / 5) % 2) * 66} y={-Math.floor(i / 5) * 104} f={f} a={t0 + i * PILE_STEP} tone={tone} i={i} />)}
        {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + n * PILE_STEP + 6} size={24} />}
      </g>
    );
  }
  if (mode === 'conveyor') {
    const off = ((f - t0) * 3) % 120;
    return (
      <g>
        <ellipse {...groundShadowProps(420, 10)} fill={INK} />
        <path d="M -380 -8 L 380 -8" stroke={INK} strokeWidth={14} {...drawOn(f, t0, 16)} />
        {Array.from({length: 6}).map((_, i) => <MiniChip key={i} x={-340 + i * 120 + off} y={-14} f={f} a={t0 + 6} s={0.7} i={i} />)}
        {Array.from({length: 8}).map((_, i) => (
          <g key={i} transform={`translate(${420 + i * 54} -4)`} opacity={prog(f, t0 + 12 + i * 2, 6)}>
            <circle cy={-86} r={18} fill={fg} stroke={INK} strokeWidth={3} /><rect x={-16} y={-66} width={32} height={62} rx={10} fill={fg} stroke={INK} strokeWidth={3} />
          </g>
        ))}
        {it.label && <Plate x={0} y={52} text={it.label} f={f} t0={t0 + 24} size={22} />}
      </g>
    );
  }
  if (mode === 'slot') {
    const u = prog(f, t0 + 24, 22);
    const k = 1 + (Math.min(1.12, overshoot(f, t0 + 24)) - 1);
    return (
      <g>
        <ellipse {...groundShadowProps(380, 10)} fill={INK} />
        {[-190, 190].map((x, i) => (
          <g key={i}>
            <rect x={x - 80} y={-120} width={160} height={110} rx={10} fill="none" stroke={fg} strokeWidth={5} strokeDasharray="14 10" {...{opacity: prog(f, t0 + i * 4, 10)}} />
            <text x={x} y={-142} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 8, 8)}>{i ? 'DEFAULT' : 'BACKUP'}</text>
          </g>
        ))}
        <MiniChip x={-190 + 380 * u} y={-18} f={f} a={t0 + 4} s={k} />
      </g>
    );
  }
  return <g><AscendBase {...p} it={{...it, label: undefined}} />{it.label && <Plate x={0} y={it.mode === 'grid' || it.mode === 'pile' ? 46 : 46} text={it.label} f={f} t0={t0 + 26} size={it.mode === 'pile' ? 24 : 22} />}</g>;
};
export const ascendChipEvents: Evs = (t, it) => (it.mode === 'pile' ? pileEvents(t, it.n ?? 10)
  : it.mode === 'conveyor' ? [{t, kind: 'whoosh', db: -23, v: 1}, {t: t + 0.6, kind: 'tick', db: -20, f: 587.3}]
  : it.mode === 'slot' ? [{t, kind: 'tick', db: -19, f: 440}, {t: t + 1.0, kind: 'ping', db: -17, f: 784}]
  : ascendBaseEvents(t, it));

// ------------------------------------------------------------------ ep010.code-port
// A block of CUDA code on a laptop lifting into a converter funnel; red errors out the other side. modes: misfit, box, robot.
const Block: React.FC<{f: number; t0: number; x: number; y: number; w?: number; h?: number; color?: string; notch?: 'a' | 'b'; label?: string}> = ({f, t0, x, y, w = 150, h = 110, color = GREEN, notch, label}) => {
  const k = Math.min(1.1, overshoot(f, t0));
  const d = notch === 'a' ? `M 0 0 L ${w} 0 L ${w} ${h} L ${w * 0.6} ${h} L ${w * 0.6} ${h - 22} L ${w * 0.4} ${h - 22} L ${w * 0.4} ${h} L 0 ${h} Z` : notch === 'b' ? `M 0 0 L ${w * 0.35} 0 L ${w * 0.35} 22 L ${w * 0.65} 22 L ${w * 0.65} 0 L ${w} 0 L ${w} ${h} L 0 ${h} Z` : `M 0 0 L ${w} 0 L ${w} ${h} L 0 ${h} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k)}>
      <path d={d} fill={KC.black3} stroke={INK} strokeWidth={5} strokeLinejoin="round" {...drawOn(f, t0, 14)} />
      <CodeLines f={f} t0={t0 + 8} x={16} y={26} w={w - 40} rows={Math.floor((h - 30) / 18)} color={color} gap={18} />
      {label && <text x={w / 2} y={-12} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={color === GREEN ? GREEN : KC.crimson}>{label}</text>}
    </g>
  );
};
export const CodePort: Comp = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'port';
  const lift = prog(f, t0 + 18, 30);
  return (
    <g>
      <ellipse {...groundShadowProps(340, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)})`}>
        {mode === 'misfit' && <>
          <Block f={f} t0={t0} x={-300} y={-150} notch="a" label="CUDA" />
          <Block f={f} t0={t0 + 6} x={150} y={-150} notch="b" color={KC.crimson} label="CANN" />
          <path d="M -120 -90 L 130 -90" stroke={fg} strokeWidth={6} strokeDasharray="12 10" opacity={prog(f, t0 + 20, 10)} />
          <g transform={`translate(${-6 + Math.sin(f / 3) * 6 * prog(f, t0 + 24, 6)} -90)`} opacity={prog(f, t0 + 26, 6)}><text textAnchor="middle" fontFamily={KF.display} fontSize={64} fill={KC.crimson}>✕</text></g>
        </>}
        {mode === 'box' && <>
          <rect x={-120} y={-130} width={240} height={130} fill={KC.crimsonDeep} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 18)} />
          <g transform={`rotate(${-prog(f, t0 + 24, 14) * 64} -120 -130)`}><rect x={-126} y={-160} width={252} height={32} fill={KC.crimson} stroke={INK} strokeWidth={SW} /></g>
          <path d={`M -16 -110 L -16 ${-130 - prog(f, t0 + 14, 10) * 26} A 16 16 0 0 1 16 ${-130 - prog(f, t0 + 14, 10) * 26} L 16 -110`} fill="none" stroke={GOLD} strokeWidth={8} opacity={prog(f, t0 + 8, 6)} />
          <rect x={-30} y={-110} width={60} height={46} rx={6} fill={GOLD} stroke={INK} strokeWidth={5} opacity={prog(f, t0 + 8, 6)} />
          {[0, 1, 2, 3, 4].map((i) => { const u = prog(f, t0 + 26 + i * 4, 24); return <rect key={i} x={-20 + i * 28 + u * (i - 2) * 90} y={-190 - u * 90} width={34} height={44} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={u > 0 ? 1 - u * 0.4 : 0} transform={`rotate(${u * (i - 2) * 24} 0 0)`} />; })}
          <text y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={fg} opacity={prog(f, t0 + 12, 8)}>CANN · OPEN</text>
        </>}
        {mode === 'robot' && <>
          {Array.from({length: 4}).map((_, i) => <Block key={i} f={f} t0={t0 + 4 + i * 5} x={-250 + i * 126} y={-100} w={106} h={70} />)}
          <g transform={`translate(${-200 + prog(f, t0 + 20, 40) * 400} -190)`} opacity={prog(f, t0 + 16, 8)}>
            <path d="M 0 -80 L 0 -20 M -22 -20 L 22 -20 L 14 14 M 22 -20 L 30 14 M -22 -20 L -30 14" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
            <rect x={-26} y={-110} width={52} height={32} rx={8} fill={KC.cream} stroke={INK} strokeWidth={5} /><circle cx={-9} cy={-94} r={5} fill={KC.crimson} /><circle cx={9} cy={-94} r={5} fill={KC.crimson} />
          </g>
        </>}
        {mode === 'port' && <>
          <rect x={-300} y={-60} width={170} height={110} rx={8} fill={KC.cream3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 16)} />
          <rect x={-330} y={46} width={230} height={16} rx={6} fill={KC.cream2} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 6, 8)} />
          <g transform={`translate(${lift * 250} ${-lift * 90})`}><Block f={f} t0={t0 + 8} x={-290} y={-170} w={150} h={100} label="CUDA" /></g>
          <path d="M 60 -250 L 200 -250 L 150 -140 L 110 -140 Z" fill={KC.crimsonDeep} stroke={INK} strokeWidth={SW} {...drawOn(f, t0 + 14, 16)} />
          {[0, 1, 2].map((i) => { const u = prog(f, t0 + 40 + i * 6, 20); return <line key={i} x1={130 + u * 150} y1={-120 + i * 22} x2={190 + u * 150} y2={-120 + i * 22} stroke={KC.crimson} strokeWidth={7} strokeLinecap="round" opacity={u > 0 ? 1 - u * 0.5 : 0} />; })}
        </>}
        {it.label && <Plate x={0} y={96} text={it.label} f={f} t0={t0 + 30} size={22} />}
      </g>
    </g>
  );
};
export const codePortEvents: Evs = (t, it) => (it.mode === 'box' ? [{t, kind: 'paper', db: -19}, {t: t + 0.9, kind: 'ping', db: -17, f: 659.3}]
  : it.mode === 'misfit' ? [{t, kind: 'tick', db: -19, f: 523.3}, {t: t + 0.8, kind: 'slam', db: -20}]
  : [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 1.0, kind: 'tick', db: -19, f: 392}, {t: t + 1.3, kind: 'tick', db: -19, f: 349}]);

// ------------------------------------------------------------------ ep010.dev-desk
// A faceless person at a laptop with code on the screen. modes: row, queue, class, agent.
const Person: React.FC<{f: number; a: number; x: number; s?: number; fill?: string; desk?: boolean}> = ({f, a, x, s = 1, fill = KC.cream, desk = true}) => {
  const k = Math.min(1.1, overshoot(f, a));
  return (
    <g transform={`translate(${x} 0) scale(${s * k})`} opacity={Math.min(1, k)}>
      <circle cy={-176} r={26} fill={fill} stroke={INK} strokeWidth={5} />
      <path d="M -40 -4 L -34 -120 Q 0 -146 34 -120 L 40 -4 Z" fill={fill} stroke={INK} strokeWidth={5} {...drawOn(f, a, 14)} />
      {desk && <>
        <rect x={-62} y={-66} width={124} height={58} rx={5} fill={KC.black3} stroke={INK} strokeWidth={4} />
        <CodeLines f={f} t0={a + 8} x={-48} y={-54} w={84} rows={3} gap={14} />
      </>}
    </g>
  );
};
export const DevDesk: Comp = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'single';
  return (
    <g>
      <ellipse {...groundShadowProps(mode === 'row' || mode === 'queue' || mode === 'class' ? 400 : 140, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 90)})`}>
        {mode === 'single' && <Person f={f} a={t0} x={0} s={1.4} />}
        {mode === 'row' && [-300, -150, 0, 150, 300].map((x, i) => <Person key={i} f={f} a={t0 + i * 4} x={x} s={0.9} />)}
        {mode === 'queue' && <>
          {Array.from({length: 10}).map((_, i) => <Person key={i} f={f} a={t0 + i * 3} x={-330 + i * 66} s={0.55} desk={false} fill={i % 3 ? KC.cream : KC.cream3} />)}
          <rect x={150} y={-170} width={200} height={150} fill={KC.black3} stroke={INK} strokeWidth={SW} opacity={prog(f, t0 + 20, 10)} />
          <CodeLines f={f} t0={t0 + 22} x={170} y={-140} w={150} rows={6} gap={20} />
        </>}
        {mode === 'class' && <>
          {[-200, 200].map((x, i) => <g key={i}><Person f={f} a={t0 + i * 6} x={x} s={1} desk={false} />
            <g transform={`translate(${x} -60) rotate(${-prog(f, t0 + 16 + i * 6, 12) * 8})`} opacity={prog(f, t0 + 14 + i * 6, 8)}><rect x={-60} y={-40} width={120} height={80} fill={i ? KC.crimson : GREEN} stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={KF.display} fontSize={40} fill={KC.cream}>{i ? 'CANN' : 'CUDA'}</text></g></g>)}
        </>}
        {mode === 'agent' && <>
          <g transform={`scale(${Math.min(1.1, overshoot(f, t0))})`}>
            <rect x={-70} y={-190} width={140} height={110} rx={22} fill={KC.cream} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 16)} />
            <circle cx={-26} cy={-140} r={11} fill={KC.crimson} /><circle cx={26} cy={-140} r={11} fill={KC.crimson} />
            <line x1={0} y1={-190} x2={0} y2={-220} stroke={INK} strokeWidth={5} /><circle cy={-228} r={9} fill={KC.crimson} stroke={INK} strokeWidth={3} />
            <text y={-100} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={INK}>AI AGENT</text>
          </g>
          {Array.from({length: 5}).map((_, i) => <rect key={i} x={110 + (i % 3) * 58} y={-80 - Math.floor(i / 3) * 40 - prog(f, t0 + 14 + i * 5, 10) * 0} width={52} height={32} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 14 + i * 5, 8)} />)}
        </>}
        {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 24} size={22} />}
      </g>
    </g>
  );
};
export const devDeskEvents: Evs = (t) => [{t, kind: 'whoosh', db: -23, v: 1}, {t: t + 0.4, kind: 'tick', db: -20, f: 587.3}, {t: t + 0.6, kind: 'tick', db: -20, f: 698.5}];

// ------------------------------------------------------------------ ep010.ai-model
// An AI model as a block of stacked layers on a pedestal. modes: sealed (CLOSED MODEL lid), glass (open), blueprint (V5 dashed), polish (cloth).
export const AiModel: Comp = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'glass';
  const layers = 5;
  const k = Math.min(1.1, overshoot(f, t0 + 4));
  const bp = mode === 'blueprint';
  return (
    <g>
      <ellipse {...groundShadowProps(210, 12)} fill={INK} />
      <rect x={-170} y={-24} width={340} height={24} fill={KC.cream3} stroke={INK} strokeWidth={5} {...drawOn(f, t0, 12)} />
      <g transform={`translate(0 ${bob(f, 4, 70)}) scale(${0.8 + 0.2 * k})`}>
        {Array.from({length: layers}).map((_, i) => {
          const y = -34 - i * 40, a = t0 + 8 + i * 4;
          const d = `M -130 ${y} L -90 ${y - 30} L 150 ${y - 30} L 110 ${y} Z`;
          return (
            <g key={i} opacity={prog(f, a, 8)}>
              <path d={d} fill={bp ? 'none' : i % 2 ? KC.black3 : '#27303B'} stroke={bp ? KC.crimson : INK} strokeWidth={5} strokeDasharray={bp ? '16 10' : undefined} strokeLinejoin="round" {...(bp ? {} : drawOn(f, a, 12))} />
              {!bp && <path d={`M -110 ${y - 8} L 90 ${y - 8}`} stroke={GREEN} strokeWidth={4} strokeLinecap="round" opacity={0.7} />}
            </g>
          );
        })}
        {mode === 'sealed' && (
          <g opacity={prog(f, t0 + 26, 8)} transform={`translate(0 ${(1 - prog(f, t0 + 26, 10)) * -40})`}>
            <path d={`M -140 ${-34 - layers * 40} L -100 ${-34 - layers * 40 - 30} L 160 ${-34 - layers * 40 - 30} L 120 ${-34 - layers * 40} Z`} fill={KC.crimson} stroke={INK} strokeWidth={5} />
            <text x={10} y={-34 - layers * 40 - 6} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={KC.cream}>CLOSED MODEL</text>
          </g>
        )}
        {mode === 'glass' && <path d={`M -140 -30 L -140 ${-40 - layers * 40} L 120 ${-40 - layers * 40} L 160 ${-70 - layers * 40} M 160 ${-70 - layers * 40} L 160 -60`} fill="none" stroke={KC.cream} strokeWidth={4} opacity={0.5 * prog(f, t0 + 24, 10)} />}
        {mode === 'polish' && <g transform={`translate(${Math.sin((f - t0) / 5) * 90} ${-110 - Math.cos((f - t0) / 7) * 20})`} opacity={prog(f, t0 + 20, 8)}><rect x={-34} y={-18} width={68} height={36} rx={14} fill={KC.cream} stroke={INK} strokeWidth={4} /><path d="M -24 -26 L -14 -40 M 4 -26 L 14 -40 M 22 -26 L 32 -40" stroke={GOLD} strokeWidth={5} strokeLinecap="round" /></g>}
        {bp && <text x={20} y={-34 - layers * 40 - 40} textAnchor="middle" fontFamily={KF.display} fontSize={(it.text ?? 'V5').length > 4 ? 52 : 80} fill={KC.crimson} opacity={prog(f, t0 + 24, 10)}>{it.text ?? 'V5'}</text>}
        {it.text && !bp && <text x={10} y={-34 - layers * 40 - 40} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={fg} opacity={prog(f, t0 + 24, 10)}>{it.text}</text>}
      </g>
      {it.label && <Plate x={0} y={52} text={it.label} f={f} t0={t0 + 28} size={22} />}
    </g>
  );
};
export const aiModelEvents: Evs = (t, it) => [{t, kind: it.mode === 'sealed' ? 'slam' : 'whoosh', db: it.mode === 'sealed' ? -19 : -22, v: 1}, {t: t + 0.6, kind: 'ping', db: -18, f: 523.3}];

// ------------------------------------------------------------------ ep010.training-run
// A training-run monitor: progress bar climbs, loss line climbs and crashes red, counter RUNS: 0. mode ok = a full green run.
export const TrainingRun: Comp = ({f, t0, fg, it}) => {
  const ok = it.mode === 'ok';
  const cyc = 58;
  const local = Math.max(0, f - t0 - 14);
  const run = ok ? 1 : Math.floor(local / cyc);
  const u = ok ? Math.min(1, local / 80) : Math.min(1, (local % cyc) / (cyc * 0.8));
  const crashed = !ok && (local % cyc) > cyc * 0.8;
  const barColor = ok ? GREEN : crashed ? KC.crimson : GOLD;
  const pts = Array.from({length: 11}).map((_, i) => { const x = -190 + i * 38; const y = 120 - Math.min(u, i / 10) * 150 + (crashed ? 0 : 0); return `${x},${y}`; }).join(' ');
  const pop = Math.min(1.1, overshoot(f, t0 + 4));
  return (
    <g>
      <ellipse {...groundShadowProps(260, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)}) scale(${0.85 + 0.15 * pop})`}>
        <rect x={-250} y={-320} width={500} height={300} rx={14} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
        <rect x={-100} y={-20} width={200} height={30} fill={KC.cream3} stroke={INK} strokeWidth={4} />
        <text x={-220} y={-282} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={KC.cream}>{it.title ?? 'TRAINING RUN'}</text>
        <rect x={-220} y={-262} width={440} height={28} fill="none" stroke={KC.cream} strokeWidth={4} opacity={prog(f, t0 + 8, 8)} />
        <rect x={-220} y={-262} width={440 * u} height={28} fill={barColor} opacity={prog(f, t0 + 8, 8)} />
        <polyline points={pts} fill="none" stroke={barColor} strokeWidth={6} strokeLinejoin="round" opacity={prog(f, t0 + 12, 8)} transform="translate(0 -200) scale(1 0.8)" />
        {!ok && crashed && <g transform="translate(0 -170)"><text textAnchor="middle" fontFamily={KF.display} fontSize={96} fill={KC.crimson}>CRASH</text></g>}
        <text x={0} y={-60} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={ok ? GREEN : KC.cream}>{ok ? 'RUN COMPLETE' : `RUNS: 0 · TRIES: ${Math.min(9, run + 1)}`}</text>
      </g>
      {it.label && <Plate x={0} y={52} text={it.label} f={f} t0={t0 + 26} size={22} />}
    </g>
  );
};
export const trainingRunEvents: Evs = (t, it) => (it.mode === 'ok' ? [{t, kind: 'ping', db: -17, f: 784}] : [{t, kind: 'tick', db: -20, f: 440}, {t: t + 1.4, kind: 'slam', db: -18}, {t: t + 3.3, kind: 'slam', db: -18}]);

// ------------------------------------------------------------------ ep010.superpod
// Rows of cabinets filling with chips, cables, the hall glows as one machine; wraps the EP 009 prop and adds a demand gauge.
export const Superpod: Comp = (p) => {
  const {f, t0, fg, it} = p;
  return (
    <g>
      <SuperpodBase {...p} it={{...it, label: undefined}} />
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 30} size={22} />}
      {it.gauge && (
        <g transform="translate(470 -200)" opacity={prog(f, t0 + 24, 10)}>
          <rect x={-30} y={-120} width={60} height={240} fill="none" stroke={fg} strokeWidth={5} />
          <rect x={-30} y={120 - 240 * prog(f, t0 + 28, 40)} width={60} height={240 * prog(f, t0 + 28, 40)} fill={KC.crimson} stroke={INK} strokeWidth={3} />
          <text y={160} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={fg}>DEMAND</text>
        </g>
      )}
    </g>
  );
};
export const superpodEvents: Evs = (t, it) => superpodBaseEvents(t, it);

// ------------------------------------------------------------------ ep010.license-terms
// A licence page that scrolls; one clause highlights crimson; tag TRANSLATION LAYERS.
export const LicenseTerms: Comp = ({f, t0, fg, it}) => {
  const k = Math.min(1.1, overshoot(f, t0 + 4));
  const scroll = prog(f, t0 + 10, 40) * 90;
  const hl = prog(f, t0 + 36, 10);
  return (
    <g>
      <ellipse {...groundShadowProps(210, 10)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)}) scale(${0.85 + 0.15 * k})`}>
        <rect x={-190} y={-440} width={380} height={440} fill={KC.cream} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
        <clipPath id="lt-clip"><rect x={-190} y={-440} width={380} height={440} /></clipPath>
        <g clipPath="url(#lt-clip)">
          <text x={0} y={-400} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={INK}>LICENSE TERMS</text>
          <g transform={`translate(0 ${-scroll})`}>
            {Array.from({length: 14}).map((_, i) => {
              const y = -360 + i * 36;
              const hot = i === 8;
              return <g key={i}>
                {hot && <rect x={-170} y={y - 20} width={340} height={30} fill={KC.crimson} opacity={hl} />}
                <line x1={-160} y1={y} x2={-160 + (hot ? 320 : 220 + ((i * 53) % 100))} y2={y} stroke={hot && hl > 0.5 ? KC.cream : INK} strokeWidth={5} strokeLinecap="round" opacity={0.85 * prog(f, t0 + 8 + i, 6)} />
              </g>;
            })}
          </g>
        </g>
        <g transform="translate(150 -110) rotate(-6)" opacity={prog(f, t0 + 40, 8)}>
          <rect x={-130} y={-24} width={260} height={48} fill={KC.crimson} stroke={INK} strokeWidth={4} />
          <text y={9} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={KC.cream}>TRANSLATION LAYERS</text>
        </g>
      </g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 30} size={22} />}
    </g>
  );
};
export const licenseTermsEvents: Evs = (t) => [{t, kind: 'paper', db: -19}, {t: t + 1.2, kind: 'stamp', db: -17}];

// ------------------------------------------------------------------ ep010.contest-board
// An image-contest scoreboard: rows of teams, the AlexNet row far ahead (lowest error), a crimson margin bar between it and the runner-up.
export const ContestBoard: Comp = ({f, t0, fg, it}) => {
  const rows: [string, number][] = [['TEAM D', 29.8], ['TEAM C', 27.0], ['RUNNER-UP', 26.2], ['ALEXNET', 15.3]];
  const k = Math.min(1.1, overshoot(f, t0 + 4));
  const sc = 11;
  return (
    <g>
      <ellipse {...groundShadowProps(320, 12)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 80)}) scale(${0.85 + 0.15 * k})`}>
        <rect x={-320} y={-330} width={640} height={320} rx={10} fill={KC.black3} stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
        <text x={-296} y={-292} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={KC.cream}>IMAGE CONTEST · ERROR RATE (LOWER = BETTER)</text>
        {rows.map(([n, v], i) => {
          const y = -250 + i * 60, a = t0 + 10 + i * 6;
          const alex = n === 'ALEXNET';
          return <g key={n} opacity={prog(f, a, 8)}>
            <text x={-296} y={y + 28} fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={alex ? KC.crimson : KC.cream}>{n}</text>
            <rect x={-120} y={y + 6} width={v * sc * prog(f, a, 16)} height={32} fill={alex ? KC.crimson : KC.cream3} stroke={INK} strokeWidth={3} />
            <text x={-120 + v * sc + 14} y={y + 32} fontFamily={KF.display} fontSize={34} fill={KC.cream} opacity={prog(f, a + 12, 6)}>{v}%</text>
          </g>;
        })}
        <g opacity={prog(f, t0 + 40, 10)}>
          <line x1={-120 + 15.3 * sc} y1={-24} x2={-120 + 26.2 * sc} y2={-24} stroke={KC.crimson} strokeWidth={10} {...{}} />
          <text x={-120 + 20.7 * sc} y={-38} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={KC.crimson}>HUGE MARGIN</text>
        </g>
      </g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 30} size={22} />}
    </g>
  );
};
export const contestBoardEvents: Evs = (t) => [{t, kind: 'tick', db: -20, f: 523.3}, {t: t + 0.9, kind: 'tick', db: -19, f: 698.5}, {t: t + 1.5, kind: 'slam', db: -18}];

// ------------------------------------------------------------------ ep010.sheet
// A cream paper sheet pinned behind a scene's drawings (a framed card, never a full-screen background): hard offset shadow, ink border, faint ruled lines.
export const Sheet: Comp = ({f, t0, it}) => {
  const w = it.w ?? 1640, h = it.h ?? 700;
  const k = Math.min(1.06, overshoot(f, t0));
  return (
    <g transform={`scale(${0.94 + 0.06 * k}) rotate(${it.rot ?? -0.4})`} opacity={Math.min(1, k * 1.4)}>
      <rect x={-w / 2 + 16} y={-h + 18} width={w} height={h} fill={INK} opacity={0.35} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={it.dark ? '#16202C' : KC.cream} />
      {Array.from({length: Math.floor(h / 70)}).map((_, i) => <line key={i} x1={-w / 2 + 40} y1={-h + 70 + i * 70} x2={w / 2 - 40} y2={-h + 70 + i * 70} stroke={it.dark ? '#2B3A4C' : KC.cream3} strokeWidth={2} opacity={0.55} />)}
      <rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke={INK} strokeWidth={SW + 1} {...drawOn(f, t0, 14)} />
    </g>
  );
};
export const sheetEvents: Evs = (t) => [{t, kind: 'paper', db: -21}];
