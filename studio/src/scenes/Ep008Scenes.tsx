import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {BoardCameraKeyframe, CrimsonInfiniteBoard, sampleInfiniteCamera} from '../kit/InfiniteBoard';
import {HearingRoom} from '../props/custom/ep008/HearingRoom';
import {SupplyChain} from '../props/custom/ep008/SupplyChain';
import {GpuCard} from '../props/custom/ep008/GpuCard';
import {ChipRoute} from '../props/custom/ep008/ChipRoute';
import {Prop, Plate, Card, CardKicker, CardBig, CardSmall, Link, Range} from './Ep004Scenes';
import {C as KC, F as KF} from '../kit/theme';
import {Courtroom} from './Courtroom';
import {Soundbite} from '../props/Soundbite';
import type {Scene} from '../types';

// EP 008 technique scenes (DIRECTOR-NOTES 55, 62). `beats` = start of every narration line in seconds from the scene start; `board` picks the variant.
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
type SceneProps = {scene: Scene & {beats?: number[]; board?: number}};
const bf = (scene: any, i: number) => Math.round(((scene.beats ?? [])[i] ?? 0) * FPS);

// ------------------------------------------------------------------ 1. INFINITE CANVAS
// board 1 (ch0, L17-18): hearing room pulls back to the AI race.  board 2 (ch4, L100-103): the supply chain adds layers.  board 3 (ch8, L193-197): zoom out to the AI economy.
export const Ep008Canvas: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const board = (scene as any).board ?? 1;
  const ap = (i: number, len = 14) => interpolate(f, [bf(scene, i), bf(scene, i) + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  let keys: BoardCameraKeyframe[] = [];
  if (board === 1) keys = [{frame: 0, x: 0, y: 330, zoom: 1.0}, {frame: bf(scene, 1) - 8, x: 0, y: 330, zoom: 1.0}, {frame: bf(scene, 1) + 60, x: 1300, y: 420, zoom: 0.5}];
  else if (board === 2) keys = [{frame: 0, x: -260, y: 380, zoom: 1.0}, {frame: bf(scene, 2), x: 120, y: 380, zoom: 0.95}, {frame: bf(scene, 3) + 20, x: 0, y: 400, zoom: 0.8}];
  else keys = [{frame: 0, x: 0, y: 330, zoom: 1.1}, {frame: bf(scene, 2), x: 600, y: 360, zoom: 0.8}, {frame: bf(scene, 4) + 50, x: 700, y: 400, zoom: 0.42}];
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {board === 1 && (
          <>
            <Prop x={0} y={600} k={1.3}><HearingRoom f={f} t0={6} fg={PAPER} it={{label: 'THE HEARING'}} /></Prop>
            <Link x1={420} x2={1000} y={430} start={bf(scene, 1)} />
            <Card x={1600} y={300} o={ap(1, 14)} w={900}><CardKicker t="THE GLOBAL AI RACE" /><CardBig t="U.S.  vs  CHINA" size={90} /><CardSmall t="WHO CONTROLS THE CHIPS?" /></Card>
          </>
        )}
        {board === 2 && (
          <>
            <Prop x={0} y={600} k={1.5} w={1700}><SupplyChain f={f} t0={0} fg={PAPER} it={{label: 'WHERE DOES IT END UP?', times: [bf(scene, 1), bf(scene, 1) + 40, bf(scene, 2), bf(scene, 2) + 45, bf(scene, 2) + 90, bf(scene, 3)]}} /></Prop>
            <Plate x={0} y={780} text="TRACING THE FINAL DESTINATION" sub="GETS HARDER AT EVERY LAYER" o={ap(3, 14)} />
          </>
        )}
        {board === 3 && (
          <>
            <Prop x={0} y={600} k={1.4}><GpuCard f={f} t0={6} fg={PAPER} it={{label: 'ONE COMPANY'}} /></Prop>
            <Plate x={600} y={160} text="THE AI ECONOMY" sub="DATA CENTERS · CLOUD · LABS" o={ap(2, 14)} />
            <Plate x={1100} y={600} text="U.S. ADVANTAGE" sub="WHAT WASHINGTON WANTS TO PROTECT" o={ap(4, 14)} />
            <Link x1={420} x2={900} y={470} start={bf(scene, 3)} />
          </>
        )}
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 2. MAP FLYOVER
// board 1 (ch1, L32-35): export restrictions between the U.S. and China.  board 2 (ch4, L98-99): the Singapore-to-China route (alleged, denied).
export const Ep008Map: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const board = (scene as any).board ?? 1;
  const CN: [number, number] = [112, 34];
  return (
    <AbsoluteFill>
      {board === 1 ? (
        <WorldMap from={{center: [-20, 30], zoom: 1.0}} to={{center: [10, 30], zoom: 1.05}} delay={6} duration={Math.round(dur * 0.9)} ocean="#071524" land="#1E3A5C" highlight={['China']} graticule>
          <RouteLine points={[[-100, 38], [-150, 44], [-178, 42]]} delay={d(0.1)} duration={d(0.2)} width={8} trail />
          <RouteLine points={[[178, 42], [150, 40], CN]} delay={d(0.3)} duration={d(0.2)} width={8} trail />
          <MapPin at={[-100, 38]} delay={d(0.08)} label="UNITED STATES" sublabel="ADVANCED CHIPS" side="right" />
          <MapPin at={CN} delay={d(0.55)} label="EXPORT RESTRICTIONS" sublabel="LIMIT ACCESS" side="left" />
        </WorldMap>
      ) : (
        <WorldMap from={{center: [95, 12], zoom: 1.4}} to={{center: [108, 18], zoom: 1.8}} delay={6} duration={Math.round(dur * 0.9)} ocean="#071524" land="#1E3A5C" highlight={['China', 'Singapore']} graticule>
          <RouteLine points={[[103.8, 1.35], [106, 14], CN]} delay={d(0.25)} duration={d(0.4)} width={8} trail />
          <MapPin at={[103.8, 1.35]} delay={d(0.1)} label="MEGASPEED" sublabel="SINGAPORE · DENIES WRONGDOING" side="right" />
          <MapPin at={CN} delay={d(0.7)} label="ALLEGED DESTINATION" sublabel="ACCORDING TO REPORTS" side="left" />
        </WorldMap>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 3. PARALLAX 2.5D
// board 1 (ch1, L24-27): a gaming card gives way to GPU clusters.  board 2 (ch7, L158-163): Washington and Beijing with the chip in the middle.
const Skyline: React.FC<{y: number; color: string; seed: number; amp: number}> = ({y, color, seed, amp}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 16}).map((_, i) => {
      const h = amp * (0.35 + 0.65 * Math.abs(Math.sin(i * 2.3 + seed)));
      return <rect key={i} x={i * 128 - 40} y={y - h} width={104} height={h + 400} fill={color} />;
    })}
  </svg>
);
export const Ep008Parallax: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const board = (scene as any).board ?? 1;
  const u = f / Math.max(1, scene.seconds * FPS);
  return (
    <AbsoluteFill>
      <Parallax25D push={0.3} driftX={-150} float={4} layers={[
        {depth: 0, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><circle cx={1480} cy={280} r={150} fill="#B6C8DA" opacity={0.12} /></svg>},
        {depth: 0.25, node: board === 1 ? <Range y={700} color="#16304D" seed={2} amp={200} /> : <Skyline y={720} color="#16304D" seed={3} amp={240} />},
        {depth: 0.5, node: board === 1
          ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(960 840) scale(1.2)"><GpuCard f={f} t0={6} fg={PAPER} it={{mode: 'cluster', label: 'TRAINING AI MODELS'}} /></g></svg>
          : <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(520 840)"><text textAnchor="middle" fontFamily={KF.display} fontSize={70} letterSpacing={6} fill={PAPER} opacity={interpolate(f, [8, 22], [0, 1], cl)}>WASHINGTON</text><text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={4} fill={PAPER} opacity={0.8}>WANTS AN ADVANTAGE</text></g><g transform="translate(1400 840)"><text textAnchor="middle" fontFamily={KF.display} fontSize={70} letterSpacing={6} fill={PAPER} opacity={interpolate(f, [bf(scene, 2), bf(scene, 2) + 14], [0, 1], cl)}>BEIJING</text><text y={44} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={4} fill={PAPER} opacity={0.8}>WANTS ACCESS</text></g></svg>},
        {depth: 0.8, node: board === 1 ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} /> : <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(960 700) scale(0.8)"><ChipRoute f={f} t0={10} fg={PAPER} it={{stops: 4, label: 'WHO CAN BUY WHAT?'}} /></g></svg>},
        {depth: 1, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect y={1010} width={1920} height={100} fill="#071524" /></svg>},
      ]} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 4. THE HEARING ROOM
// board 1 (ch0, L0): the room builds itself, the camera starts on the dais and drops to the witness table.  board 2 (ch4, L104): senators press, camera drifts dais -> witness.
export const Ep008Courtroom: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const dur = Math.max(1, Math.round(scene.seconds * FPS));
  const u = f / dur;
  const board = (scene as any).board ?? 1;
  const key = board === 1
    ? {s: [1.5, 1.5, 1.25, 1.0], fx: [960, 960, 960, 960], fy: [520, 520, 790, 540], t: [0, 0.4, 0.8, 1]}
    : {s: [1.15, 1.15, 1.3, 1.3], fx: [900, 1380, 960, 960], fy: [520, 560, 800, 800], t: [0, 0.35, 0.8, 1]};
  const e = Easing.inOut(Easing.cubic);
  const s = interpolate(u, key.t, key.s, {...cl, easing: e});
  const fx = interpolate(u, key.t, key.fx, {...cl, easing: e});
  const fy = interpolate(u, key.t, key.fy, {...cl, easing: e});
  const tx = Math.min(0, Math.max(1920 * (1 - s), 960 - fx * s));   // the room always covers the frame
  const ty = Math.min(0, Math.max(1080 * (1 - s), 540 - fy * s));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
        <Courtroom f={f} mood={(scene as any).mood} who={board === 1 ? -1 : 1} build={board === 1 ? 1 : 0} />
      </div>
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 260px rgba(0,0,0,0.7)'}} />
      {board === 1
        ? <Plate x={420} y={780} text="A SENATE HEARING" sub="BANKING COMMITTEE · DEC 3, 2026" o={interpolate(f, [40, 54], [0, 1], cl)} />
        : <Plate x={420} y={780} text="WHAT DID NVIDIA KNOW?" sub="SENATORS PRESS HUANG" o={interpolate(f, [12, 26], [0, 1], cl)} />}
    </AbsoluteFill>
  );
};

// A soundbite: the narration stops, the clip plays WITH ITS OWN AUDIO in a card above the animated hearing room (DIRECTOR-NOTES 45; owner request Dec 5).
export const Ep008ClipCourt: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const clip = (scene as any).clip;
  const who: number | 'witness' = /huang/i.test(clip.name) ? 'witness' : /warren/i.test(clip.name) ? 1 : 5;
  const push = interpolate(f, [0, Math.round(scene.seconds * FPS)], [1.0, 1.035], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '50% 100%', transform: `translateY(70px) scale(${push})`}}>
        <Courtroom f={f} mood={(scene as any).mood} who={who} build={0} />
      </div>
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 240px rgba(0,0,0,0.65)'}} />
      <Soundbite it={{...clip, x: 960, y: 335, clipw: 840}} delay={0} seconds={scene.seconds} />
    </AbsoluteFill>
  );
};
