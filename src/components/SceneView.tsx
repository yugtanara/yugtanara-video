import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../theme';
import { bump, ease, pushIn, springIn } from '../lib/motion';
import { useMood, type FramedScene } from '../lib/timeline';
import { PROPS } from './Props';
import { Silhouette } from './Silhouette';
import { TextLayer } from './TextLayer';

const Brand: React.FC<{ scene: FramedScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { text } = useMood();
  const k = springIn(frame, fps, 22, false);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '44%',
        textAlign: 'center',
        transform: `translateY(${interpolate(k, [0, 1], [18, 0])}px)`,
        opacity: k,
      }}
    >
      <div style={{ fontFamily: FONTS.display, fontStyle: 'italic', fontWeight: 500, fontSize: 132, color: text, lineHeight: 1 }}>Yugtanara</div>
    </div>
  );
};

export const SceneView: React.FC<{ scene: FramedScene; fadeIn: number; fadeOut: number }> = ({ scene, fadeIn, fadeOut }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const dur = scene.endFrame - scene.startFrame;

  const opIn = fadeIn ? interpolate(frame, [0, fadeIn], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  const opOut = fadeOut ? interpolate(frame, [dur, dur + fadeOut], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;

  // kamera: gigi pelan = push-in + drift; gigi cepat = pop-in yang menetap + punch
  let scale: number;
  if (scene.gear === 'fast') {
    scale = 1 + 0.14 * (1 - springIn(frame, fps, 0, true)) + pushIn(frame, dur, 1.03) - 1;
  } else {
    scale = pushIn(frame, dur, 1.05);
  }
  for (const p of scene.punches ?? []) scale += bump(frame, Math.round(p * fps) - scene.startFrame, 0.09, 12);
  const driftX = interpolate(frame, [0, dur], [0, scene.gear === 'fast' ? 6 : -16], { easing: ease, extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: opIn * opOut }}>
      <AbsoluteFill style={{ transform: `translateX(${driftX}px) scale(${scale})`, transformOrigin: '50% 72%' }}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {scene.props.map((p, i) => {
            const C = PROPS[p.id];
            const s = p.scale ?? 1;
            return (
              <g key={`${p.id}-${i}`} transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s})`}>
                <C />
              </g>
            );
          })}
          {scene.figure && (
            <g
              transform={`translate(${scene.figure.x} ${scene.figure.y}) scale(${scene.figure.flip ? -(scene.figure.scale ?? 2.4) : scene.figure.scale ?? 2.4} ${scene.figure.scale ?? 2.4}) translate(-150 -280)`}
            >
              <Silhouette pose={scene.figure.pose} />
            </g>
          )}
        </svg>
      </AbsoluteFill>
      <TextLayer scene={scene} />
      {scene.brand && <Brand scene={scene} />}
    </AbsoluteFill>
  );
};
