import React from 'react';
import {Easing, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C as KC, F as KF} from '../kit/theme';

// SOUNDBITE (DIRECTOR-NOTES 45): a real person's clip in a framed screen, with a name tape and a source tag.
// Compose item: {p: 'soundbite', x, y, at: 0, src: 'assets/epNNN/soundbites/id.mp4', name, role, licence, vstart: pad}
// The picture is MUTED here: the clip's own voice is already in the voice track (align_ep.py), so the mix ducks under it.
// Subtitles are the scene caption (= the exact words), so the viewer reads what the person says.
const FPS = 30;
const W = 1180, H = 664;

export const Soundbite: React.FC<{it: any; delay: number; seconds: number}> = ({it, delay, seconds}) => {
  const f = useCurrentFrame();
  const {fps, width: VW, height: VH} = useVideoConfig();
  const vert = VH > VW;
  // it.clipw = card width; it.crop (0.5-1) = share of the picture's height kept from the top (hides burnt-in captions in supplied footage, DIRECTOR-NOTES 48)
  const crop = it.crop ?? 1;
  const w = vert ? VW - 60 : it.clipw ?? W, h = Math.round((w * 9) / 16 * crop);
  const pop = spring({frame: f - delay, fps, config: {damping: 13, stiffness: 140, mass: 0.8}});          // overshoot on entry
  const draw = interpolate(f, [delay, delay + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const push = 1 + 0.06 * interpolate(f, [delay, delay + seconds * FPS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); // slow push-in
  const tape = interpolate(f, [delay + 8, delay + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const vstart = Math.round((it.vstart ?? 0) * FPS);
  const x = vert ? VW / 2 : it.x, y = vert ? VH * 0.42 : it.y;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, pop * 1.4), transform: `scale(${0.9 + 0.1 * Math.min(1.08, pop)})`}}>
      <div style={{position: 'absolute', left: 16, top: 16, width: w, height: h, background: KC.black, opacity: 0.45}} />
      <div style={{position: 'absolute', inset: 0, background: KC.black3, overflow: 'hidden', border: `6px solid ${KC.black}`}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '50% 42%'}}>
          {it.src && (
            <Sequence from={delay + vstart} layout="none">
              <OffthreadVideo src={staticFile(it.src)} muted style={{position: 'absolute', left: 0, top: 0, width: '100%', height: `${100 / crop}%`, objectFit: 'cover', objectPosition: 'top', filter: 'contrast(1.06) saturate(0.82)'}} />
            </Sequence>
          )}
        </div>
        <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 120px rgba(0,0,0,0.55)'}} />
      </div>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <rect x={3} y={3} width={w - 6} height={h - 6} fill="none" stroke={KC.cream} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
      </svg>
      <div style={{position: 'absolute', right: 18, top: 18, background: KC.black, border: `2px solid ${KC.ash}`, padding: '6px 14px', fontFamily: KF.head, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: KC.cream2}}>
        {`FOOTAGE · ${(it.licence ?? '').toUpperCase()}`}
      </div>
      <div style={{position: 'absolute', left: -14, bottom: 34, transform: `translateX(${(1 - tape) * -60}px)`, opacity: tape}}>
        <div style={{background: KC.crimson, border: `4px solid ${KC.black}`, padding: '8px 22px 6px', fontFamily: KF.head, fontWeight: 700, fontSize: w < 800 ? 28 : 38, letterSpacing: 3, color: KC.cream}}>{(it.name ?? '').toUpperCase()}</div>
        {it.role && <div style={{display: 'inline-block', background: KC.black, padding: '6px 22px', fontFamily: KF.head, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: KC.cream2}}>{it.role.toUpperCase()}</div>}
      </div>
    </div>
  );
};
