import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Used 1950s pinball machine (legs, backglass, flippers, bouncing ball, coin slot). Ground at y=0.
// it: mode 'one' | 'coins' | 'shops' · split ['BARBER','US'] · n (shops, 3) · label · stamp · stampAt
const Machine: React.FC<{f: number; a: number}> = ({f, a}) => {
  const d = Math.max(0, f - a);
  const fill = prog(f, a + 10, 10);
  const bx = Math.sin(d / 11) * 80;
  const low = Math.abs(Math.sin(d / 8));
  const by = -250 - low * 40;
  const flip = low < 0.3 ? -28 : 14;
  const lights = [-90, -60, -30, 0, 30, 60, 90];
  return (
    <g>
      <ellipse {...groundShadowProps(160, 12)} fill={INK} />
      {/* back legs, then front legs */}
      {[-100, 100].map((x) => <path key={x} d={`M${x} -205 L${x + Math.sign(x) * 6} -18`} stroke={KC.black3} strokeWidth={W + 2} {...drawOn(f, a, 14)} />)}
      {[-130, 130].map((x) => <path key={x} d={`M${x} -150 L${x + Math.sign(x) * 10} 0`} stroke={INK} strokeWidth={W + 3} strokeLinecap="round" {...drawOn(f, a, 14)} />)}
      {/* cabinet apron with depth */}
      <rect x={-142} y={-207} width={300} height={65} fill={INK} opacity={0.3} />
      <rect x={-150} y={-215} width={300} height={65} fill={KC.crimsonDeep} opacity={fill} />
      <rect x={-150} y={-215} width={300} height={65} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a, 18)} />
      <rect x={-20} y={-200} width={40} height={30} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={fill} />
      <line x1={0} y1={-194} x2={0} y2={-176} stroke={INK} strokeWidth={4} opacity={fill} />
      {/* playfield */}
      <path d="M-150 -215 L150 -215 L120 -300 L-120 -300 Z" fill={KC.black3} opacity={fill} />
      <path d="M-150 -215 L150 -215 L120 -300 L-120 -300 Z" fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a, 18)} />
      {[[-50, -280], [0, -268], [50, -280]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={16} ry={9} fill={(Math.floor(d / 6) + i) % 3 === 0 ? KC.cream : KC.crimson} stroke={INK} strokeWidth={3} opacity={fill} />
      ))}
      <g opacity={fill}>
        <rect x={-60} y={-232} width={48} height={9} rx={4} fill={KC.cream} stroke={INK} strokeWidth={3} transform={`rotate(${flip} -60 -228)`} />
        <rect x={12} y={-232} width={48} height={9} rx={4} fill={KC.cream} stroke={INK} strokeWidth={3} transform={`rotate(${-flip} 60 -228)`} />
        <circle cx={bx} cy={by} r={9} fill={KC.cream} stroke={INK} strokeWidth={3} />
      </g>
      {/* backglass head */}
      <rect x={-112} y={-472} width={240} height={180} fill={INK} opacity={0.3} />
      <rect x={-120} y={-480} width={240} height={180} fill={KC.cream2} opacity={fill} />
      <rect x={-120} y={-480} width={240} height={180} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a + 4, 18)} />
      <rect x={-100} y={-462} width={200} height={110} fill={KC.crimson} stroke={INK} strokeWidth={4} opacity={fill} />
      {lights.map((x, i) => (
        <circle key={i} cx={x} cy={-328} r={7} fill={(Math.floor(d / 5) + i) % 2 ? KC.cream : KC.black3} stroke={INK} strokeWidth={2} opacity={fill} />
      ))}
      <text x={0} y={-420} textAnchor="middle" fontFamily={KF.display} fontSize={34} letterSpacing={3} fill={KC.cream} opacity={fill}>SCORE</text>
      <text x={0} y={-375} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={30} fill={KC.cream} opacity={fill}>{String(Math.floor(d * 37) % 100000).padStart(5, '0')}</text>
    </g>
  );
};

const Coin: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}>
    <ellipse cx={x} cy={y} rx={34} ry={10} fill={KC.cream2} stroke={INK} strokeWidth={3} />
    <ellipse cx={x} cy={y} rx={20} ry={5} fill="none" stroke={KC.crimson} strokeWidth={2} />
  </g>
);

export const Pinball: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode = it.mode ?? 'one';
  const pop = Math.min(1.1, overshoot(f, t0));
  const y = bob(f, 2, 80);
  if (mode === 'shops') {
    const n = Math.max(1, it.n ?? 3);
    const gap = Math.min(200, 600 / n);
    const s = gap / 200;
    return (
      <g>
        {Array.from({length: n}, (_, i) => {
          const a = t0 + sec(0.3 + i * 0.4);
          const x = (i - (n - 1) / 2) * gap;
          return (
            <g key={i} transform={`translate(${x} 0) scale(${s})`}>
              <rect x={-85} y={-300} width={170} height={300} fill={KC.black3} opacity={prog(f, t0 + 8, 10) * 0.9} />
              <rect x={-85} y={-300} width={170} height={300} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0 + i * 4, 16)} />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={-95 + k * 47.5} y={-320} width={47.5} height={36} fill={k % 2 ? KC.cream : KC.crimson} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + i * 4, 8)} />)}
              {f >= a && <g transform={`translate(0 ${y}) scale(${0.42 * Math.min(1.1, overshoot(f, a))})`}><Machine f={f} a={a} /></g>}
            </g>
          );
        })}
        {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
      </g>
    );
  }
  const split: string[] = it.split ?? ['BARBER', 'US'];
  const coinsOn = mode === 'coins';
  const pile = (side: number) => Math.floor(prog(f, t0 + sec(1.0) + side * 4, sec(1.2), Easing.linear) * 7);
  return (
    <g>
      <g transform={`translate(0 ${y}) scale(${pop})`} opacity={prog(f, t0, 4)}>
        <Machine f={f} a={t0} />
      </g>
      {coinsOn && [0, 1, 2].map((k) => {
        const a = t0 + sec(0.3) + k * 7;
        const p = prog(f, a, 10, Easing.in(Easing.quad));
        return f >= a && f < a + 11 ? <circle key={k} cx={0} cy={-430 + p * 245} r={13} fill={KC.cream} stroke={INK} strokeWidth={3} /> : null;
      })}
      {coinsOn && [-1, 1].map((side, si) => (
        <g key={side}>
          {Array.from({length: pile(si)}, (_, i) => <Coin key={i} x={side * 255} y={-10 - i * 12} />)}
          <Label text={split[si] ?? ''} x={side * 255} y={36} size={18} o={prog(f, t0 + sec(1.0), 8)} />
        </g>
      ))}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={0} y={-390} size={34} />}
      {it.label &&<Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const pinballEvents: CustomProp['events'] = (t, it) => {
  const mode = it?.mode ?? 'one';
  const st = it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -12}] : [];
  if (mode === 'coins') return [{t, kind: 'whoosh', db: -20}, {t: t + 0.3, kind: 'tick', db: -18, f: 1568}, {t: t + 0.55, kind: 'tick', db: -20, f: 1318}, {t: t + 1.0, kind: 'ping', db: -18}, ...st].slice(0, 4);
  if (mode === 'shops') return [{t, kind: 'whoosh', db: -20}, ...[0, 1, 2].map((i) => ({t: t + 0.3 + i * 0.4, kind: 'ping', db: -20 - i, f: 880 + i * 220}))];
  return [{t, kind: 'whoosh', db: -20}, {t: t + 0.5, kind: 'tick', db: -18, f: 1760}, {t: t + 0.9, kind: 'ping', db: -19, f: 1320}, ...st];
};
