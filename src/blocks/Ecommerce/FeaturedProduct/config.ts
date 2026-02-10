import type { Block } from 'payload'

export const FeaturedProduct: Block = {
  slug: 'featuredProduct',
  labels: {
    singular: 'Featured Product',
    plural: 'Featured Products',
  },
  interfaceName: 'FeaturedProductBlock',
  fields: [
    {
      name: 'product',
      type: 'relationship',
      relationTo: 'products',
      required: true,
      filterOptions: {
        status: { equals: 'active' },
      },
      admin: {
        description: 'Select the product to feature',
      },
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'imageLeft',
      options: [
        { label: 'Image Left', value: 'imageLeft' },
        { label: 'Image Right', value: 'imageRight' },
        { label: 'Image Top', value: 'imageTop' },
        { label: 'Full Width', value: 'fullWidth' },
      ],
      admin: {
        description: 'Choose the layout style',
      },
    },
    {
      name: 'showDescription',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Description',
    },
    {
      name: 'showPrice',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Price',
    },
    {
      name: 'showAddToCart',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Add to Cart Button',
    },
    {
      name: 'customHeading',
      type: 'text',
      admin: {
        description: 'Optional custom heading (leave empty to use product name)',
      },
    },
    {
      name: 'customDescription',
      type: 'textarea',
      admin: {
        description: 'Optional custom description (leave empty to use product description)',
      },
    },
    {
      name: 'ctaText',
      type: 'text',
      defaultValue: 'View Product',
      admin: {
        description: 'Call-to-action button text',
      },
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Muted', value: 'muted' },
        { label: 'Primary', value: 'primary' },
        { label: 'Dark', value: 'dark' },
      ],
    },
  ],
}
