// my-video-project/src/scenes/Scene4-Emotional.tsx
import React from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { AvatarSilhouette } from '../components/AvatarSilhouette';
import { SlideText } from '../components/SlideText';

export const Scene4Emotional: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <AmbientBackground mode="premium" showGlow={true} glowPosition={{ x: 50, y: 30 }} />
      <AvatarSilhouette startFrame={660} visibleFrames={240} />
      <SlideText
        text="Technology shouldn't replace artistry."
        startFrame={720}
        visibleFrames={90}
        fontSize={44}
        fontWeight={300}
        color="#f5f0eb"
        letterSpacing={0.03}
      />
      <SlideText
        text="It should elevate it."
        startFrame={780}
        visibleFrames={90}
        fontSize={56}
        fontWeight={800}
        color="#c8956c"
        letterSpacing={-0.01}
      />
    </div>
  );
};
