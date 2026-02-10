// Premium Blocks - Awwwards-level animated components
// Each block has: config.ts (Payload), Component.tsx (wrapper), [Name]Core.tsx (animation logic)

// Batch 1: Core Effects
import { AnimatedHero } from './AnimatedHero/config'
import { ParallaxSection } from './ParallaxSection/config'
import { StaggeredGrid } from './StaggeredGrid/config'
import { Marquee } from './Marquee/config'
import { Counter } from './Counter/config'

// Batch 2: Visual Effects
import { ImageReveal } from './ImageReveal/config'
import { KineticTypography } from './KineticTypography/config'
import { HorizontalScroll } from './HorizontalScroll/config'
import { TiltCard } from './TiltCard/config'
import { SplitScreen } from './SplitScreen/config'

// Batch 3: Interactive
import { VideoShowcase } from './VideoShowcase/config'
import { BeforeAfter } from './BeforeAfter/config'
import { InteractiveSlider } from './InteractiveSlider/config'
import { MorphingSVG } from './MorphingSVG/config'
import { ScrollProgress } from './ScrollProgress/config'

// Re-export configs
export {
  AnimatedHero,
  ParallaxSection,
  StaggeredGrid,
  Marquee,
  Counter,
  ImageReveal,
  KineticTypography,
  HorizontalScroll,
  TiltCard,
  SplitScreen,
  VideoShowcase,
  BeforeAfter,
  InteractiveSlider,
  MorphingSVG,
  ScrollProgress,
}

// Re-export components
export { AnimatedHeroBlock } from './AnimatedHero/Component'
export { ParallaxSectionBlock } from './ParallaxSection/Component'
export { StaggeredGridBlock } from './StaggeredGrid/Component'
export { MarqueeBlock } from './Marquee/Component'
export { CounterBlock } from './Counter/Component'
export { ImageRevealBlock } from './ImageReveal/Component'
export { KineticTypographyBlock } from './KineticTypography/Component'
export { HorizontalScrollBlock } from './HorizontalScroll/Component'
export { TiltCardBlock } from './TiltCard/Component'
export { SplitScreenBlock } from './SplitScreen/Component'
export { VideoShowcaseBlock } from './VideoShowcase/Component'
export { BeforeAfterBlock } from './BeforeAfter/Component'
export { InteractiveSliderBlock } from './InteractiveSlider/Component'
export { MorphingSVGBlock } from './MorphingSVG/Component'
export { ScrollProgressBlock } from './ScrollProgress/Component'

// All Premium Block configs for Payload
export const premiumBlocks = [
  // Batch 1
  AnimatedHero,
  ParallaxSection,
  StaggeredGrid,
  Marquee,
  Counter,
  // Batch 2
  ImageReveal,
  KineticTypography,
  HorizontalScroll,
  TiltCard,
  SplitScreen,
  // Batch 3
  VideoShowcase,
  BeforeAfter,
  InteractiveSlider,
  MorphingSVG,
  ScrollProgress,
]
