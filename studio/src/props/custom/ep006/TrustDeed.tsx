import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Trust deed / three cards. Ground at y=0.
// it: mode 'cards' | 'flip' | 'deed' | 'unanimous' · names (3) · flipAt (0.6) · header ('TRUST') · stampAt (1.8) · label
const XS = [-150, 0, 150];
export const TrustDeed: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode: string = it.mode ?? 'cards';
  const deed = mode === 'deed' || mode === 'unanimous';
  const names: string[] = it.names ?? ['', '', ''];
  const pop = Math.min(1.1, overshoot(f, t0));
  const signAt = (i: number) => t0 + 14 + i * 22;
  return (
    <g transform={`scale(${pop})`} opacity={prog(f, t0, 4)}>
      <ellipse {...groundShadowProps(deed ? 230 : 260, 12)} fill={INK} />
      {!deed && XS.map((x, i) => {
        const fl = mode === 'flip' ? prog(f, t0 + sec((it.flipAt ?? 0.6) + i * 0.4), 10) : 0;
        const sx = Math.max(0.02, Math.abs(Math.cos(fl * Math.PI)));
        const front = fl > 0.5;
        return (
          <g key={i} transform={`translate(${x} ${-120 + bob(f, 4, 56, i * 14)})`}>
            <rect x={-62 * sx + 8} y={-102} width={124 * sx} height={220} fill={INK} opacity={0.22} />
            <g transform={`scale(${sx} 1)`}>
              <rect x={-62} y={-110} width={124} height={220} fill={front ? KC.cream : KC.crimson} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + i * 3, 16)} />
              {front
                ? <text y={10} textAnchor="middle" fontFamily={KF.display} fontSize={32} letterSpacing={2} fill={INK}>{names[i]}</text>
                : <g><rect x={-48} y={-96} width={96} height={192} fill="none" stroke={KC.cream} strokeWidth={3} /><text y={36} textAnchor="middle" fontFamily={KF.display} fontSize={110} fill={KC.cream}>?</text></g>}
            </g>
          </g>
        );
      })}
      {deed && (
        <g transform={`translate(0 ${bob(f, 2, 70)})`}>
          <rect x={-196} y={-456} width={400} height={450} fill={INK} opacity={0.25} />
          <rect x={-200} y={-460} width={400} height={450} fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 20)} />
          <text x={0} y={-410} textAnchor="middle" fontFamily={KF.display} fontSize={52} letterSpacing={8} fill={KC.crimson}>{it.header ?? 'TRUST'}</text>
          <line x1={-150} y1={-390} x2={150} y2={-390} stroke={INK} strokeWidth={3} />
          {[290, 270, 290, 240, 280].map((w, i) => <line key={i} x1={-150} y1={-360 + i * 24} x2={-150 + w} y2={-360 + i * 24} stroke={INK} strokeWidth={4} opacity={0.45} {...drawOn(f, t0 + 6 + i * 3, 12)} />)}
          {[0, 1, 2].map((i) => {
            const y = -190 + i * 62;
            const p = prog(f, signAt(i), 18);
            const pen = f >= signAt(i) - 8 && f < signAt(i) + 34;
            return (
              <g key={i}>
                <line x1={-150} y1={y} x2={150} y2={y} stroke={INK} strokeWidth={3} />
                <path d={`M-130 ${y - 4} q10 -22 20 0 t22 0 t26 -6 t30 6 t24 -4`} fill="none" stroke={KC.crimsonDeep} strokeWidth={5} strokeLinecap="round" {...drawOn(f, signAt(i) + 2, 16)} />
                <g transform={`translate(${-130 + p * 150} ${y - 4 - 40 * (1 - Math.min(1, p * 3)) + bob(f, 3, 8, i * 3)}) rotate(35)`} opacity={pen ? 1 : 0}>
                  <rect x={-4} y={-56} width={8} height={50} fill={KC.crimson} stroke={INK} strokeWidth={3} />
                  <path d="M-4 -6 L4 -6 L0 6 Z" fill={INK} />
                </g>
              </g>
            );
          })}
          {mode === 'unanimous' && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.8)} text="GIFT" x={90} y={-120} r={-12} size={40} />}
        </g>
      )}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const trustDeedEvents: CustomProp['events'] = (t, it) => {
  const m = it?.mode ?? 'cards';
  const flip = it?.flipAt ?? 0.6;
  return [
    {t, kind: 'paper', db: -18},
    ...(m === 'flip' ? [0, 1, 2].map((i) => ({t: t + flip + i * 0.4, kind: 'tick', db: -20, f: 1000 + i * 180})) : []),
    ...(m === 'deed' || m === 'unanimous' ? [0, 1, 2].map((i) => ({t: t + 0.47 + i * 0.73, kind: 'marker', db: -22})) : []),
    ...(m === 'unanimous' ? [{t: t + (it.stampAt ?? 1.8), kind: 'stamp', db: -10}] : []),
  ];
};
