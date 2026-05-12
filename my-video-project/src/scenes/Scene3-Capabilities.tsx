// my-video-project/src/scenes/Scene3-Capabilities.tsx
import React from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { CapabilityCard } from '../components/CapabilityCard';
import { SlideText } from '../components/SlideText';

const CAPABILITIES = ['AI Avatars', 'Automation', 'Web Design', 'AI Video', 'Brand Visuals'];

export const Scene3Capabilities: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <AmbientBackground mode="dark" showGlow={true} glowPosition={{ x: 50, y: 20 }} />
      {CAPABILITIES.map((cap, i) => (
        <CapabilityCard key={cap} label={cap} index={i} startFrame={360} />
      ))}
      <SlideText
        text="AI Video Creation"
        startFrame={420}
        visibleFrames={60}
        fontSize={56}
        fontWeight={800}
        color="#c8956c"
      />
      <SlideText
        text="Business Automation"
        startFrame={480}
        visibleFrames={60}
        fontSize={56}
        fontWeight={800}
        color="#c8956c"
      />
      <SlideText
        text="Web Design with AI"
        startFrame={540}
        visibleFrames={60}
        fontSize={56}
        fontWeight={800}
        color="#c8956c"
      />
    </div>
  );
};
