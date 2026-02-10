import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const CartBlock: Block = {
  slug: 'cartBlock',
  interfaceName: 'CartBlockType',
  labels: {
    singular: 'Cart Block',
    plural: 'Cart Blocks',
  },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'page',
      options: [
        { label: 'Full Page', value: 'page' },
        { label: 'Compact', value: 'compact' },
        { label: 'Mini Cart', value: 'mini' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showThumbnails',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showQuantityControls',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showSubtotal',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'emptyCartMessage',
      type: 'text',
      defaultValue: 'Your cart is empty',
    },
    {
      name: 'checkoutLink',
      type: 'text',
      defaultValue: '/checkout',
      admin: {
        description: 'URL for the checkout page',
      },
    },
    spacing,
  ],
}
