import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {CrimsonInfiniteBoard, sampleInfiniteCamera, type BoardCameraKeyframe} from '../kit/InfiniteBoard';
import {Prop, Plate, Card, CardKicker, CardBig, CardSmall, Link, Range} from './Ep004Scenes';
import {C as KC, F as KF} from '../kit/theme';
import {MOODS} from '../theme';
import {CUSTOM} from '../props/custom';
import {AnalystHost, HOST_FOCUS, type HostPose} from '../host/AnalystHost';
import {GpuBoard, AscendChip, HbmStack, Superpod} from '../props/custom/ep009/Chips';
import {BudgetLedger, LicenseForm, Fab} from '../props/custom/ep009/Plant';
import MOUTH from '../data/ep009-mouth.json';
import type {Scene} from '../types';

// Photo credits: Jensen Huang by Peter Dasilva (EU, CC BY 4.0, Wikimedia Commons).
// EP 009 technique scenes + the analyst host + framed stock cards (DIRECTOR-NOTES 55, 62, 63, 69).
// `beats` = start of every narration line in seconds from the scene start; `board` picks the variant.
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
type SceneProps = {scene: Scene & Record<string, any>};
const bf = (scene: any, i: number) => Math.round(((scene.beats ?? [])[i] ?? 0) * FPS);
const ease = Easing.inOut(Easing.cubic);
const moodOf = (scene: any) => (MOODS as any)[scene.mood] ?? (MOODS as any).navy;

// A custom prop drawn by id (the same registry Compose uses), origin = ground.
const Draw: React.FC<{id: string; f: number; t0: number; it?: any; fg?: string}> = ({id, f, t0, it = {}, fg = PAPER}) => {
  const P = CUSTOM[id];
  if (!P) throw new Error(`ep009 scene: unknown custom prop ${id}`);
  return <P.Comp f={f} t0={t0} fg={fg} it={it} />;
};

// ------------------------------------------------------------------ 1. THE ANALYST HOST
// scene.cam: close | wide | push | wide-push | punch | pan-screen | pull-out.  scene.screens: [{at: beat index, prop?, it?, title?, rows?, stamp?, big?}].
type ScreenSpec = {at: number; prop?: string; it?: any; title?: string; rows?: string[]; stamp?: string; big?: string; k?: number};
const ScreenView: React.FC<{s: ScreenSpec; f: number; t0: number}> = ({s, f, t0}) => {
  const o = interpolate(f, [t0, t0 + 10], [0, 1], cl);
  const k = s.k ?? 0.55;
  return (
    <g opacity={o}>
      <rect width={640} height={380} fill="#0E1A2A" />
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={i * 80} x2={i * 80} y1={0} y2={380} stroke="#1A2B40" strokeWidth={2} />)}
      {s.prop && <g transform={`translate(320 ${s.title ? 330 : 345}) scale(${k})`}><Draw id={s.prop} f={f} t0={t0 + 4} it={s.it} /></g>}
      {s.title && <text x={24} y={40} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={KC.crimson}>{s.title}</text>}
      {s.rows && s.rows.map((r, i) => (
        <text key={i} x={40} y={110 + i * 62} fontFamily={KF.head} fontWeight={700} fontSize={40} letterSpacing={2} fill={PAPER} opacity={interpolate(f, [t0 + 8 + i * 8, t0 + 16 + i * 8], [0, 1], cl)}>{r}</text>
      ))}
      {s.big && <text x={320} y={250} textAnchor="middle" fontFamily={KF.display} fontSize={190} fill={KC.crimson} opacity={interpolate(f, [t0 + 6, t0 + 14], [0, 1], cl)}>{s.big}</text>}
      {s.stamp && (
        <g transform={`translate(320 300) rotate(-8) scale(${interpolate(f, [t0 + 22, t0 + 28], [1.6, 1], {...cl, easing: Easing.out(Easing.back(2))})})`} opacity={interpolate(f, [t0 + 22, t0 + 25], [0, 1], cl)}>
          <rect x={-s.stamp.length * 12 - 20} y={-34} width={s.stamp.length * 24 + 40} height={68} fill="#0E1A2A" stroke={KC.crimson} strokeWidth={6} />
          <text y={13} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={36} letterSpacing={3} fill={KC.crimson}>{s.stamp}</text>
        </g>
      )}
    </g>
  );
};

const camFor = (cam: string, u: number, f: number, punchAt: number) => {
  // framings: MS = host + screen (focus between them, the screen stays whole), WS = the room, CU only for punch-ins.
  const R = HOST_FOCUS.room, MS = {x: 1010, y: 470}, H = HOST_FOCUS.head, S = HOST_FOCUS.screen;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const e = ease(Math.max(0, Math.min(1, u)));
  switch (cam) {
    case 'close': return {s: lerp(1.32, 1.38, u), x: MS.x + 20, y: MS.y};
    case 'wide': return {s: lerp(1.0, 1.06, u), x: R.x, y: R.y};
    case 'push': return {s: lerp(1.0, 1.4, e), x: lerp(R.x, MS.x, e), y: lerp(R.y, MS.y, e)};
    case 'wide-push': { const t = ease(Math.max(0, Math.min(1, (u - 0.25) / 0.75))); return {s: lerp(1.0, 1.4, t), x: lerp(R.x, MS.x, t), y: lerp(R.y, MS.y, t)}; }
    case 'punch': { const t = interpolate(f, [punchAt, punchAt + 6], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}); return {s: lerp(1.38, 1.85, t), x: lerp(MS.x, 519, t), y: lerp(MS.y, H.y + 30, t)}; } // CU: the frame's right edge stops before the screen
    case 'pan-screen': { const t = ease(Math.max(0, Math.min(1, u / 0.55))); return {s: 1.4, x: lerp(MS.x - 120, S.x - 60, t), y: lerp(MS.y, S.y + 80, t)}; }
    case 'pull-out': return {s: lerp(1.6, 1.0, e), x: lerp(MS.x, R.x, e), y: lerp(MS.y, R.y, e)};
    default: return {s: 1, x: R.x, y: R.y};
  }
};

export const Ep009Host: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const dur = Math.max(1, Math.round(scene.seconds * FPS));
  const beats: number[] = scene.beats ?? [0];
  const texts: string[] = scene.texts ?? [];
  const bi = Math.max(0, beats.filter((b) => b * FPS <= f).length - 1);
  // lip-sync: voice loudness per frame of the whole episode (src/data/ep009-mouth.json, 0..9)
  const abs = Math.round((scene.t0abs ?? 0) * FPS) + f;
  const m = (MOUTH as number[]);
  const lv = (i: number) => (m[i] ?? 0) / 9;
  const mouth = Math.max(0, Math.min(1, 0.5 * lv(abs) + 0.3 * lv(abs - 1) + 0.2 * lv(abs + 1)));
  const isQ = /\?/.test(texts[bi] ?? '');
  const lineStart = bf(scene, bi);
  const brow = Math.max(isQ ? interpolate(f, [lineStart, lineStart + 8], [0, 1], cl) : 0, interpolate(f - lineStart, [0, 5, 18], [0, 0.35, 0], cl));
  const blink = ((f + (scene.line ?? 0) * 17) % 97) < 4 ? 1 - Math.abs(((f + (scene.line ?? 0) * 17) % 97) - 2) / 2 : 0;
  const pointAt: number[] = scene.pointAt ?? [];
  const pt = pointAt.reduce((acc, b) => { const s0 = bf(scene, b) + 4; return Math.max(acc, interpolate(f, [s0, s0 + 10, s0 + 54, s0 + 70], [0, 1, 1, 0], {...cl, easing: ease})); }, 0);
  const shortLine = (texts[bi] ?? '').split(/\s+/).length <= 6;
  const nod = shortLine ? Math.sin(Math.max(0, f - lineStart) / 5) * 3 * interpolate(f - lineStart, [0, 30], [1, 0], cl) : Math.sin(f / 45) * 1.2;
  const pose: HostPose = {mouth, blink, brow, look: pt > 0.2 ? pt : (scene.cam === 'pan-screen' ? 0.6 : 0), point: pt, nod, breathe: Math.sin(f / 50)};
  const screens: ScreenSpec[] = scene.screens ?? [];
  const cur = [...screens].reverse().find((s) => bf(scene, s.at) <= f) ?? screens[0];
  const md = moodOf(scene);
  const cam = camFor(scene.cam ?? 'wide', f / dur, f, scene.punchAt ?? (beats.length > 1 ? bf(scene, 1) : 8));
  const tx = Math.min(0, Math.max(1920 * (1 - cam.s), 960 - cam.x * cam.s));
  const ty = Math.min(0, Math.max(1080 * (1 - cam.s), 540 - cam.y * cam.s));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${cam.s})`}}>
        <AnalystHost pose={pose} set={{wall: md.bg, wallDark: md.bg2, f, cork: scene.cork, screen: cur ? <ScreenView key={cur.at} s={cur} f={f} t0={bf(scene, cur.at)} /> : undefined}} />
      </div>
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px rgba(0,0,0,0.55)'}} />
      {scene.hedge && <div style={{position: 'absolute', left: 60, top: 60, background: KC.crimson, color: PAPER, fontFamily: KF.head, fontWeight: 700, fontSize: 30, letterSpacing: 4, padding: '8px 20px', border: '4px solid #0A0A0A', opacity: interpolate(f, [6, 14], [0, 1], cl)}}>{scene.hedge}</div>}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 2. FRAMED STOCK CARD (half-screen, never full-frame; DIRECTOR-NOTES 63)
export const Ep009Stock: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const pr = scene.prop;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 190, width: 900, height: 560, border: '8px solid #0A0A0A', boxShadow: '14px 16px 0 rgba(0,0,0,0.45)', overflow: 'hidden', opacity: o, transform: `translateX(${(1 - o) * -60}px) rotate(-1deg)`, background: '#000'}}>
        <OffthreadVideo src={staticFile(`assets/ep009/footage/${scene.clip}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) saturate(0.8)', transform: `scale(${1.04 + 0.04 * (f / Math.max(1, scene.seconds * FPS))})`}} />
        <div style={{position: 'absolute', left: 16, top: 16, background: 'rgba(10,10,10,0.8)', color: PAPER, fontFamily: KF.mono, fontWeight: 700, fontSize: 22, letterSpacing: 4, padding: '6px 14px'}}>ILLUSTRATIVE</div>
      </div>
      {scene.cardLabel && <div style={{position: 'absolute', left: 90, top: 790, width: 900, textAlign: 'center', fontFamily: KF.head, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: PAPER, opacity: interpolate(f, [10, 20], [0, 1], cl)}}>{scene.cardLabel}</div>}
      {pr && <Prop x={1440} y={830} k={pr.k ?? 0.95}><Draw id={pr.p} f={f} t0={pr.t0 ?? 10} it={pr} /></Prop>}
      {scene.stamp && (
        <div style={{position: 'absolute', left: 1440 - 300, top: 170, width: 600, textAlign: 'center', opacity: interpolate(f, [scene.stampAt ?? 30, (scene.stampAt ?? 30) + 4], [0, 1], cl), transform: `rotate(-6deg) scale(${interpolate(f, [scene.stampAt ?? 30, (scene.stampAt ?? 30) + 6], [1.5, 1], {...cl, easing: Easing.out(Easing.back(2))})})`}}>
          <span style={{display: 'inline-block', border: `7px solid ${KC.crimson}`, color: KC.crimson, fontFamily: KF.head, fontWeight: 700, fontSize: 54, letterSpacing: 4, padding: '4px 24px', background: 'rgba(10,10,10,0.35)'}}>{scene.stamp}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 3. INFINITE CANVAS
// board 1 (ch0, L3-L5): Huang's share ring 95% -> 0%, then the board outside China.  board 2 (ch4, L60-L64): Ascend, 2019 blacklist, 2020 TSMC stop, SMIC.
const ShareRing: React.FC<{f: number; up: number; down: number}> = ({f, up, down}) => {
  const pct = interpolate(f, [up, up + 40], [0, 95], {...cl, easing: Easing.out(Easing.cubic)}) * (1 - interpolate(f, [down, down + 40], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)}));
  const r = 170, circ = 2 * Math.PI * r;
  return (
    <svg width={520} height={520} viewBox="-260 -260 520 520" style={{position: 'absolute', left: -260, top: -260, overflow: 'visible'}}>
      <circle r={r} fill="rgba(10,10,10,0.45)" stroke="rgba(242,238,230,0.22)" strokeWidth={34} />
      <circle r={r} fill="none" stroke={KC.crimson} strokeWidth={34} strokeDasharray={`${circ * pct / 100} ${circ}`} transform="rotate(-90)" />
      <text y={36} textAnchor="middle" fontFamily={KF.display} fontSize={130} fill={PAPER}>{`${Math.round(pct)}%`}</text>
      <text y={250} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={PAPER}>NVIDIA · CHINA AI CHIP SHARE</text>
      <text y={292} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={PAPER} opacity={0.7}>ACCORDING TO JENSEN HUANG</text>
    </svg>
  );
};
const At: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <div style={{position: 'absolute', left: x, top: y}}>{children}</div>;

export const Ep009Canvas: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const board = scene.board ?? 1;
  const ap = (i: number, len = 14, off = 0) => interpolate(f, [bf(scene, i) + off, bf(scene, i) + off + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const md = moodOf(scene);
  let keys: BoardCameraKeyframe[];
  if (board === 1) keys = [{frame: 0, x: 0, y: 0, zoom: 1.0}, {frame: bf(scene, 2) - 4, x: 0, y: 0, zoom: 1.0}, {frame: bf(scene, 2) + 40, x: 1500, y: 80, zoom: 0.62}];
  else keys = [
    {frame: 0, x: 0, y: 0, zoom: 1.1}, {frame: bf(scene, 1) - 6, x: 0, y: 0, zoom: 1.1}, {frame: bf(scene, 1) + 24, x: 1500, y: 0, zoom: 1.0},
    {frame: bf(scene, 2) + 24, x: 3000, y: 0, zoom: 1.0}, {frame: bf(scene, 3) + 10, x: 1500, y: 100, zoom: 0.42}, {frame: bf(scene, 4) - 4, x: 1500, y: 100, zoom: 0.42}, {frame: bf(scene, 4) + 30, x: 4500, y: 0, zoom: 1.0},
  ];
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {board === 1 ? (
          <>
            <Card x={-380} y={-340} o={ap(0, 14, 4)} w={460}><Img src={staticFile('assets/ep009/photos/jensen-huang.jpg')} style={{width: 340, height: 340, objectFit: 'cover', objectPosition: '50% 20%', border: '4px solid #0A0A0A', display: 'block', margin: '0 auto 12px'}} /><CardKicker t="NVIDIA'S CHIEF" /><CardBig t="JENSEN HUANG" size={64} /><CardSmall t="HIS OWN NUMBERS" /></Card>
            <At x={380} y={20}><ShareRing f={f} up={bf(scene, 0) + 14} down={bf(scene, 1)} /></At>
            <Link x1={-140} x2={110} y={20} start={bf(scene, 0) + 10} />
            <At x={1500} y={100}>
              <svg width={1400} height={900} viewBox="-700 -450 1400 900" style={{position: 'absolute', left: -700, top: -450, overflow: 'visible'}}>
                <path d="M -40 -330 Q 260 -380 420 -220 Q 560 -60 470 170 Q 330 360 40 330 Q -200 300 -230 120 Q -300 -120 -40 -330 Z" fill={md.bg2} stroke={KC.crimson} strokeWidth={10} strokeDasharray="30 18" opacity={ap(2, 20)} />
                <text x={120} y={-10} textAnchor="middle" fontFamily={KF.display} fontSize={110} fill={PAPER} opacity={ap(2, 14, 10)}>CHINA</text>
                <text x={120} y={50} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={34} letterSpacing={4} fill={PAPER} opacity={ap(2, 14, 16)}>2ND-BIGGEST AI MARKET</text>
                {f >= bf(scene, 2) && <g transform="translate(-520 300) scale(0.9)"><GpuBoard f={f} t0={bf(scene, 2) + 4} fg={PAPER} it={{label: 'LOCKED OUT'}} /></g>}
              </svg>
            </At>
          </>
        ) : (
          <>
            <Prop x={0} y={260} k={1.2}><AscendChip f={f} t0={6} fg={PAPER} it={{text: 'ASCEND', label: 'HUAWEI ASCEND', mode: f > bf(scene, 3) && f < bf(scene, 3) + 30 ? 'idle' : 'glow', idleAt: 0}} /></Prop>
            <At x={1500} y={-60}>
              <Card x={0} y={-260} o={ap(1)} w={520}><CardKicker t="2019 · US TRADE BLACKLIST" /><CardBig t="HUAWEI" size={84} /><CardSmall t="ENTITY LIST" /></Card>
              <div style={{position: 'absolute', left: -170, top: -120, transform: `rotate(-10deg) scale(${interpolate(f, [bf(scene, 1) + 22, bf(scene, 1) + 28], [1.6, 1], cl)})`, opacity: ap(1, 4, 22), border: `7px solid ${KC.crimson}`, color: KC.crimson, fontFamily: KF.head, fontWeight: 700, fontSize: 60, letterSpacing: 4, padding: '2px 22px'}}>LISTED</div>
            </At>
            <Prop x={3000} y={300} k={1.1}><Fab f={f} t0={bf(scene, 2)} fg={PAPER} it={{mode: 'shutter', text: 'TSMC', label: 'TAIWAN · 2020 · STOPS MAKING HUAWEI CHIPS'}} /></Prop>
            <Prop x={4500} y={300} k={1.1}><Fab f={f} t0={bf(scene, 4)} fg={PAPER} it={{mode: 'run', text: 'SMIC', label: "SMIC · CHINA'S BIGGEST CHIP FACTORY"}} /></Prop>
            <svg width={6000} height={200} style={{position: 'absolute', left: -600, top: 520, overflow: 'visible'}}>
              <line x1={0} y1={40} x2={6000} y2={40} stroke={PAPER} strokeWidth={6} opacity={0.5} />
              {[[600, 'NOW'], [2100, '2019'], [3600, '2020'], [5100, 'NEXT']].map(([x, t], i) => (
                <g key={i} transform={`translate(${x} 40)`}><circle r={16} fill={KC.crimson} stroke="#0A0A0A" strokeWidth={4} /><text y={70} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={PAPER}>{t}</text></g>
              ))}
            </svg>
            <div style={{position: 'absolute', left: 1500 - 400, top: -420, width: 800, textAlign: 'center', opacity: ap(3, 14, 18)}}><span style={{display: 'inline-block', background: KC.crimson, color: PAPER, fontFamily: KF.head, fontWeight: 700, fontSize: 64, letterSpacing: 5, padding: '8px 26px', border: '5px solid #0A0A0A'}}>IT DIDN'T END THERE</span></div>
          </>
        )}
      </CrimsonInfiniteBoard>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 4. MAP FLYOVER
const SZ: [number, number] = [114.06, 22.54], HZ: [number, number] = [120.15, 30.27], BJ: [number, number] = [116.4, 39.9], JB: [number, number] = [103.76, 1.49], SG: [number, number] = [103.82, 1.35], KL: [number, number] = [101.69, 3.14], SH: [number, number] = [121.47, 31.23];
export const Ep009Map: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const dur = Math.round(scene.seconds * FPS);
  const d = (frac: number) => Math.round(dur * frac);
  const board = scene.board ?? 1;
  const ap = (a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const map = {ocean: '#071524', land: '#1E3A5C', graticule: true};
  let body: React.ReactNode = null, overlay: React.ReactNode = null;
  if (board === 1) { // L11-L12: Reuters exclusive over China, dive to Shenzhen
    body = (
      <WorldMap from={{center: [108, 33], zoom: 3.2}} to={{center: SZ, zoom: 9}} delay={bf(scene, 1) - 4} duration={40} highlight={['China']} {...map}>
        <MapPin at={SZ} delay={bf(scene, 1) + 30} label="TENCENT" sublabel="SHENZHEN · BEHIND WECHAT" side="right" />
      </WorldMap>
    );
    overlay = <Card x={560} y={150} o={ap(6) * (1 - ap(bf(scene, 1) - 6, 10))} w={760}><CardKicker t="REUTERS · EXCLUSIVE · DEC 2" /><CardBig t="4 SOURCES" size={88} /><CardSmall t="PEOPLE FAMILIAR WITH THE PLANS" /></Card>;
  } else if (board === 2) { // L19: up the coast to Hangzhou
    body = (
      <WorldMap from={{center: SZ, zoom: 7}} to={{center: HZ, zoom: 7.5}} delay={4} duration={d(0.4)} highlight={['China']} {...map}>
        <RouteLine points={[SZ, [118, 25], HZ]} delay={6} duration={d(0.35)} width={6} trail />
        <MapPin at={SZ} delay={0} label="TENCENT" side="left" />
        <MapPin at={HZ} delay={d(0.4)} label="ALIBABA" sublabel="HANGZHOU" side="right" />
      </WorldMap>
    );
    overlay = <Prop x={1450} y={860} k={0.85}><BudgetLedger f={f} t0={d(0.55)} fg={PAPER} it={{title: 'ALIBABA · BUDGET', row: 'SET ASIDE', text: 'EVEN MORE', label: 'AMOUNT NOT GIVEN'}} /></Prop>;
  } else if (board === 3) { // L21: Beijing, ByteDance
    body = (
      <WorldMap from={{center: HZ, zoom: 6.5}} to={{center: BJ, zoom: 7.5}} delay={4} duration={d(0.4)} highlight={['China']} {...map}>
        <RouteLine points={[HZ, [118.5, 35], BJ]} delay={6} duration={d(0.35)} width={6} trail />
        <MapPin at={BJ} delay={d(0.4)} label="BYTEDANCE" sublabel="BEIJING · OWNS TIKTOK" side="right" />
      </WorldMap>
    );
    overlay = <Card x={1450} y={640} o={ap(d(0.6))} w={600}><CardKicker t="REPORTEDLY" /><CardBig t="ITS OWN CHIPS" size={70} /><CardSmall t="DESIGNING THEM IN-HOUSE" /></Card>;
  } else if (board === 4) { // L30: into the Malaysian data halls
    body = (
      <WorldMap from={{center: [112, 14], zoom: 4.2}} to={{center: [103.2, 2.6], zoom: 11}} delay={4} duration={d(0.55)} highlight={['Malaysia', 'Singapore']} {...map}>
        <MapPin at={JB} delay={d(0.3)} label="DATA CENTERS" sublabel="MALAYSIA" side="left" />
        <MapPin at={SG} delay={d(0.4)} label="SINGAPORE" side="right" />
      </WorldMap>
    );
    overlay = <Prop x={1460} y={900} k={0.9}><GpuBoard f={f} t0={d(0.6)} fg={PAPER} it={{label: 'NVIDIA SERVERS · IN THE RACKS'}} /></Prop>;
  } else if (board === 5) { // L120: Feb 17, back to Malaysia, the licence
    body = (
      <WorldMap from={{center: [-40, 30], zoom: 1.3}} to={{center: [103.2, 2.6], zoom: 8}} delay={d(0.3)} duration={d(0.45)} highlight={['Malaysia']} {...map}>
        <MapPin at={KL} delay={d(0.75)} label="RENTED SERVERS" sublabel="NEED A US LICENSE" side="left" />
      </WorldMap>
    );
    overlay = (
      <>
        <Card x={560} y={170} o={ap(4) * (1 - ap(d(0.32), 10))} w={520}><CardKicker t="WATCH · NO. 1" /><CardBig t="FEB 17, 2027" size={84} /><CardSmall t="90-DAY DEADLINE ENDS" /></Card>
        <Prop x={1460} y={900} k={0.75}><LicenseForm f={f} t0={d(0.8)} fg={PAPER} it={{fields: ['HQ: CHINA', 'COMPUTE > LIMIT'], verdict: 'LICENSE?', verdictAt: 30}} /></Prop>
      </>
    );
  } else { // board 6, L124: back to Shenzhen, the ledger lands
    body = (
      <WorldMap from={{center: [104, 14], zoom: 4.5}} to={{center: SZ, zoom: 9}} delay={2} duration={d(0.6)} highlight={['China']} {...map}>
        <MapPin at={SZ} delay={d(0.5)} label="SHENZHEN" sublabel="TENCENT" side="right" />
      </WorldMap>
    );
    overlay = <Prop x={1450} y={900} k={0.8}><BudgetLedger f={f} t0={d(0.6)} fg={PAPER} it={{title: 'TENCENT · 2027', row: 'NVIDIA CHIPS', text: '≈ $4.2 BN', mode: 'gap'}} /></Prop>;
  }
  return <AbsoluteFill>{body}{overlay}</AbsoluteFill>;
};

// ------------------------------------------------------------------ 5. PARALLAX 2.5D
// board 1 (ch4, L73-L75): the SuperPoD builds, power meter climbs.  board 2 (ch5, L78-L79): HBM layers stack beside the die; the chip starves.
export const Ep009Parallax: React.FC<SceneProps> = ({scene}) => {
  const f = useCurrentFrame();
  const board = scene.board ?? 1;
  const md = moodOf(scene);
  const svg = (node: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{node}</svg>;
  // small kicker tag, never a big scene title (DIRECTOR-NOTES 68)
  const label = (t: string, sub: string, at: number) => <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: interpolate(f, [at, at + 14], [0, 1], cl)}}><span style={{display: 'inline-block', background: KC.crimson, color: PAPER, fontFamily: KF.head, fontWeight: 700, fontSize: 30, letterSpacing: 4, padding: '6px 18px', border: '4px solid #0A0A0A'}}>{t} · {sub}</span></div>;
  return (
    <AbsoluteFill>
      <Parallax25D push={0.28} driftX={-120} float={4} layers={[
        {depth: 0, node: svg(<circle cx={1500} cy={260} r={160} fill={PAPER} opacity={0.07} />)},
        {depth: 0.25, node: <Range y={720} color={md.bg2} seed={board * 2} amp={180} />},
        {depth: 0.55, node: board === 1
          ? svg(<g transform="translate(960 860) scale(1.05)"><Superpod f={f} t0={6} fg={PAPER} it={{cabinets: 7, label: bf(scene, 1) <= f ? 'HUAWEI CLAIM · RIVALS NVIDIA SYSTEMS' : 'SUPERPOD'}} /></g>)
          : svg(<g transform="translate(960 800) scale(1.45)"><HbmStack f={f} t0={6} fg={PAPER} it={{label: 'HBM · HIGH-BANDWIDTH MEMORY', idle: true}} /></g>)},
        {depth: 0.85, node: board === 1
          ? svg(<g />)
          : svg(<g opacity={interpolate(f, [bf(scene, 1), bf(scene, 1) + 12], [0, 1], cl)}><text x={960} y={1010} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={40} letterSpacing={6} fill={KC.crimson}>NO MEMORY → THE CHIP WAITS</text></g>)},
        {depth: 1, node: svg(<rect y={1030} width={1920} height={60} fill="#071524" />)},
      ]} />
      {board === 1 ? label('THOUSANDS, WIRED TOGETHER', 'ONE GIANT CLUSTER', 20) : label('THE CATCH', 'MEMORY STACKED BESIDE THE CHIP', 10)}
    </AbsoluteFill>
  );
};
