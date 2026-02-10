import type { AnimationPreset, AnimationPresetConfig } from '@/types/shared/animations';

/**
 * Animation preset configurations
 * Each preset defines initial state (from) and final state (to)
 */
export interface PresetAnimation {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  scrollTrigger?: ScrollTrigger.Vars;
}

// Base animation values
const FADE_DISTANCE = 60;
const SLIDE_DISTANCE = 100;
const SCALE_FROM = 0.85;

export const animationPresets: Record<AnimationPreset, PresetAnimation> = {
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.8 },
  },

  fadeInUp: {
    from: { opacity: 0, y: FADE_DISTANCE },
    to: { opacity: 1, y: 0, duration: 0.8 },
  },

  fadeInDown: {
    from: { opacity: 0, y: -FADE_DISTANCE },
    to: { opacity: 1, y: 0, duration: 0.8 },
  },

  fadeInLeft: {
    from: { opacity: 0, x: -FADE_DISTANCE },
    to: { opacity: 1, x: 0, duration: 0.8 },
  },

  fadeInRight: {
    from: { opacity: 0, x: FADE_DISTANCE },
    to: { opacity: 1, x: 0, duration: 0.8 },
  },

  scaleIn: {
    from: { opacity: 0, scale: SCALE_FROM },
    to: { opacity: 1, scale: 1, duration: 0.8 },
  },

  slideInUp: {
    from: { y: SLIDE_DISTANCE, clipPath: 'inset(100% 0 0 0)' },
    to: { y: 0, clipPath: 'inset(0% 0 0 0)', duration: 1 },
  },

  slideInDown: {
    from: { y: -SLIDE_DISTANCE, clipPath: 'inset(0 0 100% 0)' },
    to: { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1 },
  },

  slideInLeft: {
    from: { x: -SLIDE_DISTANCE, clipPath: 'inset(0 100% 0 0)' },
    to: { x: 0, clipPath: 'inset(0 0% 0 0)', duration: 1 },
  },

  slideInRight: {
    from: { x: SLIDE_DISTANCE, clipPath: 'inset(0 0 0 100%)' },
    to: { x: 0, clipPath: 'inset(0 0 0 0%)', duration: 1 },
  },

  textReveal: {
    from: { opacity: 0, y: '100%' },
    to: { opacity: 1, y: '0%', duration: 0.6, stagger: 0.02 },
  },

  clipReveal: {
    from: { clipPath: 'inset(0 100% 0 0)' },
    to: { clipPath: 'inset(0 0% 0 0)', duration: 1.2 },
  },

  parallax: {
    from: { y: 0 },
    to: { y: -100, ease: 'none' },
    scrollTrigger: {
      scrub: true,
      start: 'top bottom',
      end: 'bottom top',
    },
  },

  stagger: {
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
  },
};

/**
 * Get preset by name with optional overrides
 */
export function getPreset(
  name: AnimationPreset,
  overrides?: Partial<PresetAnimation>,
): PresetAnimation {
  const preset = animationPresets[name];
  if (!overrides) return preset;

  return {
    from: { ...preset.from, ...overrides.from },
    to: { ...preset.to, ...overrides.to },
    scrollTrigger: overrides.scrollTrigger
      ? { ...preset.scrollTrigger, ...overrides.scrollTrigger }
      : preset.scrollTrigger,
  };
}

/**
 * Create stagger configuration for children
 */
export function createStagger(
  amount: number = 0.1,
  from: 'start' | 'end' | 'center' | 'edges' | 'random' = 'start',
): gsap.StaggerVars {
  return {
    amount,
    from,
  };
}

/**
 * Create ScrollTrigger configuration
 */
export function createScrollTrigger(
  trigger: string | Element,
  options?: Partial<ScrollTrigger.Vars>,
): ScrollTrigger.Vars {
  return {
    trigger,
    start: 'top 85%',
    end: 'bottom 15%',
    toggleActions: 'play none none reverse',
    ...options,
  };
}

export type { AnimationPreset, AnimationPresetConfig };
