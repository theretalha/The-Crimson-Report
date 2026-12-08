import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Pledge letter + (flow/stop) a stream of share blocks into a box. Ground at y=0.
// it: mode 'flow' | 'stop' | 'sign' | 'many' | 'revise' · header · to · stopAt (1.2) · n (8) · label
const LINES = [220, 200, 220, 180, 210];
export const PledgeLetter: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode: string = it.mode ?? 'flow';
  const streamed = mode === 'flow' || mode === 'stop';
  const pop = Math.min(1.1, overshoot(f, t0));
  const d = Math.max(0, f - t0);
  const stopF = t0 + sec(it.stopAt ?? 1.2);
  const stopped = mode === 'stop' && f >= stopF;
  const lx = streamed ? -150 - (mode === 'stop' ? prog(f, stopF, 10) * 40 : 0) : 0;
  const n = Math.min(10, it.n ?? 8);
  return (
    <g transform={`translate(0 ${bob(f, 2, 70)}) scale(${pop})`} opacity={prog(f, t0, 4)}>
      <ellipse {...groundShadowProps(streamed ? 380 : 190, 12)} fill={INK} transform={streamed ? 'translate(60 0)' : undefined} />
      <g transform={`translate(${lx} 0)`}>
        <rect x={-136} y={-406} width={280} height={400} fill={INK} opacity={0.25} />
        <rect x={-140} y={-410} width={280} height={400} fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 20)} />
        <text x={0} y={-366} textAnchor="middle" fontFamily={KF.display} fontSize={42} letterSpacing={6} fill={KC.crimson}>{it.header ?? 'PLEDGE'}</text>
        <line x1={-110} y1={-346} x2={110} y2={-346} stroke={INK} strokeWidth={3} />
        {LINES.map((w, i) => {
          const y = -318 + i * 24;
          return (
            <g key={i}>
              <line x1={-110} y1={y} x2={-110 + w - 20} y2={y} stroke={INK} strokeWidth={4} opacity={0.5} {...drawOn(f, t0 + 6 + i * 3, 12)} />
              {mode === 'revise' && i === 2 && <line x1={-116} y1={y} x2={-110 + w} y2={y} stroke={KC.crimson} strokeWidth={8} strokeLinecap="round" {...drawOn(f, stopF, 10)} />}
            </g>
          );
        })}
        {mode === 'many'
          ? Array.from({length: n}, (_, i) => {
              const x0 = -112 + (i % 2) * 118, y = -190 + Math.floor(i / 2) * 36;
              return (
                <g key={i}>
                  <line x1={x0} y1={y} x2={x0 + 100} y2={y} stroke={INK} strokeWidth={3} />
                  <path d={`M${x0 + 4} ${y - 4} q8 -18 16 0 t18 0 t22 -4`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" {...drawOn(f, t0 + 14 + i * 7, 8)} />
                </g>
              );
            })
          : (
            <g>
              <line x1={-110} y1={-66} x2={100} y2={-66} stroke={INK} strokeWidth={3} />
              <path d="M-100 -70 q14 -26 24 0 t26 0 t24 -6 t30 6 t24 -4" fill="none" stroke={KC.crimsonDeep} strokeWidth={5} strokeLinecap="round" {...drawOn(f, mode === 'sign' ? t0 + 14 : t0 + 22, mode === 'sign' ? 36 : 18)} />
            </g>
          )}
      </g>
      {streamed && (
        <g>
          <path d="M-10 -200 L260 -200" stroke={INK} strokeWidth={24} strokeLinecap="round" fill="none" {...drawOn(f, t0 + 8, 14)} />
          <path d="M-10 -200 L260 -200" stroke={KC.cream3} strokeWidth={14} strokeLinecap="round" fill="none" {...drawOn(f, t0 + 8, 14)} />
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const c = ((d + k * 14) % 84) / 84;
            return <rect key={k} x={-34 + c * 270} y={-212} width={28} height={24} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 16, 6) * (stopped ? 0.35 : 1) * (c > 0.92 ? 0 : 1)} />;
          })}
          <rect x={264} y={-262} width={170} height={150} fill={INK} opacity={0.3} />
          <rect x={256} y={-270} width={170} height={150} fill={KC.cream2} stroke={INK} strokeWidth={W} opacity={prog(f, t0 + 12, 8)} />
          <Label text={it.to ?? 'FOUNDATION'} x={341} y={-195} size={16} red o={prog(f, t0 + 16, 8)} />
          {mode === 'stop' && (
            <g>
              <line x1={80} y1={-270} x2={220} y2={-130} stroke={KC.crimson} strokeWidth={14} strokeLinecap="round" {...drawOn(f, stopF + 4, 8)} />
              <line x1={220} y1={-270} x2={80} y2={-130} stroke={KC.crimson} strokeWidth={14} strokeLinecap="round" {...drawOn(f, stopF + 10, 8)} />
            </g>
          )}
        </g>
      )}
      {it.label && <Label text={it.label} x={streamed ? 100 : 0} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const pledgeLetterEvents: CustomProp['events'] = (t, it) => {
  const m = it?.mode ?? 'flow';
  const s = t + (it?.stopAt ?? 1.2);
  return [
    {t, kind: 'paper', db: -18},
    ...(m === 'flow' ? [{t: t + 0.5, kind: 'tick', db: -22, f: 1100, count: 4}] : []),
    ...(m === 'stop' ? [{t: s, kind: 'slam', db: -12}] : []),
    ...(m === 'sign' || m === 'many' ? [{t: t + 0.5, kind: 'marker', db: -20}] : []),
    ...(m === 'revise' ? [{t: s, kind: 'marker', db: -18}] : []),
  ];
};
