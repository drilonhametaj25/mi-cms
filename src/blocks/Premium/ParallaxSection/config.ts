import type { Block } from 'payload'
import {
  lexicalEditor,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const ParallaxSection: Block = {
  slug: 'parallax',
  interfaceName: 'ParallaxSectionBlock',
  dbName: 'parallax',
  labels: {
    singular: 'Parallax Section',
    plural: 'Parallax Sections',
  },
  imageURL: '/blocks/parallax-section.png',
  fields: [
    {
      name: 'layers',
      type: 'array',
      label: 'Parallax Layers',
      required: true,
      minRows: 1,
      maxRows: 5,
      admin: {
        description: 'Add multiple layers with different parallax depths',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'depth',
              type: 'number',
              label: 'Parallax Depth',
              defaultValue: 0.5,
              min: 0.1,
              max: 1,
              admin: {
                width: '50%',
                step: 0.1,
                description: '0.1 = slow, 1.0 = fast',
              },
            },
            {
              name: 'zIndex',
              type: 'number',
              label: 'Layer Order (z-index)',
              defaultValue: 0,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'scale',
          type: 'number',
          label: 'Initial Scale',
          defaultValue: 1.1,
          min: 1,
          max: 1.5,
          admin: {
            step: 0.1,
            description: 'Slight scale to prevent edge visibility during parallax',
          },
        },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Center Content',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    {
      name: 'contentPosition',
      type: 'select',
      label: 'Content Position',
      defaultValue: 'center',
      options: [
        { label: 'Top', value: 'top' },
        { label: 'Center', value: 'center' },
        { label: 'Bottom', value: 'bottom' },
      ],
    },
    {
      name: 'height',
      type: 'select',
      label: 'Section Height',
      defaultValue: 'viewport',
      options: [
        { label: 'Full Viewport', value: 'viewport' },
        { label: '150% Viewport', value: '150vh' },
        { label: '200% Viewport', value: '200vh' },
      ],
    },
    {
      name: 'overlay',
      type: 'checkbox',
      label: 'Add Dark Overlay',
      defaultValue: false,
    },
    {
      name: 'overlayOpacity',
      type: 'number',
      label: 'Overlay Opacity (%)',
      defaultValue: 30,
      min: 0,
      max: 100,
      admin: {
        condition: (_, siblingData) => siblingData?.overlay,
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
