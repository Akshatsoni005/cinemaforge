// my-video-project/src/Root.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { Scene1Opening } from './scenes/Scene1-Opening';
import { Scene2Philosophy } from './scenes/Scene2-Philosophy';
import { Scene3Capabilities } from './scenes/Scene3-Capabilities';
import { Scene4Emotional } from './scenes/Scene4-Emotional';
import { Scene5Ending } from './scenes/Scene5-Ending';

export const Root: React.FC = () => {
  const frame = useCurrentFrame();

  // 30fps * 38s = 1140 frames total
  // Scene 1: 0-150 (5s)
  // Scene 2: 150-360 (5-12s)
  // Scene 3: 360-660 (12-22s)
  // Scene 4: 660-900 (22-30s)
  // Scene 5: 900-1140 (30-38s)
  const showScene1 = frame < 150;
  const showScene2 = frame >= 150 && frame < 360;
  const showScene3 = frame >= 360 && frame < 660;
  const showScene4 = frame >= 660 && frame < 900;
  const showScene5 = frame >= 900;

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
      {showScene4 && <Scene4Emotional />}
      {showScene5 && <Scene5Ending />}
    </div>
  );
};
