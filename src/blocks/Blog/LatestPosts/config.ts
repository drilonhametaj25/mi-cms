import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const LatestPosts: Block = {
  slug: 'latestPosts',
  interfaceName: 'LatestPostsBlock',
  labels: {
    singular: 'Latest Posts',
    plural: 'Latest Posts',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Latest Posts',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 6,
      min: 1,
      max: 12,
      admin: {
        description: 'Number of posts to display (1-12)',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        description: 'Filter by category (optional)',
      },
    },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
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
    {
      name: 'showReadMore',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show "View All" link',
    },
    {
      name: 'readMoreLink',
      type: 'text',
      defaultValue: '/blog',
      admin: {
        condition: (_, siblingData) => siblingData?.showReadMore,
      },
    },
    spacing,
  ],
}
