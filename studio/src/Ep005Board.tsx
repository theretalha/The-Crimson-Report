import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  BoardCameraKeyframe,
  CrimsonConnectorLine,
  CrimsonConnectorSpec,
  CrimsonInfiniteBoard,
  sampleInfiniteCamera,
} from './kit/InfiniteBoard';
import {Ep005StationsA} from './ep005Board/StationsA';
import {Ep005StationsB} from './ep005Board/StationsB';
import TIMING from './data/ep005-timing.json';
import {C, FONT_MONO} from './theme';

const CAMERA_KEYFRAMES: BoardCameraKeyframe[] = [
  {frame: 0, x: 0, y: 0, zoom: 0.98},
  {frame: 350, x: 0, y: 0, zoom: 1.03},
  {frame: 390, x: 2300, y: 120, zoom: 0.99},
  {frame: 810, x: 2300, y: 120, zoom: 1.03},
  {frame: 852, x: 4600, y: -180, zoom: 0.99},
  {frame: 1225, x: 4600, y: -180, zoom: 1.04},
  {frame: 1268, x: 6800, y: 160, zoom: 0.99},
  {frame: 1885, x: 6800, y: 160, zoom: 1.04},

  {frame: 1928, x: 6800, y: 1450, zoom: 0.99},
  {frame: 2980, x: 6800, y: 1450, zoom: 1.03},
  {frame: 3022, x: 4600, y: 1650, zoom: 0.99},
  {frame: 4130, x: 4600, y: 1650, zoom: 1.03},
  {frame: 4174, x: 2300, y: 1600, zoom: 0.99},
  {frame: 4885, x: 2300, y: 1600, zoom: 1.03},
  {frame: 4928, x: 0, y: 1600, zoom: 0.99},
  {frame: 5870, x: 0, y: 1600, zoom: 1.03},

  {frame: 5914, x: 0, y: 2950, zoom: 0.99},
  {frame: 6768, x: 0, y: 2950, zoom: 1.03},
  {frame: 6812, x: 2300, y: 3050, zoom: 0.99},
  {frame: 7850, x: 2300, y: 3050, zoom: 1.03},
  {frame: 7894, x: 4600, y: 2950, zoom: 0.99},
  {frame: 8648, x: 4600, y: 2950, zoom: 1.03},
  {frame: 8692, x: 6800, y: 3050, zoom: 0.99},
  {frame: 9648, x: 6800, y: 3050, zoom: 1.03},

  {frame: 9692, x: 6800, y: 4400, zoom: 0.99},
  {frame: 11212, x: 6800, y: 4400, zoom: 1.03},
  {frame: 11258, x: 4500, y: 4450, zoom: 0.99},
  {frame: 12554, x: 4500, y: 4450, zoom: 1.03},
  {frame: 12598, x: 2200, y: 4400, zoom: 0.99},
  {frame: 13646, x: 2200, y: 4400, zoom: 1.03},
  {frame: 13690, x: 0, y: 4450, zoom: 0.99},
  {frame: 14027, x: 0, y: 4450, zoom: 1.05},
];

const CONNECTORS: CrimsonConnectorSpec[] = [
  {id: 'c1-2', x1: 870, y1: 0, x2: 1430, y2: 120, startFrame: 342, endFrame: 396, color: C.crimson, label: 'NOV 30 VIDEO CALL', curveLift: -90},
  {id: 'c2-3', x1: 3170, y1: 120, x2: 3730, y2: -180, startFrame: 805, endFrame: 858, color: C.paper, label: '4 DAYS EARLIER', curveLift: -110},
  {id: 'c3-4', x1: 5470, y1: -180, x2: 5930, y2: 160, startFrame: 1218, endFrame: 1272, color: C.crimson, label: 'THE MATCH ACT', curveLift: -90},
  {id: 'c4-5', x1: 6800, y1: 540, x2: 6800, y2: 1070, startFrame: 1875, endFrame: 1932, color: C.paper, label: 'OPEN THE MACHINE', curveLift: 0},
  {id: 'c5-6', x1: 5930, y1: 1450, x2: 5470, y2: 1650, startFrame: 2970, endFrame: 3025, color: C.crimson, label: 'FDPR HOOK', curveLift: -90},
  {id: 'c6-7', x1: 3730, y1: 1650, x2: 3170, y2: 1600, startFrame: 4120, endFrame: 4178, color: '#00E5FF', label: 'WATER LOOPHOLE', curveLift: -90},
  {id: 'c7-8', x1: 1430, y1: 1600, x2: 870, y2: 1600, startFrame: 4875, endFrame: 4932, color: C.crimson, label: 'MULTI-PATTERNING', curveLift: -90},
  {id: 'c8-9', x1: 0, y1: 1980, x2: 0, y2: 2570, startFrame: 5860, endFrame: 5918, color: C.crimson, label: 'SERVICE WIRE', curveLift: 0},
  {id: 'c9-10', x1: 870, y1: 2950, x2: 1430, y2: 3050, startFrame: 6758, endFrame: 6816, color: C.crimson, label: 'H.R. 8170 / S. 4281', curveLift: -90},
  {id: 'c10-11', x1: 3170, y1: 3050, x2: 3730, y2: 2950, startFrame: 7840, endFrame: 7898, color: C.paper, label: '150-DAY CLOCK', curveLift: -90},
  {id: 'c11-12', x1: 5470, y1: 2950, x2: 5930, y2: 3050, startFrame: 8638, endFrame: 8696, color: C.crimson, label: '€8.19B AT STAKE', curveLift: -90},
  {id: 'c12-13', x1: 6800, y1: 3430, x2: 6800, y2: 4020, startFrame: 9638, endFrame: 9696, color: C.paper, label: 'LEGAL SHIELDS', curveLift: 0},
  {id: 'c13-14', x1: 5930, y1: 4400, x2: 5370, y2: 4450, startFrame: 11202, endFrame: 11262, color: C.crimson, label: 'WHO WINS?', curveLift: -90},
  {id: 'c14-15', x1: 3630, y1: 4450, x2: 3070, y2: 4400, startFrame: 12544, endFrame: 12602, color: C.paper, label: '3 DECEMBER PATHS', curveLift: -90},
  {id: 'c15-16', x1: 1330, y1: 4400, x2: 870, y2: 4450, startFrame: 13636, endFrame: 13694, color: C.crimson, label: 'THE WRENCH', curveLift: -90},
];

const CHAPTERS: [number, string][] = [
  [0, '00 / THE LINE IN BRUSSELS'],
  [1911, '01 / THE MACHINE IN VELDHOVEN'],
  [4158, '02 / THE SERVICING TRAP'],
  [6796, '03 / THE MATCH ACT'],
  [8676, '04 / THE MONEY AND THE LINE'],
  [11241, '05 / TWO SIDES OF THE BLADE'],
  [12582, '06 / WHAT HAPPENS NEXT'],
];

export const EP005_BOARD_FRAMES = Math.round((TIMING[TIMING.length - 1]?.next ?? 467.55) * 30);

/**
 * Episode 005 — Infinite Connect-the-Dots Board Edition for The Crimson Report.
 * Synced to public/audio/ep005-mix.wav and src/data/ep005-timing.json.
 */
export const Ep005Board: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const camera = sampleInfiniteCamera(CAMERA_KEYFRAMES, frame);
  const chapter = [...CHAPTERS].reverse().find(([f0]) => frame >= f0)?.[1] ?? CHAPTERS[0][1];
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <AbsoluteFill style={{background: '#0A0A0C'}}>
      <Audio src={staticFile('audio/ep005-mix.wav')} />

      <CrimsonInfiniteBoard camera={camera}>
        {CONNECTORS.map((c) => (
          <CrimsonConnectorLine key={c.id} {...c} />
        ))}
        <Ep005StationsA />
        <Ep005StationsB />
      </CrimsonInfiniteBoard>

      {/* Crimson Forecast Top Header Bar */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 3,
          color: 'rgba(242,238,230,0.75)',
          borderBottom: '2px solid rgba(242,238,230,0.1)',
          paddingBottom: 10,
          pointerEvents: 'none',
          zIndex: 80,
        }}
      >
        <span><span style={{color: C.crimson}}>■</span> THE CRIMSON FORECAST</span>
        <span>{chapter}</span>
        <span>EP 005 · INFINITE BOARD</span>
      </div>

      {/* Bottom Progress Bar */}
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 26, height: 4, background: 'rgba(242,238,230,0.12)', zIndex: 80, pointerEvents: 'none'}}>
        <div style={{width: `${progress * 100}%`, height: '100%', background: C.crimson}} />
      </div>

      {/* Subtle Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.58) 100%)',
          pointerEvents: 'none',
          zIndex: 90,
        }}
      />
    </AbsoluteFill>
  );
};
