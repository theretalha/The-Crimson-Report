import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// EUV tin-droplet laser plasma + curved Carl Zeiss mirrors + Cymer box. Ground at y=0.
// it: mode ('plasma'|'mirrors'|'cymer'|'drift') · badge · label
export const TinPlasma: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'plasma';
  const y = bob(f, 3, 70);
  const pop = Math.min(1.12, overshoot(f, t0));
  const fill = prog(f, t0 + 8, 10);

  if (mode === 'drift') {
    const angle = Math.sin((f - t0) / 16) * 28;
    return (
      <g>
        <ellipse {...groundShadowProps(190, 12)} fill={INK} />
        <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
          <rect x={-160 + 8} y={-260 + 8} width={320} height={260} fill={INK} opacity={0.28} />
          <rect x={-160} y={-260} width={320} height={260} fill={KC.cream} stroke={INK} strokeWidth={W} />
          <path d="M -110 -80 A 110 110 0 0 1 110 -80" fill="none" stroke={INK} strokeWidth={6} {...drawOn(f, t0, 16)} />
          <line x1={0} y1={-80} x2={0} y2={-196} stroke={KC.ash} strokeWidth={4} strokeDasharray="6 6" />
          <g transform={`translate(0 -80) rotate(${angle})`}>
            <line x1={0} y1={0} x2={0} y2={-110} stroke={KC.crimson} strokeWidth={8} strokeLinecap="round" />
            <circle cx={0} cy={0} r={14} fill={INK} />
          </g>
          <text x={0} y={-28} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={22} fill={KC.crimsonDeep}>MIRROR DRIFT · NM</text>
        </g>
        {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 12, 8)} />}
      </g>
    );
  }

  return (
    <g>
      <ellipse {...groundShadowProps(230, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* vacuum chamber housing */}
        <rect x={-210 + 10} y={-320 + 10} width={420} height={320} rx={16} fill={INK} opacity={0.28} />
        <rect x={-210} y={-320} width={420} height={320} rx={16} fill={KC.black} stroke={fg} strokeWidth={W} opacity={fill} />
        <path d="M -210 -320 L 210 -320 L 210 0 L -210 0 Z" fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />

        {mode === 'cymer' ? (
          <g>
            <rect x={-165} y={-270} width={330} height={210} fill={KC.black3} stroke={KC.crimson} strokeWidth={5} />
            <text x={0} y={-224} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={3} fill={KC.cream}>CYMER · SAN DIEGO</text>
            <circle cx={0} cy={-136} r={34 + Math.sin(f / 4) * 6} fill={KC.crimson} opacity={0.85} />
            <circle cx={0} cy={-136} r={16} fill={KC.cream} />
            <line x1={-130} y1={-136} x2={-44} y2={-136} stroke={KC.crimson} strokeWidth={7} strokeDasharray="10 6" />
            <line x1={44} y1={-136} x2={130} y2={-136} stroke={KC.crimson} strokeWidth={7} strokeDasharray="10 6" />
            <text x={0} y={-74} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={18} fill={KC.cream3}>US-ORIGIN PLASMA SOURCE</text>
          </g>
        ) : mode === 'mirrors' ? (
          <g>
            {/* curved Carl Zeiss mirrors + bounced 13.5nm ray */}
            <path d="M -140 -250 Q -95 -285 -50 -250" fill="none" stroke={KC.cream} strokeWidth={12} strokeLinecap="round" />
            <path d="M 50 -190 Q 95 -155 140 -190" fill="none" stroke={KC.cream} strokeWidth={12} strokeLinecap="round" />
            <path d="M -95 -110 L -95 -264 L 95 -174 L 0 -30" fill="none" stroke={KC.crimson} strokeWidth={7} strokeLinecap="round" {...drawOn(f, t0 + 8, 20)} />
            <circle cx={0} cy={-30} r={10 + Math.sin(f / 4) * 3} fill={KC.cream} />
            <text x={0} y={-290} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={19} fill={KC.cream3}>CARL ZEISS · CURVED MIRRORS</text>
          </g>
        ) : (
          <g>
            {/* top droplet nozzle */}
            <rect x={-26} y={-320} width={52} height={44} fill={KC.ash} stroke={INK} strokeWidth={4} />
            {/* falling tin droplets */}
            {[0, 1, 2, 3, 4].map((k) => {
              const u = (((f - t0) / 28 + k / 5) % 1 + 1) % 1;
              return <circle key={k} cx={0} cy={-264 + u * 220} r={6} fill={KC.cream} opacity={1 - u * 0.6} />;
            })}
            {/* dual laser pulses */}
            <line x1={-200} y1={-165} x2={-16} y2={-165} stroke={KC.crimson} strokeWidth={6} opacity={0.45 + 0.55 * Math.abs(Math.sin(f / 4))} />
            <line x1={200} y1={-165} x2={16} y2={-165} stroke={KC.crimson} strokeWidth={6} opacity={0.45 + 0.55 * Math.abs(Math.sin(f / 4))} />
            {/* 13.5nm plasma burst */}
            <circle cx={0} cy={-165} r={44 + Math.sin(f / 3) * 8} fill={KC.crimson} opacity={0.35} />
            <circle cx={0} cy={-165} r={22 + Math.sin(f / 3) * 4} fill={KC.cream} />
            <text x={0} y={-40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={KC.cream}>
              {it.badge ?? '50,000 DROPLETS/SEC · 13.5 NM'}
            </text>
          </g>
        )}
      </g>
      {it.label && <Label text={it.label} y={40} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const tinPlasmaEvents: CustomProp['events'] = (t) => [
  {t, kind: 'whoosh', db: -20, v: 2},
  {t: t + 0.3, kind: 'ping', db: -16, f: 1175},
  {t: t + 0.6, kind: 'tick', db: -20, f: 1318},
];
