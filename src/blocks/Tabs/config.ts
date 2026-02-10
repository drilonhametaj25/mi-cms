import type { Block } from 'payload'
import {
  lexicalEditor,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Tabs: Block = {
  slug: 'tabs',
  interfaceName: 'TabsBlock',
  labels: {
    singular: 'Tabs',
    plural: 'Tabs Sections',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'tabs',
      type: 'array',
      label: 'Tabs',
      required: true,
      minRows: 2,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Tab Label',
          required: true,
        },
        {
          name: 'icon',
          type: 'text',
          label: 'Icon (optional)',
          admin: {
            description: 'Heroicon name (e.g., home, user, cog)',
          },
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Tab Content',
          required: true,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
        },
      ],
    },
    {
      name: 'defaultTab',
      type: 'number',
      label: 'Default Active Tab',
      defaultValue: 0,
      admin: {
        description: 'Zero-based index of the default active tab',
      },
    },
    spacing,
    animationConfig,
  ],
}
