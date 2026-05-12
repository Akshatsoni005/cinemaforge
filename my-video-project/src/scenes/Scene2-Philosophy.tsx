// my-video-project/src/scenes/Scene2-Philosophy.tsx
import React from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { GeometricArt } from '../components/GeometricArt';
import { SlideText } from '../components/SlideText';

export const Scene2Philosophy: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <AmbientBackground mode="warm" />
      <GeometricArt startFrame={150} visibleFrames={210} />
      <SlideText
        text="At The AI Server, we blend machine intelligence with human-centered design."
        startFrame={180}
        visibleFrames={120}
        fontSize={40}
        fontWeight={300}
        color="#f5f0eb"
        letterSpacing={0.02}
      />
      <SlideText
        text="Minimal. Confident. Human."
        startFrame={240}
        visibleFrames={90}
        fontSize={72}
        fontWeight={800}
        color="#c8956c"
      />
    </div>
  );
};
