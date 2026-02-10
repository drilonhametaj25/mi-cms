import type { Block } from 'payload'
import { link } from '@/fields/link'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const StaggeredGrid: Block = {
  slug: 'stagGrid',
  interfaceName: 'StaggeredGridBlock',
  dbName: 'stag_grid',
  labels: {
    singular: 'Staggered Grid',
    plural: 'Staggered Grids',
  },
  imageURL: '/blocks/staggered-grid.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Grid Items',
      required: true,
      minRows: 2,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        link({
          appearances: false,
        }),
      ],
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Columns',
      defaultValue: '3',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
        { label: '5 Columns', value: '5' },
      ],
    },
    {
      name: 'staggerDirection',
      type: 'select',
      label: 'Stagger Direction',
      defaultValue: 'top-left',
      admin: {
        description: 'Direction from which items will appear',
      },
      options: [
        { label: 'From Top-Left', value: 'top-left' },
        { label: 'From Top-Right', value: 'top-right' },
        { label: 'From Bottom-Left', value: 'bottom-left' },
        { label: 'From Bottom-Right', value: 'bottom-right' },
        { label: 'From Center', value: 'center' },
        { label: 'Random', value: 'random' },
      ],
    },
    {
      name: 'staggerDelay',
      type: 'number',
      label: 'Stagger Delay (seconds)',
      defaultValue: 0.08,
      min: 0.02,
      max: 0.3,
      admin: {
        step: 0.01,
      },
    },
    {
      name: 'itemAnimation',
      type: 'select',
      label: 'Item Animation',
      defaultValue: 'fadeIn',
      options: [
        { label: 'Fade In', value: 'fadeIn' },
        { label: 'Scale In', value: 'scaleIn' },
        { label: 'Slide In', value: 'slideIn' },
        { label: 'Flip In', value: 'flipIn' },
      ],
    },
    {
      name: 'hoverEffect',
      type: 'select',
      label: 'Hover Effect',
      defaultValue: 'scale',
      options: [
        { label: 'Scale', value: 'scale' },
        { label: 'Lift (Shadow)', value: 'lift' },
        { label: 'Glow', value: 'glow' },
        { label: 'None', value: 'none' },
      ],
    },
    spacing,
    premiumAnimationConfig,
  ],
}
