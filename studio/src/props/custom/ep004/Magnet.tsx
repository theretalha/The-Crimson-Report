import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, QMark, W, sec} from './parts';

// A grey rare-earth (NdFeB) magnet block. Drops in with overshoot, field lines curl on, element chips pop in.
// it: chips ['Nd','Pr','Dy'] · chipAt (s) · hot (crimson glow + shimmer) · n (>1 = a row of small magnets) · dotted · q (question mark) · label
const GREY = KC.ash;

const Block: React.FC<{f: number; a: number; w: number; h: number; dotted?: boolean}> = ({f, a, w, h, dotted}) => {
  const d = `M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 L ${-w / 2} 0 Z`;
  if (dotted) return <path d={d} fill="none" stroke={KC.cream3} strokeWidth={4} strokeDasharray="10 9" opacity={0.7} />;
  return (
    <g>
      <rect x={-w / 2 + 10} y={-h + 10} width={w} height={h} fill={INK} opacity={0.3} />
      <path d={`M ${-w / 2} ${-h} L ${-w / 2 + 18} ${-h - 16} L ${w / 2 + 18} ${-h - 16} L ${w / 2} ${-h} Z`} fill={KC.cream3} stroke={INK} strokeWidth={W} opacity={prog(f, a + 8, 8)} />
      <path d={`M ${w / 2} ${-h} L ${w / 2 + 18} ${-h - 16} L ${w / 2 + 18} -16 L ${w / 2} 0 Z`} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={prog(f, a + 8, 8)} />
      <path d={d} fill={GREY} opacity={prog(f, a + 6, 8)} />
      <rect x={-w / 2} y={-h} width={w / 2} height={h} fill={KC.crimson} opacity={0.85 * prog(f, a + 10, 8)} />
      <path d={d} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, a, 16)} />
      <line x1={0} y1={-h} x2={0} y2={0} stroke={INK} strokeWidth={4} opacity={prog(f, a + 10, 6)} />
      {w > 160 && <>
        <text x={-w / 4} y={-h / 2 + 18} textAnchor="middle" fontFamily={KF.display} fontSize={h * 0.42} fill={KC.cream} opacity={prog(f, a + 14, 6)}>N</text>
        <text x={w / 4} y={-h / 2 + 18} textAnchor="middle" fontFamily={KF.display} fontSize={h * 0.42} fill={INK} opacity={prog(f, a + 14, 6)}>S</text>
      </>}
    </g>
  );
};

export const Magnet: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = it.n ?? 1;
  const y = bob(f, 3, 80);
  if (n > 1) {
    const gap = 112, x0 = -((n - 1) * gap) / 2;
    return (
      <g>
        <ellipse {...groundShadowProps((n * gap) / 2 + 20, 10)} fill={INK} />
        {Array.from({length: n}).map((_, i) => {
          const a = t0 + i * 4;
          const p = Math.min(1.12, overshoot(f, a));
          return <g key={i} transform={`translate(${x0 + i * gap} ${(1 - Math.min(1, p)) * -80})`} opacity={prog(f, a, 4)}><Block f={f} a={a} w={86} h={58} dotted={it.dotted} /></g>;
        })}
        {it.q && <QMark f={f} a={t0 + sec(it.qAt ?? 0.8)} x={x0 + (n - 1) * gap} y={-150} size={110} />}
        {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
      </g>
    );
  }
  const w = 300, h = 150;
  const drop = Math.min(1.12, overshoot(f, t0));
  const hot = it.hot ? prog(f, t0 + sec(it.hotAt ?? 0.6), 18) : 0;
  const chips: string[] = it.chips ?? [];
  const lines = [0, 1, 2];
  return (
    <g>
      <ellipse {...groundShadowProps(180, 12)} fill={INK} />
      {hot > 0 && <ellipse cx={0} cy={-h / 2} rx={230 + Math.sin(f / 5) * 8} ry={130} fill={KC.crimson} opacity={0.28 * hot} />}
      {hot > 0 && [-90, 0, 90].map((x, i) => (
        <path key={i} d={`M ${x} ${-h - 40} q 12 -22 0 -44 q -12 -22 0 -44`} fill="none" stroke={KC.crimson} strokeWidth={5} strokeLinecap="round"
          transform={`translate(${Math.sin((f + i * 11) / 6) * 6} ${-((f + i * 9) % 30)})`} opacity={hot * 0.9} />
      ))}
      {/* field lines curl on above the block */}
      {!it.dotted && lines.map((k) => {
        const r = 1 + k * 0.45;
        const d = `M ${-w / 2 + 30} ${-h} C ${-w / 2 - 40 * r} ${-h - 120 * r} ${w / 2 + 40 * r} ${-h - 120 * r} ${w / 2 - 30} ${-h}`;
        return <path key={k} d={d} fill="none" stroke={fg} strokeWidth={4} strokeLinecap="round" opacity={0.75 - k * 0.18} {...drawOn(f, t0 + 12 + k * 5, 18)} />;
      })}
      <g transform={`translate(0 ${(1 - Math.min(1, drop)) * -160 + y})`} opacity={prog(f, t0, 4)}>
        <Block f={f} a={t0} w={w} h={h} dotted={it.dotted} />
        {hot > 0 && <rect x={-w / 2} y={-h} width={w} height={h} fill={KC.crimson} opacity={0.35 * hot * (0.8 + 0.2 * Math.sin(f / 4))} />}
      </g>
      {chips.map((c, i) => {
        const a = t0 + sec(it.chipAt?.[i] ?? 0.5 + i * 0.6);
        const p = Math.min(1.15, overshoot(f, a));
        const slide = prog(f, a + 6, 14);
        const tx = (i - (chips.length - 1) / 2) * 110, cx = tx - (1 - slide) * 200, cy = -h - 280 + slide * 40;
        return (
          <g key={c} transform={`translate(${cx} ${cy}) scale(${Math.max(0, p)})`} opacity={prog(f, a, 4)}>
            <rect x={-30 + 5} y={-30 + 5} width={60} height={60} fill={INK} opacity={0.3} />
            <rect x={-30} y={-30} width={60} height={60} fill={c === 'Dy' || c === 'Tb' ? KC.crimson : KC.cream} stroke={INK} strokeWidth={W} />
            <text y={12} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} fill={c === 'Dy' || c === 'Tb' ? KC.cream : INK}>{c}</text>
          </g>
        );
      })}
      {it.q && <QMark f={f} a={t0 + sec(it.qAt ?? 0.8)} x={0} y={-h - 200} />}
      {it.label && <Label text={it.label} y={44} o={prog(f, t0 + 16, 8)} />}
    </g>
  );
};

export const magnetEvents: CustomProp['events'] = (t, it) => {
  const ev = [{t, kind: 'whoosh', db: -22, v: 1}, {t: t + 0.3, kind: (it?.n ?? 1) > 1 ? 'tick' : 'slam', db: (it?.n ?? 1) > 1 ? -18 : -14, f: 784}, {t: t + 0.7, kind: 'ping', db: -18, f: 523.3}];
  (it?.chips ?? []).forEach((_: string, i: number) => ev.push({t: t + (it.chipAt?.[i] ?? 0.5 + i * 0.6), kind: 'tick', db: -18, f: 1046.5 + i * 130}));
  if (it?.q) ev.push({t: t + (it.qAt ?? 0.8), kind: 'ping', db: -16, f: 659.3});
  return ev;
};
