import React from 'react';
import {C as KC} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Cut-away electric motor: stator ring, a ring of rare-earth magnets, a spinning rotor. Optional car body around it.
// it: car (draw the car body; motor sits in it) · carAt (s) · noMagnet (magnet ring missing: dashed, Nd struck out) · hot (heat shimmer) · label
const Motor: React.FC<{f: number; t0: number; it: any; fg: string}> = ({f, t0, it, fg}) => {
  const spin = Math.max(0, f - t0 - 10) * 7 * prog(f, t0 + 10, 30);
  const R = 150;
  const ring = Array.from({length: 10});
  const p = Math.min(1.1, overshoot(f, t0));
  return (
    <g transform={`scale(${Math.max(0, p)})`}>
      <circle cx={10} cy={10} r={R + 8} fill={INK} opacity={0.3} />
      <circle cx={0} cy={0} r={R} fill={KC.black3} />
      <circle cx={0} cy={0} r={R} fill="none" stroke={INK} strokeWidth={W + 2} {...drawOn(f, t0, 18)} />
      {Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * (R - 6)} y1={Math.sin(a) * (R - 6)} x2={Math.cos(a) * (R - 26)} y2={Math.sin(a) * (R - 26)} stroke={KC.cream3} strokeWidth={6} opacity={prog(f, t0 + 6 + i, 4)} />;
      })}
      {it.noMagnet
        ? <circle cx={0} cy={0} r={R - 42} fill="none" stroke={KC.cream3} strokeWidth={5} strokeDasharray="10 9" opacity={prog(f, t0 + 10, 8)} />
        : ring.map((_, i) => {
          const a0 = (i / 10) * Math.PI * 2 + spin / 57.3, a1 = a0 + (Math.PI * 2) / 10 - 0.08;
          const r1 = R - 32, r2 = R - 56;
          const d = `M ${Math.cos(a0) * r1} ${Math.sin(a0) * r1} A ${r1} ${r1} 0 0 1 ${Math.cos(a1) * r1} ${Math.sin(a1) * r1} L ${Math.cos(a1) * r2} ${Math.sin(a1) * r2} A ${r2} ${r2} 0 0 0 ${Math.cos(a0) * r2} ${Math.sin(a0) * r2} Z`;
          return <path key={i} d={d} fill={i % 2 ? KC.crimson : KC.ash} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + sec(it.magnetAt ?? 0.5) + i * 2, 5)} />;
        })}
      <g transform={`rotate(${spin})`}>
        <circle r={R - 62} fill={KC.cream3} stroke={INK} strokeWidth={W} />
        {[0, 60, 120].map((d) => <line key={d} x1={0} y1={0} x2={0} y2={0} transform={`rotate(${d})`} />)}
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-8} y={-(R - 70)} width={16} height={R - 90} transform={`rotate(${k * 60})`} fill={KC.black3} stroke={INK} strokeWidth={2} />)}
        <circle r={18} fill={KC.crimson} stroke={INK} strokeWidth={4} />
      </g>
      {it.hot && [-60, 0, 60].map((x, i) => (
        <path key={i} d={`M ${x} ${-R - 20} q 10 -18 0 -36 q -10 -18 0 -36`} fill="none" stroke={KC.crimson} strokeWidth={5} strokeLinecap="round"
          transform={`translate(${Math.sin((f + i * 7) / 6) * 5} 0)`} opacity={prog(f, t0 + 12, 10) * (0.6 + 0.4 * Math.sin((f + i * 10) / 5))} />
      ))}
      {it.noMagnet && (
        <g opacity={prog(f, t0 + 16, 6)}>
          <rect x={R - 30} y={-R} width={64} height={52} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <text x={R + 2} y={-R + 36} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={28} fill={INK}>Nd</text>
          <line x1={R - 36} y1={-R + 50} x2={R + 40} y2={-R - 4} stroke={KC.crimson} strokeWidth={7} />
        </g>
      )}
    </g>
  );
};

const CAR = 'M -280 -50 L -280 -110 Q -270 -140 -230 -150 L -150 -160 L -90 -230 Q -70 -245 -40 -245 L 110 -245 Q 140 -245 160 -225 L 220 -160 L 260 -150 Q 285 -140 285 -110 L 285 -50 Z';

export const EvMotor: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  if (!it.car) return (
    <g>
      <ellipse {...groundShadowProps(170, 12)} fill={INK} />
      <g transform="translate(0 -170)"><Motor f={f} t0={t0} it={it} fg={fg} /></g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 16, 8)} />}
    </g>
  );
  const ca = t0 + sec(it.carAt ?? 0);
  const slide = prog(f, ca, 18);
  return (
    <g>
      <ellipse {...groundShadowProps(290, 12)} fill={INK} />
      <g transform={`translate(${(1 - slide) * -260} 0)`} opacity={prog(f, ca, 5)}>
        <path d={CAR} transform="translate(9 9)" fill={INK} opacity={0.3} />
        <path d={CAR} fill={KC.crimsonDeep} />
        <path d={CAR} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, ca, 20)} />
        <path d="M -80 -220 L 100 -220 L 150 -165 L -130 -165 Z" fill={KC.cream3} stroke={INK} strokeWidth={4} />
        {[-170, 170].map((x) => <g key={x}><circle cx={x} cy={-48} r={48} fill={INK} /><circle cx={x} cy={-48} r={20} fill={KC.cream3} stroke={INK} strokeWidth={4} /></g>)}
      </g>
      <g transform="translate(0 -104) scale(0.42)"><Motor f={f} t0={t0} it={it} fg={fg} /></g>
      {it.label && <Label text={it.label} y={40} o={prog(f, ca + 14, 8)} />}
    </g>
  );
};

export const motorEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 1},
  {t: t + (it?.magnetAt ?? 0.5), kind: 'tick', db: -18, f: 784},
  {t: t + (it?.magnetAt ?? 0.5) + 0.2, kind: 'tick', db: -19, f: 987.8},
  ...(it?.car ? [{t: t + (it.carAt ?? 0), kind: 'whoosh', db: -21, v: 2}] : []),
  {t: t + 1.0, kind: 'ping', db: -19, f: 523.3},
];
