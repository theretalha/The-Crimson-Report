import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Person, ARMS, Face} from '../Person';
import {LOOKS, mouthAt} from '../lipsync';
import {Boardroom, Restaurant, ServerRoom, Warehouse, TradingFloor, ChipFab, GovDesk, TopDownTable, TopHand} from '../sets2';
import {Vignette} from '../sets';
import MOUTH from '../../data/ep010-mouth.json';

// Showcase of the acted-scene sets (DIRECTOR-NOTES 76): each set for 40 frames with a talking cast member (lip-sync from EP 010's
// voice envelope, only as a demo). Composition "Test-Sets".
export const SETS_FRAMES = 8 * 40;
const ENV = MOUTH as number[];

const talk = (f: number, base: Partial<Face> = {}): Face => {
  const m = mouthAt(ENV, 1160 + f);
  return {look: [0, 0], lid: f % 70 > 66 ? 1 : 0.1, worry: 0, shock: 0, sweat: 0, ...base, mouth: m.mouth, round: m.round};
};

export const SetsShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const i = Math.floor(frame / 40), f = frame % 40;
  const P = (x: number, y: number, s: number, look: keyof typeof LOOKS, face: Partial<Face> = {}, arms = ARMS.rest) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}><Person look={LOOKS[look]} face={talk(frame, face)} arms={arms} breathe={Math.sin(frame / 12)} /></g>
  );
  const scenes = [
    <Boardroom f={frame} t={{screen: 'CHIP SALES · CHINA'}}>{P(960, 745, 0.95, 'exec', {worry: 0.4})}</Boardroom>,
    <Restaurant f={frame} t={{billTotal: 'TOTAL: ?'}}>{P(640, 775, 0.85, 'official', {look: [0.6, 0]})}{P(1280, 775, 0.85, 'exec', {look: [-0.6, 0], worry: 0.3})}</Restaurant>,
    <ServerRoom f={frame} t={{monitor: 'HUAWEI ASCEND', monitor2: 'errors: 214'}}>{P(760, 800, 1, 'engineer', {worry: 0.6, sweat: 0.8}, ARMS.point)}</ServerRoom>,
    <Warehouse f={frame} t={{sign: 'DOCK 3'}}>{P(1500, 810, 0.95, 'dockworker', {}, ARMS.point)}</Warehouse>,
    <TradingFloor f={frame} t={{screen0: 'NVDA', screen1: 'HUAWEI'}}>{P(1180, 775, 0.95, 'trader', {shock: 0.6}, ARMS.point)}</TradingFloor>,
    <ChipFab f={frame}>{P(960, 800, 1, 'fabworker', {}, ARMS.point)}</ChipFab>,
    <GovDesk f={frame} t={{nameplate: 'COMMERCE DEPT.', folder: 'EXPORT RULES'}}>{P(960, 770, 1, 'official', {worry: 0.2})}</GovDesk>,
    <TopDownTable f={frame} t={{doc: 'CHIP ORDER', sign: 'sign here'}}>
      <TopHand from={[-60, 1150]} to={[640, 820]} sleeve="#22262E" skin="#EBC3A0" />
      <TopHand from={[1980, -80]} to={[1160, 260]} sleeve="#2D3A52" skin="#D8A57D" />
    </TopDownTable>,
  ];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">{scenes[Math.min(i, 7)]}</svg>
      <Vignette k={0.5} />
    </AbsoluteFill>
  );
};
