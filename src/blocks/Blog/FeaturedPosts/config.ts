import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const FeaturedPosts: Block = {
  slug: 'featuredPosts',
  interfaceName: 'FeaturedPostsBlock',
  labels: {
    singular: 'Featured Posts',
    plural: 'Featured Posts',
  },
  fields: [
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 5,
      required: true,
      admin: {
        description: 'Select posts to feature (max 5)',
      },
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'hero-side',
      options: [
        { label: 'Hero + Sidebar', value: 'hero-side' },
        { label: 'Hero + Stack', value: 'hero-stack' },
        { label: 'Grid', value: 'grid' },
      ],
    },
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Featured Posts',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showExcerpt',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showAuthor',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showDate',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
        {
          name: 'showCategory',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
      ],
    },
    spacing,
  ],
}
