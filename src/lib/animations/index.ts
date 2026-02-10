// GSAP configuration and utilities
export {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  getAnimationDuration,
  createAnimationContext,
  killAllScrollTriggers,
  refreshScrollTrigger,
} from './gsap-config';

// Animation presets
export {
  animationPresets,
  getPreset,
  createStagger,
  createScrollTrigger,
  type PresetAnimation,
} from './presets';

// React hooks
export {
  useGSAP,
  usePrefersReducedMotion,
  useScrollTrigger,
  useParallax,
  useTextReveal,
  useStaggerChildren,
  useHoverAnimation,
  useMagnetic,
  useAnimateOnView,
} from './hooks';

// Re-export types
export type {
  AnimationConfig,
  AnimationDirection,
  AnimationPreset,
  AnimationPresetConfig,
  AnimationTrigger,
  EasingType,
} from '@/types/shared/animations';
