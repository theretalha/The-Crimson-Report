import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, LE, LN, absT, back, camAt, clamp01, fmtInt, ioc, lerp, polyAt, polyLen, rnd, soft, win, type CamKey, type V} from './simkit';
import {ASH, CREAM, INK, Plate as Plate2, RED, WC, WIN, Window, YEL} from '../../ep005/sim/simUi';

// EP 006, lines 86-93: how Buffett's insurance float works. ONE continuous machine, a pure function of absolute episode time:
// Omaha insurer (1967, $8.5M) -> premiums stream into the FLOAT tank -> claims drip out slowly years later -> FLOAT glows ->
// the money is piped out into investments -> the old textile mill is a hollow shell and pipes carry the money to whole companies.
const A = L(86), B = L(87), Cc = L(88), D = L(89), E = L(90), F = L(91), G = L(92), H = L(93);
export const FLOAT_FROM = A, FLOAT_TO = LN(93);

const GROUND = 300, PIPE_Y = -100, UG_Y = 350;
const TANK = {cx: 1520, x0: 1340, x1: 1700, top: -40, bot: 300, rx: 180, ry: 36};
const CUST = [700, 795, 890, 985, 1080];
const CO = [{x: 570, w: 90, h: 150}, {x: 430, w: 100, h: 110}, {x: 290, w: 80, h: 180}, {x: 150, w: 90, h: 130}]; // nearest to the tank first
const DARK = '#16171E', DEEP = '#0B0C10', WIND = '#2A2B33';

const CAM: CamKey[] = [
  {t: A - 0.5, x: 300, y: 170, z: 1.0},
  {t: LE(87) - 1.6, x: 320, y: 170, z: 1.05},
  {t: Cc + 1.4, x: 1200, y: 95, z: 1.25},
  {t: E - 0.2, x: 1220, y: 100, z: 1.3},
  {t: E + 1.0, x: 1560, y: 175, z: 1.4},
  {t: F + 0.2, x: 1560, y: 172, z: 1.4},
  {t: F + 1.6, x: 1560, y: 140, z: 1.35},
  {t: G + 1.0, x: 1900, y: 60, z: 0.95},
  {t: G + 3.4, x: 1880, y: 60, z: 0.96},
  {t: H + 1.6, x: 880, y: 120, z: 0.95},
  {t: LN(93) + 1, x: 880, y: 120, z: 0.95},
];

// ---------------------------------------------------------------- paths and particles
const inPath = (cx: number): V[] => [{x: cx, y: 185}, {x: cx, y: PIPE_Y}, {x: TANK.cx, y: PIPE_Y}, {x: TANK.cx, y: -28}];
const IN_PATHS = CUST.map(inPath);
const IN_LEN = IN_PATHS.map(polyLen);
const UG_X = [570, 430, 290, 150];
const outPath = (sx: number, top: number): V[] => [{x: 1430, y: 300}, {x: 1430, y: UG_Y}, {x: sx, y: UG_Y}, {x: sx, y: top}];
const OUT_PATHS = [...CO.map((c) => outPath(c.x, GROUND + 8)), outPath(900, GROUND + 8)];
const OUT_LEN = OUT_PATHS.map(polyLen);
const OUT_SPEED = 380;
const lightAt = (i: number) => H + 0.2 + i * 0.5 + OUT_LEN[i] / OUT_SPEED; // first coin reaches building i
const INV_PATH: V[] = [{x: TANK.x1 - 10, y: 60}, {x: 1890, y: 60}];

const coinAt = (T: number, t0: number, period: number, speed: number, path: V[], plen: number): V | null => {
  const d = T - t0;
  if (d < 0) return null;
  const dist = (d % period) * speed;
  return dist > plen ? null : polyAt(path, dist);
};

const Coin: React.FC<{p: V; r?: number}> = ({p, r = 11}) => (
  <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
    <circle r={r} fill={YEL} stroke={INK} strokeWidth={3} />
    <circle r={r * 0.45} fill="none" stroke={INK} strokeWidth={2} opacity={0.6} />
  </g>
);

const Pipe: React.FC<{d: string; w?: number; p?: number}> = ({d, w = 22, p = 1}) => (
  <g>
    <path d={d} fill="none" stroke={CREAM} strokeWidth={w + 8} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    <path d={d} fill="none" stroke={DEEP} strokeWidth={w - 2} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  </g>
);

const Counter: React.FC<{x: number; y: number; label: string; value: string; sub?: string; o: number}> = ({x, y, label, value, sub, o}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={7} y={7} width={440} height={98} fill={INK} opacity={0.4} />
    <rect width={440} height={98} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect width={10} height={98} fill={RED} />
    <text x={28} y={34} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={INK}>{label}</text>
    <text x={28} y={84} fontFamily={KF.display} fontSize={56} fill={KC.crimsonDeep}>{value}</text>
    {sub && <text x={426} y={84} textAnchor="end" fontFamily={KF.mono} fontWeight={700} fontSize={14} letterSpacing={1} fill={INK} opacity={0.6}>{sub}</text>}
  </g>
);

const Office: React.FC<{x: number; w: number; h: number; sign: string; fs: number; cols: number; k: number}> = ({x, w, h, sign, fs, cols, k}) => {
  const top = GROUND - h;
  return (
    <g transform={`translate(0 ${GROUND}) scale(1 ${k}) translate(0 ${-GROUND})`}>
      <rect x={x + 8} y={top + 10} width={w} height={h} fill={INK} opacity={0.4} />
      <rect x={x} y={top} width={w} height={h} fill={DARK} stroke={CREAM} strokeWidth={5} />
      <rect x={x - 8} y={top - 10} width={w + 16} height={14} fill={CREAM} stroke={INK} strokeWidth={3} />
      <rect x={x + 8} y={top + 16} width={w - 16} height={fs + 22} fill={RED} stroke={INK} strokeWidth={4} />
      <text x={x + w / 2} y={top + 16 + fs + 8} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={fs} letterSpacing={2} fill={CREAM}>{sign}</text>
      {Array.from({length: cols}).map((_, i) => <rect key={i} x={x + 18 + i * ((w - 36) / cols)} y={top + fs + 66} width={(w - 36) / cols - 14} height={40} fill={YEL} opacity={0.85} stroke={INK} strokeWidth={3} />)}
      <rect x={x + w / 2 - 25} y={GROUND - 60} width={50} height={60} fill={DEEP} stroke={CREAM} strokeWidth={3} />
    </g>
  );
};

export const FloatSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const cam = camAt(CAM, T);
  const stage = T < Cc ? 'OMAHA · 1967' : T < E ? 'PREMIUMS IN' : T < G ? 'CLAIMS LATER' : T < H ? 'INVESTED' : 'THE SHELL';
  const pulse = 0.5 + 0.5 * Math.sin(T * 5);

  // ---- level of the tank
  const up = win(T, D + 1.7, E + 0.1, soft);
  const drain = win(T, E + 0.3, G, soft);
  const lvl = clamp01(0.8 * up - 0.07 * drain + 0.012 * Math.sin(T * 2.2) * up);
  const yl = TANK.bot - lvl * 340;
  const tankA = win(T, Cc - 0.4, Cc + 0.5);
  const tankS = 0.6 + 0.4 * win(T, Cc - 0.4, Cc + 0.7, back);

  // ---- label visibility: a world label fades out until the camera holds all of it inside the window (24 px margin)
  const vis = (wx: number, wy: number, hw: number, hh: number) => {
    const sx = WC.x + (wx - cam.x) * cam.z, sy = WC.y + (wy - cam.y) * cam.z, w = hw * cam.z, h = hh * cam.z;
    const slack = Math.min(sx - w - (WIN.x + 24), WIN.x + WIN.w - 24 - (sx + w), sy - h - (WIN.y + 24), WIN.y + WIN.h - 24 - (sy + h));
    return clamp01(slack / 30);
  };
  // ---- grid for parallax
  const gx0 = Math.floor((cam.x - 1000 / cam.z) / 200), gx1 = Math.ceil((cam.x + 1000 / cam.z) / 200);
  const gy0 = Math.floor((cam.y - 450 / cam.z) / 200), gy1 = Math.ceil((cam.y + 450 / cam.z) / 200);

  // ---- offices (L86-87)
  const offA = win(T, A - 0.3, A + 0.8, back), offB = win(T, B + 0.2, B + 1.0, back);
  const showOffices = T < Cc + 2.6;
  const deal = win(T, B + 0.2, B + 3.2, soft);

  // ---- customers
  const custFade = 1 - win(T, H, H + 0.9);
  // ---- claims slips
  const slips = [0, 1, 2, 3].map((k) => {
    const t0 = E + 0.2 + k * 1.75;
    if (T < t0) return null;
    const age = (T - t0) % 7;
    const x = lerp(1712, 1905, clamp01(age / 5));
    const fall = Math.max(0, age - 5);
    return {x, y: 270 + fall * fall * 260, o: 1 - clamp01(fall / 1.0), r: fall * 90, k};
  });
  // ---- calendar
  const calP = win(T, E + 0.2, LE(90) + 0.3, soft);
  const calO = win(T, E - 0.1, E + 0.4) * (1 - win(T, G, G + 0.6));
  const year = 1 + Math.floor(calP * 9);
  // ---- float label
  const glow = win(T, F + 0.2, F + 0.5);
  // ---- investments
  const invPipe = win(T, G + 0.1, G + 0.7);
  const panelS = win(T, G + 0.2, G + 1.0, back);
  const panelO = (1 - 0.7 * win(T, H, H + 1.0)) * win(T, G + 0.15, G + 0.5);
  const chartPts: V[] = Array.from({length: 15}).map((_, k) => ({x: 1915 + k * (530 / 14), y: 75 - 200 * Math.pow(k / 14, 1.4) + 22 * (rnd(k + 3) - 0.5) * (k > 0 ? 1 : 0)}));
  const chartLen = polyLen(chartPts);
  const chartP = win(T, G + 0.9, G + 4.6, soft);
  const chartD = chartPts.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
  const tip = polyAt(chartPts, chartLen * chartP);
  // ---- mill and companies
  const millP = win(T, H - 0.1, H + 1.1, soft);
  const ugP = win(T, H + 0.1, H + 1.0, ioc);
  const millD = 'M 640 300 V 140 V 95 L 770 140 V 95 L 900 140 V 95 L 1030 140 V 95 L 1160 140 V 300 Z';

  const leftPlate = (a: number, b: number, title: string, sub: string, red = false) => {
    const o = win(T, a, a + 0.4) * (1 - win(T, b - 0.3, b));
    return o > 0.01 ? <Plate2 key={title} x={WIN.x + 34} y={WIN.y + WIN.h - 120} title={title} sub={sub} o={o} s={0.9 + 0.1 * o} red={red} /> : null;
  };

  return (
    <g>
      <Window id="floatwin" T={T} hud={`LIVE · ${stage}`} right="INSURANCE FLOAT">
        <g transform={`translate(${WC.x} ${WC.y}) scale(${cam.z.toFixed(4)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})`}>
          {/* parallax grid + ground */}
          <g stroke={CREAM} strokeWidth={2} opacity={0.06}>
            {Array.from({length: gx1 - gx0 + 1}).map((_, i) => <line key={`v${i}`} x1={(gx0 + i) * 200} x2={(gx0 + i) * 200} y1={-700} y2={900} />)}
            {Array.from({length: gy1 - gy0 + 1}).map((_, i) => <line key={`h${i}`} x1={-700} x2={3000} y1={(gy0 + i) * 200} y2={(gy0 + i) * 200} />)}
          </g>
          <line x1={-700} x2={3000} y1={GROUND} y2={GROUND} stroke={CREAM} strokeWidth={5} opacity={0.55} />

          {/* (a) the Omaha insurer */}
          {showOffices && (
            <g opacity={1 - win(T, Cc + 0.6, Cc + 2.4)}>
              <Office x={60} w={300} h={200} sign="NATIONAL INDEMNITY" fs={21} cols={4} k={offA} />
              <Office x={400} w={180} h={140} sign="SISTER INSURER" fs={17} cols={2} k={offB} />
              <text x={210} y={74} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={5} fill={ASH} opacity={offA}>OMAHA, NEBRASKA</text>
            </g>
          )}

          {/* (b) the float tank, always breathing */}
          <g opacity={tankA} transform={`translate(${TANK.cx} ${GROUND}) scale(1 ${tankS.toFixed(3)}) translate(${-TANK.cx} ${-GROUND})`}>
            <path d={`M ${TANK.x0 + 10} ${TANK.top + 10} V ${TANK.bot + 10} A ${TANK.rx} ${TANK.ry} 0 0 0 ${TANK.x1 + 10} ${TANK.bot + 10} V ${TANK.top + 10}`} fill={INK} opacity={0.4} />
            <path d={`M ${TANK.x0} ${TANK.top} V ${TANK.bot} A ${TANK.rx} ${TANK.ry} 0 0 0 ${TANK.x1} ${TANK.bot} V ${TANK.top}`} fill="#14151B" stroke={CREAM} strokeWidth={6} />
            {lvl > 0.01 && (
              <g>
                <path d={`M ${TANK.x0 + 3} ${yl} V ${TANK.bot} A ${TANK.rx - 3} ${TANK.ry - 2} 0 0 0 ${TANK.x1 - 3} ${TANK.bot} V ${yl} Z`} fill={RED} />
                <ellipse cx={TANK.cx} cy={yl} rx={TANK.rx - 3} ry={TANK.ry - 2} fill={RED} stroke={CREAM} strokeWidth={3} opacity={0.95} />
                <ellipse cx={TANK.cx + 10 * Math.sin(T * 1.7)} cy={yl} rx={90} ry={14} fill="none" stroke={CREAM} strokeWidth={3} opacity={0.4} />
              </g>
            )}
            {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={TANK.x1 - 30} x2={TANK.x1} y1={TANK.bot - 340 * k} y2={TANK.bot - 340 * k} stroke={CREAM} strokeWidth={4} opacity={0.6} />)}
            <ellipse cx={TANK.cx} cy={TANK.top} rx={TANK.rx} ry={TANK.ry} fill="#1C1D25" stroke={CREAM} strokeWidth={6} />
            <ellipse cx={TANK.cx} cy={TANK.top} rx={TANK.rx - 36} ry={TANK.ry - 12} fill={DEEP} />
          </g>

          {/* customers, premium pipe and coins */}
          <Pipe d={`M ${CUST[0]} ${PIPE_Y} H ${TANK.cx} V -34`} w={22} p={win(T, Cc + 0.1, Cc + 1.2, ioc)} />
          <text x={700} y={-128} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={ASH} opacity={win(T, Cc + 1.0, Cc + 1.5) * vis(765, -128, 85, 30)} display={vis(765, -128, 85, 30) > 0.02 ? undefined : 'none'}>PREMIUMS</text>
          <g opacity={custFade}>
            {CUST.map((cx, i) => {
              const s = win(T, Cc + 0.4 + i * 0.15, Cc + 1.1 + i * 0.15, back);
              const bob = Math.sin(T * 3 + i * 1.3) * 3;
              return (
                <g key={i}>
                  <Pipe d={`M ${cx} 175 V ${PIPE_Y}`} w={10} p={s} />
                  <g transform={`translate(${cx} ${GROUND}) scale(${s.toFixed(3)}) translate(${-cx} ${-GROUND}) translate(0 ${bob})`}>
                    <path d={`M ${cx - 24} 300 L ${cx - 24} 242 Q ${cx} 212 ${cx + 24} 242 L ${cx + 24} 300 Z`} fill={CREAM} stroke={INK} strokeWidth={4} />
                    <circle cx={cx} cy={206} r={17} fill={CREAM} stroke={INK} strokeWidth={4} />
                    <path d={`M ${cx + 14} 240 L ${cx + 20} 190`} stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
                  </g>
                </g>
              );
            })}
            <text x={890} y={345} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={5} fill={ASH} opacity={win(T, Cc + 1.0, Cc + 1.5) * vis(890, 345, 110, 30)} display={vis(890, 345, 110, 30) > 0.02 ? undefined : 'none'}>CUSTOMERS</text>
          </g>
          {T >= D && IN_PATHS.map((p, i) =>
            [0, 1, 2].map((j) => {
              const per = IN_LEN[i] / 640 + 0.15;
              const q = coinAt(T, D + 0.1 + i * 0.22 + (j * per) / 3, per, 640, p, IN_LEN[i]);
              return q ? <Coin key={`${i}-${j}`} p={q} /> : null;
            }),
          )}

          {/* (c) the drip: valve, claims trough, slips */}
          {T >= E - 0.3 && (
            <g opacity={win(T, E - 0.3, E + 0.3)}>
              <Pipe d={`M ${TANK.x1 - 12} 270 H 1910`} w={44} />
              <g transform={`translate(${TANK.x1 + 6} 270) rotate(${T * 25})`}>
                <circle r={20} fill={RED} stroke={INK} strokeWidth={4} />
                <line x1={-20} x2={20} y1={0} y2={0} stroke={INK} strokeWidth={4} />
                <line y1={-20} y2={20} x1={0} x2={0} stroke={INK} strokeWidth={4} />
              </g>
              <text x={1810} y={218} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={ASH} opacity={vis(1810, 218, 60, 24)} display={vis(1810, 218, 60, 24) > 0.02 ? undefined : 'none'}>CLAIMS</text>
              {slips.map((s) => s && (
                <g key={s.k} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.r.toFixed(1)})`} opacity={s.o}>
                  <rect x={-14} y={-17} width={28} height={34} fill={CREAM} stroke={INK} strokeWidth={3} />
                  <line x1={-8} x2={8} y1={-6} y2={-6} stroke={RED} strokeWidth={3} />
                  <line x1={-8} x2={8} y1={4} y2={4} stroke={INK} strokeWidth={2} opacity={0.5} />
                </g>
              ))}
            </g>
          )}
          {calO > 0.01 && (
            <g transform="translate(1740 322)" opacity={calO}>
              <rect x={7} y={7} width={300} height={100} fill={INK} opacity={0.4} />
              <rect width={300} height={100} fill={CREAM} stroke={INK} strokeWidth={4} />
              <rect width={10} height={100} fill={RED} />
              <text x={26} y={34} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={INK}>YEARS LATER</text>
              <line x1={26} x2={284} y1={60} y2={60} stroke={INK} strokeWidth={3} />
              {Array.from({length: 10}).map((_, k) => <line key={k} x1={26 + k * 28.67} x2={26 + k * 28.67} y1={52} y2={68} stroke={INK} strokeWidth={3} />)}
              <path d={`M ${26 + 258 * calP} 44 l -9 -14 h 18 Z`} fill={RED} stroke={INK} strokeWidth={2} />
              <circle cx={26 + 258 * calP} cy={60} r={7} fill={RED} stroke={INK} strokeWidth={2} />
              <text x={26} y={90} fontFamily={KF.mono} fontWeight={700} fontSize={16} letterSpacing={2} fill={KC.crimsonDeep}>{`YEAR +${year}`}</text>
            </g>
          )}

          {/* (d) FLOAT glows */}
          {glow > 0.01 && (
            <g transform={`translate(${TANK.cx} 140)`} opacity={glow}>
              <rect x={-180} y={-62} width={360} height={124} fill="none" stroke={RED} strokeWidth={26} opacity={0.2 + 0.2 * pulse} />
              <rect x={-165} y={-50} width={330} height={100} fill="none" stroke={RED} strokeWidth={12} opacity={0.3 + 0.3 * pulse} />
              <rect x={-150} y={-42} width={300} height={84} fill={INK} stroke={RED} strokeWidth={6} />
              <text y={30} textAnchor="middle" fontFamily={KF.display} fontSize={84} letterSpacing={6} fill={RED}>FLOAT</text>
            </g>
          )}

          {/* (e) investments */}
          {invPipe > 0.001 && <Pipe d={`M ${TANK.x1 - 12} 60 H 1890`} w={22} p={invPipe} />}
          {T >= G + 0.5 && [0, 1, 2].map((j) => { const q = coinAt(T, G + 0.5 + j * 0.2, 0.62, 300, INV_PATH, 190); return q ? <Coin key={j} p={q} r={10} /> : null; })}
          {panelO > 0.01 && (
            <g opacity={panelO * vis(2180, -55, 310, 180)} display={vis(2180, -55, 310, 180) > 0.02 ? undefined : 'none'} transform={`translate(1880 -60) scale(${panelS.toFixed(3)}) translate(-1880 60)`}>
              <rect x={1888} y={-222} width={600} height={350} fill={INK} opacity={0.4} />
              <rect x={1880} y={-230} width={600} height={350} fill="#0F1016" stroke={CREAM} strokeWidth={5} />
              <rect x={1880} y={-230} width={600} height={52} fill={RED} stroke={CREAM} strokeWidth={5} />
              <text x={1906} y={-193} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={CREAM}>INVESTMENTS</text>
              {[-120, -50, 20, 90].map((y) => <line key={y} x1={1900} x2={2460} y1={y} y2={y} stroke={CREAM} strokeWidth={2} opacity={0.15} />)}
              <path d={chartD} fill="none" stroke={YEL} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - chartP} />
              {chartP > 0.01 && <g><circle cx={tip.x} cy={tip.y} r={11 + 3 * pulse} fill={YEL} stroke={INK} strokeWidth={4} /><path d={`M ${tip.x - 8} ${tip.y - 22} l 8 -14 l 8 14 Z`} fill={YEL} /></g>}
            </g>
          )}
          {T >= G + 0.8 && (
            <g transform="translate(1880 160)" opacity={win(T, G + 0.8, G + 1.3) * (1 - 0.7 * win(T, H, H + 1.0)) * vis(2150, 187, 280, 40)} display={vis(2150, 187, 280, 40) > 0.02 ? undefined : 'none'}>
              <rect x={7} y={7} width={540} height={54} fill={INK} opacity={0.4} />
              <rect width={540} height={54} fill={CREAM} stroke={INK} strokeWidth={4} />
              <rect width={10} height={54} fill={RED} />
              <text x={26} y={37} fontFamily={KF.head} fontWeight={700} fontSize={27} letterSpacing={2} fill={INK}>COST ≈ 0 IF POLICIES PROFIT</text>
            </g>
          )}

          {/* (f) the mill is a shell; pipes run to whole companies */}
          {millP > 0.001 && (
            <g>
              <path d={millD} fill={DEEP} opacity={0.7 * millP} />
              <path d={millD} fill="none" stroke={CREAM} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - millP} />
              <path d="M 1090 120 V -10 H 1130 V 110" fill="none" stroke={CREAM} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - millP} />
              <g opacity={win(T, H + 0.6, H + 1.2) * vis(850, 50, 220, 30)} display={vis(850, 50, 220, 30) > 0.02 ? undefined : 'none'}>
                {[0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={662 + c * 104} y={r ? 235 : 170} width={60} height={50} fill="#050608" stroke={ASH} strokeWidth={3} />))}
                <text x={850} y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={4} fill={CREAM}>TEXTILE MILL · NOW A SHELL</text>
              </g>
            </g>
          )}
          {ugP > 0.001 && (
            <g>
              <Pipe d={`M 1430 300 V ${UG_Y} H 150`} w={20} p={ugP} />
              {[900, ...UG_X].map((sx, i) => <Pipe key={sx} d={`M ${sx} ${UG_Y} V ${GROUND + 6}`} w={12} p={win(T, H + 0.7 + i * 0.1, H + 1.1 + i * 0.1)} />)}
            </g>
          )}
          {CO.map((c, i) => {
            const s = win(T, H + 0.4 + i * 0.15, H + 1.2 + i * 0.15, back);
            if (s < 0.01) return null;
            const lt = lightAt(i);
            const lit = T >= lt;
            const ring = win(T, lt, lt + 0.7);
            const rows = Math.floor((c.h - 30) / 42), cols = c.w > 85 ? 2 : 2;
            return (
              <g key={i}>
                <g transform={`translate(${c.x} ${GROUND}) scale(1 ${s.toFixed(3)}) translate(${-c.x} ${-GROUND})`}>
                  <rect x={c.x - c.w / 2 + 6} y={GROUND - c.h + 8} width={c.w} height={c.h} fill={INK} opacity={0.4} />
                  <rect x={c.x - c.w / 2} y={GROUND - c.h} width={c.w} height={c.h} fill={DARK} stroke={lit ? YEL : CREAM} strokeWidth={5} />
                  {Array.from({length: rows}).map((_, r) => Array.from({length: cols}).map((__, k) => (
                    <rect key={`${r}${k}`} x={c.x - c.w / 2 + 14 + k * (c.w - 28) / cols} y={GROUND - c.h + 16 + r * 42} width={(c.w - 28) / cols - 10} height={28} fill={lit ? YEL : WIND} stroke={INK} strokeWidth={2} />
                  )))}
                </g>
                {ring > 0 && ring < 1 && <circle cx={c.x} cy={GROUND - c.h / 2} r={30 + ring * 90} fill="none" stroke={YEL} strokeWidth={6} opacity={1 - ring} />}
              </g>
            );
          })}
          <text x={360} y={60} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={YEL} opacity={win(T, H + 1.4, H + 2.0) * vis(360, 60, 190, 30)} display={vis(360, 60, 190, 30) > 0.02 ? undefined : 'none'}>WHOLE COMPANIES</text>
          {/* coins down the underground pipe, to the mill and to each company once it is its turn */}
          {OUT_PATHS.map((p, i) => {
            const isMill = i === OUT_PATHS.length - 1;
            const t0 = isMill ? H + 0.3 : H + 0.2 + i * 0.5;
            const per = OUT_LEN[i] / OUT_SPEED + 0.25;
            return [0, 1].map((j) => {
              const q = T > H ? coinAt(T, t0 + j * per * 0.5, per, OUT_SPEED, p, OUT_LEN[i]) : null;
              return q ? <Coin key={`o${i}-${j}`} p={q} r={9} /> : null;
            });
          })}
        </g>

        {/* ---- screen-space overlays */}
        {leftPlate(A + 1.2, Cc, 'NATIONAL INDEMNITY · 1967', 'OMAHA, NEBRASKA')}
        {leftPlate(Cc, G, 'PREMIUMS IN · CLAIMS LATER', 'THE MONEY SITS WITH THE INSURER')}
        {leftPlate(G, H, 'IF POLICIES BREAK EVEN', 'THE FLOAT COSTS ALMOST NOTHING', true)}
        {leftPlate(H, LN(93) + 2, 'INSURANCE MONEY BUYS COMPANIES', 'MILL = SHELL · PIPES = FLOAT')}
        <Counter x={WIN.x + WIN.w - 474} y={WIN.y + WIN.h - 126} label="DEAL PRICE · ABOUT" value={`$${(8.5 * deal).toFixed(1)}M`} sub="2 INSURERS" o={win(T, B + 0.1, B + 0.5) * (1 - win(T, Cc + 0.2, Cc + 0.6))} />
        <Counter x={WIN.x + WIN.w - 474} y={WIN.y + WIN.h - 126} label="PREMIUMS TODAY" value={`$${fmtInt(4_200_000 * win(T, D, E, soft))}`} sub="ILLUSTRATIVE" o={win(T, D, D + 0.5) * (1 - win(T, E + 0.1, E + 0.5))} />
      </Window>
    </g>
  );
};

export const floatSimEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'paper', db: -20}];
  const abs: Ev[] = [
    {t: B + 0.2, kind: 'stamp', db: -14},      // 1967 / $8.5M deal plate
    {t: Cc + 0.1, kind: 'whoosh', db: -20},    // camera pushes to the tank
    {t: D + 0.5, kind: 'tick', db: -20},       // premiums launched
    {t: D + 2.2, kind: 'tick', db: -18},       // first coins land, level rises
    {t: F + 0.25, kind: 'slam', db: -11},      // FLOAT glows
    {t: G + 0.2, kind: 'whoosh', db: -22},     // side pipe to investments
    ...[0, 1, 2, 3].map((i): Ev => ({t: lightAt(i), kind: 'tick', db: -18})), // buildings light up
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
