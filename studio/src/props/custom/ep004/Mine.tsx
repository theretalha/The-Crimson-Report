import React from 'react';
import {C as KC} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// An open-pit rare-earth mine in terraces with a dump truck climbing and ore piles growing.
// it: label (site sign, e.g. MOUNTAIN PASS) · dotted (only an outline: "does not exist yet") · mode 'rock' (a cut-away rock with mixed flecks) · tag
const HILL = 'M -270 0 L -200 -70 L -150 -70 L -110 -130 L -50 -130 L -20 -175 L 70 -175 L 100 -130 L 160 -130 L 200 -70 L 240 -70 L 290 0 Z';
const ROCK = 'M -170 0 L -200 -70 L -150 -160 L -40 -200 L 80 -185 L 170 -120 L 190 -30 L 150 0 Z';

const Rock: React.FC<{f: number; t0: number; it: any}> = ({f, t0, it}) => {
  const flecks = Array.from({length: 18}).map((_, i) => ({x: ((i * 73) % 300) - 150, y: -((i * 47) % 160) - 20, c: [KC.crimson, KC.cream, KC.cream3][i % 3]}));
  const mix = prog(f, t0 + sec(it.mixAt ?? 1.2), 16);
  return (
    <g>
      <ellipse {...groundShadowProps(200, 12)} fill={INK} />
      <path d={ROCK} fill={KC.black3} opacity={prog(f, t0 + 8, 8)} />
      <path d={ROCK} fill="none" stroke={KC.cream3} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
      {flecks.map((p, i) => {
        const s = Math.min(1.2, overshoot(f, t0 + 12 + i * 2));
        const x = p.x * (1 - mix) + (((i * 29) % 90) - 45) * mix, y = p.y * (1 - mix) + (-60 - ((i * 13) % 60)) * mix;
        return <rect key={i} x={x - 7} y={y - 7} width={14} height={14} transform={`rotate(${i * 23} ${x} ${y}) scale(1)`} fill={p.c} stroke={INK} strokeWidth={2} opacity={Math.min(1, Math.max(0, s))} />;
      })}
    </g>
  );
};

export const Mine: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  if (it.mode === 'rock') return <g><Rock f={f} t0={t0} it={it} />{it.label && <Label text={it.label} y={44} o={prog(f, t0 + 18, 8)} />}</g>;
  const u = f - t0;
  const dotted = !!it.dotted;
  const steps = [-70, -130, -175];
  // truck climbs the terraces on a loop
  const k = ((u / 120) % 1 + 1) % 1;
  const tx = -230 + k * 300, ty = k < 0.33 ? -70 : k < 0.66 ? -130 : -175;
  const piles = [0, 1, 2];
  return (
    <g>
      <ellipse {...groundShadowProps(280, 12)} fill={INK} />
      {!dotted && <path d={HILL} fill={KC.crimsonDeep} opacity={prog(f, t0 + 10, 10)} />}
      <path d={HILL} fill="none" stroke={dotted ? KC.cream3 : INK} strokeWidth={W} strokeLinejoin="round" opacity={dotted ? 0.75 : 1} {...(dotted ? {strokeDasharray: '12 10'} : drawOn(f, t0, 22))} />
      {!dotted && steps.map((y, i) => <line key={i} x1={-180 + i * 50} y1={y + 14} x2={180 - i * 40} y2={y + 14} stroke={KC.crimson} strokeWidth={6} opacity={prog(f, t0 + 14 + i * 3, 8)} />)}
      {!dotted && (
        <g transform={`translate(${tx} ${ty})`} opacity={prog(f, t0 + 18, 6)}>
          <rect x={-34} y={-30} width={48} height={24} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <path d="M 14 -30 L 40 -30 L 40 -6 L 14 -6 Z" fill={KC.cream3} stroke={INK} strokeWidth={4} />
          <path d={`M -34 -30 L -24 -${42 + (k > 0.9 ? 8 : 0)} L 10 -42 L 14 -30`} fill={KC.black3} stroke={INK} strokeWidth={3} />
          <circle cx={-20} cy={-4} r={7} fill={INK} /><circle cx={28} cy={-4} r={7} fill={INK} />
        </g>
      )}
      {!dotted && piles.map((i) => {
        const s = Math.min(1.15, overshoot(f, t0 + 20 + i * 6)) * (1 + 0.08 * prog(f, t0 + 40 + i * 20, 40));
        return <path key={i} d="M -30 0 L 0 -40 L 30 0 Z" transform={`translate(${200 + i * 36} 0) scale(${Math.max(0, s)})`} fill={i % 2 ? KC.cream3 : KC.ash} stroke={INK} strokeWidth={4} />;
      })}
      {it.label && (
        <g opacity={prog(f, t0 + 16, 8)}>
          <line x1={-250} y1={0} x2={-250} y2={-150} stroke={dotted ? KC.cream3 : INK} strokeWidth={6} />
          <Label text={it.label} x={-250} y={-170} size={20} />
        </g>
      )}
      {it.tag && <Label text={it.tag} y={44} o={prog(f, t0 + 20, 8)} red={dotted} />}
      <line x1={-300} y1={2} x2={300} y2={2} stroke={fg} strokeWidth={4} opacity={0.5} {...drawOn(f, t0 + 2, 14)} />
    </g>
  );
};

export const mineEvents: CustomProp['events'] = (t, it) => it?.mode === 'rock'
  ? [{t, kind: 'tick', db: -18, f: 659.3}, {t: t + 0.5, kind: 'paper', db: -20}, {t: t + (it.mixAt ?? 1.2), kind: 'slam', db: -16}]
  : [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.6, kind: 'tick', db: -19, f: 392}, {t: t + 0.8, kind: 'tick', db: -19, f: 440}, {t: t + 1.0, kind: 'tick', db: -19, f: 523.3}];
