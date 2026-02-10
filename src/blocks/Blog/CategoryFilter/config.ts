import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const CategoryFilterBlock: Block = {
  slug: 'categoryFilter',
  interfaceName: 'CategoryFilterBlock',
  labels: {
    singular: 'Category Filter',
    plural: 'Category Filters',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Categories',
    },
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'pills',
      options: [
        { label: 'Pills', value: 'pills' },
        { label: 'List', value: 'list' },
        { label: 'Dropdown', value: 'dropdown' },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        description: 'Select categories to display (leave empty to show all)',
      },
    },
    {
      name: 'showAll',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show "All" option',
    },
    {
      name: 'showCounts',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show post counts',
    },
    spacing,
  ],
}
