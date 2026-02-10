import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const LogoCloud: Block = {
  slug: 'logoCloud',
  interfaceName: 'LogoCloudBlock',
  labels: {
    singular: 'Logo Cloud',
    plural: 'Logo Clouds',
  },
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
      name: 'logos',
      type: 'array',
      label: 'Logos',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          label: 'Company Name',
          required: true,
          admin: {
            description: 'Used for alt text accessibility',
          },
        },
        {
          name: 'url',
          type: 'text',
          label: 'Link URL (optional)',
        },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Display Style',
      defaultValue: 'grid',
      options: [
        { label: 'Grid', value: 'grid' },
        { label: 'Inline', value: 'inline' },
        { label: 'Marquee', value: 'marquee' },
      ],
    },
    {
      name: 'grayscale',
      type: 'checkbox',
      label: 'Grayscale Logos',
      defaultValue: true,
      admin: {
        description: 'Display logos in grayscale, color on hover',
      },
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Columns (Grid)',
      defaultValue: '4',
      options: [
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
        { label: '5 Columns', value: '5' },
        { label: '6 Columns', value: '6' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.style === 'grid',
      },
    },
    spacing,
    animationConfig,
  ],
}
