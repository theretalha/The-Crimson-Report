import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// ASML EUV / DUV lithography scanner cabinet around (0,0), ~460 px wide, ground at y=0.
// it: kind ('EUV'|'DUV') · open (doors swung open showing stage/beam) · n (>1 floor-bolted row) · stamp · offline · busScale · label
export const LithographyRig: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const n = it.n ?? 1;
  const y = bob(f, 3, 75);
  const pop = Math.min(1.1, overshoot(f, t0));
  if (n > 1) {
    const gap = 155;
    const x0 = -((n - 1) * gap) / 2;
    return (
      <g>
        <ellipse {...groundShadowProps((n * gap) / 2 + 40, 12)} fill={INK} />
        <line x1={x0 - 80} y1={0} x2={x0 + (n - 1) * gap + 80} y2={0} stroke={fg} strokeWidth={5} {...drawOn(f, t0, 14)} />
        {Array.from({length: n}).map((_, i) => {
          const a = t0 + i * 4;
          const p = Math.min(1.1, overshoot(f, a));
          const x = x0 + i * gap;
          return (
            <g key={i} transform={`translate(${x} ${(1 - Math.min(1, p)) * -70 + bob(f, 2, 70, i * 13)})`} opacity={prog(f, a, 5)}>
              <rect x={-52 + 7} y={-190 + 7} width={104} height={190} fill={INK} opacity={0.28} />
              <rect x={-52} y={-190} width={104} height={190} fill={KC.cream2} stroke={INK} strokeWidth={4} />
              <rect x={-52} y={-190} width={104} height={34} fill={KC.crimson} stroke={INK} strokeWidth={4} />
              <rect x={-36} y={-136} width={72} height={80} fill={KC.black3} stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={-96} r={14} fill={KC.crimson} opacity={0.55 + 0.35 * Math.sin((f + i * 7) / 6)} />
              {/* floor bolts */}
              <rect x={-58} y={-12} width={14} height={12} fill={KC.ash} stroke={INK} strokeWidth={3} />
              <rect x={44} y={-12} width={14} height={12} fill={KC.ash} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
      </g>
    );
  }

  const w = 340;
  const h = 340;
  const fill = prog(f, t0 + 8, 10);
  const openP = it.open ? prog(f, t0 + 14, 14) : 0;
  const stageX = Math.sin((f - t0) / 14) * 32;
  const isDuv = (it.kind ?? 'EUV') === 'DUV';
  return (
    <g>
      <ellipse {...groundShadowProps(230, 14)} fill={INK} />
      {it.busScale && (
        <g transform="translate(-290 0)" opacity={prog(f, t0 + 16, 10)}>
          <rect x={-60} y={-150} width={120} height={150} rx={12} fill={KC.black3} stroke={fg} strokeWidth={4} strokeDasharray="8 6" />
          <circle cx={-35} cy={-16} r={14} fill={KC.ash} stroke={INK} strokeWidth={3} />
          <circle cx={35} cy={-16} r={14} fill={KC.ash} stroke={INK} strokeWidth={3} />
          <text x={0} y={-88} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={18} fill={fg}>BUS</text>
        </g>
      )}
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -60 + y})`} opacity={prog(f, t0, 4)}>
        {/* 3D depth shadow and side panel */}
        <rect x={-w / 2 + 12} y={-h + 12} width={w} height={h} fill={INK} opacity={0.3} />
        <path d={`M ${w / 2} ${-h} L ${w / 2 + 34} ${-h - 24} L ${w / 2 + 34} -24 L ${w / 2} 0 Z`} fill={KC.ash} stroke={INK} strokeWidth={W} opacity={fill} />
        <path d={`M ${-w / 2} ${-h} L ${-w / 2 + 34} ${-h - 24} L ${w / 2 + 34} ${-h - 24} L ${w / 2} ${-h} Z`} fill={KC.cream3} stroke={INK} strokeWidth={W} opacity={fill} />
        {/* main cabinet */}
        <rect x={-w / 2} y={-h} width={w} height={h} fill={KC.cream} opacity={fill} />
        <path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 L ${-w / 2} 0 Z`} fill="none" stroke={INK} strokeWidth={W} strokeLinejoin="round" {...drawOn(f, t0, 18)} />
        {/* top header bar */}
        <rect x={-w / 2} y={-h} width={w} height={54} fill={isDuv ? KC.black3 : KC.crimson} stroke={INK} strokeWidth={W} opacity={fill} />
        <text x={0} y={-h + 36} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={KC.cream} opacity={fill}>
          {it.badge ?? `ASML · ${isDuv ? 'DUV' : 'EUV'}`}
        </text>
        {/* optical bay */}
        <rect x={-124} y={-258} width={248} height={198} fill={KC.black} stroke={INK} strokeWidth={4} opacity={fill} />
        {/* internal laser/beam cone + moving wafer stage */}
        <polygon points={`0,-244 ${stageX - 54},-104 ${stageX + 54},-104`} fill={isDuv ? '#6CA6CD' : KC.crimson} opacity={(it.offline ? 0.12 : 0.48) * fill} />
        <rect x={stageX - 66} y={-104} width={132} height={18} rx={4} fill={KC.cream3} stroke={INK} strokeWidth={3} opacity={fill} />
        <ellipse cx={stageX} cy={-106} rx={46} ry={7} fill={KC.ash} stroke={INK} strokeWidth={2} opacity={fill} />
        {/* hinged cabinet doors when openP < 1 */}
        {openP < 0.98 && (
          <g opacity={fill}>
            <rect x={-124 - openP * 76} y={-258} width={124 * (1 - openP * 0.55)} height={198} fill={KC.cream2} stroke={INK} strokeWidth={4} />
            <rect x={openP * 76 + 124 * openP * 0.55} y={-258} width={124 * (1 - openP * 0.55)} height={198} fill={KC.cream2} stroke={INK} strokeWidth={4} />
          </g>
        )}
        {/* status LEDs */}
        {[-90, -60, -30].map((lx, idx) => (
          <circle key={idx} cx={lx} cy={-30} r={8} fill={it.offline ? KC.black3 : idx === 0 ? KC.crimson : KC.cream3} stroke={INK} strokeWidth={3}
            opacity={fill * (it.offline ? 0.5 : 0.7 + 0.3 * Math.sin((f + idx * 8) / 5))} />
        ))}
        <rect x={24} y={-40} width={96} height={22} rx={4} fill={KC.black3} stroke={INK} strokeWidth={3} opacity={fill} />
        {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 0.8)} text={it.stamp} x={0} y={-170} size={38} />}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const lithographyEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -21, v: 1},
  {t: t + 0.35, kind: 'tick', db: -19, f: 784},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 0.8), kind: 'stamp', db: -9}] : [{t: t + 0.7, kind: 'ping', db: -20, f: 523.3}]),
];
