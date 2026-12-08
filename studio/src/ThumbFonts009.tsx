import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';

// Font specimen for the EP 009 thumbnails (all Google Fonts, SIL OFL / Apache: free for commercial use).
const FONTS: [string, string][] = [
  ['Luckiest Guy', 'LuckiestGuy-Regular.ttf'], ['Bangers', 'Bangers-Regular.ttf'], ['Titan One', 'TitanOne-Regular.ttf'],
  ['Lilita One', 'LilitaOne-Regular.ttf'], ['Bowlby One', 'BowlbyOne-Regular.ttf'], ['Chango', 'Chango-Regular.ttf'],
  ['Paytone One', 'PaytoneOne-Regular.ttf'], ['Passion One', 'PassionOne-Black.ttf'], ['Archivo Black', 'ArchivoBlack-Regular.ttf'],
  ['Sigmar One', 'SigmarOne-Regular.ttf'], ['Bungee', 'Bungee-Regular.ttf'], ['Rubik Mono One', 'RubikMonoOne-Regular.ttf'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('Loading specimen fonts');
  Promise.all(FONTS.map(([n, f]) => { const ff = new FontFace(n, `url(${staticFile('fonts/' + f)})`); document.fonts.add(ff); return ff.load(); }))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}
export const FontSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#16161c', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gridTemplateRows: 'repeat(4, 1fr)', gap: 0}}>
    {FONTS.map(([n]) => (
      <div key={n} style={{position: 'relative', borderRight: '2px solid #333', borderBottom: '2px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: `'${n}'`, fontSize: 70, lineHeight: 1, color: '#fff', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '6px 6px 0 rgba(0,0,0,0.8)', whiteSpace: 'nowrap'} as React.CSSProperties}>
          WALKING <span style={{color: '#FFD21F'}}>OUT?</span>
        </div>
        <div style={{position: 'absolute', left: 12, top: 8, fontFamily: 'sans-serif', fontSize: 26, color: '#8fa', }}>{n}</div>
      </div>
    ))}
  </AbsoluteFill>
);
