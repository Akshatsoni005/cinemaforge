// my-video-project/src/components/SlideText.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate, spring } from '@rendiv/core';

interface SlideTextProps {
  text: string;
  startFrame: number;
  visibleFrames?: number;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  letterSpacing?: number;
  textAlign?: 'left' | 'center' | 'right';
  className?: string;
}

export const SlideText: React.FC<SlideTextProps> = ({
  text,
  startFrame,
  visibleFrames = 90,
  fontSize = 72,
  fontWeight = 800,
  color = '#f5f0eb',
  letterSpacing = -0.02,
  textAlign = 'center',
  className,
}) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 20, endFrame - 20, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(frame, [startFrame, startFrame + 24, endFrame - 20, endFrame], [40, 0, 0, -20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        left: '10%',
        right: '10%',
        textAlign,
        transform: `translateY(${translateY}px)`,
        opacity,
        fontSize: `${fontSize}px`,
        fontWeight,
        color,
        letterSpacing: `${letterSpacing}em`,
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        lineHeight: 1.1,
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};
