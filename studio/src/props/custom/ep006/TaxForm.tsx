import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// Plain generic form (no real form text). Ground at y=0.
// it: header · mode 'form' (lines string[<=4]) | 'deduct' (item) | 'rates' (rates [n1,n2], labels [a,b]) | 'check' (payTo) | 'slide' · label
const FW = 360, FH = 440;
const typed = (s: string, p: number) => s.slice(0, Math.floor(s.length * Math.min(1, Math.max(0, p))));

const Paper: React.FC<{f: number; a: number; w: number; h: number}> = ({f, a, w, h}) => (
  <g>
    <rect x={-w / 2 + 10} y={-h + 10} width={w} height={h} fill={INK} opacity={0.3} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={KC.cream} opacity={prog(f, a + 3, 8)} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a, 16)} />
  </g>
);

const Form: React.FC<{f: number; a: number; header: string; mode: string; it: Record<string, any>}> = ({f, a, header, mode, it}) => {
  const rows = [0, 1, 2, 3].map((k) => -FH + 112 + k * 62);
  const lines: string[] = (it.lines ?? []).slice(0, 4);
  const item: string = it.item ?? 'BICYCLE · BUSINESS EXPENSE';
  const rates: number[] = it.rates ?? [17, 35], labels: string[] = it.labels ?? ['A', 'B'];
  const mx = Math.max(...rates, 1), base = -70;
  return (
    <g>
      <Paper f={f} a={a} w={FW} h={FH} />
      <rect x={-FW / 2} y={-FH} width={FW} height={58} fill={INK} opacity={prog(f, a + 4, 8)} />
      <text x={-FW / 2 + 20} y={-FH + 40} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={3} fill={KC.cream}>{typed(header, (f - a - 6) / 20)}</text>
      {mode !== 'rates' && rows.map((y, k) => (
        <g key={k}>
          <rect x={-FW / 2 + 20} y={y - 20} width={26} height={22} fill="none" stroke={KC.cream3} strokeWidth={3} opacity={prog(f, a + 10 + k * 3, 6)} />
          <path d={`M-120 ${y} H${FW / 2 - 20}`} stroke={KC.cream3} strokeWidth={3} {...drawOn(f, a + 10 + k * 3, 14)} />
        </g>
      ))}
      {mode === 'form' && lines.map((s, k) => <text key={k} x={-120} y={rows[k] - 6} fontFamily={KF.mono} fontWeight={500} fontSize={19} fill={INK}>{typed(s, (f - a - sec(0.6 + k * 0.7)) / Math.max(8, s.length * 1.6))}</text>)}
      {mode === 'deduct' && (
        <g>
          <rect x={-FW / 2 + 8} y={rows[1] - 32} width={FW - 16} height={42} fill={KC.highlight} opacity={0.45 * prog(f, a + 14, 8)} />
          <text x={-FW / 2 + 20} y={rows[1] - 6} fontFamily={KF.mono} fontWeight={500} fontSize={17} fill={INK}>{typed(item, (f - a - 16) / (item.length * 1.5))}</text>
          <path d={`M${FW / 2 - 52} ${rows[1] - 12} l10 11 l22 -26`} fill="none" stroke={KC.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" {...drawOn(f, a + 16 + item.length * 1.5, 10)} />
        </g>
      )}
      {mode === 'rates' && (
        <g>
          <path d={`M${-FW / 2 + 24} ${base} H${FW / 2 - 24}`} stroke={INK} strokeWidth={W} {...drawOn(f, a + 8, 12)} />
          {rates.slice(0, 2).map((r, i) => {
            const x = i ? 80 : -80, h = (r / mx) * 240 * prog(f, a + 12 + i * 10, 24), c = i ? KC.crimson : INK;
            return (
              <g key={i}>
                <rect x={x - 38 + 6} y={base - h + 6} width={76} height={h} fill={INK} opacity={0.2} />
                <rect x={x - 38} y={base - h} width={76} height={h} fill={c} stroke={INK} strokeWidth={W} />
                <text x={x} y={base - h - 12} textAnchor="middle" fontFamily={KF.display} fontSize={44} fill={INK} opacity={prog(f, a + 30 + i * 10, 6)}>{`${r}%`}</text>
                <text x={x} y={base + 28} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={INK}>{labels[i] ?? ''}</text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

const Check: React.FC<{f: number; a: number; it: Record<string, any>}> = ({f, a, it}) => {
  const W2 = 460, H2 = 200, to: string = it.payTo ?? 'PAYEE', w0 = a + sec(0.9), np = Math.min(1, Math.max(0, (f - w0) / (to.length * 2.2)));
  const tipX = -118 + to.length * 15 * np;
  return (
    <g>
      <Paper f={f} a={a} w={W2} h={H2} />
      <rect x={-W2 / 2} y={-H2} width={W2} height={10} fill={KC.crimson} opacity={prog(f, a + 6, 6)} />
      <g opacity={prog(f, a + 8, 8)} fontFamily={KF.head} fontWeight={600} fill={INK}>
        <text x={-W2 / 2 + 18} y={-H2 + 44} fontSize={14} letterSpacing={2}>PERSONAL CHECK</text>
        <text x={-W2 / 2 + 18} y={-H2 + 90} fontSize={11} letterSpacing={1}>PAY TO THE ORDER OF</text>
        <text x={126} y={-H2 + 98} fontSize={22}>$</text>
      </g>
      <path d={`M-120 ${-H2 + 100} H112 M${-W2 / 2 + 18} -34 H-40 M60 -34 H${W2 / 2 - 20}`} stroke={INK} strokeWidth={3} {...drawOn(f, a + 8, 16)} />
      <rect x={146} y={-H2 + 74} width={70} height={34} fill="none" stroke={INK} strokeWidth={4} opacity={prog(f, a + 8, 8)} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={-W2 / 2 + 18 + k * 18} y={-18} width={k % 3 ? 6 : 11} height={10} fill={KC.cream3} />)}
      <text x={-118} y={-H2 + 94} fontFamily={KF.hand} fontSize={30} fill={KC.crimsonDeep}>{typed(to, np)}</text>
      {np > 0 && np < 1 && (
        <g transform={`translate(${tipX} ${-H2 + 98}) rotate(35)`}>
          <rect x={-5} y={-62} width={10} height={54} fill={KC.crimson} stroke={INK} strokeWidth={3} />
          <path d="M-5 -8 L0 6 L5 -8 Z" fill={INK} />
        </g>
      )}
    </g>
  );
};

export const TaxForm: CustomProp['Comp'] = ({f, t0, it}) => {
  const mode: string = it.mode ?? 'form';
  const header: string = it.header ?? 'TAX RETURN';
  const pop = Math.min(1.1, overshoot(f, t0));
  let tr = `translate(0 ${bob(f, 3, 70)}) scale(${pop})`, o = prog(f, t0, 4);
  if (mode === 'slide') { tr = `translate(${620 * (1 - Math.min(1.15, overshoot(f, t0)))} ${bob(f, 2, 80)})`; o = prog(f, t0, 3); }
  if (mode === 'check') {
    const p = prog(f, t0, 24);
    tr = `translate(0 ${-380 * (1 - p)}) rotate(${Math.sin(f / 3.5) * 14 * (1 - p)} 0 -100)`;
  }
  return (
    <g>
      <ellipse {...groundShadowProps(mode === 'check' ? 240 : 190, 12)} fill={INK} />
      <g transform={tr} opacity={o}>{mode === 'check' ? <Check f={f} a={t0} it={it} /> : <Form f={f} a={t0} header={header} mode={mode} it={it} />}</g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const taxFormEvents: CustomProp['events'] = (t, it) => {
  const m = it?.mode ?? 'form';
  if (m === 'deduct') return [{t, kind: 'paper', db: -19}, {t: t + 0.5, kind: 'keys', db: -22}, {t: t + 1.4, kind: 'ping', db: -20, f: 1175}];
  if (m === 'rates') return [{t: t + 0.4, kind: 'tick', db: -21}, {t: t + 0.7, kind: 'tick', db: -21, f: 1175}, {t: t + 1.2, kind: 'ping', db: -20, f: 988}];
  if (m === 'check') return [{t, kind: 'paper', db: -18}, {t, kind: 'whoosh', db: -22}, {t: t + 0.9, kind: 'marker', db: -22}];
  if (m === 'slide') return [{t, kind: 'whoosh', db: -20}, {t: t + 0.4, kind: 'paper', db: -19}];
  return [{t, kind: 'paper', db: -19}, {t: t + 0.3, kind: 'keys', db: -22}, {t: t + 0.9, kind: 'keys', db: -23}];
};
