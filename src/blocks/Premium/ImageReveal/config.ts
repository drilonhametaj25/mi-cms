import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import { linkGroup } from '@/fields/linkGroup'

export const ImageReveal: Block = {
  slug: 'imgReveal',
  interfaceName: 'ImageRevealBlock',
  dbName: 'img_reveal',
  labels: {
    singular: 'Image Reveal',
    plural: 'Image Reveals',
  },
  imageURL: '/blocks/image-reveal.png',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'revealDirection',
      type: 'select',
      label: 'Reveal Direction',
      defaultValue: 'left',
      options: [
        { label: 'From Left', value: 'left' },
        { label: 'From Right', value: 'right' },
        { label: 'From Top', value: 'top' },
        { label: 'From Bottom', value: 'bottom' },
        { label: 'From Center', value: 'center' },
        { label: 'Diagonal (Top-Left)', value: 'diagonal-tl' },
        { label: 'Diagonal (Top-Right)', value: 'diagonal-tr' },
      ],
    },
    {
      name: 'revealStyle',
      type: 'select',
      label: 'Reveal Style',
      defaultValue: 'wipe',
      options: [
        { label: 'Wipe', value: 'wipe' },
        { label: 'Curtain', value: 'curtain' },
        { label: 'Blinds', value: 'blinds' },
        { label: 'Zoom Reveal', value: 'zoom' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'aspectRatio',
          type: 'select',
          label: 'Aspect Ratio',
          defaultValue: '16:9',
          admin: { width: '50%' },
          options: [
            { label: '16:9 (Widescreen)', value: '16:9' },
            { label: '4:3 (Standard)', value: '4:3' },
            { label: '1:1 (Square)', value: '1:1' },
            { label: '21:9 (Cinematic)', value: '21:9' },
            { label: '3:2 (Photo)', value: '3:2' },
            { label: 'Auto', value: 'auto' },
          ],
        },
        {
          name: 'maxWidth',
          type: 'select',
          label: 'Max Width',
          defaultValue: 'full',
          admin: { width: '50%' },
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Large (1200px)', value: 'large' },
            { label: 'Medium (800px)', value: 'medium' },
            { label: 'Small (600px)', value: 'small' },
          ],
        },
      ],
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
    },
    {
      name: 'showOverlay',
      type: 'checkbox',
      label: 'Show Colored Overlay During Reveal',
      defaultValue: true,
    },
    {
      name: 'overlayColor',
      type: 'text',
      label: 'Overlay Color',
      defaultValue: '#000000',
      admin: {
        condition: (_, siblingData) => siblingData?.showOverlay,
        description: 'Hex color for the reveal overlay',
      },
    },
    {
      name: 'scaleOnReveal',
      type: 'checkbox',
      label: 'Scale Effect During Reveal',
      defaultValue: false,
      admin: {
        description: 'Image slightly zooms in as it reveals',
      },
    },
    linkGroup({
      appearances: false,
      overrides: {
        name: 'link',
        label: 'Optional Link',
      },
    }),
    spacing,
    premiumAnimationConfig,
  ],
}
