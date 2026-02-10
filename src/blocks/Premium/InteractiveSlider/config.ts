import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import { linkGroup } from '@/fields/linkGroup'

export const InteractiveSlider: Block = {
  slug: 'iSlider',
  interfaceName: 'InteractiveSliderBlock',
  dbName: 'i_slider',
  labels: {
    singular: 'Interactive Slider',
    plural: 'Interactive Sliders',
  },
  imageURL: '/blocks/interactive-slider.png',
  fields: [
    {
      name: 'slides',
      type: 'array',
      label: 'Slides',
      required: true,
      minRows: 2,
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
          label: 'Title',
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Subtitle',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        linkGroup({
          appearances: ['default', 'outline'],
          overrides: {
            name: 'cta',
            label: 'Call to Action',
          },
        }),
        {
          name: 'textColor',
          type: 'select',
          label: 'Text Color',
          defaultValue: 'light',
          options: [
            { label: 'Light (for dark images)', value: 'light' },
            { label: 'Dark (for light images)', value: 'dark' },
          ],
        },
      ],
    },
    {
      name: 'transition',
      type: 'select',
      label: 'Transition Style',
      defaultValue: 'fade',
      options: [
        { label: 'Fade', value: 'fade' },
        { label: 'Slide', value: 'slide' },
        { label: 'Zoom', value: 'zoom' },
        { label: 'Flip', value: 'flip' },
        { label: 'Cube', value: 'cube' },
        { label: 'Parallax', value: 'parallax' },
      ],
    },
    {
      name: 'autoplay',
      type: 'checkbox',
      label: 'Autoplay',
      defaultValue: true,
    },
    {
      name: 'autoplaySpeed',
      type: 'number',
      label: 'Autoplay Speed (seconds)',
      defaultValue: 5,
      min: 2,
      max: 15,
      admin: {
        condition: (_, siblingData) => siblingData?.autoplay,
      },
    },
    {
      name: 'pauseOnHover',
      type: 'checkbox',
      label: 'Pause on Hover',
      defaultValue: true,
      admin: {
        condition: (_, siblingData) => siblingData?.autoplay,
      },
    },
    {
      name: 'showDots',
      type: 'checkbox',
      label: 'Show Dots Navigation',
      defaultValue: true,
    },
    {
      name: 'showArrows',
      type: 'checkbox',
      label: 'Show Arrow Navigation',
      defaultValue: true,
    },
    {
      name: 'showProgress',
      type: 'checkbox',
      label: 'Show Progress Bar',
      defaultValue: false,
    },
    {
      name: 'showSlideNumber',
      type: 'checkbox',
      label: 'Show Slide Numbers',
      defaultValue: false,
    },
    {
      name: 'enableDrag',
      type: 'checkbox',
      label: 'Enable Drag/Swipe',
      defaultValue: true,
    },
    {
      name: 'enableKeyboard',
      type: 'checkbox',
      label: 'Enable Keyboard Navigation',
      defaultValue: true,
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
            { label: '21:9 (Cinematic)', value: '21:9' },
            { label: '4:3 (Standard)', value: '4:3' },
            { label: 'Full Height (100vh)', value: 'full' },
          ],
        },
        {
          name: 'contentPosition',
          type: 'select',
          label: 'Content Position',
          defaultValue: 'center',
          admin: { width: '50%' },
          options: [
            { label: 'Center', value: 'center' },
            { label: 'Bottom Left', value: 'bottom-left' },
            { label: 'Bottom Center', value: 'bottom-center' },
            { label: 'Bottom Right', value: 'bottom-right' },
          ],
        },
      ],
    },
    {
      name: 'overlayStyle',
      type: 'select',
      label: 'Image Overlay',
      defaultValue: 'gradient',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Gradient', value: 'gradient' },
        { label: 'Dark', value: 'dark' },
      ],
    },
    spacing,
    premiumAnimationConfig,
  ],
}
