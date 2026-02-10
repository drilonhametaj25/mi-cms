import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const ProductShowcase: Block = {
  slug: 'prodShowcase',
  interfaceName: 'ProductShowcaseBlock',
  labels: {
    singular: 'Product Showcase',
    plural: 'Product Showcases',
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
      defaultValue: 'split',
      options: [
        { label: 'Hero (Full Width)', value: 'hero' },
        { label: 'Split (Image + Content)', value: 'split' },
        { label: 'Gallery Focus', value: 'gallery' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showGallery',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showDescription',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showAddToCart',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showRelated',
          type: 'checkbox',
          defaultValue: false,
          label: 'Show Related',
          admin: { width: '25%' },
        },
      ],
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'transparent',
      options: [
        { label: 'Transparent', value: 'transparent' },
        { label: 'Muted', value: 'muted' },
        { label: 'Primary', value: 'primary' },
        { label: 'Secondary', value: 'secondary' },
      ],
    },
    spacing,
  ],
}
