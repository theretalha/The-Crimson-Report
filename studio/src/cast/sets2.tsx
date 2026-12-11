import React from 'react';
import {INK} from './Person';
import {F} from '../kit/theme';
import {Skyline, WallClock, LampLight, DeskLamp} from './sets';

// More reusable sets for acted scenes (DIRECTOR-NOTES 76). Same contract as OfficeNight: 1920 x 1080 world, children are drawn
// behind the furniture front (people sit or stand there), `front` on top. Every object that can hold writing carries a few
// readable words (76 I); a scene passes its own words through `t` so they match the narration. Numbers only from fact-check.md.

type SetProps = {f: number; children?: React.ReactNode; front?: React.ReactNode; t?: Record<string, string>};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const tx = (t: Record<string, string> | undefined, k: string, d: string) => (t && t[k] !== undefined ? t[k] : d);

export const Label: React.FC<{x: number; y: number; w: number; h: number; text: string; bg?: string; fg?: string; font?: string; size?: number; rot?: number}> =
  ({x, y, w, h, text, bg = '#F4F1EA', fg = INK, font = F.head, size = 28, rot = 0}) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={bg} stroke={INK} strokeWidth={4} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={font} fontSize={size} fill={fg} letterSpacing={1}>{text}</text>
    </g>
  );

const Floor: React.FC<{y: number; c: string; c2: string}> = ({y, c, c2}) => (
  <g><rect x={-20} y={y} width={1960} height={1100 - y} fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={i * 180 - 200} y1={y} x2={i * 260 - 700} y2={1080} stroke={c2} strokeWidth={4} />)}</g>
);

// ---------- 1. Boardroom: long table, a wall screen with a chart, name plates, folders ----------
export const Boardroom: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#1F2A3A" />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 300} y={0} width={14} height={700} fill="#18212F" />)}
    <g transform="translate(560 90)">
      <rect x={0} y={0} width={800} height={430} rx={14} fill="#0F1520" stroke={INK} strokeWidth={10} />
      <text x={40} y={70} fontFamily={F.head} fontSize={40} fill="#E8E4DA">{tx(t, 'screen', 'QUARTERLY REVIEW')}</text>
      {[0.45, 0.62, 0.55, 0.8, 0.38].map((h, i) => <rect key={i} x={70 + i * 140} y={390 - h * 280} width={90} height={h * 280 * Math.min(1, Math.max(0, (f - i * 4) / 20))} fill={i === 4 ? '#C4151C' : '#4A90C2'} stroke={INK} strokeWidth={4} />)}
      <line x1={50} y1={392} x2={760} y2={392} stroke="#E8E4DA" strokeWidth={4} />
    </g>
    <WallClock x={1640} y={200} r={70} f={f} spin={0.02} />
    <Label x={260} y={210} w={300} h={70} text={tx(t, 'sign', 'BOARD ROOM')} bg="#2B3647" fg="#E8E4DA" size={34} />
    {children}
    <path d="M 40 740 L 1880 740 L 1920 800 L 0 800 Z" fill="#5A3E28" stroke={INK} strokeWidth={6} />
    <rect x={0} y={800} width={1920} height={300} fill="#3D2A1B" stroke={INK} strokeWidth={6} />
    {[['CEO', 520], ['CFO', 960], ['BOARD', 1400]].map(([d, x], i) => <Label key={i} x={+x} y={720} w={170} h={50} text={tx(t, `plate${i}`, d as string)} bg="#E8D9B8" size={28} />)}
    {[330, 760, 1180, 1620].map((x, i) => <g key={x} transform={`translate(${x} 738)`}><rect x={-26} y={-60} width={52} height={60} fill="#BFE3F2" opacity={0.6} stroke={INK} strokeWidth={4} /></g>)}
    <g transform="translate(1180 730) rotate(-4)"><rect x={-90} y={-14} width={180} height={18} fill="#C4151C" stroke={INK} strokeWidth={4} /><text x={0} y={0} textAnchor="middle" fontFamily={F.mono} fontSize={14} fill="#F4F1EA">{tx(t, 'folder', 'Q3 REPORT')}</text></g>
    {front}
  </g>
);

// ---------- 2. Restaurant: candle-lit table by a window, menu, bill ----------
export const Restaurant: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#2A1C24" />
    <g transform="translate(1180 90)"><rect x={-14} y={-14} width={628} height={488} fill="#120C10" stroke={INK} strokeWidth={8} /><svg width={600} height={460}><Skyline w={600} h={460} f={f} /></svg></g>
    {Array.from({length: 6}).map((_, i) => <g key={i} transform={`translate(${160 + i * 170} 110)`}><line x1={0} y1={-110} x2={0} y2={-10} stroke="#111" strokeWidth={3} /><circle cx={0} cy={0} r={14} fill="#FFD890" opacity={0.85 + 0.15 * Math.sin((f + i * 9) / 7)} /></g>)}
    <Label x={420} y={330} w={340} h={90} text={tx(t, 'sign', 'DINNER · 8 PM')} bg="#3A2530" fg="#F2D03B" font={F.hand} size={44} rot={-3} />
    {children}
    <ellipse cx={960} cy={770} rx={760} ry={60} fill="#E9E1D2" stroke={INK} strokeWidth={6} />
    <rect x={200} y={770} width={1520} height={330} fill="#7A1F2B" stroke={INK} strokeWidth={6} />
    {[640, 1280].map((x) => <g key={x}><ellipse cx={x} cy={765} rx={110} ry={22} fill="#fff" stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={762} rx={60} ry={11} fill="#C98E62" /></g>)}
    <g transform="translate(960 760)">
      <rect x={-14} y={-90} width={28} height={90} fill="#F4F1EA" stroke={INK} strokeWidth={4} />
      <path d={`M 0 -112 Q ${8 + Math.sin(f / 4) * 3} -98 0 -90 Q -8 -98 0 -112 Z`} fill="#FFC64A" stroke={INK} strokeWidth={3} />
    </g>
    <LampLight x={960} y={-60} to={[960, 770]} w={900} on={0.7} />
    <g transform="translate(1520 740) rotate(8)"><rect x={-60} y={-80} width={120} height={160} fill="#F4F1EA" stroke={INK} strokeWidth={4} /><text x={0} y={-40} textAnchor="middle" fontFamily={F.mono} fontSize={22} fill={INK}>{tx(t, 'bill', 'BILL')}</text><text x={0} y={30} textAnchor="middle" fontFamily={F.mono} fontSize={18} fill="#C4151C">{tx(t, 'billTotal', 'TOTAL')}</text></g>
    <g transform="translate(400 745) rotate(-6)"><rect x={-70} y={-50} width={140} height={100} fill="#2B1B10" stroke={INK} strokeWidth={4} /><text x={0} y={8} textAnchor="middle" fontFamily={F.hand} fontSize={30} fill="#F2D03B">{tx(t, 'menu', 'MENU')}</text></g>
    {front}
  </g>
);

// ---------- 3. Server room: racks with blinking lights, rack labels, a status monitor ----------
export const ServerRoom: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#101826" />
    {Array.from({length: 6}).map((_, r) => (
      <g key={r} transform={`translate(${70 + r * 310} 140)`}>
        <rect x={0} y={0} width={250} height={650} fill="#1C2433" stroke={INK} strokeWidth={6} />
        {Array.from({length: 13}).map((_, k) => (
          <g key={k}><rect x={16} y={20 + k * 48} width={218} height={38} fill="#252F42" stroke={INK} strokeWidth={3} />
            {Array.from({length: 6}).map((_, l) => <circle key={l} cx={34 + l * 16} cy={39 + k * 48} r={4} fill={rnd(r * 100 + k * 7 + l + Math.floor(f / 6)) > 0.4 ? (l % 3 ? '#5FE38E' : '#F2C230') : '#24402E'} />)}
            <rect x={150} y={30 + k * 48} width={70} height={16} fill="#121826" /></g>
        ))}
        <Label x={125} y={-30} w={200} h={44} text={tx(t, `rack${r}`, `RACK A-0${r + 1}`)} bg="#2B3647" fg="#E8E4DA" size={24} />
      </g>
    ))}
    <Label x={960} y={48} w={600} h={50} text={tx(t, 'sign', 'GPU CLUSTER · AUTHORIZED ONLY')} bg="#F2C230" size={26} />
    {children}
    <Floor y={790} c="#1A2130" c2="#232C3E" />
    <g transform="translate(1500 760)">
      <rect x={-20} y={0} width={40} height={60} fill="#2B2B30" stroke={INK} strokeWidth={4} />
      <rect x={-190} y={-230} width={380} height={230} rx={10} fill="#0E1712" stroke={INK} strokeWidth={8} />
      <text x={-160} y={-180} fontFamily={F.mono} fontSize={26} fill="#8FE3B1">{tx(t, 'monitor', 'TRAINING RUN')}</text>
      <rect x={-160} y={-140} width={320} height={26} fill="#1E3A2A" stroke="#8FE3B1" strokeWidth={2} />
      <rect x={-160} y={-140} width={320 * (0.2 + 0.6 * ((f % 150) / 150))} height={26} fill="#5FE38E" />
      <text x={-160} y={-70} fontFamily={F.mono} fontSize={22} fill="#E8E4DA">{tx(t, 'monitor2', 'loss: falling')}</text>
    </g>
    {front}
  </g>
);

// ---------- 4. Warehouse: shelves of labelled boxes, a pallet, a manifest clipboard, a dock sign ----------
export const Warehouse: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#2A2A2E" />
    {Array.from({length: 10}).map((_, i) => <line key={i} x1={i * 220} y1={0} x2={i * 220} y2={160} stroke="#1E1E22" strokeWidth={10} />)}
    <rect x={0} y={150} width={1920} height={16} fill="#1E1E22" />
    {[0, 1].map((s) => (
      <g key={s} transform={`translate(${80 + s * 1180} 230)`}>
        {[0, 1, 2].map((r) => <rect key={r} x={0} y={170 + r * 180} width={640} height={16} fill="#E07A1F" stroke={INK} strokeWidth={4} />)}
        <rect x={0} y={0} width={18} height={560} fill="#2F5D8C" stroke={INK} strokeWidth={4} /><rect x={622} y={0} width={18} height={560} fill="#2F5D8C" stroke={INK} strokeWidth={4} />
        {Array.from({length: 12}).map((_, k) => {
          const r = Math.floor(k / 4), c = k % 4;
          return <g key={k} transform={`translate(${40 + c * 148} ${170 + r * 180})`}><rect x={0} y={-120} width={130} height={120} fill="#C49A6C" stroke={INK} strokeWidth={4} /><line x1={65} y1={-120} x2={65} y2={-80} stroke="#8E6B45" strokeWidth={6} />
            <text x={65} y={-30} textAnchor="middle" fontFamily={F.stamp} fontSize={20} fill="#7A0C10">{tx(t, `box${(k + s) % 3}`, ['FRAGILE', 'THIS SIDE UP', 'ELECTRONICS'][(k + s) % 3])}</text></g>;
        })}
      </g>
    ))}
    <Label x={960} y={260} w={300} h={80} text={tx(t, 'sign', 'DOCK 3')} bg="#F2C230" size={46} />
    {children}
    <Floor y={800} c="#3A3A40" c2="#45454C" />
    <g transform="translate(960 800)">
      <rect x={-300} y={-30} width={600} height={30} fill="#A57A4A" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-190 + i * 190} -30)`}><rect x={-85} y={-150} width={170} height={150} fill="#C49A6C" stroke={INK} strokeWidth={5} />
        <Label x={0} y={-80} w={140} h={40} text={tx(t, `crate${i}`, 'GPU x 8')} size={22} /></g>)}
    </g>
    <g transform="translate(1600 700) rotate(6)"><rect x={-80} y={-110} width={160} height={220} rx={8} fill="#8E6B45" stroke={INK} strokeWidth={5} /><rect x={-66} y={-90} width={132} height={186} fill="#F4F1EA" stroke={INK} strokeWidth={3} />
      <text x={0} y={-60} textAnchor="middle" fontFamily={F.mono} fontSize={20} fill={INK}>{tx(t, 'manifest', 'MANIFEST')}</text>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-50} y={-36 + i * 28} width={100 - (i % 2) * 30} height={8} fill="#9C9384" />)}</g>
    {front}
  </g>
);

// ---------- 5. Trading floor: a wall of screens, ticker tape, desks with phones ----------
export const TradingFloor: React.FC<SetProps> = ({f, children, front, t}) => {
  const tick = tx(t, 'ticker', 'MARKETS LIVE  ·  CHIPS  ·  AI  ·  ');
  return (
    <g>
      <rect width={1920} height={1080} fill="#141A26" />
      {Array.from({length: 8}).map((_, i) => {
        const c = i % 4, r = Math.floor(i / 4), up = rnd(i + 3) > 0.5;
        return (
          <g key={i} transform={`translate(${190 + c * 400} ${60 + r * 250})`}>
            <rect x={0} y={0} width={360} height={220} rx={8} fill="#0B0F17" stroke={INK} strokeWidth={6} />
            <text x={20} y={44} fontFamily={F.mono} fontSize={28} fill="#E8E4DA">{tx(t, `screen${i}`, ['CHIPS', 'AI', 'TECH', 'ENERGY', 'ASIA', 'US', 'BONDS', 'FX'][i])}</text>
            <path d={Array.from({length: 12}).map((_, k) => `${k ? 'L' : 'M'} ${20 + k * 28} ${150 - (up ? 1 : -1) * k * 5 + Math.sin((f + k * 13 + i * 7) / 6) * 12}`).join(' ')} fill="none" stroke={up ? '#5FE38E' : '#E0464C'} strokeWidth={5} />
            <text x={330} y={44} textAnchor="end" fontFamily={F.mono} fontSize={30} fill={up ? '#5FE38E' : '#E0464C'}>{up ? '▲' : '▼'}</text>
          </g>
        );
      })}
      <rect x={0} y={560} width={1920} height={54} fill="#0B0F17" stroke={INK} strokeWidth={4} />
      <text x={-((f * 6) % 900)} y={598} fontFamily={F.mono} fontSize={32} fill="#F2C230">{tick.repeat(6)}</text>
      {children}
      <rect x={-20} y={770} width={1960} height={30} fill="#3B4757" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={800} width={1960} height={300} fill="#262F3C" stroke={INK} strokeWidth={6} />
      {[300, 760, 1620].map((x, i) => <g key={x} transform={`translate(${x} 770)`}><rect x={-120} y={-150} width={240} height={140} rx={6} fill="#0B0F17" stroke={INK} strokeWidth={5} /><text x={0} y={-70} textAnchor="middle" fontFamily={F.mono} fontSize={26} fill="#8FE3B1">{tx(t, `desk${i}`, ['BUY', 'HOLD', 'SELL'][i])}</text><rect x={-14} y={-10} width={28} height={10} fill="#2B2B30" /></g>)}
      <Label x={1740} y={690} w={140} h={50} text={tx(t, 'sign', 'LIVE')} bg="#C4151C" fg="#F4F1EA" size={30} />
      {front}
    </g>
  );
};

// ---------- 6. Chip factory (cleanroom, yellow light): machines, wafer carriers, a gown-up sign ----------
export const ChipFab: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#3A3420" />
    <rect width={1920} height={1080} fill="#F2C230" opacity={0.12} />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 220} y={0} width={200} height={60} fill="#4A4430" stroke={INK} strokeWidth={4} />)}
    {[['LITHO', 120], ['ETCH', 760], ['DEPOSITION', 1400]].map(([name, x], i) => (
      <g key={i} transform={`translate(${x} 180)`}>
        <rect x={0} y={0} width={420} height={560} rx={16} fill="#E4E2D8" stroke={INK} strokeWidth={7} />
        <rect x={40} y={60} width={340} height={160} rx={10} fill="#2A2F36" stroke={INK} strokeWidth={5} />
        <text x={210} y={160} textAnchor="middle" fontFamily={F.mono} fontSize={40} fill="#F2C230">{tx(t, `machine${i}`, name as string)}</text>
        {[0, 1, 2].map((k) => <circle key={k} cx={80 + k * 40} cy={280} r={12} fill={(Math.floor(f / 10) + k + i) % 3 ? '#5FE38E' : '#2E5A3E'} stroke={INK} strokeWidth={3} />)}
        <rect x={60} y={340} width={300} height={140} rx={8} fill="#CFCBBE" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <Label x={960} y={110} w={560} h={56} text={tx(t, 'sign', 'CLEANROOM · GOWN UP')} bg="#F2C230" size={34} />
    {children}
    <Floor y={790} c="#BDB7A2" c2="#CBC5B0" />
    {[600, 1320].map((x, i) => (
      <g key={x} transform={`translate(${x} 790)`}>
        <rect x={-110} y={-150} width={220} height={150} rx={10} fill="#D9E3EA" opacity={0.9} stroke={INK} strokeWidth={5} />
        {Array.from({length: 6}).map((_, k) => <line key={k} x1={-90} y1={-130 + k * 22} x2={90} y2={-130 + k * 22} stroke="#8AA0B2" strokeWidth={4} />)}
        <Label x={0} y={-176} w={210} h={40} text={tx(t, `lot${i}`, `WAFER LOT ${i ? '08' : '42'}`)} size={22} />
      </g>
    ))}
    {front}
  </g>
);

// ---------- 7. Government desk: flagless official office, window on a domed capitol, nameplate, stamped folder ----------
export const GovDesk: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#2B2420" />
    {Array.from({length: 8}).map((_, i) => <rect key={i} x={i * 250 - 30} y={0} width={10} height={760} fill="#231D1A" />)}
    <g transform="translate(1100 100)">
      <rect x={-16} y={-16} width={732} height={552} fill="#120E0C" stroke={INK} strokeWidth={8} />
      <rect width={700} height={520} fill="#0E1626" />
      <circle cx={120} cy={110} r={34} fill="#F2E9C9" opacity={0.85} />
      <g transform="translate(350 520)" fill="#E8E1D0" stroke={INK} strokeWidth={4}>
        <rect x={-300} y={-120} width={600} height={120} />
        {Array.from({length: 11}).map((_, i) => <rect key={i} x={-280 + i * 54} y={-110} width={16} height={100} fill="#CFC7B4" />)}
        <rect x={-110} y={-190} width={220} height={70} />
        <path d="M -100 -190 Q 0 -330 100 -190 Z" />
        <rect x={-8} y={-370} width={16} height={60} />
        <circle cx={0} cy={-378} r={12} />
      </g>
      <rect width={700} height={520} fill="none" stroke="#3A2E26" strokeWidth={14} /><line x1={350} y1={0} x2={350} y2={520} stroke="#3A2E26" strokeWidth={12} />
    </g>
    <WallClock x={300} y={200} r={70} f={f} spin={0.02} />
    <g transform="translate(560 150)"><rect width={230} height={160} fill="#E8E1D0" stroke={INK} strokeWidth={6} /><text x={115} y={44} textAnchor="middle" fontFamily={F.type} fontSize={22} fill="#7A0C10">{tx(t, 'memo', 'MEMO')}</text>
      {[70, 96, 122].map((y) => <rect key={y} x={30} y={y} width={170} height={8} fill="#9C9384" />)}</g>
    {children}
    <rect x={-20} y={760} width={1960} height={36} fill="#5A3A22" stroke={INK} strokeWidth={6} />
    <rect x={-20} y={796} width={1960} height={300} fill="#3E2716" stroke={INK} strokeWidth={6} />
    <DeskLamp x={300} y={766} />
    <LampLight x={450} y={478} to={[700, 770]} w={520} />
    <Label x={960} y={735} w={300} h={56} text={tx(t, 'nameplate', 'OFFICIAL')} bg="#C9A85A" size={30} />
    <g transform="translate(1420 745) rotate(-5)"><rect x={-130} y={-36} width={260} height={60} fill="#D8C49A" stroke={INK} strokeWidth={4} /><text x={0} y={2} textAnchor="middle" fontFamily={F.type} fontSize={22} fill={INK}>{tx(t, 'folder', 'EXPORT RULES')}</text>
      <text x={80} y={-14} textAnchor="middle" fontFamily={F.stamp} fontSize={18} fill="#C4151C" transform="rotate(-12 80 -14)">{tx(t, 'stamp', 'DRAFT')}</text></g>
    {front}
  </g>
);

// ---------- 8. Top-down table: wood seen from above; papers, coffee, a phone with a message, a pen ----------
export const TopDownTable: React.FC<SetProps> = ({f, children, front, t}) => (
  <g>
    <rect width={1920} height={1080} fill="#6B4A2E" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M -20 ${40 + i * 80} Q 600 ${60 + i * 80 + Math.sin(i) * 20} 1940 ${36 + i * 80}`} fill="none" stroke="#5C3F26" strokeWidth={5} opacity={0.8} />)}
    <g transform="translate(760 520) rotate(-4)">
      <rect x={-260} y={-330} width={520} height={680} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
      <text x={0} y={-260} textAnchor="middle" fontFamily={F.type} fontSize={40} fill={INK}>{tx(t, 'doc', 'CONTRACT')}</text>
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={-200} y={-200 + i * 44} width={400 - (i % 3) * 60} height={10} fill="#9C9384" />)}
      <line x1={-180} y1={290} x2={60} y2={290} stroke={INK} strokeWidth={3} />
      <text x={-180} y={320} fontFamily={F.type} fontSize={20} fill={INK}>{tx(t, 'sign', 'signature')}</text>
    </g>
    <g transform="translate(1380 300)"><circle r={110} fill="#F4F1EA" stroke={INK} strokeWidth={6} /><circle r={80} fill="#4A2A14" stroke={INK} strokeWidth={4} /><circle cx={-20} cy={-20} r={18} fill="#6B4A2E" opacity={0.6} />
      <text x={0} y={150} textAnchor="middle" fontFamily={F.hand} fontSize={30} fill="#F4F1EA">{tx(t, 'cup', '')}</text></g>
    <g transform="translate(1400 760) rotate(12)"><rect x={-90} y={-170} width={180} height={340} rx={26} fill="#1C1C20" stroke={INK} strokeWidth={6} /><rect x={-76} y={-150} width={152} height={290} rx={12} fill="#0E1712" />
      <rect x={-64} y={-120} width={128} height={70} rx={10} fill="#2E9E5E" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 10))} /><text x={0} y={-78} textAnchor="middle" fontFamily={F.head} fontSize={22} fill="#F4F1EA">{tx(t, 'phone', '1 NEW MESSAGE')}</text></g>
    <g transform="translate(380 800) rotate(-30)"><rect x={-160} y={-10} width={320} height={20} rx={8} fill="#2F5D8C" stroke={INK} strokeWidth={4} /><path d="M 160 -10 L 196 0 L 160 10 Z" fill="#E8E1D0" stroke={INK} strokeWidth={3} /></g>
    {children}
    {front}
    <rect width={1920} height={1080} fill="url(#topvig)" />
    <defs><radialGradient id="topvig" cx="50%" cy="50%" r="70%"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs>
  </g>
);

// Hands seen from above (for TopDownTable): a sleeve and a hand reaching in from an edge to (x, y).
export const TopHand: React.FC<{from: [number, number]; to: [number, number]; sleeve: string; skin: string; holding?: React.ReactNode}> = ({from, to, sleeve, skin, holding}) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI;
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={INK} strokeWidth={96} strokeLinecap="round" />
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={sleeve} strokeWidth={82} strokeLinecap="round" />
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${a})`}>
        {holding && <g transform="translate(70 0)">{holding}</g>}
        <ellipse cx={40} cy={0} rx={52} ry={44} fill={skin} stroke={INK} strokeWidth={6} />
        {[-26, -9, 8, 25].map((y) => <rect key={y} x={70} y={y - 7} width={40} height={15} rx={7} fill={skin} stroke={INK} strokeWidth={4} />)}
      </g>
    </g>
  );
};

export const SETS = {Boardroom, Restaurant, ServerRoom, Warehouse, TradingFloor, ChipFab, GovDesk, TopDownTable};
