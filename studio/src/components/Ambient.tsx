import React from 'react';
import {AbsoluteFill} from 'remotion';
import {WorldMap} from '../kit/effects/map/WorldMap';
import {RouteLine} from '../kit/effects/map/RouteLine';
import {Courtroom} from '../scenes/Courtroom';

// AMBIENT ENVIRONMENTS (owner, Dec 5, 2026: no dry screens). A living vector scene behind the drawings of a compose scene:
// a hearing room, a night city, a data-centre corridor, a global route map, Washington and Beijing, drifting documents.
// Flat vector only (no stock pictures or video, DIRECTOR-NOTES 63), dimmed so the props and tags in front stay readable.
export type AmbientKind = 'hearing' | 'city' | 'dc' | 'net' | 'capitol' | 'paper';
const PAPER = '#F2EEE6';
const PAL: Record<string, {base: string; deep: string}> = {
  navy: {base: '#12304F', deep: '#071524'}, slate: {base: '#34414E', deep: '#171E26'}, forest: {base: '#17402F', deep: '#08170F'}, plum: {base: '#3E1B4A', deep: '#180A1E'},
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const S: React.CSSProperties = {position: 'absolute', inset: 0};

// ---------------------------------------------------------------- city: three skyline layers drifting at different speeds, windows that switch on and off
const Skyline: React.FC<{f: number; layer: number; color: string; seed: number; y: number; speed: number; amp: number; lit: number}> = ({f, layer, color, seed, y, speed, amp, lit}) => {
  const bw = 130 + layer * 20, n = 18;
  const shift = -((f * speed) % (bw * 6));
  return (
    <svg width={1920} height={1080} style={S}>
      <g transform={`translate(${shift} 0)`}>
        {Array.from({length: n + 8}, (_, i) => {
          const h = amp * (0.45 + 0.55 * rnd(seed + (i % 12) * 3.1));
          const x = i * bw;
          const cols = Math.floor((bw - 24) / 30), rows = Math.floor(h / 44);
          return (
            <g key={i}>
              <rect x={x} y={y - h} width={bw - 10} height={h + 600} fill={color} />
              {Array.from({length: rows * cols}, (_, k) => {
                const c = k % cols, r = Math.floor(k / cols);
                const on = rnd(seed * 7 + i * 31 + k) > 0.55 && Math.sin(f / (60 + rnd(k + i) * 120) + k + i) > -0.25;
                return on ? <rect key={k} x={x + 12 + c * 30} y={y - h + 14 + r * 44} width={14} height={20} fill="#FFE8B0" opacity={lit} /> : null;
              })}
            </g>
          );
        })}
      </g>
    </svg>
  );
};
const City: React.FC<{f: number; p: {base: string; deep: string}}> = ({f, p}) => (
  <AbsoluteFill>
    <Skyline f={f} layer={0} color={p.base} seed={3} y={700} speed={0.18} amp={420} lit={0.18} />
    <Skyline f={f} layer={1} color={p.deep} seed={9} y={820} speed={0.45} amp={420} lit={0.32} />
    <svg width={1920} height={1080} style={S}>
      {[0, 1, 2].map((i) => <path key={i} d={`M ${300 + i * 650 + Math.sin(f / 90 + i) * 40} 0 L ${380 + i * 650} 0 L ${700 + i * 650 + Math.sin(f / 70 + i) * 50} 1080 L ${160 + i * 650} 1080 Z`} fill="#FFE8B0" opacity={0.025 + 0.012 * Math.sin(f / 50 + i)} />)}
      <rect y={960} width={1920} height={120} fill="#000" opacity={0.35} />
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- dc: a corridor of server racks receding to a vanishing point, blinking LEDs, a light bar sweeping the floor
const DataCentre: React.FC<{f: number; p: {base: string; deep: string}}> = ({f, p}) => {
  const vx = 960 + Math.sin(f / 140) * 30, vy = 400;
  const racks = Array.from({length: 9}, (_, i) => i);
  const side = (dir: 1 | -1) => racks.map((i) => {
    const t0 = i / 9, t1 = (i + 0.78) / 9;
    const x0 = vx + dir * (60 + (1 - t0) * (1 - t0) * 1100 + 40), x1 = vx + dir * (60 + (1 - t1) * (1 - t1) * 1100 + 40);
    const h0 = 110 + (1 - t0) * (1 - t0) * 800, h1 = 110 + (1 - t1) * (1 - t1) * 800;
    const pts = `${x0},${vy - h0 * 0.62} ${x1},${vy - h1 * 0.62} ${x1},${vy + h1 * 0.38} ${x0},${vy + h0 * 0.38}`;
    const slots = 9;
    return (
      <g key={`${dir}${i}`}>
        <polygon points={pts} fill={p.deep} stroke={PAPER} strokeOpacity={0.12} strokeWidth={2} />
        {Array.from({length: slots}, (_, s) => {
          const u = (s + 0.5) / slots;
          const xm = (x0 + x1) / 2, ya = vy - ((h0 + h1) / 2) * 0.62 + u * ((h0 + h1) / 2);
          const on = rnd(i * 13 + s * 7 + Math.floor(f / (10 + (s % 4) * 6))) > 0.45;
          const hot = rnd(i * 5 + s + Math.floor(f / 24)) > 0.9;
          return <rect key={s} x={xm - 10 * (1 - t0 * 0.5)} y={ya} width={20 * (1 - t0 * 0.5)} height={4 * (1 - t0 * 0.5) + 1} fill={hot ? '#E5232B' : '#9FE3C8'} opacity={on ? 0.75 : 0.12} />;
        })}
      </g>
    );
  });
  const sweep = (f * 5) % 900;
  return (
    <svg width={1920} height={1080} style={S}>
      <rect y={vy} width={1920} height={1080 - vy} fill={p.deep} opacity={0.6} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={vx} y1={vy} x2={vx + (i - 5.5) * 360} y2={1080} stroke={PAPER} strokeOpacity={0.06} strokeWidth={2} />)}
      {side(-1)}{side(1)}
      <rect x={vx - 22} y={vy - 60} width={44} height={120} fill="#9FE3C8" opacity={0.09 + 0.04 * Math.sin(f / 20)} />
      <rect x={0} y={vy + 40 + sweep * 0.7} width={1920} height={4 + sweep / 150} fill="#9FE3C8" opacity={0.10 * (1 - sweep / 900)} />
    </svg>
  );
};

// ---------------------------------------------------------------- capitol: Washington dome on the left, Beijing towers on the right, drifting clouds
const Capitol: React.FC<{f: number; p: {base: string; deep: string}}> = ({f, p}) => (
  <svg width={1920} height={1080} style={S}>
    <circle cx={960} cy={300 + Math.sin(f / 120) * 8} r={150} fill="#B6C8DA" opacity={0.08} />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 560 + f * (0.4 + i * 0.12)) % 2400) - 250} cy={190 + i * 70} rx={210 + i * 30} ry={34} fill={PAPER} opacity={0.05} />)}
    {/* Washington: dome, colonnade */}
    <g transform="translate(190 860) scale(0.68)" opacity={0.9}>
      <rect x={-340} y={-120} width={680} height={120} fill={p.base} /><rect x={-340} y={-130} width={680} height={14} fill={PAPER} opacity={0.18} />
      {Array.from({length: 17}, (_, i) => <rect key={i} x={-320 + i * 40} y={-116} width={14} height={116} fill={PAPER} opacity={0.1} />)}
      <path d="M -150 -130 L -150 -230 Q 0 -420 150 -230 L 150 -130 Z" fill={p.base} /><path d="M -150 -230 Q 0 -420 150 -230" fill="none" stroke={PAPER} strokeOpacity={0.2} strokeWidth={3} />
      <rect x={-8} y={-470} width={16} height={60} fill={p.base} /><circle cx={0} cy={-482} r={10} fill="#E5232B" opacity={0.5 + 0.4 * Math.sin(f / 18)} />
    </g>
    {/* Beijing: pagoda tower, blocks */}
    <g transform="translate(1520 860)">
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${-i * 62})`}><path d={`M ${-150 + i * 18} 0 L ${150 - i * 18} 0 L ${120 - i * 18} -38 L ${-120 + i * 18} -38 Z`} fill={p.base} /><rect x={-90 + i * 14} y={-62} width={180 - i * 28} height={26} fill={p.deep} opacity={0.8} /></g>)}
      <rect x={-8} y={-360} width={16} height={50} fill={p.base} />
      {[-380, 230].map((x, i) => <g key={x}><rect x={x} y={-160 - i * 60} width={150} height={160 + i * 60} fill={p.base} />{Array.from({length: 8}, (_, k) => <rect key={k} x={x + 20 + (k % 2) * 60} y={-140 - i * 60 + Math.floor(k / 2) * 36} width={22} height={16} fill="#FFE8B0" opacity={Math.sin(f / (50 + k * 9) + k) > 0 ? 0.3 : 0.06} />)}</g>)}
    </g>
    <rect y={860} width={1920} height={220} fill={p.deep} opacity={0.8} />
    <line x1={620} y1={870} x2={1280} y2={870} stroke="#E5232B" strokeWidth={3} strokeDasharray="14 14" strokeDashoffset={-f * 0.8} opacity={0.35} />
  </svg>
);

// ---------------------------------------------------------------- paper: documents drifting at different depths, a scan line passing over them
const Paper: React.FC<{f: number; p: {base: string; deep: string}}> = ({f}) => (
  <svg width={1920} height={1080} style={S}>
    {Array.from({length: 16}, (_, i) => {
      const depth = 0.5 + rnd(i * 3) * 1.0, w = 150 * depth, h = 200 * depth;
      const x = ((rnd(i) * 2100 + f * (0.15 + depth * 0.2) * (i % 2 ? 1 : -1)) % 2200 + 2200) % 2200 - 140;
      const y = ((rnd(i + 40) * 1300 - f * (0.25 + depth * 0.25)) % 1300 + 1300) % 1300 - 120;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 80 + i) * 8 + (rnd(i + 9) - 0.5) * 30})`} opacity={0.05 + 0.07 * depth}>
          <rect width={w} height={h} fill={PAPER} />
          {Array.from({length: 7}, (_, k) => <rect key={k} x={w * 0.12} y={h * 0.14 + k * h * 0.11} width={w * (k % 3 === 2 ? 0.5 : 0.76)} height={4 * depth} fill="#0A0A0A" opacity={0.55} />)}
          {i % 4 === 0 && <rect x={w * 0.12} y={h * 0.14 + h * 0.22} width={w * 0.76} height={9 * depth} fill="#0A0A0A" opacity={0.9} />}
        </g>
      );
    })}
    <rect x={0} y={((f * 3) % 1300) - 120} width={1920} height={5} fill="#E5232B" opacity={0.12} />
  </svg>
);

// ---------------------------------------------------------------- net: a slowly drifting world map with pulses running between the capitals
const Net: React.FC<{f: number}> = ({f}) => {
  const CN: [number, number] = [112, 34], US: [number, number] = [-100, 38], SG: [number, number] = [103.8, 1.35];
  return (
    <AbsoluteFill style={{opacity: 0.5}}>
      <WorldMap from={{center: [20, 25], zoom: 1.05}} to={{center: [40, 24], zoom: 1.12}} delay={0} duration={900} ocean="#071524" land="#1E3A5C" highlight={['China']} graticule>
        <RouteLine points={[US, [-30, 52], [60, 46], CN]} delay={10} duration={120} width={5} trail />
        <RouteLine points={[SG, [108, 14], CN]} delay={70} duration={100} width={5} trail />
      </WorldMap>
      <AbsoluteFill style={{background: '#000', opacity: 0.2}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- hearing: the Senate room, dimmed and drifting
const Hearing: React.FC<{f: number; mood: string}> = ({f, mood}) => (
  <AbsoluteFill>
    <div style={{...S, transform: `translate(${Math.sin(f / 160) * 14}px, ${Math.cos(f / 190) * 8}px) scale(1.04)`, opacity: 0.55}}>
      <Courtroom f={f} mood={mood} who={Math.floor(f / 150) % 7} build={0} />
    </div>
    <AbsoluteFill style={{background: PAL[mood]?.deep ?? '#071524', opacity: 0.42}} />
  </AbsoluteFill>
);

export const Ambient: React.FC<{env: AmbientKind; mood: string; f: number}> = ({env, mood, f}) => {
  const p = PAL[mood] ?? PAL.navy;
  return (
    <AbsoluteFill>
      {env === 'hearing' && <Hearing f={f} mood={mood} />}
      {env === 'city' && <City f={f} p={p} />}
      {env === 'dc' && <DataCentre f={f} p={p} />}
      {env === 'net' && <Net f={f} />}
      {env === 'capitol' && <Capitol f={f} p={p} />}
      {env === 'paper' && <Paper f={f} p={p} />}
    </AbsoluteFill>
  );
};
