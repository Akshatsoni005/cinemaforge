// my-video-project/src/Root.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { Scene1Opening } from './scenes/Scene1-Opening';
import { Scene2Philosophy } from './scenes/Scene2-Philosophy';
import { Scene3Capabilities } from './scenes/Scene3-Capabilities';

export const Root: React.FC = () => {
  const frame = useCurrentFrame();

  // 30fps * 30s = 900 frames
  // Scene 1: 0-150 (5s)
  const showScene1 = frame < 150;
  const showScene2 = frame >= 150 && frame < 360; // 5-12s
  const showScene3 = frame >= 360 && frame < 660; // 12-22s

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {showScene1 && <Scene1Opening />}
      {showScene2 && <Scene2Philosophy />}
      {showScene3 && <Scene3Capabilities />}
    </div>
  );
};
