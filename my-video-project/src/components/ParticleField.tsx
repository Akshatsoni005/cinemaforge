// my-video-project/src/components/ParticleField.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

const PARTICLES: Particle[] = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: 30 + Math.random() * 40,
  y: Math.random() * 100,
  size: 2 + Math.random() * 3,
  opacity: 0.2 + Math.random() * 0.3,
  speed: 0.3 + Math.random() * 0.5,
}));

interface ParticleFieldProps {
  startFrame: number;
  visibleFrames?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  startFrame,
  visibleFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {PARTICLES.map((p) => {
        const time = frame / fps;
        const driftY = (p.y - time * p.speed * 10) % 100;
        const wobbleX = Math.sin(time * p.speed * 2) * 2;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x + wobbleX}%`,
              top: `${driftY < 0 ? driftY + 100 : driftY}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: '#c8956c',
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};
