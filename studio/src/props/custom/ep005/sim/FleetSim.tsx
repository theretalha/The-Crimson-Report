import React from 'react';
import {staticFile} from 'remotion';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, camAt, clamp01, eo, ioc, lerp, rnd, soft, sw, win, type CamKey} from './simkit';
import {ASH, CREAM, ICE, INK, Plate, RED, WC, WIN, Window, YEL} from './simUi';

// EP 005, lines 44-55: the installed base in China. Hundreds of DUV scanners arrive before licensing tightens -> shipments slow, the
// lines keep running -> inside one bay: bolted to the floor, not a toaster, mirrors drift, laser parts burn, water stage needs updates
// from ASML's field engineers over a supply line -> the line is cut -> defects climb -> the fleet goes dark -> the MATCH Act cuts the wire.
const T44 = L(44), T45 = L(45), T46 = L(46), T47 = L(47), T48 = L(48), T49 = L(49), T50 = L(50), T51 = L(51), T52 = L(52), T53 = L(53), T54 = L(54), T55 = L(55), T56 = L(56);
export const FLEET_FROM = T44, FLEET_TO = T56;

// ---------------------------------------------------------------- fleet grid (screen space)
const COLS = 9, ROWS = 5, N = COLS * ROWS, CELL = 112;
const GX = 790, GY = WIN.y + 118;
const cellC = (i: number) => ({x: GX + (i % COLS) * CELL + CELL / 2, y: GY + Math.floor(i / COLS) * CELL + CELL / 2});
const ORDER = Array.from({length: N}, (_, i) => i).sort((a, b) => rnd(a * 7 + 3) - rnd(b * 7 + 3));
const RANK = Object.fromEntries(ORDER.map((c, r) => [c, r])) as Record<number, number>;
const arriveT = (i: number) => T44 + 0.4 + 4.7 * Math.pow(RANK[i] / N, 0.85);
const ZOOM_CELL = 22;
const SRC = {x: 330, y: WIN.y + 300};

const Scanner: React.FC<{x: number; y: number; s?: number; on?: number; o?: number; T: number; seed: number}> = ({x, y, s = 1, on = 1, o = 1, T, seed}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-42 + 4} y={-46 + 5} width={84} height={92} fill={INK} opacity={0.35} />
    <rect x={-42} y={-46} width={84} height={92} fill={on > 0.5 ? KC.cream2 : '#34353D'} stroke={INK} strokeWidth={4} />
    <rect x={-42} y={-46} width={84} height={20} fill={on > 0.5 ? RED : '#4A2226'} stroke={INK} strokeWidth={4} />
    <rect x={-26} y={-18} width={52} height={40} fill={on > 0.5 ? KC.black3 : '#17181C'} stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={2} r={9 * (on > 0.5 ? 0.7 + 0.3 * Math.sin(T * 5 + seed) : 0.3)} fill={on > 0.5 ? RED : ASH} opacity={on > 0.5 ? 0.9 : 0.4} />
    <circle cx={-26} cy={34} r={4} fill={on > 0.5 ? '#79D68B' : '#555'} />
  </g>
);

const Crate: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-17} y={-14} width={34} height={28} fill="#C79A5B" stroke={INK} strokeWidth={3} />
    <path d="M -17 -14 L 17 14 M 17 -14 L -17 14" stroke={INK} strokeWidth={2} opacity={0.6} />
  </g>
);

// ---------------------------------------------------------------- bay world (a single scanner, side cutaway)
const BAY_CAM: CamKey[] = [
  {t: T48 - 0.2, x: 0, y: 20, z: 0.9},
  {t: T49 + 0.9, x: 90, y: 20, z: 0.8},
  {t: T50 - 0.2, x: 90, y: 20, z: 0.8},
  {t: T50 + 0.7, x: 70, y: -140, z: 2.0},
  {t: T51 - 0.1, x: 70, y: -140, z: 2.0},
  {t: T51 + 0.8, x: -250, y: -110, z: 2.3},
  {t: T52 - 0.1, x: -250, y: -110, z: 2.3},
  {t: T52 + 0.9, x: 20, y: 110, z: 1.7},
  {t: T52 + 3.2, x: 20, y: 110, z: 1.7},
  {t: T52 + 4.4, x: -450, y: 80, z: 0.62},
  {t: T54, x: -450, y: 80, z: 0.62},
  {t: T54 + 0.6, x: -450, y: 80, z: 0.58},
];
const BEAM = [{x: -170, y: -110}, {x: -20, y: -175}, {x: 200, y: -105}, {x: 60, y: 118}];
const NODE = {x: -1380, y: 150};
const LINE = [NODE, {x: -1100, y: 150}, {x: -380, y: 150}];

const Bay: React.FC<{T: number; z: number}> = ({T, z}) => {
  const s = (px: number) => sw(px, z);
  const drift = win(T, T50 + 0.1, T51 - 0.2, soft) * 46;
  const consume = 1 - 0.85 * win(T, T51 + 0.3, T52 - 0.2, ioc) - 0.15 * win(T, T52, T53 + 1, ioc);
  const bolt = win(T, T48 + 0.6, T48 + 1.4, back);
  const cut = win(T, T53 + 0.35, T53 + 0.6);
  const cutPt = {x: -760, y: 150};
  const flick = 0.75 + 0.25 * Math.sin(T * 37) * Math.sin(T * 21);
  // beam with drifting target
  const tgt = {x: 60, y: 118};
  const hit = {x: tgt.x + drift, y: tgt.y};
  const bPts = [BEAM[0], BEAM[1], {x: BEAM[2].x + drift * 0.35, y: BEAM[2].y}, hit];
  const bd = bPts.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ');
  const packets = Array.from({length: 4}).map((_, k) => {
    const t0 = T52 + 2.0 + k * 0.8;
    const u = clamp01((T - t0) / 2.0);
    return {k, u, on: T >= t0 && (cut < 0.5 || u < 0.78) && u < 1 && T < T53 + 0.7};
  });
  const lineLen = (LINE[2].x - LINE[0].x);
  const sparks = cut > 0 ? Array.from({length: 10}).map((_, i) => ({a: rnd(i) * Math.PI * 2, d: 20 + rnd(i + 5) * 90 * clamp01((T - T53 - 0.35) / 0.5)})) : [];
  return (
    <g>
      {/* floor */}
      <line x1={-1700} y1={300} x2={1000} y2={300} stroke={CREAM} strokeWidth={s(4)} />
      {Array.from({length: 40}).map((_, i) => <line key={i} x1={-1700 + i * 70} y1={300} x2={-1740 + i * 70} y2={340} stroke={CREAM} strokeWidth={s(2)} opacity={0.18} />)}
      {/* supply line from Veldhoven */}
      {win(T, T52 + 1.0, T52 + 1.8) > 0 && <g opacity={win(T, T52 + 1.0, T52 + 1.8)}>
        <path d={`M ${LINE[0].x} ${LINE[0].y} L ${LINE[1].x} ${LINE[1].y} L ${LINE[2].x} ${LINE[2].y}`} fill="none" stroke={cut > 0.5 ? ASH : ICE} strokeWidth={s(6)} strokeLinecap="round" strokeDasharray={`${s(22)} ${s(12)}`} opacity={cut > 0.5 ? 0.35 : 1} />
        <rect x={NODE.x - 200} y={NODE.y - 120} width={400} height={240} fill={INK} stroke={CREAM} strokeWidth={s(4)} />
        <image href={staticFile('assets/ep005/flags/flag-netherlands.svg')} x={NODE.x - 170} y={NODE.y - 96} width={110} height={74} />
        <text x={NODE.x - 40} y={NODE.y - 48} fontFamily={KF.head} fontWeight={700} fontSize={44} letterSpacing={4} fill={CREAM}>ASML</text>
        <text x={NODE.x - 170} y={NODE.y + 12} fontFamily={KF.head} fontWeight={700} fontSize={36} letterSpacing={3} fill={CREAM}>FIELD ENGINEERS</text>
        <text x={NODE.x - 170} y={NODE.y + 58} fontFamily={KF.mono} fontWeight={700} fontSize={26} fill={YEL}>VELDHOVEN</text>
        {packets.map((p) => p.on && (
          <g key={p.k} transform={`translate(${lerp(LINE[0].x + 200, LINE[2].x, p.u)} ${LINE[0].y})`}>
            <rect x={-92} y={-30} width={184} height={60} fill={p.k % 2 ? YEL : ICE} stroke={INK} strokeWidth={s(3)} />
            <text y={11} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={2} fill={INK}>{p.k % 2 ? 'SOFTWARE' : 'CALIBRATION'}</text>
          </g>
        ))}
        {cut > 0 && (
          <g transform={`translate(${cutPt.x} ${cutPt.y})`}>
            <path d="M -34 -34 L 34 34 M 34 -34 L -34 34" stroke={RED} strokeWidth={s(10)} strokeLinecap="round" />
            {sparks.map((p, i) => <rect key={i} x={Math.cos(p.a) * p.d - 5} y={Math.sin(p.a) * p.d - 5} width={10} height={10} fill="#FFB48A" opacity={1 - clamp01((T - T53 - 0.35) / 0.9)} />)}
          </g>
        )}
      </g>}
      {/* cabinet */}
      <rect x={-380 + 10} y={-280 + 12} width={760} height={580} fill={INK} opacity={0.35} />
      <rect x={-380} y={-280} width={760} height={580} fill={KC.cream2} stroke={INK} strokeWidth={s(5)} />
      <rect x={-380} y={-280} width={760} height={56} fill={KC.black3} stroke={INK} strokeWidth={s(5)} />
      <text x={-352} y={-238} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={CREAM}>DUV SCANNER</text>
      <rect x={-340} y={-200} width={680} height={440} fill="#15161C" stroke={INK} strokeWidth={s(4)} />
      {/* laser chamber */}
      <g>
        <rect x={-330} y={-180} width={170} height={140} fill="#1E1F27" stroke={CREAM} strokeWidth={s(3)} />
        <text x={-245} y={-146} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={CREAM}>LASER</text>
        <rect x={-310} y={-120} width={130} height={26} fill="#2A2B33" stroke={CREAM} strokeWidth={s(2)} />
        <rect x={-310} y={-120} width={130 * consume} height={26} fill={consume < 0.3 ? RED : '#79D68B'} />
        <text x={-245} y={-62} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={14} fill={CREAM}>CHAMBER PARTS</text>
        {win(T, T51 + 0.4, T52) > 0 && Array.from({length: 7}).map((_, i) => {
          const age = ((T * 2.6 + i / 7) % 1);
          return <rect key={i} x={-245 + (rnd(i + 2) - 0.5) * 120 + age * 30 * (rnd(i) - 0.5)} y={-100 - age * 60} width={7} height={7} fill="#FFB48A" opacity={1 - age} />;
        })}
      </g>
      {/* mirrors */}
      {[{x: -20, y: -175, a: -8}, {x: 200, y: -105, a: 30 + drift * 0.55}].map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.a})`}>
          <path d="M -60 6 Q 0 -22 60 6" fill="none" stroke={INK} strokeWidth={s(18)} strokeLinecap="round" />
          <path d="M -60 6 Q 0 -22 60 6" fill="none" stroke={CREAM} strokeWidth={s(9)} strokeLinecap="round" />
        </g>
      ))}
      {/* beam */}
      <path d={bd} fill="none" stroke={RED} strokeWidth={s(2.6)} opacity={0.75} />
      <path d={bd} fill="none" stroke="#FFE9CF" strokeWidth={s(4)} strokeLinecap="round" strokeDasharray="60 220" strokeDashoffset={-((T * 700) % 280)} opacity={flick} />
      {/* wafer stage + water lens + target */}
      <rect x={-220} y={150} width={520} height={62} fill="#23242B" stroke={CREAM} strokeWidth={s(3)} />
      <rect x={-130} y={134} width={330} height={16} fill={KC.cream3} stroke={INK} strokeWidth={s(3)} />
      <path d="M -26 60 L 150 60 L 126 118 L -2 118 Z" fill="#15161C" stroke={CREAM} strokeWidth={s(3)} />
      <path d="M -6 118 Q 62 140 130 118 L 134 134 L -10 134 Z" fill={ICE} opacity={0.5} />
      <g transform={`translate(${hit.x} ${hit.y + 8})`}>
        <circle r={10 + 5 * Math.sin(T * 8)} fill={RED} opacity={0.8} />
        <path d="M -30 0 H 30 M 0 -30 V 30" stroke={YEL} strokeWidth={s(2.5)} opacity={0.0} />
      </g>
      <g transform="translate(60 126)"><circle r={26} fill="none" stroke={YEL} strokeWidth={s(3)} strokeDasharray={`${s(8)} ${s(6)}`} opacity={win(T, T50, T50 + 0.5)} /></g>
      {/* floor bolts */}
      {[-330, 330].map((bx, i) => (
        <g key={i} transform={`translate(${bx} ${300 - 14 - (1 - bolt) * 60}) rotate(${(1 - bolt) * 180})`} opacity={win(T, T48 + 0.3, T48 + 0.7)}>
          <rect x={-34} y={0} width={68} height={14} fill={KC.cream3} stroke={INK} strokeWidth={s(3)} />
          <rect x={-18} y={-26} width={36} height={26} fill={ASH} stroke={INK} strokeWidth={s(3)} />
        </g>
      ))}
      {/* toaster that the scanner is not */}
      {(() => {
        const k = win(T, T49 + 0.4, T49 + 1.0, back) * (1 - win(T, T49 + 2.6, T49 + 3.1)), x = win(T, T49 + 1.5, T49 + 2.1);
        if (k <= 0) return null;
        return (
          <g transform={`translate(640 ${300 - 70}) scale(${k})`} opacity={1 - 0.0}>
            <rect x={-110} y={-60} width={220} height={120} rx={28} fill={KC.cream3} stroke={INK} strokeWidth={s(5)} />
            <rect x={-70} y={-62} width={64} height={12} fill={INK} /><rect x={6} y={-62} width={64} height={12} fill={INK} />
            <rect x={96} y={-8} width={34} height={14} fill={ASH} stroke={INK} strokeWidth={s(3)} />
            <path d="M -130 -80 L 130 80" stroke={RED} strokeWidth={s(14)} strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - x} />
            <text y={118} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={34} letterSpacing={4} fill={CREAM}>KITCHEN TOASTER</text>
          </g>
        );
      })()}
    </g>
  );
};

// ---------------------------------------------------------------- the simulation
export const FleetSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const bayCam = camAt(BAY_CAM, T);
  const z = bayCam.z;
  const sh = {x: 0, y: 0};
  const stage = T < T45 ? 'FLEET · ARRIVALS' : T < T46 ? 'SHIPMENTS SLOW' : T < T48 ? 'LINES STILL RUN' : T < T49 ? 'INSIDE ONE BAY' : T < T50 ? 'NOT A TOASTER' : T < T51 ? 'MIRROR DRIFT' : T < T52 ? 'LASER PARTS' : T < T53 ? 'WATER STAGE · UPDATES' : T < T54 ? 'SPARE PARTS CUT' : T < T55 ? 'FLEET GOING DARK' : 'THE WIRE';

  // grid visibility: arrivals -> run, zoom into one cell at T48, bay world, grid returns at T54
  const gridA = win(T, T44 - 0.3, T44 + 0.3) * (1 - win(T, T48 + 0.7, T48 + 1.3));
  const gridB = win(T, T54 - 0.2, T54 + 0.4) * (1 - win(T, T55 - 0.1, T55 + 0.4));
  const bayA = win(T, T48 + 0.5, T48 + 1.2) * (1 - win(T, T54 - 0.2, T54 + 0.4));
  const wireA = win(T, T55 - 0.1, T55 + 0.5);
  const zu = T < T50 ? win(T, T48 - 0.2, T48 + 1.1, ioc) : 0;
  const zoomK = lerp(1, 7.2, zu);
  const zc = cellC(ZOOM_CELL);
  const wct = {x: zc.x + (WC.x - zc.x) * zu, y: zc.y + (WC.y - zc.y) * zu};

  const darkAt = (i: number) => (T < T54 ? 0 : clamp01((T - (T54 + 0.6 + 2.8 * (RANK[i] / N))) / 0.2));
  const gate = win(T, T44 + 5.0, T44 + 5.6, back);
  const open = win(T, T45 - 0.1, T45 + 0.5);
  const outLevel = T < T54 ? 0.78 : lerp(0.78, 0.08, win(T, T54 + 1.2, T54 + 4.2, ioc));
  const nowOn = (i: number) => (T >= arriveT(i) + 0.45 ? 1 : 0);

  // defects (bay, after the cut)
  const defects = win(T, T53 + 0.5, T54 + 0.2, ioc);

  return (
    <g>
      <Window id="fleetwin" T={T} hud={`LIVE · ${stage}`} right={T < T48 ? 'CHINA · INSTALLED BASE' : 'INSTALLED BASE · INSIDE ONE BAY'}>
        {/* ---------------- fleet grid (arrivals, run, halt) */}
        {(gridA > 0 || gridB > 0) && (
          <g opacity={Math.max(gridA, gridB)} transform={`translate(${wct.x} ${wct.y}) scale(${zoomK}) translate(${-zc.x} ${-zc.y})`}>
            {/* source + inflow */}
            <g opacity={1 - win(T, T48 - 0.1, T48 + 0.3)}>
              <rect x={SRC.x - 190} y={SRC.y - 110} width={380} height={220} fill={INK} stroke={CREAM} strokeWidth={4} />
              <image href={staticFile('assets/ep005/flags/flag-netherlands.svg')} x={SRC.x - 160} y={SRC.y - 90} width={110} height={74} />
              <text x={SRC.x - 30} y={SRC.y - 40} fontFamily={KF.head} fontWeight={700} fontSize={42} letterSpacing={4} fill={CREAM}>ASML</text>
              <text x={SRC.x - 160} y={SRC.y + 22} fontFamily={KF.head} fontWeight={700} fontSize={32} letterSpacing={3} fill={CREAM}>DUV SCANNERS</text>
              <text x={SRC.x - 160} y={SRC.y + 66} fontFamily={KF.mono} fontWeight={700} fontSize={22} fill={YEL}>→ CHINA</text>
              <line x1={SRC.x + 190} y1={SRC.y} x2={GX - 20} y2={SRC.y} stroke={CREAM} strokeWidth={3} strokeDasharray="14 10" opacity={0.4} />
              {/* crates in flight */}
              {Array.from({length: N}).map((_, i) => {
                const a = arriveT(i), u = clamp01((T - (a - 0.6)) / 0.6);
                if (u <= 0 || u >= 1 || T > T45 + 0.2) return null;
                const c = cellC(i);
                const x = lerp(SRC.x + 190, c.x, u), y = lerp(SRC.y, c.y, eo(u)) - Math.sin(u * Math.PI) * 40;
                return <Crate key={i} x={x} y={y} rot={u * 18} />;
              })}
              {/* trickle after the gate */}
              {[0, 1, 2].map((k) => {
                const t0 = T45 + 0.3 + k * 1.2, u = clamp01((T - t0) / 1.0);
                if (u <= 0 || u >= 1) return null;
                return <Crate key={k} x={lerp(SRC.x + 190, GX - 40, u)} y={SRC.y} />;
              })}
            </g>
            {/* licensing gate */}
            {gate > 0 && (
              <g opacity={1 - win(T, T48 - 0.1, T48 + 0.3)}>
                <rect x={612} y={WIN.y + 70} width={34} height={(SRC.y - 70 - WIN.y - 70) * gate + (open > 0 ? 0 : 0) - open * 40} fill={RED} stroke={INK} strokeWidth={4} />
                <rect x={612} y={SRC.y + 70 + open * 40} width={34} height={(WIN.y + WIN.h - 60 - SRC.y - 70) * gate - open * 40} fill={RED} stroke={INK} strokeWidth={4} />
              </g>
            )}
            {gate > 0.6 && T < T46 && <Plate x={140} y={WIN.y + 70} title="LICENSING TIGHTENS" sub="DUTCH RULES · 2023 + 2024" o={gate} red />}
            {/* grid */}
            {Array.from({length: N}).map((_, i) => {
              const c = cellC(i), a = arriveT(i), pop = win(T, a - 0.05, a + 0.4, back);
              const on = (nowOn(i) > 0 && darkAt(i) < 0.5) ? 1 : 0;
              return <Scanner key={i} x={c.x} y={c.y} s={0.9 * pop} on={on} o={Math.min(1, pop * 3)} T={T} seed={i} />;
            })}
            <text x={GX} y={GY - 22} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={CREAM} opacity={win(T, T44 + 0.6, T44 + 1.2)}>CHINESE FABS · DUV IMMERSION SCANNERS</text>
            {/* output sparkline */}
            <g transform={`translate(${SRC.x - 190} ${WIN.y + WIN.h - 270})`} opacity={win(T, T46 - 0.1, T46 + 0.5) * (1 - win(T, T48 - 0.1, T48 + 0.3))}>
              <rect width={380} height={200} fill={INK} opacity={0.7} />
              <text x={14} y={34} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={CREAM}>WAFERS OUT</text>
              <path d={Array.from({length: 40}).map((_, k) => `${k ? 'L' : 'M'} ${20 + k * 8.9} ${170 - (T < T54 ? 0.78 : outLevel) * 110 - Math.sin(k * 0.9 + T * 3) * 6 - rnd(k) * 6}`).join(' ')} fill="none" stroke={outLevel > 0.5 ? '#79D68B' : RED} strokeWidth={5} />
            </g>
            {gridB > 0 && (
              <g transform={`translate(${SRC.x - 190} ${WIN.y + WIN.h - 270})`}>
                <rect width={380} height={200} fill={INK} opacity={0.7} />
                <text x={14} y={34} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={CREAM}>WAFERS OUT</text>
                <path d={Array.from({length: 40}).map((_, k) => `${k ? 'L' : 'M'} ${20 + k * 8.9} ${170 - outLevel * 110 - Math.sin(k * 0.9 + T * 3) * 4 * outLevel - rnd(k) * 5 * outLevel}`).join(' ')} fill="none" stroke={outLevel > 0.5 ? '#79D68B' : RED} strokeWidth={5} />
              </g>
            )}
          </g>
        )}
        {gridA > 0 && T >= T44 + 0.4 && T < T46 && (
          <g opacity={gridA}>
            <g transform={`translate(${SRC.x - 190} ${WIN.y + WIN.h - 270})`}>
              <rect width={380} height={200} fill={INK} opacity={0.7} />
              <text x={16} y={80} fontFamily={KF.display} fontSize={78} fill={CREAM}>HUNDREDS</text>
              <text x={16} y={132} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={YEL}>{T < T45 ? 'BOUGHT BEFORE 2023–24' : 'NEW SHIPMENTS ↓ SLOWED'}</text>
              <text x={16} y={176} fontFamily={KF.mono} fontWeight={700} fontSize={16} fill={ASH}>DUTCH LICENSING TIGHTENED</text>
            </g>
          </g>
        )}
        {T >= T46 && T < T48 && (() => {
          const k = win(T, T47 + 0.05, T47 + 0.6, back), a = win(T, T46 + 0.3, T46 + 0.9);
          return (
            <g>
              <Plate x={110} y={WIN.y + 70} title="DID THE BANS STOP THE LINES?" o={a} />
              {k > 0 && (
                <g transform={`translate(1020 ${WIN.y + 560}) rotate(-7) scale(${1 + (1 - k) * 0.8})`} opacity={k}>
                  <rect x={-330} y={-112} width={660} height={190} fill={INK} opacity={0.82} stroke={RED} strokeWidth={10} />
                  <text textAnchor="middle" fontFamily={KF.stamp} fontSize={118} letterSpacing={4} fill={RED}>NOT AT ALL</text>
                </g>
              )}
            </g>
          );
        })()}

        {/* ---------------- one bay (world) */}
        {bayA > 0 && (
          <g opacity={bayA} transform={`translate(${WC.x + bayCam.ox + sh.x} ${WC.y + bayCam.oy + sh.y}) scale(${z}) translate(${-bayCam.x} ${-bayCam.y})`}>
            <Bay T={T} z={z} />
          </g>
        )}
        {bayA > 0 && (() => {
          const w2 = (x: number, y: number) => ({x: WC.x + sh.x + (x - bayCam.x) * z, y: WC.y + sh.y + (y - bayCam.y) * z});
          const p = (a: number, b: number) => win(T, a, a + 0.5) * (1 - win(T, b, b + 0.4));
          const PX = WIN.x + WIN.w - 470, PY = WIN.y + 80;
          const tag = (key: string, a: number, b: number, anchor: {x: number; y: number}, title: string, sub: string, red = false, px = PX, py = PY) => {
            const o = p(a, b);
            if (o <= 0) return null;
            const ax = Math.max(WIN.x + 20, Math.min(WIN.x + WIN.w - 20, anchor.x)), ay = Math.max(WIN.y + 80, Math.min(WIN.y + WIN.h - 20, anchor.y));
            return (
              <g key={key} opacity={o}>
                <line x1={px} y1={py + 41} x2={ax} y2={ay} stroke={red ? RED : CREAM} strokeWidth={3} />
                <circle cx={ax} cy={ay} r={11} fill="none" stroke={red ? RED : CREAM} strokeWidth={4} />
                <Plate x={px} y={py} title={title} sub={sub} red={red} />
              </g>
            );
          };
          return (
            <g>
              {tag('bolt', T48 + 0.9, T49 + 0.3, w2(-330, 290), 'BOLTED TO THE FLOOR', 'HUNDREDS OF OLDER ASML SCANNERS', false, WIN.x + 60, WIN.y + 90)}
              {tag('toast', T49 + 0.5, T50 - 0.1, w2(640, 230), 'NOT SIMPLE TOASTERS', 'ONE MACHINE, MANY MOVING PARTS')}
              {tag('mirror', T50 + 0.5, T51 - 0.1, w2(200, -105), 'MIRRORS DRIFT', 'BEAM OFF TARGET · NANOMETERS', true)}
              {tag('laser', T51 + 0.5, T52 - 0.1, w2(-245, -110), 'LASER CHAMBER BURNS PARTS', 'CONSUMABLES RUN DOWN', true)}
              {tag('water', T52 + 0.6, T52 + 4.4, w2(60, 125), 'WATER STAGE', 'CALIBRATION + SOFTWARE UPDATES')}
              {T >= T53 && (
                <g transform={`translate(${WIN.x + 60} ${WIN.y + 110})`} opacity={win(T, T53 + 0.4, T53 + 1.0)}>
                  <rect x={-18} y={-26} width={400} height={400} fill={INK} opacity={0.78} />
                  <text x={0} y={20} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={CREAM}>WITHOUT SPARE PARTS</text>
                  {Array.from({length: 8}).map((_, r) => Array.from({length: 8}).map((__, c) => {
                    const bad = rnd(r * 13 + c * 5 + 2) < defects * 0.85;
                    return <rect key={r * 10 + c} x={c * 44} y={50 + r * 36} width={36} height={30} fill={bad ? RED : '#E8E4DA'} opacity={bad ? 1 : 0.85} />;
                  }))}
                  <text x={0} y={50 + 8 * 36 + 40} fontFamily={KF.display} fontSize={60} fill={RED}>DEFECTS ↑</text>
                </g>
              )}
            </g>
          );
        })()}

        {/* ---------------- the wire the MATCH Act cuts */}
        {wireA > 0 && (() => {
          const drop = win(T, T55 + 0.4, T55 + 1.2, back), snip = win(T, T55 + 1.2, T55 + 1.45), stamp = win(T, T55 + 1.6, T55 + 2.1, back);
          const y = WIN.y + 520;
          return (
            <g opacity={wireA}>
              <rect x={190} y={y - 120} width={400} height={240} fill={INK} stroke={CREAM} strokeWidth={4} />
              <image href={staticFile('assets/ep005/flags/flag-netherlands.svg')} x={220} y={y - 96} width={110} height={74} />
              <text x={346} y={y - 48} fontFamily={KF.head} fontWeight={700} fontSize={42} letterSpacing={4} fill={CREAM}>ASML</text>
              <text x={220} y={y + 22} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={3} fill={CREAM}>SERVICE + PARTS</text>
              <rect x={1330} y={y - 120} width={400} height={240} fill={INK} stroke={CREAM} strokeWidth={4} />
              <Scanner x={1530} y={y - 10} s={1.5} on={snip > 0.5 ? 0 : 1} T={T} seed={3} />
              <text x={1530} y={y + 98} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={CREAM}>CHINESE FAB</text>
              <path d={`M 590 ${y} L ${snip > 0.5 ? 940 : 1330} ${y}`} stroke={snip > 0.5 ? ASH : ICE} strokeWidth={8} strokeDasharray="26 14" strokeLinecap="round" />
              {snip > 0.5 && <path d={`M 1010 ${y} L 1330 ${y}`} stroke={ASH} strokeWidth={8} strokeDasharray="6 22" opacity={0.5} />}
              {/* the bill drops with scissors */}
              <g transform={`translate(975 ${lerp(WIN.y - 120, y - 150, drop)})`}>
                <rect x={-150} y={-120} width={300} height={190} fill={KC.cream} stroke={INK} strokeWidth={6} />
                <rect x={-150} y={-120} width={300} height={50} fill={RED} stroke={INK} strokeWidth={6} />
                <text y={-84} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={CREAM}>MATCH ACT</text>
                {[-36, -6, 24].map((ly) => <line key={ly} x1={-110} x2={110} y1={ly} y2={ly} stroke={INK} strokeWidth={4} opacity={0.5} />)}
                <g transform="translate(0 106)">
                  <g transform={`rotate(${-26 * (1 - snip)})`}><path d="M 0 0 L 70 -22 L 70 -6 Z" fill={KC.cream3} stroke={INK} strokeWidth={4} /></g>
                  <g transform={`rotate(${26 * (1 - snip)})`}><path d="M 0 0 L -70 -22 L -70 -6 Z" fill={KC.cream3} stroke={INK} strokeWidth={4} /></g>
                  <circle r={10} fill={RED} stroke={INK} strokeWidth={4} />
                </g>
              </g>
              {snip > 0.5 && Array.from({length: 12}).map((_, i) => <rect key={i} x={975 + Math.cos(rnd(i) * 6.28) * (24 + 120 * clamp01((T - T55 - 1.2) / 0.6)) - 5} y={y + Math.sin(rnd(i) * 6.28) * (24 + 120 * clamp01((T - T55 - 1.2) / 0.6)) - 5} width={10} height={10} fill="#FFB48A" opacity={1 - clamp01((T - T55 - 1.2) / 0.9)} />)}
              {stamp > 0 && (
                <g transform={`translate(975 ${WIN.y + 700}) rotate(-5) scale(${1 + (1 - stamp) * 0.8})`} opacity={stamp}>
                  <rect x={-330} y={-80} width={660} height={130} fill="none" stroke={RED} strokeWidth={9} />
                  <text y={22} textAnchor="middle" fontFamily={KF.stamp} fontSize={88} letterSpacing={4} fill={RED}>WIRE CUT</text>
                </g>
              )}
            </g>
          );
        })()}
      </Window>
    </g>
  );
};

export const fleetEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'whoosh', db: -22, v: 1}];
  const abs: Ev[] = [
    {t: T44 + 5.2, kind: 'slam', db: -13},          // the licensing gate drops
    {t: T47 + 0.1, kind: 'stamp', db: -10},         // NOT AT ALL
    {t: T53 + 0.4, kind: 'slam', db: -13},          // the supply line is cut
    {t: T55 + 1.65, kind: 'stamp', db: -10},        // WIRE CUT
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
