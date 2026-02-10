import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const Embed: Block = {
  slug: 'embed',
  interfaceName: 'EmbedBlock',
  labels: {
    singular: 'Embed',
    plural: 'Embeds',
  },
  fields: [
    {
      name: 'url',
      type: 'text',
      label: 'Embed URL',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      admin: {
        description: 'Accessibility title for the iframe',
      },
    },
    {
      name: 'aspectRatio',
      type: 'select',
      label: 'Aspect Ratio',
      defaultValue: '16:9',
      options: [
        { label: '16:9', value: '16:9' },
        { label: '4:3', value: '4:3' },
        { label: '1:1', value: '1:1' },
        { label: '21:9', value: '21:9' },
      ],
    },
    {
      name: 'allowFullscreen',
      type: 'checkbox',
      label: 'Allow Fullscreen',
      defaultValue: true,
    },
    spacing,
  ],
}
