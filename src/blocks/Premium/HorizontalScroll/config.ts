import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  LinkFeature,
  HeadingFeature,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'

export const HorizontalScroll: Block = {
  slug: 'hScroll',
  interfaceName: 'HorizontalScrollBlock',
  dbName: 'h_scroll',
  labels: {
    singular: 'Horizontal Scroll',
    plural: 'Horizontal Scrolls',
  },
  imageURL: '/blocks/horizontal-scroll.png',
  fields: [
    {
      name: 'panels',
      type: 'array',
      label: 'Panels',
      required: true,
      minRows: 2,
      maxRows: 10,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          editor: lexicalEditor({
            features: () => [
              BoldFeature(),
              ItalicFeature(),
              UnderlineFeature(),
              LinkFeature(),
              HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
            ],
          }),
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Background Image',
        },
        {
          name: 'backgroundColor',
          type: 'text',
          label: 'Background Color',
          admin: {
            description: 'Hex color (e.g., #1a1a1a). Falls back to dark gray if not set.',
          },
        },
        {
          name: 'textColor',
          type: 'select',
          label: 'Text Color',
          defaultValue: 'light',
          options: [
            { label: 'Light (for dark backgrounds)', value: 'light' },
            { label: 'Dark (for light backgrounds)', value: 'dark' },
          ],
        },
        linkGroup({
          appearances: ['default', 'outline'],
          overrides: {
            name: 'cta',
            label: 'Call to Action',
          },
        }),
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'panelWidth',
          type: 'select',
          label: 'Panel Width',
          defaultValue: '100vw',
          admin: { width: '50%' },
          options: [
            { label: 'Full Screen (100vw)', value: '100vw' },
            { label: 'Large (80vw)', value: '80vw' },
            { label: 'Medium (60vw)', value: '60vw' },
          ],
        },
        {
          name: 'panelHeight',
          type: 'select',
          label: 'Section Height',
          defaultValue: '100vh',
          admin: { width: '50%' },
          options: [
            { label: 'Full Viewport', value: '100vh' },
            { label: 'Large (80vh)', value: '80vh' },
            { label: 'Medium (60vh)', value: '60vh' },
          ],
        },
      ],
    },
    {
      name: 'showProgress',
      type: 'checkbox',
      label: 'Show Progress Indicator',
      defaultValue: true,
    },
    {
      name: 'progressStyle',
      type: 'select',
      label: 'Progress Style',
      defaultValue: 'bar',
      admin: {
        condition: (_, siblingData) => siblingData?.showProgress,
      },
      options: [
        { label: 'Progress Bar', value: 'bar' },
        { label: 'Dots', value: 'dots' },
        { label: 'Numbers', value: 'numbers' },
      ],
    },
    {
      name: 'snap',
      type: 'checkbox',
      label: 'Snap to Panels',
      defaultValue: false,
      admin: {
        description: 'Snap scrolling to panel boundaries',
      },
    },
    {
      name: 'showNavigationArrows',
      type: 'checkbox',
      label: 'Show Navigation Arrows',
      defaultValue: true,
    },
    spacing,
    premiumAnimationConfig,
  ],
}
