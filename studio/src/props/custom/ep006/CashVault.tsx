import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Bank vault, round door swung open on the right, shelves filling with banded cash bundles; a plate on the door counts up. Ground at y=0.
// it: value (number) · prefix ('$') · suffix ('B') · decimals (0) · label · stamp · stampAt (s, 2.2)
export const CashVault: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fillP = prog(f, t0 + 10, sec(2));
  const value: number = it.value ?? 100;
  const dec: number = it.decimals ?? 0;
  const shown = (value * fillP).toFixed(dec);
  const shelves = [-290, -195, -100];
  const slots = 6;
  const total = shelves.length * slots;
  const lit = Math.round(fillP * total);
  return (
    <g>
      <ellipse {...groundShadowProps(270, 13)} fill={INK} />
      <g transform={`translate(-70 ${(1 - Math.min(1, pop)) * -40}) scale(${0.9 + 0.1 * pop})`} opacity={prog(f, t0, 4)}>
        <rect x={-200 + 9} y={-380 + 9} width={400} height={380} fill={INK} opacity={0.3} />
        <rect x={-200} y={-380} width={400} height={380} fill={KC.black3} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
        <rect x={-170} y={-350} width={340} height={330} fill={KC.black2} stroke={KC.ash} strokeWidth={3} />
        {shelves.map((sy, r) => (
          <g key={r}>
            <line x1={-170} y1={sy + 70} x2={170} y2={sy + 70} stroke={KC.cream3} strokeWidth={5} {...drawOn(f, t0 + 6 + r * 3, 12)} />
            {Array.from({length: slots}).map((_, c) => {
              const k = r * slots + c;
              if (k >= lit) return null;
              const land = Math.min(1, prog(f, t0 + 10 + (k / total) * sec(2), 5));
              return (
                <g key={c} transform={`translate(${-160 + c * 54} ${sy + 70 - 40 - (1 - land) * 30})`}>
                  {[0, 1].map((s) => (
                    <g key={s} transform={`translate(0 ${-s * 20})`}>
                      <rect x={0} y={0} width={48} height={20} fill={KC.cream2} stroke={INK} strokeWidth={3} />
                      <rect x={18} y={0} width={10} height={20} fill={KC.crimson} />
                    </g>
                  ))}
                </g>
              );
            })}
          </g>
        ))}
        {/* open door, seen edge-on at an angle on the right */}
        <g transform={`translate(250 ${-190 + bob(f, 1.5, 90)})`}>
          <ellipse cx={8} cy={8} rx={70} ry={175} fill={INK} opacity={0.3} />
          <ellipse cx={0} cy={0} rx={70} ry={175} fill={KC.cream3} stroke={INK} strokeWidth={W} {...drawOn(f, t0 + 4, 18)} />
          <ellipse cx={0} cy={0} rx={48} ry={130} fill="none" stroke={INK} strokeWidth={3} />
          <rect x={-56} y={-26} width={112} height={52} fill={INK} />
          <text x={0} y={12} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={String(value.toFixed(dec)).length > 4 ? 18 : 24} fill={KC.crimson2}>{`${it.prefix ?? '$'}${shown}${it.suffix ?? 'B'}`}</text>
          <circle cx={0} cy={80} r={18} fill={KC.crimsonDeep} stroke={INK} strokeWidth={4} transform={`rotate(${(f - t0) * 3} 0 80)`} />
          <line x1={-18} y1={80} x2={18} y2={80} stroke={KC.cream} strokeWidth={3} transform={`rotate(${(f - t0) * 3} 0 80)`} />
        </g>
        <rect x={-200} y={-14} width={400} height={14} fill={KC.ash} stroke={INK} strokeWidth={W} />
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 2.2)} text={it.stamp} x={-70} y={-200} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const cashVaultEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'slam', db: -14},
  {t: t + 0.4, kind: 'paper', db: -20},
  {t: t + 2.35, kind: 'ping', db: -18, f: 1318},
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 2.2), kind: 'stamp', db: -10}] : []),
];
