import type { Block } from 'payload'
import { link } from '@/fields/link'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const AnimatedHero: Block = {
  slug: 'animatedHero',
  interfaceName: 'AnimatedHeroBlock',
  labels: {
    singular: 'Animated Hero',
    plural: 'Animated Heroes',
  },
  imageURL: '/blocks/animated-hero.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
    },
    {
      name: 'splitTextStyle',
      type: 'select',
      label: 'Text Animation Style',
      defaultValue: 'chars',
      options: [
        { label: 'By Characters', value: 'chars' },
        { label: 'By Words', value: 'words' },
        { label: 'By Lines', value: 'lines' },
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
      defaultValue: 'image',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'Video', value: 'video' },
        { label: 'Color', value: 'color' },
      ],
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
        description: 'Direct URL to MP4 video file',
      },
    },
    {
      name: 'backgroundColor',
      type: 'text',
      label: 'Background Color',
      defaultValue: '#0f172a',
      admin: {
        condition: (_, siblingData) => siblingData?.backgroundType === 'color',
      },
    },
    {
      name: 'floatingElements',
      type: 'array',
      label: 'Floating Elements',
      admin: {
        description: 'Decorative elements with independent parallax',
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
              name: 'positionX',
              type: 'number',
              label: 'Position X (%)',
              defaultValue: 50,
              min: 0,
              max: 100,
              admin: { width: '33%' },
            },
            {
              name: 'positionY',
              type: 'number',
              label: 'Position Y (%)',
              defaultValue: 50,
              min: 0,
              max: 100,
              admin: { width: '33%' },
            },
            {
              name: 'parallaxSpeed',
              type: 'number',
              label: 'Parallax Speed',
              defaultValue: 0.5,
              min: 0.1,
              max: 2,
              admin: { width: '33%', step: 0.1 },
            },
          ],
        },
        {
          name: 'size',
          type: 'select',
          label: 'Size',
          defaultValue: 'medium',
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'overlay',
          type: 'checkbox',
          label: 'Show Overlay',
          defaultValue: true,
          admin: { width: '50%' },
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
            condition: (_, siblingData) => siblingData?.overlay,
          },
        },
      ],
    },
    {
      name: 'alignment',
      type: 'select',
      label: 'Content Alignment',
      defaultValue: 'center',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    {
      name: 'height',
      type: 'select',
      label: 'Section Height',
      defaultValue: 'screen',
      options: [
        { label: 'Full Screen', value: 'screen' },
        { label: '75% Screen', value: 'threequarters' },
        { label: 'Half Screen', value: 'half' },
        { label: 'Auto', value: 'auto' },
      ],
    },
    {
      name: 'textColor',
      type: 'select',
      label: 'Text Color',
      defaultValue: 'light',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ],
    },
    spacing,
    premiumAnimationConfig,
  ],
}
