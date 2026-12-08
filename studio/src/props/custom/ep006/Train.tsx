import React from 'react';
import {Easing} from 'remotion';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Generic train (no livery). Ground at y=0, enters from the left, brakes to a stop at centre (or passes through).
// it: mode 'passenger' | 'freight' | 'echo' · pass (bool, keep moving off right) · sign (destination board) · label
const Wheel: React.FC<{x: number; r: number; a: number}> = ({x, r, a}) => (
  <g transform={`translate(${x} ${-r - 2}) rotate(${a})`}>
    <circle r={r} fill={KC.black3} stroke={INK} strokeWidth={4} />
    <circle r={r * 0.35} fill={KC.cream2} />
    <line x1={-r * 0.8} y1={0} x2={r * 0.8} y2={0} stroke={KC.cream2} strokeWidth={3} />
    <line x1={0} y1={-r * 0.8} x2={0} y2={r * 0.8} stroke={KC.cream2} strokeWidth={3} />
  </g>
);
const Block: React.FC<{d: string; fill: string}> = ({d, fill}) => (
  <g>
    <path d={d} fill={INK} opacity={0.25} transform="translate(8 8)" />
    <path d={d} fill={fill} stroke={INK} strokeWidth={W} strokeLinejoin="round" />
  </g>
);
const Windows: React.FC<{x0: number; x1: number; y: number; n: number}> = ({x0, x1, y, n}) => {
  const step = (x1 - x0) / n;
  return <>{Array.from({length: n}).map((_, i) => <rect key={i} x={x0 + i * step + 6} y={y} width={step - 14} height={34} fill={KC.cream} stroke={INK} strokeWidth={3} />)}</>;
};

const Body: React.FC<{mode: string; a: number; puff: number}> = ({mode, a, puff}) => {
  const fr = mode === 'freight';
  const cars = fr ? [[-40, 90], [-180, -50], [-320, -190]] : [[-90, 50], [-230, -100]];
  const wheels = fr ? [130, 220, -10, 70, -150, -70, -290, -210] : [90, 190, 0, 30, -140, -100, -190];
  return (
    <g>
      {fr ? (
        <g>
          <Block d="M100 -26 L100 -130 L160 -130 L160 -170 L250 -170 L250 -26 Z" fill={KC.crimson} />
          <rect x={172} y={-150} width={34} height={30} fill={KC.cream} stroke={INK} strokeWidth={3} />
          <rect x={112} y={-176} width={40} height={10} fill={INK} />
        </g>
      ) : (
        <g>
          <Block d="M60 -26 L60 -150 L170 -150 Q235 -140 240 -60 L240 -26 Z" fill={KC.crimson} />
          <Windows x0={72} x1={160} y={-130} n={2} />
          <path d="M175 -130 Q215 -125 222 -90 L175 -90 Z" fill={KC.cream} stroke={INK} strokeWidth={3} />
          <rect x={90} y={-172} width={28} height={22} fill={INK} />
        </g>
      )}
      {cars.map(([x0, x1], i) => fr ? (
        <Block key={i} d={`M${x0} -150 L${x1} -150 L${x1 - 14} -60 L${x1 - 30} -26 L${x0 + 30} -26 L${x0 + 14} -60 Z`} fill={[KC.ash, KC.black3, KC.crimsonDeep][i]} />
      ) : (
        <g key={i}>
          <Block d={`M${x0} -26 L${x0} -140 L${x1} -140 L${x1} -26 Z`} fill={i ? KC.cream2 : KC.cream3} />
          <Windows x0={x0 + 6} x1={x1 - 6} y={-118} n={4} />
          <line x1={x0} y1={-52} x2={x1} y2={-52} stroke={KC.crimson} strokeWidth={6} />
        </g>
      ))}
      <line x1={-330} y1={-40} x2={250} y2={-40} stroke={INK} strokeWidth={4} opacity={0.6} />
      {wheels.map((x, i) => <Wheel key={i} x={x} r={i < 2 ? 22 : 17} a={a} />)}
      {[0, 1, 2].map((k) => {
        const c = ((puff + k * 14) % 42) / 42;
        return <circle key={k} cx={(fr ? 130 : 104) - c * 50} cy={(fr ? -186 : -180) - c * 90} r={10 + c * 20} fill={KC.cream} opacity={0.75 * (1 - c)} stroke={INK} strokeWidth={2} />;
      })}
    </g>
  );
};

export const Train: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode = it.mode ?? 'passenger';
  const d = Math.max(0, f - t0);
  const echo = mode === 'echo';
  const pass = it.pass || echo;
  const x = pass ? -1000 + 2000 * prog(d, 0, sec(echo ? 4.5 : 3.2), (n) => n) : -900 * (1 - prog(d, 0, sec(1.5), Easing.out(Easing.cubic)));
  const rails = (
    <g opacity={echo ? 0.5 : 1}>
      {Array.from({length: 17}).map((_, i) => <rect key={i} x={-520 + i * 62} y={0} width={20} height={9} fill={INK} opacity={0.55 * prog(f, t0 + 6, 8)} />)}
      <path d="M-540 0 L540 0" stroke={INK} strokeWidth={W} fill="none" {...drawOn(f, t0, 16)} />
      <path d="M-540 9 L540 9" stroke={INK} strokeWidth={3} fill="none" {...drawOn(f, t0 + 3, 16)} />
    </g>
  );
  return (
    <g transform={`translate(0 ${bob(f, 1.5, 40)})`}>
      {!echo && <ellipse {...groundShadowProps(300, 12)} fill={INK} />}
      {rails}
      {echo ? (
        <g>
          <g opacity={0.16} transform={`translate(${x * 0.55 + 200} -14) scale(1.15)`}><Body mode="freight" a={x / 0.3} puff={d} /></g>
          <g opacity={0.5} transform={`translate(${x} -6) scale(0.5)`}><Body mode="passenger" a={x / 0.3} puff={d} /></g>
        </g>
      ) : (
        <g opacity={prog(f, t0, 3)} transform={`translate(${x} 0)`}><Body mode={mode} a={x / 0.3} puff={d} /></g>
      )}
      {it.sign && <Label text={it.sign} y={-400 - 14 * (1 - Math.min(1, overshoot(f, t0 + sec(1.3))))} size={24} o={prog(f, t0 + sec(1.3), 6)} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 10, 8)} />}
    </g>
  );
};

export const trainEvents: CustomProp['events'] = (t, it) => {
  const echo = it?.mode === 'echo';
  return [
    {t, kind: 'whoosh', db: echo ? -24 : -19},
    ...(!echo && !it?.pass ? [{t: t + 1.5, kind: 'tick', db: -18, f: 220}, {t: t + 1.7, kind: 'ping', db: -22, f: 988}] : []),
  ];
};
