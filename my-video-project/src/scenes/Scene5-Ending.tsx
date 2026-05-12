// my-video-project/src/scenes/Scene5-Ending.tsx
import React from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { LogoReveal } from '../components/LogoReveal';
import { SlideText } from '../components/SlideText';

export const Scene5Ending: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <AmbientBackground mode="premium" showGlow={true} glowPosition={{ x: 50, y: 45 }} />
      <LogoReveal startFrame={900} visibleFrames={240} />
      <SlideText
        text="Cinematic AI Experiences."
        startFrame={990}
        visibleFrames={90}
        fontSize={40}
        fontWeight={300}
        color="#c8956c"
        letterSpacing={0.05}
      />
      <SlideText
        text="theaiserver.in"
        startFrame={1050}
        visibleFrames={90}
        fontSize={28}
        fontWeight={400}
        color="#9a9090"
        letterSpacing={0.15}
      />
    </div>
  );
};