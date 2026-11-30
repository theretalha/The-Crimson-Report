import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Sequence, Easing} from 'remotion';
import {C, F} from '../kit/theme';

/**
 * Demo: the "visual explainer Short" grammar (keyword headline, word-by-word captions with one
 * highlighted word, slow camera push, hard cuts every ~4 s, flat stat breaks) rebuilt in the
 * Crimson linocut style with hand-coded 2D props. No AI imagery.
 * Render: npx remotion render src/index.ts Demo-ShortStyle out/demo-short-style.mp4
 */

export const SHOT = 120; // 4 s per shot at 30 fps
export const DEMO_FRAMES = SHOT * 4;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- shared layers ----------

const Camera: React.FC<{children: React.ReactNode; dir?: number}> = ({children, dir = 1}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, SHOT], [1, 1.09], clamp);
  const x = interpolate(f, [0, SHOT], [0, 18 * dir], clamp);
  // whip-in on the cut
  const whip = interpolate(f, [0, 6], [120 * dir, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateX(${x + whip}px) scale(${s})`}}>{children}</AbsoluteFill>
  );
};

const Headline: React.FC<{lead?: string; hot: string; tail?: string}> = ({lead, hot, tail}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 4, fps, config: {damping: 11, stiffness: 160}});
  return (
    <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center',
      transform: `scale(${0.6 + pop * 0.4})`, opacity: Math.min(1, pop * 1.5)}}>
      <span style={{fontFamily: F.display, fontSize: 112, color: C.cream, letterSpacing: 1,
        WebkitTextStroke: `4px ${C.black}`, paintOrder: 'stroke'}}>
        {lead && <>{lead} </>}
        <span style={{color: C.crimson2}}>{hot}</span>
        {tail && <> {tail}</>}
      </span>
    </div>
  );
};

/** Word-by-word captions; the word at `hot` gets the crimson block. */
const Captions: React.FC<{words: string[]; hot: number}> = ({words, hot}) => {
  const f = useCurrentFrame();
  const per = (SHOT - 20) / words.length;
  const shown = Math.min(words.length, Math.floor((f - 8) / per) + 1);
  return (
    <div style={{position: 'absolute', top: 1470, width: '100%', display: 'flex',
      justifyContent: 'center', flexWrap: 'wrap', gap: 18, padding: '0 90px'}}>
      {words.slice(0, Math.max(0, shown)).map((w, i) => {
        const age = f - 8 - i * per;
        const s = interpolate(age, [0, 4, 8], [0.7, 1.12, 1], clamp);
        const isHot = i === hot;
        return (
          <span key={i} style={{fontFamily: F.head, fontWeight: 700, fontSize: 84,
            textTransform: 'uppercase', transform: `scale(${s})`, display: 'inline-block',
            color: isHot ? C.cream : C.cream, background: isHot ? C.crimson : 'transparent',
            padding: isHot ? '0 14px' : 0, WebkitTextStroke: isHot ? 0 : `3px ${C.black}`,
            paintOrder: 'stroke', textShadow: `6px 6px 0 ${C.black}`}}>{w}</span>
        );
      })}
    </div>
  );
};

const Ground: React.FC<{y?: number}> = ({y = 1180}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, bottom: 0, background: C.black3,
    borderTop: `6px solid ${C.crimsonDeep}`}} />
);

const draw = (f: number, start: number, len: number, dur = 30) =>
  len * (1 - interpolate(f, [start, start + dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}));

// ---------- shot 1: the island ----------

const ISLAND = 'M 40 -300 C 95 -265 125 -150 112 -40 C 100 85 62 205 4 305 C -32 255 -74 150 -92 40 C -112 -82 -64 -240 40 -300 Z';

const Ship: React.FC<{a: number; rx: number; ry: number}> = ({a, rx, ry}) => {
  const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
  const deg = (Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg})`}>
      <ellipse cx={4} cy={5} rx={34} ry={9} fill={C.black} opacity={0.5} />
      <path d="M -32 0 L 22 0 L 34 -6 L 22 -12 L -32 -12 Z" fill={C.cream} stroke={C.black} strokeWidth={4} />
      <rect x={-18} y={-22} width={18} height={10} fill={C.crimson} stroke={C.black} strokeWidth={3} />
    </g>
  );
};

const Fab: React.FC<{x: number; y: number; d: number}> = ({x, y, d}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - d, fps, config: {damping: 9, stiffness: 200}});
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-22} y={-26} width={44} height={26} fill={C.cream2} stroke={C.black} strokeWidth={4} />
      <rect x={8} y={-46} width={9} height={22} fill={C.crimson} stroke={C.black} strokeWidth={3} />
      <rect x={-14} y={-18} width={10} height={8} fill={C.black} />
    </g>
  );
};

const ShotIsland: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill style={{background: C.black}}>
      <Camera>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <g transform="translate(540 880) scale(1.2) rotate(18)">
            {/* sea rings */}
            {[0, 1, 2].map((i) => (
              <ellipse key={i} rx={260 + i * 70} ry={360 + i * 70} fill="none" stroke={C.black3}
                strokeWidth={4} strokeDasharray="14 18" strokeDashoffset={-t * 20 * (i + 1)} />
            ))}
            <path d={ISLAND} transform="translate(10 14)" fill={C.black} opacity={0.6} />
            <path d={ISLAND} fill={C.cream} stroke={C.black} strokeWidth={7}
              strokeDasharray={1800} strokeDashoffset={draw(f, 0, 1800, 22)}
              fillOpacity={interpolate(f, [14, 26], [0, 1], clamp)} />
            {[[20, -200, 18], [60, -90, 22], [-30, -20, 26], [40, 40, 30], [-10, 150, 34]].map(([x, y, d], i) => (
              <Fab key={i} x={x} y={y} d={d} />
            ))}
            {Array.from({length: 9}).map((_, i) => (
              <Ship key={i} a={(i / 9) * Math.PI * 2 + t * 0.25 * (i % 2 ? 1 : -1)} rx={220 + (i % 3) * 40}
                ry={320 + (i % 3) * 40} />
            ))}
          </g>
        </svg>
      </Camera>
      <Headline lead="90%+ OF THE" hot="BEST CHIPS" />
      <Captions words={['More', 'than', 'ninety', 'percent', 'come', 'from', 'one', 'island']} hot={3} />
    </AbsoluteFill>
  );
};

// ---------- shot 2: scale comparison ----------

const Machine: React.FC = () => (
  <g>
    <ellipse cx={0} cy={6} rx={300} ry={22} fill={C.black} opacity={0.6} />
    <rect x={-270} y={-560} width={540} height={560} fill={C.cream2} stroke={C.black} strokeWidth={8} />
    {[-180, 0, 180].map((x) => (
      <g key={x}>
        <rect x={x - 70} y={-500} width={140} height={440} fill={C.cream} stroke={C.black} strokeWidth={6} />
        <rect x={x - 40} y={-430} width={80} height={60} fill={C.black} />
        <rect x={x - 40} y={-180} width={80} height={14} fill={C.crimson} />
      </g>
    ))}
    {/* cable bundle */}
    <path d="M 270 -480 C 360 -470 380 -380 420 -300" fill="none" stroke={C.black} strokeWidth={22} />
    <path d="M 270 -480 C 360 -470 380 -380 420 -300" fill="none" stroke={C.ash} strokeWidth={10} />
    <text x={0} y={-590} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={40} fill={C.cream}>EUV MACHINE</text>
  </g>
);

const Bus: React.FC = () => (
  <g>
    <ellipse cx={0} cy={6} rx={190} ry={14} fill={C.black} opacity={0.6} />
    <rect x={-180} y={-150} width={360} height={130} rx={14} fill={C.cream} stroke={C.black} strokeWidth={7} />
    <rect x={-180} y={-62} width={360} height={14} fill={C.crimson} />
    {[-140, -80, -20, 40, 100].map((x) => (
      <rect key={x} x={x} y={-130} width={44} height={42} fill={C.black} />
    ))}
    {[-110, 110].map((x) => (
      <g key={x}><circle cx={x} cy={-18} r={30} fill={C.black} /><circle cx={x} cy={-18} r={11} fill={C.ash} /></g>
    ))}
    <text x={0} y={-176} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={36} fill={C.cream}>SCHOOL BUS</text>
  </g>
);

const ShotScale: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = spring({frame: f - 4, fps, config: {damping: 10, stiffness: 140}});
  const b = spring({frame: f - 22, fps, config: {damping: 10, stiffness: 140}});
  const money = Math.round(interpolate(f, [10, 60], [0, 250], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <AbsoluteFill style={{background: C.black}}>
      <Camera dir={-1}>
        <Ground />
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <g transform={`translate(390 1180) scale(${m})`}><Machine /></g>
          <g transform={`translate(${830 + (1 - b) * 400} 1180)`}><Bus /></g>
        </svg>
      </Camera>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: F.display,
        fontSize: 170, color: C.crimson2, WebkitTextStroke: `4px ${C.black}`, paintOrder: 'stroke'}}>
        ${money} MILLION
      </div>
      <Captions words={['Each', 'machine', 'costs', 'two', 'hundred', 'fifty', 'million']} hot={6} />
    </AbsoluteFill>
  );
};

// ---------- shot 3: stat break bar chart ----------

const Bar: React.FC<{x: number; h: number; d: number; label: string; sub: string; value: string; color: string; mystery?: boolean}> =
  ({x, h, d, label, sub, value, color, mystery}) => {
    const f = useCurrentFrame();
    const g = interpolate(f, [d, d + 26], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
    const hh = h * g;
    const pulse = mystery ? 1 + Math.sin(f / 5) * 0.06 : 1;
    return (
      <g transform={`translate(${x} 1250)`}>
        <rect x={-95} y={-hh} width={190} height={hh} fill={mystery ? 'none' : color} stroke={mystery ? C.cream3 : C.black}
          strokeWidth={6} strokeDasharray={mystery ? '18 14' : undefined} />
        {g > 0.8 && (
          <text x={0} y={mystery ? -hh / 2 + 40 : -hh - 26} textAnchor="middle" fontFamily={F.display}
            fontSize={mystery ? 160 * pulse : 84} fill={mystery ? C.cream3 : C.cream}>{value}</text>
        )}
        <text x={0} y={60} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={40} fill={C.cream}>{label}</text>
        <text x={0} y={104} textAnchor="middle" fontFamily={F.mono} fontSize={28} fill={C.ash}>{sub}</text>
      </g>
    );
  };

const ShotChart: React.FC = () => (
  <AbsoluteFill style={{background: C.black2}}>
    <Camera>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={90} x2={990} y1={1250 - i * 180} y2={1250 - i * 180} stroke={C.black3} strokeWidth={3} />
        ))}
        <Bar x={240} h={130} d={6} label="PHASE 1" sub="TEXAS" value="$16.8B" color={C.cream3} />
        <Bar x={540} h={640} d={20} label="FULL PLAN" sub="UP TO" value="$119B" color={C.crimson} />
        <Bar x={840} h={420} d={40} label="AN INVESTOR" sub="GUESS" value="?" color={C.ash} mystery />
      </svg>
    </Camera>
    <Headline lead="HOW MUCH" hot="REALLY?" />
    <Captions words={['When', 'an', 'investor', 'ran', 'the', 'numbers']} hot={2} />
  </AbsoluteFill>
);

// ---------- shot 4: process stack ----------

const Block: React.FC<{y: number; d: number; label: string; color: string}> = ({y, d, label, color}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - d, fps, config: {damping: 8, stiffness: 120}});
  const yy = interpolate(s, [0, 1], [-900, y]);
  return (
    <g transform={`translate(420 ${yy})`}>
      <rect x={-150} y={-120} width={300} height={120} transform="translate(12 12)" fill={C.black} />
      <rect x={-150} y={-120} width={300} height={120} fill={color} stroke={C.black} strokeWidth={7} />
      <line x1={150} x2={260} y1={-60} y2={-60} stroke={C.cream3} strokeWidth={4} strokeDasharray="8 8" />
      <rect x={260} y={-92} width={200} height={64} fill={C.black} stroke={C.cream} strokeWidth={4} />
      <text x={360} y={-46} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={38} fill={C.cream}>{label}</text>
    </g>
  );
};

const ShotStack: React.FC = () => {
  const f = useCurrentFrame();
  const months = Math.round(interpolate(f, [60, 100], [12, 1], clamp));
  return (
    <AbsoluteFill style={{background: C.black}}>
      <Camera dir={-1}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Block y={1250} d={4} label="TEST" color={C.cream3} />
          <Block y={1130} d={18} label="MAKE" color={C.cream} />
          <Block y={1010} d={32} label="DESIGN" color={C.crimson} />
          {/* loop arrow */}
          <path d="M 250 1180 C 160 1100 160 960 250 900" fill="none" stroke={C.crimson2} strokeWidth={8}
            strokeDasharray={400} strokeDashoffset={draw(f, 44, 400, 20)} />
          <g opacity={interpolate(f, [56, 64], [0, 1], clamp)}>
            <rect x={140} y={1330} width={800} height={34} fill={C.black3} stroke={C.cream3} strokeWidth={3} />
            <rect x={140} y={1330} width={800 * (months / 12)} height={34} fill={C.crimson} />
            <text x={540} y={1420} textAnchor="middle" fontFamily={F.mono} fontSize={40} fill={C.cream}>
              ONE LOOP: {months} {months === 1 ? 'MONTH' : 'MONTHS'}
            </text>
          </g>
        </svg>
      </Camera>
      <Headline lead="≈1 MONTH," hot="NOT A YEAR" />
      <Captions words={['Tried', 'in', 'about', 'a', 'month', 'instead']} hot={4} />
    </AbsoluteFill>
  );
};

// ---------- the composition ----------

const Label: React.FC = () => (
  <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F.mono,
    fontSize: 26, color: C.ash, letterSpacing: 4}}>THE CRIMSON FORECAST · STYLE DEMO</div>
);

export const ShortStyleDemo: React.FC = () => (
  <AbsoluteFill style={{background: C.black}}>
    {[ShotIsland, ShotScale, ShotChart, ShotStack].map((S, i) => (
      <Sequence key={i} from={i * SHOT} durationInFrames={SHOT}><S /></Sequence>
    ))}
    <Label />
  </AbsoluteFill>
);
