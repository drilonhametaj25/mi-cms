import type { Block } from 'payload'
import { link } from '@/fields/link'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: {
    singular: 'Hero',
    plural: 'Hero Sections',
  },
  imageURL: '/blocks/hero.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'alignment',
          type: 'select',
          label: 'Text Alignment',
          defaultValue: 'center',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
          admin: {
            width: '50%',
          },
        },
        {
          name: 'height',
          type: 'select',
          label: 'Height',
          defaultValue: 'auto',
          options: [
            { label: 'Auto', value: 'auto' },
            { label: 'Full Screen', value: 'screen' },
            { label: 'Half Screen', value: 'half' },
            { label: '75% Screen', value: 'threequarters' },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'buttons',
      type: 'array',
      label: 'Buttons',
      maxRows: 3,
      fields: [
        link({
          appearances: ['default', 'outline'],
        }),
      ],
    },
    {
      name: 'backgroundType',
      type: 'select',
      label: 'Background Type',
      defaultValue: 'color',
      options: [
        { label: 'Color', value: 'color' },
        { label: 'Image', value: 'image' },
        { label: 'Video', value: 'video' },
      ],
    },
    {
      name: 'backgroundColor',
      type: 'text',
      label: 'Background Color',
      admin: {
        condition: (_, siblingData) => siblingData?.backgroundType === 'color',
        description: 'Tailwind class (e.g., bg-slate-900) or hex color',
      },
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      label: 'Background Image',
      relationTo: 'media',
      admin: {
        condition: (_, siblingData) => siblingData?.backgroundType === 'image',
      },
    },
    {
      name: 'backgroundVideo',
      type: 'text',
      label: 'Background Video URL',
      admin: {
        condition: (_, siblingData) => siblingData?.backgroundType === 'video',
        description: 'YouTube, Vimeo, or direct video URL',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'overlay',
          type: 'checkbox',
          label: 'Enable Overlay',
          defaultValue: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'overlayOpacity',
          type: 'number',
          label: 'Overlay Opacity (%)',
          defaultValue: 50,
          min: 0,
          max: 100,
          admin: {
            width: '50%',
            condition: (_, siblingData) => Boolean(siblingData?.overlay),
          },
        },
      ],
    },
    {
      name: 'textColor',
      type: 'select',
      label: 'Text Color',
      defaultValue: 'light',
      options: [
        { label: 'Light (White)', value: 'light' },
        { label: 'Dark (Black)', value: 'dark' },
      ],
    },
    spacing,
    animationConfig,
  ],
}
