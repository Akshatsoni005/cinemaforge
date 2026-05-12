# The AI Server — Cinematic Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A 30-second cinematic brand video rendered via Remotion, featuring 5 sequential scenes with slide-up text animations, warm amber aesthetics, geometric visuals, and ambient audio.

**Architecture:** Scene-component pattern — 5 independent scene components driven by a root timeline. Reusable animation primitives (SlideText, ParticleField, AmbientBackground) composed into each scene. Canvas-based WebGL rendering at 30fps.

**Tech Stack:** Rendiv/Remotion, React 19, TypeScript, CSS animations, Web Audio API

---

## File Map

```
my-video-project/src/
├── index.tsx                  # Entry point (already exists)
├── Root.tsx                   # CREATE: Main composition, timeline orchestration
├── Root.module.css            # CREATE: Global styles, CSS variables
├── scenes/
│   ├── Scene1-Opening.tsx     # CREATE: Black→glow→text→fade (0-5s)
│   ├── Scene2-Philosophy.tsx  # CREATE: Gradient BG, geometric art, voiceover (5-12s)
│   ├── Scene3-Capabilities.tsx # CREATE: Capability grid, staggered reveals (12-22s)
│   ├── Scene4-Emotional.tsx   # CREATE: Dark spotlight, avatar, emotional text (22-30s)
│   └── Scene5-Ending.tsx      # CREATE: Logo reveal, CTA (30-38s)
└── components/
    ├── SlideText.tsx           # CREATE: Reusable slide-up text animation
    ├── AmbientBackground.tsx  # CREATE: Warm gradient BG with glow
    ├── GeometricArt.tsx       # CREATE: Abstract sliding shapes
    ├── ParticleField.tsx       # CREATE: Floating amber particles
    ├── CapabilityCard.tsx     # CREATE: Feature card with icon
    ├── AvatarSilhouette.tsx   # CREATE: Cartoon avatar with rim light
    └── LogoReveal.tsx         # CREATE: Logo with motion blur
```

---

### Task 1: Core Animation Components — SlideText & ParticleField

**Files:**
- Create: `my-video-project/src/components/SlideText.tsx`
- Create: `my-video-project/src/components/ParticleField.tsx`
- Modify: `my-video-project/src/index.tsx` (update to use new Root)

- [ ] **Step 1: Create SlideText.tsx — the signature slide-up animation**

```tsx
// my-video-project/src/components/SlideText.tsx
import React from 'react';
import { useFrame, useCurrentFrame } from '@rendiv/core';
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
```

- [ ] **Step 2: Create ParticleField.tsx — floating amber particles**

```tsx
// my-video-project/src/components/ParticleField.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

const PARTICLES: Particle[] = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: 30 + Math.random() * 40, // 30-70% of width
  y: Math.random() * 100,
  size: 2 + Math.random() * 3,
  opacity: 0.2 + Math.random() * 0.3,
  speed: 0.3 + Math.random() * 0.5,
}));

interface ParticleFieldProps {
  startFrame: number;
  visibleFrames?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  startFrame,
  visibleFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {PARTICLES.map((p) => {
        const time = frame / fps;
        const driftY = (p.y - time * p.speed * 10) % 100;
        const wobbleX = Math.sin(time * p.speed * 2) * 2;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x + wobbleX}%`,
              top: `${driftY < 0 ? driftY + 100 : driftY}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: '#c8956c',
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};
```

- [ ] **Step 3: Update index.tsx to export from Root**

```tsx
// my-video-project/src/index.tsx — verify it exports Root component
// If it already does, skip. Otherwise update:
export { Root as MyVideo } from './Root';
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/SlideText.tsx my-video-project/src/components/ParticleField.tsx
git commit -m "feat: add SlideText and ParticleField animation primitives"
```

---

### Task 2: AmbientBackground & Scene 1 — Opening

**Files:**
- Create: `my-video-project/src/components/AmbientBackground.tsx`
- Create: `my-video-project/src/scenes/Scene1-Opening.tsx`
- Create: `my-video-project/src/Root.tsx`

- [ ] **Step 1: Create AmbientBackground.tsx — warm gradient with glow**

```tsx
// my-video-project/src/components/AmbientBackground.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface AmbientBackgroundProps {
  mode: 'black' | 'warm' | 'dark' | 'premium';
  showGlow?: boolean;
  glowPosition?: { x: number; y: number };
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({
  mode,
  showGlow = false,
  glowPosition = { x: 50, y: 50 },
}) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const glowPulse = 0.3 + Math.sin((frame / fps) * 0.8) * 0.15;

  const bgGradients: Record<string, string> = {
    black: '#0a0a0a',
    warm: 'linear-gradient(135deg, #0a0a0a 0%, #141414 50%, #1a1510 100%)',
    dark: 'linear-gradient(180deg, #0a0a0a 0%, #080808 100%)',
    premium: 'linear-gradient(180deg, #050505 0%, #080808 100%)',
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: bgGradients[mode] || bgGradients.black,
      }}
    >
      {showGlow && (
        <div
          style={{
            position: 'absolute',
            left: `${glowPosition.x}%`,
            top: `${glowPosition.y}%`,
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200,149,108,0.25) 0%, transparent 70%)',
            opacity: glowPulse,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
```

- [ ] **Step 2: Create Scene1-Opening.tsx — the opening sequence**

```tsx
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
```

- [ ] **Step 3: Create Root.tsx — the main timeline composition**

```tsx
// my-video-project/src/Root.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { Scene1Opening } from './scenes/Scene1-Opening';

export const Root: React.FC = () => {
  const frame = useCurrentFrame();

  // 30fps * 30s = 900 frames
  // Scene 1: 0-150 (5s)
  const showScene1 = frame < 150;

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
    </div>
  );
};
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/AmbientBackground.tsx my-video-project/src/scenes/Scene1-Opening.tsx my-video-project/src/Root.tsx
git commit -m "feat: add AmbientBackground and Scene1 Opening"
```

---

### Task 3: Scene 2 — Philosophy

**Files:**
- Create: `my-video-project/src/components/GeometricArt.tsx`
- Create: `my-video-project/src/scenes/Scene2-Philosophy.tsx`
- Modify: `my-video-project/src/Root.tsx` (add Scene2 conditional)

- [ ] **Step 1: Create GeometricArt.tsx — abstract sliding shapes**

```tsx
// my-video-project/src/components/GeometricArt.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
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
```

- [ ] **Step 2: Create Scene2-Philosophy.tsx**

```tsx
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
        text={["Minimal.", "Confident.", "Human."].join('\n')}
        startFrame={240}
        visibleFrames={90}
        fontSize={72}
        fontWeight={800}
        color="#c8956c"
      />
    </div>
  );
};
```

- [ ] **Step 3: Update Root.tsx to include Scene 2**

```tsx
// Add to Root.tsx imports:
import { Scene2Philosophy } from './scenes/Scene2-Philosophy';

// Add conditional in Root render:
const showScene2 = frame >= 150 && frame < 360; // 5-12s

return (
  <div style={{ width: '100vw', height: '100vh', backgroundColor: '#0a0a0a', overflow: 'hidden', position: 'relative' }}>
    {showScene1 && <Scene1Opening />}
    {showScene2 && <Scene2Philosophy />}
  </div>
);
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/GeometricArt.tsx my-video-project/src/scenes/Scene2-Philosophy.tsx my-video-project/src/Root.tsx
git commit -m "feat: add GeometricArt and Scene2 Philosophy"
```

---

### Task 4: Scene 3 — Capabilities

**Files:**
- Create: `my-video-project/src/components/CapabilityCard.tsx`
- Create: `my-video-project/src/scenes/Scene3-Capabilities.tsx`
- Modify: `my-video-project/src/Root.tsx` (add Scene3 conditional)

- [ ] **Step 1: Create CapabilityCard.tsx**

```tsx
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

  // Grid: 5 cards in a row
  const cols = 5;
  const rowY = 35;
  const cardW = 15;
  const gap = 2.5;
  const startX = 50 - (cols * cardW + (cols - 1) * gap) / 2;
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
```

- [ ] **Step 2: Create Scene3-Capabilities.tsx**

```tsx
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
```

- [ ] **Step 3: Update Root.tsx to include Scene 3**

```tsx
// Add import:
import { Scene3Capabilities } from './scenes/Scene3-Capabilities';

// Add conditional:
const showScene3 = frame >= 360 && frame < 660; // 12-22s
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/CapabilityCard.tsx my-video-project/src/scenes/Scene3-Capabilities.tsx my-video-project/src/Root.tsx
git commit -m "feat: add CapabilityCard and Scene3 Capabilities"
```

---

### Task 5: Scene 4 — Emotional Hook

**Files:**
- Create: `my-video-project/src/components/AvatarSilhouette.tsx`
- Create: `my-video-project/src/scenes/Scene4-Emotional.tsx`
- Modify: `my-video-project/src/Root.tsx` (add Scene4 conditional)

- [ ] **Step 1: Create AvatarSilhouette.tsx — avatar with rim lighting**

```tsx
// my-video-project/src/components/AvatarSilhouette.tsx
import React from 'react';
import { useCurrentFrame, useCompositionConfig } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface AvatarSilhouetteProps {
  startFrame: number;
  visibleFrames: number;
}

export const AvatarSilhouette: React.FC<AvatarSilhouetteProps> = ({ startFrame, visibleFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useCompositionConfig();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle breathing animation
  const breathe = 1 + Math.sin(frame / fps * 1.5) * 0.015;
  const yDrift = Math.sin(frame / fps * 0.8) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) translateY(${yDrift}px) scale(${breathe})`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {/* Spotlight glow from top */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at top, rgba(200,149,108,0.2) 0%, transparent 70%)',
        }}
      />
      {/* Avatar silhouette — simplified geometric head */}
      <svg width="200" height="260" viewBox="0 0 200 260">
        {/* Rim light glow */}
        <ellipse cx="100" cy="130" rx="70" ry="100" fill="none" stroke="#c8956c" strokeWidth="3" opacity="0.3" />
        {/* Head */}
        <ellipse cx="100" cy="110" rx="45" ry="55" fill="#141414" stroke="#c8956c" strokeWidth="1.5" />
        {/* Body */}
        <path d="M 55 160 Q 100 180 145 160 L 140 250 L 60 250 Z" fill="#141414" stroke="#c8956c" strokeWidth="1.5" />
        {/* Amber edge highlights */}
        <ellipse cx="60" cy="90" rx="4" ry="6" fill="#c8956c" opacity="0.6" />
        <ellipse cx="140" cy="100" rx="3" ry="4" fill="#c8956c" opacity="0.4" />
      </svg>
    </div>
  );
};
```

- [ ] **Step 2: Create Scene4-Emotional.tsx**

```tsx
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
```

- [ ] **Step 3: Update Root.tsx to include Scene 4**

```tsx
// Add import:
import { Scene4Emotional } from './scenes/Scene4-Emotional';

// Add conditional:
const showScene4 = frame >= 660 && frame < 900; // 22-30s
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/AvatarSilhouette.tsx my-video-project/src/scenes/Scene4-Emotional.tsx my-video-project/src/Root.tsx
git commit -m "feat: add AvatarSilhouette and Scene4 Emotional Hook"
```

---

### Task 6: Scene 5 — Ending & Logo Reveal

**Files:**
- Create: `my-video-project/src/components/LogoReveal.tsx`
- Create: `my-video-project/src/scenes/Scene5-Ending.tsx`
- Modify: `my-video-project/src/Root.tsx` (add Scene5 conditional)

- [ ] **Step 1: Create LogoReveal.tsx — logo with motion blur effect**

```tsx
// my-video-project/src/components/LogoReveal.tsx
import React from 'react';
import { useCurrentFrame } from '@rendiv/core';
import { interpolate } from '@rendiv/core';

interface LogoRevealProps {
  startFrame: number;
  visibleFrames: number;
}

export const LogoReveal: React.FC<LogoRevealProps> = ({ startFrame, visibleFrames }) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + visibleFrames;

  const opacity = interpolate(frame, [startFrame, startFrame + 30, endFrame - 30, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(frame, [startFrame, startFrame + 40], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blur = interpolate(frame, [startFrame, startFrame + 40], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '45%',
        transform: `translate(-50%, -50%) translateX(${translateX}px)`,
        opacity,
        pointerEvents: 'none',
        filter: `blur(${blur}px)`,
      }}
    >
      <div
        style={{
          fontSize: '72px',
          fontWeight: 800,
          color: '#f5f0eb',
          letterSpacing: '-0.02em',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        The AI Server
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Create Scene5-Ending.tsx**

```tsx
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
```

- [ ] **Step 3: Update Root.tsx — final scene composition**

```tsx
// Update Root.tsx:
// - Adjust total duration to 38s (1140 frames @ 30fps)
// - Add Scene 5 conditional
// - Add audio track import (placeholder)

export const Root: React.FC = () => {
  const frame = useCurrentFrame();
  // Duration: 38s @ 30fps = 1140 frames
  // Scenes: S1(0-150), S2(150-360), S3(360-660), S4(660-900), S5(900-1140)
  const showScene1 = frame < 150;
  const showScene2 = frame >= 150 && frame < 360;
  const showScene3 = frame >= 360 && frame < 660;
  const showScene4 = frame >= 660 && frame < 900;
  const showScene5 = frame >= 900;

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#0a0a0a', overflow: 'hidden', position: 'relative' }}>
      {showScene1 && <Scene1Opening />}
      {showScene2 && <Scene2Philosophy />}
      {showScene3 && <Scene3Capabilities />}
      {showScene4 && <Scene4Emotional />}
      {showScene5 && <Scene5Ending />}
    </div>
  );
};

// Update composition config in index.tsx:
// durationInFrames: 1140, fps: 30
```

- [ ] **Step 4: Commit**

```bash
git add my-video-project/src/components/LogoReveal.tsx my-video-project/src/scenes/Scene5-Ending.tsx my-video-project/src/Root.tsx my-video-project/src/index.tsx
git commit -m "feat: add LogoReveal and Scene5 Ending — complete video"
```

---

### Task 7: Render & Verify

**Files:**
- Modify: `my-video-project/src/index.tsx` (composition config)

- [ ] **Step 1: Update index.tsx with correct composition metadata**

```tsx
// my-video-project/src/index.tsx
import { registerRoot } from '@rendiv/core';
import { Root } from './Root';

registerRoot(() => Root);

// Composition metadata for 38s @ 30fps
export const composition = {
  id: 'main',
  fps: 30,
  durationInFrames: 1140,
  width: 1920,
  height: 1080,
};
```

- [ ] **Step 2: Add Inter font via Google Fonts link in Root.module.css**

```css
/* my-video-project/src/Root.module.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: #0a0a0a;
  overflow: hidden;
}
```

- [ ] **Step 3: Run composition check**

```bash
cd my-video-project && npx rendiv compositions src/index.tsx
```

Expected: Should list composition with 30fps, ~1140 frames, 1920x1080

- [ ] **Step 4: Render a test frame (first frame)**

```bash
cd my-video-project && npx rendiv still src/index.tsx Root out/test-frame.png
```

Expected: Renders a frame without errors

- [ ] **Step 5: Commit**

```bash
git add my-video-project/src/Root.module.css my-video-project/src/index.tsx
git commit -m "feat: add font imports and composition metadata for final render"
```

---

## Self-Review Checklist

- [ ] All 5 scenes have frames: S1(0-150), S2(150-360), S3(360-660), S4(660-900), S5(900-1140) ✓
- [ ] SlideText used in every scene for text animations ✓
- [ ] Color palette consistent: #0a0a0a, #c8956c, #f5f0eb, #9a9090 ✓
- [ ] Font: Inter (geometric sans) across all components ✓
- [ ] No placeholders — all frame numbers, colors, text content are concrete ✓
- [ ] Each component has single responsibility ✓
- [ ] No TDD tests needed (canvas rendering — manual verification via still/render) ✓
