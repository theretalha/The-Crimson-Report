import React from 'react';
import {Easing} from 'remotion';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W} from './parts';

// Kid on a bicycle with a canvas paper bag rides a dotted route past three porches. Ground at y=0.
// it: mode 'ride' | 'stack' · count (counter) · countLabel · night · label
const PX = [-150, 40, 230], RX0 = -290, RX1 = 290, RUN = 100;
const lin = (n: number) => n;

const Porch: React.FC<{f: number; a: number; x: number}> = ({f, a, x}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-44 + 6} y={-96 + 6} width={88} height={96} fill={INK} opacity={0.2} />
    <rect x={-44} y={-96} width={88} height={96} fill={KC.cream2} stroke={INK} strokeWidth={W - 1} {...drawOn(f, a, 14)} />
    <path d="M-56 -96 L0 -144 L56 -96 Z" fill={KC.crimsonDeep} stroke={INK} strokeWidth={W - 1} opacity={prog(f, a + 4, 6)} />
    <rect x={-14} y={-60} width={28} height={60} fill={KC.black3} stroke={INK} strokeWidth={3} opacity={prog(f, a + 6, 6)} />
    <rect x={-52} y={-8} width={104} height={8} fill={KC.cream3} stroke={INK} strokeWidth={3} />
  </g>
);

const Paper: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-13} y={-6} width={26} height={12} rx={3} fill={KC.cream} stroke={INK} strokeWidth={3} />
    <line x1={-6} y1={0} x2={6} y2={0} stroke={KC.ash} strokeWidth={2} />
  </g>
);

const Bike: React.FC<{f: number}> = ({f}) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {[-55, 55].map((x) => (
      <g key={x} transform={`translate(${x} -38)`}>
        <circle r={38} fill="none" stroke={INK} strokeWidth={W} />
        <g transform={`rotate(${f * 12})`} stroke={INK} strokeWidth={2}><line x1={-34} y1={0} x2={34} y2={0} /><line x1={0} y1={-34} x2={0} y2={34} /></g>
      </g>
    ))}
    <path d="M-55 -38 L-8 -38 L-22 -96 L38 -96 L55 -38 M-8 -38 L38 -96 M38 -96 L30 -114 L48 -114" fill="none" stroke={KC.crimson} strokeWidth={W} />
    <path d="M-22 -104 L16 -166 M16 -166 L38 -112 M-22 -104 L-8 -62 L-8 -38" fill="none" stroke={INK} strokeWidth={W + 1} />
    <circle cx={22} cy={-184} r={17} fill={KC.cream3} stroke={INK} strokeWidth={W - 1} />
    <path d="M6 -128 h42 v34 h-42 Z" fill={KC.cream2} stroke={INK} strokeWidth={4} />
    <path d="M6 -118 h42" stroke={KC.crimson} strokeWidth={5} />
  </g>
);

export const PaperRoute: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const stack = it.mode === 'stack';
  const a = t0 + 8, p = prog(f, a, RUN, lin);
  const bx = RX0 - 40 + (RX1 - RX0 + 80) * p;
  const dots = 29, shown = Math.floor(dots * prog(f, t0 + 4, 40));
  const count = it.countLabel ?? (it.count != null ? `${Math.round(it.count * Math.min(1, p * 1.05))} PAPERS` : null);
  let body: React.ReactNode;
  if (stack) {
    const fall = prog(f, t0 + 2, 14, Easing.in(Easing.cubic)), land = overshoot(f, t0 + 14);
    body = (
      <g>
        {Array.from({length: 9}, (_, i) => (
          <g key={i} transform={`translate(${((i * 7) % 5) - 2} ${-i * 20 - 240 * (1 - fall)})`} opacity={prog(f, t0, 2)}>
            <rect x={-92 + 6} y={-12} width={184} height={20} fill={INK} opacity={0.2} />
            <rect x={-92} y={-20} width={184} height={20} fill={i % 2 ? KC.cream2 : KC.cream} stroke={INK} strokeWidth={4} />
            <path d="M-80 -12 H40 M-80 -6 H0" stroke={KC.ash} strokeWidth={2} />
          </g>
        ))}
        <rect x={-96} y={-196 - 14 * (1 - Math.min(1, land))} width={192} height={6} fill={KC.crimson} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 14, 3)} />
        {count && <Label text={count} y={-250} red size={28} o={prog(f, t0 + 14, 8)} />}
      </g>
    );
  } else {
    body = (
      <g>
        {it.night && (
          <g opacity={prog(f, t0, 10)}>
            <circle cx={-230} cy={-300} r={26} fill={KC.cream} stroke={INK} strokeWidth={4} />
            <circle cx={-218} cy={-308} r={22} fill={KC.black3} />
            {[[-120, -330], [-40, -290], [60, -340], [150, -300], [250, -330], [-170, -250]].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y - 9} L${x + 3} ${y - 3} L${x + 9} ${y} L${x + 3} ${y + 3} L${x} ${y + 9} L${x - 3} ${y + 3} L${x - 9} ${y} L${x - 3} ${y - 3} Z`} fill={KC.cream} opacity={0.5 + 0.5 * Math.sin((f + i * 11) / 9)} />
            ))}
          </g>
        )}
        {PX.map((x, i) => <Porch key={i} f={f} a={t0 + 2 + i * 4} x={x} />)}
        {Array.from({length: dots}, (_, i) => i < shown && <circle key={i} cx={RX0 + ((RX1 - RX0) * i) / (dots - 1)} cy={14} r={4.5} fill={KC.crimson} />)}
        {PX.map((px, i) => {
          const sx = px - 85, ts = a + RUN * ((sx + 40 - RX0) / (RX1 - RX0 + 80)), q = prog(f, ts, 14, lin);
          if (q <= 0) return null;
          const x = sx + 85 * q, y = -128 + 98 * q * q - 40 * Math.sin(q * Math.PI);
          return <Paper key={i} x={x} y={Math.min(y, -14)} r={q * 540} />;
        })}
        <g transform={`translate(${bx} ${bob(f, 2.5, 8)})`} opacity={prog(f, t0, 4)}><Bike f={f} /></g>
        {count && <Label text={count} y={-270} red size={28} o={prog(f, t0 + 12, 8)} />}
      </g>
    );
  }
  return (
    <g>
      <ellipse {...groundShadowProps(stack ? 130 : 330, 12)} fill={INK} />
      <g transform={`translate(0 ${stack ? 0 : bob(f, 1, 90)}) scale(${pop})`} opacity={prog(f, t0, 4)}>{body}</g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const paperRouteEvents: CustomProp['events'] = (t, it) =>
  it?.mode === 'stack'
    ? [{t: t + 0.55, kind: 'slam', db: -12}, {t: t + 0.9, kind: 'paper', db: -20}]
    : [{t: t + 0.3, kind: 'whoosh', db: -22}, {t: t + 1.2, kind: 'paper', db: -20}, {t: t + 2.0, kind: 'paper', db: -21}, {t: t + 2.8, kind: 'paper', db: -21}];
