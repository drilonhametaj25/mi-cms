import type { Block } from 'payload'
import {
  lexicalEditor,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const FAQ: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: {
    singular: 'FAQ',
    plural: 'FAQs',
  },
  imageURL: '/blocks/faq.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Section Subtitle',
    },
    {
      name: 'items',
      type: 'array',
      label: 'FAQ Items',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Question',
          required: true,
        },
        {
          name: 'answer',
          type: 'richText',
          label: 'Answer',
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
      type: 'row',
      fields: [
        {
          name: 'allowMultiple',
          type: 'checkbox',
          label: 'Allow Multiple Open',
          defaultValue: false,
          admin: {
            width: '50%',
            description: 'Allow multiple items to be open at once',
          },
        },
        {
          name: 'generateSchema',
          type: 'checkbox',
          label: 'Generate FAQ Schema',
          defaultValue: true,
          admin: {
            width: '50%',
            description: 'Generate JSON-LD FAQPage schema for SEO',
          },
        },
      ],
    },
    spacing,
    animationConfig,
  ],
}
