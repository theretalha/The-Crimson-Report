import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, camAt, clamp01, eo, ioc, polyAt, polyLen, rnd, win, type CamKey, type V} from './simkit';
import {ASH, CREAM, INK, Plate, RED, WIN, WC, Window} from '../../ep005/sim/simUi';

// EP 006, lines 147-154: the pledge on paper, the stream of Berkshire shares to the Gates Foundation, the Giving Pledge, every summer,
// then June 2024: the plan is revised, the stream forks, the Gates box goes dark and the money flows to a new trust of three children
// who must all sign before a gift can be stamped. One continuous shot, a pure function of ABSOLUTE episode time.
const T147 = L(147), T148 = L(148), T149 = L(149), T150 = L(150), T151 = L(151), T152 = L(152), T153 = L(153), T154 = L(154), T155 = L(155);
export const FORTUNE_FROM = T147, FORTUNE_TO = T155;

const LET = {x: 330, y: 620};
const STACK = {x: 640, y: 760};
const GATES = {x: 1480, y: 470, w: 320, h: 200};
const TRUST = {x: 1480, y: 790, w: 400, h: 210};
const V_FLOW = 320;

// ------------------------------------------------------------ pipes (polylines sampled from cubic curves)
const cubic = (a: V, b: V, c: V, d: V, n = 14): V[] => Array.from({length: n + 1}, (_, i) => {
  const t = i / n, u = 1 - t;
  return {x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x, y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y};
});
const J = {x: 1050, y: 690};
const A_END = {x: GATES.x - GATES.w / 2, y: GATES.y};
const B_END = {x: TRUST.x - TRUST.w / 2, y: 850};
const PA: V[] = [{x: 705, y: 690}, J, ...cubic(J, {x: 1180, y: 690}, {x: 1200, y: GATES.y}, A_END).slice(1)];
const PB: V[] = [{x: 705, y: 690}, J, ...cubic(J, {x: 1180, y: 690}, {x: 1160, y: 850}, B_END).slice(1)];
const LEN_A = polyLen(PA), LEN_B = polyLen(PB);
const D_ASM = (pts: V[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
const DA = D_ASM(PA), DB = D_ASM(PB);
const D_BRANCH_B = D_ASM([J, ...cubic(J, {x: 1180, y: 690}, {x: 1160, y: 850}, B_END).slice(1)]);

// ------------------------------------------------------------ the share-certificate blocks
const T_STOP = T152 + 0.35;                 // the stream to Gates stops
const T_GATE = T154 + 0.05;                 // the three-signature gate closes
type Blk = {ts: number; big: boolean; path: 'A' | 'B'};
const BLOCKS: Blk[] = [];
for (let i = 0; i < 40; i++) {
  const ts = T148 + 0.3 + i * 0.55;
  if (ts >= T152) break;
  if (ts > T150 - 0.45 && ts < T150 + 1.5) continue;
  BLOCKS.push({ts, big: false, path: 'A'});
}
for (let i = 0; i < 5; i++) BLOCKS.push({ts: T150 - 0.2 + i * 0.3, big: true, path: 'A'});
for (let i = 0; i < 12; i++) {
  const ts = T153 - 0.15 + i * 0.5;
  if (ts >= T_GATE) break;
  BLOCKS.push({ts, big: false, path: 'B'});
}
const arriveT = (b: Blk) => b.ts + (b.path === 'A' ? LEN_A : LEN_B) / V_FLOW;

const CAM: CamKey[] = [
  {t: T147 - 1, x: 390, y: 620, z: 1.2},
  {t: T148 - 0.1, x: 420, y: 610, z: 1.32},
  {t: T148 + 1.5, x: 900, y: 640, z: 0.95},
  {t: T149 + 0.2, x: 900, y: 640, z: 0.95},
  {t: T149 + 1.8, x: 880, y: 600, z: 0.72},
  {t: T150 + 1.0, x: 900, y: 640, z: 0.8},
  {t: T151 + 1.3, x: 1050, y: 640, z: 0.9},
  {t: T152 + 1.4, x: 1280, y: 540, z: 1.2},
  {t: T153 + 0.1, x: 1300, y: 540, z: 1.2},
  {t: T153 + 1.4, x: 1380, y: 800, z: 1.15},
  {t: T154 - 0.1, x: 1380, y: 800, z: 1.15},
  {t: T154 + 1.0, x: 1500, y: 820, z: 1.35},
  {t: T155 + 1.0, x: 1500, y: 830, z: 1.4},
];

const GRID_X = Array.from({length: 16}, (_, i) => i * 160 - 160);
const GRID_Y = Array.from({length: 9}, (_, i) => 60 + i * 160);
const SIGN = 'M-34 0 q8 -16 14 0 t16 0 t14 -6 t18 6 t14 -4';
const dOn = (p: number) => ({pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - clamp01(p)});

const Cert: React.FC<{x: number; y: number; s: number; big?: boolean; grey?: boolean; o?: number}> = ({x, y, s, big, grey, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (big ? 1.5 : 1)})`} opacity={o}>
    <rect x={-22} y={-14} width={44} height={28} fill={grey ? ASH : CREAM} stroke={big ? RED : INK} strokeWidth={big ? 5 : 3.5} />
    <rect x={-22} y={-14} width={11} height={28} fill={grey ? INK : RED} />
    <line x1={-4} x2={16} y1={-4} y2={-4} stroke={INK} strokeWidth={3} opacity={0.6} />
    <line x1={-4} x2={12} y1={5} y2={5} stroke={INK} strokeWidth={3} opacity={0.6} />
  </g>
);

const Avatar: React.FC<{x: number; y: number; s: number; signed: number; label: string; idle: number}> = ({x, y, s, signed, label, idle}) => {
  const col = signed > 0.5 ? CREAM : ASH;
  return (
    <g transform={`translate(${x} ${y + idle}) scale(${s})`}>
      <path d="M-30 0 Q-30 -38 0 -38 Q30 -38 30 0 Z" fill={col} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-62} r={19} fill={col} stroke={INK} strokeWidth={4} />
      {signed > 0.5 && <path d="M-9 -16 L-2 -8 L12 -26" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
      <text y={y > 0 ? 40 : 40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={CREAM}>{label}</text>
    </g>
  );
};

export const FortuneSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const cam = camAt(CAM, T);
  const z = cam.z;
  const stage = T < T148 ? 'THE PLEDGE' : T < T149 ? '2006 · STOCK PLEDGED' : T < T150 ? '2010 · THE GIVING PLEDGE' : T < T151 ? 'EVERY SUMMER' : T < T152 ? 'JUNE 2024 · PLAN CHANGES' : T < T153 ? 'GATES: NO MONEY' : T < T154 ? 'NEW TRUST' : 'THREE MUST SIGN';

  // ---- letter (L147)
  const letA = win(T, T147 - 0.35, T147 + 0.35, back);
  const letDraw = win(T, T147 - 0.2, T147 + 0.8, ioc);
  const sig = win(T, T147 + 0.9, T147 + 2.3, ioc);
  const strike = win(T, T151 + 0.1, T151 + 0.7, ioc);
  const stackA = win(T, T148 - 0.3, T148 + 0.3, back);
  const pipeA = win(T, T148 - 0.1, T148 + 0.6, ioc);
  const gatesA = win(T, T148 - 0.1, T148 + 0.5, back);
  const grey = win(T, T152 + 0.3, T152 + 0.9);
  const xDraw = win(T, T152 + 0.5, T152 + 1.0, ioc);
  const forkDraw = win(T, T151 + 0.3, T151 + 0.9, ioc);
  const forkOn = win(T, T153 - 0.3, T153 + 0.2);
  const trustA = win(T, T153 + 0.0, T153 + 0.6, back);
  const slash = win(T, T151 + 0.2, T151 + 0.65, ioc);
  const deadPipe = T >= T_STOP ? 1 : 0;

  // ---- giving pledge hub + cards (L149)
  const HUB = {x: 619, y: 300};
  const hubA = win(T, T149 - 0.1, T149 + 0.5, back);
  const dim = 1 - 0.7 * win(T, T151 + 0.4, T151 + 1.2);
  const CARDS = Array.from({length: 10}, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + 0.31;
    return {x: 850 + Math.cos(a) * 430, y: 327 + Math.sin(a) * 150, i};
  });

  // ---- calendar (L150)
  const calA = win(T, T149 + 3.6, T149 + 4.3, back) * (1 - win(T, T151 + 0.5, T151 + 1.2));
  const calT = (T - (T150 - 0.2)) / 0.29;
  const calIdx = Math.max(0, Math.min(4, Math.floor(calT)));
  const calFrac = calT < 0 ? 1 : calT > 5 ? 1 : calT - Math.floor(calT);
  const calScale = 0.15 + 0.85 * eo(calFrac);

  // ---- newspaper (L152)
  const paperIn = win(T, T152 - 0.1, T152 + 0.8, back);
  const paperOut = win(T, T153 + 0.4, T153 + 1.4, ioc);
  const paperX = -520 * (1 - paperIn) - 700 * paperOut;
  const tagA = win(T, T152 + 1.1, T152 + 1.7, back) * (1 - win(T, T153 + 1.0, T153 + 1.6));

  // ---- signing (L154)
  const SX = [1390, 1480, 1570];
  const signT = (i: number) => T154 - 0.1 + i * 0.55;
  const signP = (i: number) => win(T, signT(i), signT(i) + 0.5, ioc);
  const allSigned = signP(2) >= 1;
  const stampFall = win(T, T154 + 1.4, T154 + 1.75, (n) => n * n);
  const cardA = win(T, T154 + 1.1, T154 + 1.6, back);
  const gateClose = win(T, T_GATE, T_GATE + 0.25, back);

  const yearLabel = T < T148 ? null : T < T149 ? {t: '2006', s: 'THE PLEDGE'} : T < T150 ? {t: '2010', s: 'BILLIONAIRES ASKED'} : T < T151 ? {t: 'EVERY SUMMER', s: 'MORE SHARES'} : {t: 'JUNE 2024', s: 'THE PLAN CHANGES'};
  const yearStart = T < T149 ? T148 : T < T150 ? T149 : T < T151 ? T150 : T151;
  const yearPop = win(T, yearStart, yearStart + 0.35, back);

  // label visibility: a labelled item is only shown while its whole box is inside the window (with a margin), so no text is ever clipped
  const vis = (x0: number, y0: number, x1: number, y1: number) => {
    const ax = WC.x + cam.ox + (x0 - cam.x) * z, bx = WC.x + cam.ox + (x1 - cam.x) * z;
    const ay = WC.y + cam.oy + (y0 - cam.y) * z, by = WC.y + cam.oy + (y1 - cam.y) * z;
    const ov = Math.max(WIN.x + 40 - ax, bx - (WIN.x + WIN.w - 40), WIN.y + 40 - ay, by - (WIN.y + WIN.h - 40), 0);
    return clamp01(1 - ov / 30);
  };
  const vLet = vis(185, 395, 480, 800), vStack = vis(470, 540, 810, 790), vGates = vis(1300, 355, 1660, 590);
  const vTag = vis(1210, 280, 1790, 350), vHub = vis(610, 295, 1090, 360), vCal = vis(735, 830, 965, 995);
  const vPaper = vis(1040 + paperX - 160, 320, 1040 + paperX + 160, 530), vTrust = vis(1270, 675, 1700, 905);
  const vPlate = vis(1050, 910, 1340, 1000), vGift = vis(1690, 880, 1840, 985);
  const vAv = SX.map((x) => vis(x - 45, 610, x + 45, 745));

  return (
    <g>
      <Window id="fortunewin" T={T} hud={`LIVE · ${stage}`} right="BERKSHIRE · THE PLAN">
        <g transform={`translate(${WC.x + cam.ox} ${WC.y + cam.oy}) scale(${z}) translate(${-cam.x} ${-cam.y})`}>
          {/* dossier grid */}
          <g stroke={CREAM} strokeWidth={2} opacity={0.06}>
            {GRID_X.map((x) => <line key={`x${x}`} x1={x} x2={x} y1={0} y2={1300} />)}
            {GRID_Y.map((y) => <line key={`y${y}`} x1={-200} x2={2300} y1={y} y2={y} />)}
          </g>
          {/* drifting dust */}
          {Array.from({length: 26}).map((_, i) => {
            const x = ((rnd(i) * 2300 + T * (6 + rnd(i + 9) * 12)) % 2400) - 150;
            const y = 80 + rnd(i + 31) * 1000 + Math.sin(T * 0.6 + i) * 14;
            return <circle key={i} cx={x} cy={y} r={2.4 + rnd(i + 5) * 1.6} fill={CREAM} opacity={0.14 + rnd(i + 2) * 0.2} />;
          })}

          {/* ---- pipes */}
          <g opacity={pipeA}>
            <path d={DA} fill="none" stroke={deadPipe ? '#4A4B52' : ASH} strokeWidth={40} strokeLinejoin="round" />
            <path d={DA} fill="none" stroke="#101116" strokeWidth={30} strokeLinejoin="round" />
            <path d={D_BRANCH_B} fill="none" stroke={ASH} strokeWidth={40} strokeLinecap="round" {...dOn(forkDraw)} opacity={0.9} />
            <path d={D_BRANCH_B} fill="none" stroke="#101116" strokeWidth={30} strokeLinecap="round" {...dOn(forkDraw)} />
            {forkDraw > 0 && forkOn < 1 && <path d={D_BRANCH_B} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="14 18" strokeDashoffset={-T * 40} opacity={0.9 * forkDraw * (1 - forkOn)} />}
          </g>

          {/* ---- pledge letter */}
          <g display={vLet > 0.02 ? undefined : 'none'} opacity={vLet} transform={`translate(${LET.x} ${LET.y + Math.sin(T * 1.4) * 5}) rotate(${Math.sin(T * 0.9) * 0.8}) scale(${letA})`}>
            <rect x={-117} y={-155} width={250} height={330} fill={INK} opacity={0.45} />
            <rect x={-125} y={-165} width={250} height={330} fill={KC.cream} stroke={INK} strokeWidth={6} {...dOn(letDraw)} />
            <text y={-118} textAnchor="middle" fontFamily={KF.display} fontSize={46} letterSpacing={8} fill={RED}>PLEDGE</text>
            <line x1={-96} x2={96} y1={-98} y2={-98} stroke={INK} strokeWidth={4} />
            {[-70, -42, -14, 14, 42].map((y, i) => (
              <g key={y}>
                <line x1={-96} x2={-96 + [190, 170, 190, 150, 180][i]} y1={y} y2={y} stroke={INK} strokeWidth={5} opacity={0.5} {...dOn(win(T, T147 - 0.1 + i * 0.12, T147 + 0.4 + i * 0.12))} />
                {strike > 0 && i >= 1 && i <= 3 && <path d={`M-104 ${y + 4} L106 ${y - 4}`} stroke={RED} strokeWidth={9} strokeLinecap="round" {...dOn(win(T, T151 + 0.1 + i * 0.12, T151 + 0.5 + i * 0.12))} />}
              </g>
            ))}
            <line x1={-96} x2={96} y1={118} y2={118} stroke={INK} strokeWidth={3} />
            <g transform="translate(0 112)"><path d={SIGN} fill="none" stroke={KC.crimsonDeep} strokeWidth={6} strokeLinecap="round" {...dOn(sig)} /></g>
            {strike > 0 && (
              <g transform={`translate(60 -196) rotate(8) scale(${strike})`}>
                <rect x={-72} y={-24} width={144} height={46} fill={RED} stroke={INK} strokeWidth={4} />
                <text y={10} textAnchor="middle" fontFamily={KF.stamp} fontSize={30} letterSpacing={3} fill={CREAM}>REVISED</text>
              </g>
            )}
          </g>

          {/* ---- Berkshire stock stack */}
          <g display={vStack > 0.02 ? undefined : 'none'} opacity={stackA * vStack} transform={`translate(${STACK.x} ${STACK.y + Math.sin(T * 1.7) * 2})`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k} transform={`translate(${((k * 5) % 7) - 3} ${-k * 28 - 14})`}>
                <rect x={-66} y={-14} width={132} height={28} fill={CREAM} stroke={INK} strokeWidth={4} />
                <rect x={-66} y={-14} width={26} height={28} fill={RED} />
                <line x1={-28} x2={50} y1={0} y2={0} stroke={INK} strokeWidth={4} opacity={0.5} />
              </g>
            ))}
          </g>
          {vStack > 0.02 && <Plate x={STACK.x - 155} y={STACK.y - 215} title="BERKSHIRE STOCK" o={stackA * vStack} s={0.9} />}

          {/* ---- flowing share blocks */}
          {BLOCKS.map((b, k) => {
            const raw = (T - b.ts) * V_FLOW;
            if (raw < 0) return null;
            const pts = b.path === 'A' ? PA : PB;
            const len = b.path === 'A' ? LEN_A : LEN_B;
            let d = raw, o = 1;
            if (b.path === 'A' && b.ts < T_STOP) {
              const dStop = (T_STOP - b.ts) * V_FLOW;
              if (dStop > len + 30) { /* arrived before the stop */ } else { d = Math.min(raw, dStop); if (T > T_STOP) o = 0.55 * (1 - win(T, T152 + 2.4, T152 + 3.4)); }
            }
            if (d > len + 24 || o <= 0) return null;
            const p = polyAt(pts, Math.min(d, len));
            const s = Math.min(1, d / 40) * (d > len - 10 ? clamp01(1 - (d - (len - 10)) / 34) : 1);
            const frozen = b.path === 'A' && T > T_STOP && d < len;
            return <Cert key={k} x={p.x} y={p.y} s={s} big={b.big} grey={frozen} o={o} />;
          })}

          {/* ---- Gates Foundation box */}
          <g display={vGates > 0.02 ? undefined : 'none'} opacity={gatesA * vGates} transform={`translate(${GATES.x} ${GATES.y})`}>
            <rect x={-GATES.w / 2 + 9} y={-GATES.h / 2 + 10} width={GATES.w} height={GATES.h} fill={INK} opacity={0.5} />
            <rect x={-GATES.w / 2} y={-GATES.h / 2} width={GATES.w} height={GATES.h} fill={grey > 0.5 ? '#1A1B20' : '#15161B'} stroke={grey > 0.5 ? ASH : CREAM} strokeWidth={6} />
            <rect x={-GATES.w / 2} y={-GATES.h / 2} width={GATES.w} height={46} fill={grey > 0.5 ? '#3A3B42' : RED} stroke={grey > 0.5 ? ASH : CREAM} strokeWidth={6} />
            <text y={-GATES.h / 2 + 33} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={grey > 0.5 ? ASH : CREAM}>GATES</text>
            <text y={40} textAnchor="middle" fontFamily={KF.display} fontSize={52} letterSpacing={3} fill={grey > 0.5 ? ASH : CREAM}>FOUNDATION</text>
            {xDraw > 0 && (
              <g fill="none" stroke={RED} strokeWidth={16} strokeLinecap="round">
                <path d="M-110 -50 L110 80" {...dOn(xDraw * 2)} />
                <path d="M110 -50 L-110 80" {...dOn(xDraw * 2 - 1)} />
              </g>
            )}
          </g>

          {/* ---- Giving Pledge hub and signature cards */}
          <g opacity={hubA * dim}>
            {CARDS.map((c) => {
              const a = win(T, T149 + 0.2 + c.i * 0.33, T149 + 0.6 + c.i * 0.33, back);
              const link = win(T, T149 + 0.45 + c.i * 0.33, T149 + 0.95 + c.i * 0.33, ioc);
              return (
                <g key={c.i}>
                  <line x1={c.x} y1={c.y} x2={850} y2={327} stroke={CREAM} strokeWidth={2} opacity={0.35} strokeDasharray="6 8" {...{}} style={{strokeDashoffset: -T * 12}} />
                  <g transform={`translate(${c.x} ${c.y + Math.sin(T * 1.3 + c.i) * 4}) scale(${a}) rotate(${((c.i * 7) % 9) - 4})`} opacity={0.4 + 0.6 * link}>
                    <rect x={-50} y={-32} width={100} height={64} fill={CREAM} stroke={INK} strokeWidth={4} />
                    <rect x={-50} y={-32} width={100} height={14} fill={RED} />
                    <line x1={-36} x2={36} y1={14} y2={14} stroke={INK} strokeWidth={3} />
                    <path d="M-34 10 q8 -14 14 0 t16 0 t14 -4 t14 4" fill="none" stroke={KC.crimsonDeep} strokeWidth={4} strokeLinecap="round" {...dOn(link)} />
                  </g>
                </g>
              );
            })}
            <g display={vHub > 0.02 ? undefined : 'none'} opacity={vHub}><Plate x={HUB.x} y={HUB.y} title={'THE GIVING PLEDGE · 2010'} s={hubA} red /></g>
          </g>

          {/* ---- calendar of summers (L150) */}
          {calA * vCal > 0.02 && (
            <g transform={`translate(850 905) scale(${calA})`} opacity={calA * vCal}>
              <rect x={-103} y={-63} width={220} height={150} fill={INK} opacity={0.45} />
              <rect x={-110} y={-70} width={220} height={150} fill={CREAM} stroke={INK} strokeWidth={5} />
              <rect x={-110} y={-70} width={220} height={40} fill={RED} stroke={INK} strokeWidth={5} />
              <text y={-41} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={6} fill={CREAM}>SUMMER</text>
              <g transform={`translate(0 28) scale(1 ${calScale})`}><text y={22} textAnchor="middle" fontFamily={KF.display} fontSize={74} fill={INK}>{2007 + calIdx}</text></g>
              {[-78, 78].map((x) => <circle key={x} cx={x} cy={-70} r={8} fill={INK} />)}
            </g>
          )}

          {/* ---- revision slash across the pipe at the fork */}
          {slash > 0 && (
            <g fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round">
              <path d="M 1020 640 L 1090 740" {...dOn(slash)} />
              <path d="M 1000 700 Q 1050 650 1105 705" strokeWidth={6} {...dOn(slash)} opacity={0.8} />
            </g>
          )}

          {/* ---- Wall Street Journal card */}
          {paperIn > 0 && paperOut < 1 && (
            <g display={vPaper > 0.02 ? undefined : 'none'} opacity={vPaper} transform={`translate(${1040 + paperX} ${420 + Math.sin(T * 1.2) * 4}) rotate(${-4 + Math.sin(T * 0.8) * 0.8})`}>
              <rect x={-132} y={-92} width={280} height={190} fill={INK} opacity={0.45} />
              <rect x={-140} y={-100} width={280} height={190} fill={KC.cream} stroke={INK} strokeWidth={5} />
              <text y={-62} textAnchor="middle" fontFamily={KF.display} fontSize={30} letterSpacing={3} fill={INK}>WALL STREET JOURNAL</text>
              <line x1={-120} x2={120} y1={-48} y2={-48} stroke={INK} strokeWidth={4} />
              <line x1={-120} x2={120} y1={-42} y2={-42} stroke={INK} strokeWidth={2} />
              <text x={-120} y={-14} fontFamily={KF.mono} fontWeight={700} fontSize={15} letterSpacing={2} fill={KC.crimsonDeep}>BUFFETT INTERVIEW</text>
              {[10, 32, 54, 76].map((y, i) => <line key={y} x1={-120} x2={-120 + [230, 200, 220, 150][i]} y1={y} y2={y} stroke={INK} strokeWidth={5} opacity={0.35} />)}
              <path d="M 108 -112 v 46 q 0 14 -12 14 q -12 0 -12 -14 v -34" fill="none" stroke={ASH} strokeWidth={6} strokeLinecap="round" />
            </g>
          )}
          {tagA * vTag > 0.02 && <Plate x={1215} y={286} title="NO MONEY COMING AFTER HE DIES" w={565} red o={tagA * vTag} s={tagA} />}

          {/* ---- new charitable trust */}
          {trustA > 0 && (
            <g display={vTrust > 0.02 ? undefined : 'none'} opacity={vTrust} transform={`translate(${TRUST.x} ${TRUST.y}) scale(${trustA})`}>
              <rect x={-TRUST.w / 2 + 9} y={-TRUST.h / 2 + 10} width={TRUST.w} height={TRUST.h} fill={INK} opacity={0.5} />
              <rect x={-TRUST.w / 2} y={-TRUST.h / 2} width={TRUST.w} height={TRUST.h} fill="#15161B" stroke={CREAM} strokeWidth={6} />
              <rect x={-TRUST.w / 2} y={-TRUST.h / 2} width={TRUST.w} height={10} fill={RED} />
              <text y={-8} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={CREAM}>NEW CHARITABLE TRUST</text>
              {SX.map((x, i) => {
                const lx = x - TRUST.x;
                return (
                  <g key={i} transform={`translate(${lx} 58)`}>
                    <rect x={-46} y={-26} width={92} height={52} fill={KC.cream} stroke={INK} strokeWidth={3} />
                    <line x1={-34} x2={34} y1={16} y2={16} stroke={INK} strokeWidth={2} opacity={0.6} />
                    <path d={SIGN.replace(/-34/, '-30')} transform="translate(0 8) scale(0.8)" fill="none" stroke={KC.crimsonDeep} strokeWidth={4} strokeLinecap="round" {...dOn(signP(i))} />
                    {/* the pen */}
                    {signP(i) > 0 && signP(i) < 1 && (
                      <g transform={`translate(${-28 + 56 * signP(i)} ${8 + Math.sin(signP(i) * 18) * 4}) rotate(35)`}>
                        <rect x={-4} y={-52} width={8} height={46} fill={CREAM} stroke={INK} strokeWidth={2.5} />
                        <path d="M-4 -6 L4 -6 L0 6 Z" fill={RED} stroke={INK} strokeWidth={2} />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}
          {trustA > 0 && SX.map((x, i) => {
            const a = win(T, T153 + 0.4 + i * 0.25, T153 + 0.9 + i * 0.25, back);
            if (vAv[i] <= 0.5) return null;
            return <Avatar key={i} x={x} y={TRUST.y - TRUST.h / 2 - 2} s={a * trustA * (vAv[i] > 0.5 ? 1 : 0)} signed={signP(i)} label={`CHILD ${i + 1}`} idle={Math.sin(T * 1.8 + i * 2) * 2.5} />;
          })}
          {/* the gate that needs three signatures */}
          {gateClose > 0 && (
            <g opacity={allSigned ? 1 - win(T, T154 + 1.75, T154 + 2.1) : 1}>
              <rect x={B_END.x - 18} y={B_END.y - 28} width={14} height={56 * gateClose} fill={RED} stroke={INK} strokeWidth={3} />
            </g>
          )}
          {gateClose > 0 && vPlate > 0.02 && <Plate x={1060} y={915} title="UNANIMOUS" sub="3 OF 3 MUST SIGN" s={gateClose} o={vPlate} />}
          {/* gift card + stamp */}
          {cardA > 0 && vGift > 0.02 && (
            <g display={vGift > 0.02 ? undefined : 'none'} opacity={vGift} transform={`translate(1765 930) scale(${cardA})`}>
              <rect x={-65} y={-45} width={130} height={90} fill={CREAM} stroke={INK} strokeWidth={4} />
              {[-18, 4, 26].map((y) => <line key={y} x1={-48} x2={48} y1={y} y2={y} stroke={INK} strokeWidth={3} opacity={0.35} />)}
              <g transform={`translate(0 ${-(1 - stampFall) * 220}) rotate(-8) scale(${1 + (1 - stampFall) * 0.4})`} opacity={stampFall > 0 ? 1 : 0}>
                <rect x={-58} y={-26} width={116} height={52} fill="none" stroke={RED} strokeWidth={6} />
                <text y={14} textAnchor="middle" fontFamily={KF.stamp} fontSize={40} letterSpacing={4} fill={RED}>GIFT</text>
              </g>
            </g>
          )}
        </g>

        {/* year plate (screen space) */}
        {yearLabel && <Plate x={WIN.x + 30} y={WIN.y + 90} title={yearLabel.t} sub={yearLabel.s} s={0.6 + 0.4 * yearPop} o={yearPop} red={T >= T151} />}
      </Window>
    </g>
  );
};

export const fortuneSimEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'paper', db: -20}];
  const firstArrive = arriveT(BLOCKS[0]);
  const summer = BLOCKS.find((b) => b.big)!;
  const abs: Ev[] = [
    {t: T147 - 0.2, kind: 'paper', db: -18},
    {t: T147 + 1.1, kind: 'marker', db: -20},
    {t: firstArrive, kind: 'tick', db: -18},
    {t: arriveT(summer), kind: 'tick', db: -16},
    {t: T_STOP + 0.1, kind: 'slam', db: -11},
    {t: T153 + 0.1, kind: 'ping', db: -18},
    {t: signT0(0), kind: 'keys', db: -20},
    {t: signT0(1), kind: 'keys', db: -19},
    {t: signT0(2), kind: 'keys', db: -18},
    {t: T154 + 1.7, kind: 'stamp', db: -10},
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
function signT0(i: number) { return T154 - 0.1 + i * 0.55; }
