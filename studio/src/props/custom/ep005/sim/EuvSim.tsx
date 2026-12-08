import React from 'react';
import {staticFile} from 'remotion';
import {C as KC, F as KF} from '../../../../kit/theme';
import type {CustomProp, Ev} from '../../kit';
import {
  L, absT, back, camAt, clamp01, eo, fmtInt, ioc, lerp, polyAt, polyLen, polyUpTo, rnd, soft, sw, toPath, win, add, mul, sub, unit, len,
  type CamKey, type V,
} from './simkit';
import {BEYOND, CAB, CENTRAL_B, IF, MIRRORS, RAYS, VESSEL, WAFER, collectorArc, mirror} from './euvGeom';

// ONE continuous camera move through the whole EUV machine, driven by the narration clock (EP 005, lines 16-34).
// Exterior + a city bus for scale -> the doors slide open -> the camera dives into the cutaway -> tin droplets stream, two laser
// pulses (slow motion) make 13.5 nm plasma -> an ellipsoidal collector focuses it -> glass would swallow it -> the mirror chain
// carries it to the wafer. Everything is a function of absolute episode time, so the scene cuts do not interrupt the shot.

const INK = KC.black, CREAM = KC.cream, RED = KC.crimson, ASH = KC.ash;
const WIN = {x: 80, y: 246, w: 1760, h: 744};
const WC = {x: WIN.x + WIN.w / 2, y: WIN.y + WIN.h / 2};

// ---------------------------------------------------------------- timeline (absolute seconds from the narration timing)
const T16 = L(16), T17 = L(17), T18 = L(18), T19 = L(19), T20 = L(20), T21 = L(21), T22 = L(22), T23 = L(23), T24 = L(24), T25 = L(25), T26 = L(26), T27 = L(27), T28 = L(28), T29 = L(29), T30 = L(30);
export const EUV_FROM = T16;
export const EUV_TO = L(31);

const CAM: CamKey[] = [
  {t: T16 - 1, x: 1100, y: 330, z: 0.2},
  {t: T17, x: 1100, y: 330, z: 0.2},
  {t: T17 + 2.6, x: -1000, y: 330, z: 0.19, e: soft},          // a slow pan left to take in the bus
  {t: T18 + 0.4, x: -1000, y: 330, z: 0.19},
  {t: T18 + 3.6, x: 1100, y: 0, z: 0.5, e: soft},              // one long, gentle dive while the doors open
  {t: T19 - 0.3, x: 0, y: -150, z: 1.0, e: soft},              // the light source, droplets and plasma in one frame
  {t: T19 + 1.0, x: 0, y: -50, z: 1.9, e: soft},               // closer, for the slow-motion pulses
  {t: T20 - 0.2, x: 0, y: -40, z: 2.0},
  {t: T20 + 1.8, x: 60, y: -40, z: 1.3, e: soft},              // plasma blooms, we ease back
  {t: T21 + 0.3, x: 300, y: -120, z: 1.0, e: soft},            // follow the light out of the collector
  {t: T22 - 0.1, x: 520, y: -150, z: 0.95},
  {t: T22 + 1.2, x: 700, y: -210, z: 1.2, e: soft},            // lens blocks the beam
  {t: T23, x: 1000, y: -260, z: 0.9, e: soft},
  {t: T23 + 2.6, x: 1900, y: -330, z: 0.85, e: soft},          // illuminator and reticle
  {t: T23 + 4.4, x: 2335, y: 190, z: 0.85, e: soft},           // projection mirrors
  {t: T24 - 0.2, x: 2335, y: 520, z: 1.0},
  {t: T24 + 1.4, x: 2335, y: 700, z: 1.8, e: soft},            // the wafer
  {t: T25 + 0.2, x: 2335, y: 700, z: 1.8},
  {t: T25 + 2.4, x: 1120, y: 80, z: 0.4, ox: -140, e: soft},   // pull back
  {t: T26 + 0.6, x: 1120, y: 80, z: 0.36, ox: -200},
  {t: T27 + 0.4, x: 1120, y: 80, z: 0.36, ox: -200},
  {t: T28 - 0.3, x: 1120, y: 80, z: 0.36, ox: -200},
  {t: T28 + 1.4, x: -20, y: -40, z: 0.85, e: soft},            // unbolt the light box
  {t: T30, x: -20, y: -40, z: 0.85},
  {t: EUV_TO + 1, x: -20, y: -40, z: 0.9},
];

// ---------------------------------------------------------------- droplet clock (slow motion for "lasers blast each droplet twice")
const SLOW0 = T19 - 0.3, SLOW1 = T20 - 0.1;
const speedAt = (T: number) => 1 - 0.9 * win(T, SLOW0, SLOW0 + 0.6, soft) * (1 - win(T, SLOW1, SLOW1 + 0.7, soft));
const STEP = 1 / 60, TAU: number[] = [0];
for (let i = 1; i <= 140 * 60; i++) TAU.push(TAU[i - 1] + speedAt((i - 0.5) * STEP) * STEP);
const tauAt = (T: number) => { const x = Math.max(0, T) / STEP, i = Math.min(TAU.length - 2, Math.floor(x)); return lerp(TAU[i], TAU[i + 1], x - i); };

const NOZZLE_Y = -440, VY = 420, SPACING = 0.13;
const AGE_PRE = (-NOZZLE_Y - 52) / VY, AGE_HIT = -NOZZLE_Y / VY;

type Drop = {k: number; age: number; y: number; pre: number; b: number};
const drops = (tau: number): Drop[] => {
  const out: Drop[] = [];
  const k1 = Math.floor(tau / SPACING), k0 = k1 - Math.ceil((AGE_HIT + 0.75) / SPACING);
  for (let k = k0; k <= k1; k++) {
    const age = tau - k * SPACING;
    if (age < 0) continue;
    out.push({k, age, y: NOZZLE_Y + VY * age, pre: clamp01((age - AGE_PRE) / (AGE_HIT - AGE_PRE)), b: age - AGE_HIT});
  }
  return out;
};

// ---------------------------------------------------------------- small drawing helpers
const Bolt: React.FC<{x: number; y: number; r: number; z: number}> = ({x, y, r, z}) => (
  <g><circle cx={x} cy={y} r={r} fill={KC.cream3} stroke={INK} strokeWidth={sw(2.5, z)} /><line x1={x - r * 0.6} y1={y} x2={x + r * 0.6} y2={y} stroke={INK} strokeWidth={sw(2, z)} /></g>
);

const Bus: React.FC<{x: number; yFloor: number; h: number; z: number; squash: number}> = ({x, yFloor, h, z, squash}) => {
  const W = h * 0.8;
  const s = (px: number) => sw(px, z);
  return (
    <g transform={`translate(${x} ${yFloor}) scale(1 ${squash}) translate(${-W / 2} ${-h})`}>
      <ellipse cx={W / 2} cy={h + 20} rx={W * 0.62} ry={60} fill={INK} opacity={0.35} />
      {/* tyres peeking out under the body */}
      <rect x={-W * 0.025} y={h * 0.8} width={W * 0.1} height={h * 0.2} rx={40} fill={INK} stroke={ASH} strokeWidth={s(3)} />
      <rect x={W * 0.925} y={h * 0.8} width={W * 0.1} height={h * 0.2} rx={40} fill={INK} stroke={ASH} strokeWidth={s(3)} />
      <rect x={0} y={0} width={W} height={h * 0.93} rx={170} fill={CREAM} stroke={INK} strokeWidth={s(5)} />
      <rect x={0} y={h * 0.5} width={W} height={h * 0.055} fill={RED} stroke={INK} strokeWidth={s(4)} />
      {/* destination sign */}
      <rect x={W * 0.18} y={h * 0.035} width={W * 0.64} height={h * 0.085} rx={24} fill={INK} stroke={INK} strokeWidth={s(4)} />
      <text x={W / 2} y={h * 0.098} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={h * 0.055} letterSpacing={h * 0.006} fill="#F2D03B">CITY BUS</text>
      {/* windscreen */}
      <rect x={W * 0.07} y={h * 0.15} width={W * 0.86} height={h * 0.33} rx={60} fill="#17181C" stroke={INK} strokeWidth={s(5)} />
      <path d={`M ${W * 0.2} ${h * 0.47} L ${W * 0.38} ${h * 0.16} L ${W * 0.46} ${h * 0.16} L ${W * 0.28} ${h * 0.47} Z`} fill={CREAM} opacity={0.1} />
      <path d={`M ${W * 0.5} ${h * 0.46} Q ${W * 0.64} ${h * 0.3} ${W * 0.78} ${h * 0.4}`} fill="none" stroke={CREAM} strokeWidth={s(3)} opacity={0.5} />
      {/* grille, lamps, bumper, plate */}
      <rect x={W * 0.3} y={h * 0.62} width={W * 0.4} height={h * 0.14} rx={30} fill={KC.black3} stroke={INK} strokeWidth={s(4)} />
      {[0.66, 0.7, 0.74].map((yy) => <line key={yy} x1={W * 0.33} y1={h * yy} x2={W * 0.67} y2={h * yy} stroke={ASH} strokeWidth={s(3)} />)}
      <circle cx={W * 0.16} cy={h * 0.68} r={h * 0.045} fill="#F2D03B" stroke={INK} strokeWidth={s(4)} />
      <circle cx={W * 0.84} cy={h * 0.68} r={h * 0.045} fill="#F2D03B" stroke={INK} strokeWidth={s(4)} />
      <rect x={W * 0.04} y={h * 0.82} width={W * 0.92} height={h * 0.07} rx={30} fill={KC.cream3} stroke={INK} strokeWidth={s(4)} />
      <rect x={W * 0.4} y={h * 0.775} width={W * 0.2} height={h * 0.04} fill={CREAM} stroke={INK} strokeWidth={s(3)} />
      {/* mirrors */}
      <line x1={0} y1={h * 0.3} x2={-W * 0.07} y2={h * 0.28} stroke={INK} strokeWidth={s(8)} />
      <rect x={-W * 0.1} y={h * 0.2} width={W * 0.045} height={h * 0.16} rx={14} fill={KC.black3} stroke={INK} strokeWidth={s(4)} />
      <line x1={W} y1={h * 0.3} x2={W * 1.07} y2={h * 0.28} stroke={INK} strokeWidth={s(8)} />
      <rect x={W * 1.055} y={h * 0.2} width={W * 0.045} height={h * 0.16} rx={14} fill={KC.black3} stroke={INK} strokeWidth={s(4)} />
    </g>
  );
};

const Lens: React.FC<{c: V; ang: number; z: number}> = ({c, ang, z}) => (
  <g transform={`translate(${c.x} ${c.y}) rotate(${(ang * 180) / Math.PI})`}>
    <path d="M 0 -120 Q 46 0 0 120 Q -46 0 0 -120 Z" fill={KC.cream} opacity={0.28} stroke={CREAM} strokeWidth={sw(4, z)} />
    <path d="M -4 -92 Q 14 0 -4 92" fill="none" stroke={CREAM} strokeWidth={sw(2.5, z)} opacity={0.7} />
    <rect x={-8} y={-146} width={16} height={26} fill={ASH} stroke={INK} strokeWidth={sw(3, z)} />
    <rect x={-8} y={120} width={16} height={26} fill={ASH} stroke={INK} strokeWidth={sw(3, z)} />
  </g>
);

// ---------------------------------------------------------------- the simulation
export const EuvSim: CustomProp['Comp'] = ({f, it}) => {
  const T = absT(f, it.T0);
  const cam = camAt(CAM, T);
  const z = cam.z;
  const shx = 0, shy = 0;
  const tau = tauAt(T);
  const ds = drops(tau);
  const s = (px: number) => sw(px, z);

  // exterior only while it can be seen
  const showExt = T < T18 + 4.4;
  const doors = win(T, T18 + 0.5, T18 + 2.3, soft);           // 0 closed .. 1 open
  const busIn = win(T, T17, T17 + 1.6, eo);
  const busSquash = 1 - 0.035 * Math.max(0, Math.sin(clamp01((T - (T17 + 1.4)) / 0.6) * Math.PI)) * (T > T17 + 1.4 ? 1 : 0);

  // flashes: strongest burst glow right now
  const bursts = ds.filter((d) => d.b >= 0 && d.b < 0.7);
  const glow = bursts.reduce((m, d) => Math.max(m, Math.exp(-d.b * (T > SLOW0 && T < SLOW1 + 0.5 ? 2.2 : 5))), 0);
  const plasmaOn = win(T, T18 + 2.4, T18 + 3.2);
  const slowNow = T > SLOW0 && T < SLOW1 + 0.5;
  const hot = plasmaOn * (0.72 + 0.28 * glow);
  const laserFlash = ds.some((d) => (d.age >= AGE_PRE && d.age < AGE_PRE + 0.018) || (d.b >= 0 && d.b < 0.022)) ? 1 : 0;
  const focus = ds.reduce((m: Drop | null, d) => (!m || Math.abs(d.age - AGE_HIT) < Math.abs(m.age - AGE_HIT) ? d : m), null);
  const pulse1 = !!focus && focus.age >= AGE_PRE - 0.012 && focus.b < 0;
  const pulse2 = !!focus && focus.b >= 0 && focus.b < 0.16;
  const mainFlash = ds.some((d) => d.b >= 0 && d.b < 0.022) ? 1 : 0;
  const preFlash = ds.some((d) => d.age >= AGE_PRE && d.age < AGE_PRE + 0.018) ? 1 : 0;

  // module unbolt (line 28)
  const unbolt = win(T, T28 + 0.15, T28 + 1.1, back);
  const modX = -280 * unbolt;

  // ---- ray bookkeeping
  const collGain = 0.22 + 0.78 * win(T, T20, T20 + 0.9) * plasmaOn;
  const lensPresence = win(T, T22 + 0.05, T22 + 0.7, back) * (1 - win(T, T23, T23 + 0.7, ioc));
  const beyondGain = Math.max(win(T, T22, T22 + 0.6), win(T, T23, T23 + 1.0));
  const lensDist = len(sub(CENTRAL_B[1], IF)) * 0.42;
  const lensC = polyAt(CENTRAL_B, lensDist);
  const lensAng = Math.atan2(CENTRAL_B[1].y - IF.y, CENTRAL_B[1].x - IF.x);
  const pulseSpeed = 1500, dash = 80, gap = 300;
  const flick = 0.88 + 0.12 * Math.sin(T * 9);

  // wafer scanning
  const scanOn = win(T, T23 + 3.2, T23 + 4.0);
  const reticleOff = Math.sin(T * 3.4) * 46 * scanOn;
  const waferOff = -Math.sin(T * 3.4) * 11.5 * scanOn;

  // ------------------------------------------------ world -> screen (for the callouts)
  const w2s = (v: V): V => ({x: WC.x + cam.ox + shx + (v.x - cam.x) * z, y: WC.y + cam.oy + shy + (v.y - cam.y) * z});

  return (
    <g>
      <defs>
        <clipPath id="euvwin"><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={18} /></clipPath>
        <radialGradient id="plasmaGlow"><stop offset="0%" stopColor="#FFF4DD" stopOpacity={1} /><stop offset="28%" stopColor="#FF6A4D" stopOpacity={0.85} /><stop offset="70%" stopColor={RED} stopOpacity={0.25} /><stop offset="100%" stopColor={RED} stopOpacity={0} /></radialGradient>
        <pattern id="euvgrid" width={200} height={200} patternUnits="userSpaceOnUse">
          <path d="M 200 0 L 0 0 0 200" fill="none" stroke={CREAM} strokeOpacity={0.06} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </pattern>
      </defs>

      {/* window plate */}
      <rect x={WIN.x - 8} y={WIN.y - 8} width={WIN.w + 16} height={WIN.h + 16} rx={24} fill={INK} opacity={0.5} />
      <g clipPath="url(#euvwin)">
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#0B0C10" />
        <g transform={`translate(${WC.x + cam.ox + shx} ${WC.y + cam.oy + shy}) rotate(${cam.rot}) scale(${z}) translate(${-cam.x} ${-cam.y})`}>
          <rect x={-8000} y={-4000} width={16000} height={8000} fill="url(#euvgrid)" />

          {/* ---------------- INTERIOR: vacuum vessel */}
          <g>
            <rect x={VESSEL.x0} y={VESSEL.y0} width={VESSEL.x1 - VESSEL.x0} height={VESSEL.y1 - VESSEL.y0} rx={40} fill="#101116" stroke={CREAM} strokeWidth={s(4)} opacity={0.95} />
            <rect x={VESSEL.x0 + 22} y={VESSEL.y0 + 22} width={VESSEL.x1 - VESSEL.x0 - 44} height={VESSEL.y1 - VESSEL.y0 - 44} rx={28} fill="none" stroke={CREAM} strokeOpacity={0.14} strokeWidth={s(2)} strokeDasharray={`${s(10)} ${s(10)}`} />

            {/* ---- light source module (moves on unbolt) */}
            <g transform={`translate(${modX} 0)`}>
              <rect x={-440} y={-560} width={880} height={1000} rx={26} fill="#15161C" stroke={CREAM} strokeWidth={s(4)} />
              {[[-415, -535], [415, -535], [-415, 415], [415, 415]].map(([bx, by], i) => <Bolt key={i} x={bx} y={by - unbolt * 70 * (i < 2 ? 1 : 0.6)} r={14} z={z} />)}
              {/* nozzle */}
              <g>
                <rect x={-56} y={-560} width={112} height={74} fill={ASH} stroke={INK} strokeWidth={s(3)} />
                <path d={`M -56 -486 L -14 ${NOZZLE_Y + 6} L 14 ${NOZZLE_Y + 6} L 56 -486 Z`} fill={KC.cream3} stroke={INK} strokeWidth={s(3)} />
              </g>
              {/* tin catcher */}
              <path d="M -90 330 L -30 410 L 30 410 L 90 330 Z" fill={ASH} stroke={INK} strokeWidth={s(3)} />
              {/* collector (ellipse, foci at the plasma and at IF) */}
              <path d={toPath(collectorArc())} fill="none" stroke={INK} strokeWidth={s(22)} strokeLinecap="round" />
              <path d={toPath(collectorArc())} fill="none" stroke={CREAM} strokeWidth={s(11)} strokeLinecap="round" opacity={0.95} />
              <path d={toPath(collectorArc())} fill="none" stroke={RED} strokeWidth={s(3)} strokeLinecap="round" opacity={0.5 + 0.5 * glow} />
              {/* two laser beams from the CO2 laser */}
              <rect x={-900} y={-46} width={110} height={92} rx={10} fill={KC.black3} stroke={CREAM} strokeWidth={s(3)} />
              {slowNow ? (
                <g>
                  <line x1={-790} y1={-52} x2={-12} y2={-52} stroke={RED} strokeWidth={s(preFlash ? 5 : 1.2)} opacity={preFlash ? 1 : 0.22} />
                  <line x1={-790} y1={0} x2={-12} y2={0} stroke={RED} strokeWidth={s(mainFlash ? 9 : 1.4)} opacity={mainFlash ? 1 : 0.22} />
                  {(preFlash || mainFlash) ? <circle cx={-790} cy={-26} r={26} fill={RED} opacity={0.6} /> : null}
                </g>
              ) : (
                <g opacity={plasmaOn}>
                  {[-52, 0].map((ly) => (
                    <g key={ly}>
                      <line x1={-790} y1={ly} x2={-12} y2={ly} stroke={RED} strokeWidth={s(2.2)} opacity={0.5} />
                      <line x1={-790} y1={ly} x2={-12} y2={ly} stroke="#FFE9CF" strokeWidth={s(3.4)} strokeLinecap="round" strokeDasharray="70 230" strokeDashoffset={-((T * 900 + (ly ? 0 : 150)) % 300)} opacity={0.85} />
                    </g>
                  ))}
                </g>
              )}
              {/* rays P -> collector -> IF */}
              {RAYS.map((r, j) => {
                const A = r.pts.slice(0, 3);
                const a = polyLen(A);
                return (
                  <g key={j} opacity={collGain}>
                    <path d={toPath(A)} fill="none" stroke={RED} strokeWidth={s(1.6)} opacity={0.55} />
                    <path d={toPath(A)} fill="none" stroke="#FFE9CF" strokeWidth={s(3)} strokeLinecap="round" strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-(T * pulseSpeed + j * 90) % (dash + gap)} opacity={flick} />
                  </g>
                );
              })}
              {/* plasma */}
              {plasmaOn > 0 && (
                <g opacity={plasmaOn}>
                  <circle cx={0} cy={0} r={(30 + (slowNow ? 46 : 110) * hot)} fill="url(#plasmaGlow)" opacity={0.5 + 0.5 * hot} />
                  <circle cx={0} cy={0} r={6 + (slowNow ? 9 : 20) * hot} fill="#FFF7EA" />
                  {bursts.slice(-3).map((d) => {
                    const slow = T > SLOW0 && T < SLOW1 + 0.5;
                    const bb = slow ? d.b / 3.2 : d.b;
                    return (
                      <circle key={'r' + d.k} cx={0} cy={0} r={24 + bb * 520} fill="none" stroke="#FFD9B8" strokeWidth={s(2.5)} opacity={Math.max(0, 1 - bb / 0.28) * 0.75} />
                    );
                  })}
                  {bursts.map((d) => {
                    const slow = T > SLOW0 && T < SLOW1 + 0.5;
                    const bb = slow ? d.b / 3.2 : d.b;
                    const fadeIn = clamp01(bb / 0.05), fadeOut = Math.pow(Math.max(0, 1 - bb / 0.7), 1.6);
                    return (
                      <g key={d.k}>
                        {Array.from({length: 8}).map((_, p) => {
                          const a = rnd(d.k * 17 + p) * Math.PI * 2, v = 70 + rnd(d.k * 31 + p * 7) * 230;
                          const dist = (v * (1 - Math.exp(-3.2 * bb))) / 3.2 * 2.2;
                          const r0 = sw(2.5 + rnd(d.k * 5 + p) * 3.5, z);
                          return <circle key={p} cx={Math.cos(a) * dist} cy={Math.sin(a) * dist} r={r0} fill={p % 3 ? '#FFB48A' : '#FFF7EA'} opacity={fadeIn * fadeOut * 0.9} />;
                        })}
                      </g>
                    );
                  })}
                </g>
              )}
              {/* droplet stream (drawn over the glow so the flattening is visible) */}
              {ds.map((d) => {
                if (d.b >= 0) return null;
                const flat = d.pre * d.pre;
                const born = clamp01(d.age / 0.1), die = 1 - clamp01((d.age - (AGE_HIT - 0.035)) / 0.035);
                const k = born * born * (3 - 2 * born) * die;                 // smoothstep in at the nozzle, out into the plasma
                const rx = (10 + 30 * flat) * k, ry = Math.max(2, (10 + (slowNow ? 0 : 6) - 8 * flat) * k);
                return (
                  <g key={d.k} opacity={k}>
                    {!slowNow && flat < 0.05 && <line x1={0} y1={d.y - 46} x2={0} y2={d.y - 8} stroke={CREAM} strokeWidth={s(3)} strokeLinecap="round" opacity={0.28} />}
                    <ellipse cx={0} cy={d.y} rx={rx} ry={ry} fill={CREAM} stroke={INK} strokeWidth={s(1.5)} />
                  </g>
                );
              })}
            </g>

            {/* ---- rays beyond IF */}
            {BEYOND.map((B, j) => {
              const full = polyLen(B);
              const cut = lerp(full, lensDist * (0.94 + 0.1 * (j % 2)), lensPresence);
              const Bc = polyUpTo(B, cut);
              return (
                <g key={j} opacity={beyondGain}>
                  <path d={toPath(Bc)} fill="none" stroke={RED} strokeWidth={s(1.6)} opacity={0.55} />
                  <path d={toPath(Bc)} fill="none" stroke="#FFE9CF" strokeWidth={s(3)} strokeLinecap="round" strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-(T * pulseSpeed + j * 90 - 700) % (dash + gap)} opacity={flick} />
                </g>
              );
            })}

            {/* ---- mirror chain */}
            {MIRRORS.map((m) => {
              const a = add(m.at, mul(m.tau, -m.half)), b = add(m.at, mul(m.tau, m.half));
              const ctrl = add(m.at, mul(m.n, -m.half * 0.34));
              const isR = m.kind === 'reticle';
              const off = isR ? mul(m.tau, reticleOff) : {x: 0, y: 0};
              const d = isR ? `M ${a.x} ${a.y} L ${b.x} ${b.y}` : `M ${a.x} ${a.y} Q ${ctrl.x} ${ctrl.y} ${b.x} ${b.y}`;
              const lit = m.kind === 'proj' || m.kind === 'illum' ? 1 : 1;
              return (
                <g key={m.id} transform={`translate(${off.x} ${off.y})`} opacity={lit}>
                  <path d={d} fill="none" stroke={INK} strokeWidth={s(isR ? 22 : 20)} strokeLinecap="round" />
                  <path d={d} fill="none" stroke={isR ? KC.cream3 : CREAM} strokeWidth={s(isR ? 14 : 10)} strokeLinecap="round" />
                  {isR && Array.from({length: 11}).map((_, i) => {
                    const q = add(m.at, mul(m.tau, (i - 5) * (m.half / 6)));
                    return <line key={i} x1={q.x} y1={q.y} x2={q.x - m.n.x * 22} y2={q.y - m.n.y * 22} stroke={INK} strokeWidth={s(2.5)} />;
                  })}
                  <line x1={m.at.x} y1={m.at.y} x2={m.at.x - m.n.x * 70} y2={m.at.y - m.n.y * 70} stroke={ASH} strokeWidth={s(6)} />
                </g>
              );
            })}

            {/* ---- wafer stage */}
            <g transform={`translate(${waferOff} 0)`}>
              <rect x={WAFER.x - 230} y={WAFER.y + 20} width={460} height={64} rx={10} fill={KC.black3} stroke={CREAM} strokeWidth={s(3)} />
              {[-190, -110, -30, 50, 130, 210].map((dx) => <line key={dx} x1={WAFER.x + dx} y1={WAFER.y + 34} x2={WAFER.x + dx} y2={WAFER.y + 72} stroke={CREAM} strokeWidth={s(2)} opacity={0.35} />)}
              <rect x={WAFER.x - 120} y={WAFER.y + 36} width={240} height={26} rx={6} fill="#23242B" stroke={ASH} strokeWidth={s(2.5)} />
              <rect x={WAFER.x - 170} y={WAFER.y + 4} width={340} height={14} rx={6} fill={KC.cream3} stroke={INK} strokeWidth={s(3)} />
              {win(T, T24 - 0.5, T24 + 1.5) > 0 && <circle cx={WAFER.x} cy={WAFER.y} r={11 + 30 * (0.5 + 0.5 * Math.sin(T * 40))} fill={RED} opacity={0.55 * win(T, T23 + 3.4, T24)} />}
            </g>

            {/* ---- glass lens that swallows the beam */}
            {lensPresence > 0.02 && (
              <g opacity={Math.min(1, lensPresence * 1.4)} transform={`translate(0 ${(1 - lensPresence) * -260})`}>
                <Lens c={lensC} ang={lensAng} z={z} />
                {Array.from({length: 9}).map((_, p) => {
                  const age = ((T * 2.2 + p / 9) % 1);
                  const back = sub(IF, lensC);
                  const dir = unit(back);
                  const q = add(lensC, add(mul(dir, 18 + age * 90), mul({x: -dir.y, y: dir.x}, (rnd(p + 3) - 0.5) * 110)));
                  return <rect key={p} x={q.x - 5} y={q.y - 5} width={10} height={10} fill="#FFB48A" opacity={1 - age} />;
                })}
              </g>
            )}
          </g>

          {/* ---------------- EXTERIOR: cabinet, doors, floor and the bus */}
          {showExt && (
            <g>
              {/* floor */}
              <line x1={-6200} y1={CAB.y1} x2={4300} y2={CAB.y1} stroke={CREAM} strokeWidth={s(4)} />
              <rect x={-6200} y={CAB.y1} width={10500} height={160} fill={CREAM} opacity={0.05} />
              <ellipse cx={(CAB.x0 + CAB.x1) / 2} cy={CAB.y1 + 24} rx={3000} ry={44} fill={INK} opacity={0.35} />

              {/* cabinet body with an opening onto the interior */}
              <path
                d={`M ${CAB.x0} ${CAB.y0} H ${CAB.x1} V ${CAB.y1} H ${CAB.x0} Z M ${VESSEL.x0 - 40} ${VESSEL.y0 - 40} V ${VESSEL.y1 + 40} H ${VESSEL.x1 + 40} V ${VESSEL.y0 - 40} Z`}
                fill={KC.cream2} stroke={INK} strokeWidth={s(5)} fillRule="evenodd"
              />
              <rect x={CAB.x0} y={CAB.y0} width={CAB.x1 - CAB.x0} height={150} fill={RED} stroke={INK} strokeWidth={s(5)} />
              <text x={CAB.x0 + 120} y={CAB.y0 + 112} fontFamily={KF.head} fontWeight={700} fontSize={110} letterSpacing={14} fill={CREAM}>EUV SCANNER</text>
              {[-1000, 0, 1000, 2000, 3000].map((px) => <line key={px} x1={px} y1={CAB.y0 + 150} x2={px} y2={VESSEL.y0 - 40} stroke={INK} strokeWidth={s(2.5)} opacity={0.5} />)}
              {[-1000, 0, 1000, 2000, 3000].map((px) => <line key={px} x1={px} y1={VESSEL.y1 + 40} x2={px} y2={CAB.y1} stroke={INK} strokeWidth={s(2.5)} opacity={0.5} />)}
              {Array.from({length: 14}).map((_, i) => <line key={i} x1={CAB.x0 + 120} y1={VESSEL.y1 + 190 + i * 62} x2={CAB.x0 + 620} y2={VESSEL.y1 + 190 + i * 62} stroke={INK} strokeWidth={s(3)} opacity={0.4} />)}
              {Array.from({length: 14}).map((_, i) => <line key={i} x1={CAB.x1 - 620} y1={VESSEL.y1 + 190 + i * 62} x2={CAB.x1 - 120} y2={VESSEL.y1 + 190 + i * 62} stroke={INK} strokeWidth={s(3)} opacity={0.4} />)}
              {[0, 1, 2].map((i) => <circle key={i} cx={CAB.x0 + 200 + i * 130} cy={CAB.y0 + 330} r={34} fill={i === 0 ? RED : KC.cream3} stroke={INK} strokeWidth={s(4)} opacity={i === 0 ? 0.55 + 0.45 * Math.sin(T * 4) : 1} />)}
              {/* hazard strip */}
              {Array.from({length: 60}).map((_, i) => <path key={i} d={`M ${CAB.x0 + i * 90} ${CAB.y1 - 70} l 45 0 l -35 70 l -45 0 Z`} fill={i % 2 ? INK : '#F2D03B'} opacity={0.9} />)}
              <rect x={CAB.x0} y={CAB.y0} width={CAB.x1 - CAB.x0} height={CAB.y1 - CAB.y0} fill="none" stroke={INK} strokeWidth={s(6)} />

              {/* sliding doors */}
              {([[VESSEL.x0 - 40, (VESSEL.x0 + VESSEL.x1) / 2, -1], [(VESSEL.x0 + VESSEL.x1) / 2, VESSEL.x1 + 40, 1]] as [number, number, number][]).map(([xa, xb, sgn], i) => {
                const anchor = sgn < 0 ? xa : xb;
                const sc = 1 - 0.94 * doors;
                return (
                  <g key={i} transform={`translate(${anchor} 0) scale(${sc} 1) translate(${-anchor} 0)`}>
                    <rect x={xa} y={VESSEL.y0 - 40} width={xb - xa} height={VESSEL.y1 - VESSEL.y0 + 80} fill={KC.cream3} stroke={INK} strokeWidth={s(5)} />
                    <rect x={xa + 50} y={VESSEL.y0 + 10} width={xb - xa - 100} height={VESSEL.y1 - VESSEL.y0 - 60} fill="none" stroke={INK} strokeWidth={s(3)} opacity={0.5} />
                    <rect x={sgn < 0 ? xb - 90 : xa + 50} y={60} width={40} height={360} rx={18} fill={INK} />
                    <text x={(xa + xb) / 2} y={VESSEL.y0 + 160} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={140} letterSpacing={18} fill={INK} opacity={0.35}>{sgn < 0 ? 'VACUUM' : 'CHAMBER'}</text>
                  </g>
                );
              })}

              {/* city bus + height marks */}
              <g transform={`translate(${-3300 * (1 - busIn)} 0)`}>
                <Bus x={-3050} yFloor={CAB.y1} h={CAB.y1 - CAB.y0} z={z} squash={busSquash} />
              </g>
              {(() => {
                const p = win(T, T17 + 1.0, T17 + 2.1, ioc);
                if (p <= 0) return null;
                return (
                  <g>
                    <line x1={-3150} y1={CAB.y0} x2={lerp(-3150, CAB.x0 + 40, p)} y2={CAB.y0} stroke="#F2D03B" strokeWidth={s(3)} strokeDasharray={`${s(14)} ${s(10)}`} />
                    <line x1={-1560} y1={CAB.y0} x2={-1560} y2={lerp(CAB.y0, CAB.y1, p)} stroke="#F2D03B" strokeWidth={s(4)} />
                    <path d={`M -1590 ${CAB.y0 + 60} L -1560 ${CAB.y0} L -1530 ${CAB.y0 + 60}`} fill="none" stroke="#F2D03B" strokeWidth={s(4)} opacity={p} />
                    <path d={`M -1590 ${CAB.y1 - 60} L -1560 ${CAB.y1} L -1530 ${CAB.y1 - 60}`} fill="none" stroke="#F2D03B" strokeWidth={s(4)} opacity={p > 0.95 ? 1 : 0} />
                  </g>
                );
              })()}
            </g>
          )}
        </g>

        {/* ---------------- screen-space overlays */}
        <Overlays T={T} z={z} w2s={w2s} unbolt={unbolt} pulse1={pulse1} pulse2={pulse2} />
      </g>

      {/* window furniture */}
      <g fill="none" stroke={CREAM} strokeWidth={3} opacity={0.65}>
        {[[WIN.x, WIN.y, 1, 1], [WIN.x + WIN.w, WIN.y, -1, 1], [WIN.x, WIN.y + WIN.h, 1, -1], [WIN.x + WIN.w, WIN.y + WIN.h, -1, -1]].map(([x, y, a, b], i) => (
          <path key={i} d={`M ${x} ${y + b * 40} V ${y} H ${x + a * 40}`} />
        ))}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- overlays (readouts, callouts, gauges, wafer inset)
type Co = {t0: number; t1: number; at: V; dx: number; dy: number; title: string; sub?: string; flag?: boolean};
const CALLOUTS: Co[] = [
  {t0: T18 + 3.8, t1: T19 - 0.1, at: {x: 0, y: -470}, dx: 220, dy: -30, title: 'TIN NOZZLE', sub: 'MOLTEN TIN, DROPLET BY DROPLET'},
  {t0: T19 + 0.3, t1: T20 - 0.3, at: {x: -790, y: -26}, dx: 140, dy: -150, title: 'CO₂ LASER', sub: 'TWO PULSES PER DROPLET'},
  {t0: T21 + 0.2, t1: T22 - 0.2, at: {x: -150, y: -118}, dx: -260, dy: -140, title: 'COLLECTOR MIRROR', sub: 'FOCUSES THE LIGHT'},
  {t0: T23 + 1.0, t1: T24 - 0.4, at: {x: mirror('P2').at.x, y: mirror('P2').at.y}, dx: 190, dy: -150, title: 'CARL ZEISS MIRRORS', sub: 'GERMANY', flag: true},
  {t0: T24 + 0.6, t1: T25 + 0.2, at: {x: WAFER.x, y: WAFER.y}, dx: -520, dy: -30, title: 'SILICON WAFER', sub: 'CIRCUITS PRINT HERE'},
  {t0: T29 + 0.1, t1: T30 + 3.5, at: {x: -440, y: -140}, dx: 190, dy: -170, title: 'CYMER · SAN DIEGO', sub: 'US-ORIGIN LIGHT SOURCE · BOUGHT 2013'},
];

const Overlays: React.FC<{T: number; z: number; w2s: (v: V) => V; unbolt: number; pulse1: boolean; pulse2: boolean}> = ({T, z, w2s, unbolt, pulse1, pulse2}) => {
  const stage = T < T17 ? 'EXTERIOR' : T < T18 ? 'SCALE CHECK' : T < T19 ? 'LIGHT SOURCE · TIN DROPLETS' : T < T20 ? 'PRE-PULSE + MAIN PULSE' : T < T21 ? 'PLASMA' : T < T22 ? 'EUV · 13.5 NM' : T < T23 ? 'GLASS ABSORBS EUV' : T < T24 ? 'MIRROR CHAIN' : T < T25 ? 'WAFER STAGE' : T < T28 ? 'FULL MACHINE' : 'LIGHT SOURCE MODULE';
  const edge = (v: V, pad = 40) => ({x: Math.max(WIN.x + pad, Math.min(WIN.x + WIN.w - pad, v.x)), y: Math.max(WIN.y + pad, Math.min(WIN.y + WIN.h - pad, v.y))});

  // droplet counter (line 18)
  const cnt = win(T, T18 + 2.6, T18 + 4.2, ioc), cntOut = 1 - win(T, T19 + 0.2, T19 + 0.8);
  // temperature gauge (line 20)
  const tg = win(T, T20 + 0.1, T20 + 1.7, ioc), tgOut = 1 - win(T, T21 - 0.1, T21 + 0.4);
  // wavelength ruler (line 21)
  const wr = win(T, T21 + 0.1, T21 + 1.0), wrOut = 1 - win(T, T22 + 0.3, T22 + 0.9);
  // wafer inset (line 24)
  const wi = win(T, T24 + 0.5, T24 + 1.4, back), wiOut = 1 - win(T, T25 + 0.5, T25 + 1.1);
  // price (line 25)
  const pr = win(T, T25 + 0.1, T25 + 1.1, ioc), prOut = 1 - win(T, T26 + 0.9, T26 + 1.5);

  const logx = (nm: number, x0: number, x1: number) => x0 + ((Math.log10(nm) - 1) / 2) * (x1 - x0);   // 10..1000 nm

  return (
    <g fontFamily={KF.mono}>
      {/* HUD */}
      <g fontSize={17} fontWeight={700} letterSpacing={3} fill={CREAM}>
        <rect x={WIN.x + 14} y={WIN.y + 14} width={stage.length * 11.6 + 112} height={42} rx={21} fill={INK} opacity={0.78} />
        <circle cx={WIN.x + 40} cy={WIN.y + 35} r={7} fill={RED} opacity={0.6 + 0.4 * Math.sin(T * 6)} />
        <text x={WIN.x + 60} y={WIN.y + 41}>LIVE CUTAWAY · {stage}</text>
      </g>

      {/* callouts */}
      {CALLOUTS.map((c, i) => {
        const a = win(T, c.t0, c.t0 + 0.55), o = 1 - win(T, c.t1, c.t1 + 0.4);
        if (a <= 0 || o <= 0) return null;
        const p = edge(w2s(c.at), 6);
        const q = edge({x: p.x + c.dx, y: p.y + c.dy}, 130);
        const w = Math.max(250, c.title.length * 17 + 54 + (c.flag ? 70 : 0), (c.sub?.length ?? 0) * 9.2 + 58);
        const lx = Math.min(WIN.x + WIN.w - w - 24, Math.max(WIN.x + 24, q.x - (c.dx < 0 ? w : 0)));
        return (
          <g key={i} opacity={a * o}>
            <circle cx={p.x} cy={p.y} r={9 + 7 * (1 - a)} fill="none" stroke={RED} strokeWidth={4} />
            <line x1={p.x} y1={p.y} x2={lerp(p.x, q.x, a)} y2={lerp(p.y, q.y, a)} stroke={CREAM} strokeWidth={3} />
            <g transform={`translate(${lx} ${q.y - 30}) scale(${0.85 + 0.15 * a})`}>
              <rect x={7} y={7} width={w} height={c.sub ? 82 : 52} fill={INK} opacity={0.4} />
              <rect x={0} y={0} width={w} height={c.sub ? 82 : 52} fill={CREAM} stroke={INK} strokeWidth={4} />
              <rect x={0} y={0} width={10} height={c.sub ? 82 : 52} fill={RED} />
              <text x={26} y={36} fontFamily={KF.head} fontWeight={700} fontSize={27} letterSpacing={2} fill={INK}>{c.title}</text>
              {c.sub && <text x={26} y={66} fontFamily={KF.mono} fontWeight={700} fontSize={14} letterSpacing={1} fill={KC.crimsonDeep}>{c.sub}</text>}
              {c.flag && <image href={staticFile('assets/ep005/flags/flag-germany.svg')} x={w - 78} y={14} width={56} height={34} />}
            </g>
          </g>
        );
      })}

      {/* the two pulses, named while the droplet is in slow motion */}
      {(() => {
        const a = win(T, T19 + 0.2, T19 + 0.7) * (1 - win(T, T20 - 0.1, T20 + 0.3));
        if (a <= 0) return null;
        const p = w2s({x: 10, y: -10});
        const row = (n: string, text: string, on: boolean, dy: number) => (
          <g transform={`translate(${p.x + 40} ${p.y + dy})`} opacity={a}>
            <rect x={-6} y={-30} width={text.length * 15.5 + 90} height={60} fill={on ? CREAM : INK} opacity={on ? 1 : 0.7} stroke={on ? INK : CREAM} strokeWidth={3} />
            <circle cx={30} cy={0} r={20} fill={RED} stroke={INK} strokeWidth={3} />
            <text x={30} y={9} textAnchor="middle" fontFamily={KF.display} fontSize={28} fill={CREAM}>{n}</text>
            <text x={66} y={9} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={on ? INK : CREAM}>{text}</text>
          </g>
        );
        return <g>{row('1', 'PRE-PULSE FLATTENS THE DROPLET', pulse1, -64)}{row('2', 'MAIN PULSE MAKES PLASMA', pulse2, 28)}</g>;
      })()}

      {/* 50,000 droplets / second */}
      {cnt > 0 && cntOut > 0 && (
        <g opacity={cnt * cntOut} transform={`translate(${WIN.x + 52} ${WIN.y + WIN.h - 56})`}>
          <rect x={-18} y={-134} width={560} height={176} fill={INK} opacity={0.62} />
          <text x={0} y={-30} fontFamily={KF.display} fontSize={150} fill={CREAM}>{fmtInt(50000 * cnt)}</text>
          <text x={0} y={22} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={6} fill={RED}>TIN DROPLETS / SECOND</text>
        </g>
      )}

      {/* temperature gauge */}
      {tg > 0 && tgOut > 0 && (() => {
        const yS = 20 + 500 * (1 - 5500 / 220000);
        return (
          <g opacity={Math.min(1, tg * 3) * tgOut} transform={`translate(${WIN.x + WIN.w - 360} ${WIN.y + 78})`}>
            <rect x={-24} y={-18} width={340} height={650} fill={INK} opacity={0.72} />
            <rect x={30} y={20} width={46} height={500} fill="#1B1C22" stroke={CREAM} strokeWidth={3} />
            <rect x={30} y={20 + 500 * (1 - tg)} width={46} height={500 * tg} fill={RED} />
            <line x1={18} y1={yS} x2={124} y2={yS} stroke="#F2D03B" strokeWidth={4} />
            <text x={134} y={yS - 30} fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill="#F2D03B">SUN SURFACE</text>
            <text x={134} y={yS - 6} fontFamily={KF.mono} fontWeight={700} fontSize={19} fill="#F2D03B">≈ 5,500 °C</text>
            <text x={96} y={64} fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={3} fill={RED}>EUV PLASMA</text>
            <text x={22} y={592} fontFamily={KF.display} fontSize={84} fill={CREAM}>{fmtInt(220000 * tg)} °C</text>
          </g>
        );
      })()}

      {/* wavelength ruler */}
      {wr > 0 && wrOut > 0 && (() => {
        const x0 = WIN.x + 120, x1 = WIN.x + WIN.w - 120, y = WIN.y + WIN.h - 120;
        return (
          <g opacity={wr * wrOut}>
            <rect x={x0 - 40} y={y - 118} width={x1 - x0 + 80} height={190} fill={INK} opacity={0.68} />
            <line x1={x0} y1={y} x2={x1} y2={y} stroke={CREAM} strokeWidth={3} />
            {[10, 100, 1000].map((nm) => <g key={nm}><line x1={logx(nm, x0, x1)} y1={y - 10} x2={logx(nm, x0, x1)} y2={y + 12} stroke={CREAM} strokeWidth={3} /><text x={logx(nm, x0, x1)} y={y + 40} textAnchor="middle" fontSize={20} fontWeight={700} fill={CREAM}>{nm} NM</text></g>)}
            <rect x={logx(380, x0, x1)} y={y - 18} width={logx(750, x0, x1) - logx(380, x0, x1)} height={18} fill={CREAM} opacity={0.5} />
            <text x={(logx(380, x0, x1) + logx(750, x0, x1)) / 2} y={y - 28} textAnchor="middle" fontSize={17} fontWeight={700} fill={CREAM}>VISIBLE</text>
            <line x1={logx(193, x0, x1)} y1={y} x2={logx(193, x0, x1)} y2={y - 52} stroke={ASH} strokeWidth={4} />
            <text x={logx(193, x0, x1)} y={y - 62} textAnchor="middle" fontSize={17} fontWeight={700} fill={ASH}>193 · DUV</text>
            <g transform={`translate(${logx(13.5, x0, x1)} ${y})`}>
              <circle r={20 + 14 * Math.abs(Math.sin(T * 5))} fill="none" stroke={RED} strokeWidth={4} opacity={0.8} />
              <circle r={8} fill={RED} />
              <line y1={-8} y2={-72} stroke={RED} strokeWidth={5} />
              <text y={-86} fontFamily={KF.display} fontSize={76} textAnchor="middle" fill={CREAM}>13.5 NM</text>
            </g>
          </g>
        );
      })()}

      {/* wafer inset: dies exposed one slit at a time */}
      {wi > 0 && wiOut > 0 && (() => {
        const cx = WIN.x + WIN.w - 230, cy = WIN.y + 215, R = 150;
        const t = clamp01((T - (T24 + 0.7)) / 3.0);
        const cols = 11, rows = 11, d = (2 * R) / 12.2;
        const done = Math.floor(t * cols * rows);
        return (
          <g opacity={wi * wiOut} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * wi})`}>
            <circle r={R + 22} fill={INK} opacity={0.7} />
            <circle r={R + 4} fill="#1B1C22" stroke={CREAM} strokeWidth={4} />
            {Array.from({length: rows}).map((_, r) => Array.from({length: cols}).map((__, c) => {
              const x = (c - (cols - 1) / 2) * d, y = (r - (rows - 1) / 2) * d;
              if (Math.hypot(x, y) > R - d * 0.55) return null;
              const idx = r * cols + c, on = idx < done;
              return <rect key={idx} x={x - d * 0.42} y={y - d * 0.42} width={d * 0.84} height={d * 0.84} fill={on ? RED : '#2A2B33'} stroke={on ? INK : 'none'} strokeWidth={1.5} />;
            }))}
            <rect x={-R} y={(Math.floor((t * cols * rows) / cols) - (rows - 1) / 2) * d - d * 0.5} width={2 * R} height={d} fill="#FFF4DD" opacity={0.28 + 0.2 * Math.sin(T * 30)} />
            <text y={R + 56} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={CREAM}>CIRCUITS PRINTING</text>
          </g>
        );
      })()}

      {/* price tag (line 25) */}
      {pr > 0 && prOut > 0 && (
        <g opacity={Math.min(1, pr * 2.5) * prOut} transform={`translate(${WIN.x + 56} ${WIN.y + WIN.h - 60}) scale(${1.25 - 0.25 * Math.min(1, pr * 1.4)})`}>
          <rect x={-18} y={-146} width={640} height={190} fill={INK} opacity={0.66} />
          <text y={-34} fontFamily={KF.display} fontSize={168} fill={CREAM}>≈ ${fmtInt(380 * pr)}M</text>
          <text y={20} fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={5} fill={RED}>ONE HIGH-NA EUV SYSTEM</text>
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- sound events (absolute -> relative to this scene)
export const euvEvents: CustomProp['events'] = (_t, it) => {
  const T0 = it?.T0, dur = it?.dur;
  if (T0 === undefined || dur === undefined) return [{t: 0, kind: 'whoosh', db: -22, v: 1}];
  const abs: Ev[] = [
    {t: T18 + 1.9, kind: 'impact', db: -16},        // the doors reach the end of their travel
    {t: T19 + 1.5, kind: 'impact', db: -15},        // the main pulse hits
    {t: T21 + 0.25, kind: 'ping', db: -17, f: 1318.5},   // 13.5 nm
    {t: T22 + 0.85, kind: 'glitch', db: -21},       // the glass swallows the beam
    {t: T25 + 0.35, kind: 'stamp', db: -12},        // the price lands
    {t: T28 + 0.35, kind: 'slam', db: -13},         // the light box is unbolted
  ];
  return abs.map((e) => ({...e, t: e.t - T0})).filter((e) => e.t >= 0.02 && e.t < dur - 0.05);
};
