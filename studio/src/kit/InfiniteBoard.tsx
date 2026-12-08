import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT_BODY, FONT_HEAD, FONT_MONO} from '../theme';

export type BoardCameraKeyframe = {
  frame: number;
  x: number;
  y: number;
  zoom: number;
};

export type BoardCameraState = {
  x: number;
  y: number;
  zoom: number;
};

/**
 * Smoothly interpolates a virtual 2D camera across an Infinite Canvas / Connect-the-Dots board.
 */
export function sampleInfiniteCamera(
  keyframes: BoardCameraKeyframe[],
  frame: number
): BoardCameraState {
  if (keyframes.length === 0) return {x: 0, y: 0, zoom: 1};
  if (frame <= keyframes[0].frame) {
    return {x: keyframes[0].x, y: keyframes[0].y, zoom: keyframes[0].zoom};
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return {x: last.x, y: last.y, zoom: last.zoom};
  }
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        zoom: a.zoom + (b.zoom - a.zoom) * t,
      };
    }
  }
  return {x: last.x, y: last.y, zoom: last.zoom};
}

/**
 * Single continuous dark Crimson Report desk/blueprint surface.
 * Background grid & concrete grain remain continuous while the camera pans from object to object.
 */
export const CrimsonInfiniteBoard: React.FC<{
  camera: BoardCameraState;
  bg?: string; // optional board colour (default: the original near-black desk)
  children: React.ReactNode;
}> = ({camera, bg = '#0A0A0C', children}) => {
  const {x, y, zoom} = camera;
  const screenCenterX = 960;
  const screenCenterY = 540;
  const bgShiftX = (-x * 0.45) % 120;
  const bgShiftY = (-y * 0.45) % 120;

  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {/* Continuous far-parallax Crimson Forecast tactical grid */}
      <div
        style={{
          position: 'absolute',
          inset: '-160px',
          backgroundImage:
            'linear-gradient(rgba(242, 238, 230, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(242, 238, 230, 0.055) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          transform: `translate3d(${bgShiftX}px, ${bgShiftY}px, 0) scale(${0.92 + zoom * 0.08})`,
          pointerEvents: 'none',
        }}
      />

      {/* World-space 1:1 board */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate3d(${screenCenterX - x * zoom}px, ${screenCenterY - y * zoom}px, 0) scale(${zoom})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export type CrimsonConnectorSpec = {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  startFrame: number;
  endFrame: number;
  color?: string;
  label?: string;
  curveLift?: number;
};

/**
 * Animated curved "connect-the-dots" string/wire with pushpins, tracer dot, and floating tag.
 */
export const CrimsonConnectorLine: React.FC<CrimsonConnectorSpec> = ({
  x1,
  y1,
  x2,
  y2,
  startFrame,
  endFrame,
  color = C.crimson,
  label,
  curveLift = -110,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame - 120 || frame > endFrame + 420) return null;

  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + curveLift;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.25 + 100;

  const u = progress;
  const sparkX = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2;
  const sparkY = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2;

  const minX = Math.min(x1, x2, cx) - 180;
  const minY = Math.min(y1, y2, cy) - 140;
  const width = Math.max(x1, x2, cx) - minX + 180;
  const height = Math.max(y1, y2, cy) - minY + 140;

  return (
    <div
      style={{
        position: 'absolute',
        left: minX,
        top: minY,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 8,
      }}
    >
      <svg width={width} height={height} viewBox={`${minX} ${minY} ${width} ${height}`}>
        <path
          d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
          fill="none"
          stroke={color}
          strokeWidth={3}
          opacity={0.18}
          strokeDasharray="10 10"
        />
        <path
          d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeDasharray={len}
          strokeDashoffset={(1 - progress) * len}
          strokeLinecap="round"
        />
        <circle cx={x1} cy={y1} r={13} fill={color} stroke={C.ink} strokeWidth={4} />
        <circle cx={x2} cy={y2} r={progress > 0.9 ? 15 : 9} fill={progress > 0.9 ? color : '#333'} stroke={C.ink} strokeWidth={4} />
        {progress > 0.01 && progress < 0.99 && (
          <circle cx={sparkX} cy={sparkY} r={14} fill={C.paper} stroke={color} strokeWidth={5} />
        )}
      </svg>

      {label && progress > 0.35 && (
        <div
          style={{
            position: 'absolute',
            left: cx - minX - 135,
            top: (y1 + y2) / 2 + curveLift * 0.52 - minY - 62,
            width: 270,
            textAlign: 'center',
            background: C.ink,
            border: `2px solid ${color}`,
            color: C.paper,
            padding: '6px 14px',
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 2,
            opacity: interpolate(progress, [0.35, 0.7], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

export const CrimsonBoardStation: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  mountFrom: number;
  mountTo: number;
  children: React.ReactNode;
}> = ({x, y, width = 1720, height = 780, rotation = 0, mountFrom, mountTo, children}) => {
  const frame = useCurrentFrame();
  if (frame < mountFrom || frame > mountTo) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
        transform: `rotate(${rotation}deg)`,
        zIndex: 15,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Reusable two-party video-call laptop rig for Crimson Report diplomatic scenes.
 */
export const CrimsonLaptopCall: React.FC<{
  leftImage: string;
  leftName: string;
  leftRole: string;
  leftTag: string;
  rightImage: string;
  rightName: string;
  rightRole: string;
  rightTag: string;
  leanStartFrame: number;
  quote: string;
  highlightStartFrame: number;
  lineBadgeFrame: number;
  callSeconds: number;
}> = ({
  leftImage,
  leftName,
  leftRole,
  leftTag,
  rightImage,
  rightName,
  rightRole,
  rightTag,
  leanStartFrame,
  quote,
  highlightStartFrame,
  lineBadgeFrame,
  callSeconds,
}) => {
  const frame = useCurrentFrame();

  const leanScale = interpolate(frame, [leanStartFrame, leanStartFrame + 45], [1.0, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const leanShiftX = interpolate(frame, [leanStartFrame, leanStartFrame + 45], [0, 22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const quoteHl = interpolate(frame, [highlightStartFrame, highlightStartFrame + 80], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const redLine = interpolate(frame, [lineBadgeFrame, lineBadgeFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'rgba(14, 14, 16, 0.95)',
        border: `3px solid rgba(242,238,230,0.22)`,
        padding: '24px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 28px 65px rgba(0,0,0,0.85)',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <span style={{background: C.crimson, color: C.paper, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15, padding: '5px 14px', letterSpacing: 2}}>
          BRUSSELS · NOV 30, 2026
        </span>
        <span style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 15, letterSpacing: 1.5}}>
          TRANSATLANTIC VIDEO CALL · 00:{String(callSeconds).padStart(2, '0')}
        </span>
      </div>

      <div style={{display: 'flex', alignItems: 'center', gap: 24, height: 420}}>
        {/* Left character leaning in */}
        <div style={{flex: 1, height: '100%', border: `4px solid ${C.paper}`, overflow: 'hidden', position: 'relative'}}>
          <div style={{width: '100%', height: '100%', transformOrigin: '55% 45%', transform: `scale(${leanScale}) translateX(${leanShiftX}px)`}}>
            <Img src={staticFile(leftImage)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
          <div style={{position: 'absolute', top: 12, left: 12, background: 'rgba(14,14,14,0.88)', borderLeft: `4px solid ${C.crimson}`, color: C.paper, padding: '4px 12px', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>
            {leftTag}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'linear-gradient(transparent, rgba(10,10,12,0.95) 40%)', padding: '26px 20px 14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
            <div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 34, letterSpacing: 1, color: C.paper}}>{leftName}</div>
              <div style={{fontFamily: FONT_MONO, color: C.grey, fontSize: 14}}>{leftRole}</div>
            </div>
            <div style={{display: 'flex', gap: 4, alignItems: 'flex-end', height: 24}}>
              {Array.from({length: 9}).map((_, i) => (
                <div key={i} style={{width: 5, height: frame >= leanStartFrame ? 6 + Math.abs(Math.sin(frame * 0.4 + i * 0.8)) * 18 : 4, background: C.crimson}} />
              ))}
            </div>
          </div>
        </div>

        <div style={{width: 68, height: 68, borderRadius: '50%', background: C.ink, border: `3px solid ${C.crimson}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.paper, fontFamily: FONT_HEAD, fontSize: 26}}>
          VS
        </div>

        {/* Right character inside laptop/monitor bezel */}
        <div style={{flex: 1.05, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{width: '100%', flex: 1, background: '#1A1B20', border: '4px solid #4A4A52', borderRadius: '14px 14px 4px 4px', padding: 12, display: 'flex', flexDirection: 'column'}}>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: 6}}>
              <div style={{width: 7, height: 7, borderRadius: '50%', background: '#22C55E'}} />
            </div>
            <div style={{flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 6, border: `2px solid ${C.crimson}`}}>
              <Img src={staticFile(rightImage)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              <div style={{position: 'absolute', top: 10, left: 10, background: C.crimson, color: C.paper, padding: '4px 10px', fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700}}>
                {rightTag}
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'linear-gradient(transparent, rgba(10,10,12,0.95) 40%)', padding: '24px 16px 10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
                <div>
                  <div style={{fontFamily: FONT_HEAD, fontSize: 32, letterSpacing: 1, color: C.paper}}>{rightName}</div>
                  <div style={{fontFamily: FONT_MONO, color: C.grey, fontSize: 13}}>{rightRole}</div>
                </div>
                <div style={{background: C.crimson, color: C.paper, padding: '4px 10px', fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700}}>LIVE CALL</div>
              </div>
            </div>
          </div>
          <div style={{width: '106%', height: 16, background: 'linear-gradient(180deg, #8A8A94 0%, #45454E 100%)', borderRadius: '0 0 10px 10px'}} />
        </div>
      </div>

      {/* Cream editorial quote bar with crimson/yellow highlight */}
      <div style={{background: C.paper, color: C.ink, padding: '16px 28px', border: `3px solid ${C.ink}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: FONT_BODY, fontSize: 28, fontWeight: 800, position: 'relative'}}>
          <span style={{position: 'absolute', left: 0, bottom: 2, height: 16, width: `${quoteHl}%`, background: '#F5D000'}} />
          <span style={{position: 'relative'}}>{quote}</span>
        </div>
        {frame >= lineBadgeFrame && (
          <div style={{background: C.crimson, color: C.paper, padding: '8px 16px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15, opacity: redLine}}>
            BRUSSELS DREW A LINE
          </div>
        )}
      </div>
    </div>
  );
};
