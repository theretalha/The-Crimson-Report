import React from 'react';
import {staticFile} from 'remotion';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, clamp01, eo, ioc, lerp, win} from './simkit';
import {ASH, CREAM, ICE, INK, Plate, RED, WIN, Window, YEL} from './simUi';

// EP 005, lines 107-114: December's defense vote and the three paths. A decision tree grows from the vote; the branch the narrator is
// on lights up and plays out: (1) lobbying strips the bill from the NDAA, (2) the bill passes and a five-month clock starts for
// Veldhoven, Tokyo and Washington, (3) Brussels reaches for the Blocking Statute and a China export row becomes an allied trade fight.
const T107 = L(107), T108 = L(108), T109 = L(109), T110 = L(110), T111 = L(111), T112 = L(112), T113 = L(113), T114 = L(114), T115 = L(115);
export const PATHS_FROM = T107, PATHS_TO = T115;

const ROOT = {x: 290, y: 620};
const NODES = [{x: 760, y: 410}, {x: 760, y: 620}, {x: 760, y: 830}];
const FLAG = (n: string) => staticFile(`assets/ep005/flags/flag-${n}.svg`);
const US_FLAG = staticFile('flags/flag-us.svg');

const branchPath = (i: number) => {
  const a = ROOT, b = NODES[i];
  return `M ${a.x + 140} ${a.y} C ${a.x + 330} ${a.y}, ${b.x - 260} ${b.y}, ${b.x - 60} ${b.y}`;
};

export const PathsSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const stage = T < T108 ? 'THE VOTE' : T < T111 ? 'PATH 1' : T < T113 ? 'PATH 2' : 'PATH 3';
  const rootA = win(T, T107 - 0.2, T107 + 0.6, back);
  const grow = [win(T, T108 + 0.1, T108 + 1.0, ioc), win(T, T108 + 0.35, T108 + 1.25, ioc), win(T, T108 + 0.6, T108 + 1.5, ioc)];
  const active = T < T111 ? 0 : T < T113 ? 1 : 2;
  const lit = (i: number) => (T < T109 ? 0.55 : i === active ? 1 : 0.28);
  const num = (i: number) => win(T, T108 + 0.9 + i * 0.25, T108 + 1.4 + i * 0.25, back);
  const sx = 1010; // the shared outcome panel starts here
  const oy = 620;
  const o1 = win(T, T109, T109 + 0.5) * (1 - win(T, T111 - 0.2, T111 + 0.3));
  const o2 = win(T, T111, T111 + 0.5) * (1 - win(T, T113 - 0.2, T113 + 0.3));
  const o3 = win(T, T113, T113 + 0.5);

  // path 1: the page is pulled out of the NDAA binder, then Greer and Brussels keep talking
  const p1 = win(T, T109 + 0.2, T109 + 1.0, ioc), p1out = win(T, T109 + 2.6, T109 + 3.6, ioc), p1talk = win(T, T110 + 0.4, T110 + 1.2, back);
  // path 2: the bill is stamped, the clock runs
  const p2stamp = win(T, T111 + 0.4, T111 + 0.9, back), p2clock = win(T, T112 + 0.4, T112 + 3.6, ioc);
  // path 3: the shield goes up; the row changes name
  const p3shield = win(T, T113 + 0.2, T113 + 0.9, back), p3row = win(T, T114 + 0.2, T114 + 1.4, ioc);

  const TAU = Math.PI * 2;
  return (
    <g>
      <Window id="pathwin" T={T} hud={`LIVE · ${stage}`} right="DECEMBER · NDAA VOTE">
        {/* root: the vote */}
        <g transform={`translate(${ROOT.x} ${ROOT.y}) scale(${rootA})`}>
          <rect x={-130 + 8} y={-130 + 10} width={260} height={260} fill={INK} opacity={0.4} />
          <rect x={-130} y={-130} width={260} height={260} fill={KC.cream} stroke={INK} strokeWidth={6} />
          <rect x={-130} y={-130} width={260} height={62} fill={RED} stroke={INK} strokeWidth={6} />
          <text y={-86} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={34} letterSpacing={7} fill={CREAM}>DECEMBER</text>
          <text y={50} textAnchor="middle" fontFamily={KF.display} fontSize={150} fill={INK}>NDAA</text>
          <text y={98} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={22} letterSpacing={3} fill={KC.crimsonDeep}>DEFENSE VOTE</text>
        </g>
        {/* three branches */}
        {NODES.map((n, i) => (
          <g key={i} opacity={lit(i) < 1 ? 0.35 + 0.65 * lit(i) : 1}>
            <path d={branchPath(i)} fill="none" stroke={i === active && T >= T109 ? RED : CREAM} strokeWidth={i === active && T >= T109 ? 10 : 6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - grow[i]} />
            {grow[i] > 0.97 && <circle r={12} fill={RED} stroke={INK} strokeWidth={4} cx={n.x - 60} cy={n.y} />}
            <g transform={`translate(${n.x - 30} ${n.y}) scale(${num(i)})`}>
              <circle r={44} fill={i === active && T >= T109 ? RED : INK} stroke={CREAM} strokeWidth={5} />
              <text y={20} textAnchor="middle" fontFamily={KF.display} fontSize={62} fill={CREAM}>{i + 1}</text>
            </g>
          </g>
        ))}

        {/* ---- path 1 outcome */}
        <g opacity={o1} transform={`translate(${sx} ${oy})`}>
          {/* binder */}
          <rect x={0} y={-120} width={330} height={240} fill={KC.black3} stroke={CREAM} strokeWidth={5} />
          <rect x={0} y={-120} width={330} height={52} fill={INK} stroke={CREAM} strokeWidth={5} />
          <text x={20} y={-82} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={CREAM}>DEFENSE BILL · NDAA</text>
          {[-30, 0, 30, 60].map((y) => <line key={y} x1={24} x2={306} y1={y} y2={y} stroke={CREAM} strokeWidth={3} opacity={0.2} />)}
          {/* the MATCH Act page being pulled out */}
          <g transform={`translate(${60 + p1out * 420} ${-20 - p1out * 70}) rotate(${p1out * 8})`}>
            <rect x={0} y={-80} width={200} height={170} fill={KC.cream} stroke={INK} strokeWidth={5} />
            <rect x={0} y={-80} width={200} height={42} fill={RED} stroke={INK} strokeWidth={5} />
            <text x={100} y={-50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={CREAM}>MATCH ACT</text>
            {[-14, 12, 38].map((y) => <line key={y} x1={20} x2={180} y1={y} y2={y} stroke={INK} strokeWidth={3} opacity={0.4} />)}
          </g>
          {/* lobbying: EU + Japan flags push */}
          <g opacity={p1}>
            <image href={FLAG('europe')} x={-10} y={-208} width={78} height={52} />
            <image href={FLAG('japan')} x={80} y={-208} width={78} height={52} />
            <path d={`M 70 -150 L ${120 + p1out * 20} -118`} stroke={YEL} strokeWidth={7} strokeLinecap="round" />
            <text x={180} y={-176} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={YEL}>LOBBYING</text>
          </g>
          {p1talk > 0 && (
            <g transform={`translate(-10 ${190}) scale(${p1talk})`}>
              <image href={US_FLAG} x={0} y={-30} width={60} height={40} />
              <rect x={76} y={-52} width={430} height={78} fill={KC.cream} stroke={INK} strokeWidth={5} />
              <text x={96} y={-4} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={3} fill={INK}>GREER: KEEP TALKING</text>
            </g>
          )}
        </g>

        {/* ---- path 2 outcome */}
        <g opacity={o2} transform={`translate(${sx - 40} ${oy})`}>
          <rect x={0} y={-110} width={240} height={200} fill={KC.cream} stroke={INK} strokeWidth={5} />
          <rect x={0} y={-110} width={240} height={46} fill={RED} stroke={INK} strokeWidth={5} />
          <text x={120} y={-77} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={CREAM}>MATCH ACT</text>
          {[-40, -12, 16].map((y) => <line key={y} x1={20} x2={220} y1={y} y2={y} stroke={INK} strokeWidth={3} opacity={0.35} />)}
          <g transform={`translate(120 38) rotate(-8) scale(${1 + (1 - p2stamp) * 0.8})`} opacity={p2stamp}>
            <rect x={-92} y={-32} width={184} height={60} fill="none" stroke={RED} strokeWidth={6} />
            <text y={14} textAnchor="middle" fontFamily={KF.stamp} fontSize={42} letterSpacing={3} fill={RED}>PASSED</text>
          </g>
          {/* five-month countdown ring with the three capitals */}
          {p2clock > 0 || T > T112 ? (
            <g transform="translate(560 -10)" opacity={win(T, T112 - 0.1, T112 + 0.5)}>
              <circle r={118} fill={INK} opacity={0.6} />
              <circle r={96} fill="none" stroke="#2A2B33" strokeWidth={26} />
              <circle r={96} fill="none" stroke={RED} strokeWidth={26} strokeDasharray={`${TAU * 96 * p2clock} ${TAU * 96}`} transform="rotate(-90)" />
              <text y={22} textAnchor="middle" fontFamily={KF.display} fontSize={86} fill={CREAM}>{Math.round(150 * p2clock)}</text>
              <text y={58} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={4} fill={ASH}>DAYS</text>
              {[{n: 'netherlands', t: 'VELDHOVEN', a: -2.4}, {n: 'japan', t: 'TOKYO', a: -0.75}].map((c) => (
                <g key={c.t} transform={`translate(${Math.cos(c.a) * 175} ${Math.sin(c.a) * 175})`}>
                  <image href={FLAG(c.n)} x={-34} y={-22} width={68} height={44} />
                  <text y={46} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={CREAM}>{c.t}</text>
                </g>
              ))}
              <g transform={`translate(0 190)`}><image href={US_FLAG} x={-34} y={-22} width={68} height={44} /><text y={46} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={CREAM}>WASHINGTON</text></g>
            </g>
          ) : null}
          <text x={300} y={80} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={YEL} opacity={win(T, T112 + 0.4, T112 + 1.0)}>DUV SPARE PARTS · FIVE MONTHS</text>
        </g>

        {/* ---- path 3 outcome */}
        <g opacity={o3} transform={`translate(${sx - 60} ${oy})`}>
          <g transform={`translate(110 -10) scale(${p3shield})`}>
            <path d="M -100 -100 H 100 V 20 Q 100 90 0 130 Q -100 90 -100 20 Z" fill={KC.black3} stroke={CREAM} strokeWidth={6} />
            {Array.from({length: 12}).map((_, k) => <circle key={k} cx={Math.cos((k / 12) * TAU) * 52} cy={-6 + Math.sin((k / 12) * TAU) * 52} r={7} fill={YEL} />)}
            <text y={96} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={18} letterSpacing={2} fill={CREAM}>BLOCKING STATUTE</text>
          </g>
          <g opacity={win(T, T113 + 0.6, T113 + 1.2)}>
            <image href={FLAG('europe')} x={290} y={-70} width={110} height={74} />
            <image href={US_FLAG} x={560} y={-70} width={110} height={74} />
            <path d="M 420 -34 L 545 -34" stroke={RED} strokeWidth={9} strokeLinecap="round" />
            <path d="M 470 -64 L 495 -34 L 468 -34 L 494 -2" stroke={YEL} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={p3row} />
          </g>
          {/* the row changes name */}
          <g transform="translate(290 70)">
            <text fontFamily={KF.head} fontWeight={700} fontSize={32} letterSpacing={3} fill={ASH} opacity={1 - p3row * 0.7} textDecoration={p3row > 0.4 ? 'line-through' : 'none'}>CHINA EXPORT ROW</text>
            <text y={64} fontFamily={KF.display} fontSize={76} fill={RED} opacity={p3row}>ALLIED TRADE FIGHT</text>
          </g>
        </g>
      </Window>
    </g>
  );
};

export const pathsEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'paper', db: -20}];
  const abs: Ev[] = [
    {t: T111 + 0.45, kind: 'stamp', db: -11},       // PASSED
    {t: T113 + 0.25, kind: 'slam', db: -13},        // the shield goes up
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
