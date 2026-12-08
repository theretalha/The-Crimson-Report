import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Textile mill: brick body, sawtooth roof, chimney, window rows. Ground at y=0.
// it: mode 'running' | 'dark' | 'shut' | 'shell' · darkAt (0.8) · year · sign · signAt · label
const COLS = [-160, -80, 0, 80, 160];
const ROWS = [-80, -160, -240];
export const TextileMill: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode: string = it.mode ?? 'running';
  const shell = mode === 'shell';
  const pop = Math.min(1.1, overshoot(f, t0));
  const d = Math.max(0, f - t0);
  const darkAt = t0 + sec(it.darkAt ?? 0.8);
  const lit = (i: number) => {
    if (mode === 'running') return 1;
    if (mode === 'dark') return 1 - prog(f, darkAt + (i / 15) * sec(2.5), 6);
    return 0;
  };
  const smoke = mode === 'running' ? 1 : mode === 'dark' ? 1 - prog(f, darkAt, sec(2.5)) : 0;
  const running = mode === 'running' || (mode === 'dark' && f < darkAt + sec(2.5));
  const fill = shell ? 'none' : KC.crimsonDeep;
  return (
    <g transform={`translate(0 ${bob(f, 2, 80)}) scale(${pop})`} opacity={prog(f, t0, 4)}>
      <ellipse {...groundShadowProps(300, 14)} fill={INK} />
      <rect x={-188} y={-6} width={420} height={14} fill={INK} opacity={0.28} />
      <rect x={196} y={-420} width={44} height={420} fill={shell ? 'none' : KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 6, 18)} />
      {[0, 1, 2, 3].map((k) => {
        const c = ((d + k * 22) % 88) / 88;
        return <circle key={k} cx={218 + c * 40 + Math.sin(c * 6 + k) * 8} cy={-430 - c * 100} r={16 + c * 26} fill={KC.ash} stroke={INK} strokeWidth={3} opacity={smoke * (1 - c) * 0.85} />;
      })}
      <rect x={-200} y={-300} width={400} height={300} fill={fill} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 22)} />
      {!shell && [-240, -160, -80].map((y) => <line key={y} x1={-200} y1={y} x2={200} y2={y} stroke={INK} strokeWidth={2} opacity={0.35} />)}
      <path d="M-200 -300 L-200 -360 L-130 -300 L-130 -360 L-60 -300 L-60 -360 L10 -300 L10 -360 L80 -300 L80 -360 L150 -300 L150 -360 L200 -300 Z" fill={shell ? 'none' : KC.black3} stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0 + 8, 22)} />
      {ROWS.map((y, r) => COLS.map((x, c) => {
        const i = r * 5 + c;
        const l = lit(i);
        const loom = r === 0 && c >= 1 && c <= 3;
        const sh = running && loom ? Math.sin(d / 2 + c * 2) * 12 : 0;
        return (
          <g key={i} opacity={prog(f, t0 + 12 + i, 5)}>
            <rect x={x - 22} y={y - 28} width={44} height={56} fill={l > 0.5 ? KC.cream : KC.black} stroke={INK} strokeWidth={4} />
            {loom && <rect x={x - 12 + sh} y={y - 4} width={14} height={8} fill={KC.crimson} opacity={running ? 1 : 0.35} />}
            <line x1={x} y1={y - 28} x2={x} y2={y + 28} stroke={INK} strokeWidth={3} />
          </g>
        );
      }))}
      <rect x={-34} y={-60} width={68} height={60} fill={KC.black} stroke={INK} strokeWidth={W} />
      {mode === 'shut' && [-48, -30, -12].map((y, k) => <rect key={y} x={-50} y={y} width={100} height={12} fill={KC.cream3} stroke={INK} strokeWidth={3} transform={`rotate(${k % 2 ? 5 : -6} 0 ${y})`} opacity={prog(f, t0 + 14 + k * 5, 4)} />)}
      {shell && [-150, -40, 90].map((x, k) => <path key={x} d={`M${x} 0 L${x} ${-120 - k * 30} L${x + 40} ${-150 - k * 30}`} fill="none" stroke={KC.crimson} strokeWidth={6} strokeLinecap="round" {...drawOn(f, t0 + 20 + k * 8, 18)} />)}
      {it.year && <text x={-120} y={-312} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={KC.cream} opacity={prog(f, t0 + 10, 6)}>{it.year}</text>}
      {it.sign && (() => {
        const w = it.sign.length * 20 + 40;
        return (
          <g transform="translate(0 -420)" opacity={prog(f, t0 + sec(it.signAt ?? 0.6), 14)}>
            <rect x={-w / 2 + 6} y={-24} width={w} height={56} fill={INK} opacity={0.25} />
            <rect x={-w / 2} y={-30} width={w} height={56} fill={KC.cream} stroke={INK} strokeWidth={W} />
            <text y={8} textAnchor="middle" fontFamily={KF.display} fontSize={36} letterSpacing={3} fill={KC.crimson}>{it.sign}</text>
          </g>
        );
      })()}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const textileMillEvents: CustomProp['events'] = (t, it) => {
  const m = it?.mode ?? 'running';
  return [
    {t, kind: 'whoosh', db: -21},
    ...(m === 'running' ? [{t: t + 0.5, kind: 'tick', db: -22, f: 520, count: 3}] : []),
    ...(m === 'dark' ? [{t: t + (it?.darkAt ?? 0.8) + 2.5, kind: 'impact', db: -16}] : []),
    ...(m === 'shut' ? [{t: t + 0.5, kind: 'slam', db: -12}] : []),
    ...(m === 'shell' ? [{t: t + 0.6, kind: 'ping', db: -21, f: 740}] : []),
  ];
};
