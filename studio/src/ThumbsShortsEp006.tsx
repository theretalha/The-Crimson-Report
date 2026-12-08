import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './kit/theme';
import {MOODS} from './theme';

// EP 006 Shorts thumbnails (vertical 1080x1920), DIRECTOR-NOTES 26, 49, 54: one recognisable subject (Buffett's real photo,
// B&W, with the respectful RIP band the owner asked for on EP 006, never over the eyes), 2-3 words, the Short's own colour.
// Photo: USA International Trade Administration (public domain), Wikimedia Commons.
const PHOTO = 'assets/ep006/photos/warren-buffett.jpg';
type Mood = 'navy' | 'forest' | 'plum' | 'slate';

const ThumbShort: React.FC<{mood: Mood; top: string; big: string; tag?: string}> = ({mood, top, big, tag}) => {
  const m = MOODS[mood];
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${m.bg} 0%, ${m.bg2} 100%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(242,238,230,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(242,238,230,0.05) 2px, transparent 2px)', backgroundSize: '72px 72px'}} />
      <div style={{position: 'absolute', left: 150, top: 250, width: 780, height: 900, overflow: 'hidden', boxShadow: `0 0 0 10px ${C.cream}, 18px 20px 0 10px rgba(0,0,0,0.55)`}}>
        <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%', filter: 'grayscale(1) contrast(1.35) brightness(1.02)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(10,10,10,0.88)', borderTop: `8px solid ${C.crimson}`, textAlign: 'center', padding: '22px 0 18px'}}>
          <div style={{fontFamily: F.display, fontSize: 64, lineHeight: 1, color: C.cream, letterSpacing: 3}}>WARREN BUFFETT</div>
          <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.crimson, letterSpacing: 6, marginTop: 8}}>1930 – 2026</div>
        </div>
      </div>
      {tag && <div style={{position: 'absolute', right: 90, top: 200, transform: 'rotate(6deg)', background: C.crimson, color: C.cream, fontFamily: F.display, fontSize: 84, padding: '10px 28px', border: '6px solid #0A0A0A', boxShadow: '10px 10px 0 rgba(0,0,0,0.55)'}}>{tag}</div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: F.display, lineHeight: 0.95, textShadow: '9px 9px 0 rgba(0,0,0,0.75)'}}>
        <div style={{fontSize: 150, color: C.cream}}>{top}</div>
        <div style={{fontSize: 190, color: C.crimson}}>{big}</div>
      </div>
    </AbsoluteFill>
  );
};

export const THUMBS_SHORTS_EP006: {id: string; stem: string; C: React.FC}[] = [
  {id: '1', stem: 'warren-buffett-berkshire-grudge-12-cents', C: () => <ThumbShort mood="navy" top="THE 12-CENT" big="GRUDGE" tag="$11 3/8" />},
  {id: '2', stem: 'warren-buffett-insurance-float-explained', C: () => <ThumbShort mood="forest" top="HIS SECRET:" big="FLOAT" />},
  {id: '3', stem: 'warren-buffett-first-stock-sold-too-early', C: () => <ThumbShort mood="plum" top="SOLD" big="TOO EARLY" tag="AGE 11" />},
  {id: '4', stem: 'warren-buffett-fortune-who-gets-it', C: () => <ThumbShort mood="slate" top="WHO" big="GETS IT?" tag="$150B+" />},
  {id: '5', stem: 'warren-buffett-be-fearful-when-others-are-greedy', C: () => <ThumbShort mood="navy" top="BE" big="FEARFUL" tag="2008" />},
  {id: '6', stem: 'warren-buffett-wonderful-company-fair-price', C: () => <ThumbShort mood="forest" top="$25M →" big="$1.65B" tag="CANDY" />},
  {id: '7', stem: 'warren-buffett-worst-deal-dexter-shoe', C: () => <ThumbShort mood="plum" top="HIS" big="WORST DEAL" />},
  {id: '8', stem: 'warren-buffett-conocophillips-mistake-oil-top', C: () => <ThumbShort mood="slate" top="BOUGHT" big="THE TOP" tag="OIL" />},
];
