import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const Marquee: Block = {
  slug: 'marquee',
  interfaceName: 'MarqueeBlock',
  labels: {
    singular: 'Marquee',
    plural: 'Marquees',
  },
  imageURL: '/blocks/marquee.png',
  fields: [
    {
      name: 'contentType',
      type: 'select',
      label: 'Content Type',
      defaultValue: 'text',
      options: [
        { label: 'Text Items', value: 'text' },
        { label: 'Images', value: 'images' },
        { label: 'Mixed', value: 'mixed' },
      ],
    },
    {
      name: 'textItems',
      type: 'array',
      label: 'Text Items',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.contentType === 'text' || siblingData?.contentType === 'mixed',
      },
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
        },
        {
          name: 'highlight',
          type: 'checkbox',
          label: 'Highlight (different style)',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'images',
      type: 'array',
      label: 'Images',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.contentType === 'images' || siblingData?.contentType === 'mixed',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'alt',
          type: 'text',
          label: 'Alt Text',
        },
      ],
    },
    {
      name: 'direction',
      type: 'select',
      label: 'Direction',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
        { label: 'Up', value: 'up' },
        { label: 'Down', value: 'down' },
      ],
    },
    {
      name: 'speed',
      type: 'select',
      label: 'Speed',
      defaultValue: 'medium',
      options: [
        { label: 'Slow', value: 'slow' },
        { label: 'Medium', value: 'medium' },
        { label: 'Fast', value: 'fast' },
      ],
    },
    {
      name: 'pauseOnHover',
      type: 'checkbox',
      label: 'Pause on Hover',
      defaultValue: true,
    },
    {
      name: 'gap',
      type: 'number',
      label: 'Gap Between Items (px)',
      defaultValue: 48,
      min: 16,
      max: 200,
    },
    {
      name: 'duplicateCount',
      type: 'number',
      label: 'Duplicate Count',
      defaultValue: 2,
      min: 1,
      max: 5,
      admin: {
        description: 'Number of times to duplicate items for seamless loop',
      },
    },
    {
      name: 'separator',
      type: 'text',
      label: 'Separator Character',
      defaultValue: '•',
      admin: {
        condition: (_, siblingData) => siblingData?.contentType === 'text',
        description: 'Character between text items (e.g., •, /, —)',
      },
    },
    {
      name: 'textSize',
      type: 'select',
      label: 'Text Size',
      defaultValue: 'large',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.contentType === 'text' || siblingData?.contentType === 'mixed',
      },
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
        { label: 'Extra Large', value: 'xlarge' },
      ],
    },
    {
      name: 'strokeText',
      type: 'checkbox',
      label: 'Stroke/Outline Text',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) =>
          siblingData?.contentType === 'text' || siblingData?.contentType === 'mixed',
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
