import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// ASML field engineer service kit: open case, calibration gauge, spare parts tray, wrench, optional cut cable.
// it: cut (snapped service wire / blocked parts) · wrenchOnly (hero wrench hovering) · stamp · label
export const ServiceKit: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const pop = Math.min(1.12, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);
  const y = bob(f, 3.5, 68);
  const tilt = Math.sin((f - t0) / 14) * 5;

  if (it.wrenchOnly) {
    return (
      <g>
        <ellipse {...groundShadowProps(160, 11)} fill={INK} />
        <g transform={`translate(0 ${-140 + (1 - Math.min(1, pop)) * -50 + y}) rotate(${tilt - 18})`} opacity={prog(f, t0, 4)}>
          <path d="M -130 -18 L 95 -18 L 118 -40 L 148 -40 L 148 -14 L 122 0 L 148 14 L 148 40 L 118 40 L 95 18 L -130 18 Q -156 0 -130 -18 Z"
            fill={KC.cream} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
          <circle cx={-124} cy={0} r={10} fill={KC.crimson} stroke={INK} strokeWidth={3} />
          <text x={-12} y={7} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={INK}>ASML SERVICE</text>
        </g>
        {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
      </g>
    );
  }

  return (
    <g>
      <ellipse {...groundShadowProps(200, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* service case shadow + tray */}
        <rect x={-165 + 10} y={-190 + 10} width={330} height={190} rx={12} fill={INK} opacity={0.28} />
        <rect x={-165} y={-190} width={330} height={190} rx={12} fill={KC.black3} opacity={fill} />
        <rect x={-165} y={-190} width={330} height={190} rx={12} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
        <rect x={-165} y={-190} width={330} height={44} rx={8} fill={KC.crimson} stroke={INK} strokeWidth={W} opacity={fill} />
        <text x={0} y={-160} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={KC.cream} opacity={fill}>SPARE PARTS & SERVICE</text>

        {/* spare optics mirror, software chip, calibration gauge */}
        <circle cx={-95} cy={-85} r={34} fill={KC.cream2} stroke={INK} strokeWidth={4} opacity={fill} />
        <circle cx={-95} cy={-85} r={16} fill="#6CA6CD" stroke={INK} strokeWidth={3} opacity={fill} />
        <rect x={-26} y={-114} width={56} height={56} fill={KC.cream} stroke={INK} strokeWidth={4} opacity={fill} />
        <text x={2} y={-80} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={14} fill={INK} opacity={fill}>PATCH</text>
        <rect x={54} y={-114} width={84} height={56} rx={6} fill={KC.cream} stroke={INK} strokeWidth={4} opacity={fill} />
        <line x1={68} y1={-78} x2={124} y2={-96} stroke={KC.crimson} strokeWidth={5} opacity={fill} />

        {/* angled wrench sitting over tray */}
        <g transform={`translate(0 -230) rotate(${tilt - 10})`}>
          <path d="M -110 -14 L 78 -14 L 98 -32 L 124 -32 L 124 -10 L 104 0 L 124 10 L 124 32 L 98 32 L 78 14 L -110 14 Z"
            fill={KC.cream} stroke={INK} strokeWidth={W} />
        </g>
        {it.cut && (
          <g opacity={prog(f, t0 + 12, 6)}>
            <line x1={-155} y1={-25} x2={-18} y2={-25} stroke={KC.crimson} strokeWidth={7} />
            <line x1={18} y1={-25} x2={155} y2={-25} stroke={KC.crimson} strokeWidth={7} />
            <line x1={-12} y1={-46} x2={12} y2={-4} stroke={KC.cream} strokeWidth={6} />
            <line x1={12} y1={-46} x2={-12} y2={-4} stroke={KC.cream} strokeWidth={6} />
          </g>
        )}
        {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.8)} text={it.stamp} x={0} y={-305} size={34} />}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const serviceKitEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.3, kind: 'tick', db: -18, f: 880},
  ...(it?.cut || it?.stamp ? [{t: t + (it.stampAt ?? 0.7), kind: 'slam', db: -10}] : []),
];
