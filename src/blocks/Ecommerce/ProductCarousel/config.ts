import type { Block } from 'payload'

export const ProductCarousel: Block = {
  slug: 'productCarousel',
  labels: {
    singular: 'Product Carousel',
    plural: 'Product Carousels',
  },
  interfaceName: 'ProductCarouselBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Featured Products',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional description text below the heading',
      },
    },
    {
      name: 'selectionType',
      type: 'select',
      defaultValue: 'manual',
      required: true,
      options: [
        { label: 'Manual Selection', value: 'manual' },
        { label: 'By Category', value: 'category' },
        { label: 'Featured Products', value: 'featured' },
        { label: 'On Sale', value: 'sale' },
        { label: 'Latest', value: 'latest' },
      ],
    },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      minRows: 1,
      maxRows: 12,
      filterOptions: {
        status: { equals: 'active' },
      },
      admin: {
        condition: (_, siblingData) => siblingData?.selectionType === 'manual',
        description: 'Select products to display',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'product-categories',
      admin: {
        condition: (_, siblingData) => siblingData?.selectionType === 'category',
        description: 'Select a category to display products from',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 8,
      min: 2,
      max: 12,
      admin: {
        condition: (_, siblingData) => siblingData?.selectionType !== 'manual',
        description: 'Maximum number of products to display',
      },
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
      name: 'autoScroll',
      type: 'checkbox',
      defaultValue: false,
      label: 'Auto-scroll Carousel',
    },
    {
      name: 'scrollInterval',
      type: 'number',
      defaultValue: 5000,
      min: 2000,
      max: 10000,
      admin: {
        condition: (_, siblingData) => siblingData?.autoScroll === true,
        description: 'Auto-scroll interval in milliseconds',
      },
    },
    {
      name: 'showArrows',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Navigation Arrows',
    },
    {
      name: 'showDots',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show Navigation Dots',
    },
  ],
}
