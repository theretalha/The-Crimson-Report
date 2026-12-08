import React from 'react';
import {bob, drawOn, groundShadowProps, overshoot, prog, type CustomProp} from '../kit';
import {INK, KC, KF, SW, Sheet, Bars, Plate} from '../ep008/parts';

// EP 009 paper + plant props: budget ledger, remote link, licence form, chip factory (fab), Dutch chipmaking machine.

// ---------------------------------------------------------------- ep009.budget-ledger
// A ledger page. Row `it.row` writes on with an amount `it.text`; modes: tear (row splits, right half slides off), gap (? in the empty half), stamps (it.stamps[] land), float (hovers).
export const BudgetLedger: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'row';
  const tear = mode === 'tear' || mode === 'gap' ? prog(f, t0 + 24, 18) : 0;
  const hover = mode === 'float' ? bob(f, 10, 80) : bob(f, 3, 90);
  const stamps: string[] = it.stamps ?? [];
  return (
    <g>
      <ellipse {...groundShadowProps(240, 12)} fill={INK} />
      <g transform={`translate(0 ${-230 + hover})`}>
        <Sheet f={f} t0={t0} w={460} h={400} rot={-2}>
          <text x={-200} y={-150} fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={INK} opacity={prog(f, t0 + 8, 8)}>{it.title ?? 'BUDGET · 2027'}</text>
          <line x1={-200} y1={-134} x2={200} y2={-134} stroke={INK} strokeWidth={3} {...drawOn(f, t0 + 10, 10)} />
          <Bars f={f} t0={t0 + 12} x={-200} y={-110} w={240} n={3} gap={24} />
          <g opacity={prog(f, t0 + 16, 8)}>
            <rect x={-210} y={-26} width={420} height={70} fill={KC.crimson} opacity={0.12} />
            <text x={-196} y={18} fontFamily={KF.head} fontWeight={700} fontSize={30} fill={INK}>{it.row ?? 'NVIDIA CHIPS'}</text>
          </g>
          <g transform={`translate(${tear * 260} ${tear * 30}) rotate(${tear * 8})`}>
            <text x={196} y={18} textAnchor="end" fontFamily={KF.head} fontWeight={700} fontSize={34} fill={KC.crimson} opacity={prog(f, t0 + 20, 8)}>{it.text ?? '≥ ¥30 BN'}</text>
          </g>
          {tear > 0 && <path d="M 10 -30 L 22 -8 L 4 10 L 20 30 L 8 48" fill="none" stroke={INK} strokeWidth={4} {...drawOn(f, t0 + 24, 8)} />}
          {mode === 'gap' && <text x={110} y={30} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={90} fill={KC.crimson} opacity={prog(f, t0 + 44, 8)} transform={`scale(${Math.min(1.1, overshoot(f, t0 + 44))})`}>?</text>}
          <Bars f={f} t0={t0 + 22} x={-200} y={80} w={300} n={3} gap={24} />
          {stamps.map((s, i) => {
            const a = t0 + 20 + i * 12, k = Math.min(1.15, overshoot(f, a));
            return (
              <g key={i} transform={`translate(${-80 + (i % 2) * 150} ${-60 + i * 70}) rotate(${-10 + i * 7}) scale(${1.6 - 0.6 * Math.min(1, k)})`} opacity={prog(f, a, 4)}>
                <rect x={-s.length * 9 - 14} y={-26} width={s.length * 18 + 28} height={52} fill="none" stroke={KC.crimson} strokeWidth={5} />
                <text y={11} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={28} letterSpacing={2} fill={KC.crimson}>{s}</text>
              </g>
            );
          })}
        </Sheet>
      </g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 30} size={22} />}
    </g>
  );
};
export const budgetLedgerEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'paper', db: -14},
  {t: t + 0.55, kind: 'marker', db: -18},
  ...(it.mode === 'tear' || it.mode === 'gap' ? [{t: t + 0.8, kind: 'paper', db: -11}] : []),
  ...((it.stamps ?? []) as string[]).map((_, i) => ({t: t + 0.67 + i * 0.4, kind: 'stamp', db: -11})),
];

// ---------------------------------------------------------------- ep009.remote-link
// Laptop (left) -> dotted line over water -> server racks (right). Packets fly; the chips stay inside. modes: legal (stamp), cut (a door slams across).
export const RemoteLink: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const L = -380, R = 380;
  const cut = it.mode === 'cut' ? prog(f, t0 + (it.cutAt ?? 30), 8) : 0;
  const packets = Array.from({length: 5}).map((_, i) => ((f - t0 - 20 + i * 14) % 70) / 70);
  return (
    <g>
      <ellipse {...groundShadowProps(480, 12)} fill={INK} />
      {/* sea */}
      <path d={`M ${L + 120} -6 Q -120 -30 0 -6 T ${R - 140} -6`} fill="none" stroke="#5B7FA6" strokeWidth={6} {...drawOn(f, t0, 16)} />
      {/* laptop */}
      <g transform={`translate(${L} 0)`} opacity={prog(f, t0, 8)}>
        <rect x={-90} y={-150} width={180} height={120} rx={8} fill={KC.black3} stroke={INK} strokeWidth={SW} />
        <rect x={-76} y={-138} width={152} height={96} fill="#2E4A6B" />
        {[0, 1, 2].map((i) => <rect key={i} x={-64} y={-124 + i * 22} width={(80 + i * 20) * prog(f, t0 + 10 + i * 4, 10)} height={8} fill={KC.cream} opacity={0.8} />)}
        <path d="M -110 -30 L 110 -30 L 124 0 L -124 0 Z" fill={KC.cream3} stroke={INK} strokeWidth={SW} />
        <text y={40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={fg}>{it.from ?? 'SHENZHEN'}</text>
      </g>
      {/* racks */}
      <g transform={`translate(${R} 0)`} opacity={prog(f, t0 + 6, 8)}>
        {[-60, 60].map((x, k) => (
          <g key={k} transform={`translate(${x} 0)`}>
            <rect x={-50} y={-260} width={100} height={260} fill={KC.black3} stroke={INK} strokeWidth={SW} />
            {Array.from({length: 7}).map((_, r) => <rect key={r} x={-38} y={-246 + r * 34} width={76} height={22} fill="#333A44" stroke={INK} strokeWidth={2} />)}
            {Array.from({length: 7}).map((_, r) => <circle key={r} cx={28} cy={-235 + r * 34} r={4} fill={(f + r * 7 + k * 3) % 24 < 12 ? '#7CF29A' : '#2D5A3A'} />)}
          </g>
        ))}
        <text y={40} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={22} letterSpacing={3} fill={fg}>{it.to ?? 'DATA CENTER · ABROAD'}</text>
      </g>
      {/* the link */}
      <path d={`M ${L + 100} -120 Q 0 -300 ${R - 120} -150`} fill="none" stroke={KC.crimson} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={(1 - cut * 0.7) * prog(f, t0 + 12, 14)} />
      {cut < 1 && packets.map((p, i) => {
        const x = (L + 100) + (R - 120 - (L + 100)) * p, y = -120 + (-150 + 120) * p - 4 * 180 * p * (1 - p);
        return <rect key={i} x={x - 10} y={y - 8} width={20} height={16} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 26, 6) * (1 - cut)} />;
      })}
      {it.mode === 'legal' && (
        <g transform={`translate(0 -250) rotate(-8) scale(${1.6 - 0.6 * Math.min(1, overshoot(f, t0 + 30))})`} opacity={prog(f, t0 + 30, 4)}>
          <rect x={-90} y={-32} width={180} height={64} fill={KC.cream} stroke="#2F7D4A" strokeWidth={6} />
          <text y={14} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={40} letterSpacing={4} fill="#2F7D4A">LEGAL</text>
        </g>
      )}
      {it.mode === 'cut' && (
        <g transform={`translate(0 ${-420 + 240 * cut})`} opacity={prog(f, t0 + (it.cutAt ?? 30) - 4, 4)}>
          <rect x={-70} y={-10} width={140} height={260} fill="#7A4E2D" stroke={INK} strokeWidth={SW} />
          <rect x={-50} y={10} width={100} height={90} fill="none" stroke={INK} strokeWidth={3} />
          <rect x={-50} y={120} width={100} height={110} fill="none" stroke={INK} strokeWidth={3} />
          <circle cx={42} cy={130} r={7} fill={GOLDISH} stroke={INK} strokeWidth={2} />
        </g>
      )}
      {it.label && <Plate x={0} y={84} text={it.label} f={f} t0={t0 + 30} size={22} />}
    </g>
  );
};
const GOLDISH = '#D9A441';
export const remoteLinkEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 2},
  {t: t + 0.9, kind: 'keys', db: -22, count: 6},
  ...(it.mode === 'legal' ? [{t: t + 1.0, kind: 'stamp', db: -11}] : []),
  ...(it.mode === 'cut' ? [{t: t + (it.cutAt ?? 30) / 30 + 0.27, kind: 'slam', db: -9}] : []),
];

// ---------------------------------------------------------------- ep009.license-form
// An export-licence form. Fields fill one by one (it.fields), a verdict stamps (it.verdict). modes: pile (stack of slips, it.thin -> thins out), multi (form copies drop on N pins).
export const LicenseForm: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  if (it.mode === 'pile') {
    const n = 14, thin = it.thin ? prog(f, t0 + 20, 30) : 0;
    return (
      <g>
        <ellipse {...groundShadowProps(200, 12)} fill={INK} />
        {Array.from({length: n}).map((_, i) => {
          const gone = thin > 0 && i > 1 && i / n > 1 - thin;
          const a = t0 + i * 1.5;
          return <rect key={i} x={-150 + ((i * 37) % 13) - 6} y={-24 - i * 16 - (1 - prog(f, a, 6)) * 60} width={300} height={22} fill={KC.cream} stroke={INK} strokeWidth={3} opacity={prog(f, a, 6) * (gone ? 1 - prog(f, t0 + 20 + (n - i) * 2, 8) : 1)} transform={`rotate(${((i * 53) % 9) - 4})`} />;
        })}
        {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 20} size={24} />}
      </g>
    );
  }
  const fields: string[] = it.fields ?? ['HQ: CHINA', 'COMPUTE > LIMIT'];
  const k = Math.min(1.08, overshoot(f, t0));
  return (
    <g>
      <ellipse {...groundShadowProps(230, 12)} fill={INK} />
      <g transform={`translate(0 ${-250 + bob(f, 3, 90)}) scale(${0.8 + 0.2 * k})`}>
        <Sheet f={f} t0={t0} w={420} h={460} rot={1}>
          <rect x={-210} y={-230} width={420} height={56} fill={KC.crimsonDeep} opacity={prog(f, t0 + 8, 8)} />
          <text y={-192} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={26} letterSpacing={4} fill={KC.cream} opacity={prog(f, t0 + 10, 8)}>{it.title ?? 'EXPORT LICENSE'}</text>
          {fields.map((s, i) => (
            <g key={i} transform={`translate(-180 ${-130 + i * 64})`} opacity={prog(f, t0 + 14 + i * 8, 6)}>
              <rect x={0} y={-6} width={26} height={26} fill="none" stroke={INK} strokeWidth={3} />
              <path d="M 4 8 L 12 16 L 24 -4" fill="none" stroke={KC.crimson} strokeWidth={5} {...drawOn(f, t0 + 18 + i * 8, 6)} />
              <text x={42} y={16} fontFamily={KF.head} fontWeight={700} fontSize={26} fill={INK}>{s}</text>
            </g>
          ))}
          {(it.blank ?? 0) > 0 && Array.from({length: it.blank}).map((_, i) => (
            <g key={i} transform={`translate(-180 ${-130 + (fields.length + i) * 64})`} opacity={prog(f, t0 + 30, 6)}>
              <rect x={0} y={-6} width={26} height={26} fill="none" stroke={INK} strokeWidth={3} />
              <rect x={42} y={2} width={200} height={10} fill={INK} opacity={0.25} />
            </g>
          ))}
          <Bars f={f} t0={t0 + 30} x={-180} y={120} w={300} n={3} gap={22} />
          {it.verdict && (
            <g transform={`translate(30 40) rotate(-12) scale(${1.7 - 0.7 * Math.min(1, overshoot(f, t0 + (it.verdictAt ?? 40)))})`} opacity={prog(f, t0 + (it.verdictAt ?? 40), 4)}>
              <rect x={-it.verdict.length * 11 - 18} y={-34} width={it.verdict.length * 22 + 36} height={68} fill={KC.cream} stroke={KC.crimson} strokeWidth={6} />
              <text y={13} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={36} letterSpacing={2} fill={KC.crimson}>{it.verdict}</text>
            </g>
          )}
        </Sheet>
      </g>
      {it.label && <Plate x={0} y={46} text={it.label} f={f} t0={t0 + 30} size={22} />}
    </g>
  );
};
export const licenseFormEvents: CustomProp['events'] = (t, it) => it.mode === 'pile'
  ? [{t, kind: 'paper', db: -14}, {t: t + 0.4, kind: 'paper', db: -16}, ...(it.thin ? [{t: t + 0.9, kind: 'whoosh', db: -22, v: 3}] : [])]
  : [{t, kind: 'paper', db: -13}, {t: t + 0.6, kind: 'marker', db: -18}, ...(it.verdict ? [{t: t + (it.verdictAt ?? 40) / 30 + 0.1, kind: 'stamp', db: -9}] : [])];

// ---------------------------------------------------------------- ep009.fab
// A chip factory: saw-tooth roof, chimney-less clean building, conveyor of wafers. modes: run (conveyor moves), slow, shutter (roller door rolls down), empty-bay (a dashed empty machine bay), reject (some chips drop into a bin).
export const Fab: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const mode = it.mode ?? 'run';
  const speed = mode === 'slow' ? 0.35 * (1 - 0.7 * prog(f, t0 + 30, 30)) : mode === 'shutter' ? 1 - prog(f, t0 + 20, 20) : 1;
  const shutter = mode === 'shutter' ? prog(f, t0 + 18, 24) : 0;
  const k = Math.min(1.06, overshoot(f, t0));
  const travel = (f - t0) * 2.4 * speed;
  return (
    <g>
      <ellipse {...groundShadowProps(440, 14)} fill={INK} />
      <g transform={`scale(${0.85 + 0.15 * k})`}>
        <path d="M -320 0 L -320 -230 L -240 -290 L -240 -230 L -160 -290 L -160 -230 L -80 -290 L -80 -230 L 0 -290 L 0 -230 L 80 -290 L 80 -230 L 320 -230 L 320 0 Z" fill={KC.cream3} stroke={INK} strokeWidth={SW} strokeLinejoin="round" {...drawOn(f, t0, 22)} />
        <path d="M -320 0 L -320 -230 L 320 -230 L 320 0 Z" fill={KC.cream} opacity={prog(f, t0 + 12, 10)} />
        {[-280, -200, -120, -40].map((x, i) => <rect key={i} x={x} y={-200} width={50} height={40} fill="#7FA7C9" stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 14 + i * 2, 6)} />)}
        <text x={180} y={-184} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={30} letterSpacing={4} fill={INK} opacity={prog(f, t0 + 16, 8)}>{it.text ?? 'FAB'}</text>
        {/* door + conveyor */}
        <rect x={40} y={-140} width={220} height={140} fill={KC.black3} stroke={INK} strokeWidth={SW} opacity={prog(f, t0 + 10, 8)} />
        <rect x={40} y={-140} width={220} height={140 * shutter} fill="#8A96A6" stroke={INK} strokeWidth={3} />
        {shutter > 0 && Array.from({length: Math.floor(shutter * 7)}).map((_, i) => <line key={i} x1={40} x2={260} y1={-140 + i * 20} y2={-140 + i * 20} stroke={INK} strokeWidth={2} />)}
        <rect x={-300} y={-30} width={340} height={14} fill="#555" stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 18, 6)} />
        {Array.from({length: 5}).map((_, i) => {
          const x = -300 + (((travel + i * 70) % 350) + 350) % 350;
          const drop = mode === 'reject' && i % 2 === 1 && x > -40 ? Math.min(1, (x + 40) / 60) : 0;
          return <circle key={i} cx={x} cy={-44 + drop * 60} r={16} fill={drop ? KC.crimson : '#C4CCD6'} stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 20, 6) * (1 - shutter)} />;
        })}
        {mode === 'reject' && (
          <g transform="translate(-10 70)" opacity={prog(f, t0 + 16, 8)}>
            <path d="M -60 -40 L 60 -40 L 46 30 L -46 30 Z" fill={KC.black3} stroke={INK} strokeWidth={4} />
            <text y={4} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={20} letterSpacing={2} fill={KC.crimson}>REJECT</text>
          </g>
        )}
        {mode === 'empty-bay' && (
          <g transform="translate(-180 -110)" opacity={prog(f, t0 + 20, 8)}>
            <rect x={-70} y={-60} width={140} height={120} fill="none" stroke={KC.crimson} strokeWidth={5} strokeDasharray="14 10" />
            <text y={12} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={44} fill={KC.crimson}>?</text>
          </g>
        )}
      </g>
      {it.label && <Plate x={0} y={mode === 'reject' ? 130 : 50} text={it.label} f={f} t0={t0 + 26} size={22} />}
    </g>
  );
};
export const fabEvents: CustomProp['events'] = (t, it) => [
  {t, kind: 'whoosh', db: -22, v: 1},
  {t: t + 0.7, kind: 'tick', db: -19, f: 587.3},
  ...(it.mode === 'shutter' ? [{t: t + 1.4, kind: 'slam', db: -12}] : []),
  ...(it.mode === 'reject' ? [{t: t + 1.2, kind: 'impact', db: -18}] : []),
];

// ---------------------------------------------------------------- ep009.dutch-machine
// A big lithography machine (boxy module, light path, wafer stage) behind a barrier with a BARRED tag.
export const DutchMachine: CustomProp['Comp'] = ({f, t0, fg, it}) => {
  const k = Math.min(1.08, overshoot(f, t0));
  const bar = prog(f, t0 + 30, 10);
  return (
    <g>
      <ellipse {...groundShadowProps(330, 14)} fill={INK} />
      <g transform={`translate(0 ${bob(f, 2, 100)}) scale(${0.8 + 0.2 * k})`}>
        <rect x={-280} y={-300} width={360} height={300} fill="#DADFE6" stroke={INK} strokeWidth={SW} {...drawOn(f, t0, 20)} />
        <rect x={80} y={-220} width={200} height={220} fill="#C4CCD6" stroke={INK} strokeWidth={SW} opacity={prog(f, t0 + 8, 8)} />
        <rect x={-250} y={-270} width={140} height={90} fill="#2E4A6B" stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 12, 8)} />
        <path d="M -40 -270 L -40 -120 L 40 -60" fill="none" stroke="#9D7CF2" strokeWidth={8} strokeLinecap="round" {...drawOn(f, t0 + 16, 14)} />
        <circle cx={40} cy={-60} r={26} fill="#C4CCD6" stroke={INK} strokeWidth={4} opacity={prog(f, t0 + 24, 6)} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={110 + (i % 2) * 80} y={-190 + Math.floor(i / 2) * 80} width={60} height={50} fill="none" stroke={INK} strokeWidth={3} opacity={prog(f, t0 + 14 + i * 2, 6)} />)}
        <text x={-100} y={-24} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={24} letterSpacing={3} fill={INK} opacity={prog(f, t0 + 20, 8)}>{it.text ?? 'CHIPMAKING MACHINE'}</text>
      </g>
      {/* barrier */}
      <g opacity={bar}>
        <rect x={-340} y={-150 - (1 - bar) * 60} width={680} height={36} fill={KC.crimson} stroke={INK} strokeWidth={4} />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={-330 + i * 86} y={-150 - (1 - bar) * 60} width={40} height={36} fill={KC.cream} opacity={0.85} transform={`skewX(-20)`} />)}
        <g transform={`translate(0 -210) rotate(-6) scale(${1.5 - 0.5 * Math.min(1, overshoot(f, t0 + 34))})`} opacity={prog(f, t0 + 34, 4)}>
          <rect x={-150} y={-32} width={300} height={64} fill={KC.cream} stroke={KC.crimson} strokeWidth={6} />
          <text y={13} textAnchor="middle" fontFamily={KF.head} fontWeight={700} fontSize={34} letterSpacing={3} fill={KC.crimson}>{it.verdict ?? 'BARRED: CHINA'}</text>
        </g>
      </g>
      {it.label && <Plate x={0} y={50} text={it.label} f={f} t0={t0 + 24} size={22} />}
    </g>
  );
};
export const dutchMachineEvents: CustomProp['events'] = (t) => [{t, kind: 'whoosh', db: -21, v: 2}, {t: t + 0.6, kind: 'tick', db: -19, f: 698.5}, {t: t + 1.2, kind: 'slam', db: -11}];
