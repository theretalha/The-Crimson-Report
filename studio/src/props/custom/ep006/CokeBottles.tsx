import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Six generic glass bottles (contour silhouette, no logo/script) in a carton. Ground at y=0.
// it: mode 'carton' | 'buy' | 'sell' | 'pie' · n (bottles, default 6) · coin · slice (pie label, e.g. '~7%') · label
const BD = 'M-15 0 Q-15 -20 -12 -36 Q-18 -60 -9 -92 Q-7 -104 -7 -138 L7 -138 Q7 -104 9 -92 Q18 -60 12 -36 Q15 -20 15 0 Z';
const slotX = (i: number) => (i - 2.5) * 56;

const Bottle: React.FC<{f: number; a: number; x: number; dy?: number}> = ({f, a, x, dy = 0}) => {
  const s = Math.min(1.1, overshoot(f, a)) * 1.1;
  return (
    <g transform={`translate(${x} ${dy}) scale(${s})`} opacity={prog(f, a, 3)}>
      <path d={BD} transform="translate(5 0)" fill={INK} opacity={0.25} />
      <path d={BD} fill={KC.crimsonDeep} stroke={INK} strokeWidth={W - 1} {...drawOn(f, a, 14)} />
      <rect x={-9} y={-147} width={18} height={10} fill={KC.crimson} stroke={INK} strokeWidth={3} />
      <path d="M-7 -28 Q-11 -60 -4 -88" fill="none" stroke={KC.cream} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

const Coin: React.FC<{x: number; y: number; text: string; o?: number}> = ({x, y, text, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <circle cx={4} cy={5} r={26} fill={INK} opacity={0.25} />
    <circle r={26} fill={KC.cream2} stroke={INK} strokeWidth={4} />
    <circle r={19} fill="none" stroke={KC.cream3} strokeWidth={2} />
    <text y={7} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} fill={INK}>{text}</text>
  </g>
);

const Carton: React.FC<{f: number; a: number; n: number; gone?: (i: number) => number}> = ({f, a, n, gone}) => (
  <g>
    {Array.from({length: Math.min(6, n)}, (_, i) => <Bottle key={i} f={f} a={a + 4 + i * 3} x={slotX(i)} dy={gone ? gone(i) : 0} />)}
    <rect x={-174} y={-50} width={360} height={56} fill={INK} opacity={0.25} />
    <rect x={-180} y={-56} width={360} height={56} fill={KC.cream3} stroke={INK} strokeWidth={W} {...drawOn(f, a, 16)} />
    <rect x={-180} y={-56} width={360} height={10} fill={KC.cream2} stroke={INK} strokeWidth={3} opacity={prog(f, a + 8, 6)} />
    <rect x={-180} y={-26} width={360} height={9} fill={KC.crimson} opacity={prog(f, a + 8, 6)} />
    {[-100, 100].map((x) => <rect key={x} x={x - 22} y={-42} width={44} height={10} rx={5} fill={INK} opacity={prog(f, a + 10, 6)} />)}
  </g>
);

export const CokeBottles: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode: string = it.mode ?? 'carton';
  const n: number = it.n ?? 6;
  const pop = Math.min(1.1, overshoot(f, t0));
  const lift = mode === 'buy' ? -70 * prog(f, t0 + sec(0.8), 14, Easing.out(Easing.back(2))) : 0;
  const tb = (i: number) => t0 + sec(0.3 + i * 0.35);
  let body: React.ReactNode;
  if (mode === 'sell') {
    const jx = 300, cnt = Math.min(n, 6);
    const landed = Array.from({length: cnt}, (_, i) => f >= tb(i) + 22).filter(Boolean).length;
    body = (
      <g>
        <Carton f={f} a={t0} n={n} gone={(i) => -760 * prog(f, tb(i), 34, Easing.in(Easing.cubic))} />
        {Array.from({length: cnt}, (_, i) => {
          const fy = -24 - (i % 6) * 7, p = prog(f, tb(i) + 10, 12, Easing.in(Easing.quad));
          return f >= tb(i) + 6 ? <Coin key={i} x={jx + ((i * 13) % 20) - 10} y={-380 + (fy + 380) * p} text="5¢" o={0.95} /> : null;
        })}
        <path d="M-44 -118 H44 V-4 Q44 6 34 6 H-34 Q-44 6 -44 -4 Z" transform={`translate(${jx} 0)`} fill={KC.cream} fillOpacity={0.3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 16)} />
        <rect x={jx - 50} y={-132} width={100} height={14} fill={KC.cream3} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 8, 6)} />
        <Label text={`${landed * 5}¢`} x={jx} y={-172} red size={26} o={prog(f, t0 + 10, 8)} />
      </g>
    );
  } else if (mode === 'pie') {
    const pct = parseFloat(String(it.slice ?? '7').replace(/[^0-9.]/g, '')) || 7;
    const ang = Math.max(36, pct * 3.6), a0 = -90 - ang / 2, a1 = -90 + ang / 2, R = 110, cy = -125, px = 150;
    const pt = (a: number) => `${(Math.cos((a * Math.PI) / 180) * R).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * R).toFixed(1)}`;
    const out = 16 * Math.min(1.2, overshoot(f, t0 + 20));
    body = (
      <g>
        <g transform="translate(-190 0) scale(0.55)"><Carton f={f} a={t0} n={n} /></g>
        <ellipse cx={px} cy={6} rx={120} ry={10} fill={INK} opacity={0.18} />
        <circle cx={px + 6} cy={cy + 6} r={R} fill={INK} opacity={0.25} />
        <circle cx={px} cy={cy} r={R} fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 6, 20)} />
        <g transform={`translate(${px} ${cy}) translate(0 ${-out})`} opacity={prog(f, t0 + 20, 4)}>
          <path d={`M0 0 L${pt(a0)} A${R} ${R} 0 0 1 ${pt(a1)} Z`} fill={KC.crimson} stroke={INK} strokeWidth={W} />
        </g>
        {it.slice && <Label text={String(it.slice)} x={px} y={cy - R - 54} red size={30} o={prog(f, t0 + 26, 8)} />}
      </g>
    );
  } else {
    body = (
      <g transform={`translate(0 ${lift})`}>
        <Carton f={f} a={t0} n={n} />
        {it.coin && <Coin x={236} y={-26} text="5¢" o={prog(f, t0 + 10, 6)} />}
      </g>
    );
    if (mode === 'buy') {
      const cx = -430 + 200 * prog(f, t0 + sec(0.3), 12, Easing.out(Easing.back(1.6)));
      body = <g>{body}<Coin x={cx} y={-34 + lift} text="25¢" o={prog(f, t0 + sec(0.3), 3)} /></g>;
    }
  }
  return (
    <g>
      <ellipse {...groundShadowProps(mode === 'sell' ? 250 : 200, 12)} cx={mode === 'sell' ? 60 : 0} fill={INK} />
      <g transform={`translate(0 ${bob(f, 3, 70)}) scale(${pop})`} opacity={prog(f, t0, 4)}>{body}</g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const cokeBottlesEvents: CustomProp['events'] = (t, it) => {
  const m = it?.mode ?? 'carton';
  if (m === 'buy') return [{t: t + 0.3, kind: 'whoosh', db: -20}, {t: t + 0.65, kind: 'ping', db: -20, f: 1318}, {t: t + 0.85, kind: 'tick', db: -20}];
  if (m === 'sell') return [{t: t + 0.3, kind: 'whoosh', db: -20}, ...[0, 1, 2].map((k) => ({t: t + 0.3 + k * 0.35 + 0.4, kind: 'tick', db: -20 - k, f: 1318 + k * 120}))];
  if (m === 'pie') return [{t: t + 0.3, kind: 'whoosh', db: -20}, {t: t + 0.9, kind: 'ping', db: -20, f: 1046}];
  return [{t: t + 0.2, kind: 'tick', db: -21}, {t: t + 0.4, kind: 'tick', db: -22, f: 988}];
};
