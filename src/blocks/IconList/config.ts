import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const IconList: Block = {
  slug: 'iconList',
  interfaceName: 'IconListBlock',
  labels: {
    singular: 'Icon List',
    plural: 'Icon Lists',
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
      name: 'items',
      type: 'array',
      label: 'List Items',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'icon',
          type: 'text',
          label: 'Icon',
          required: true,
          admin: {
            description: 'Heroicon name (e.g., check, star, heart) or emoji',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      defaultValue: 'list',
      options: [
        { label: 'List', value: 'list' },
        { label: 'Grid (2 columns)', value: 'grid-2' },
        { label: 'Grid (3 columns)', value: 'grid-3' },
        { label: 'Grid (4 columns)', value: 'grid-4' },
      ],
    },
    {
      name: 'iconStyle',
      type: 'select',
      label: 'Icon Style',
      defaultValue: 'circle',
      options: [
        { label: 'Circle Background', value: 'circle' },
        { label: 'Square Background', value: 'square' },
        { label: 'No Background', value: 'none' },
      ],
    },
    {
      name: 'iconColor',
      type: 'select',
      label: 'Icon Color',
      defaultValue: 'primary',
      options: [
        { label: 'Primary', value: 'primary' },
        { label: 'Success', value: 'success' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Gray', value: 'gray' },
      ],
    },
    spacing,
    animationConfig,
  ],
}
