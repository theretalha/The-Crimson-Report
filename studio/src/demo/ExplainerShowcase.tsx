import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Parallax25D} from '../kit/effects/camera/Parallax25D';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {MapPin} from '../kit/effects/map/MapPin';
import {BoardCameraKeyframe, CrimsonConnectorLine, CrimsonInfiniteBoard, sampleInfiniteCamera} from '../kit/InfiniteBoard';
import {Tanker} from '../props/custom/_example/Tanker';
import {MOODS, FONT_HEAD, FONT_MONO, C} from '../theme';

// 30 s showcase of three explainer techniques, 10 s each: 2.5D parallax (plum), animated map (navy), infinite canvas (forest).
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Label: React.FC<{n: string; title: string; mood: 'plum' | 'navy' | 'forest'}> = ({n, title, mood}) => {
  const f = useCurrentFrame();
  const m = MOODS[mood];
  return (
    <div style={{position: 'absolute', top: 40, left: 64, opacity: interpolate(f, [4, 14], [0, 1], clamp), transform: `translateY(${interpolate(f, [4, 14], [14, 0], clamp)}px)`}}>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: C.crimson}}>{n}</div>
      <div style={{fontFamily: FONT_HEAD, fontSize: 96, lineHeight: 1.02, color: m.fg, textShadow: '0 4px 24px rgba(0,0,0,0.45)'}}>{title}</div>
    </div>
  );
};

// ---- 1. PARALLAX (plum) ----
const Skyline: React.FC<{y: number; color: string; seed: number}> = ({y, color, seed}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 22}).map((_, i) => {
      const h = 90 + ((i * 53 + seed * 37) % 190);
      return <rect key={i} x={-40 + i * 100} y={y - h} width={84} height={h + 400} fill={color} />;
    })}
  </svg>
);
const ParallaxDemo: React.FC = () => {
  const m = MOODS.plum;
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 60% 40%, ${m.bg} 0%, ${m.bg2} 100%)`}}>
      <Parallax25D
        push={0.35}
        driftX={-140}
        float={5}
        layers={[
          {depth: 0, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><circle cx={1350} cy={330} r={190} fill="#E9B7C9" opacity={0.18} /><circle cx={1350} cy={330} r={250} fill="none" stroke="#E9B7C9" strokeOpacity={0.12} strokeWidth={3} /></svg>},
          {depth: 0.2, node: <Skyline y={760} color="#2C1537" seed={1} />},
          {depth: 0.45, node: <Skyline y={800} color="#22102B" seed={5} />},
          {depth: 0.7, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><g transform="translate(960 790) scale(1.5)"><Tanker f={f} t0={0} fg={C.paper} it={{}} /></g></svg>},
          {depth: 1, node: <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><rect x={0} y={930} width={1920} height={200} fill="#12081A" /><rect x={120} y={520} width={26} height={420} fill="#12081A" /><rect x={120} y={520} width={420} height={22} fill="#12081A" /><line x1={520} y1={542} x2={520} y2={700} stroke="#12081A" strokeWidth={6} /></svg>},
        ]}
      />
      <Label n="01 · 2.5D PARALLAX" title="DEPTH FROM FLAT LAYERS" mood="plum" />
    </AbsoluteFill>
  );
};

// ---- 2. MAP (navy) ----
const MapDemo: React.FC = () => (
  <AbsoluteFill>
    <WorldMap from={{center: [30, 25], zoom: 1.6}} to={{center: [55, 26], zoom: 10}} delay={10} duration={150} ocean="#0B2038" land="#3E5C7C" highlight={['Iran']}>
      <RouteLine points={[[50.2, 26.4], [56.3, 26.6], [58.6, 23.6]]} delay={150} duration={110} width={8} label="TANKER ROUTE" />
      <MapPin at={[56.3, 26.6]} delay={175} label="STRAIT OF HORMUZ" sublabel="ACCORDING TO REPORTS" />
    </WorldMap>
    <Label n="02 · ANIMATED MAP" title="FLY IN, THEN DRAW THE ROUTE" mood="navy" />
  </AbsoluteFill>
);

// ---- 3. INFINITE CANVAS (forest) ----
const KEYS: BoardCameraKeyframe[] = [
  {frame: 0, x: 400, y: 300, zoom: 1.0},
  {frame: 70, x: 400, y: 300, zoom: 1.12},
  {frame: 110, x: 1500, y: 560, zoom: 1.0},
  {frame: 180, x: 1500, y: 560, zoom: 1.12},
  {frame: 220, x: 2600, y: 260, zoom: 1.0},
  {frame: 300, x: 1500, y: 450, zoom: 0.5},
];
const Station: React.FC<{x: number; y: number; k: string; t: string; n: string}> = ({x, y, k, t, n}) => (
  <div style={{position: 'absolute', left: x - 260, top: y - 150, width: 520, padding: '26px 30px', background: '#F2EEE6', border: '6px solid #0E0E0E', boxShadow: '12px 14px 0 rgba(0,0,0,0.35)'}}>
    <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.crimson}}>{k}</div>
    <div style={{fontFamily: FONT_HEAD, fontSize: 84, lineHeight: 1.02, color: '#0E0E0E'}}>{t}</div>
    <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#4A4640', marginTop: 6}}>{n}</div>
  </div>
);
const CanvasDemo: React.FC = () => {
  const f = useCurrentFrame();
  const cam = sampleInfiniteCamera(KEYS, f);
  return (
    <AbsoluteFill>
      <CrimsonInfiniteBoard camera={cam} bg={MOODS.forest.bg}>
        <CrimsonConnectorLine id="a" x1={660} y1={300} x2={1240} y2={560} startFrame={60} endFrame={110} label="SUPPLIES" />
        <CrimsonConnectorLine id="b" x1={1760} y1={560} x2={2340} y2={260} startFrame={170} endFrame={220} label="SHIPS TO" />
        <Station x={400} y={300} k="STATION 1" t="THE MINE" n="ALLEGED SOURCE" />
        <Station x={1500} y={560} k="STATION 2" t="THE PLANT" n="PROCESSES 90%" />
        <Station x={2600} y={260} k="STATION 3" t="THE FACTORY" n="BUYS THE OUTPUT" />
      </CrimsonInfiniteBoard>
      <Label n="03 · INFINITE CANVAS" title="ONE BOARD, THE CAMERA TRAVELS" mood="forest" />
    </AbsoluteFill>
  );
};

export const ExplainerShowcase: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence from={0} durationInFrames={300}><ParallaxDemo /></Sequence>
    <Sequence from={300} durationInFrames={300}><MapDemo /></Sequence>
    <Sequence from={600} durationInFrames={300}><CanvasDemo /></Sequence>
  </AbsoluteFill>
);
