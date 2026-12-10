import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {CrimsonInfiniteBoard, sampleInfiniteCamera, type BoardCameraKeyframe} from '../kit/InfiniteBoard';
import {Prop, Card, CardKicker, CardBig, CardSmall, Range} from './Ep004Scenes';
import {C as KC, F as KF} from '../kit/theme';
import {MOODS} from '../theme';
import {CUSTOM} from '../props/custom';
import {COMPOSE} from '../props/Compose';
import {AnalystHost, HOST_FOCUS, type HostPose} from '../host/AnalystHost';
import {Listener, AskBubble, type ListenerPose} from '../host/Listener';
import MOUTH from '../data/ep010-mouth.json';
import MOUTHQ from '../data/ep010-mouthq.json';
import type {Scene} from '../types';

// EP 010 technique scenes (DIRECTOR-NOTES 55, 62): infinite canvas (ch0, ch7), map flyovers (ch0, ch1, ch5), parallax 2.5D (ch4).
// `beats` = start of every narration line in seconds from the scene start; `board` picks the variant.
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
const INKC = '#F2EEE6';
const GREEN2 = '#6FD99A';
type SceneProps = {scene: Scene & Record<string, any>};
const bf = (scene: any, i: number) => Math.round(((scene.beats ?? [])[i] ?? 0) * FPS);
const moodOf = (scene: any) => (MOODS as any)[scene.mood] ?? (MOODS as any).navy;
const At: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <div style={{position: 'absolute', left: x, top: y}}>{children}</div>;
const D: React.FC<{id: string; f: number; t0: number; it?: any}> = ({id, f, t0, it = {}}) => {
  const P = CUSTOM[id];
  if (!P) throw new Error(`ep010 scene: unknown custom prop ${id}`);
  return <P.Comp f={f} t0={t0} fg={PAPER} it={it} />;
};
const kick = (t: string, at: number, f: number, y = 120) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: interpolate(f, [at, at + 14], [0, 1], cl)}}>
    <span style={{display: 'inline-block', background: KC.crimson, color: PAPER, fontFamily: KF.head, fontWeight: 700, fontSize: 52, letterSpacing: 5, padding: '8px 26px', border: '5px solid #0A0A0A'}}>{t}</span>
  </div>
);
const Bar: React.FC<{x: number; w: number; h: number; p: number; color: string; label: string; num: string; ghost?: boolean; o?: number}> = ({x, w, h, p, color, label, num, ghost, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={-h * p} width={w} height={h * p} fill={ghost ? 'none' : color} stroke={ghost ? INKC : '#0A0A0A'} strokeWidth={ghost ? 5 : 6} strokeDasharray={ghost ? '16 10' : undefined} />
    <text x={x + w / 2} y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={3} fill={INKC}>{label}</text>
    <text x={x + w / 2} y={-h * p - 18} textAnchor="middle" fontFamily={KF.display} fontSize={64} fill={INKC} opacity={p > 0.9 ? 1 : 0}>{num}</text>
  </g>
);

// A highlight beat (DIRECTOR-NOTES 73): a soft glow and an expanding ring around the thing the narrator just named. ~0.5 s, no camera zoom.
const Hit: React.FC<{f: number; t: number; x?: number; y?: number; r?: number; c?: string}> = ({f, t, x = 0, y = 0, r = 360, c = KC.crimson}) => {
  const u = interpolate(f, [t, t + 22], [0, 1], cl);
  if (f < t || u >= 1) return null;
  const id = `hit-${Math.round(t)}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', pointerEvents: 'none'}}>
      <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.55 * (1 - u * u)} /><stop offset="0.6" stopColor={c} stopOpacity={0.2 * (1 - u * u)} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle r={r * (0.8 + 0.4 * u)} fill={`url(#${id})`} />
      <circle r={r * (0.3 + 0.55 * u)} fill="none" stroke={c} strokeWidth={8 * (1 - u) + 1} opacity={0.75 * (1 - u)} />
    </svg>
  );
};
const itemFrames = (sc: any): {t: number; x: number; y: number}[] => {
  const its: any[] = sc?.items ?? [];
  const sp = sc?.speak ?? (sc?.seconds ?? 0) * 0.9;
  const cap = String(sc?.caption ?? '').toLowerCase();
  const out: {t: number; x: number; y: number}[] = [];
  for (const it of its) {
    if (typeof it.at !== 'string' || typeof it.x !== 'number') continue;
    const i = cap.indexOf(it.at.toLowerCase());
    if (i < 0) continue;
    const t = Math.round(((i / Math.max(1, cap.length)) * sp + (it.lead ?? 0)) * FPS);
    if (t < 8) continue; // the first picture of a scene is the cut itself
    out.push({t, x: it.x, y: it.y});
  }
  return out.sort((a, b) => a.t - b.t);
};

// ------------------------------------------------------------------ 1. INFINITE CANVAS
export const Ep010Canvas: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const board = scene.board ?? 1;
  const ap = (i: number, len = 14, off = 0) => interpolate(f, [bf(scene, i) + off, bf(scene, i) + off + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const md = moodOf(scene);
  let keys: BoardCameraKeyframe[];
  if (board === 1) {
    const b1 = bf(scene, 1), b2 = bf(scene, 2), b3 = bf(scene, 3);
    const stops: [number, number, number][] = [
      [0, -340, 1.0], [130, -340, 1.0], [152, 1360, 1.0], [b1 + 52, 1360, 1.1], [b1 + 74, 3060, 1.0], [b2 - 14, 3060, 1.0], [b2 + 8, 4760, 1.0],
      [b2 + 152, 4760, 1.0], [b2 + 174, 6460, 1.0], [b3 - 14, 6460, 1.0], [b3 + 8, 8160, 1.0], [b3 + 150, 8160, 1.0],
    ];
    // no zoom pulses (owner, Dec 10, 2026): the camera only glides between stops; beats come from props drawing on the words
    const all: BoardCameraKeyframe[] = stops.map(([frame, x, zoom]) => ({frame, x, y: 0, zoom}));
    keys = all.filter((k, i, arr) => arr.findIndex((o) => o.frame === k.frame) === i).sort((p, q) => p.frame - q.frame);
  }
  else if (board === 2) keys = [
    {frame: 0, x: 1500, y: 0, zoom: 0.55}, {frame: bf(scene, 1) - 8, x: 1500, y: 0, zoom: 0.55}, {frame: bf(scene, 1) + 22, x: 0, y: 0, zoom: 1.0},
    {frame: bf(scene, 2) - 8, x: 0, y: 0, zoom: 1.0}, {frame: bf(scene, 2) + 22, x: 1500, y: 0, zoom: 1.0},
    {frame: bf(scene, 3) - 8, x: 1500, y: 0, zoom: 1.0}, {frame: bf(scene, 3) + 22, x: 3000, y: 0, zoom: 1.0},
  ];
  else keys = [{frame: 0, x: 0, y: 0, zoom: 1.25}, {frame: bf(scene, 1) - 10, x: 0, y: 0, zoom: 1.2}, {frame: Math.round(scene.seconds * FPS), x: 0, y: -40, zoom: 0.62}];
  const cam = sampleInfiniteCamera(keys, f);
  const near = (x: number) => Math.abs(cam.x - x) < 1250; // only mount a region while the camera is on or next to it
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {board === 1 && (
          <>
            {/* A: the China map, a crimson Ascend pile almost level with a grey Nvidia pile */}
            <At x={-340} y={-60}>
              <svg width={1000} height={760} viewBox="-500 -380 1000 760" style={{position: 'absolute', left: -500, top: -380, overflow: 'visible'}}>
                <path d="M -300 -120 Q -180 -260 40 -230 Q 230 -250 330 -90 Q 400 60 260 150 Q 120 250 -60 200 Q -250 160 -320 40 Q -350 -40 -300 -120 Z" fill={md.bg2} stroke={KC.crimson} strokeWidth={9} strokeDasharray="28 16" opacity={ap(0, 18)} />
                <text x={0} y={-20} textAnchor="middle" fontFamily={KF.display} fontSize={120} fill={PAPER} opacity={ap(0, 14, 10) * 0.9}>CHINA</text>
              </svg>
            </At>
            <Prop x={-700} y={370} k={0.85}><D id="ep010.ascend-chip" f={f} t0={4} it={{mode: 'pile', n: 10, label: 'HUAWEI ASCEND'}} /></Prop>
            <Prop x={-20} y={370} k={0.85}><D id="ep010.ascend-chip" f={f} t0={75} it={{mode: 'pile', n: 12, tone: 'nvidia', label: 'NVIDIA'}} /></Prop>
            {/* B: the wall with its 2006 -> 2026 ruler */}
            <Prop x={1360} y={420} k={1.15}><D id="ep010.cuda-wall" f={f} t0={140} it={{label: 'CUDA'}} /></Prop>
            {/* C: twenty years old, free to download */}
            <Card x={3060} y={-250} o={ap(1, 14, 60)} w={620}><CardKicker t="FREE TO DOWNLOAD" /><CardBig t="$0" size={230} /><CardSmall t="20 YEARS OLD · NVIDIA'S CUDA" /></Card>
            <svg width={1000} height={160} style={{position: 'absolute', left: 3060 - 500, top: 300, overflow: 'visible'}} opacity={ap(1, 10, 80)}>
              <path d="M 80 80 L 900 80" stroke={KC.crimson} strokeWidth={10} strokeDasharray="24 14" fill="none" /><path d="M 900 80 l -34 -24 v 48 z" fill={KC.crimson} />
            </svg>
            {/* D: first half of 2026, Huawei's pile */}
            {near(4760) && <>
            <Prop x={4480} y={430} k={0.75}><D id="ep010.ascend-chip" f={f} t0={bf(scene, 2)} it={{mode: 'pile', n: 12, label: 'HUAWEI · AI CHIPS IN CHINA'}} /></Prop>
            <Card x={5060} y={-300} o={ap(2, 14, 8)} w={520}><CardKicker t="IDC · ESTIMATE" /><CardBig t="1ST HALF 2026" size={92} /><CardSmall t="CHINA AI CHIP SHIPMENTS" /></Card>
            </>}
            {/* highlight hits on the narrated reveals (no zoom pulses) */}
            <Hit f={f} t={78} x={-20} y={250} r={420} />
            <Hit f={f} t={158} x={1360} y={300} r={460} />
            <Hit f={f} t={bf(scene, 1) + 80} x={3060} y={-200} r={420} />
            <Hit f={f} t={bf(scene, 1) + 98} x={3060} y={380} r={360} />
            <Hit f={f} t={bf(scene, 2) + 14} x={5060} y={-250} r={420} />
            <Hit f={f} t={bf(scene, 2) + 66} x={4480} y={300} r={420} />
            <Hit f={f} t={bf(scene, 2) + 120} x={4760} y={100} r={400} />
            <Hit f={f} t={bf(scene, 3) + 38} x={8160} y={200} r={420} c="#8A96A6" />
            <Hit f={f} t={bf(scene, 3) + 102} x={8160 + 280} y={300} r={400} />
            <Hit f={f} t={bf(scene, 3) + 150} x={8160 + 330} y={420} r={380} />
            {/* D2 / E: the bars */}
            {near(6460) && <svg width={1500} height={720} viewBox="-750 -600 1500 720" style={{position: 'absolute', left: 6460 - 750, top: 420 - 600, overflow: 'visible'}}>
              <line x1={-440} y1={0} x2={500} y2={0} stroke={INKC} strokeWidth={6} opacity={0.6} />
              <text x={-340} y={-460} textAnchor="start" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={INKC}>H1 2026 · CHINA AI CHIPS · IDC ESTIMATE</text>
              <Bar x={-320} w={210} h={285} p={ap(2, 36, 176)} color={KC.crimson} label="HUAWEI" num="~570K" />
            </svg>}
            {near(8160) && <svg width={1500} height={720} viewBox="-750 -600 1500 720" style={{position: 'absolute', left: 8160 - 750, top: 420 - 600, overflow: 'visible'}}>
              <line x1={-440} y1={0} x2={500} y2={0} stroke={INKC} strokeWidth={6} opacity={0.6} />
              <text x={-340} y={-460} textAnchor="start" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={INKC}>H1 2026 · CHINA AI CHIPS · IDC ESTIMATE</text>
              <Bar x={-320} w={210} h={285} p={1} color={KC.crimson} label="HUAWEI" num="~570K" />
              <Bar x={-60} w={210} h={340} p={ap(3, 36, 4)} color="#8A96A6" label="NVIDIA" num="~680K" />
              <Bar x={230} w={110} h={340} p={ap(3, 24, 100)} color="#8A96A6" label="H1 2025" num="" ghost o={0.85} />
              <Bar x={350} w={70} h={85} p={ap(3, 24, 108)} color={KC.crimson} label="" num="" ghost o={0.85} />
              <text x={330} y={92} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={2} fill={INKC} opacity={ap(3, 12, 116)}>A YEAR EARLIER: NVIDIA ≈ 4× HUAWEI</text>
            </svg>}
          </>
        )}
        {board === 2 && (
          <>
            {[0, 1500, 3000].map((x, i) => (
              <div key={i} style={{position: 'absolute', left: x - 120, top: -430, width: 240, textAlign: 'center', opacity: ap(0, 12, 6 + i * 8)}}>
                <span style={{display: 'inline-block', background: KC.crimson, color: PAPER, fontFamily: KF.display, fontSize: 150, lineHeight: 1, padding: '0 40px', border: '6px solid #0A0A0A'}}>{i + 1}</span>
              </div>
            ))}
            <Prop x={0} y={380} k={1.05}><D id="ep010.ai-model" f={f} t0={bf(scene, 1)} it={{mode: 'blueprint', label: 'DEEPSEEK V5 · ON ASCEND'}} /></Prop>
            <At x={0} y={430}><div style={{opacity: ap(1, 12, 40), textAlign: 'center', width: 700, marginLeft: -350}}><span style={{display: 'inline-block', background: PAPER, color: '#0A0A0A', fontFamily: KF.head, fontWeight: 700, fontSize: 34, letterSpacing: 4, padding: '6px 20px', border: '5px solid #0A0A0A'}}>☐ BUILT FROM SCRATCH?</span></div></At>
            <Prop x={1500} y={420} k={0.95}><D id="ep010.superpod" f={f} t0={bf(scene, 2)} it={{cabinets: 6, label: 'ASCEND 950 SUPERPOD'}} /></Prop>
            <At x={1500} y={-330}><div style={{opacity: ap(2, 12, 24), textAlign: 'center', width: 600, marginLeft: -300}}><span style={{display: 'inline-block', background: PAPER, color: '#0A0A0A', fontFamily: KF.display, fontSize: 100, padding: '0 26px', border: '5px solid #0A0A0A'}}>2027 · ON TIME?</span></div></At>
            <At x={3000} y={-80}>
              <div style={{width: 720, marginLeft: -360, textAlign: 'center', opacity: ap(3, 12, 6)}}>
                <div style={{fontFamily: KF.display, fontSize: 220, lineHeight: 1, color: INKC}}>5,200</div>
                <div style={{fontFamily: KF.head, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: INKC}}>DEVELOPERS · PER MONTH</div>
                <div style={{fontFamily: KF.display, fontSize: 150, lineHeight: 1, color: KC.crimson, opacity: ap(3, 14, 50)}}>↗ ?</div>
              </div>
            </At>
            <Prop x={3000} y={560} k={0.55}><D id="ep010.dev-desk" f={f} t0={bf(scene, 3) + 10} it={{mode: 'row'}} /></Prop>
          </>
        )}
        {board === 3 && (
          <>
            <svg width={1500} height={900} viewBox="-750 -450 1500 900" style={{position: 'absolute', left: -750, top: -450, overflow: 'visible'}}>
              <path d="M -420 -140 Q -280 -300 60 -270 Q 300 -300 440 -110 Q 540 60 360 190 Q 160 300 -80 250 Q -330 210 -440 50 Q -480 -50 -420 -140 Z" fill={md.bg2} stroke={KC.crimson} strokeWidth={9} strokeDasharray="28 16" opacity={ap(0, 18)} />
              <text x={0} y={200} textAnchor="middle" fontFamily={KF.display} fontSize={110} fill={INKC} opacity={0.35}>CHINA</text>
            </svg>
            <Prop x={0} y={300} k={1.35}><D id="ep010.cuda-wall" f={f} t0={0} it={{mode: 'crack'}} /></Prop>
            {[-520, -380, 380, 520].map((x, i) => <Prop key={i} x={x} y={330} k={0.7}><D id="ep010.ascend-chip" f={f} t0={20 + i * 6} it={{label: i === 0 ? 'HUAWEI' : undefined}} /></Prop>)}
            <At x={0} y={-340}><div style={{width: 1100, marginLeft: -550, textAlign: 'center', opacity: ap(1, 16, 20), fontFamily: KF.display, fontSize: 130, lineHeight: 1, color: GREEN2, letterSpacing: 4}}>CUDA CODE STILL RUNS HERE</div></At>
          </>
        )}
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 2. MAP FLYOVER
const SC: [number, number] = [-121.95, 37.35], TO: [number, number] = [-79.38, 43.65], HZ: [number, number] = [120.15, 30.27], SZ: [number, number] = [114.06, 22.54], HH: [number, number] = [111.67, 40.84], BJ: [number, number] = [116.4, 39.9], SH: [number, number] = [121.47, 31.23];
export const Ep010Map: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const board = scene.board ?? 1;
  const ap = (a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const map = {ocean: '#071524', land: '#1E3A5C', graticule: true};
  let body: React.ReactNode = null, overlay: React.ReactNode = null;
  if (board === 1) { // L9: a free download from California becomes a wall across China
    body = (
      <WorldMap from={{center: [-40, 38], zoom: 1.7}} to={{center: [112, 36], zoom: 3.2}} delay={d(0.3)} duration={d(0.4)} highlight={['China']} {...map}>
        <MapPin at={SC} delay={4} label="SANTA CLARA" sublabel="CUDA · FREE DOWNLOAD" side="right" />
        <MapPin at={BJ} delay={d(0.7)} label="CHINA" sublabel="THE HARDEST WALL" side="left" />
      </WorldMap>
    );
    overlay = <Prop x={1450} y={900} k={0.75}><D id="ep010.cuda-wall" f={f} t0={d(0.62)} it={{}} /></Prop>;
  } else if (board === 2) { // L16: Toronto, 2012
    body = (
      <WorldMap from={{center: [-60, 38], zoom: 2.4}} to={{center: TO, zoom: 8}} delay={4} duration={d(0.4)} highlight={['Canada']} {...map}>
        <MapPin at={TO} delay={d(0.4)} label="TORONTO" sublabel="2012" side="right" />
      </WorldMap>
    );
    overlay = (
      <>
        <Prop x={520} y={900} k={0.62}><D id="ep010.gpu-card" f={f} t0={d(0.45)} it={{mode: 'pair'}} /></Prop>
        <Prop x={1400} y={900} k={0.7}><D id="ep010.ai-model" f={f} t0={d(0.62)} it={{label: 'ALEXNET · 2012'}} /></Prop>
      </>
    );
  } else if (board === 3) { // L62: Hangzhou, DeepSeek ships tools
    body = (
      <WorldMap from={{center: [108, 34], zoom: 3.4}} to={{center: HZ, zoom: 8}} delay={4} duration={d(0.4)} highlight={['China']} {...map}>
        <MapPin at={HZ} delay={d(0.4)} label="DEEPSEEK" sublabel="HANGZHOU" side="right" />
      </WorldMap>
    );
    overlay = (
      <>
        <Card x={560} y={160} o={ap(6) * (1 - ap(d(0.4), 10))} w={560}><CardKicker t="SEPTEMBER 30" /><CardBig t="TOOLS FOR ASCEND" size={80} /><CardSmall t="FREE PACKAGE" /></Card>
        <Prop x={1450} y={900} k={0.8}><D id="ep010.code-port" f={f} t0={d(0.5)} it={{mode: 'box', label: 'DEEPSEEK · ASCEND TOOLS'}} /></Prop>
      </>
    );
  } else if (board === 4) { // L66: Shenzhen
    body = (
      <WorldMap from={{center: HZ, zoom: 6}} to={{center: SZ, zoom: 9}} delay={4} duration={d(0.45)} highlight={['China']} {...map}>
        <RouteLine points={[HZ, [118, 25.5], SZ]} delay={6} duration={d(0.4)} width={6} trail />
        <MapPin at={SZ} delay={d(0.45)} label="SHENZHEN" sublabel="GOVERNMENT ANNOUNCEMENT" side="right" />
      </WorldMap>
    );
    overlay = <Card x={1450} y={640} o={ap(d(0.55))} w={620}><CardKicker t="A BIGGER RESULT" /><CardBig t="CLAIMED" size={96} /><CardSmall t="NOT YET CHECKED" /></Card>;
  } else { // board 5, L73: Inner Mongolia
    body = (
      <WorldMap from={{center: SZ, zoom: 4.2}} to={{center: HH, zoom: 6.5}} delay={4} duration={d(0.45)} highlight={['China']} {...map}>
        <MapPin at={HH} delay={d(0.45)} label="INNER MONGOLIA" sublabel="DATA CENTER" side="right" />
      </WorldMap>
    );
    overlay = (
      <>
        <Prop x={520} y={900} k={0.8}><D id="ep010.superpod" f={f} t0={d(0.5)} it={{cabinets: 5}} /></Prop>
        <Card x={1440} y={420} o={ap(d(0.6))} w={600}><CardKicker t="SOME REPORTS" /><CardBig t="160,000 CHIPS" size={92} /><CardSmall t="UNCONFIRMED" /></Card>
      </>
    );
  }
  return <AbsoluteFill>{body}{overlay}</AbsoluteFill>;
};

// ------------------------------------------------------------------ 3. PARALLAX 2.5D (ch4, L55-L56): one Ascend chip, the camera pulls back, a SuperPoD builds
export const Ep010Parallax: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const md = moodOf(scene);
  const svg = (node: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{node}</svg>;
  return (
    <AbsoluteFill>
      <Parallax25D push={0.28} driftX={-120} float={4} layers={[
        {depth: 0, node: svg(<circle cx={1500} cy={260} r={160} fill={PAPER} opacity={0.07} />)},
        {depth: 0.25, node: <Range y={720} color={md.bg2} seed={3} amp={180} />},
        {depth: 0.5, node: svg(<g transform="translate(960 880) scale(1.2)"><D id="ep010.ascend-chip" f={f} t0={4} it={{label: 'ONE ASCEND CHIP'}} /></g>)},
        {depth: 0.7, node: svg(<g opacity={interpolate(f, [bf(scene, 1) - 10, bf(scene, 1) + 10], [0, 1], cl)} transform="translate(960 840) scale(0.95)"><D id="ep010.superpod" f={f} t0={bf(scene, 1)} it={{cabinets: 7, label: 'SUPERPOD · HUAWEI SAYS'}} /></g>)},
        {depth: 1, node: svg(<rect y={1030} width={1920} height={60} fill="#071524" />)},
      ]} />
      {kick('THOUSANDS OF CHIPS, ONE MACHINE', bf(scene, 1) + 20, f, 120)}
    </AbsoluteFill>
  );
};


// ------------------------------------------------------------------ 4. CANVAS JOURNEY (DIRECTOR-NOTES 74)
// One infinite canvas for a run of lines: each line is a "stop" (its Compose picture drawn straight on the mood colour), and the camera
// travels between the stops on a zigzag path with a crimson trail. scene.stops = [{t0, x, y, scene}], t0 in seconds from the scene start.
const COMPOSE_COMP = COMPOSE.Comp as unknown as React.FC<{scene: any}>;
export const Ep010Journey: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const stops: {t0: number; x: number; y: number; scene: any}[] = scene.stops ?? [];
  const sf = (i: number) => Math.round(stops[i].t0 * FPS);
  let cur = 0;
  stops.forEach((_, i) => { if (f >= sf(i) - 8) cur = i; });
  const keys: BoardCameraKeyframe[] = [];
  stops.forEach((st, i) => {
    const arrive = i === 0 ? 0 : sf(i) + 8;
    const leave = i + 1 < stops.length ? Math.max(arrive + 2, sf(i + 1) - 10) : Math.max(arrive + 2, Math.round(scene.seconds * FPS));
    const style = (i + (scene.line ?? 0)) % 3;
    const [z0, z1, dx] = style === 0 ? [1.04, 1.11, 0] : style === 1 ? [1.04, 1.11, -70] : [1.04, 1.11, 70]; // always a slow push-in, never in-and-out
    keys.push({frame: arrive, x: st.x, y: st.y + 100, zoom: z0});
    keys.push({frame: leave, x: st.x + dx, y: st.y + 100, zoom: z1});
  });
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {stops.map((st, i) => {
          if (Math.abs(i - cur) > 1) return null;
          const nx = stops[i + 1];
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: st.x - 960, top: st.y - 540, width: 1920, height: 1080}}>
                <Sequence from={sf(i)} layout="none"><COMPOSE_COMP scene={st.scene} /></Sequence>
                {itemFrames(st.scene).slice(0, 5).map((h, k) => <Hit key={k} f={f} t={sf(i) + h.t} x={h.x} y={Math.min(h.y, 800)} r={380} />)}
              </div>
              {nx && (
                <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={interpolate(f, [sf(i + 1) - 14, sf(i + 1) - 2], [0, 0.9], cl)}>
                  <path d={`M ${st.x + 760} ${st.y + 20} C ${st.x + 1200} ${st.y + 20}, ${nx.x - 1200} ${nx.y - 20}, ${nx.x - 760} ${nx.y - 20}`} stroke={KC.crimson} strokeWidth={10} strokeDasharray="26 16" fill="none" strokeLinecap="round" />
                  <path d={`M ${nx.x - 760} ${nx.y - 20} l -36 -26 v 52 z`} fill={KC.crimson} />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </CrimsonInfiniteBoard>
      {stops[cur]?.scene.source && (
        <div key={cur} style={{position: 'absolute', left: 64, right: 64, bottom: 64, fontFamily: KF.mono, fontSize: 18, color: 'rgba(242,238,230,0.72)', opacity: interpolate(f, [sf(cur) + 8, sf(cur) + 16], [0, 1], cl), borderLeft: `4px solid ${KC.crimson}`, paddingLeft: 12}}>
          SOURCE · {stops[cur].scene.source}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 5. THE LISTENER ASKS, THE HOST ANSWERS (DIRECTOR-NOTES 72)
// scene.beats = [0, answerStart]; scene.screen = {hero?: {id, it}, rows?: string[]} is the answer's picture on the host's screen.
const FOCUS_WIDE = {x: 860, y: 560};
const Screen: React.FC<{scene: any; f: number; ans: number; asking: boolean}> = ({scene, f, ans, asking}) => {
  const sc = scene.screen ?? {};
  const o = interpolate(f, [ans, ans + 10], [0, 1], cl);
  return (
    <g>
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={i * 80} x2={i * 80} y1={0} y2={380} stroke="#1A2B40" strokeWidth={2} />)}
      {asking && <text x={320} y={262} textAnchor="middle" fontFamily={KF.display} fontSize={230} fill={KC.crimson} opacity={interpolate(f, [4, 14], [0, 1], cl)}>?</text>}
      {!asking && (
        <g opacity={o}>
          {sc.hero && <g transform={`translate(320 ${(sc.rows ?? []).length ? 350 : 330}) scale(${(sc.rows ?? []).length ? 0.4 : (sc.k ?? 0.46)})`}><D id={sc.hero.id} f={f} t0={ans + 4} it={sc.hero.it ?? {}} /></g>}
          {(sc.rows ?? []).slice(0, 2).map((r: string, i: number) => (
            <text key={i} x={320} y={52 + i * 46} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={Math.min(34, Math.floor(540 / (r.length * 0.8)))} letterSpacing={2} fill={i === 0 ? KC.crimson : PAPER} opacity={interpolate(f, [ans + 10 + i * 8, ans + 18 + i * 8], [0, 1], cl)}>{r}</text>
          ))}
        </g>
      )}
    </g>
  );
};

export const Ep010Host: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const dur = Math.max(1, Math.round(scene.seconds * FPS));
  const hasAns = (scene.beats ?? []).length > 1;
  const ans = hasAns ? bf(scene, 1) : 99999;
  const asking = f < ans;
  const abs = Math.round((scene.t0abs ?? 0) * FPS) + f;
  const lv = (arr: number[], i: number) => (arr[i] ?? 0) / 9;
  const sm = (arr: number[]) => Math.max(0, Math.min(1, 0.5 * lv(arr, abs) + 0.3 * lv(arr, abs - 1) + 0.2 * lv(arr, abs + 1)));
  const blinkOf = (k: number) => ((f + (scene.line ?? 0) * 17 + k) % 97) < 4 ? 1 - Math.abs(((f + (scene.line ?? 0) * 17 + k) % 97) - 2) / 2 : 0;
  const pt = hasAns ? interpolate(f, [ans + 6, ans + 18, ans + 64, ans + 80], [0, 1, 1, 0], {...cl, easing: Easing.inOut(Easing.cubic)}) : 0;
  const hostPose: HostPose = {
    mouth: sm(MOUTH as number[]), blink: blinkOf(0),
    brow: asking ? interpolate(f, [10, 24], [0, 0.7], cl) : interpolate(f - ans, [0, 6, 20], [0, 0.4, 0], cl),
    look: asking ? -0.9 : (pt > 0.2 ? pt : 0.2), point: pt,
    nod: asking ? Math.sin(f / 14) * 1.5 : Math.sin(Math.max(0, f - ans) / 6) * 2 * interpolate(f - ans, [0, 40], [1, 0], cl), breathe: Math.sin(f / 50),
  };
  const lPose: ListenerPose = {
    mouth: sm(MOUTHQ as number[]), blink: blinkOf(31),
    brow: asking ? 0.6 + 0.3 * Math.sin(f / 9) : 0.15,
    tilt: asking ? -5 : 3 * Math.sin(f / 30), lean: asking ? interpolate(f, [0, 12], [0, 1], cl) : interpolate(f - ans, [0, 16], [1, 0], cl),
    hand: asking ? interpolate(f, [0, 12], [0, 1], {...cl, easing: Easing.out(Easing.back(1.6))}) : interpolate(f - ans, [0, 14], [1, 0], cl),
    look: asking ? 0 : 0.8, breathe: Math.sin(f / 44 + 1),
  };
  const bubble = asking ? interpolate(f, [2, 14], [0, 1], {...cl, easing: Easing.out(Easing.back(2.2))}) * interpolate(f, [ans - 10, ans], [1, 0], cl) : 0;
  const md = moodOf(scene);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const t = hasAns ? interpolate(f, [ans - 2, ans + 16], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)}) : 0;
  const u = f / dur;
  const cam = hasAns
    ? {s: lerp(lerp(1.02, 1.08, u * 3), 1.34 + 0.04 * u, t), x: lerp(FOCUS_WIDE.x, 1040, t), y: lerp(FOCUS_WIDE.y, 470, t)}
    : {s: lerp(1.02, 1.16, u), x: lerp(FOCUS_WIDE.x, 700, u), y: lerp(FOCUS_WIDE.y, 520, u)};
  const tx = Math.min(0, Math.max(1920 * (1 - cam.s), 960 - cam.x * cam.s));
  const ty = Math.min(0, Math.max(1080 * (1 - cam.s), 540 - cam.y * cam.s));
  const beside = (
    <g transform="translate(300 604)">
      <Listener p={lPose} />
      {bubble > 0.01 && <AskBubble k={bubble} />}
    </g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${cam.s})`}}>
        <AnalystHost pose={hostPose} hostX={800} beside={beside} set={{wall: md.bg, wallDark: md.bg2, f, screen: <Screen scene={scene} f={f} ans={ans} asking={asking} />}} />
      </div>
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px rgba(0,0,0,0.5)'}} />
      {scene.hedge && <div style={{position: 'absolute', left: 60, top: 60, background: KC.crimson, color: PAPER, fontFamily: KF.head, fontWeight: 700, fontSize: 30, letterSpacing: 4, padding: '8px 20px', border: '4px solid #0A0A0A', opacity: interpolate(f, [ans + 6, ans + 14], [0, 1], cl)}}>{scene.hedge}</div>}
    </AbsoluteFill>
  );
};
