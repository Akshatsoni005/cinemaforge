// my-video-project/src/components/LogoReveal.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface LogoRevealProps {
  startFrame: number;
  visibleFrames: number;
}

export const LogoReveal: React.FC<LogoRevealProps> = ({ startFrame, visibleFrames }) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(frame, [startFrame, startFrame + 40], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blur = interpolate(frame, [startFrame, startFrame + 40], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '45%',
        transform: `translate(-50%, -50%) translateX(${translateX}px)`,
        opacity,
        pointerEvents: 'none',
        filter: `blur(${blur}px)`,
      }}
    >
      <div
        style={{
          fontSize: '72px',
          fontWeight: 800,
          color: '#f5f0eb',
          letterSpacing: '-0.02em',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        The AI Server
      </div>
    </div>
  );
};