import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const PostCarousel: Block = {
  slug: 'postCarousel',
  interfaceName: 'PostCarouselBlock',
  labels: {
    singular: 'Post Carousel',
    plural: 'Post Carousels',
  },
  fields: [
    {
      name: 'source',
      type: 'select',
      defaultValue: 'recent',
      options: [
        { label: 'Manual Selection', value: 'manual' },
        { label: 'Recent Posts', value: 'recent' },
        { label: 'By Category', value: 'category' },
      ],
      required: true,
    },
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'manual',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'category',
      },
    },
    {
      name: 'count',
      type: 'number',
      defaultValue: 6,
      min: 3,
      max: 12,
      admin: {
        condition: (_, siblingData) => siblingData?.source !== 'manual',
        description: 'Number of posts to show',
      },
    },
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Latest Posts',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'autoplay',
          type: 'checkbox',
          defaultValue: false,
          admin: { width: '33%' },
        },
        {
          name: 'showDots',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showArrows',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'autoplaySpeed',
      type: 'number',
      defaultValue: 5000,
      min: 2000,
      max: 10000,
      admin: {
        condition: (_, siblingData) => siblingData?.autoplay,
        description: 'Autoplay speed in milliseconds',
      },
    },
    spacing,
  ],
}
