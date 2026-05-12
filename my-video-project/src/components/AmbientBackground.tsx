// my-video-project/src/components/AmbientBackground.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface AmbientBackgroundProps {
  mode: 'black' | 'warm' | 'dark' | 'premium';
  showGlow?: boolean;
  glowPosition?: { x: number; y: number };
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({
  mode,
  showGlow = false,
  glowPosition = { x: 50, y: 50 },
}) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const glowPulse = 0.3 + Math.sin((frame / fps) * 0.8) * 0.15;

  const bgGradients: Record<string, string> = {
    black: '#0a0a0a',
    warm: 'linear-gradient(135deg, #0a0a0a 0%, #141414 50%, #1a1510 100%)',
    dark: 'linear-gradient(180deg, #0a0a0a 0%, #080808 100%)',
    premium: 'linear-gradient(180deg, #050505 0%, #080808 100%)',
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: bgGradients[mode] || bgGradients.black,
      }}
    >
      {showGlow && (
        <div
          style={{
            position: 'absolute',
            left: `${glowPosition.x}%`,
            top: `${glowPosition.y}%`,
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200,149,108,0.25) 0%, transparent 70%)',
            opacity: glowPulse,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
