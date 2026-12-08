import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Generic candy box (ribbon, no brand): lid lifts at openAt, bills and coins float out continuously.
// it: mode 'open' | 'return' (bills arc left toward an off-box target) · openAt (s, 0.6) · price · counter · label
export const CandyBox: CustomProp['Comp'] = ({f, t0, it}) => {
  const ret = it.mode === 'return';
  const open = t0 + sec(it.openAt ?? 0.6);
  const pop = Math.min(1.1, overshoot(f, t0));
  const lift = f >= open ? Math.min(1.12, overshoot(f, open)) : 0;
  const d = f - open;
  const body = 'M-130 -150 L130 -150 L130 0 L-130 0 Z';
  return (
    <g transform={`translate(0 ${bob(f, 2, 60)})`}>
      <ellipse {...groundShadowProps(190, 12)} fill={INK} />
      {ret && (
        <g opacity={prog(f, open, 10) * 0.6}>
          <path d="M-150 -150 Q-300 -330 -460 -200" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="12 12" />
          <path d="M-440 -226 L-462 -198 L-430 -190" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <g transform={`scale(${pop})`} opacity={prog(f, t0, 4)}>
        <path d={body} fill={INK} opacity={0.28} transform="translate(10 8)" />
        <path d={body} fill={KC.crimson} />
        <rect x={-130} y={-150} width={260} height={26} fill={KC.crimsonDeep} />
        <rect x={-18} y={-150} width={36} height={150} fill={KC.cream} stroke={INK} strokeWidth={3} />
        <path d={body} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
        <rect x={-122} y={-152} width={244} height={8} fill={KC.black3} opacity={prog(f, open, 4)} />
        {/* bills and coins */}
        {f >= open && Array.from({length: 8}).map((_, k) => {
          const c = ((d + k * 9) % 72) / 72;
          const a = prog(f, open + k * 3, 4) * Math.min(1, (1 - c) * 4);
          const x = ret ? -c * 440 + (k - 4) * 6 : (k - 3.5) * 26 + Math.sin(d / 14 + k * 2) * 18;
          const y = ret ? -170 - Math.sin(Math.PI * c) * 170 : -160 - c * 280;
          const rot = ret ? -c * 60 + k * 11 : Math.sin(d / 10 + k) * 25;
          return (
            <g key={k} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={a}>
              {k % 3 === 2 ? <circle r={13} fill={KC.highlight} stroke={INK} strokeWidth={3} /> : (
                <g>
                  <rect x={-24} y={-12} width={48} height={24} fill={KC.cream} stroke={INK} strokeWidth={3} />
                  <circle r={7} fill={KC.crimson} />
                </g>
              )}
            </g>
          );
        })}
        {/* lid */}
        <g transform={`translate(${-lift * 30} ${-lift * 70}) rotate(${-lift * 18} -130 -150)`}>
          <rect x={-140} y={-188} width={280} height={38} fill={INK} opacity={0.28} transform="translate(8 8)" />
          <rect x={-140} y={-188} width={280} height={38} fill={KC.crimson} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 16)} />
          <rect x={-18} y={-188} width={36} height={38} fill={KC.cream} stroke={INK} strokeWidth={3} />
          <path d="M0 -188 Q-50 -230 -40 -200 Z M0 -188 Q50 -230 40 -200 Z" fill={KC.cream} stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-190} r={9} fill={KC.cream2} stroke={INK} strokeWidth={3} />
        </g>
      </g>
      {it.price && <Label text={it.price} x={-165} y={-40} size={18} r={-6} o={prog(f, t0 + 12, 8)} />}
      {it.counter && <Label text={it.counter} x={ret ? 90 : 0} y={-400} size={22} red o={prog(f, open + 10, 8)} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const candyBoxEvents: CustomProp['events'] = (t, it) => {
  const o = t + (it?.openAt ?? 0.6);
  return [
    {t, kind: 'paper', db: -19},
    {t: o, kind: 'tick', db: -17, f: 700},
    {t: o + 0.25, kind: 'ping', db: -22, f: 1318},
  ];
};
