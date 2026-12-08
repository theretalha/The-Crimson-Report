import React from 'react';
import {Easing} from 'remotion';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Tender offer. 'mail': envelope slides into a curbside mailbox, flag flips up.
// 'reveal': letter unfolds (redacted), crimson highlighter on the offer; handshake card with the promise; a crimson ≠ between.
// it: mode 'mail' | 'reveal' · offer ('$11 3/8') · promise ('$11.50') · label · stamp · stampAt
const Mail: React.FC<{f: number; t0: number}> = ({f, t0}) => {
  const fill = prog(f, t0 + 8, 10);
  const slide = prog(f, t0 + sec(0.3), sec(0.45), Easing.inOut(Easing.cubic));
  const flagA = t0 + sec(1.0);
  const flag = 90 * (1 - Math.min(1.12, overshoot(f, flagA)));
  return (
    <g>
      <ellipse {...groundShadowProps(150, 12)} fill={INK} transform="translate(130 0)" />
      {/* envelope (drawn first so the box body hides it as it goes in) */}
      {slide < 1 && (
        <g transform={`translate(${-260 + slide * 330} ${-262 + bob(f, 3, 40)})`}>
          <rect x={-70} y={-24} width={140} height={48} fill={KC.cream} stroke={INK} strokeWidth={4} />
          <path d="M-70 -24 L0 8 L70 -24" fill="none" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <rect x={120} y={-200} width={20} height={200} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={fill} />
      <path d="M70 -210 L70 -280 A105 40 0 0 1 280 -280 L280 -210 Z" transform="translate(8 8)" fill={INK} opacity={0.3} />
      <path d="M70 -210 L70 -280 A105 40 0 0 1 280 -280 L280 -210 Z" fill={KC.cream2} opacity={fill} />
      <path d="M70 -210 L70 -280 A105 40 0 0 1 280 -280 L280 -210 Z" fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 18)} />
      <path d="M84 -212 L84 -296" fill="none" stroke={INK} strokeWidth={3} opacity={fill} />
      <g transform={`rotate(${flag} 270 -250)`} opacity={fill}>
        <rect x={264} y={-330} width={12} height={84} fill={INK} />
        <rect x={276} y={-330} width={40} height={28} fill={KC.crimson} stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
};

const Reveal: React.FC<{f: number; t0: number; offer: string; promise: string}> = ({f, t0, offer, promise}) => {
  const unfold = prog(f, t0, sec(0.5), Easing.out(Easing.cubic));
  const sweep = prog(f, t0 + sec(0.8), 14, Easing.inOut(Easing.quad));
  const card = Math.min(1.1, overshoot(f, t0 + sec(0.4)));
  const neq = Math.min(1.15, overshoot(f, t0 + sec(1.4)));
  const bars = [0, 1, 2, 4, 5, 6, 7];
  const y = bob(f, 3, 70);
  return (
    <g transform={`translate(0 ${y})`}>
      <ellipse {...groundShadowProps(270, 12)} fill={INK} />
      <g transform={`translate(-140 -20) scale(1 ${0.33 + 0.67 * unfold}) translate(140 20)`}>
        <rect x={-272} y={-372} width={260} height={340} fill={INK} opacity={0.28} />
        <rect x={-280} y={-380} width={260} height={340} fill={KC.cream} />
        <rect x={-280} y={-380} width={260} height={340} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, t0, 16)} />
        <line x1={-280} y1={-267} x2={-20} y2={-267} stroke={KC.cream3} strokeWidth={3} />
        <line x1={-280} y1={-153} x2={-20} y2={-153} stroke={KC.cream3} strokeWidth={3} />
        {bars.map((i, k) => <rect key={i} x={-258} y={-350 + i * 36} width={(200 - (i % 3) * 30) * prog(f, t0 + 8 + k * 2, 8)} height={18} fill={INK} />)}
        <rect x={-262} y={-350 + 3 * 36 - 8} width={150 * sweep} height={34} fill={KC.crimson} opacity={0.5} />
        <text x={-254} y={-350 + 3 * 36 + 17} fontFamily={KF.mono} fontWeight={500} fontSize={26} fill={INK}>{offer}</text>
      </g>
      <g transform={`translate(195 -40) scale(${card})`} opacity={prog(f, t0 + sec(0.4), 4)}>
        <rect x={-82} y={-222} width={170} height={210} fill={INK} opacity={0.28} />
        <rect x={-90} y={-230} width={170} height={210} fill={KC.cream2} stroke={INK} strokeWidth={W} />
        <path d="M-70 -120 L-30 -140 L-5 -125 L20 -140 L60 -120" fill="none" stroke={INK} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" {...drawOn(f, t0 + sec(0.5), 14)} />
        <path d="M-30 -140 L-10 -150 L15 -140 M-5 -125 L5 -118 M5 -130 L15 -122" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" {...drawOn(f, t0 + sec(0.6), 10)} />
        <text x={-5} y={-50} textAnchor="middle" fontFamily={KF.display} fontSize={44} fill={KC.crimson}>{promise}</text>
      </g>
      {f >= t0 + sec(1.4) && (
        <g transform={`translate(52 -190) scale(${neq})`}>
          <path d="M-26 -12 L26 -12 M-26 12 L26 12 M14 -32 L-14 32" stroke={KC.crimson} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const TenderLetter: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  return (
    <g>
      <g transform={`scale(${pop})`} opacity={prog(f, t0, 4)}>
        {it.mode === 'reveal'
          ? <Reveal f={f} t0={t0} offer={it.offer ?? '$11 3/8'} promise={it.promise ?? '$11.50'} />
          : <g transform="translate(-40 0)"><Mail f={f} t0={t0} /></g>}
      </g>
      {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={-120} y={-200} size={34} />}
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 14, 8)} />}
    </g>
  );
};

export const tenderLetterEvents: CustomProp['events'] = (t, it) => {
  const st = it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -12}] : [];
  if (it?.mode === 'reveal') return [{t, kind: 'paper', db: -18}, {t: t + 0.8, kind: 'marker', db: -19}, {t: t + 1.4, kind: 'impact', db: -16}, ...st];
  return [{t, kind: 'paper', db: -20}, {t: t + 0.35, kind: 'whoosh', db: -22}, {t: t + 0.75, kind: 'slam', db: -16}, {t: t + 1.0, kind: 'tick', db: -18, f: 1175}];
};
