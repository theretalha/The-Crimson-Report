import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {BoardCameraKeyframe, CrimsonInfiniteBoard, sampleInfiniteCamera} from '../kit/InfiniteBoard';
import {Mine} from '../props/custom/ep004/Mine';
import {SeparationPlant} from '../props/custom/ep004/SeparationPlant';
import {Magnet} from '../props/custom/ep004/Magnet';
import {ContainerShip} from '../props/custom/ep004/ContainerShip';
import {OxideJars} from '../props/custom/ep004/OxideJars';
import {C as KC, F as KF} from '../kit/theme';
import type {Scene} from '../types';

// EP 004 v3 technique scenes (DIRECTOR-NOTES 55): an infinite-canvas board (chapter 2, one world, the camera travels mine -> separation -> magnet),
// an animated map flyover (ore routes) and a 2.5D parallax shot (Mountain Pass). Each scene gets `beats`: the start of every narration line of
// the scene in seconds from the scene start, so every move lands on its spoken line.
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
type SceneProps = {scene: Scene & {beats?: number[]; board?: number}};
const bf = (scene: any, i: number) => Math.round(((scene.beats ?? [])[i] ?? 0) * FPS);

// ---------------------------------------------------------------- shared world-space pieces
export const Prop: React.FC<{x: number; y: number; w?: number; h?: number; k?: number; children: React.ReactNode}> = ({x, y, w = 900, h = 700, k = 1, children}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h + 140} ${w} ${h}`} style={{position: 'absolute', left: x - w / 2, top: y - h + 140, overflow: 'visible', transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h - 140}px`}}>{children}</svg>
);
export const Plate: React.FC<{x: number; y: number; text: string; sub?: string; o: number}> = ({x, y, text, sub, o}) => (
  <div style={{position: 'absolute', left: x - 340, top: y, width: 680, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 24}px)`}}>
    <div style={{display: 'inline-block', background: KC.crimson, color: PAPER, fontFamily: KF.display, fontSize: 64, letterSpacing: 4, padding: '6px 30px', border: '6px solid #0A0A0A', boxShadow: '8px 8px 0 rgba(0,0,0,0.5)'}}>{text}</div>
    {sub && <div style={{marginTop: 12, fontFamily: KF.head, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: PAPER}}>{sub}</div>}
  </div>
);
export const Ring: React.FC<{x: number; y: number; pct: number; label: string; sub: string; o: number}> = ({x, y, pct, label, sub, o}) => {
  const f = useCurrentFrame();
  const r = 150, circ = 2 * Math.PI * r, fill = interpolate(o, [0, 1], [0, pct / 100], cl);
  return (
    <div style={{position: 'absolute', left: x - 220, top: y - 220, width: 440, textAlign: 'center', opacity: Math.min(1, o * 2)}}>
      <svg width={440} height={340} viewBox="-220 -170 440 340">
        <circle r={r} fill="rgba(10,10,10,0.55)" stroke="rgba(242,238,230,0.25)" strokeWidth={26} />
        <circle r={r} fill="none" stroke={KC.crimson} strokeWidth={26} strokeLinecap="butt" strokeDasharray={`${circ * fill} ${circ}`} transform="rotate(-90)" />
        <text y={26} textAnchor="middle" fontFamily={KF.display} fontSize={110} fill={PAPER}>{label}</text>
      </svg>
      <div style={{fontFamily: KF.head, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: PAPER}}>{sub}</div>
    </div>
  );
};
export const Link: React.FC<{x1: number; x2: number; y: number; start: number; len?: number}> = ({x1, x2, y, start, len = 40}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + len], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  return (
    <svg width={Math.abs(x2 - x1) + 40} height={120} style={{position: 'absolute', left: Math.min(x1, x2) - 20, top: y - 60, overflow: 'visible'}}>
      <line x1={20} y1={60} x2={20 + (x2 - x1) * p} y2={60} stroke={KC.crimson} strokeWidth={8} strokeDasharray="22 14" />
      {p > 0 && <path d={`M ${20 + (x2 - x1) * p} 60 l -26 -18 v 36 z`} fill={KC.crimson} />}
    </svg>
  );
};
export const Card: React.FC<{x: number; y: number; o: number; children: React.ReactNode; w?: number}> = ({x, y, o, children, w = 560}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, background: PAPER, border: '6px solid #0A0A0A', boxShadow: '10px 12px 0 rgba(0,0,0,0.4)', padding: '22px 28px', textAlign: 'center'}}>{children}</div>
);
export const CardKicker: React.FC<{t: string}> = ({t}) => <div style={{fontFamily: KF.mono, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: KC.crimson}}>{t}</div>;
export const CardBig: React.FC<{t: string; size?: number}> = ({t, size = 96}) => <div style={{fontFamily: KF.display, fontSize: size, lineHeight: 1, color: '#0E0E0E'}}>{t}</div>;
export const CardSmall: React.FC<{t: string}> = ({t}) => <div style={{fontFamily: KF.mono, fontWeight: 700, fontSize: 24, color: '#4A4640', marginTop: 6}}>{t}</div>;

// world layout (px at zoom 1): MINE, SEPARATION and MAGNET along one line, LYNAS below the separation plant
const MINE = {x: 0, y: 600}, SEP = {x: 2400, y: 600}, MAG = {x: 4800, y: 600}, LYN = {x: 2400, y: 1900};
const WIDE = {x: 2400, y: 400, zoom: 0.33};

// ---------------------------------------------------------------- 1. INFINITE CANVAS (chapter 2): three parts of one board
export const Ep004Canvas: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const part = (scene as any).board ?? 1;
  const ap = (i: number, len = 14) => interpolate(f, [bf(scene, i), bf(scene, i) + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const seen = part > 1 ? 1 : 0;           // parts 2 and 3 continue the same board: everything from part 1 is already drawn
  let keys: BoardCameraKeyframe[] = [];
  if (part === 1) {   // L23 wide, L24 mine 61%, L25 separation 91%, L26 pull out: rock vs usable
    keys = [
      {frame: 0, ...WIDE}, {frame: bf(scene, 0) + 70, ...WIDE}, {frame: bf(scene, 1) - 6, x: MINE.x, y: 300, zoom: 1.0},
      {frame: bf(scene, 2) - 6, x: MINE.x + 60, y: 300, zoom: 1.0}, {frame: bf(scene, 2) + 44, x: SEP.x, y: 300, zoom: 1.0},
      {frame: bf(scene, 3) - 6, x: SEP.x, y: 300, zoom: 1.0}, {frame: bf(scene, 3) + 50, x: 1200, y: 340, zoom: 0.56},
    ];
  } else if (part === 2) {   // L28: separation plants are in China
    keys = [{frame: 0, x: 1200, y: 340, zoom: 0.56}, {frame: 36, x: SEP.x, y: 330, zoom: 0.95}, {frame: 9999, x: SEP.x, y: 330, zoom: 0.95}];
  } else {   // part 3 (L31-36): 99% heavy, Lynas, the 8 vs 14 tonnes, the grip
    keys = [
      {frame: 0, x: SEP.x, y: 330, zoom: 0.95}, {frame: bf(scene, 1) - 8, x: SEP.x, y: 330, zoom: 0.95}, {frame: bf(scene, 1) + 40, x: LYN.x, y: 1760, zoom: 0.95},
      {frame: bf(scene, 3) - 8, x: LYN.x, y: 1760, zoom: 0.95}, {frame: bf(scene, 3) + 46, x: 2800, y: 1320, zoom: 0.62},
      {frame: bf(scene, 5) - 8, x: 2800, y: 1320, zoom: 0.62}, {frame: bf(scene, 5) + 60, ...WIDE},
    ];
  }
  const cam = sampleInfiniteCamera(keys, f);
  const T = (i: number) => (seen ? -9999 : bf(scene, i));   // t0 of an element introduced on beat i (already drawn when continuing)
  const o = (i: number, len = 14) => (seen ? 1 : ap(i, len));
  // part 3: while the camera is down at Lynas, the stations' name plates at the top of the frame would sit under the title, so they step out and return for the pull-out
  const plateO = part === 3 ? 1 - Math.min(interpolate(f, [bf(scene, 1) + 6, bf(scene, 1) + 16], [0, 1], cl), 1 - interpolate(f, [bf(scene, 5) - 6, bf(scene, 5) + 6], [0, 1], cl)) : 1;
  const gripGlow = part === 3 ? interpolate(f, [bf(scene, 5), bf(scene, 5) + 30], [0, 1], cl) : 0;
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {/* stations: props drawn in world space */}
        <Prop x={MINE.x} y={MINE.y} k={1.5}><Mine f={f} t0={part === 1 ? 10 : -9999} fg={PAPER} it={{label: 'MINE'}} /></Prop>
        <Prop x={SEP.x} y={SEP.y} k={1.45}><SeparationPlant f={f} t0={part === 1 ? bf(scene, 2) : -9999} fg={PAPER} it={{n: 5, label: 'SEPARATION'}} /></Prop>
        <Prop x={MAG.x} y={MAG.y} k={1.5}><Magnet f={f} t0={part === 1 ? 24 : -9999} fg={PAPER} it={{label: 'MAGNET'}} /></Prop>
        <Plate x={MINE.x} y={MINE.y + 70} text="1 · MINE" sub="ROCK" o={(part === 1 ? ap(0, 12) : 1) * plateO} />
        <Plate x={SEP.x} y={SEP.y + 70} text="2 · SEPARATION" sub="WHERE THE GRIP IS" o={(part === 1 ? ap(0, 12) : 1) * plateO} />
        <Plate x={MAG.x} y={MAG.y + 70} text="3 · MAGNET" sub="WHAT A FACTORY CAN USE" o={(part === 1 ? ap(0, 12) : 1) * plateO} />
        <Link x1={MINE.x + 380} x2={SEP.x - 420} y={MINE.y - 110} start={part === 1 ? bf(scene, 2) - 10 : -9999} />
        <Link x1={SEP.x + 380} x2={MAG.x - 420} y={SEP.y - 110} start={part === 1 ? bf(scene, 3) : -9999} />
        {gripGlow > 0 && <div style={{position: 'absolute', left: SEP.x - 520, top: SEP.y - 640, width: 1040, height: 840, border: `10px solid ${KC.crimson}`, borderRadius: 40, opacity: gripGlow, boxShadow: '0 0 0 9999px rgba(0,0,0,0.0)'}} />}

        {/* part 1 data: 61 % mined, 91 % processed, rock vs usable */}
        {part === 1 && <Ring x={MINE.x} y={MINE.y - 420} pct={61} label="61%" sub="CHINA · MINED (2024)" o={ap(1, 26)} />}
        {part === 1 && <Ring x={SEP.x} y={SEP.y - 420} pct={91} label="91%" sub="CHINA · PROCESSED" o={ap(2, 26)} />}
        {part === 1 && <Card x={MINE.x} y={MINE.y + 300} o={ap(3, 12)} w={520}><CardKicker t="MINING GIVES YOU" /><CardBig t="ROCK" size={80} /></Card>}
        {part === 1 && <Card x={SEP.x} y={SEP.y + 300} o={ap(3, 12)} w={620}><CardKicker t="PROCESSING GIVES YOU" /><CardBig t="SOMETHING USABLE" size={60} /></Card>}

        {/* part 2: China's flag on the plants */}
        {part === 2 && (
          <div style={{position: 'absolute', left: SEP.x + 470, top: SEP.y - 520, opacity: ap(0, 14), transform: `scale(${0.6 + 0.4 * ap(0, 14)})`}}>
            <div style={{width: 360, height: 240, background: '#DE2910', border: '8px solid #0A0A0A', boxShadow: '10px 12px 0 rgba(0,0,0,0.45)', position: 'relative'}}>
              <div style={{position: 'absolute', left: 36, top: 20, fontSize: 92, color: '#FFDE00', lineHeight: 1}}>★</div>
              {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 150 + [0, 40, 40, 0][i], top: 24 + i * 38, fontSize: 28, color: '#FFDE00'}}>★</div>)}
            </div>
            <div style={{marginTop: 12, fontFamily: KF.display, fontSize: 60, letterSpacing: 4, color: PAPER, textAlign: 'center'}}>CHINA</div>
          </div>
        )}

        {/* part 3: 99 % heavy, Lynas, 8 vs 14 tonnes */}
        {part === 3 && (
          <>
            <Card x={SEP.x} y={SEP.y - 1110} o={o(0, 14)} w={760}><CardKicker t="HEAVY RARE EARTHS · ONE INDUSTRY ESTIMATE" /><CardBig t="≈ 99%" size={150} /><CardSmall t="OF SEPARATION · UNCONFIRMED" /></Card>
            <Prop x={SEP.x - 360} y={SEP.y - 170} k={0.8} w={600} h={460}><OxideJars f={f} t0={bf(scene, 0) + 6} fg={PAPER} it={{jars: ['Dy', 'Tb'], label: 'HEAVY'}} /></Prop>
            <Prop x={LYN.x} y={LYN.y} k={1.45}><SeparationPlant f={f} t0={bf(scene, 1) + 20} fg={PAPER} it={{n: 3, label: 'LYNAS · KUANTAN, MALAYSIA'}} /></Prop>
            <Link x1={SEP.x} x2={LYN.x} y={LYN.y - 560} start={bf(scene, 1) + 6} />
            <Plate x={LYN.x} y={LYN.y + 70} text="THE ALTERNATIVE" sub="LYNAS · FIRST Dy MAY 2025" o={ap(1, 14)} />
            <Card x={LYN.x - 560} y={LYN.y - 560} o={ap(2, 12)} w={420}><CardKicker t="AUSTRALIAN COMPANY" /><CardSmall t="PLANT IN MALAYSIA" /></Card>
            {/* 8 vs 14 tonnes: two bars side by side */}
            <div style={{position: 'absolute', left: 2750, top: 760, width: 900, opacity: ap(3, 14)}}>
              <svg width={900} height={560} viewBox="0 0 900 560">
                <line x1={20} y1={500} x2={880} y2={500} stroke={PAPER} strokeWidth={6} />
                <rect x={110} y={500 - 30 * interpolate(f, [bf(scene, 3), bf(scene, 3) + 24], [0, 1], cl)} width={220} height={30 * interpolate(f, [bf(scene, 3), bf(scene, 3) + 24], [0, 1], cl)} fill="#14141a" stroke={PAPER} strokeWidth={6} />
                <rect x={500} y={500 - 400 * interpolate(f, [bf(scene, 4) - 4, bf(scene, 4) + 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)})} width={220} height={400 * interpolate(f, [bf(scene, 4) - 4, bf(scene, 4) + 40], [0, 1], {...cl, easing: Easing.out(Easing.cubic)})} fill={KC.crimson} stroke={PAPER} strokeWidth={6} />
                <text x={220} y={460} textAnchor="middle" fontFamily={KF.display} fontSize={64} fill={PAPER}>≈8 T</text>
                <text x={610} y={80} textAnchor="middle" fontFamily={KF.display} fontSize={64} fill={PAPER} opacity={ap(4, 12)}>≈14 T</text>
                <text x={220} y={546} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={PAPER}>LYNAS · PER QUARTER</text>
                <text x={610} y={546} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={PAPER} opacity={ap(4, 12)}>CHINA → JAPAN · PER MONTH</text>
              </svg>
            </div>
          </>
        )}
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. MAP FLYOVER (L27): the ore routes into China's separation plants
export const Ep004Map: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const DEST: [number, number] = [112, 34];
  return (
    <AbsoluteFill>
      <WorldMap from={{center: [10, 22], zoom: 1.0}} to={{center: [22, 24], zoom: 1.1}} delay={6} duration={Math.round(dur * 0.9)} ocean="#160d20" land="#4b3260" highlight={['China']} graticule>
        {/* the Pacific crossing is drawn as two legs, off the left edge and in from the right edge */}
        <RouteLine points={[[-117.5, 35.5], [-140, 41], [-178, 40]]} delay={d(0.1)} duration={d(0.14)} width={8} trail />
        <RouteLine points={[[178, 40], [150, 38], DEST]} delay={d(0.24)} duration={d(0.16)} width={8} trail />
        <RouteLine points={[[96, 21], DEST]} delay={d(0.4)} duration={d(0.2)} width={8} trail />
        <RouteLine points={[[133, -25], [123, -4], DEST]} delay={d(0.56)} duration={d(0.22)} width={8} trail />
        <MapPin at={[-117.5, 35.5]} delay={d(0.08)} label="MOUNTAIN PASS" sublabel="CALIFORNIA" side="right" />
        <MapPin at={[96, 21]} delay={d(0.38)} label="MYANMAR" side="left" />
        <MapPin at={[133, -25]} delay={d(0.54)} label="AUSTRALIA" side="right" />
        <MapPin at={DEST} delay={d(0.78)} label="SEPARATION PLANTS" sublabel="CHINA" side="right" />
      </WorldMap>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 3. PARALLAX (L29-30): Mountain Pass and the ship to China
export const Range: React.FC<{y: number; color: string; seed: number; amp: number}> = ({y, color, seed, amp}) => {
  const pts = Array.from({length: 14}, (_, i) => `${i * 160 - 40},${y - amp * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7 + seed)))}`).join(' L ');
  return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><path d={`M -40,1080 L ${pts} L 2300,1080 Z`} fill={color} /></svg>;
};
export const Ep004Parallax: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const u = f / (scene.seconds * FPS);
  return (
    <AbsoluteFill>
      <Parallax25D push={0.32} driftX={-170} float={4} layers={[
        {depth: 0, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><circle cx={1500} cy={300} r={170} fill="#E8C8D8" opacity={0.16} /><circle cx={1500} cy={300} r={230} fill="none" stroke="#E8C8D8" strokeOpacity={0.12} strokeWidth={3} /></svg>},
        {depth: 0.22, node: <Range y={700} color="#2d1a3a" seed={1} amp={230} />},
        {depth: 0.42, node: <Range y={780} color="#24122f" seed={4} amp={170} />},
        {depth: 0.62, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(900 800) scale(1.35)"><Mine f={f} t0={8} fg={PAPER} it={{label: 'MOUNTAIN PASS · CALIFORNIA'}} /></g></svg>},
        {depth: 0.8, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect y={900} width={1920} height={200} fill="#150a1d" /><g transform={`translate(${1240 + u * 260} 880) scale(1.25)`}><ContainerShip f={f} t0={20} fg={PAPER} it={{boxes: 9, label: 'TO CHINA · UNTIL APR 17, 2025'}} /></g></svg>},
        {depth: 1, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><path d="M -40,1080 L -40,990 L 220,960 L 420,1000 L 700,972 L 1000,1010 L 1400,980 L 1700,1004 L 1980,975 L 1980,1080 Z" fill="#0d0613" /></svg>},
      ]} />
    </AbsoluteFill>
  );
};
