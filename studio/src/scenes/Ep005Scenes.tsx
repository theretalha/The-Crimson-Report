import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {BoardCameraKeyframe, CrimsonInfiniteBoard, sampleInfiniteCamera} from '../kit/InfiniteBoard';
import {TinPlasma} from '../props/custom/ep005/TinPlasma';
import {SiliconWafer} from '../props/custom/ep005/SiliconWafer';
import {LithographyRig} from '../props/custom/ep005/LithographyRig';
import {ChipFab} from '../props/custom/ep005/ChipFab';
import {BillNdaa} from '../props/custom/ep005/BillNdaa';
import {LicenceForm} from '../props/custom/ep005/LicenceForm';
import {EuShield} from '../props/custom/ep005/EuShield';
import {C as KC, F as KF} from '../kit/theme';
import {Card, CardBig, CardKicker, CardSmall, Link, Plate, Prop, Range, Ring} from './Ep004Scenes';
import type {Scene} from '../types';

// EP 005 technique scenes (DIRECTOR-NOTES 53-55, 62): map flyovers, infinite-canvas boards and 2.5D parallax shots, in chapters 0, 1, 2, 3 and 6.
// Each scene gets `beats`: the start of every narration line of the scene in seconds from the scene start, so every move lands on its spoken line.
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
type SceneProps = {scene: Scene & {beats?: number[]; board?: number}};
const bf = (scene: any, i: number) => Math.round(((scene.beats ?? [])[i] ?? 0) * FPS);
const useAp = (scene: any) => {
  const f = useCurrentFrame();
  return (i: number, len = 14) => interpolate(f, [bf(scene, i), bf(scene, i) + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
};

// screen-space caption pill that rides over a map or a parallax shot
const Pill: React.FC<{x: number; y: number; text: string; sub?: string; o: number; w?: number; hot?: boolean}> = ({x, y, text, sub, o, w = 760, hot}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 22}px)`, textAlign: 'center'}}>
    <div style={{display: 'inline-block', background: hot ? KC.crimson : 'rgba(10,10,14,0.82)', color: PAPER, fontFamily: KF.display, fontSize: 54, letterSpacing: 3, padding: '6px 26px', border: '5px solid #0A0A0A', boxShadow: '8px 8px 0 rgba(0,0,0,0.45)'}}>{text}</div>
    {sub && <div style={{marginTop: 10, fontFamily: KF.head, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: PAPER, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>{sub}</div>}
  </div>
);

// ---------------------------------------------------------------- CHAPTER 0 · L0: the video call, Brussels to Washington
export const Ep005CallMap: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const ap = useAp(scene);
  return (
    <AbsoluteFill>
      <WorldMap from={{center: [-36, 47], zoom: 2.5}} to={{center: [-31, 46], zoom: 3.0}} delay={0} duration={Math.round(dur * 0.95)} ocean="#0c1a30" land="#2c4668" highlight={['Belgium', 'United States of America']} graticule>
        <RouteLine points={[[4.35, 50.85], [-30, 58], [-77.04, 38.9]]} delay={d(0.3)} duration={d(0.45)} width={9} trail label="VIDEO CALL" />
        <MapPin at={[4.35, 50.85]} delay={d(0.08)} label="BRUSSELS" sublabel="EU TRADE MINISTERS" side="right" />
        <MapPin at={[-77.04, 38.9]} delay={d(0.22)} label="WASHINGTON" sublabel="U.S. TRADE REPRESENTATIVE" side="right" />
      </WorldMap>
      <Pill x={580} y={800} text="NOVEMBER 30 · 2026" o={ap(0, 20)} w={760} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 0 · L7: fly into Veldhoven
export const Ep005Veldhoven: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const ap = useAp(scene);
  return (
    <AbsoluteFill>
      <WorldMap from={{center: [-5, 47], zoom: 4}} to={{center: [5.1, 51.55], zoom: 15}} delay={4} duration={Math.round(dur * 0.8)} ocean="#0c1a30" land="#2c4668" highlight={['Netherlands']} graticule>
        <MapPin at={[4.3, 52.08]} delay={d(0.55)} label="THE HAGUE" sublabel="PARLIAMENT" side="left" />
        <MapPin at={[5.4, 51.41]} delay={d(0.7)} label="VELDHOVEN" sublabel="ASML HEADQUARTERS" side="right" />
      </WorldMap>
      <Pill x={580} y={810} text="WHERE THE CHIP MACHINES ARE BUILT" o={ap(0, 24) * interpolate(useCurrentFrame(), [d(0.62), d(0.78)], [0, 1], cl)} w={900} hot />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 1 · L13-17: follow the light, one infinite board
const A = {x: 0, y: 600}, B = {x: 1900, y: 600}, W = {x: 3800, y: 600};
export const Ep005Light: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const ap = useAp(scene);
  const WIDE = {x: 1900, y: 420, zoom: 0.42};
  const keys: BoardCameraKeyframe[] = [
    {frame: 0, x: A.x, y: 350, zoom: 1.0}, {frame: bf(scene, 3) - 8, x: A.x, y: 350, zoom: 1.0}, {frame: bf(scene, 3) + 46, x: B.x, y: 350, zoom: 1.0},
    {frame: bf(scene, 4) - 6, x: B.x, y: 350, zoom: 1.0}, {frame: bf(scene, 4) + 64, ...WIDE},
  ];
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        <Prop x={A.x} y={A.y} k={1.3}><TinPlasma f={f} t0={8} fg={PAPER} it={{mode: 'plasma', label: 'LIGHT SOURCE'}} /></Prop>
        <Prop x={B.x} y={B.y} k={1.3}><TinPlasma f={f} t0={bf(scene, 3) + 16} fg={PAPER} it={{mode: 'mirrors', label: 'ZEISS MIRRORS'}} /></Prop>
        <Prop x={W.x} y={W.y} k={1.3}><SiliconWafer f={f} t0={bf(scene, 4) + 30} fg={PAPER} it={{label: 'WAFER'}} /></Prop>
        <Plate x={A.x} y={A.y + 10} text="1 · TIN → PLASMA" sub="LASER-HIT DROPLETS" o={ap(0, 12)} />
        <Plate x={B.x} y={B.y + 10} text="2 · MIRRORS" sub="CARL ZEISS · GERMANY" o={ap(3, 12)} />
        <Plate x={W.x} y={W.y + 10} text="3 · THE WAFER" sub="WHERE THE CIRCUIT IS PRINTED" o={ap(4, 12)} />
        <Link x1={A.x + 380} x2={B.x - 420} y={A.y - 110} start={bf(scene, 3) - 6} />
        <Link x1={B.x + 380} x2={W.x - 420} y={B.y - 110} start={bf(scene, 4) + 10} />
        <Card x={A.x - 640} y={A.y - 420} o={ap(0, 14)} w={520}><CardKicker t="TIN DROPLETS" /><CardBig t="50,000" size={110} /><CardSmall t="EVERY SECOND" /></Card>
        <Card x={A.x + 640} y={A.y - 420} o={ap(2, 14)} w={520}><CardKicker t="THE LIGHT IS" /><CardBig t="13.5 nm" size={100} /><CardSmall t="GLASS LENSES WOULD SWALLOW IT" /></Card>
        <Card x={B.x} y={B.y + 330} o={ap(4, 16)} w={1500}><CardKicker t="HIGH-NA · NEWEST VERSION · INDUSTRY ESTIMATE" /><CardBig t="≈ $350–400M" size={190} /><CardSmall t="EACH · ONLY ASML MAKES THEM" /></Card>
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 1 · L18-20: Cymer, San Diego to Veldhoven
export const Ep005Cymer: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const ap = useAp(scene);
  return (
    <AbsoluteFill>
      <WorldMap from={{center: [-112, 36], zoom: 5}} to={{center: [-55, 44], zoom: 2.3}} delay={bf(scene, 1) - 10} duration={d(0.4)} ocean="#0e2a22" land="#2e5a48" highlight={['United States of America', 'Netherlands']} graticule>
        <MapPin at={[-117.16, 32.72]} delay={bf(scene, 1) + 4} label="CYMER" sublabel="SAN DIEGO · BOUGHT 2013" side="right" />
        <RouteLine points={[[-117.16, 32.72], [-60, 50], [5.4, 51.41]]} delay={bf(scene, 1) + d(0.18)} duration={d(0.3)} width={9} trail />
        <MapPin at={[5.4, 51.41]} delay={bf(scene, 1) + d(0.45)} label="ASML · VELDHOVEN" side="left" />
      </WorldMap>
      <Pill x={560} y={800} text="THE LIGHT SOURCE IS AMERICAN" o={ap(1, 20) * (1 - ap(2, 10))} w={800} />
      <Pill x={500} y={800} text="U.S. EXPORT RULES FOLLOW THE PART" sub="WASHINGTON'S ARGUMENT · FDPR" o={ap(2, 20)} w={920} hot />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 2 · L29-30: the fleet inside China, parallax
export const Ep005Fleet: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const ap = useAp(scene);
  const row = (n: number, y: number, k: number, seed: number) => (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform={`translate(960 ${y}) scale(${k})`}><LithographyRig f={f} t0={6 + seed} fg={PAPER} it={{kind: 'DUV', n}} /></g></svg>
  );
  return (
    <AbsoluteFill>
      <Parallax25D push={0.3} driftX={-150} float={3} layers={[
        {depth: 0, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><circle cx={400} cy={290} r={150} fill="#E8C8D8" opacity={0.1} /></svg>},
        {depth: 0.2, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(300 640) scale(0.7)"><ChipFab f={f} fg={PAPER} t0={4} it={{}} /></g><g transform="translate(1000 640) scale(0.7)"><ChipFab f={f} fg={PAPER} t0={8} it={{}} /></g><g transform="translate(1650 640) scale(0.7)"><ChipFab f={f} fg={PAPER} t0={12} it={{}} /></g></svg>},
        {depth: 0.4, node: row(8, 720, 0.5, 6)},
        {depth: 0.6, node: row(7, 820, 0.8, 10)},
        {depth: 0.85, node: row(6, 960, 1.15, 14)},
        {depth: 1, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect y={1000} width={1920} height={120} fill="#0d0613" /></svg>},
      ]} />
      <Pill x={80} y={300} text="BOUGHT BEFORE 2023–24" o={ap(0, 18)} w={800} />
      <Pill x={1000} y={300} text="HUNDREDS · ANALYSTS SAY" o={ap(1, 18)} w={860} hot />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 2 · L31-33: the wire, Veldhoven to the Chinese fabs
export const Ep005Wire: React.FC<SceneProps> = ({scene}) => {
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const ap = useAp(scene);
  const DEST: [number, number] = [121.5, 31.2];
  return (
    <AbsoluteFill>
      <WorldMap from={{center: [58, 31], zoom: 2.2}} to={{center: [62, 29], zoom: 2.5}} delay={0} duration={Math.round(dur * 0.95)} ocean="#1a0f26" land="#4b3260" highlight={['Netherlands', 'China']} graticule>
        <MapPin at={[5.4, 51.41]} delay={d(0.05)} label="VELDHOVEN" sublabel="FIELD ENGINEERS · PARTS" side="right" />
        <RouteLine points={[[5.4, 51.41], [60, 55], DEST]} delay={d(0.22)} duration={d(0.5)} width={9} trail />
        <MapPin at={DEST} delay={d(0.64)} label="CHINESE FABS" sublabel="MACHINES ALREADY INSTALLED" side="left" />
      </WorldMap>
      <Pill x={80} y={780} text="MIRRORS DRIFT · BY NANOMETERS" o={ap(1, 14) * (1 - ap(2, 10))} w={760} />
      <Pill x={580} y={880} text="LASER PARTS WEAR OUT" o={ap(1, 14) * interpolate(useCurrentFrame(), [bf(scene, 1) + 60, bf(scene, 1) + 76], [0, 1], cl) * (1 - ap(2, 10))} w={700} />
      <Pill x={1100} y={780} text="WATER STAGES NEED CALIBRATION" o={ap(1, 14) * interpolate(useCurrentFrame(), [bf(scene, 1) + 120, bf(scene, 1) + 136], [0, 1], cl) * (1 - ap(2, 10))} w={820} />
      <Pill x={360} y={800} text="MOST OF THAT WORK COMES FROM ASML" o={ap(2, 16)} w={1200} hot />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 3 · L42-45: the 150-day clock, one board
const BILL = {x: 0, y: 600}, NLJ = {x: 2400, y: 600}, LAW = {x: 4800, y: 600};
const Tricolor: React.FC<{c: string[]; w?: number; h?: number}> = ({c, w = 300, h = 200}) => (
  <div style={{width: w, height: h, border: '8px solid #0A0A0A', boxShadow: '10px 12px 0 rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column'}}>{c.map((col, i) => <div key={i} style={{flex: 1, background: col}} />)}</div>
);
const JapanFlag: React.FC = () => (
  <div style={{width: 300, height: 200, background: '#F4F1EA', border: '8px solid #0A0A0A', boxShadow: '10px 12px 0 rgba(0,0,0,0.45)', position: 'relative'}}>
    <div style={{position: 'absolute', left: 90, top: 40, width: 120, height: 120, borderRadius: '50%', background: '#BC002D'}} />
  </div>
);
export const Ep005Clock: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const ap = useAp(scene);
  const WIDE = {x: 2400, y: 400, zoom: 0.33};
  const keys: BoardCameraKeyframe[] = [
    {frame: 0, x: BILL.x, y: 350, zoom: 1.0}, {frame: bf(scene, 1) - 8, x: BILL.x, y: 350, zoom: 1.0}, {frame: bf(scene, 1) + 40, x: NLJ.x, y: 350, zoom: 1.0},
    {frame: bf(scene, 2) - 6, x: NLJ.x, y: 350, zoom: 1.0}, {frame: bf(scene, 2) + 44, x: LAW.x, y: 350, zoom: 1.0},
    {frame: bf(scene, 3) - 6, x: LAW.x, y: 350, zoom: 1.0}, {frame: bf(scene, 3) + 56, ...WIDE},
  ];
  const cam = sampleInfiniteCamera(keys, f);
  const drain = interpolate(f, [bf(scene, 1) + 20, bf(scene, 2) + 30], [1, 0.18], cl);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        <Prop x={BILL.x} y={BILL.y} k={1.3}><BillNdaa f={f} fg={PAPER} t0={10} it={{header: 'MATCH ACT', sub: 'U.S. CONGRESS · 2026'}} /></Prop>
        <Plate x={BILL.x} y={BILL.y + 70} text="THE CLOCK" sub="STARTS WITH THE BILL" o={ap(0, 12)} />
        <Link x1={BILL.x + 380} x2={NLJ.x - 440} y={BILL.y - 110} start={bf(scene, 1) - 10} />
        <div style={{position: 'absolute', left: NLJ.x - 340, top: NLJ.y - 190, opacity: ap(1, 14)}}><Tricolor c={['#AE1C28', '#F4F1EA', '#21468B']} /></div>
        <div style={{position: 'absolute', left: NLJ.x + 40, top: NLJ.y - 190, opacity: ap(1, 14)}}><JapanFlag /></div>
        <Ring x={NLJ.x} y={NLJ.y - 420} pct={Math.round(100 * drain)} label="150" sub="DAYS TO MATCH U.S. RULES" o={ap(1, 26)} />
        <Plate x={NLJ.x} y={NLJ.y + 70} text="NETHERLANDS · JAPAN" sub="TOOLMAKERS ON THE SAME CLOCK" o={ap(1, 12)} />
        <Link x1={NLJ.x + 440} x2={LAW.x - 440} y={NLJ.y - 110} start={bf(scene, 2) - 8} />
        <Prop x={LAW.x} y={LAW.y} k={1.25}><LicenceForm f={f} fg={PAPER} t0={bf(scene, 2) + 18} it={{header: 'U.S. EXPORT LAW', stamp: 'APPLIED', stampAt: 1.0}} /></Prop>
        <Plate x={LAW.x} y={LAW.y + 70} text="IF THEY DON'T" sub="WASHINGTON APPLIES ITS LAW" o={ap(2, 12)} />
        <Card x={NLJ.x} y={NLJ.y + 380} o={ap(3, 16)} w={1500}><CardKicker t="THE BILL DOESN'T ONLY HIT ASML" /><CardBig t="JAPAN'S TOOLMAKERS TOO" size={96} /></Card>
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 6 · L73-77: three paths out of December's defense bill
const ROOT = {x: 0, y: 700};
const L1 = {x: 2500, y: -1100}, L2 = {x: 2500, y: 700}, L3 = {x: 2500, y: 2500};
const Elbow: React.FC<{to: {x: number; y: number}; start: number}> = ({to, start}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 36], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const x0 = ROOT.x + 420, y0 = ROOT.y - 110, x1 = to.x - 460, y1 = to.y - 110, mx = (x0 + x1) / 2;
  const d = `M ${x0} ${y0} L ${mx} ${y0} L ${mx} ${y1} L ${x1} ${y1}`;
  return (
    <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} fill="none" stroke={KC.crimson} strokeWidth={9} strokeDasharray="26 16" pathLength={1} style={{strokeDashoffset: 0}} opacity={p} />
      {p > 0.95 && <path d={`M ${x1} ${y1} l -28 -19 v 38 z`} fill={KC.crimson} />}
    </svg>
  );
};
export const Ep005Paths: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const ap = useAp(scene);
  const keys: BoardCameraKeyframe[] = [
    {frame: 0, x: 900, y: 500, zoom: 0.5}, {frame: bf(scene, 0) + 40, x: ROOT.x + 100, y: 400, zoom: 0.95}, {frame: bf(scene, 1) - 8, x: ROOT.x + 100, y: 400, zoom: 0.95},
    {frame: bf(scene, 1) + 46, x: L1.x, y: L1.y - 350, zoom: 0.95}, {frame: bf(scene, 3) - 8, x: L1.x, y: L1.y - 350, zoom: 0.95},
    {frame: bf(scene, 3) + 46, x: L2.x, y: L2.y - 350, zoom: 0.95}, {frame: bf(scene, 4) - 8, x: L2.x, y: L2.y - 350, zoom: 0.95},
    {frame: bf(scene, 4) + 50, x: L3.x, y: L3.y - 350, zoom: 0.95},
  ];
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        <Prop x={ROOT.x} y={ROOT.y} k={1.3}><BillNdaa f={f} fg={PAPER} t0={8} it={{header: 'FY NDAA', sub: 'DECEMBER · MATCH ACT?'}} /></Prop>
        <Plate x={ROOT.x} y={ROOT.y + 70} text="DECEMBER'S DEFENSE BILL" sub="EVERYTHING TURNS ON IT" o={ap(0, 12)} />
        <Elbow to={L1} start={bf(scene, 1) - 6} />
        <Elbow to={L2} start={bf(scene, 3) - 6} />
        <Elbow to={L3} start={bf(scene, 4) - 6} />
        {/* path 1: pressure keeps it out */}
        <Plate x={L1.x} y={L1.y + 5} text="PATH 1 · IT STAYS OUT" sub="EUROPEAN & JAPANESE PRESSURE" o={ap(1, 12)} />
        <Card x={L1.x} y={L1.y - 330} o={ap(1, 14)} w={760}><CardKicker t="THE BILL COMES FROM CONGRESS" /><CardBig t="TALKS GO ON" size={92} /><CardSmall t="GREER · REPORTEDLY AGREED TO KEEP TALKING" /></Card>
        {/* path 2: it passes, the countdown */}
        <Plate x={L2.x} y={L2.y + 5} text="PATH 2 · IT PASSES" sub="VELDHOVEN · TOKYO · WASHINGTON" o={ap(3, 12)} />
        <Ring x={L2.x} y={L2.y - 220} pct={Math.round(100 * interpolate(f, [bf(scene, 3) + 20, bf(scene, 4) - 10], [1, 0.12], cl))} label="150" sub="DAYS OVER SPARE PARTS" o={ap(3, 26)} />
        {/* path 3: the Blocking Statute */}
        <Plate x={L3.x} y={L3.y + 10} text="PATH 3 · THE SHIELD" sub="BRUSSELS PUSHES BACK · ALLY VS ALLY" o={ap(4, 12)} />
        <Prop x={L3.x} y={L3.y} k={1.2}><EuShield f={f} fg={PAPER} t0={bf(scene, 4) + 18} it={{title: 'BLOCKING STATUTE', double: false}} /></Prop>
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CHAPTER 6 · L78-80: bolted to the floor, who holds the wrench
const Wrench: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${k})`}>
    <g transform="rotate(-35)">
      <rect x={-34} y={-20} width={520} height={40} rx={14} fill={KC.crimson} stroke="#0A0A0A" strokeWidth={8} />
      <circle cx={-30} cy={0} r={72} fill={KC.crimson} stroke="#0A0A0A" strokeWidth={8} />
      <path d="M -110 -30 L -34 -6 L -34 6 L -110 30 Z" fill="#12121a" />
    </g>
  </g>
);
export const Ep005Floor: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const ap = useAp(scene);
  const u = f / (scene.seconds * FPS);
  return (
    <AbsoluteFill>
      <Parallax25D push={0.35} driftX={-120} float={3} layers={[
        {depth: 0, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 300 - 30} y={140} width={240} height={600} fill="none" stroke="#E8C8D8" strokeOpacity={0.1} strokeWidth={4} />)}</svg>},
        {depth: 0.25, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(380 660) scale(0.75)"><ChipFab f={f} fg={PAPER} t0={4} it={{}} /></g></svg>},
        {depth: 0.55, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(1000 880) scale(1.25)"><LithographyRig f={f} t0={8} fg={PAPER} it={{kind: 'DUV', n: 5}} /></g></svg>},
        {depth: 0.9, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect y={930} width={1920} height={200} fill="#0d0613" /><g transform={`translate(${1260 - u * 60} ${985 - u * 10})`} opacity={ap(2, 16)}><Wrench k={0.85} /></g></svg>},
      ]} />
      <Pill x={560} y={330} text="BOLTED TO THE FLOOR" sub="EVERY CHINESE CLEANROOM" o={ap(0, 18) * (1 - ap(2, 10))} w={800} />
      <Pill x={520} y={330} text="WHO CONTROLS THE WRENCH" sub="DECIDES HOW LONG THE OLD ONES KEEP RUNNING" o={ap(2, 18)} w={880} hot />
    </AbsoluteFill>
  );
};
