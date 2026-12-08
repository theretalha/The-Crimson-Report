import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, StampPrint, W, sec} from './parts';

// Engraved share certificate: guilloche border draws on, ornate header, round seal. Ground at y=0.
// it: text (company) · shares · price · n (fan of n) · mode 'stack' (+ n, value) · stamp/stampAt · label
const CW = 400, CH = 250;

/** one continuous wavy (guilloche) path around a w x h rect centred on 0,0 */
const guil = (w: number, h: number, amp: number, ph: number) => {
  const P = 2 * (w + h), N = 160;
  let d = '';
  for (let i = 0; i <= N; i++) {
    let s = (i / N) * P, x = 0, y = 0, nx = 0, ny = 0;
    if (s < w) { x = -w / 2 + s; y = -h / 2; ny = 1; }
    else if ((s -= w) < h) { x = w / 2; y = -h / 2 + s; nx = -1; }
    else if ((s -= h) < w) { x = w / 2 - s; y = h / 2; ny = -1; }
    else { s -= w; x = -w / 2; y = h / 2 - s; nx = 1; }
    const o = (1 + Math.sin((i / N) * Math.PI * 2 * 30 + ph)) * amp;
    d += `${i ? 'L' : 'M'}${(x + nx * o).toFixed(1)} ${(y + ny * o).toFixed(1)}`;
  }
  return d;
};
const G1 = guil(CW - 26, CH - 26, 4, 0), G2 = guil(CW - 26, CH - 26, 4, Math.PI);

const Cert: React.FC<{f: number; a: number; it: Record<string, any>}> = ({f, a, it}) => {
  const text: string = it.text ?? 'BERKSHIRE HATHAWAY INC.';
  const tsize = Math.min(26, (CW - 70) / (text.length * 0.6));
  const seal = Math.min(1.1, overshoot(f, a + 14));
  return (
    <g>
      <rect x={-CW / 2 + 10} y={-CH / 2 + 10} width={CW} height={CH} fill={INK} opacity={0.3} />
      <rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} fill={KC.cream} opacity={prog(f, a + 3, 8)} />
      <path d={G1} fill="none" stroke={KC.crimson} strokeWidth={2.5} {...drawOn(f, a + 3, 26)} />
      <path d={G2} fill="none" stroke={KC.crimsonDeep} strokeWidth={2} {...drawOn(f, a + 7, 26)} />
      <rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} fill="none" stroke={INK} strokeWidth={W} {...drawOn(f, a, 16)} />
      <g opacity={prog(f, a + 10, 8)}>
        <text y={-CH / 2 + 46} textAnchor="middle" fontFamily={KF.serif} fontWeight={600} fontSize={14} letterSpacing={5} fill={INK}>CERTIFICATE OF STOCK</text>
        <text y={-CH / 2 + 84} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={tsize} letterSpacing={1} fill={INK}>{text}</text>
        <path d={`M-120 ${-CH / 2 + 98} H-14 M14 ${-CH / 2 + 98} H120`} stroke={INK} strokeWidth={2.5} />
        <path d={`M0 ${-CH / 2 + 92} l6 6 l-6 6 l-6 -6 Z`} fill={KC.crimson} />
        {it.shares && <text x={-30} y={22} textAnchor="middle" fontFamily={KF.display} fontSize={46} letterSpacing={2} fill={INK}>{it.shares}</text>}
        {it.price && <text x={-30} y={60} textAnchor="middle" fontFamily={KF.mono} fontWeight={500} fontSize={20} fill={KC.crimsonDeep}>{`AT ${it.price}`}</text>}
        <line x1={-150} y1={CH / 2 - 34} x2={40} y2={CH / 2 - 34} stroke={INK} strokeWidth={2} />
      </g>
      <g transform={`translate(${CW / 2 - 62} ${CH / 2 - 62}) scale(${seal})`}>
        <circle r={38} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        <circle r={27} fill="none" stroke={KC.cream} strokeWidth={2.5} />
        {Array.from({length: 12}, (_, k) => {
          const an = (k / 12) * Math.PI * 2;
          return <line key={k} x1={Math.cos(an) * 30} y1={Math.sin(an) * 30} x2={Math.cos(an) * 36} y2={Math.sin(an) * 36} stroke={KC.cream} strokeWidth={2} />;
        })}
        <text y={7} textAnchor="middle" fontFamily={KF.stamp} fontSize={18} fill={KC.cream}>SEAL</text>
      </g>
    </g>
  );
};

export const StockCertificate: CustomProp['Comp'] = ({f, t0, it}) => {
  const pop = Math.min(1.1, overshoot(f, t0));
  const y = bob(f, 3, 70);
  const stack = it.mode === 'stack';
  const n = Math.max(1, stack ? it.n ?? 12 : Math.min(7, it.n ?? 1));
  let body: React.ReactNode, topY = -CH / 2 - 20;
  if (stack) {
    const count = 1 + Math.floor((n - 1) * prog(f, t0 + 8, 45));
    const shown = Math.min(count, 60), step = Math.min(7, 150 / n);
    topY = -shown * step - CH * 0.4 - 6;
    body = (
      <g>
        {Array.from({length: shown}, (_, i) => (
          <rect key={i} x={-CW * 0.4 + ((i * 37) % 9) - 4} y={-(i + 1) * step - 2} width={CW * 0.8} height={step + 1} fill={i % 2 ? KC.cream2 : KC.cream3} stroke={INK} strokeWidth={2.5} />
        ))}
        <g transform={`translate(0 ${topY}) scale(0.8)`}><Cert f={f} a={t0} it={it} /></g>
        {it.value && <Label text={it.value} y={topY - CH * 0.4 - 44} red size={34} o={prog(f, t0 + 18, 8)} />}
      </g>
    );
  } else {
    const spread = prog(f, t0 + 6, 20);
    const sc = n > 1 ? 0.85 : 1;
    body = Array.from({length: n}, (_, i) => {
      const k = i - (n - 1) / 2;
      return (
        <g key={i} transform={`translate(${k * 70 * spread} -20) rotate(${k * 9 * spread}) scale(${sc}) translate(0 ${-CH / 2})`}>
          <Cert f={f} a={t0 + i * 4} it={it} />
        </g>
      );
    });
  }
  return (
    <g>
      <ellipse {...groundShadowProps(stack ? 190 : 220, 12)} fill={INK} />
      <g transform={`translate(0 ${y}) scale(${pop})`} opacity={prog(f, t0, 4)}>
        {body}
        {it.stamp && <StampPrint f={f} land={t0 + sec(it.stampAt ?? 1.0)} text={it.stamp} x={0} y={topY} size={40} />}
      </g>
      {it.label && <Label text={it.label} y={36} o={prog(f, t0 + 12, 8)} />}
    </g>
  );
};

export const stockCertificateEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -18},
  ...(it?.mode === 'stack'
    ? [{t: t + 0.45, kind: 'tick', db: -20, f: 880}, {t: t + 1.2, kind: 'tick', db: -21, f: 1175}]
    : (it?.n ?? 1) > 1 ? [{t: t + 0.25, kind: 'whoosh', db: -20}] : [{t: t + 0.5, kind: 'ping', db: -22, f: 1046}]),
  ...(it?.stamp ? [{t: t + (it.stampAt ?? 1.0), kind: 'stamp', db: -10}] : []),
];
