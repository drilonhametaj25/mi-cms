import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const ProductGrid: Block = {
  slug: 'productGrid',
  interfaceName: 'ProductGridBlock',
  labels: {
    singular: 'Product Grid',
    plural: 'Product Grids',
  },
  fields: [
    {
      name: 'source',
      type: 'select',
      defaultValue: 'recent',
      options: [
        { label: 'Manual Selection', value: 'manual' },
        { label: 'By Category', value: 'category' },
        { label: 'Featured Products', value: 'featured' },
        { label: 'Recent Products', value: 'recent' },
      ],
      required: true,
    },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'manual',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'product-categories',
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'category',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 8,
      min: 1,
      max: 24,
      admin: {
        condition: (_, siblingData) => siblingData?.source !== 'manual',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'columns',
          type: 'select',
          defaultValue: '4',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
          ],
          admin: {
            width: '50%',
          },
        },
        {
          name: 'gap',
          type: 'select',
          defaultValue: 'md',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'showFilters',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show category filter dropdown',
      },
    },
    {
      name: 'showSort',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show sort options (price, name, date)',
      },
    },
    {
      name: 'showPagination',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show pagination for large product lists',
      },
    },
    spacing,
  ],
}
