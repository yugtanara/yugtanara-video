import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';

/** butir kertas tipis (PNG tile, ringan untuk render) */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `url(${staticFile('img/grain.png')})`,
      backgroundSize: '256px 256px',
      opacity,
      mixBlendMode: 'multiply',
      pointerEvents: 'none',
    }}
  />
);
