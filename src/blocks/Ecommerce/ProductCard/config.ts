import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const ProductCard: Block = {
  slug: 'productCard',
  interfaceName: 'ProductCardBlock',
  labels: {
    singular: 'Product Card',
    plural: 'Product Cards',
  },
  fields: [
    {
      name: 'product',
      type: 'relationship',
      relationTo: 'products',
      required: true,
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'detailed',
      options: [
        { label: 'Minimal', value: 'minimal' },
        { label: 'Detailed', value: 'detailed' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showPrice',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showAddToCart',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showQuickView',
          type: 'checkbox',
          defaultValue: false,
          admin: { width: '33%' },
        },
      ],
    },
    spacing,
  ],
}
