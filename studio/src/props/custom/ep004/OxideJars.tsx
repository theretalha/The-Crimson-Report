import React from 'react';
import {C as KC, F as KF} from '../../../kit/theme';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, Label, W, sec} from './parts';

// A shelf of labelled jars of single-metal oxide powder (Nd, Pr, Dy, Tb ...). Jars pop on one by one; price tags can swing on.
// it: jars ['Nd','Pr','Dy','Tb'] · tags (string[] price tags, one per jar, '' = none) · tagAt (s) · empty (jars fade to outlines at emptyAt s) · lift (index raised) · label · stepS (s between jars)
const POWDER: Record<string, string> = {Nd: KC.cream3, Pr: KC.ash, Dy: KC.crimson, Tb: KC.crimsonDeep};

export const OxideJars: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const jars: string[] = it.jars ?? ['Nd', 'Pr', 'Dy', 'Tb'];
  const gap = 104, x0 = -((jars.length - 1) * gap) / 2;
  const step = sec(it.stepS ?? 0.15);
  const emptyP = it.empty ? prog(f, t0 + sec(it.emptyAt ?? 1.2), 18) : 0;
  const w = jars.length * gap + 40;
  return (
    <g>
      <ellipse {...groundShadowProps(w / 2, 10)} fill={INK} />
      {/* shelf plank */}
      <rect x={-w / 2 + 8} y={-4} width={w} height={22} fill={INK} opacity={0.3} />
      <path d={`M ${-w / 2} -12 L ${w / 2} -12 L ${w / 2} 8 L ${-w / 2} 8 Z`} fill={KC.black3} stroke={INK} strokeWidth={W} />
      <path d={`M ${-w / 2} -12 L ${w / 2} -12`} stroke={fg} strokeWidth={4} {...drawOn(f, t0, 14)} />
      {jars.map((j, i) => {
        const a = t0 + 4 + i * step;
        const p = Math.min(1.12, overshoot(f, a));
        const lift = it.lift === i ? prog(f, t0 + sec(it.liftAt ?? 0.8), 14) * -70 : 0;
        const eP = it.emptyFrom === undefined || i >= it.emptyFrom ? emptyP : 0;
        const level = (1 - eP) * (0.62 + 0.04 * Math.sin((f + i * 13) / 30));
        const tag = it.tags?.[i];
        const ta = t0 + sec(it.tagAt ?? 0.9) + i * 4;
        const swing = Math.sin((f - ta) / 5) * 18 * Math.exp(-Math.max(0, f - ta) / 26);
        return (
          <g key={i} transform={`translate(${x0 + i * gap} ${-12 + lift + bob(f, 1.5, 70, i * 9)}) scale(${Math.max(0, p)})`} opacity={prog(f, a, 4)}>
            <rect x={-34 + 6} y={-110 + 6} width={68} height={104} rx={8} fill={INK} opacity={0.25 * (1 - eP)} />
            <rect x={-34} y={-104 + (1 - level) * 90} width={68} height={level * 90 + 4} fill={POWDER[j] ?? KC.cream3} opacity={1 - eP} />
            <rect x={-34} y={-110} width={68} height={110} rx={8} fill="none" stroke={eP > 0.5 ? KC.cream3 : INK} strokeWidth={W} strokeDasharray={eP > 0.5 ? '8 7' : undefined} />
            <rect x={-38} y={-128} width={76} height={20} fill={KC.black3} stroke={INK} strokeWidth={4} opacity={1 - eP * 0.7} />
            <rect x={-26} y={-74} width={52} height={34} fill={KC.cream} stroke={INK} strokeWidth={3} />
            <text y={-48} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} fill={INK}>{j}</text>
            {tag && (
              <g transform={`translate(30 -124) rotate(${swing + 12})`} opacity={prog(f, ta, 4)}>
                <line x1={0} y1={0} x2={18} y2={26} stroke={fg} strokeWidth={2} />
                <path d="M 6 26 L 30 26 L 52 40 L 30 54 L 6 54 Z" transform="translate(-8 0)" fill={KC.cream} stroke={INK} strokeWidth={3} />
                <text x={20} y={46} textAnchor="middle" fontFamily={KF.mono} fontWeight={700} fontSize={13} fill={KC.crimson}>{tag}</text>
              </g>
            )}
          </g>
        );
      })}
      {it.label && <Label text={it.label} y={46} o={prog(f, t0 + 10 + jars.length * step, 8)} />}
    </g>
  );
};

export const jarEvents: CustomProp['events'] = (t, it) => {
  const n = (it?.jars ?? [1, 2, 3, 4]).length, step = it?.stepS ?? 0.15;
  const ev: any[] = [{t, kind: 'paper', db: -20}];
  for (let i = 0; i < Math.min(n, 8); i++) ev.push({t: t + 0.14 + i * step, kind: 'tick', db: -20, f: 880 * Math.pow(1.122, i)});
  if (it?.tags) ev.push({t: t + (it.tagAt ?? 0.9), kind: 'paper', db: -18});
  if (it?.empty) ev.push({t: t + (it.emptyAt ?? 1.2), kind: 'slam', db: -16});
  return ev;
};
