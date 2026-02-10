/**
 * Animation types for GSAP and Framer Motion configurations
 */

export type EasingType =
  | 'power1.out'
  | 'power2.out'
  | 'power3.out'
  | 'power4.out'
  | 'power1.inOut'
  | 'power2.inOut'
  | 'power3.inOut'
  | 'back.out'
  | 'elastic.out'
  | 'bounce.out'
  | 'expo.out'
  | 'expo.inOut'
  | 'circ.out'
  | 'circ.inOut';

export type AnimationDirection = 'up' | 'down' | 'left' | 'right' | 'none';
export type AnimationTrigger = 'scroll' | 'load' | 'hover' | 'click';

export interface AnimationConfig {
  enabled: boolean;
  trigger: AnimationTrigger;
  direction: AnimationDirection;
  duration: number; // in seconds (0.3 - 2.0)
  delay: number; // in seconds
  easing: EasingType;
  stagger?: number; // for child elements
  scrub?: boolean; // scroll-linked
  pin?: boolean; // pin section during animation
  start?: string; // ScrollTrigger start ("top 80%")
  end?: string; // ScrollTrigger end ("bottom 20%")
  markers?: boolean; // debug markers (dev only)
}

export const DEFAULT_ANIMATION: AnimationConfig = {
  enabled: true,
  trigger: 'scroll',
  direction: 'up',
  duration: 0.8,
  delay: 0,
  easing: 'power3.out',
  stagger: 0.1,
  scrub: false,
  pin: false,
  start: 'top 85%',
  end: 'bottom 15%',
  markers: false,
};

// Preset animations for common use cases
export type AnimationPreset =
  | 'fadeIn'
  | 'fadeInUp'
  | 'fadeInDown'
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'scaleIn'
  | 'slideInUp'
  | 'slideInDown'
  | 'slideInLeft'
  | 'slideInRight'
  | 'textReveal'
  | 'clipReveal'
  | 'parallax'
  | 'stagger';

export interface AnimationPresetConfig extends Partial<AnimationConfig> {
  name: AnimationPreset;
}
