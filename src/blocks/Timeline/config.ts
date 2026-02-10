import type { Block } from 'payload'
import {
  lexicalEditor,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Timeline: Block = {
  slug: 'timeline',
  interfaceName: 'TimelineBlock',
  labels: {
    singular: 'Timeline',
    plural: 'Timelines',
  },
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
      name: 'events',
      type: 'array',
      label: 'Timeline Events',
      required: true,
      minRows: 2,
      fields: [
        {
          name: 'date',
          type: 'text',
          label: 'Date/Period',
          required: true,
          admin: {
            description: 'e.g., "2024", "January 2024", "Q1 2024"',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Event Title',
          required: true,
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Description',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
        },
        {
          name: 'icon',
          type: 'text',
          label: 'Icon (optional)',
          admin: {
            description: 'Heroicon name or emoji',
          },
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Image (optional)',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'orientation',
      type: 'select',
      label: 'Orientation',
      defaultValue: 'vertical',
      options: [
        { label: 'Vertical', value: 'vertical' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
    {
      name: 'alternating',
      type: 'checkbox',
      label: 'Alternating Layout',
      defaultValue: true,
      admin: {
        description: 'Alternate events left/right (vertical only)',
        condition: (_, siblingData) => siblingData?.orientation === 'vertical',
      },
    },
    spacing,
    animationConfig,
  ],
}
