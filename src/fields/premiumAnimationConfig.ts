import type { Field } from 'payload'

/**
 * Premium Animation Configuration Field
 * Extended animation options for premium blocks with Awwwards-level effects
 */
export const premiumAnimationConfig: Field = {
  name: 'anim',
  type: 'group',
  label: 'Premium Animation',
  admin: {
    description: 'Configure advanced scroll-triggered animations',
  },
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      label: 'Enable Animation',
      defaultValue: true,
    },
    {
      name: 'preset',
      type: 'select',
      label: 'Animation Preset',
      defaultValue: 'splitTextReveal',
      options: [
        { label: 'Split Text Reveal', value: 'splitTextReveal' },
        { label: 'Multi-Layer Parallax', value: 'parallaxMultiLayer' },
        { label: 'Stagger Cascade', value: 'staggerCascade' },
        { label: 'Marquee Loop', value: 'marqueeLoop' },
        { label: 'Counter Spring', value: 'counterSpring' },
        { label: 'Clip-Path Wipe', value: 'clipPathWipe' },
        { label: 'Kinetic Scale', value: 'kineticScale' },
        { label: 'Horizontal Pin', value: 'horizontalPin' },
        { label: '3D Tilt', value: 'tilt3D' },
        { label: 'Split Reveal', value: 'splitReveal' },
        { label: 'Video Scrub', value: 'videoScrub' },
        { label: 'Drag Compare', value: 'dragCompare' },
        { label: 'Cinematic Slide', value: 'cinematicSlide' },
        { label: 'Morph Path', value: 'morphPath' },
        { label: 'Progress Track', value: 'progressTrack' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      name: 'intensity',
      type: 'select',
      label: 'Intensity',
      defaultValue: 'medium',
      options: [
        { label: 'Subtle', value: 'subtle' },
        { label: 'Medium', value: 'medium' },
        { label: 'Dramatic', value: 'dramatic' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.enabled !== false,
        description: 'Controls the strength and range of the animation effect',
      },
    },
    {
      name: 'trigger',
      type: 'select',
      label: 'Trigger',
      defaultValue: 'scroll',
      options: [
        { label: 'On Scroll', value: 'scroll' },
        { label: 'On Hover', value: 'hover' },
        { label: 'On Click', value: 'click' },
        { label: 'On Load', value: 'load' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'duration',
          type: 'number',
          label: 'Duration (seconds)',
          defaultValue: 1.2,
          min: 0.1,
          max: 5,
          admin: {
            width: '50%',
            step: 0.1,
            condition: (_, siblingData) => siblingData?.enabled !== false,
          },
        },
        {
          name: 'delay',
          type: 'number',
          label: 'Delay (seconds)',
          defaultValue: 0,
          min: 0,
          max: 3,
          admin: {
            width: '50%',
            step: 0.1,
            condition: (_, siblingData) => siblingData?.enabled !== false,
          },
        },
      ],
    },
    {
      name: 'easing',
      type: 'select',
      label: 'Easing',
      defaultValue: 'power3.out',
      options: [
        { label: 'Power 2 (Smooth)', value: 'power2.out' },
        { label: 'Power 3 (Default)', value: 'power3.out' },
        { label: 'Power 4 (Dramatic)', value: 'power4.out' },
        { label: 'Elastic (Bouncy)', value: 'elastic.out(1, 0.3)' },
        { label: 'Back (Overshoot)', value: 'back.out(1.7)' },
        { label: 'Expo (Aggressive)', value: 'expo.out' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      name: 'scrub',
      type: 'checkbox',
      label: 'Scrub with Scroll',
      defaultValue: false,
      admin: {
        description: 'Sync animation progress with scroll position',
        condition: (_, siblingData) =>
          siblingData?.enabled !== false && siblingData?.trigger === 'scroll',
      },
    },
  ],
}

/**
 * Intensity multipliers for animation values
 */
export const intensityMultipliers = {
  subtle: 0.5,
  medium: 1,
  dramatic: 1.5,
}

/**
 * Get intensity multiplier for animation calculations
 */
export function getIntensityMultiplier(intensity: 'subtle' | 'medium' | 'dramatic'): number {
  return intensityMultipliers[intensity] ?? 1
}
