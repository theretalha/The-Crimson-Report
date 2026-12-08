import React from 'react';
import {Easing} from 'remotion';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Soggy cigar stub on a cracked sidewalk slab; an ember glows and one thin smoke wisp rises and fades. Ground at y=0.
// it: puffAt (s, 0.8) · label · stamp · stampAt
export const CigarButt: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0 + 6));
  const fill = prog(f, t0 + 6, 10);
  const puff = t0 + sec(it.puffAt ?? 0.8);
  const ember = prog(f, puff, 8) * (0.75 + 0.25 * Math.sin((f - puff) / 4));
  const wispP = prog(f, puff + 4, 40, Easing.out(Easing.quad));
  const wispO = f < puff + 4 ? 0 : 1 - prog(f, puff + 50, 30);
  const sway = bob(f, 8, 50);
  const drop = (1 - Math.min(1, pop)) * -60;
  return (
    <g>
      {/* sidewalk slab: front edge (depth), top face, joints, crack */}
      <path d="M-280 0 L280 0 L280 16 L-280 16 Z" fill={KC.black3} opacity={prog(f, t0, 8)} />
      <path d="M-280 0 L280 0 L240 -90 L-240 -90 Z" fill={KC.cream3} opacity={prog(f, t0 + 4, 10)} />
      <path d="M-280 0 L280 0 L240 -90 L-240 -90 Z" fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
      <path d="M-90 0 L-80 -90 M110 0 L95 -90" fill="none" stroke={INK} strokeWidth={3} {...drawOn(f, t0 + 6, 14)} />
      <path d="M150 -2 L170 -30 L158 -48 L190 -70 L184 -88" fill="none" stroke={INK} strokeWidth={4} {...drawOn(f, t0 + 10, 16)} />
      {/* cigar stub */}
      <g transform={`translate(-20 ${-38 + drop}) rotate(-8)`} opacity={prog(f, t0 + 6, 4)}>
        <ellipse cx={4} cy={22} rx={86} ry={9} fill={INK} opacity={0.22} />
        <rect x={-75} y={-12} width={150} height={26} rx={12} fill={KC.crimsonDeep} opacity={fill} />
        <rect x={-75} y={-12} width={150} height={26} rx={12} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 6, 14)} />
        <rect x={-75} y={-12} width={44} height={26} rx={12} fill={INK} opacity={0.45 * fill} />
        <rect x={-18} y={-12} width={20} height={26} fill={KC.crimson} stroke={INK} strokeWidth={3} opacity={fill} />
        <path d="M-60 -4 L-40 2 M-50 8 L-34 4" stroke={KC.black3} strokeWidth={3} opacity={fill} />
        <ellipse cx={73} cy={1} rx={8} ry={13} fill={KC.ash} stroke={INK} strokeWidth={3} opacity={fill} />
        {ember > 0 && (
          <g>
            <circle cx={76} cy={1} r={26} fill={KC.crimson} opacity={0.18 * ember} />
            <circle cx={76} cy={1} r={15} fill={KC.crimson} opacity={0.35 * ember} />
            <circle cx={76} cy={1} r={6} fill={KC.cream} opacity={ember} />
          </g>
        )}
      </g>
      {/* one thin smoke wisp */}
      {wispO > 0 && (
        <path
          d={`M58 -62 C${78 + sway} -120 ${30 - sway} -170 ${60 + sway} -230 S${40 - sway} -300 ${66 + sway} -340`}
          fill="none" stroke={KC.ash} strokeWidth={5} strokeLinecap="round" opacity={wispO * 0.85}
          transform={`translate(0 ${-wispP * 30})`} {...drawOn(f, puff + 4, 30)}
        />
      )}
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={-150} y={-180} size={34} />}
      {it.label && <Label text={it.label} y={44} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const cigarButtEvents: CustomProp['events'] = (t, it) => {
  const p = it?.puffAt ?? 0.8;
  return [
    {t, kind: 'paper', db: -20},
    {t: t + p, kind: 'tick', db: -21, f: 660},
    {t: t + p + 0.2, kind: 'whoosh', db: -24},
    ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -12}] : []),
  ];
};
