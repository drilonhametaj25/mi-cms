import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const Counter: Block = {
  slug: 'counter',
  interfaceName: 'CounterBlock',
  labels: {
    singular: 'Counter',
    plural: 'Counters',
  },
  imageURL: '/blocks/counter.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'counters',
      type: 'array',
      label: 'Counters',
      required: true,
      minRows: 1,
      maxRows: 8,
      fields: [
        {
          name: 'value',
          type: 'number',
          label: 'Value',
          required: true,
          admin: {
            description: 'The number to count to',
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'prefix',
              type: 'text',
              label: 'Prefix',
              admin: {
                width: '50%',
                description: 'e.g., $, €, +',
              },
            },
            {
              name: 'suffix',
              type: 'text',
              label: 'Suffix',
              admin: {
                width: '50%',
                description: 'e.g., %, K, M, +',
              },
            },
          ],
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          label: 'Description',
        },
        {
          name: 'decimals',
          type: 'number',
          label: 'Decimal Places',
          defaultValue: 0,
          min: 0,
          max: 3,
        },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      defaultValue: 'row',
      options: [
        { label: 'Row', value: 'row' },
        { label: 'Grid (2 columns)', value: 'grid-2' },
        { label: 'Grid (3 columns)', value: 'grid-3' },
        { label: 'Grid (4 columns)', value: 'grid-4' },
      ],
    },
    {
      name: 'easing',
      type: 'select',
      label: 'Counting Easing',
      defaultValue: 'easeOut',
      options: [
        { label: 'Linear', value: 'linear' },
        { label: 'Ease Out (Smooth)', value: 'easeOut' },
        { label: 'Spring (Bouncy)', value: 'spring' },
      ],
    },
    {
      name: 'countDuration',
      type: 'number',
      label: 'Count Duration (seconds)',
      defaultValue: 2,
      min: 0.5,
      max: 5,
      admin: {
        step: 0.5,
      },
    },
    {
      name: 'staggerStart',
      type: 'checkbox',
      label: 'Stagger Counter Start',
      defaultValue: true,
      admin: {
        description: 'Start each counter with a slight delay',
      },
    },
    {
      name: 'showDividers',
      type: 'checkbox',
      label: 'Show Dividers',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) => siblingData?.layout === 'row',
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
