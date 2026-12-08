import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, clamp01, eo, fmtInt, ioc, lerp, soft, win} from './simkit';
import {ASH, CREAM, ICE, INK, Plate, RED, WIN, Window, YEL} from './simUi';

// EP 005, lines 74-82: the money. ASML's 2025 annual report -> EUR 32.7B net sales, nearly 30 % from China -> Installed Base
// Management (servicing + spare parts) EUR 8.19B = a quarter of sales -> JPMorgan's downside case: half of China's DUV servicing
// disappears and 2028 revenue lands about 10 % below forecast. Rings sweep, slices lift out, columns drop. All driven by the clock.
const T74 = L(74), T75 = L(75), T76 = L(76), T77 = L(77), T78 = L(78), T79 = L(79), T80 = L(80), T81 = L(81), T82 = L(82), T83 = L(83);
export const MONEY_FROM = T74, MONEY_TO = T83;

const TAU = Math.PI * 2;
const P = (cx: number, cy: number, r: number, a: number) => ({x: cx + Math.cos(a - Math.PI / 2) * r, y: cy + Math.sin(a - Math.PI / 2) * r});
/** ring segment from angle a0 to a1 (radians, 0 = 12 o'clock, clockwise) */
const seg = (cx: number, cy: number, R: number, r: number, a0: number, a1: number) => {
  if (a1 - a0 < 0.0005) return '';
  const big = a1 - a0 > Math.PI ? 1 : 0;
  const A = P(cx, cy, R, a0), B = P(cx, cy, R, a1), C = P(cx, cy, r, a1), D = P(cx, cy, r, a0);
  return `M ${A.x} ${A.y} A ${R} ${R} 0 ${big} 1 ${B.x} ${B.y} L ${C.x} ${C.y} A ${r} ${r} 0 ${big} 0 ${D.x} ${D.y} Z`;
};

export const MoneySim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const stage = T < T76 ? 'THE ANNUAL REPORT' : T < T79 ? 'INSTALLED BASE' : 'JPMORGAN DOWNSIDE CASE';
  const cx = 1130, cy = 612, R = 232, r = 150;

  // ---- stage 1: net sales ring + China slice
  const ring = win(T, T74 + 0.9, T75 + 2.6, ioc);
  const china = 0.29;                                   // "nearly thirty percent" (about EUR 9.5B of 32.7B)
  const lift = win(T, T75 + 3.6, T75 + 4.5, back);
  const chinaA0 = TAU * (1 - china), chinaA1 = TAU;
  const counter = 32.7 * win(T, T74 + 1.0, T75 + 2.2, ioc);
  // ---- stage 2: installed base inner ring
  const ib = win(T, T77 + 0.1, T78 + 2.4, ioc);
  const ibShare = 8.19 / 32.7;
  const out1 = 1 - win(T, T79 - 0.1, T79 + 0.5);
  const reportA = win(T, T74 - 0.2, T74 + 0.7, back) * (1 - win(T, T79 - 0.1, T79 + 0.5));
  // ---- stage 3: JPMorgan
  const s3 = win(T, T79 + 0.1, T79 + 0.8);
  const half = win(T, T80 + 1.0, T80 + 3.2, ioc);
  const drop = win(T, T81 + 0.3, T81 + 3.0, ioc);
  const h0 = 330;

  return (
    <g>
      <Window id="monwin" T={T} hud={`LIVE · ${stage}`} right="EUR · ASML ANNUAL REPORT 2025">
        {/* ---------------- report page */}
        {reportA > 0 && (
          <g opacity={reportA} transform={`translate(${lerp(-80, 0, eo(reportA))} 0)`}>
            <rect x={150 + 10} y={WIN.y + 100 + 12} width={470} height={560} fill={INK} opacity={0.4} />
            <rect x={150} y={WIN.y + 100} width={470} height={560} fill={KC.cream} stroke={INK} strokeWidth={6} />
            <rect x={150} y={WIN.y + 100} width={470} height={68} fill={INK} />
            <text x={176} y={WIN.y + 146} fontFamily={KF.head} fontWeight={700} fontSize={32} letterSpacing={4} fill={CREAM}>ASML · ANNUAL REPORT 2025</text>
            {Array.from({length: 9}).map((_, i) => <line key={i} x1={176} x2={594} y1={WIN.y + 214 + i * 36} y2={WIN.y + 214 + i * 36} stroke={INK} strokeWidth={3} opacity={0.22} />)}
            <rect x={170} y={WIN.y + 196} width={430} height={44} fill={YEL} opacity={0.9 * win(T, T75 + 0.2, T75 + 0.9)} />
            <text x={184} y={WIN.y + 228} fontFamily={KF.type} fontSize={26} fill={INK}>TOTAL NET SALES: EUR 32.7B</text>
            <rect x={170} y={WIN.y + 268} width={430} height={44} fill={YEL} opacity={0.9 * win(T, T75 + 3.2, T75 + 3.9)} />
            <text x={184} y={WIN.y + 300} fontFamily={KF.type} fontSize={26} fill={INK}>CHINA SHARE: ~30%</text>
            <rect x={170} y={WIN.y + 412} width={430} height={44} fill={YEL} opacity={0.95 * win(T, T76 + 0.2, T76 + 0.9)} />
            <text x={184} y={WIN.y + 444} fontFamily={KF.type} fontSize={26} fill={INK}>INSTALLED BASE MANAGEMENT</text>
            <rect x={170} y={WIN.y + 464} width={430} height={44} fill={YEL} opacity={0.95 * win(T, T78 + 0.1, T78 + 0.8)} />
            <text x={184} y={WIN.y + 496} fontFamily={KF.type} fontSize={26} fill={INK}>FY2025: EUR 8.19 BILLION</text>
          </g>
        )}

        {/* ---------------- donut */}
        {out1 > 0 && (
          <g opacity={out1}>
            <circle cx={cx} cy={cy} r={R + 18} fill={INK} opacity={0.55} />
            <path d={seg(cx, cy, R, r, 0, TAU * ring * (1 - china))} fill="#E8E4DA" stroke={INK} strokeWidth={4} />
            {/* China slice lifts out along its bisector */}
            {(() => {
              const mid = (chinaA0 + chinaA1) / 2, dx = Math.sin(mid) * 34 * lift, dy = -Math.cos(mid) * 34 * lift;
              const a1 = chinaA0 + (chinaA1 - chinaA0) * clamp01(ring * 1.0 > 1 - china ? 1 : 0) * 1;
              const shown = ring >= 1 - china ? chinaA0 + (chinaA1 - chinaA0) * clamp01((ring - (1 - china)) / china) : chinaA0;
              return <path d={seg(cx, cy, R, r, chinaA0, Math.max(chinaA0, shown))} transform={`translate(${dx} ${dy})`} fill={RED} stroke={INK} strokeWidth={4} data-a={a1} />;
            })()}
            <text x={cx} y={cy - (ib > 0.05 ? 0 : 6)} textAnchor="middle" fontFamily={KF.display} fontSize={ib > 0.05 ? 66 : 104} fill={CREAM}>€{counter.toFixed(1)}B</text>
            <text x={cx} y={cy + (ib > 0.05 ? 30 : 44)} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={ib > 0.05 ? 17 : 26} letterSpacing={ib > 0.05 ? 3 : 5} fill={ASH}>TOTAL NET SALES</text>
            {/* China callout */}
            {lift > 0 && (() => {
              const mid = (chinaA0 + chinaA1) / 2, p = P(cx, cy, R + 40, mid);
              return (
                <g opacity={lift}>
                  <line x1={p.x} y1={p.y} x2={p.x + 70} y2={p.y - 70} stroke={CREAM} strokeWidth={3} />
                  <Plate x={p.x + 70} y={p.y - 126} title="NEARLY 30% · CHINA" sub="~EUR 9.5B OF SALES" red />
                </g>
              );
            })()}
            {/* installed base: inner ring segment, a quarter of sales */}
            {ib > 0 && (
              <g>
                <path d={seg(cx, cy, r - 6, r - 62, 0, TAU * ibShare * ib)} fill={YEL} stroke={INK} strokeWidth={4} />
                <path d={seg(cx, cy, r - 6, r - 62, TAU * ibShare * ib, TAU * ib)} fill="#2A2B33" opacity={0.7} />
                {(() => {
                  const p = P(cx, cy, r - 34, TAU * ibShare * ib * 0.5);
                  return <g><line x1={p.x} y1={p.y} x2={cx + 330} y2={cy - 40} stroke={YEL} strokeWidth={3} /><circle cx={p.x} cy={p.y} r={8} fill={YEL} stroke={INK} strokeWidth={3} /></g>;
                })()}
              </g>
            )}
            {ib > 0.2 && (
              <g transform={`translate(${cx + 330} ${cy - 120})`} opacity={win(T, T77 + 0.2, T77 + 0.8)}>
                <rect width={400} height={230} fill={INK} opacity={0.78} stroke={YEL} strokeWidth={3} />
                <text x={20} y={44} fontFamily={KF.head} fontWeight={700} fontSize={25} letterSpacing={2} fill={YEL}>INSTALLED BASE MGMT</text>
                <text x={20} y={90} fontFamily={KF.mono} fontWeight={700} fontSize={18} fill={CREAM}>SERVICING + SPARE PARTS</text>
                <text x={20} y={190} fontFamily={KF.display} fontSize={110} fill={YEL}>€{(8.19 * ib).toFixed(2)}B</text>
              </g>
            )}
          </g>
        )}

        {/* ---------------- JPMorgan downside case */}
        {s3 > 0 && (
          <g opacity={s3}>
            {/* China DUV servicing: half disappears */}
            <g transform={`translate(430 ${WIN.y + 420})`}>
              <circle r={150} fill={INK} opacity={0.6} />
              <circle r={128} fill={RED} stroke={INK} strokeWidth={5} />
              <path d={seg(0, 0, 128, 0, 0, TAU * 0.5 * half)} fill="#2A2B33" />
              <path d={`M 0 -128 A 128 128 0 0 1 0 128 Z`} fill="#2A2B33" opacity={half * 0.9} stroke={INK} strokeWidth={0} />
              <text y={-176} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={4} fill={CREAM}>CHINA DUV SERVICING</text>
              <text y={228} textAnchor="middle" fontFamily={KF.display} fontSize={96} fill={RED} opacity={win(T, T80 + 2.0, T80 + 2.8, back)}>−50%</text>
            </g>
            {/* 2028 revenue columns */}
            <g transform={`translate(1090 ${WIN.y + 640})`}>
              <line x1={-100} x2={720} y1={0} y2={0} stroke={CREAM} strokeWidth={5} />
              {(() => {
                const a = win(T, T81 - 0.2, T81 + 0.8, back), hh = h0 * a;
                const cut = h0 * 0.1 * drop;
                return (
                  <g>
                    <rect x={0} y={-hh} width={250} height={hh} fill="#E8E4DA" stroke={INK} strokeWidth={5} />
                    <text x={125} y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={CREAM}>2028 FORECAST</text>
                    <rect x={330} y={-hh + cut} width={250} height={hh - cut} fill="#E8E4DA" stroke={INK} strokeWidth={5} />
                    <rect x={330} y={-hh} width={250} height={cut} fill={RED} stroke={INK} strokeWidth={4} opacity={0.0 + clamp01(drop * 3) * 0.95} transform={`translate(${drop * 36} ${-drop * 30})`} />
                    <line x1={-10} x2={590} y1={-hh} y2={-hh} stroke={YEL} strokeWidth={3} strokeDasharray="14 10" opacity={a} />
                    <text x={455} y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={CREAM}>DOWNSIDE CASE</text>
                    <text x={455} y={-hh - 24} textAnchor="middle" fontFamily={KF.display} fontSize={110} fill={RED} opacity={win(T, T81 + 1.6, T81 + 2.4, back)}>−10%</text>
                  </g>
                );
              })()}
            </g>
            <Plate x={WIN.x + WIN.w - 520} y={WIN.y + 96} title="ONE BANK ESTIMATE" sub="JPMORGAN · MATCH ACT DOWNSIDE CASE" o={win(T, T79 + 0.3, T79 + 0.9)} red />
          </g>
        )}
      </Window>
    </g>
  );
};

export const moneyEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'paper', db: -20}];
  const abs: Ev[] = [
    {t: T75 + 3.7, kind: 'slam', db: -14},          // the China slice lifts out
    {t: T80 + 2.2, kind: 'stamp', db: -12},         // -50%
    {t: T81 + 1.7, kind: 'slam', db: -13},          // -10%
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
