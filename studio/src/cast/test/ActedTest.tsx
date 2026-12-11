import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, F} from '../../kit/theme';
import {Person, Look, Face, ARMS, mixArms, INK} from '../Person';
import {OfficeNight, DeskLamp, LampLight, PaperStack, Mug, LaptopBack, Vignette, WallClock, NAVY} from '../sets';
import {ChipArt} from '../../props/custom/ep010/Props';
import {mouthAt} from '../lipsync';
import MOUTH from '../../data/ep010-mouth.json';

// lip-sync: the clip starts at 38.537 s = frame 1156 of the episode's voice envelope. The researcher mouths only his own reported
// words ("would add at least fifty percent...", f 134-232), with a DRAMATIZATION tag (DIRECTOR-NOTES 75); the narrator's framing stays silent.
const ENV = MOUTH as number[];
const T0 = 1156;

// Test scene for the acted-cartoon style (DIRECTOR-NOTES 76): EP 010 L5-L6, 38.537-47.60 s of the voice track (the timing file's L6 end, 50.6 s, is late: the Listener's question starts at 47.76 s).
// "One AI researcher in Shanghai told the South China Morning Post why. His team's code runs on CUDA.
//  Moving it to Huawei, he says, would add at least fifty percent to his team's time and cost."
// The researcher is a generic, unnamed person (the SCMP did not name him). Shots cut on the voice pauses measured in the audio.
export const ACTED_TEST_FRAMES = 272;   // ends at 47.60 s, before the Listener's question (47.76 s, measured in the voice track)
const SHOTS = [0, 84, 134, 188, 232, 272];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.out(Easing.cubic);
const u = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...cl, easing: ease});
const over = (f: number, a: number, len = 12) => {   // 0 -> 1.12 -> 1 pop
  const t = (f - a) / len;
  if (t <= 0) return 0; if (t >= 1.6) return 1;
  return t < 1 ? 1.12 * Math.sin((t * Math.PI) / 2) : 1.12 - 0.12 * ((t - 1) / 0.6);
};
const blinkAt = (f: number, ts: number[]) => Math.max(0, ...ts.map((t) => (f >= t && f < t + 6 ? 1 - Math.abs(f - t - 3) / 3 : 0)));

const RESEARCHER: Look = {skin: '#E6B98F', skinD: '#C9956A', hair: '#1B1714', hairStyle: 'neat', shirt: '#D9DEE6', shirtD: '#AEB7C4', glasses: true, collar: '#F4F1EA'};

const faceAt = (f: number): Face => {
  const tired = 0.34;
  const worry = u(f, 160, 180) * 0.8 + u(f, 214, 222) * 0.2;
  const shock = u(f, 214, 220) * (1 - u(f, 226, 232)) * 0.8;
  return {
    look: f < 84 ? [0.2, 0.5] : f < 150 ? [0.1, 0.5] : f < 188 ? [0.85, -0.2] : f < 214 ? [0.9, 0.1] : [0, 0],
    lid: Math.max(tired * (1 - shock), blinkAt(f, [44, 165, 200, 250])),
    worry, shock, ...(f >= 140 && f < 232 ? mouthAt(ENV, T0 + f) : {mouth: 0, round: 0.4}), sweat: u(f, 166, 184), bags: true, tilt: f >= 188 && f < 232 ? -3 : 1.5,
  };
};

// ---------- shot 1: the office at night (0-84) ----------
const Shot1: React.FC<{f: number}> = ({f}) => {
  const k = 1 + 0.07 * u(f, 0, 84);
  const type = Math.sin(f / 2.2) * 6;
  const arms = ARMS.type;
  return (
    <svg width={1920} height={1080}>
      <g transform={`translate(960 520) scale(${k}) translate(-960 -520)`}>
        <OfficeNight f={f} note={['TO DO:', '- train model v2', '- move to Huawei?']}
          front={<>
            <DeskLamp x={330} y={766} />
            <g transform="translate(640 766) scale(0.78)"><LaptopBack x={0} y={0} glow={0.5 + 0.5 * Math.sin(f / 5)} stickers={[['CUDA', '#2E9E5E'], ['AI LAB', '#3B4757']]} /></g>
            <PaperStack x={1430} y={766} n={12} f={f} label="CUDA CODE" />
            <Mug x={1660} y={766} text="AI LAB" />
            <LampLight x={480} y={478} to={[760, 770]} w={520} />
          </>}>
          <g transform={`translate(1000 772) scale(1.02)`}>
            <Person look={RESEARCHER} face={faceAt(f)} arms={{l: [arms.l[0], arms.l[1], arms.l[2], arms.l[3] + type], r: [arms.r[0], arms.r[1], arms.r[2], arms.r[3] - type]}} breathe={Math.sin(f / 20)} />
          </g>
          {/* screen light on the face */}
          <ellipse cx={1000} cy={400} rx={170} ry={150} fill="#7FE0A8" opacity={0.08 + 0.03 * Math.sin(f / 5)} style={{mixBlendMode: 'screen'}} />
        </OfficeNight>
      </g>
    </svg>
  );
};

// ---------- shot 2: over the shoulder, the code runs on CUDA (84-134) ----------
const CODE = [
  ['__global__ void train_step(float* w, float* grad, int n) {', '#8FE3B1'],
  ['  int i = blockIdx.x * blockDim.x + threadIdx.x;', '#E8E4DA'],
  ['  if (i < n) w[i] -= lr * grad[i];', '#E8E4DA'],
  ['}', '#8FE3B1'],
  ['cudaMalloc(&grad, n * sizeof(float));', '#F2D03B'],
  ['train_step<<<blocks, threads>>>(w, grad, n);', '#F2D03B'],
  ['cudaDeviceSynchronize();', '#F2D03B'],
] as const;
const Shot2: React.FC<{f: number}> = ({f}) => {
  const t = f - 84;
  const k = 1.0 + 0.05 * u(f, 84, 134);
  const chars = t * 9;
  let used = 0;
  const badge = over(f, 112, 10);
  return (
    <AbsoluteFill style={{background: NAVY.wallD}}>
      <svg width={1920} height={1080}>
        <g transform={`translate(1100 500) scale(${k}) translate(-1100 -500)`}>
          <rect x={430} y={90} width={1360} height={820} rx={28} fill="#2A2F36" stroke={INK} strokeWidth={10} />
          <rect x={470} y={130} width={1280} height={740} rx={10} fill="#0E1712" stroke={INK} strokeWidth={6} />
          <rect x={470} y={130} width={1280} height={54} fill="#17241C" />
          {['#C4151C', '#F2D03B', '#2E9E5E'].map((c, i) => <circle key={c} cx={505 + i * 32} cy={157} r={10} fill={c} />)}
          <text x={620} y={168} fill="#7A8F80" fontFamily={F.mono} fontSize={26}>train.cu</text>
          {CODE.map(([line, color], i) => {
            const start = used; used += line.length + 6;
            const shown = Math.max(0, Math.min(line.length, Math.floor(chars - start)));
            return <text key={i} x={520} y={250 + i * 74} fill={color} fontFamily={F.mono} fontSize={36}>{line.slice(0, shown)}{shown > 0 && shown < line.length ? '▌' : ''}</text>;
          })}
        </g>
        {/* the researcher's shoulder and the back of his head, in the dark foreground */}
        <g transform="translate(250 1180) scale(1.9)">
          <path d="M -230 40 Q -220 -170 -120 -220 Q 0 -250 120 -220 Q 220 -170 230 40 Z" fill="#0B0F17" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={-372} rx={128} ry={136} fill="#0D1119" />
          <path d="M -128 -380 Q -140 -500 0 -512 Q 140 -500 128 -380 Q 130 -300 100 -270 L -100 -270 Q -130 -300 -128 -380 Z" fill="#141010" />
          <path d="M 128 -380 Q 132 -300 104 -268" fill="none" stroke="#5FCB8E" strokeWidth={6} opacity={0.6} />
        </g>
      </svg>
      {badge > 0 && (
        <div style={{position: 'absolute', left: 1370, top: 640, transform: `rotate(-6deg) scale(${badge})`, transformOrigin: 'center', background: '#2E9E5E', color: '#F4F1EA',
          border: `7px solid ${INK}`, borderRadius: 18, padding: '6px 30px', fontFamily: F.display, fontSize: 110, letterSpacing: 6, boxShadow: '8px 8px 0 rgba(0,0,0,0.55)'}}>CUDA</div>
      )}
    </AbsoluteFill>
  );
};

// ---------- shot 3: close-up, the red chip (134-205) ----------
const Shot3: React.FC<{f: number}> = ({f}) => {
  const k = 1 + 0.06 * u(f, 134, 188);
  const lift = u(f, 138, 156);
  const arms = mixArms(ARMS.type, {l: ARMS.type.l, r: [235, -110, 250, -300]}, lift);
  const glint = f >= 156 && f < 170 ? 1 - (f - 156) / 14 : 0;
  return (
    <AbsoluteFill style={{background: NAVY.wall}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, filter: 'blur(7px) brightness(0.7)'}}>
        <g transform="translate(-900 -260) scale(1.7)"><OfficeNight f={f} note={['TO DO:', '- train model v2', '- move to Huawei?']} /></g>
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(900 560) scale(${k}) translate(-900 -560)`}>
          <ellipse cx={1000} cy={560} rx={520} ry={420} fill="#FFD890" opacity={0.10} />
          <g transform="translate(860 1190) scale(1.55)">
            <Person look={RESEARCHER} face={faceAt(f)} arms={arms} breathe={Math.sin(f / 20)}
              holdR={lift > 0.05 ? <g transform={`scale(${1.15 * Math.min(1, lift * 1.3)}) rotate(${-8 + lift * 8})`}><ChipArt tone="ascend" />
                {glint > 0 && <path d="M 40 -60 l 8 -24 l 8 24 l 24 8 l -24 8 l -8 24 l -8 -24 l -24 -8 Z" fill="#fff" opacity={glint} transform="translate(10 0)" />}</g> : undefined} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------- shot 4: the pile of work grows, +50% (205-285) ----------
const Shot4: React.FC<{f: number}> = ({f}) => {
  const n = 12 + Math.floor(18 * u(f, 189, 208));
  const slide = u(f, 222, 232);
  const head = u(f, 214, 224);
  const arms = mixArms(ARMS.rest, ARMS.head, head);
  const stamp = over(f, 206, 9);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <g transform={`translate(1180 600) scale(${1.28 + 0.04 * u(f, 188, 232)}) translate(-1180 -600)`}>
          <OfficeNight f={f} note={['TO DO:', '- train model v2', '- move to Huawei?']}
            front={<>
              <g transform="translate(640 766) scale(0.78)"><LaptopBack x={0} y={0} glow={0.6} stickers={[['CUDA', '#2E9E5E'], ['AI LAB', '#3B4757']]} /></g>
              <PaperStack x={1420} y={766} n={n} f={f} slide={slide} label="CUDA CODE" note="REWRITE?" />
              <LampLight x={480} y={478} to={[760, 770]} w={520} />
            </>}>
            <g transform="translate(1000 772) scale(1.02)"><Person look={RESEARCHER} face={faceAt(f)} arms={arms} breathe={Math.sin(f / 20)} /></g>
          </OfficeNight>
          {stamp > 0 && (
            <g transform={`translate(1480 ${766 - n * 9 - 70}) rotate(-10) scale(${stamp})`}>
              <rect x={-150} y={-62} width={300} height={124} rx={14} fill="none" stroke={C.crimson} strokeWidth={10} />
              <text x={0} y={34} textAnchor="middle" fill={C.crimson} fontFamily={F.stamp} fontSize={100}>+50%</text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------- shot 5: time and cost (285-380) ----------
const INVOICE: [string, string][] = [['Rewrite CUDA code', ''], ['Retest on Huawei', ''], ['Fix the errors', ''], ['Engineer time', ''], ['Compute time', ''], ['', ''], ['TIME + COST', '+50%'], ['', '']];
const Shot5: React.FC<{f: number}> = ({f}) => {
  const spin = 0.02 + 6 * u(f, 240, 256);
  const roll = u(f, 250, 268);
  const lines = Math.floor(roll * 8.99);
  const tTime = over(f, 244, 8), tCost = over(f, 258, 8);
  return (
    <AbsoluteFill style={{background: NAVY.wall}}>
      <svg width={1920} height={1080}>
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 230 - 40} y={0} width={8} height={1080} fill={NAVY.wallD} />)}
        <ellipse cx={600} cy={520} rx={420} ry={380} fill="#FFD890" opacity={0.07} />
        <g transform={`translate(600 470) scale(${1 + 0.04 * u(f, 232, 272)})`}><WallClock x={0} y={0} r={250} f={f * 3} spin={spin} /></g>
        {/* the bill printing out */}
        <g transform="translate(1290 140)">
          <rect x={-40} y={-30} width={420} height={70} rx={14} fill="#2B2B30" stroke={INK} strokeWidth={7} />
          <g transform={`translate(0 ${30})`}>
            <rect x={0} y={0} width={340} height={40 + roll * 720} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
            <text x={170} y={44} textAnchor="middle" fontFamily={F.mono} fontSize={30} fill={INK} fontWeight={700}>INVOICE</text>
            {INVOICE.slice(0, lines).map(([what, amt], i) => (
              <g key={i}>
                <text x={22} y={104 + i * 72} fontFamily={F.mono} fontSize={23} fill={INK}>{what}</text>
                <text x={318} y={104 + i * 72} textAnchor="end" fontFamily={F.mono} fontSize={23} fill={amt.startsWith('+') ? C.crimson : INK}>{amt}</text>
              </g>
            ))}
            {roll > 0.92 && <text x={170} y={40 + roll * 720 - 26} textAnchor="middle" fill={C.crimson} fontFamily={F.stamp} fontSize={58} transform={`rotate(-6 170 ${720})`}>+50%</text>}
          </g>
        </g>
      </svg>
      {tTime > 0 && <div style={{position: 'absolute', left: 470, top: 790, transform: `rotate(-4deg) scale(${tTime})`, fontFamily: F.hand, fontSize: 96, color: '#F2D03B'}}>TIME</div>}
      {tCost > 0 && <div style={{position: 'absolute', left: 1010, top: 330, transform: `rotate(5deg) scale(${tCost})`, fontFamily: F.hand, fontSize: 96, color: '#F2D03B'}}>COST</div>}
    </AbsoluteFill>
  );
};

// ---------- overlays ----------
const SourceTag: React.FC<{f: number}> = ({f}) => {
  const s = over(f, 22, 10);
  if (s <= 0 || f >= 84) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: 80, transform: `scale(${s})`, transformOrigin: 'left top', background: '#F4F1EA', border: `5px solid ${INK}`, borderRadius: 10,
      padding: '10px 22px', boxShadow: '6px 6px 0 rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: F.head, fontSize: 24, letterSpacing: 4, color: C.crimson}}>SOURCE</div>
      <div style={{fontFamily: F.head, fontSize: 40, letterSpacing: 1, color: INK}}>South China Morning Post</div>
    </div>
  );
};

const DramaTag: React.FC<{f: number}> = ({f}) => {
  if (f < 140 || f >= 232) return null;
  const s = over(f, 140, 8);
  return (
    <div style={{position: 'absolute', right: 70, top: 70, transform: `scale(${s})`, transformOrigin: 'right top', background: INK, border: '3px solid #F4F1EA', borderRadius: 6,
      padding: '6px 16px', fontFamily: F.head, fontSize: 26, letterSpacing: 3, color: '#F4F1EA'}}>DRAMATIZATION</div>
  );
};

const CAPS: [number, number, string][] = [
  [11, 38, 'One AI researcher in Shanghai'],
  [38, 72, 'told the South China Morning Post why.'],
  [84, 128, "His team's code runs on CUDA."],
  [134, 186, 'Moving it to Huawei, he says,'],
  [186, 228, 'would add at least fifty percent'],
  [228, 272, "to his team's time and cost."],
];
const Captions: React.FC<{f: number}> = ({f}) => {
  const c = CAPS.find(([a, b]) => f >= a && f < b);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center'}}>
      <span style={{fontFamily: F.head, fontSize: 52, color: '#FFFFFF', letterSpacing: 0.5, textShadow: '0 3px 0 #000, 0 0 14px rgba(0,0,0,0.9), 3px 0 0 #000, -3px 0 0 #000, 0 -3px 0 #000'}}>{c[2]}</span>
    </div>
  );
};

export const ActedTest: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  const f = useCurrentFrame();
  const shot = SHOTS.findIndex((s, i) => f >= s && f < SHOTS[i + 1]);
  return (
    <AbsoluteFill style={{background: NAVY.wall, overflow: 'hidden'}}>
      {shot === 0 && <Shot1 f={f} />}
      {shot === 1 && <Shot2 f={f} />}
      {shot === 2 && <Shot3 f={f} />}
      {shot === 3 && <Shot4 f={f} />}
      {shot >= 4 && <Shot5 f={f} />}
      <Vignette k={0.7} />
      <SourceTag f={f} />
      <DramaTag f={f} />
      <Captions f={f} />
      {withAudio && <Audio src={staticFile('assets/test/acted-l5.wav')} />}
    </AbsoluteFill>
  );
};
