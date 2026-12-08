import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Plain hardback book (generic cover lettering). Stands closed or opens with fanning pages. Ground at y=0.
// it: mode 'closed' | 'open' · title · author · label · stamp · stampAt
const BW = 220;
const BH = 320;

const wrap = (s: string, max = 12) => s.split(' ').reduce<string[]>((acc, w) => {
  const last = acc[acc.length - 1];
  if (last && (last + ' ' + w).length <= max) acc[acc.length - 1] = last + ' ' + w;
  else acc.push(w);
  return acc;
}, []);

export const InvestorBook: CustomProp['Comp'] = ({f, t0, it}) => {
  const open = it.mode === 'open';
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 3, 76);
  const op = open ? prog(f, t0 + sec(0.4), sec(0.5), Easing.inOut(Easing.cubic)) : 0;
  const shift = -BW / 2 * (1 - op);
  const lines = wrap(it.title ?? 'THE INTELLIGENT INVESTOR');
  const coverS = Math.cos(op * Math.PI);
  const pages = [0, 1, 2, 3, 4];
  const textLines = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <g>
      <ellipse {...groundShadowProps(open ? 230 : 130, 12)} fill={INK} />
      <g transform={`translate(${shift} ${y}) scale(${pop})`} opacity={prog(f, t0, 4)}>
        {/* depth block (page edges + back board) */}
        <rect x={10} y={-BH + 8} width={BW} height={BH} fill={INK} opacity={0.3} />
        <rect x={0} y={-BH} width={BW} height={BH} fill={KC.cream} stroke={INK} strokeWidth={W} />
        {open && textLines.map((i) => <line key={i} x1={24} y1={-BH + 40 + i * 32} x2={BW - 24 - (i % 3) * 18} y2={-BH + 40 + i * 32} stroke={KC.cream3} strokeWidth={4} />)}
        {/* left page appears once the cover has swung over */}
        {open && op > 0.5 && (
          <g>
            <rect x={-BW} y={-BH} width={BW} height={BH} fill={KC.cream2} stroke={INK} strokeWidth={W} />
            {textLines.map((i) => <line key={i} x1={-BW + 24} y1={-BH + 40 + i * 32} x2={-24 - (i % 2) * 22} y2={-BH + 40 + i * 32} stroke={KC.cream3} strokeWidth={4} />)}
          </g>
        )}
        {/* fanning pages */}
        {open && pages.map((k) => {
          const p = prog(f, t0 + sec(0.6) + k * 5, 12, Easing.inOut(Easing.quad));
          if (p <= 0 || p >= 1) return null;
          return <rect key={k} x={0} y={-BH + 4} width={BW - 6} height={BH - 8} fill={KC.cream} stroke={INK} strokeWidth={3} transform={`scale(${Math.cos(p * Math.PI)} 1)`} />;
        })}
        {/* cover (pivots on the spine at x=0) */}
        <g transform={`scale(${coverS} 1)`}>
          <rect x={0} y={-BH} width={BW} height={BH} fill={coverS > 0 ? KC.crimsonDeep : KC.cream3} opacity={fill} />
          <rect x={0} y={-BH} width={BW} height={BH} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
          {coverS > 0 && (
            <g opacity={fill}>
              <rect x={18} y={-BH + 30} width={BW - 36} height={lines.length * 34 + 30} fill={KC.cream} stroke={INK} strokeWidth={3} />
              {lines.map((l, i) => <text key={i} x={BW / 2} y={-BH + 70 + i * 34} textAnchor="middle" fontFamily={KF.display} fontSize={32} letterSpacing={1} fill={INK}>{l}</text>)}
              <line x1={40} y1={-80} x2={BW - 40} y2={-80} stroke={KC.cream} strokeWidth={3} />
              <text x={BW / 2} y={-48} textAnchor="middle" fontFamily={KF.head} fontWeight={500} fontSize={16} letterSpacing={2} fill={KC.cream}>{it.author ?? 'BENJAMIN GRAHAM'}</text>
            </g>
          )}
        </g>
        <line x1={0} y1={-BH} x2={0} y2={0} stroke={INK} strokeWidth={W + 2} />
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={0} y={-150} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const investorBookEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -18},
  ...(it?.mode === 'open' ? [{t: t + 0.4, kind: 'whoosh', db: -22}, {t: t + 0.7, kind: 'paper', db: -20}] : [{t: t + 0.4, kind: 'tick', db: -22, f: 988}]),
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -12}] : []),
];
