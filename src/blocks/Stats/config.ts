import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Stats: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: {
    singular: 'Stats',
    plural: 'Stats Sections',
  },
  imageURL: '/blocks/stats.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Statistics',
      required: true,
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Value',
              required: true,
              admin: { width: '40%', description: 'e.g., 100, 5000, 99.9' },
            },
            {
              name: 'prefix',
              type: 'text',
              label: 'Prefix',
              admin: { width: '30%', description: 'e.g., $, €, +' },
            },
            {
              name: 'suffix',
              type: 'text',
              label: 'Suffix',
              admin: { width: '30%', description: 'e.g., %, K, M, +' },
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
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'layout',
          type: 'select',
          label: 'Layout',
          defaultValue: 'row',
          options: [
            { label: 'Row', value: 'row' },
            { label: 'Grid', value: 'grid' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'animated',
          type: 'checkbox',
          label: 'Animate Numbers',
          defaultValue: true,
          admin: { width: '50%' },
        },
      ],
    },
    spacing,
    animationConfig,
  ],
}
