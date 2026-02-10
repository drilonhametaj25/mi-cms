import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const Divider: Block = {
  slug: 'divider',
  interfaceName: 'DividerBlock',
  labels: {
    singular: 'Divider',
    plural: 'Dividers',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          label: 'Style',
          defaultValue: 'line',
          options: [
            { label: 'Line', value: 'line' },
            { label: 'Dashed', value: 'dashed' },
            { label: 'Dotted', value: 'dotted' },
            { label: 'Double', value: 'double' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'width',
          type: 'select',
          label: 'Width',
          defaultValue: 'full',
          options: [
            { label: 'Full', value: 'full' },
            { label: '3/4', value: 'threequarters' },
            { label: 'Half', value: 'half' },
            { label: 'Quarter', value: 'quarter' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'color',
      type: 'text',
      label: 'Color',
      defaultValue: 'border-gray-200',
      admin: {
        description: 'Tailwind border class (e.g., border-gray-200, border-primary)',
      },
    },
    spacing,
  ],
}
