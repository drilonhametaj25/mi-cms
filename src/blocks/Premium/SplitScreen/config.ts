import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import { linkGroup } from '@/fields/linkGroup'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  LinkFeature,
} from '@payloadcms/richtext-lexical'

const sideContentFields = [
  {
    name: 'contentType',
    type: 'select' as const,
    label: 'Content Type',
    defaultValue: 'text',
    options: [
      { label: 'Text Content', value: 'text' },
      { label: 'Image Only', value: 'image' },
      { label: 'Video', value: 'video' },
    ],
  },
  {
    name: 'image',
    type: 'upload' as const,
    relationTo: 'media' as const,
    label: 'Image',
    admin: {
      condition: (_: unknown, siblingData: Record<string, unknown>) =>
        siblingData?.contentType === 'image' || siblingData?.contentType === 'text',
    },
  },
  {
    name: 'videoUrl',
    type: 'text' as const,
    label: 'Video URL',
    admin: {
      condition: (_: unknown, siblingData: Record<string, unknown>) =>
        siblingData?.contentType === 'video',
      description: 'YouTube or Vimeo URL',
    },
  },
  {
    name: 'title',
    type: 'text' as const,
    label: 'Title',
    admin: {
      condition: (_: unknown, siblingData: Record<string, unknown>) =>
        siblingData?.contentType === 'text',
    },
  },
  {
    name: 'content',
    type: 'richText' as const,
    label: 'Content',
    admin: {
      condition: (_: unknown, siblingData: Record<string, unknown>) =>
        siblingData?.contentType === 'text',
    },
    editor: lexicalEditor({
      features: () => [BoldFeature(), ItalicFeature(), UnderlineFeature(), LinkFeature()],
    }),
  },
  {
    name: 'backgroundColor',
    type: 'text' as const,
    label: 'Background Color',
    admin: {
      description: 'Hex color (e.g., #1a1a1a)',
    },
  },
  {
    name: 'textColor',
    type: 'select' as const,
    label: 'Text Color',
    defaultValue: 'dark',
    options: [
      { label: 'Dark', value: 'dark' },
      { label: 'Light', value: 'light' },
    ],
  },
]

export const SplitScreen: Block = {
  slug: 'split',
  interfaceName: 'SplitScreenBlock',
  dbName: 'split',
  labels: {
    singular: 'Split Screen',
    plural: 'Split Screens',
  },
  imageURL: '/blocks/split-screen.png',
  fields: [
    {
      name: 'left',
      type: 'group',
      label: 'Left Side',
      fields: [
        ...sideContentFields,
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
      name: 'right',
      type: 'group',
      label: 'Right Side',
      fields: [
        ...sideContentFields,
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
      name: 'splitDirection',
      type: 'select',
      label: 'Split Direction',
      defaultValue: 'horizontal',
      options: [
        { label: 'Horizontal (Left/Right)', value: 'horizontal' },
        { label: 'Vertical (Top/Bottom)', value: 'vertical' },
        { label: 'Diagonal', value: 'diagonal' },
      ],
    },
    {
      name: 'splitRatio',
      type: 'select',
      label: 'Split Ratio',
      defaultValue: '50-50',
      options: [
        { label: '50/50 (Equal)', value: '50-50' },
        { label: '40/60', value: '40-60' },
        { label: '60/40', value: '60-40' },
        { label: '33/67', value: '33-67' },
        { label: '67/33', value: '67-33' },
      ],
    },
    {
      name: 'animationTrigger',
      type: 'select',
      label: 'Animation Trigger',
      defaultValue: 'scroll',
      options: [
        { label: 'On Scroll', value: 'scroll' },
        { label: 'On Hover', value: 'hover' },
      ],
    },
    {
      name: 'revealStyle',
      type: 'select',
      label: 'Reveal Style',
      defaultValue: 'slide',
      options: [
        { label: 'Slide Apart', value: 'slide' },
        { label: 'Clip Reveal', value: 'clip' },
        { label: 'Scale Reveal', value: 'scale' },
        { label: 'Fade Reveal', value: 'fade' },
      ],
    },
    {
      name: 'height',
      type: 'select',
      label: 'Section Height',
      defaultValue: '100vh',
      options: [
        { label: 'Full Viewport (100vh)', value: '100vh' },
        { label: 'Large (80vh)', value: '80vh' },
        { label: 'Medium (60vh)', value: '60vh' },
        { label: 'Auto', value: 'auto' },
      ],
    },
    {
      name: 'gap',
      type: 'number',
      label: 'Gap Between Sides (px)',
      defaultValue: 0,
      min: 0,
      max: 100,
    },
    spacing,
    premiumAnimationConfig,
  ],
}
