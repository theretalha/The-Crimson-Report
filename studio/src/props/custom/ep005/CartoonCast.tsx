import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Expressive 2D cartoon characters & animated scenes for EP 005 (blinking eyes, gesturing arms, talking mouths, clean linocut ink).
const SKIN = '#F2D6B8';
const SUIT = '#23262D';
const SUIT2 = '#323640';

const CartoonHead: React.FC<{f: number; t0: number; cx?: number; cy?: number; talking?: boolean; worried?: boolean; hood?: boolean; hat?: boolean; mouthOpen?: boolean}> = ({
  f, t0, cx = 0, cy = -188, talking, worried, hood, hat,
}) => {
  const dt = Math.max(0, f - t0);
  const blink = (dt % 95) >= 90;
  const talk = talking && Math.sin(dt * 0.45) > 0.1;
  const tilt = Math.sin(dt * 0.08) * 3.5;

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${tilt})`}>
      {hood && (
        <circle cx={0} cy={-2} r={34} fill={KC.cream2} stroke={INK} strokeWidth={W} />
      )}
      <circle cx={0} cy={0} r={26} fill={SKIN} stroke={INK} strokeWidth={W} />
      {/* hair / cap */}
      {!hood && !hat && (
        <path d="M -25 -6 Q -22 -30 0 -30 Q 22 -30 25 -6 Q 12 -18 -4 -14 Q -16 -12 -25 -6 Z" fill={INK} />
      )}
      {hat && (
        <g>
          <path d="M -27 -8 L 27 -8 L 20 -26 L -20 -26 Z" fill={SUIT} stroke={INK} strokeWidth={4} />
          <rect x={-32} y={-10} width={64} height={6} rx={3} fill={INK} />
        </g>
      )}
      {/* visor for cleanroom hood */}
      {hood && (
        <rect x={-20} y={-12} width={40} height={18} rx={6} fill="#DCEEF8" fillOpacity={0.55} stroke={INK} strokeWidth={3} />
      )}
      {/* eyebrows */}
      {worried ? (
        <g stroke={INK} strokeWidth={3} strokeLinecap="round">
          <line x1={-14} y1={-10} x2={-5} y2={-13} />
          <line x1={5} y1={-13} x2={14} y2={-10} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={3} strokeLinecap="round">
          <line x1={-14} y1={-12} x2={-5} y2={-12} />
          <line x1={5} y1={-12} x2={14} y2={-12} />
        </g>
      )}
      {/* blinking eyes */}
      {blink ? (
        <g stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d="M -13 -3 Q -9 1 -5 -3" />
          <path d="M 5 -3 Q 9 1 13 -3" />
        </g>
      ) : (
        <g>
          <circle cx={-9} cy={-3} r={3.4} fill={INK} />
          <circle cx={9} cy={-3} r={3.4} fill={INK} />
        </g>
      )}
      {/* mouth */}
      {talk ? (
        <ellipse cx={0} cy={11} rx={6} ry={4.5} fill={INK} />
      ) : worried ? (
        <path d="M -8 13 Q 0 8 8 13" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      ) : (
        <path d="M -8 10 Q 0 15 8 10" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      )}
    </g>
  );
};

// 1) Animated 2D cartoon ASML cleanroom engineer (wrench / inspect / blocked). Ground at y=0.
export const CartoonEngineer: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.12, overshoot(f, t0));
  const fill = prog(f, t0 + 6, 10);
  const dt = Math.max(0, f - t0);
  const y = bob(f, 3, 56);
  const mode = (it.mode as string) || 'wrench';
  const swing = mode === 'wrench' ? Math.sin(dt * 0.24) * 28 : mode === 'blocked' ? -45 + Math.sin(dt * 0.16) * 8 : Math.sin(dt * 0.14) * 14;
  const armL = mode === 'blocked' ? -50 + Math.sin(dt * 0.16) * 8 : -16 + Math.sin(dt * 0.1) * 6;

  return (
    <g>
      <ellipse {...groundShadowProps(120, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -55 + y})`} opacity={prog(f, t0, 4)}>
        {/* legs + cleanroom boots */}
        <path d="M -18 -72 L -22 -14 L -34 -6 L -12 -6 L -8 -72 Z" fill={KC.cream2} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 12)} />
        <path d="M 18 -72 L 22 -14 L 34 -6 L 12 -6 L 8 -72 Z" fill={KC.cream2} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 12)} />

        {/* cleanroom bunny suit torso */}
        <path d="M -38 -154 Q 0 -164 38 -154 L 32 -70 L -32 -70 Z" fill={KC.cream} stroke={INK} strokeWidth={W} opacity={fill} />
        <path d="M -38 -154 Q 0 -164 38 -154 L 32 -70 L -32 -70 Z" fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 14)} />
        <line x1={0} y1={-152} x2={0} y2={-74} stroke={KC.ash} strokeWidth={3} opacity={fill} />
        {/* crimson ID badge */}
        <rect x={10} y={-136} width={16} height={22} rx={3} fill={KC.crimson} stroke={INK} strokeWidth={3} opacity={fill} />

        {/* left arm */}
        <g transform={`translate(-34 -144) rotate(${armL})`}>
          <path d="M 0 0 L -16 56" stroke={KC.cream} strokeWidth={18} strokeLinecap="round" />
          <path d="M 0 0 L -16 56" stroke={INK} strokeWidth={W} strokeLinecap="round" />
          <circle cx={-16} cy={60} r={9} fill="#6CA6CD" stroke={INK} strokeWidth={3.5} />
        </g>

        {/* head */}
        <CartoonHead f={f} t0={t0} cy={-188} hood worried={mode === 'blocked'} talking={mode === 'inspect'} />

        {/* right animated arm + tool */}
        <g transform={`translate(34 -144) rotate(${swing})`}>
          <path d="M 0 0 L 44 26" stroke={KC.cream} strokeWidth={18} strokeLinecap="round" />
          <path d="M 0 0 L 44 26" stroke={INK} strokeWidth={W} strokeLinecap="round" />
          <circle cx={46} cy={28} r={9} fill="#6CA6CD" stroke={INK} strokeWidth={3.5} />
          {mode === 'wrench' && (
            <g transform="translate(50 26) rotate(-30)">
              <path d="M -10 -7 L 42 -7 L 54 -18 L 68 -18 L 68 -6 L 56 0 L 68 6 L 68 18 L 54 18 L 42 7 L -10 7 Z"
                fill={KC.cream2} stroke={INK} strokeWidth={4} />
              {/* cartoon motion ticks */}
              <path d="M 74 -22 Q 86 -10 82 6" fill="none" stroke={KC.crimson} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(dt * 0.24))} />
            </g>
          )}
          {mode === 'inspect' && (
            <g transform="translate(52 24)">
              <circle cx={14} cy={0} r={16} fill="#6CA6CD" fillOpacity={0.35} stroke={INK} strokeWidth={4} />
              <line x1={0} y1={10} x2={-8} y2={20} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
        </g>

        {mode === 'blocked' && (
          <g transform={`translate(62 -224) translate(0 ${Math.sin(dt * 0.2) * 4})`} opacity={prog(f, t0 + 8, 6)}>
            <rect x={-36} y={-22} width={72} height={36} rx={10} fill={KC.crimson} stroke={INK} strokeWidth={4} />
            <text x={0} y={4} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} fill={KC.cream}>STOP?</text>
          </g>
        )}
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const cartoonEngineerEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -20, v: 1},
  {t: t + 0.25, kind: 'tick', db: -18, f: 988},
  ...(it?.mode === 'blocked' ? [{t: t + 0.5, kind: 'slam', db: -12}] : []),
];

// 2) Animated 2D cartoon officials / lawmakers / trade lawyers (`confront` | `congress` | `lawyers`). Ground at y=0.
export const CartoonDiplomats: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 6, 10);
  const dt = Math.max(0, f - t0);
  const y = bob(f, 2, 72);
  const mode = (it.mode as string) || 'confront';

  if (mode === 'congress') {
    const gavel = -25 + Math.abs(Math.sin(dt * 0.2)) * 45;
    return (
      <g>
        <ellipse {...groundShadowProps(170, 12)} fill={INK} />
        <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
          {/* cartoon lawmaker behind podium */}
          <path d="M -42 -162 Q 0 -172 42 -162 L 46 -92 L -46 -92 Z" fill={SUIT} stroke={INK} strokeWidth={W} opacity={fill} />
          <polygon points="-8,-160 8,-160 5,-112 0,-102 -5,-112" fill={KC.crimson} opacity={fill} />
          <CartoonHead f={f} t0={t0} cy={-196} talking />
          {/* animated gavel arm */}
          <g transform={`translate(46 -144) rotate(${gavel})`}>
            <path d="M 0 0 L 42 18" stroke={SUIT} strokeWidth={16} strokeLinecap="round" />
            <path d="M 0 0 L 42 18" stroke={INK} strokeWidth={W} strokeLinecap="round" />
            <g transform="translate(46 14) rotate(20)">
              <line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={5} strokeLinecap="round" />
              <rect x={-16} y={-50} width={32} height={18} rx={4} fill="#8C5327" stroke={INK} strokeWidth={4} />
            </g>
          </g>
          {/* wooden podium */}
          <rect x={-82} y={-106} width={164} height={106} rx={6} fill="#5C3A21" stroke={INK} strokeWidth={W} opacity={fill} />
          <rect x={-96} y={-114} width={192} height={18} rx={4} fill="#7A4E2D" stroke={INK} strokeWidth={W} opacity={fill} />
          <rect x={-96} y={-114} width={192} height={18} rx={4} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 14)} />
          <text x={0} y={-48} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={2} fill={KC.cream} opacity={fill}>CONGRESS</text>
        </g>
        {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
      </g>
    );
  }

  // confront (two cartoon diplomats across conference table) or lawyers
  const waveL = -16 + Math.sin(dt * 0.22) * 18;
  const waveR = 16 - Math.cos(dt * 0.2) * 18;

  return (
    <g>
      <ellipse {...groundShadowProps(210, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* left figure (EU) */}
        <g transform="translate(-84 0)">
          <path d="M -36 -156 Q 0 -166 36 -156 L 38 -74 L -38 -74 Z" fill={SUIT} stroke={INK} strokeWidth={W} opacity={fill} />
          <polygon points="-7,-154 7,-154 4,-110 0,-102 -4,-110" fill="#2A5EA8" opacity={fill} />
          <CartoonHead f={f} t0={t0} cy={-190} talking={Math.sin(dt * 0.09) > 0} worried={mode === 'confront'} />
          <g transform={`translate(34 -138) rotate(${waveL})`}>
            <path d="M 0 0 L 38 -8" stroke={SUIT} strokeWidth={14} strokeLinecap="round" />
            <circle cx={40} cy={-8} r={8} fill={SKIN} stroke={INK} strokeWidth={3.5} />
          </g>
        </g>

        {/* right figure (US / second lawyer) */}
        <g transform="translate(84 0)">
          <path d="M -36 -156 Q 0 -166 36 -156 L 38 -74 L -38 -74 Z" fill={SUIT2} stroke={INK} strokeWidth={W} opacity={fill} />
          <polygon points="-7,-154 7,-154 4,-110 0,-102 -4,-110" fill={KC.crimson} opacity={fill} />
          <CartoonHead f={f} t0={t0 + 6} cy={-190} talking={Math.sin(dt * 0.09) <= 0} />
          <g transform={`translate(-34 -138) rotate(${waveR})`}>
            <path d="M 0 0 L -38 -8" stroke={SUIT2} strokeWidth={14} strokeLinecap="round" />
            <circle cx={-40} cy={-8} r={8} fill={SKIN} stroke={INK} strokeWidth={3.5} />
          </g>
        </g>

        {/* conference desk + papers */}
        <rect x={-165} y={-82} width={330} height={82} rx={6} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={fill} />
        <rect x={-178} y={-90} width={356} height={18} rx={4} fill={KC.cream2} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 14)} />
        <rect x={-48} y={-102} width={44} height={14} fill={KC.cream} stroke={INK} strokeWidth={3} />
        <rect x={8} y={-106} width={44} height={18} fill={KC.crimson} stroke={INK} strokeWidth={3} />

        {/* lively speech tension / legal spark between them */}
        <g transform={`translate(0 ${-196 + Math.sin(dt * 0.25) * 4})`} opacity={prog(f, t0 + 10, 6)}>
          <polygon points="-22,-18 22,-18 22,12 6,12 0,22 -6,12 -22,12" fill={mode === 'confront' ? KC.crimson : KC.cream} stroke={INK} strokeWidth={4} />
          <text x={0} y={4} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} fill={mode === 'confront' ? KC.cream : INK}>
            {mode === 'lawyers' ? 'LAW' : 'NO!'}
          </text>
        </g>
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const cartoonDiplomatsEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.35, kind: it?.mode === 'congress' ? 'slam' : 'tick', db: -14, f: 880},
];

// 3) Animated 2D cartoon fab technician + moving silicon wafer conveyor. Ground at y=0.
export const CartoonFabCrew: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const fill = prog(f, t0 + 6, 10);
  const dt = Math.max(0, f - t0);
  const y = bob(f, 2.5, 64);
  const halted = !!it.halted;
  const shift = halted ? 0 : (dt * 2.2) % 80;
  const blinkBeacon = halted && Math.floor(dt / 8) % 2 === 0;

  return (
    <g>
      <ellipse {...groundShadowProps(215, 12)} fill={INK} />
      <g transform={`translate(0 ${(1 - Math.min(1, pop)) * -50 + y})`} opacity={prog(f, t0, 4)}>
        {/* conveyor table */}
        <rect x={-165} y={-92} width={240} height={92} rx={8} fill={KC.black3} stroke={INK} strokeWidth={W} opacity={fill} />
        <rect x={-172} y={-98} width={254} height={22} rx={11} fill={KC.ash} stroke={INK} strokeWidth={W} {...drawOn(f, t0, 14)} />
        {/* conveyor rollers */}
        {[-140, -80, -20, 40].map((rx) => (
          <circle key={rx} cx={rx} cy={-87} r={6} fill={INK} opacity={fill} />
        ))}
        {/* moving chips / wafers on conveyor */}
        {[0, 1, 2].map((k) => {
          const cx = -150 + ((k * 80 + shift) % 210);
          return (
            <g key={k} transform={`translate(${cx} -112)`} opacity={fill}>
              <rect x={-16} y={-8} width={32} height={14} rx={2} fill={halted ? KC.crimson : '#6CA6CD'} stroke={INK} strokeWidth={3} />
              <line x1={-8} y1={-4} x2={8} y2={-4} stroke={KC.cream} strokeWidth={2} />
            </g>
          );
        })}

        {/* alert tower lamp */}
        <line x1={-140} y1={-98} x2={-140} y2={-170} stroke={INK} strokeWidth={6} />
        <circle cx={-140} cy={-178} r={14} fill={halted ? (blinkBeacon ? KC.crimson : KC.crimsonDeep) : '#46A758'} stroke={INK} strokeWidth={4} />

        {/* cartoon fab technician on right */}
        <g transform="translate(115 0)">
          <path d="M -20 -72 L -22 -12 L -10 -12 L -6 -72 Z" fill={KC.cream2} stroke={INK} strokeWidth={4} />
          <path d="M 20 -72 L 22 -12 L 10 -12 L 6 -72 Z" fill={KC.cream2} stroke={INK} strokeWidth={4} />
          <path d="M -34 -152 Q 0 -160 34 -152 L 28 -70 L -28 -70 Z" fill={KC.cream} stroke={INK} strokeWidth={W} opacity={fill} />
          <CartoonHead f={f} t0={t0} cy={-184} hood worried={halted} talking={!halted} />
          <g transform={`translate(-30 -140) rotate(${halted ? 45 + Math.sin(dt * 0.25) * 10 : Math.sin(dt * 0.18) * 12})`}>
            <path d="M 0 0 L -36 12" stroke={KC.cream} strokeWidth={15} strokeLinecap="round" />
            <circle cx={-38} cy={13} r={8} fill="#6CA6CD" stroke={INK} strokeWidth={3} />
          </g>
        </g>
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} red={halted} />}
    </g>
  );
};

export const cartoonFabCrewEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -16},
  {t: t + 0.3, kind: it?.halted ? 'slam' : 'ping', db: -14, f: 1046.5},
];
