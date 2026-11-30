import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, W, sec} from './parts';

// Two paper readouts of the same summit, side by side: the US White House fact sheet and China's commerce ministry summary.
// A highlighter runs down each page; the RARE EARTHS row gets a tick on the US page and an empty box on the Chinese page.
// it: side ('both' | 'left' | 'right') · hlAt (s) · mark (show the tick / empty box, default true)
const PW = 250, PH = 340;
const ROWS = ['TARIFFS', 'SOYBEANS', 'FENTANYL', 'RARE EARTHS', 'AIRCRAFT'];

const Page: React.FC<{f: number; a: number; title: string; sub: string; us: boolean; hl: number; mark: boolean}> = ({f, a, title, sub, us, hl, mark}) => {
  const p = Math.min(1.1, overshoot(f, a));
  const rows = us ? ROWS : ROWS.map((r) => (r === 'RARE EARTHS' ? '' : r));
  const hlY = -PH + 96 + Math.min(3, hl * 3) * 44;
  return (
    <g transform={`translate(0 ${(1 - Math.min(1, p)) * -50})`} opacity={prog(f, a, 4)}>
      <rect x={-PW / 2 + 9} y={-PH + 10} width={PW} height={PH} fill={INK} opacity={0.28} />
      <rect x={-PW / 2} y={-PH} width={PW} height={PH} fill={KC.cream} />
      <path d={`M ${-PW / 2} ${-PH} L ${PW / 2} ${-PH} L ${PW / 2} 0 L ${-PW / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a, 14)} />
      <rect x={-PW / 2} y={-PH} width={PW} height={56} fill={us ? INK : KC.crimson} />
      <text y={-PH + 24} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={17} letterSpacing={2} fill={KC.cream}>{title}</text>
      <text y={-PH + 46} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={13} letterSpacing={1} fill={KC.cream3}>{sub}</text>
      {hl > 0 && <rect x={-PW / 2 + 12} y={hlY - 18} width={PW - 24} height={30} fill={KC.highlight} opacity={0.55} />}
      {rows.map((r, i) => (
        <g key={i} opacity={prog(f, a + 6 + i * 3, 4)}>
          {r ? <text x={-PW / 2 + 20} y={-PH + 102 + i * 44} fontFamily={KF.mono} fontWeight={700} fontSize={16} fill={INK}>{r}</text> : null}
          {r && <line x1={-PW / 2 + 20} y1={-PH + 112 + i * 44} x2={PW / 2 - 70} y2={-PH + 112 + i * 44} stroke={KC.ash} strokeWidth={2} />}
          {!r && <rect x={-PW / 2 + 20} y={-PH + 84 + i * 44} width={PW - 90} height={26} fill="none" stroke={KC.ash} strokeWidth={3} strokeDasharray="7 6" />}
        </g>
      ))}
      {mark && hl >= 1 && (us
        ? <path d={`M ${PW / 2 - 56} ${-PH + 96 + 3 * 44} l 14 14 l 26 -30`} fill="none" stroke={KC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" {...drawOn(f, a + 40, 8)} />
        : <rect x={PW / 2 - 58} y={-PH + 80 + 3 * 44} width={34} height={34} fill="none" stroke={KC.crimson} strokeWidth={5} opacity={prog(f, a + 40, 6)} />)}
    </g>
  );
};

export const SummitReadout: CustomProp['Comp'] = ({f, t0, it}) => {
  const side = it.side ?? 'both';
  const hl = prog(f, t0 + sec(it.hlAt ?? 0.6), 30);
  const mark = it.mark !== false;
  return (
    <g>
      <ellipse {...groundShadowProps(side === 'both' ? 300 : 150, 10)} fill={INK} />
      {side !== 'right' && <g transform={`translate(${side === 'both' ? -150 : 0} 0) rotate(-2)`}><Page f={f} a={t0} title="WHITE HOUSE" sub="FACT SHEET" us hl={hl} mark={mark} /></g>}
      {side !== 'left' && <g transform={`translate(${side === 'both' ? 150 : 0} 0) rotate(2)`}><Page f={f} a={t0 + (side === 'both' ? 6 : 0)} title="CHINA COMMERCE MINISTRY" sub="SUMMARY" us={false} hl={hl} mark={mark} /></g>}
    </g>
  );
};

export const readoutEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -15},
  ...((it?.side ?? 'both') === 'both' ? [{t: t + 0.2, kind: 'paper', db: -17}] : []),
  {t: t + (it?.hlAt ?? 0.6), kind: 'marker', db: -20},
  {t: t + 1.4, kind: 'tick', db: -18, f: 880},
];
