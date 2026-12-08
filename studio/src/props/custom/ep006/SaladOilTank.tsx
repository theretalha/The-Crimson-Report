import React from 'react';
import {C as KC} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// A tank farm: a row of cylindrical storage tanks with ladders. mode 'reveal': a cutaway opens on the front tank,
// showing mostly seawater with only a thin oil film on top. Ground at y=0.
// it: mode ('tanks'|'reveal') · revealAt (s, 0.8) · n (back tanks, 4) · label · stamp · stampAt (s, 1.6)
const Tank: React.FC<{x: number; w: number; h: number; f: number; a: number; fill: string}> = ({x, w, h, f, a, fill}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-w / 2 + 8} y={-h + 8} width={w} height={h} fill={INK} opacity={0.3} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={fill} stroke={INK} strokeWidth={W} {...drawOn(f, a, 16)} />
    <ellipse cx={0} cy={-h} rx={w / 2} ry={w * 0.12} fill={KC.cream3} stroke={INK} strokeWidth={W} />
    {[0.33, 0.66].map((k) => <line key={k} x1={-w / 2} y1={-h * k} x2={w / 2} y2={-h * k} stroke={INK} strokeWidth={2.5} opacity={0.5} />)}
    <g transform={`translate(${w / 2 - 22} 0)`}>
      <line x1={0} y1={0} x2={0} y2={-h} stroke={INK} strokeWidth={3} />
      <line x1={14} y1={0} x2={14} y2={-h} stroke={INK} strokeWidth={3} />
      {Array.from({length: Math.floor(h / 22)}).map((_, i) => <line key={i} x1={0} y1={-11 - i * 22} x2={14} y2={-11 - i * 22} stroke={INK} strokeWidth={2.5} />)}
    </g>
  </g>
);

export const SaladOilTank: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const n: number = Math.max(2, Math.min(5, it.n ?? 4));
  const reveal = it.mode === 'reveal';
  const ra = t0 + sec(it.revealAt ?? 0.8);
  const open = reveal ? Math.min(1.06, overshoot(f, ra)) : 0;
  const FW = 220, FH = 300;
  const wave = (f - t0) / 8;
  const cx = -FW / 2 + 30, cw = FW - 80, top = -FH + 40, ch = FH - 70;
  const oilH = 12;
  return (
    <g>
      <ellipse {...groundShadowProps(300, 13)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -40 + bob(f, 1.5, 90)})`} opacity={prog(f, t0, 4)}>
        {Array.from({length: n}).map((_, i) => (
          <Tank key={i} x={-270 + (i * 540) / (n - 1)} w={130} h={210} f={f} a={t0 + i * 3} fill={KC.cream2} />
        ))}
        <Tank x={0} w={FW} h={FH} f={f} a={t0 + 4} fill={KC.cream} />
        {reveal && open > 0 && (
          <g>
            <rect x={cx} y={top} width={cw} height={ch} fill={KC.black3} stroke={INK} strokeWidth={W} />
            <g opacity={Math.min(1, open)}>
              <rect x={cx} y={top + oilH + 4} width={cw} height={ch - oilH - 4} fill={KC.cream3} />
              {[0, 1, 2, 3, 4].map((r) => (
                <path key={r} d={`M${cx + 6} ${top + 50 + r * 38} ${Array.from({length: 6}).map((_, k) => `Q${cx + 6 + k * 22 + 11} ${top + 50 + r * 38 + Math.sin(wave + k + r) * 6} ${cx + 6 + (k + 1) * 22} ${top + 50 + r * 38}`).join(' ')}`}
                  fill="none" stroke={KC.ash} strokeWidth={3} />
              ))}
              <rect x={cx} y={top + 2} width={cw} height={oilH} fill={KC.crimson} />
            </g>
            {/* hatch door swinging open to the left */}
            <g transform={`translate(${cx} ${top}) scale(${Math.max(0.04, 1 - open)} 1)`}>
              <rect x={0} y={0} width={cw} height={ch} fill={KC.cream2} stroke={INK} strokeWidth={W} />
            </g>
            <g opacity={prog(f, ra + 10, 8)}>
              <line x1={cx + cw} y1={top + 8} x2={cx + cw + 70} y2={top - 30} stroke={INK} strokeWidth={3} />
              <Label text="OIL" x={cx + cw + 110} y={top - 34} red size={20} />
              <line x1={cx + cw} y1={top + 130} x2={cx + cw + 70} y2={top + 130} stroke={INK} strokeWidth={3} />
              <Label text="SEAWATER" x={cx + cw + 150} y={top + 130} size={20} />
            </g>
          </g>
        )}
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.6)} text={it.stamp} y={-380} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const saladOilTankEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'impact', db: -18},
  ...(it?.mode === 'reveal' ? [{t: t + (it.revealAt ?? 0.8), kind: 'shutter', db: -16}, {t: t + (it.revealAt ?? 0.8) + 0.4, kind: 'marker', db: -20}] : []),
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.6), kind: 'stamp', db: -10}] : []),
];
