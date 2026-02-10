import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const PostGrid: Block = {
  slug: 'postGrid',
  interfaceName: 'PostGridBlock',
  labels: {
    singular: 'Post Grid',
    plural: 'Post Grids',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'manual',
      options: [
        { label: 'Manual Selection', value: 'manual' },
        { label: 'By Category', value: 'category' },
        { label: 'Latest Posts', value: 'latest' },
      ],
    },
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      admin: {
        description: 'Select posts to display',
        condition: (_, siblingData) => siblingData?.source === 'manual',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        description: 'Filter by category',
        condition: (_, siblingData) => siblingData?.source === 'category',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 6,
      min: 1,
      max: 24,
      admin: {
        description: 'Number of posts to display',
        condition: (_, siblingData) => siblingData?.source !== 'manual',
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
      name: 'variant',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default Cards', value: 'default' },
        { label: 'Horizontal Cards', value: 'horizontal' },
        { label: 'Compact', value: 'compact' },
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
    spacing,
  ],
}
