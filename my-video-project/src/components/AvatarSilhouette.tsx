// my-video-project/src/components/AvatarSilhouette.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface AvatarSilhouetteProps {
  startFrame: number;
  visibleFrames: number;
}

export const AvatarSilhouette: React.FC<AvatarSilhouetteProps> = ({ startFrame, visibleFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle breathing animation
  const breathe = 1 + Math.sin(frame / fps * 1.5) * 0.015;
  const yDrift = Math.sin(frame / fps * 0.8) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) translateY(${yDrift}px) scale(${breathe})`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {/* Spotlight glow from top */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at top, rgba(200,149,108,0.2) 0%, transparent 70%)',
        }}
      />
      {/* Avatar silhouette — simplified geometric head */}
      <svg width="200" height="260" viewBox="0 0 200 260">
        {/* Rim light glow */}
        <ellipse cx="100" cy="130" rx="70" ry="100" fill="none" stroke="#c8956c" strokeWidth="3" opacity="0.3" />
        {/* Head */}
        <ellipse cx="100" cy="110" rx="45" ry="55" fill="#141414" stroke="#c8956c" strokeWidth="1.5" />
        {/* Body */}
        <path d="M 55 160 Q 100 180 145 160 L 140 250 L 60 250 Z" fill="#141414" stroke="#c8956c" strokeWidth="1.5" />
        {/* Amber edge highlights */}
        <ellipse cx="60" cy="90" rx="4" ry="6" fill="#c8956c" opacity="0.6" />
        <ellipse cx="140" cy="100" rx="3" ry="4" fill="#c8956c" opacity="0.4" />
      </svg>
    </div>
  );
};