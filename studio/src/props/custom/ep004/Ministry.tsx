import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, QMark, StampPrint, W, sec} from './parts';

// China's Ministry of Commerce in Beijing, drawn as a flat government building: wide block, columns, steps, a flagpole with
// a waving red flag and a red banner sign. A stamp can land on the door; a question mark can pulse above.
// it: label (banner, default MINISTRY OF COMMERCE) · stamp · stampAt (s) · q · qAt (s)
export const Ministry: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const body = 'M -260 0 L -260 -200 L 260 -200 L 260 0 Z';
  const roof = 'M -280 -200 L -240 -240 L 240 -240 L 280 -200 Z';
  const wave = Math.sin((f - t0) / 6);
  const flagUp = prog(f, t0 + 10, 16);
  const p = Math.min(1.1, overshoot(f, t0 + 8));
  return (
    <g>
      <ellipse {...groundShadowProps(300, 12)} fill={INK} />
      <path d={body} transform="translate(10 10)" fill={INK} opacity={0.3} />
      <path d={body} fill={KC.cream2} opacity={prog(f, t0 + 6, 8)} />
      <path d={roof} fill={KC.black3} opacity={prog(f, t0 + 6, 8)} />
      <path d={body} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
      <path d={roof} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0 + 4, 14)} />
      {[-200, -130, -60, 60, 130, 200].map((x, i) => <rect key={x} x={x - 14} y={-176} width={28} height={150} fill={KC.cream} stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 8 + i * 2, 6)} />)}
      <rect x={-40} y={-120} width={80} height={120} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={prog(f, t0 + 12, 6)} />
      {[0, 1, 2].map((k) => <rect key={k} x={-280 + k * 10} y={-8 + k * 0} width={560 - k * 20} height={8} fill={KC.cream3} stroke={INK} strokeWidth={3} transform={`translate(0 ${k * -0})`} opacity={prog(f, t0 + 4, 6)} />)}
      {/* banner */}
      <g transform={`translate(0 -216) scale(${Math.max(0, p)} 1)`}>
        <rect x={-200} y={-22} width={400} height={44} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        <text y={9} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={KC.cream}>{it.label ?? 'MINISTRY OF COMMERCE'}</text>
      </g>
      {/* flagpole + flag */}
      <line x1={0} y1={-240} x2={0} y2={-380} stroke={fg} strokeWidth={6} {...drawOn(f, t0 + 6, 10)} />
      <path d={`M 0 ${-380 + (1 - flagUp) * 100} q 30 ${-10 * wave} 60 0 t 60 0 l 0 50 q -30 ${10 * wave} -60 0 t -60 0 Z`} fill={KC.crimson} stroke={INK} strokeWidth={4} opacity={flagUp} />
      <text x={22} y={-344 + (1 - flagUp) * 100} fontFamily={KF.display} fontSize={26} fill={KC.highlight} opacity={flagUp}>★</text>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.8)} text={it.stamp} x={0} y={-60} size={it.stamp.length > 10 ? 22 : 30} />}
      {it.q && <QMark f={f} a={t0 + sec(it.qAt ?? 0.8)} x={180} y={-330} size={130} />}
    </g>
  );
};

export const ministryEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.15, kind: 'tick', db: -19, f: 987.8},
  {t: t + 0.45, kind: 'whoosh', db: -23, v: 1},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.8), kind: 'stamp', db: -8}] : []),
  ...(it?.q ? [{t: t + (it.qAt ?? 0.8), kind: 'ping', db: -17, f: 659.3}] : []),
];
