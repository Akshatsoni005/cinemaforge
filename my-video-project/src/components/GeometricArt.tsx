// my-video-project/src/components/GeometricArt.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface Shape {
  id: number;
  type: 'rect' | 'line';
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  startFrame: number;
  direction: 'left' | 'right' | 'top' | 'bottom';
}

const SHAPES: Shape[] = [
  { id: 1, type: 'rect', x: 10, y: 20, width: 120, height: 3, color: '#c8956c', startFrame: 150, direction: 'left' },
  { id: 2, type: 'rect', x: 70, y: 30, width: 80, height: 2, color: '#9a9090', startFrame: 165, direction: 'right' },
  { id: 3, type: 'rect', x: 20, y: 60, width: 200, height: 2, color: '#c8956c', startFrame: 180, direction: 'left' },
  { id: 4, type: 'rect', x: 60, y: 70, width: 100, height: 3, color: '#f5f0eb', startFrame: 195, direction: 'right' },
  { id: 5, type: 'line', x: 40, y: 40, width: 2, height: 120, color: '#b87333', startFrame: 210, direction: 'top' },
  { id: 6, type: 'line', x: 55, y: 50, width: 2, height: 80, color: '#c8956c', startFrame: 225, direction: 'bottom' },
];

interface GeometricArtProps {
  startFrame: number;
  visibleFrames: number;
}

export const GeometricArt: React.FC<GeometricArtProps> = ({ startFrame, visibleFrames }) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + visibleFrames;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {SHAPES.map((shape) => {
        const entryProgress = interpolate(frame, [shape.startFrame, shape.startFrame + 30], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const exitProgress = interpolate(frame, [endFrame - 45, endFrame - 15], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const opacity = Math.min(entryProgress, exitProgress);

        let translateX = 0;
        let translateY = 0;
        if (shape.direction === 'left') translateX = -100;
        if (shape.direction === 'right') translateX = 100;
        if (shape.direction === 'top') translateY = -100;
        if (shape.direction === 'bottom') translateY = 100;

        return (
          <div
            key={shape.id}
            style={{
              position: 'absolute',
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.width}px`,
              height: shape.type === 'line' ? 'auto' : `${shape.height}px`,
              borderBottom: shape.type === 'line' ? `2px solid ${shape.color}` : undefined,
              backgroundColor: shape.type === 'rect' ? shape.color : undefined,
              opacity,
              transform: `translate(${translateX * (1 - entryProgress)}px, ${translateY * (1 - entryProgress)}px)`,
            }}
          />
        );
      })}
    </div>
  );
};
