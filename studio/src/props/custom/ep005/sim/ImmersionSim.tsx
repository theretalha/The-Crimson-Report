import React from 'react';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {L, absT, back, camAt, clamp01, eo, fmtInt, ioc, lerp, rnd, soft, win, type CamKey} from './simkit';
import {ASH, CREAM, ICE, INK, Meter, Plate, RED, WC, WIN, Window, YEL} from './simUi';

// EP 005, lines 35-43: how China printed 7 nm without EUV. One continuous shot: the blocked EUV question -> a drop of water falls into the
// gap under a DUV lens -> light refracts into the water (air vs water side by side, total internal reflection!) -> the wafer goes
// through the scanner several times (multi-patterning) -> the cost gauges and the die map -> "still, it prints chips".
const T35 = L(35), T36 = L(36), T37 = L(37), T38 = L(38), T39 = L(39), T40 = L(40), T41 = L(41), T42 = L(42), T43 = L(43), T44 = L(44);
export const IMM_FROM = T35, IMM_TO = T44;

const CAM: CamKey[] = [
  {t: T36 - 0.5, x: 0, y: -140, z: 1.0},
  {t: T37 + 0.2, x: 0, y: -150, z: 1.0},
  {t: T38 - 0.3, x: 0, y: -150, z: 1.0},
  {t: T38 + 1.3, x: -380, y: -150, z: 0.72},
  {t: T39 - 0.2, x: -380, y: -150, z: 0.72},
  {t: T44, x: -380, y: -150, z: 0.72},
];

// ------------------------------------------------------------------ the optics gap (side view). Origin = focus point on the wafer top.
const Gap: React.FC<{water: boolean; T: number; z: number; fillW: number; beam: number}> = ({water, T, z, fillW, beam}) => {
  const s = (px: number) => px / z;
  const rays = [-1, 1].flatMap((sg) => [
    {xb: sg * 55, xt: sg * 120, outer: false},
    {xb: sg * 140, xt: sg * 250, outer: true},
  ]);
  const flick = 0.75 + 0.25 * Math.sin(T * 41) * Math.sin(T * 23);
  return (
    <g>
      {/* wafer + chuck */}
      <rect x={-340} y={16} width={680} height={50} fill={KC.black3} stroke={CREAM} strokeWidth={s(3)} />
      <rect x={-340} y={0} width={680} height={16} fill={KC.cream3} stroke={INK} strokeWidth={s(3)} />
      {/* water meniscus (grows from the wafer upward) */}
      {water && (
        <g transform={`scale(1 ${Math.max(0.001, fillW)})`}>
          <path d="M -150 -60 Q -192 -30 -214 0 L 214 0 Q 192 -30 150 -60 Z" fill={ICE} opacity={0.42} />
          <path d="M -150 -60 Q -192 -30 -214 0 M 150 -60 Q 192 -30 214 0" fill="none" stroke={ICE} strokeWidth={s(3.5)} />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-110 + k * 55 + Math.sin(T * 2 + k) * 10} cy={-30 + Math.cos(T * 1.7 + k) * 10} r={4} fill={CREAM} opacity={0.35} />)}
        </g>
      )}
      {/* lens barrel + final element */}
      <path d="M -330 -430 L 330 -430 L 200 -140 L 152 -60 L -152 -60 L -200 -140 Z" fill="#15161C" stroke={CREAM} strokeWidth={s(4)} />
      <path d="M -150 -60 L 150 -60 L 176 -146 Q 0 -262 -176 -146 Z" fill={CREAM} opacity={0.2} stroke={CREAM} strokeWidth={s(3.5)} />
      <path d="M -120 -150 Q 0 -222 120 -150" fill="none" stroke={CREAM} strokeWidth={s(2)} opacity={0.5} />
      <text x={0} y={-340} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={40} letterSpacing={6} fill={CREAM} opacity={0.8}>193 NM LENS</text>
      {/* rays */}
      {rays.map((r, i) => {
        const top = {x: r.xt, y: -330}, bot = {x: r.xb, y: -60}, F = {x: 0, y: 0};
        const tir = !water && r.outer;                      // glass -> air beyond the critical angle: total internal reflection
        const refl = {x: bot.x + (bot.x - top.x) * 0.55, y: -60 - (-60 - top.y) * 0.55};
        const d = tir ? `M ${top.x} ${top.y} L ${bot.x} ${bot.y} L ${refl.x} ${refl.y}` : `M ${top.x} ${top.y} L ${bot.x} ${bot.y} L ${F.x} ${F.y}`;
        const off = -((T * 900 + i * 70) % 380);
        return (
          <g key={i} opacity={beam}>
            <path d={d} fill="none" stroke={tir ? ASH : RED} strokeWidth={s(tir ? 2 : 2)} opacity={tir ? 0.5 : 0.65} />
            <path d={d} fill="none" stroke={tir ? '#FFB48A' : '#FFE9CF'} strokeWidth={s(3.5)} strokeLinecap="round" strokeDasharray={`70 310`} strokeDashoffset={off} opacity={flick * (tir ? 0.5 : 1)} />
            {tir && <g transform={`translate(${bot.x} ${bot.y})`}><path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke={RED} strokeWidth={s(5)} strokeLinecap="round" /></g>}
          </g>
        );
      })}
      {/* the spot the light prints */}
      {beam > 0.1 && <ellipse cx={0} cy={-2} rx={water ? 26 : 52} ry={6} fill={RED} opacity={0.85 * beam * flick} />}
      {beam > 0.1 && <ellipse cx={0} cy={-2} rx={water ? 11 : 22} ry={3} fill="#FFF4DD" opacity={beam} />}
    </g>
  );
};

// ------------------------------------------------------------------ top-view wafer helpers
const WaferTop: React.FC<{cx: number; cy: number; R: number; T: number}> = ({cx, cy, R, T}) => {
  // multi-patterning: each pass sweeps a slit down the wafer and leaves lines offset by a quarter pitch
  const passes = [0, 1, 2, 3].map((i) => win(T, T40 + 0.4 + i * 1.5, T40 + 1.7 + i * 1.5, soft));
  const fade = 1 - win(T, T42 - 0.2, T42 + 0.5);
  const cur = passes.findIndex((p) => p < 1);
  const lines: React.ReactNode[] = [];
  const pitch = 44;
  for (let k = -8; k <= 8; k++) for (let i = 0; i < 4; i++) {
    const y = k * pitch + i * (pitch / 4);
    if (Math.abs(y) > R) continue;
    const half = Math.sqrt(R * R - y * y) - 6;
    const shown = (y + R) / (2 * R) <= passes[i];
    if (!shown) continue;
    lines.push(<line key={`${k}-${i}`} x1={cx - half} x2={cx + half} y1={cy + y} y2={cy + y} stroke={i % 2 ? RED : CREAM} strokeWidth={i < 2 ? 4 : 2.6} opacity={0.9} />);
  }
  const slit = cur >= 0 ? cy - R + 2 * R * passes[cur] : cy + R;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R + 14} fill={INK} opacity={0.6} />
      <circle cx={cx} cy={cy} r={R} fill="#1B1C22" stroke={CREAM} strokeWidth={4} />
      <g opacity={fade}>
        {lines}
        {cur >= 0 && passes[cur] > 0 && passes[cur] < 1 && <line x1={cx - R} x2={cx + R} y1={slit} y2={slit} stroke="#FFF4DD" strokeWidth={9} opacity={0.5 + 0.4 * Math.sin(T * 40)} />}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ the simulation
export const ImmersionSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const cam = camAt(CAM, T);
  const z = cam.z;
  const worldOn = win(T, T36 - 0.1, T36 + 0.5) * (1 - win(T, T39 - 0.1, T39 + 0.5));
  const aOn = win(T, T35 - 0.4, T35 + 0.3) * (1 - win(T, T36 - 0.1, T36 + 0.4));
  const cOn = win(T, T39 + 0.1, T39 + 0.8) * (1 - win(T, T44 + 0.2, T44 + 0.9));
  const stage = T < T36 ? 'THE PUZZLE' : T < T37 ? 'WATER IN THE GAP' : T < T38 ? 'DUV · 193 NM' : T < T39 ? 'AIR VS WATER' : T < T41 ? 'MULTI-PATTERNING' : T < T43 ? 'THE COST' : 'RESULT';

  const fillW = win(T, T36 + 0.9, T37 + 0.3, ioc);
  const beam = win(T, T37 + 0.1, T37 + 1.0);
  const airOn = win(T, T38 - 0.1, T38 + 0.6);
  const sh = {x: 0, y: 0};
  const w2 = (x: number, y: number) => ({x: WC.x + cam.ox + sh.x + (x - cam.x) * z, y: WC.y + cam.oy + sh.y + (y - cam.y) * z});

  const eff = lerp(193, 134, win(T, T38 + 0.4, T38 + 2.2, ioc));
  // die map
  const cols = 17;
  const defect = lerp(0.04, 0.42, win(T, T42 + 0.8, T42 + 3.6, ioc));
  const dieOn = win(T, T42 - 0.1, T42 + 0.6);
  const yieldV = lerp(0.92, 0.38, win(T, T42 + 2.2, T42 + 3.8, ioc));
  const chem = win(T, T42 + 0.8, T42 + 2.2, ioc) * 0.86, wear = win(T, T42 + 3.8, T42 + 5.0, ioc) * 0.82;

  return (
    <g>
      <Window id="immwin" T={T} hud={`LIVE · ${stage}`} right={stage === 'THE PUZZLE' ? '2019 → 2026' : 'DEEP ULTRAVIOLET · 193 NM'}>
        {/* ---------------- A: the puzzle (screen space) */}
        {aOn > 0 && (() => {
          const stamp = win(T, T35 + 3.2, T35 + 3.7, back), q = 0.6 + 0.4 * Math.abs(Math.sin(T * 3));
          return (
            <g opacity={aOn}>
              {/* EUV tool, kept out */}
              <g transform={`translate(380 ${WIN.y + 640}) scale(${0.8 + 0.2 * win(T, T35 - 0.3, T35 + 0.5, back)})`}>
                <rect x={-130} y={-360} width={260} height={360} fill={KC.cream2} stroke={INK} strokeWidth={6} />
                <rect x={-130} y={-360} width={260} height={62} fill={RED} stroke={INK} strokeWidth={6} />
                <text y={-314} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={36} letterSpacing={5} fill={CREAM}>EUV</text>
                <rect x={-84} y={-264} width={168} height={160} fill={KC.black3} stroke={INK} strokeWidth={5} />
                <circle cx={0} cy={-184} r={26 + 4 * Math.sin(T * 6)} fill={RED} opacity={0.5} />
                <g opacity={stamp} transform={`rotate(-12) scale(${1 + (1 - stamp) * 0.8})`}>
                  <rect x={-190} y={-210} width={380} height={86} fill="none" stroke={RED} strokeWidth={9} />
                  <text y={-148} textAnchor="middle" fontFamily={KF.stamp} fontSize={64} letterSpacing={4} fill={RED}>BLOCKED</text>
                </g>
                <text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={CREAM}>STAYED OUT AFTER 2019</text>
              </g>
              {/* barrier */}
              <line x1={760} y1={WIN.y + 70} x2={760} y2={WIN.y + WIN.h - 50} stroke={RED} strokeWidth={6} strokeDasharray="22 14" />
              {/* Chinese foundry, same chips anyway */}
              <g transform={`translate(1250 ${WIN.y + 640})`}>
                <rect x={-240} y={-250} width={480} height={250} fill={KC.cream2} stroke={INK} strokeWidth={6} />
                <rect x={-190} y={-340} width={56} height={92} fill={KC.cream3} stroke={INK} strokeWidth={5} />
                <rect x={-96} y={-310} width={56} height={62} fill={KC.cream3} stroke={INK} strokeWidth={5} />
                <rect x={-210} y={-190} width={420} height={92} fill={KC.black3} stroke={INK} strokeWidth={5} />
                {[-150, -50, 50, 150].map((x) => <rect key={x} x={x - 20} y={-176} width={40} height={64} fill={YEL} opacity={0.75} />)}
                <text y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={CREAM}>CHINESE FOUNDRIES</text>
              </g>
              <g transform={`translate(1250 ${WIN.y + 250}) scale(${0.9 + 0.1 * q})`} opacity={win(T, T35 + 2.8, T35 + 3.6, back)}>
                <text textAnchor="middle" fontFamily={KF.display} fontSize={230} fill={CREAM}>7 NM</text>
                <text x={0} y={80} textAnchor="middle" fontFamily={KF.display} fontSize={150} fill={RED}>?</text>
              </g>
            </g>
          );
        })()}

        {/* ---------------- B: side view of the optics gap, air vs water */}
        {worldOn > 0 && (
          <g opacity={worldOn} transform={`translate(${WC.x + cam.ox + sh.x} ${WC.y + cam.oy + sh.y}) scale(${z}) translate(${-cam.x} ${-cam.y})`}>
            <Gap water T={T} z={z} fillW={fillW} beam={beam} />
            {/* water drop falling from the supply pipe */}
            {(() => {
              const k = win(T, T36 + 0.1, T36 + 1.0, (n) => n * n);
              if (k <= 0 || k >= 1) return null;
              return <path d={`M ${-230 + 230 * k} ${-420 + 400 * k} q 10 -26 20 0 a 10 10 0 1 1 -20 0 z`} fill={ICE} stroke={CREAM} strokeWidth={2 / z} />;
            })()}
            <g opacity={airOn} transform="translate(-760 0)"><Gap water={false} T={T} z={z} fillW={0} beam={Math.max(beam, 0.001) * airOn} /></g>
            <text x={0} y={120} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={44} letterSpacing={6} fill={ICE}>PURE WATER</text>
            <text x={-760} y={120} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={44} letterSpacing={6} fill={CREAM} opacity={airOn}>AIR</text>
          </g>
        )}
        {worldOn > 0 && (() => {
          const a = win(T, T36 + 1.2, T36 + 1.8) * (1 - win(T, T37 + 2, T37 + 2.6));
          const b = win(T, T38 + 0.7, T38 + 1.4);
          const pAir = w2(-760 + 140, -60), pW = w2(140, -60);
          return (
            <g opacity={worldOn}>
              {a > 0 && <Plate x={pW.x + 120} y={pW.y - 130} title="PURE WATER" sub="FILLS THE GAP UNDER THE LENS" o={a} />}
              {b > 0 && <Plate x={pAir.x - 250} y={WIN.y + WIN.h - 120} title="AIR GAP" sub="OUTER RAYS REFLECT BACK" o={b} red />}
              {b > 0 && <Plate x={pW.x - 250} y={WIN.y + WIN.h - 120} title="WATER GAP" sub="OUTER RAYS REACH THE WAFER" o={b} />}
              {b > 0 && (
                <g transform={`translate(${WIN.x + WIN.w - 70} ${WIN.y + 92})`} opacity={b}>
                  <rect x={-470} y={-12} width={470} height={150} fill={INK} opacity={0.72} />
                  <text x={-20} y={72} textAnchor="end" fontFamily={KF.display} fontSize={104} fill={CREAM}>{fmtInt(eff)} NM</text>
                  <text x={-20} y={118} textAnchor="end" fontFamily={KF.mono} fontWeight={700} fontSize={17} letterSpacing={2} fill={YEL}>193 ÷ 1.44 = EFFECTIVE WAVELENGTH</text>
                </g>
              )}
            </g>
          );
        })()}

        {/* ---------------- C/D: top view, passes and costs */}
        {cOn > 0 && (() => {
          const cx = 520, cy = WIN.y + WIN.h / 2 + 10, R = 262;
          const pass = Math.max(1, Math.min(4, Math.floor((T - (T40 + 0.4)) / 1.5) + 1));
          const slow = win(T, T39 + 0.2, T39 + 0.9);
          const multi = win(T, T41, T41 + 0.7, back);
          return (
            <g opacity={cOn}>
              <WaferTop cx={cx} cy={cy} R={R} T={T} />
              {/* die map */}
              {dieOn > 0 && (
                <g opacity={dieOn}>
                  {Array.from({length: cols}).map((_, r) => Array.from({length: cols}).map((__, c) => {
                    const d = 2 * R / (cols + 0.8), x = cx + (c - (cols - 1) / 2) * d, y = cy + (r - (cols - 1) / 2) * d;
                    if (Math.hypot(x - cx, y - cy) > R - d * 0.55) return null;
                    const bad = rnd(r * 37 + c * 11 + 3) < defect;
                    return <rect key={r * 100 + c} x={x - d * 0.42} y={y - d * 0.42} width={d * 0.84} height={d * 0.84} fill={bad ? RED : '#E8E4DA'} opacity={bad ? 0.95 : 0.9} />;
                  }))}
                </g>
              )}
              {slow > 0 && T < T40 + 0.1 && <Plate x={900} y={WIN.y + 190} title="SLOWER THAN EUV" sub="DUV NEEDS MORE STEPS FOR FINE LINES" o={slow} />}
              {T >= T40 && T < T42 && (
                <g>
                  <g transform={`translate(900 ${WIN.y + 150})`}>
                    <rect x={-24} y={-20} width={600} height={230} fill={INK} opacity={0.62} />
                    <text x={0} y={120} fontFamily={KF.display} fontSize={190} fill={CREAM}>PASS {pass}</text>
                    <text x={0} y={174} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={RED}>SAME WAFER · SAME SCANNER</text>
                  </g>
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} transform={`translate(${900 + i * 150} ${WIN.y + 420})`} opacity={win(T, T40 + 0.4 + i * 1.5, T40 + 0.9 + i * 1.5)}>
                      <rect width={130} height={130} fill={INK} opacity={0.7} />
                      {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={14} x2={116} y1={16 + k * 24 + i * 6} y2={16 + k * 24 + i * 6} stroke={i % 2 ? RED : CREAM} strokeWidth={4} />)}
                      <text x={65} y={158} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={16} fill={CREAM}>{i + 1}</text>
                    </g>
                  ))}
                  {multi > 0 && <g transform={`translate(900 ${WIN.y + 690}) scale(${0.85 + 0.15 * multi})`} opacity={multi}><text fontFamily={KF.display} fontSize={96} fill={YEL}>MULTI-PATTERNING</text></g>}
                </g>
              )}
              {T >= T42 && (
                <g>
                  <Meter x={1010} y={WIN.y + 130} v={chem} label="CHEMICALS" text="↑ WASTE" color={YEL} o={win(T, T42 + 0.7, T42 + 1.2)} />
                  <Meter x={1250} y={WIN.y + 130} v={yieldV} label="CHIP YIELD" text="↓ LOWER" o={win(T, T42 + 2.1, T42 + 2.6)} />
                  <Meter x={1490} y={WIN.y + 130} v={wear} label="HARDWARE" text="↑ WEAR" color={ICE} o={win(T, T42 + 3.7, T42 + 4.2)} />
                  {(() => {
                    const k = win(T, T43 + 0.2, T43 + 0.7, back);
                    return k > 0 ? (
                      <g transform={`translate(1100 ${WIN.y + 640}) rotate(-6) scale(${1 + (1 - k) * 0.7})`} opacity={k}>
                        <rect x={-10} y={-82} width={560} height={124} fill="none" stroke={CREAM} strokeWidth={8} />
                        <text x={270} y={22} textAnchor="middle" fontFamily={KF.stamp} fontSize={84} letterSpacing={4} fill={CREAM}>STILL PRINTS</text>
                      </g>
                    ) : null;
                  })()}
                </g>
              )}
            </g>
          );
        })()}
      </Window>
    </g>
  );
};

export const immersionEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'whoosh', db: -22, v: 1}];
  const abs: Ev[] = [
    {t: T35 + 3.2, kind: 'stamp', db: -11},         // EUV BLOCKED
    {t: T41 + 0.1, kind: 'slam', db: -15},          // MULTI-PATTERNING
    {t: T43 + 0.25, kind: 'stamp', db: -11},        // STILL PRINTS
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
