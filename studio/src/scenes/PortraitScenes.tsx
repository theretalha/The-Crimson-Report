import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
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
import {LicenceForm as LicenceForm5} from '../props/custom/ep005/LicenceForm';
import {EuShield} from '../props/custom/ep005/EuShield';
import {ServiceKit} from '../props/custom/ep005/ServiceKit';
import {Mine} from '../props/custom/ep004/Mine';
import {SeparationPlant} from '../props/custom/ep004/SeparationPlant';
import {Magnet} from '../props/custom/ep004/Magnet';
import {ContainerShip} from '../props/custom/ep004/ContainerShip';
import {OxideJars} from '../props/custom/ep004/OxideJars';
import {CarFactory} from '../props/custom/ep004/CarFactory';
import {Pentagon} from '../props/custom/ep004/Pentagon';
import {FighterJet} from '../props/custom/ep004/FighterJet';
import {WaterLens} from '../props/custom/ep005/WaterLens';
import {C as KC, F as KF} from '../kit/theme';
import {Card, CardBig, CardKicker, CardSmall, Link, Plate, Prop, Range, Ring} from './Ep004Scenes';
import type {Scene} from '../types';

// Portrait technique scenes for the Shorts (DIRECTOR-NOTES 53-55, 62): the same map flyover / infinite canvas / 2.5D parallax toolbox as the
// long videos, driven by data (`scene.params`) so each Short is a short list of scenes. The 1920x1080 scene is scaled 1.7778x and the middle
// 1080 px column is shown (Portrait). Safe box in scene coordinates: x 653-1267, y 250-820 (headline at the top, source line at the bottom).
const FPS = 30;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PAPER = '#F2EEE6';
type SceneProps = {scene: Scene & {beats?: number[]; params?: any}};
type At = {b?: number; d?: number};
const fr = (scene: any, a: At = {}) => Math.round((((scene.beats ?? [])[a.b ?? 0] ?? 0) + (a.d ?? 0)) * FPS);
const useIn = (scene: any) => {
  const f = useCurrentFrame();
  return (a: At, len = 14) => interpolate(f, [fr(scene, a), fr(scene, a) + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
};

const Portrait: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'translateX(-1166px) scale(1.7778)', transformOrigin: '0 0'}}>{children}</div>
  </AbsoluteFill>
);

const PROPS: Record<string, React.FC<any>> = {
  tin: TinPlasma, wafer: SiliconWafer, rig: LithographyRig, fab: ChipFab, bill: BillNdaa, licence: LicenceForm5, shield: EuShield, kit: ServiceKit,
  mine: Mine, sep: SeparationPlant, magnet: Magnet, ship: ContainerShip, jars: OxideJars, factory: CarFactory, pentagon: Pentagon, jet: FighterJet, water: WaterLens,
};

// ---------------------------------------------------------------- shared overlay: caption pill (fits the 614 px column)
type PillSpec = At & {text: string; sub?: string; until?: At; hot?: boolean; y?: number; w?: number; fs?: number};
const PillX: React.FC<{scene: any; p: PillSpec}> = ({scene, p}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [fr(scene, p), fr(scene, p) + 14], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}) * (p.until ? 1 - interpolate(f, [fr(scene, p.until), fr(scene, p.until) + 10], [0, 1], cl) : 1);
  if (o <= 0.01) return null;
  const w = p.w ?? 600;
  return (
    <div style={{position: 'absolute', left: 960 - w / 2, top: p.y ?? 740, width: w, opacity: o, transform: `translateY(${(1 - o) * 22}px)`, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: p.hot ? KC.crimson : 'rgba(10,10,14,0.86)', color: PAPER, fontFamily: KF.display, fontSize: p.fs ?? 40, lineHeight: 1.08, letterSpacing: 2, padding: '6px 20px', border: '5px solid #0A0A0A', boxShadow: '7px 7px 0 rgba(0,0,0,0.45)'}}>{p.text}</div>
      {p.sub && <div style={{marginTop: 8, fontFamily: KF.head, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: PAPER, textShadow: '0 2px 6px rgba(0,0,0,0.75)'}}>{p.sub}</div>}
    </div>
  );
};

// ---------------------------------------------------------------- p.map : map flyover
// params: {view:{from:{center,zoom},to:{center,zoom},at?:At,dur?:sec}, ocean, land, highlight[], pins:[{at:[lon,lat],label,sub,side}+At], routes:[{points,dur,label?}+At], pills[]}
export const PMap: React.FC<SceneProps> = ({scene}) => {
  const P = (scene as any).params;
  const dur = Math.round(scene.seconds * FPS);
  const v = P.view;
  return (
    <Portrait>
      <WorldMap from={v.from} to={v.to ?? v.from} delay={fr(scene, v.at ?? {})} duration={Math.round((v.dur ?? scene.seconds * 0.85) * FPS)} ocean={P.ocean ?? '#0c1a30'} land={P.land ?? '#2c4668'} highlight={P.highlight ?? []} graticule>
        {(P.routes ?? []).map((r: any, i: number) => <RouteLine key={'r' + i} points={r.points} delay={fr(scene, r)} duration={Math.round((r.dur ?? 1.2) * FPS)} width={r.w ?? 10} trail label={r.label} />)}
        {(P.pins ?? []).map((p: any, i: number) => <MapPin key={'p' + i} at={p.at} delay={fr(scene, p)} label={p.label} sublabel={p.sub} side={p.side ?? 'right'} />)}
      </WorldMap>
      {(P.pills ?? []).map((p: PillSpec, i: number) => <PillX key={i} scene={scene} p={p} />)}
    </Portrait>
  );
};

// ---------------------------------------------------------------- p.board : infinite canvas
// params: {cam:[{x,y,zoom}+At], items:[...]}; item kinds: prop, plate, card, ring, link, vlink, flag, bars, big
const Flag: React.FC<{kind: string; o: number}> = ({kind, o}) => {
  const base = {border: '8px solid #0A0A0A', boxShadow: '10px 12px 0 rgba(0,0,0,0.45)', opacity: o, width: 300, height: 200, position: 'relative' as const};
  if (kind === 'nl') return <div style={{...base, display: 'flex', flexDirection: 'column'}}>{['#AE1C28', '#F4F1EA', '#21468B'].map((c) => <div key={c} style={{flex: 1, background: c}} />)}</div>;
  if (kind === 'japan') return <div style={{...base, background: '#F4F1EA'}}><div style={{position: 'absolute', left: 90, top: 40, width: 120, height: 120, borderRadius: '50%', background: '#BC002D'}} /></div>;
  if (kind === 'us') return <div style={{...base, background: 'repeating-linear-gradient(#B22234 0 15px, #F4F1EA 15px 30px)'}}><div style={{position: 'absolute', left: 0, top: 0, width: 130, height: 108, background: '#3C3B6E'}} /></div>;
  return (
    <div style={{...base, background: '#DE2910'}}>
      <div style={{position: 'absolute', left: 30, top: 14, fontSize: 80, color: '#FFDE00', lineHeight: 1}}>★</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 130 + [0, 36, 36, 0][i], top: 18 + i * 34, fontSize: 24, color: '#FFDE00'}}>★</div>)}
    </div>
  );
};
export const PBoard: React.FC<SceneProps> = ({scene}) => {
  const P = (scene as any).params;
  const f = useCurrentFrame();
  const ap = useIn(scene);
  const keys: BoardCameraKeyframe[] = (P.cam as any[]).map((k) => ({frame: fr(scene, k), x: k.x, y: k.y, zoom: k.zoom}));
  const cam = sampleInfiniteCamera(keys, f);
  return (
    <Portrait>
      <CrimsonInfiniteBoard camera={cam} bg="transparent">
        {(P.items as any[]).map((it, i) => {
          const o = ap(it, it.len ?? 14);
          const hid = it.hide ? 1 - interpolate(f, [fr(scene, it.hide), fr(scene, it.hide) + 10], [0, 1], cl) : 1;
          const W = (n: React.ReactNode) => (it.hide ? <div key={'h' + i} style={{opacity: hid}}>{n}</div> : n);
          switch (it.t) {
            case 'prop': { const C = PROPS[it.n]; return W(<Prop key={i} x={it.x} y={it.y} k={it.k ?? 1.0} w={it.w} h={it.h}><C f={f} t0={it.b === undefined && it.d === undefined ? 8 : fr(scene, it)} fg={PAPER} it={it.it ?? {}} /></Prop>); }
            case 'plate': return W(<Plate key={i} x={it.x} y={it.y} text={it.text} sub={it.sub} o={o} />);
            case 'card': return <Card key={i} x={it.x} y={it.y} o={o} w={it.w ?? 520}>{it.k && <CardKicker t={it.k} />}<CardBig t={it.big} size={it.size ?? 96} />{it.s && <CardSmall t={it.s} />}</Card>;
            case 'ring': return <Ring key={i} x={it.x} y={it.y} pct={it.pct} label={it.label} sub={it.sub} o={ap(it, it.len ?? 26)} />;
            case 'link': return <Link key={i} x1={it.x1} x2={it.x2} y={it.y} start={fr(scene, it)} />;
            case 'vlink': {
              const p = interpolate(f, [fr(scene, it), fr(scene, it) + 36], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
              return <svg key={i} width={120} height={Math.abs(it.y2 - it.y1) + 40} style={{position: 'absolute', left: it.x - 60, top: Math.min(it.y1, it.y2) - 20, overflow: 'visible'}}><line x1={60} y1={20} x2={60} y2={20 + (it.y2 - it.y1) * p} stroke={KC.crimson} strokeWidth={8} strokeDasharray="22 14" />{p > 0.05 && <path d={`M 60 ${20 + (it.y2 - it.y1) * p} l -20 -26 h 40 z`} fill={KC.crimson} />}</svg>;
            }
            case 'photo': return (
              <Card key={i} x={it.x} y={it.y} o={o} w={it.w ?? 320}>
                <Img src={staticFile(it.src)} style={{width: '100%', height: it.h ?? 330, objectFit: 'cover', objectPosition: 'center top', border: '4px solid #0A0A0A', filter: 'grayscale(0.25) contrast(1.05)'}} />
                <div style={{fontFamily: KF.display, fontSize: 34, letterSpacing: 2, color: '#0E0E0E', marginTop: 8}}>{it.name}</div>
                {it.role && <CardSmall t={it.role} />}
              </Card>
            );
            case 'flag': return <div key={i} style={{position: 'absolute', left: it.x - 150, top: it.y, transform: `scale(${it.k ?? 1})`, transformOrigin: 'center top'}}><Flag kind={it.kind} o={o} />{it.label && <div style={{marginTop: 12, marginLeft: -100, width: 500, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: KF.display, fontSize: 46, letterSpacing: 4, color: PAPER, opacity: o}}>{it.label}</div>}</div>;
            case 'big': return <div key={i} style={{position: 'absolute', left: it.x - 340, top: it.y, width: 680, textAlign: 'center', fontFamily: KF.display, fontSize: it.size ?? 150, lineHeight: 1, color: it.color ?? PAPER, opacity: o, transform: `scale(${0.85 + 0.15 * o})`}}>{it.text}{it.sub && <div style={{fontFamily: KF.head, fontWeight: 700, fontSize: 24, letterSpacing: 3, marginTop: 10}}>{it.sub}</div>}</div>;
            case 'bars': {
              const g = (a: At) => interpolate(f, [fr(scene, a), fr(scene, a) + 36], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
              const H = 330, A = it.a, B = it.c;
              const ha = H * (A.v / it.max) * g(A), hb = H * (B.v / it.max) * g(B);
              return (
                <div key={i} style={{position: 'absolute', left: it.x - 300, top: it.y - H - 110, width: 600, opacity: Math.max(g(A), g(B)) > 0 ? 1 : 0}}>
                  <svg width={600} height={H + 220} viewBox={`0 -70 600 ${H + 220}`}>
                    <line x1={10} y1={H + 20} x2={590} y2={H + 20} stroke={PAPER} strokeWidth={6} />
                    <rect x={70} y={H + 20 - ha} width={180} height={ha} fill={A.color ?? '#14141a'} stroke={PAPER} strokeWidth={6} />
                    <rect x={350} y={H + 20 - hb} width={180} height={hb} fill={B.color ?? KC.crimson} stroke={PAPER} strokeWidth={6} />
                    <text x={160} y={H + 20 - ha - 14} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={PAPER} opacity={g(A)}>{A.text}</text>
                    <text x={440} y={H + 20 - hb - 14} textAnchor="middle" fontFamily={KF.display} fontSize={56} fill={PAPER} opacity={g(B)}>{B.text}</text>
                    <text x={160} y={H + 66} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={PAPER}>{A.label}</text>
                    <text x={440} y={H + 66} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={PAPER}>{B.label}</text>
                  </svg>
                </div>
              );
            }
          }
          return null;
        })}
      </CrimsonInfiniteBoard>
      {(P.pills ?? []).map((p: PillSpec, i: number) => <PillX key={i} scene={scene} p={p} />)}
    </Portrait>
  );
};

// ---------------------------------------------------------------- p.parallax : 2.5D layers
// params: {push, driftX, layers:[{depth, kind:'range'|'props'|'floor'|'disc', ...}], pills[]}
export const PParallax: React.FC<SceneProps> = ({scene}) => {
  const P = (scene as any).params;
  const f = useCurrentFrame();
  const u = f / (scene.seconds * FPS);
  const layers = (P.layers as any[]).map((l) => {
    let node: React.ReactNode = null;
    if (l.kind === 'range') node = <Range y={l.y} color={l.color} seed={l.seed ?? 1} amp={l.amp ?? 200} />;
    else if (l.kind === 'floor') node = <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect y={l.y} width={1920} height={1080 - l.y} fill={l.color} /></svg>;
    else if (l.kind === 'disc') node = <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><circle cx={l.x} cy={l.y} r={l.r} fill="#E8C8D8" opacity={l.o ?? 0.14} /><circle cx={l.x} cy={l.y} r={l.r * 1.35} fill="none" stroke="#E8C8D8" strokeOpacity={0.1} strokeWidth={3} /></svg>;
    else if (l.kind === 'wrench') node = (
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${l.x - u * 70} ${l.y - u * 10}) scale(${l.k ?? 0.85})`} opacity={interpolate(f, [fr(scene, l), fr(scene, l) + 16], [0, 1], cl)}><g transform="rotate(-35)"><rect x={-34} y={-20} width={520} height={40} rx={14} fill={KC.crimson} stroke="#0A0A0A" strokeWidth={8} /><circle cx={-30} cy={0} r={72} fill={KC.crimson} stroke="#0A0A0A" strokeWidth={8} /><path d="M -110 -30 L -34 -6 L -34 6 L -110 30 Z" fill="#12121a" /></g></g>
      </svg>
    );
    else if (l.kind === 'props') node = (
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {(l.items as any[]).map((it, i) => { const C = PROPS[it.n]; const dx = (it.drift ?? 0) * u; return <g key={i} transform={`translate(${it.x + dx} ${it.y}) scale(${it.k ?? 1})`}><C f={f} t0={it.b === undefined && it.d === undefined ? 8 + i * 3 : fr(scene, it)} fg={PAPER} it={it.it ?? {}} /></g>; })}
      </svg>
    );
    return {depth: l.depth, node};
  });
  return (
    <Portrait>
      <Parallax25D push={P.push ?? 0.3} driftX={P.driftX ?? -120} float={3} layers={layers} />
      {(P.pills ?? []).map((p: PillSpec, i: number) => <PillX key={i} scene={scene} p={p} />)}
    </Portrait>
  );
};
