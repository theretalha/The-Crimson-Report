import React from 'react';
import {C as KC} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A car assembly line: saw-tooth factory hall, a belt with rollers, a robot arm and a half-built car body on the belt.
// The belt runs, then stops at stopAt and the lamp goes from cream (running) to crimson (stopped).
// it: stopAt (s, default 1.0; -1 = keeps running) · car ('suv' | 'hatch') · label (sign) · plants (n small supplier plants going dark one by one instead)
const SUV = 'M -95 0 L -95 -40 L -70 -44 L -40 -80 L 60 -80 L 80 -44 L 100 -40 L 100 0 Z';
const HATCH = 'M -80 0 L -80 -36 L -50 -40 L -20 -72 L 40 -72 L 76 -36 L 86 -30 L 86 0 Z';

const Plants: React.FC<{f: number; t0: number; it: any}> = ({f, t0, it}) => {
  const n = it.plants;
  const gap = 130, x0 = -((n - 1) * gap) / 2;
  return (
    <g>
      <ellipse {...groundShadowProps((n * gap) / 2, 10)} fill={INK} />
      {Array.from({length: n}).map((_, i) => {
        const a = t0 + i * 3, dark = prog(f, t0 + sec(it.darkAt ?? 0.8) + i * 6, 6);
        const p = Math.min(1.1, overshoot(f, a));
        return (
          <g key={i} transform={`translate(${x0 + i * gap} 0) scale(${Math.max(0, p)})`}>
            <path d="M -50 0 L -50 -60 L -25 -80 L -25 -60 L 0 -80 L 0 -60 L 25 -80 L 25 -60 L 50 -60 L 50 0 Z" fill={KC.black3} stroke={INK} strokeWidth={4} />
            <rect x={36} y={-110} width={12} height={50} fill={KC.black3} stroke={INK} strokeWidth={3} />
            {[-30, -5, 20].map((x) => <rect key={x} x={x} y={-44} width={16} height={16} fill={dark > 0.5 ? INK : KC.cream} stroke={INK} strokeWidth={2} />)}
          </g>
        );
      })}
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const CarFactory: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  if (it.plants) return <Plants f={f} t0={t0} it={it} />;
  const stopF = (it.stopAt ?? 1.0) < 0 ? 1e9 : t0 + sec(it.stopAt ?? 1.0);
  const run = Math.min(f, stopF) - t0;
  const judder = f >= stopF && f < stopF + 8 ? Math.sin((f - stopF) * 2.6) * 4 * (1 - (f - stopF) / 8) : 0;
  const carX = -150 + Math.max(0, run) * 2.2 + judder;
  const stopped = f >= stopF;
  const arm = Math.sin(Math.max(0, run) / 7) * 18;
  const hall = 'M -280 -60 L -280 -230 L -210 -290 L -210 -230 L -140 -290 L -140 -230 L -70 -290 L -70 -230 L 0 -290 L 0 -230 L 70 -290 L 70 -230 L 140 -290 L 140 -230 L 280 -230 L 280 -60';
  return (
    <g>
      <ellipse {...groundShadowProps(290, 12)} fill={INK} />
      <path d={hall + ' Z'} fill={KC.black3} opacity={prog(f, t0 + 8, 10)} />
      <path d={hall} fill="none" stroke={fg} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 22)} />
      {/* lamp */}
      <g transform="translate(220 -190)" opacity={prog(f, t0 + 10, 6)}>
        <rect x={-26} y={-26} width={52} height={52} fill={INK} stroke={KC.cream3} strokeWidth={3} />
        <circle r={16} fill={stopped ? KC.crimson : KC.cream} />
        {stopped && <circle r={22 + Math.sin(f / 4) * 3} fill={KC.crimson} opacity={0.35} />}
      </g>
      {/* robot arm */}
      <g transform="translate(-30 -60)" opacity={prog(f, t0 + 12, 6)}>
        <rect x={-20} y={-20} width={40} height={20} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${-30 + arm})`}>
          <rect x={-8} y={-110} width={16} height={100} fill={KC.cream3} stroke={INK} strokeWidth={4} />
          <g transform={`translate(0 -110) rotate(${70 - arm * 1.5})`}><rect x={-6} y={-70} width={12} height={70} fill={KC.cream3} stroke={INK} strokeWidth={4} /><circle cy={-70} r={9} fill={INK} /></g>
          <circle r={10} fill={INK} />
        </g>
      </g>
      {/* car body on the belt */}
      <g transform={`translate(${carX} -64)`} opacity={prog(f, t0 + 6, 6)}>
        <path d={it.car === 'hatch' ? HATCH : SUV} transform="translate(6 6)" fill={INK} opacity={0.3} />
        <path d={it.car === 'hatch' ? HATCH : SUV} fill={KC.cream} stroke={INK} strokeWidth={W} strokeDasharray={undefined} />
        <path d={it.car === 'hatch' ? 'M -14 -64 L 36 -64 L 60 -40 L -36 -40 Z' : 'M -32 -72 L 52 -72 L 68 -46 L -56 -46 Z'} fill={KC.cream3} stroke={INK} strokeWidth={3} />
        <circle cx={-55} cy={0} r={18} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 5" />
        <circle cx={60} cy={0} r={18} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 5" />
      </g>
      {/* belt */}
      <rect x={-270} y={-64} width={540} height={22} fill={KC.ash} stroke={INK} strokeWidth={W} opacity={prog(f, t0 + 4, 6)} />
      {Array.from({length: 9}).map((_, i) => {
        const x = -240 + i * 60;
        return <g key={i} transform={`translate(${x} -53) rotate(${run * 8})`} opacity={prog(f, t0 + 4 + i, 4)}><circle r={8} fill={INK} /><line x1={-6} y1={0} x2={6} y2={0} stroke={KC.cream3} strokeWidth={2} /></g>;
      })}
      <rect x={-260} y={-42} width={14} height={42} fill={INK} /><rect x={246} y={-42} width={14} height={42} fill={INK} />
      {it.label && <Label text={it.label} y={-250} x={-150} size={20} o={prog(f, t0 + 14, 8)} />}
      {stopped && it.stopTag !== false && <Label text={it.stopTag ?? 'LINE STOPPED'} y={40} red o={prog(f, stopF, 6)} />}
    </g>
  );
};

export const factoryEvents: CustomProp['events'] = (t, it) => it?.plants
  ? [{t, kind: 'whoosh', db: -22, v: 1}, ...Array.from({length: Math.min(6, it.plants)}).map((_, i) => ({t: t + (it.darkAt ?? 0.8) + i * 0.2, kind: 'tick', db: -19, f: 659.3 / Math.pow(1.122, i)}))]
  : [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.3, kind: 'tick', db: -19, f: 784}, ...((it?.stopAt ?? 1) >= 0 ? [{t: t + (it?.stopAt ?? 1.0), kind: 'slam', db: -12}] : [])];
