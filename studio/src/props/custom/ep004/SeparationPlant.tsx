import React from 'react';
import {C as KC} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A rare-earth separation plant: a row of mixing tanks joined by pipes. Mixed grey ore stream enters on the left, bubbles in
// each tank, and splits into coloured single-metal streams on the right.
// it: n (tanks, default 4) · counter (label over the tanks, e.g. MANY ROUNDS) · split (show output streams, default true) · label
const OUT = [KC.cream, KC.cream3, KC.ash, KC.crimson, KC.crimsonDeep];

export const SeparationPlant: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = it.n ?? 4;
  const gap = 118, x0 = -((n - 1) * gap) / 2;
  const tw = 86, th = 150;
  const flow = prog(f, t0 + 14, 20);
  const split = it.split !== false;
  const sp = prog(f, t0 + sec(it.splitAt ?? 1.0), 18);
  const right = x0 + (n - 1) * gap + tw / 2;
  return (
    <g>
      <ellipse {...groundShadowProps(((n - 1) * gap) / 2 + 160, 12)} fill={INK} />
      {/* input stream from the left (mixed grey) */}
      <path d={`M ${x0 - 170} -40 L ${x0 - tw / 2} -40`} stroke={KC.ash} strokeWidth={14} strokeLinecap="round" {...drawOn(f, t0 + 8, 14)} />
      <path d={`M ${x0 - 200} -10 L ${x0 - 150} -10 L ${x0 - 140} -70 L ${x0 - 210} -70 Z`} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={prog(f, t0, 6)} />
      {Array.from({length: n}).map((_, i) => {
        const a = t0 + i * 5;
        const x = x0 + i * gap;
        const p = Math.min(1.1, overshoot(f, a));
        const d = `M ${-tw / 2} 0 L ${-tw / 2} ${-th + 26} Q ${-tw / 2} ${-th} 0 ${-th} Q ${tw / 2} ${-th} ${tw / 2} ${-th + 26} L ${tw / 2} 0 Z`;
        const fill = Math.max(0, Math.min(1, flow * n - i)) * 0.62;
        return (
          <g key={i} transform={`translate(${x} 0) scale(1 ${Math.max(0, p)})`}>
            <path d={d} transform="translate(8 8)" fill={INK} opacity={0.3} />
            <path d={d} fill={KC.black3} />
            <rect x={-tw / 2 + 5} y={-(th - 10) * fill} width={tw - 10} height={(th - 10) * fill} fill={i === n - 1 ? KC.crimson : KC.ash} opacity={0.9} />
            {fill > 0.1 && [0, 1, 2].map((b) => {
              const u = (((f - t0) / 40 + b / 3 + i * 0.17) % 1 + 1) % 1;
              return <circle key={b} cx={-20 + b * 20} cy={-10 - u * (th - 10) * fill} r={4 + b} fill={KC.cream} opacity={0.7 * (1 - u)} />;
            })}
            <path d={d} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, a, 16)} />
            <rect x={-tw / 2 - 4} y={-th * 0.55} width={tw + 8} height={10} fill={KC.crimson} stroke={INK} strokeWidth={3} opacity={prog(f, a + 8, 6)} />
            {i < n - 1 && <path d={`M ${tw / 2} -40 L ${gap - tw / 2} -40`} stroke={INK} strokeWidth={12} {...drawOn(f, a + 10, 8)} />}
            {i < n - 1 && <path d={`M ${tw / 2} -40 L ${gap - tw / 2} -40`} stroke={fg} strokeWidth={5} opacity={0.6 * flow} />}
          </g>
        );
      })}
      {split && OUT.map((c, k) => {
        const y = -110 + k * 26;
        return <path key={k} d={`M ${right} -40 C ${right + 50} -40 ${right + 50} ${y} ${right + 120} ${y}`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round"
          {...drawOn(f, t0 + sec(it.splitAt ?? 1.0) + k * 4, 12)} opacity={sp > 0 ? 1 : 0} />;
      })}
      {it.counter && <Label text={it.counter} y={-th - 50} o={prog(f, t0 + 24, 8)} red />}
      {it.label && <Label text={it.label} y={44} o={prog(f, t0 + 18, 8)} />}
    </g>
  );
};

export const plantEvents: CustomProp['events'] = (t, it) => {
  const n = it?.n ?? 4;
  const ev: any[] = [{t, kind: 'whoosh', db: -22, v: 1}];
  for (let i = 0; i < n; i++) ev.push({t: t + 0.2 + i * 0.17, kind: 'tick', db: -20, f: 523.3 * Math.pow(1.122, i)});
  if (it?.split !== false) ev.push({t: t + (it?.splitAt ?? 1.0), kind: 'ping', db: -19, f: 784});
  return ev;
};
