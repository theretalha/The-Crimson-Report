import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, clamp01, fmtInt, ioc, lerp, rnd, soft, win} from './simkit';
import {ASH, CREAM, INK, Plate, RED, WIN, Window} from '../../ep005/sim/simUi';

// EP 006, lines 105-107: Berkshire vs the S&P 500, 1965-2024, on a log scale. The crimson Berkshire line races across 59 years while the
// counter climbs to +5,502,284%; the cream dashed S&P 500 line follows to +39,054% and the gap between the end points is bracketed;
// then the chart shrinks left and two dials count up the annual rates (19.9% vs 10.4%). Pure function of absolute episode time.
const T105 = L(105), T106 = L(106), T107 = L(107), T108 = L(108);
export const GROWTH_FROM = T105, GROWTH_TO = T108;

const MULT_B = 1 + 5502284 / 100;   // 55,023.84x
const MULT_S = 1 + 39054 / 100;     // 391.54x
const LB = Math.log10(MULT_B), LS = Math.log10(MULT_S);
const N = 60;                       // 1965..2024
const PX0 = 250, PX1 = 1560, BASE = 900, DEC = 112; // plot box: five decades above the baseline
const yOf = (lg: number) => BASE - lg * DEC;
const xOf = (u: number) => PX0 + u * (PX1 - PX0);
const bump = (u: number, c: number, s: number, a: number) => -a * Math.exp(-((u - c) ** 2) / (2 * s * s));

// deterministic jagged-exponential curves that end exactly on the stated totals (the noise envelope is 0 at both ends)
const series = (end: number, amp: number, seed: number, dips: [number, number, number][]) =>
  Array.from({length: N}, (_, i) => {
    const u = i / (N - 1);
    const env = Math.sin(Math.PI * u);
    const n = (rnd(i * 3.7 + seed) - 0.5) * 2 * amp + 0.4 * amp * Math.sin(u * 23 + seed);
    return end * u + env * n + dips.reduce((s, d) => s + bump(u, d[0], d[1], d[2]), 0) * Math.min(1, u * 8);
  });
const SB = series(LB, 0.13, 1, [[0.373, 0.014, 0.22], [0.59, 0.02, 0.2], [0.735, 0.018, 0.25]]);
const SS = series(LS, 0.05, 7, [[0.373, 0.012, 0.1], [0.62, 0.03, 0.16], [0.735, 0.02, 0.2]]);

const valueAt = (s: number[], p: number) => {
  const x = clamp01(p) * (N - 1), i = Math.min(N - 2, Math.floor(x)), u = x - i;
  return lerp(s[i], s[i + 1], u);
};
const pathUpTo = (s: number[], p: number) => {
  const x = clamp01(p) * (N - 1), i = Math.min(N - 2, Math.floor(x));
  let d = '';
  for (let k = 0; k <= i; k++) d += `${k ? 'L' : 'M'}${xOf(k / (N - 1)).toFixed(1)} ${yOf(s[k]).toFixed(1)} `;
  d += `L${xOf(clamp01(p)).toFixed(1)} ${yOf(valueAt(s, p)).toFixed(1)}`;
  return d;
};
const pct = (lg: number, mult: number) => Math.min((mult - 1) * 100, (Math.pow(10, lg) - 1) * 100);

const Dial: React.FC<{cx: number; cy: number; v: number; max: number; color: string; label: string; o: number; s: number; T: number}> = ({cx, cy, v, max, color, label, o, s, T}) => {
  const r = 128, circ = Math.PI * 2 * r;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} opacity={o}>
      <circle r={r + 40} fill={INK} opacity={0.6} />
      <circle r={r} fill="none" stroke="#2A2B33" strokeWidth={30} />
      <circle r={r} fill="none" stroke={color} strokeWidth={30} strokeDasharray={`${circ * clamp01(v / max)} ${circ}`} transform="rotate(-90)" />
      <circle r={r - 28} fill="none" stroke={CREAM} strokeWidth={2} strokeDasharray="4 10" strokeDashoffset={T * 12} opacity={0.35} />
      <text y={26} textAnchor="middle" fontFamily={KF.display} fontSize={96} fill={color === RED ? CREAM : color}>{v.toFixed(1)}%</text>
      <text y={r + 76} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={CREAM}>{label}</text>
    </g>
  );
};

export const GrowthSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const stage = T < T106 ? 'BERKSHIRE' : T < T107 ? 'S&P 500' : 'ANNUAL RATE';
  const enter = win(T, T105 - 0.35, T105 + 0.25);
  // progress of the two races
  const pB = win(T, T105 + 0.25, T105 + 5.3, soft);
  const pS = win(T, T106 + 0.3, T106 + 3.7, soft);
  // shrink + slide to the left for the dials
  const sh = win(T, T107 - 0.15, T107 + 0.95, ioc);
  const k = lerp(1, 0.57, sh), ay = lerp(246, 400, sh);
  const drift = Math.sin(T * 0.7) * 4;
  const pulse = 1 + 0.18 * Math.sin(T * 7);

  const lbT = valueAt(SB, pB), lsT = valueAt(SS, pS);
  const cB = pct(lbT, MULT_B), cS = pct(lsT, MULT_S);
  const landB = win(T, T105 + 5.2, T105 + 5.7, back), landS = win(T, T106 + 3.6, T106 + 4.0, back);
  const tipB = {x: xOf(pB), y: yOf(lbT)}, tipS = {x: xOf(pS), y: yOf(lsT)};
  const racing = T < T106 ? pB : T < T107 ? pS : 1;
  const year = Math.round(1965 + 59 * racing);
  const tickX = xOf(racing);
  const yEndB = yOf(SB[N - 1]), yEndS = yOf(SS[N - 1]);
  const gapA = win(T, T106 + 3.7, T106 + 4.5, back);
  const dials = win(T, T107 + 0.1, T107 + 0.7, back);
  const vB = 19.9 * win(T, T107 + 0.5, T107 + 2.3, ioc), vS = 10.4 * win(T, T107 + 0.5, T107 + 2.3, ioc);

  return (
    <g>
      <Window id="growthwin" T={T} hud={`LIVE · ${stage}`} right="1965 – 2024 · TOTAL RETURN">
        {/* drifting dot grid so the shot is never still */}
        <g opacity={0.5 * enter}>
          {[0, 1, 2, 3, 4, 5].map((r) => <line key={r} x1={WIN.x + 40} x2={WIN.x + WIN.w - 40} y1={WIN.y + 90 + r * 128} y2={WIN.y + 90 + r * 128} stroke="#1E2029" strokeWidth={2} strokeDasharray="6 22" strokeDashoffset={-T * 14} />)}
        </g>
        <g opacity={enter} transform={`translate(80 ${ay + drift * sh}) scale(${k}) translate(-80 -246)`}>
          <g transform={`translate(0 ${drift})`}>
            {/* log grid: one line per decade */}
            {[0, 1, 2, 3, 4, 5].map((d) => (
              <g key={d}>
                <line x1={PX0} x2={PX1 + 20} y1={yOf(d)} y2={yOf(d)} stroke={ASH} strokeWidth={d === 0 ? 4 : 2} opacity={d === 0 ? 0.9 : 0.35} strokeDasharray={d === 0 ? undefined : '10 12'} strokeDashoffset={-T * 18} />
                <text x={PX0 - 16} y={yOf(d) + 8} textAnchor="end" fontFamily={KF.mono} fontWeight={700} fontSize={22} fill={ASH}>{['1×', '10×', '100×', '1,000×', '10,000×', '100,000×'][d]}</text>
              </g>
            ))}
            <line x1={PX0} x2={PX0} y1={yOf(5.05)} y2={BASE} stroke={CREAM} strokeWidth={4} />
            {[1965, 1975, 1985, 1995, 2005, 2015, 2024].map((y) => (
              <text key={y} x={xOf((y - 1965) / 59)} y={BASE + 36} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={20} fill={ASH}>{y}</text>
            ))}
            <text x={PX0 + 8} y={yOf(5.05) - 4} fontFamily={KF.mono} fontWeight={700} fontSize={16} letterSpacing={3} fill={ASH}>VALUE OF $1 INVESTED IN 1965</text>

            {/* S&P 500: cream dashed, over the same years and the same scale */}
            {pS > 0 && <path d={pathUpTo(SS, pS)} fill="none" stroke={CREAM} strokeWidth={7} strokeDasharray="18 12" strokeLinejoin="round" strokeLinecap="round" />}
            {/* Berkshire: crimson, thick */}
            {pB > 0 && <path d={`${pathUpTo(SB, pB)} L${tipB.x.toFixed(1)} ${BASE} L${PX0} ${BASE} Z`} fill={RED} opacity={0.13} />}
            {pB > 0 && <path d={pathUpTo(SB, pB)} fill="none" stroke={RED} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />}

            {/* glowing tips */}
            {pB > 0 && (
              <g transform={`translate(${tipB.x} ${tipB.y})`} opacity={T < T106 + 0.4 ? 1 : 0.85}>
                <circle r={34 * pulse} fill={RED} opacity={0.22} />
                <circle r={21 * pulse} fill={RED} opacity={0.45} />
                <circle r={11} fill={RED} stroke={CREAM} strokeWidth={4} />
              </g>
            )}
            {pS > 0 && (
              <g transform={`translate(${tipS.x} ${tipS.y})`}>
                <circle r={26 * pulse} fill={CREAM} opacity={0.2} />
                <circle r={10} fill={CREAM} stroke={INK} strokeWidth={4} />
              </g>
            )}

            {/* year ticker riding the axis */}
            {racing < 1 || T < T107 ? (
              <g transform={`translate(${tickX} ${BASE})`}>
                <line y1={-(BASE - 340)} y2={0} stroke={CREAM} strokeWidth={2} opacity={0.25} strokeDasharray="4 10" />
                <rect x={-52} y={8} width={104} height={44} fill={RED} stroke={INK} strokeWidth={4} />
                <text y={42} textAnchor="middle" fontFamily={KF.display} fontSize={36} fill={CREAM}>{year}</text>
              </g>
            ) : null}

            {/* the two counters (upper-left of the plot is empty: the lines start low) */}
            <g opacity={win(T, T105 + 0.2, T105 + 0.7)} transform={`translate(${PX0 + 40} 0)`}>
              <text y={392} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={5} fill={RED}>BERKSHIRE HATHAWAY</text>
              <g transform={`translate(0 490) scale(${1 + 0.06 * (1 - landB) * (landB > 0 ? 1 : 0)})`}>
                <text fontFamily={KF.display} fontSize={118} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">+{fmtInt(cB)}%</text>
              </g>
            </g>
            <g opacity={win(T, T106 + 0.2, T106 + 0.7)} transform={`translate(${PX0 + 40} 0)`}>
              <text y={548} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={5} fill={CREAM}>S&amp;P 500, WITH DIVIDENDS</text>
              <g transform={`translate(0 626) scale(${1 + 0.06 * (1 - landS) * (landS > 0 ? 1 : 0)})`}>
                <text fontFamily={KF.display} fontSize={80} fill={CREAM} stroke={INK} strokeWidth={5} paintOrder="stroke">+{fmtInt(cS)}%</text>
              </g>
            </g>

            {/* the gap between the end points */}
            <g opacity={gapA}>
              <path d={`M${PX1 + 40} ${yEndB} V${yEndS}`} stroke={YELLOW} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - gapA} />
              <path d={`M${PX1 + 26} ${yEndB} H${PX1 + 54} M${PX1 + 26} ${yEndS} H${PX1 + 54}`} stroke={YELLOW} strokeWidth={6} fill="none" strokeLinecap="round" />
              <text x={PX1 + 66} y={(yEndB + yEndS) / 2 + 6} fontFamily={KF.display} fontSize={56} fill={YELLOW} stroke={INK} strokeWidth={5} paintOrder="stroke">≈140×</text>
              <text x={PX1 + 66} y={(yEndB + yEndS) / 2 + 40} fontFamily={KF.mono} fontWeight={700} fontSize={17} letterSpacing={2} fill={CREAM}>LOG SCALE</text>
            </g>
          </g>
        </g>

        {/* annual-rate dials on the right */}
        {dials > 0 && (
          <g>
            <Dial cx={1285} cy={560} v={vB} max={25} color={RED} label="BERKSHIRE" o={dials} s={dials} T={T} />
            <Dial cx={1645} cy={560} v={vS} max={25} color={CREAM} label="S&P 500" o={dials} s={dials} T={T} />
            <text x={1465} y={330} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={6} fill={ASH} opacity={dials}>PER YEAR, 1965 – 2024</text>
            <Plate x={1175} y={880} title="ANNUAL RATE" sub="BERKSHIRE AFTER TAX · S&P PRE-TAX" w={580} o={win(T, T107 + 1.0, T107 + 1.5)} />
          </g>
        )}
      </Window>
    </g>
  );
};

const YELLOW = '#F2D03B';

export const growthSimEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'tick', db: -20}];
  const abs: Ev[] = [
    {t: T105 + 0.9, kind: 'tick', db: -21, f: 760},
    {t: T105 + 2.2, kind: 'tick', db: -20, f: 880},
    {t: T105 + 3.6, kind: 'tick', db: -19, f: 990},
    {t: T105 + 5.5, kind: 'impact', db: -13},       // Berkshire counter lands
    {t: T106 + 1.6, kind: 'tick', db: -21, f: 700},
    {t: T106 + 3.7, kind: 'tick', db: -18, f: 1175}, // S&P line lands
    {t: T107 + 0.15, kind: 'stamp', db: -13},        // 19.9% vs 10.4%
    {t: T107 + 2.2, kind: 'ping', db: -19, f: 1320},
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
