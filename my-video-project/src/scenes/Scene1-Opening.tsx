// my-video-project/src/scenes/Scene1-Opening.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate } from '@rendiv/core';
import { AmbientBackground } from '../components/AmbientBackground';
import { ParticleField } from '../components/ParticleField';
import { SlideText } from '../components/SlideText';

export const Scene1Opening: React.FC = () => {
  const frame = useCurrentFrame();

  // Glow appears at frame 0, particles at frame 15
  const glowVisible = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <AmbientBackground mode="black" showGlow={frame > 0} glowPosition={{ x: 50, y: 50 }} />
      <ParticleField startFrame={15} visibleFrames={135} />
      <SlideText
        text="Most AI content looks artificial."
        startFrame={60}
        visibleFrames={75}
        fontSize={64}
        fontWeight={800}
        color="#f5f0eb"
      />
      <SlideText
        text="This doesn't."
        startFrame={105}
        visibleFrames={45}
        fontSize={80}
        fontWeight={800}
        color="#c8956c"
      />
    </div>
  );
};
