import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {F} from '../kit/theme';
import {Person, Look, Face, ARMS, Arms, mixArms, INK} from './Person';
import {LOOKS, mouthAt} from './lipsync';
import {OfficeNight, DeskLamp, LampLight, PaperStack, Mug, LaptopBack, Vignette} from './sets';
import {Boardroom, Restaurant, ServerRoom, Warehouse, TradingFloor, ChipFab, GovDesk, TopDownTable, TopHand} from './sets2';
import {CUSTOM} from '../props/custom/registry';

// Data-driven acted scene (DIRECTOR-NOTES 76): component 'cast.acted'. An episode's data file builds these from the shot list;
// see src/cast/README.md. Times in the scene are SECONDS from the scene start (like `beats`).
//
// {template: 'component', component: 'cast.acted', acted: true, set: 'boardroom', t: {screen: 'CHIP SALES · CHINA'},
//  cam: [{at: 0, x: 960, y: 540, zoom: 1}, {at: 4.2, x: 900, y: 420, zoom: 1.6}],      // each key = a hard CUT, slow push inside
//  cast: [{look: 'exec', x: 960, y: 745, s: 0.95, poses: [{at: 0, face: {worry: 0.3}}, {at: 2.5, arms: 'head', face: {shock: 0.8}}]}],
//  items: [{p: 'ep011.wafer', x: 1400, y: 700, at: 3.1}],
//  tags: [{at: 0.4, until: 4, kind: 'source', text: 'Reuters, Dec 9'}],
//  mouth: [...]   // per-frame voice envelope 0-9 FROM THE SCENE START (slice of src/data/epNNN-mouth.json); only for a cast member with talk: true
// }

const FPS = 30;
type ArmName = keyof typeof ARMS;
type Pose = {at: number; face?: Partial<Face>; arms?: ArmName};
type CastMember = {look: string | Look; x: number; y: number; s?: number; talk?: boolean; flip?: boolean; poses?: Pose[]};
type Item = {p: string; x: number; y: number; at: number; s?: number; [k: string]: any};
type Tag = {at: number; until?: number; kind: 'source' | 'drama' | 'hedge' | 'note'; text: string};
type Cam = {at: number; x: number; y: number; zoom: number};
export type ActedSceneData = {
  set: 'office' | 'boardroom' | 'restaurant' | 'server' | 'warehouse' | 'trading' | 'fab' | 'gov' | 'topdown';
  t?: Record<string, string>; cam?: Cam[]; cast?: CastMember[]; items?: Item[]; tags?: Tag[]; mouth?: number[];
  hands?: {from: [number, number]; to: [number, number]; sleeve: string; skin: string}[];   // topdown set only
  seconds: number; line?: number;
};

const BASE: Face = {look: [0, 0], lid: 0.12, worry: 0, shock: 0, mouth: 0, sweat: 0};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (k: number) => k * k * (3 - 2 * k);

// pose at frame f: blend from the previous pose to the current one over 7 frames
const poseAt = (poses: Pose[] = [], f: number): {face: Face; arms: Arms} => {
  const ps = [{at: 0} as Pose, ...poses].sort((a, b) => a.at - b.at);
  const merged = ps.map((_, i) => {
    let face: Face = {...BASE}; let arms: Arms = ARMS.rest;
    for (let j = 0; j <= i; j++) { face = {...face, ...(ps[j].face ?? {})}; if (ps[j].arms) arms = ARMS[ps[j].arms!]; }
    return {at: ps[i].at * FPS, face, arms};
  });
  let i = 0; while (i + 1 < merged.length && f >= merged[i + 1].at) i++;
  const cur = merged[i], prev = merged[Math.max(0, i - 1)];
  const k = i === 0 ? 1 : smooth(Math.min(1, (f - cur.at) / 7));
  const num = (key: 'lid' | 'worry' | 'shock' | 'sweat') => lerp(prev.face[key], cur.face[key], k);
  const face: Face = {...cur.face, lid: num('lid'), worry: num('worry'), shock: num('shock'), sweat: num('sweat'),
    look: [lerp(prev.face.look[0], cur.face.look[0], k), lerp(prev.face.look[1], cur.face.look[1], k)]};
  return {face, arms: mixArms(prev.arms, cur.arms, k)};
};

const blink = (f: number, seed: number) => { const p = (f + seed * 23) % 83; return p < 6 ? 1 - Math.abs(p - 3) / 3 : 0; };

const SetFor: React.FC<{d: ActedSceneData; f: number; children: React.ReactNode}> = ({d, f, children}) => {
  const t = d.t ?? {};
  switch (d.set) {
    case 'boardroom': return <Boardroom f={f} t={t}>{children}</Boardroom>;
    case 'restaurant': return <Restaurant f={f} t={t}>{children}</Restaurant>;
    case 'server': return <ServerRoom f={f} t={t}>{children}</ServerRoom>;
    case 'warehouse': return <Warehouse f={f} t={t}>{children}</Warehouse>;
    case 'trading': return <TradingFloor f={f} t={t}>{children}</TradingFloor>;
    case 'fab': return <ChipFab f={f} t={t}>{children}</ChipFab>;
    case 'gov': return <GovDesk f={f} t={t}>{children}</GovDesk>;
    case 'topdown': return <TopDownTable f={f} t={t}>{children}{(d.hands ?? []).map((h, i) => <TopHand key={i} {...h} />)}</TopDownTable>;
    default: return (
      <OfficeNight f={f} note={(t.note ?? 'TO DO:|- check the numbers').split('|')}
        front={<>
          <DeskLamp x={300} y={766} />
          <g transform="translate(640 766) scale(0.78)"><LaptopBack x={0} y={0} glow={0.5 + 0.5 * Math.sin(f / 5)} stickers={[[t.sticker1 ?? 'WORK', '#2E9E5E'], [t.sticker2 ?? 'LAB', '#3B4757']]} /></g>
          <PaperStack x={1430} y={766} n={12} f={f} label={t.papers ?? 'REPORT'} />
          <Mug x={1660} y={766} text={t.mug ?? 'COFFEE'} />
          <LampLight x={450} y={478} to={[700, 770]} w={520} />
        </>}>
        {children}
      </OfficeNight>
    );
  }
};

const TagBox: React.FC<{tag: Tag; f: number; i: number}> = ({tag, f, i}) => {
  const a = tag.at * FPS, b = (tag.until ?? 99) * FPS;
  if (f < a || f >= b) return null;
  const s = Math.min(1, (f - a) / 6);
  const dark = tag.kind === 'drama' || tag.kind === 'hedge';
  const head = {source: 'SOURCE', drama: '', hedge: '', note: ''}[tag.kind];
  return (
    <div style={{position: 'absolute', ...(tag.kind === 'source' ? {left: 90} : {right: 70}), top: 70 + i * 6, transform: `scale(${s})`, transformOrigin: tag.kind === 'source' ? 'left top' : 'right top',
      background: dark ? INK : '#F4F1EA', color: dark ? '#F4F1EA' : INK, border: `4px solid ${dark ? '#F4F1EA' : INK}`, borderRadius: 8, padding: '8px 18px', boxShadow: '6px 6px 0 rgba(0,0,0,0.45)'}}>
      {head && <div style={{fontFamily: F.head, fontSize: 22, letterSpacing: 4, color: '#C4151C'}}>{head}</div>}
      <div style={{fontFamily: F.head, fontSize: tag.kind === 'source' ? 36 : 26, letterSpacing: tag.kind === 'source' ? 1 : 3}}>{tag.kind === 'drama' ? 'DRAMATIZATION' : tag.text}</div>
    </div>
  );
};

export const ActedScene: React.FC<{scene: ActedSceneData & Record<string, any>}> = ({scene}) => {
  const f = useCurrentFrame();
  const d = scene;
  const cams = (d.cam && d.cam.length ? d.cam : [{at: 0, x: 960, y: 540, zoom: 1}]).slice().sort((a, b) => a.at - b.at);
  let ci = 0; while (ci + 1 < cams.length && f >= cams[ci + 1].at * FPS) ci++;
  const c = cams[ci], cEnd = ci + 1 < cams.length ? cams[ci + 1].at * FPS : d.seconds * FPS;
  const push = 1 + 0.04 * Math.min(1, (f - c.at * FPS) / Math.max(1, cEnd - c.at * FPS));
  const z = c.zoom * push;
  const cam = `translate(960 540) scale(${z}) translate(${-c.x} ${-c.y})`;
  const people = (d.cast ?? []).map((m, i) => {
    const look = typeof m.look === 'string' ? LOOKS[m.look] ?? LOOKS.researcher : m.look;
    const {face, arms} = poseAt(m.poses, f);
    const lip = m.talk && d.mouth ? mouthAt(d.mouth, f) : {mouth: 0, round: 0.4};
    const fc: Face = {...face, ...lip, lid: Math.max(face.lid, blink(f, i + (d.line ?? 0)))};
    return (
      <g key={i} transform={`translate(${m.x} ${m.y}) scale(${(m.flip ? -1 : 1) * (m.s ?? 1)} ${m.s ?? 1})`}>
        <Person look={look} face={fc} arms={arms} breathe={Math.sin((f + i * 13) / 18)} />
      </g>
    );
  });
  const items = (d.items ?? []).map((it, i) => {
    const P = CUSTOM[it.p];
    if (!P) return null;
    const t0 = Math.round(it.at * FPS);
    if (f < t0) return null;
    return <g key={i} transform={`translate(${it.x} ${it.y}) scale(${it.s ?? P.scale ?? 1})`}><P.Comp f={f} t0={t0} fg="#F4F1EA" it={it} /></g>;
  });
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={cam}><SetFor d={d} f={f}>{people}</SetFor>{items}</g>
      </svg>
      <Vignette k={0.6} />
      {(d.tags ?? []).map((tg, i) => <TagBox key={i} tag={tg} f={f} i={i} />)}
    </AbsoluteFill>
  );
};
