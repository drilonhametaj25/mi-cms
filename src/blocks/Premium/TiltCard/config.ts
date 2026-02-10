import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import { linkGroup } from '@/fields/linkGroup'

export const TiltCard: Block = {
  slug: 'tiltCard',
  interfaceName: 'TiltCardBlock',
  labels: {
    singular: 'Tilt Card',
    plural: 'Tilt Cards',
  },
  imageURL: '/blocks/tilt-card.png',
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
      name: 'cards',
      type: 'array',
      label: 'Cards',
      required: true,
      minRows: 1,
      maxRows: 12,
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
          label: 'Card Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        {
          name: 'icon',
          type: 'text',
          label: 'Icon (Lucide name)',
          admin: {
            description: 'e.g., "star", "heart", "zap"',
          },
        },
        linkGroup({
          appearances: false,
          overrides: {
            name: 'link',
            label: 'Link',
          },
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
      ],
    },
    {
      name: 'tiltIntensity',
      type: 'select',
      label: 'Tilt Intensity',
      defaultValue: 'medium',
      options: [
        { label: 'Subtle (5°)', value: 'subtle' },
        { label: 'Medium (10°)', value: 'medium' },
        { label: 'Dramatic (15°)', value: 'dramatic' },
      ],
    },
    {
      name: 'glareEffect',
      type: 'checkbox',
      label: 'Show Glare Effect',
      defaultValue: true,
      admin: {
        description: 'Light reflection that follows the mouse',
      },
    },
    {
      name: 'cardStyle',
      type: 'select',
      label: 'Card Style',
      defaultValue: 'elevated',
      options: [
        { label: 'Elevated (Shadow)', value: 'elevated' },
        { label: 'Flat', value: 'flat' },
        { label: 'Outlined', value: 'outlined' },
        { label: 'Glass', value: 'glass' },
      ],
    },
    {
      name: 'imagePosition',
      type: 'select',
      label: 'Image Position',
      defaultValue: 'top',
      options: [
        { label: 'Top', value: 'top' },
        { label: 'Background', value: 'background' },
        { label: 'Left (Horizontal)', value: 'left' },
      ],
    },
    spacing,
    premiumAnimationConfig,
  ],
}
