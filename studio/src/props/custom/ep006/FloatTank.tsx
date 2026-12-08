import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Insurance float: premium coins drop in at the top, claims drip from a bottom tap, the level rises and holds high.
// 'feed' adds a side pipe carrying coins to an INVESTMENTS box. Ground at y=0.
// it: mode 'fill' | 'feed' · inLabel ('PREMIUMS') · outLabel ('CLAIMS') · to ('INVESTMENTS') · label · stamp · stampAt
const R = 130;
const TOP = -400;
const BOT = -50;

export const FloatTank: CustomProp['Comp'] = ({f, t0, it}) => {
  const feed = it.mode === 'feed';
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const d = Math.max(0, f - t0);
  const lvl = 0.25 + 0.55 * prog(f, t0 + 10, sec(2.4), Easing.inOut(Easing.cubic)) + bob(f, 0.012, 50);
  const ly = BOT - (BOT - TOP) * lvl;
  const flow = prog(f, t0 + 12, 6);
  const gauge = -120 + lvl * 240;
  return (
    <g transform={`translate(${feed ? -90 : 0} 0)`}>
      <ellipse {...groundShadowProps(feed ? 330 : 180, 12)} fill={INK} transform={feed ? 'translate(90 0)' : undefined} />
      <g transform={`scale(${pop})`} opacity={prog(f, t0, 4)}>
        {/* legs + body depth */}
        {[-100, 100].map((x) => <rect key={x} x={x - 8} y={BOT} width={16} height={-BOT} fill={KC.black3} stroke={INK} strokeWidth={3} />)}
        <rect x={-R + 10} y={TOP + 10} width={2 * R} height={BOT - TOP} fill={INK} opacity={0.28} />
        <rect x={-R} y={TOP} width={2 * R} height={BOT - TOP} fill={KC.black3} opacity={fill} />
        {/* liquid (flat cream with crimson surface line) */}
        <rect x={-R} y={ly} width={2 * R} height={BOT - ly} fill={KC.cream} opacity={fill} />
        <ellipse cx={0} cy={ly} rx={R} ry={16} fill={KC.cream2} stroke={KC.crimson} strokeWidth={4} opacity={fill} />
        <path d={`M${-R} ${TOP} L${-R} ${BOT} A${R} 22 0 0 0 ${R} ${BOT} L${R} ${TOP}`} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 20)} />
        <ellipse cx={0} cy={TOP} rx={R} ry={22} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 16)} />
        <text x={0} y={-170} textAnchor="middle" fontFamily={KF.display} fontSize={64} letterSpacing={6} fill={KC.crimson} opacity={fill}>FLOAT</text>
        {/* gauge */}
        <g opacity={fill}>
          <circle cx={-R - 34} cy={-300} r={30} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <line x1={-R - 4} y1={-300} x2={-R} y2={-300} stroke={INK} strokeWidth={4} />
          <line x1={-R - 34} y1={-300} x2={-R - 34} y2={-324} stroke={KC.crimson} strokeWidth={4} strokeLinecap="round" transform={`rotate(${gauge} ${-R - 34} -300)`} />
        </g>
        {/* inlet funnel + premium coins */}
        <path d="M-50 -470 L50 -470 L16 -424 L-16 -424 Z" fill={KC.cream2} stroke={INK} strokeWidth={4} opacity={fill} />
        {[0, 1, 2, 3, 4].map((k) => {
          const c = ((d + k * 12) % 60) / 60;
          return <ellipse key={k} cx={Math.sin(k * 2.1) * 10} cy={-520 + c * (ly - (-520))} rx={12} ry={12 * (0.4 + 0.6 * Math.abs(Math.cos((d + k * 9) / 6)))} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={flow * (c < 0.9 ? 1 : 0)} />;
        })}
        <Label text={it.inLabel ?? 'PREMIUMS'} x={-140} y={-480} size={18} o={prog(f, t0 + 12, 8)} />
        {/* claims tap + slow drip */}
        <path d={`M${R} -80 L${R + 40} -80 L${R + 40} -64`} fill="none" stroke={INK} strokeWidth={W + 3} opacity={fill} />
        {[0, 1].map((k) => {
          const c = ((d + k * 22) % 44) / 44;
          return <circle key={k} cx={R + 40} cy={-56 + c * 52} r={6} fill={KC.crimson} opacity={flow * (1 - c)} />;
        })}
        <Label text={it.outLabel ?? 'CLAIMS'} x={R + 70} y={-120} size={16} o={prog(f, t0 + 16, 8)} />
        {feed && (
          <g>
            <path d={`M${R} -320 L340 -320 L340 -150`} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" {...drawOn(f, t0 + 16, 16)} />
            <path d={`M${R} -320 L340 -320 L340 -150`} fill="none" stroke={KC.cream3} strokeWidth={12} strokeLinejoin="round" {...drawOn(f, t0 + 16, 16)} />
            {[0, 1, 2].map((k) => {
              const c = ((d + k * 20) % 60) / 60;
              const len = (340 - R) + 170;
              const s = c * len;
              const [x, y] = s < 340 - R ? [R + s, -320] : [340, -320 + (s - (340 - R))];
              return <circle key={k} cx={x} cy={y} r={8} fill={KC.crimson} stroke={INK} strokeWidth={2} opacity={prog(f, t0 + 32, 6)} />;
            })}
            <g opacity={prog(f, t0 + 26, 8)}>
              <rect x={268} y={-142} width={160} height={142} fill={INK} opacity={0.3} />
              <rect x={260} y={-150} width={160} height={142} fill={KC.cream2} stroke={INK} strokeWidth={W} />
              <rect x={280} y={-60} width={120} height={40} fill={KC.crimsonDeep} stroke={INK} strokeWidth={3} />
            </g>
            <Label text={it.to ?? 'INVESTMENTS'} x={340} y={-110} size={18} red o={prog(f, t0 + 30, 8)} />
          </g>
        )}
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={0} y={-260} size={34} />}
      {it.label && <Label text={it.label} x={feed ? 90 : 0} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const floatTankEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -21},
  {t: t + 0.45, kind: 'tick', db: -19, f: 1397},
  {t: t + 1.4, kind: it?.mode === 'feed' ? 'ping' : 'tick', db: -21, f: 880},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -12}] : []),
];
