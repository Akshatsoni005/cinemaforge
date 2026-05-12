// my-video-project/src/components/CapabilityCard.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface CapabilityCardProps {
  label: string;
  index: number;
  startFrame: number;
}

export const CapabilityCard: React.FC<CapabilityCardProps> = ({ label, index, startFrame }) => {
  const frame = useCurrentFrame();
  const entryFrame = startFrame + index * 12;

  const opacity = interpolate(frame, [entryFrame, entryFrame + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [entryFrame, entryFrame + 20], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5 cards in a single row
  const cols = 5;
  const rowY = 35;
  const cardW = 15;
  const gap = 2.5;
  const totalWidth = cols * cardW + (cols - 1) * gap;
  const startX = 50 - totalWidth / 2;
  const x = startX + index * (cardW + gap);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${rowY}%`,
        width: `${cardW}%`,
        height: '12%',
        background: 'rgba(20,20,20,0.8)',
        border: '1px solid rgba(200,149,108,0.2)',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <span
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: '#9a9090',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        {label}
      </span>
    </div>
  );
};
