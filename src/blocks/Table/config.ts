import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Table: Block = {
  slug: 'table',
  interfaceName: 'TableBlock',
  labels: {
    singular: 'Table',
    plural: 'Tables',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Table Title',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Table Caption',
      admin: {
        description: 'Optional description shown below the table',
      },
    },
    {
      name: 'headers',
      type: 'array',
      label: 'Column Headers',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Header Label',
          required: true,
        },
        {
          name: 'align',
          type: 'select',
          label: 'Alignment',
          defaultValue: 'left',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      label: 'Table Rows',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'cells',
          type: 'array',
          label: 'Cells',
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Cell Value',
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'striped',
          type: 'checkbox',
          label: 'Striped Rows',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'bordered',
          type: 'checkbox',
          label: 'Bordered',
          defaultValue: false,
          admin: { width: '33%' },
        },
        {
          name: 'compact',
          type: 'checkbox',
          label: 'Compact',
          defaultValue: false,
          admin: { width: '33%' },
        },
      ],
    },
    spacing,
    animationConfig,
  ],
}
