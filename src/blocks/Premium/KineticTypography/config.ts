import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const KineticTypography: Block = {
  slug: 'kineticTypo',
  interfaceName: 'KineticTypographyBlock',
  dbName: 'kinetic_typo',
  labels: {
    singular: 'Kinetic Typography',
    plural: 'Kinetic Typography',
  },
  imageURL: '/blocks/kinetic-typography.png',
  fields: [
    {
      name: 'text',
      type: 'text',
      required: true,
      admin: {
        description: 'The text to animate',
      },
    },
    {
      name: 'style',
      type: 'select',
      label: 'Animation Style',
      defaultValue: 'scale',
      options: [
        { label: 'Scale (Grow In)', value: 'scale' },
        { label: 'Rotate (Spin In)', value: 'rotate' },
        { label: 'Wave (Sine Wave)', value: 'wave' },
        { label: 'Scatter (Explode In)', value: 'scatter' },
        { label: 'Typewriter', value: 'typewriter' },
        { label: 'Glitch', value: 'glitch' },
        { label: 'Blur Reveal', value: 'blur' },
      ],
    },
    {
      name: 'splitBy',
      type: 'select',
      label: 'Split Text By',
      defaultValue: 'chars',
      options: [
        { label: 'Characters', value: 'chars' },
        { label: 'Words', value: 'words' },
        { label: 'Lines', value: 'lines' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'textSize',
          type: 'select',
          label: 'Text Size',
          defaultValue: 'xlarge',
          admin: { width: '50%' },
          options: [
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
            { label: 'Extra Large', value: 'xlarge' },
            { label: 'Display', value: 'display' },
          ],
        },
        {
          name: 'textAlign',
          type: 'select',
          label: 'Text Alignment',
          defaultValue: 'center',
          admin: { width: '50%' },
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
      ],
    },
    {
      name: 'scrubbed',
      type: 'checkbox',
      label: 'Sync with Scroll',
      defaultValue: false,
      admin: {
        description: 'Animation progress synced with scroll position',
      },
    },
    {
      name: 'loop',
      type: 'checkbox',
      label: 'Loop Animation',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) => !siblingData?.scrubbed,
      },
    },
    {
      name: 'staggerDelay',
      type: 'number',
      label: 'Stagger Delay (seconds)',
      defaultValue: 0.03,
      min: 0.01,
      max: 0.2,
      admin: {
        step: 0.01,
      },
    },
    {
      name: 'textColor',
      type: 'text',
      label: 'Text Color (optional)',
      admin: {
        description: 'Leave empty for default. Use hex color (e.g., #ff0000)',
      },
    },
    {
      name: 'highlightWords',
      type: 'array',
      label: 'Highlight Words',
      admin: {
        description: 'Words to highlight with accent color',
      },
      fields: [
        {
          name: 'word',
          type: 'text',
          required: true,
        },
      ],
    },
    spacing,
    premiumAnimationConfig,
  ],
}
