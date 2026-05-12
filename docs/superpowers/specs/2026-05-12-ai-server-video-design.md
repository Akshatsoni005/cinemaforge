# The AI Server — Cinematic Video Spec
**Date:** 2026-05-12
**Author:** Brainstorming session

## 1. Concept & Vision

A 30-38 second cinematic brand video for "The AI Server" that contrasts cold, artificial AI content with human-centered, warm design. The film opens with a stark statement, then builds through philosophy, capabilities, and emotion — ending with a confident brand reveal. Style is minimal, luxury-tech: warm amber on near-black, geometric sans typography, slide-up text animations, ambient motion, and cinematic sound design.

## 2. Design Language

### Aesthetic Direction
Warm luxury-tech. Not cold/sterile tech, not loud luxury — refined warmth. Think Apple event aesthetics crossed with high-end brand films. Restraint with intention.

### Color Palette
| Role | Hex | Usage |
|------|-----|-------|
| Background (deep) | `#0a0a0a` | Primary dark BG |
| Background (mid) | `#141414` | Card/panel surfaces |
| Warm accent | `#c8956c` | Glows, highlights, accent lines |
| Copper | `#b87333` | Logo, key UI elements |
| Text (primary) | `#f5f0eb` | Headlines, main text |
| Text (secondary) | `#9a9090` | Subtext, voiceover lines |

### Typography
- **Font family:** `Inter` (via Google Fonts), with system geometric fallback: `system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Weights used:** 300 (light body), 600 (emphasis), 800 (impact headings)
- **Headline:** 72-96px, weight 800, letter-spacing -0.02em
- **Voiceover text:** 48px, weight 300, letter-spacing 0.05em
- **Body/Labels:** 24-32px, weight 300-600

### Spatial System
- Safe margins: 10% from edges
- Text blocks: max-width 70% of viewport
- Generous vertical whitespace between text layers

### Motion Philosophy
- **Slide-up text:** translateY(+40px → 0), opacity(0 → 1), 24 frames, ease-in-out — the signature animation
- **Camera movement:** 2-3% scale oscillation on background layers, slow sine wave (4-6 second cycles)
- **Glow pulses:** radial gradients with opacity oscillation (0.3 → 0.6), 3-second cycles
- **Parallax layers:** foreground/background with 10-15% speed differential
- **Staggered reveals:** 8-frame gaps between sequential items

## 3. Layout & Structure

### Composition
- Full viewport canvas, 1920x1080 aspect ratio
- 30fps frame rate, 30-38 seconds total
- All text centered horizontally with vertical positioning per scene
- Warm gradient backgrounds replace pure black in most scenes

### Scene Pacing
| Scene | Time | Mood |
|-------|------|------|
| 1 Opening | 0–5s | Stark, slow, mysterious |
| 2 Philosophy | 5–12s | Confident, calm, spacious |
| 3 Capabilities | 12–22s | Energetic but controlled |
| 4 Emotional | 22–30s | Dark, intimate, premium |
| 5 Ending | 30–38s | Elegant, conclusive |

### Responsive
- Fixed 1920x1080 output
- Text scales relative to viewport width for preview flexibility

## 4. Features & Interactions

### Scene 1 — Opening (0–5s)
- **0-2s:** Black screen, single soft amber glow pulses in center. 8-12 minimal particles float slowly upward.
- **2-3.5s:** Text fades in with slide-up: "Most AI content looks artificial." (large, weight 800)
- **3.5-4.5s:** Text slides up out, replaced by: "This doesn't." (same size, amber accent color)
- **4.5-5s:** Fade to black transition

### Scene 2 — Philosophy (5–12s)
- **5-6s:** BG transitions to warm gradient. Abstract geometric shapes (rectangles, lines) slide in from edges with parallax.
- **6-8s:** "At The AI Server, we blend machine intelligence with human-centered design." — slide-up text, weight 300
- **8-10s:** "Minimal. Confident. Human." — slide-up, weight 800, each word on separate line with stagger
- **10-12s:** Elements fade, preparing transition

### Scene 3 — Capabilities (12–22s)
- **12-14s:** Grid of 5 capability cards fades in with stagger. Abstract icons for: AI avatars, automation, web design, AI video, brand visuals.
- **14-16s:** "AI Video Creation" — slide-up beat text
- **16-18s:** "Business Automation" — slide-up beat text
- **18-20s:** "Web Design with AI" — slide-up beat text
- **20-22s:** Cards fade, scene transition

### Scene 4 — Emotional Hook (22–30s)
- **22-24s:** Background darkens further (almost pure black). Subtle spotlight glow from top.
- **24-26s:** Cartoon avatar silhouette appears with cinematic rim lighting (amber edge glow).
- **26-28s:** "Technology shouldn't replace artistry." — slide-up
- **28-30s:** "It should elevate it." — slide-up, amber accent

### Scene 5 — Ending / CTA (30–38s)
- **30-33s:** Logo reveal with subtle motion blur trail. "The AI Server" appears.
- **33-36s:** "Cinematic AI Experiences." — slide-up below logo
- **36-38s:** "theaiserver.in" fades in at bottom, elegant and minimal

### Audio
- Cinematic ambient score: layered atmospheric synths, gentle rises/falls, no lyrics
- Crossfade between scenes
- No voiceover — all narration is text-only

## 5. Component Inventory

### `<SlideText>`
- Slide-up animation (40px Y translate + opacity)
- Configurable: text, fontSize, weight, color, delay, duration
- States: hidden (opacity 0, translateY 40px), visible (opacity 1, translateY 0)

### `<AmbientBackground>`
- Warm gradient base with subtle noise texture
- Optional glow overlay (radial gradient, animated opacity)
- Layered for parallax (foreground shapes, mid particles, background gradient)

### `<GeometricArt>`
- Abstract shapes: rectangles, lines, circles
- Slide-in from edges with staggered timing
- Subtle motion: slow rotation, drift

### `<ParticleField>`
- 8-12 particles, small dots or short lines
- Slow upward drift with slight horizontal wobble
- Opacity: 0.2-0.5, warm amber color

### `<CapabilityCard>`
- Rounded rectangle with subtle border
- Abstract icon (geometric representation)
- Fade + scale in with stagger

### `<AvatarSilhouette>`
- Cartoon avatar outline
- Cinematic rim light (amber glow on edges)
- Subtle breathing animation (scale 1.0 → 1.02)

### `<LogoReveal>`
- Logo text with motion blur trail
- Slide-in from right with blur decay
- Clean reveal: blur clears over 20 frames

## 6. Technical Approach

### Framework
- **Rendiv (Remotion)** — React-based programmatic video rendering
- **Canvas via WebGL** — hardware-accelerated rendering at 60fps
- **FFmpeg** — final output encoding

### File Structure
```
my-video-project/src/
├── index.tsx           # Entry point
├── Root.tsx            # Main composition (30s @ 30fps = 900 frames)
├── Root.module.css     # Global styles
├── scenes/
│   ├── Scene1-Opening.tsx
│   ├── Scene2-Philosophy.tsx
│   ├── Scene3-Capabilities.tsx
│   ├── Scene4-Emotional.tsx
│   └── Scene5-Ending.tsx
└── components/
    ├── SlideText.tsx
    ├── AmbientBackground.tsx
    ├── GeometricArt.tsx
    ├── ParticleField.tsx
    ├── CapabilityCard.tsx
    ├── AvatarSilhouette.tsx
    └── LogoReveal.tsx
```

### Performance
- Target: 30fps stable render
- Use `useFrame` for all animations
- Minimize re-renders via `useMemo` on static elements
- Particles and gradients pre-computed where possible

### Audio
- Placeholder ambient track (can be swapped)
- Crossfade via opacity transitions between audio elements
- Note: Rendiv audio support verified before implementation
