// my-video-project/src/index.tsx
import { setRootComponent, Composition } from '@rendiv/core';
import { Root } from './Root';

// Register root component and composition - both must execute as side effects
setRootComponent(() => Root);

// Force the Composition to be imported (non-default) so Vite can't tree-shake it
// We use a side-effect export that references Composition directly
const _composition = <Composition
  id="Root"
  component={Root}
  durationInFrames={1140}
  fps={30}
  width={1920}
  height={1080}
/>;

// Use window to force inclusion and avoid tree-shaking
if (typeof window !== 'undefined') {
  (window as any).__rendiv_composition = _composition;
  (window as any).__rendiv_setRootComponent = setRootComponent;
  (window as any).__rendiv_Root = Root;
}

// Declare the export to satisfy module semantics
export default null;