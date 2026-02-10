import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const BeforeAfter: Block = {
  slug: 'compare',
  interfaceName: 'BeforeAfterBlock',
  dbName: 'compare',
  labels: {
    singular: 'Before/After',
    plural: 'Before/After',
  },
  imageURL: '/blocks/before-after.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    {
      name: 'beforeImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Before Image',
    },
    {
      name: 'afterImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'After Image',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'beforeLabel',
          type: 'text',
          label: 'Before Label',
          defaultValue: 'Before',
          admin: { width: '50%' },
        },
        {
          name: 'afterLabel',
          type: 'text',
          label: 'After Label',
          defaultValue: 'After',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'orientation',
      type: 'select',
      label: 'Slider Orientation',
      defaultValue: 'horizontal',
      options: [
        { label: 'Horizontal (Left/Right)', value: 'horizontal' },
        { label: 'Vertical (Top/Bottom)', value: 'vertical' },
      ],
    },
    {
      name: 'initialPosition',
      type: 'number',
      label: 'Initial Position (%)',
      defaultValue: 50,
      min: 10,
      max: 90,
      admin: {
        description: 'Starting position of the slider (10-90%)',
      },
    },
    {
      name: 'sliderStyle',
      type: 'select',
      label: 'Slider Style',
      defaultValue: 'line',
      options: [
        { label: 'Line', value: 'line' },
        { label: 'Line with Handle', value: 'handle' },
        { label: 'Circular Handle', value: 'circle' },
        { label: 'Arrow Handle', value: 'arrows' },
      ],
    },
    {
      name: 'sliderColor',
      type: 'text',
      label: 'Slider Color',
      defaultValue: '#ffffff',
      admin: {
        description: 'Hex color for the slider',
      },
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
            { label: '3:2 (Photo)', value: '3:2' },
          ],
        },
        {
          name: 'maxWidth',
          type: 'select',
          label: 'Max Width',
          defaultValue: 'large',
          admin: { width: '50%' },
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Large (1000px)', value: 'large' },
            { label: 'Medium (700px)', value: 'medium' },
          ],
        },
      ],
    },
    {
      name: 'showLabels',
      type: 'checkbox',
      label: 'Show Before/After Labels',
      defaultValue: true,
    },
    {
      name: 'autoAnimate',
      type: 'checkbox',
      label: 'Auto Animate on View',
      defaultValue: false,
      admin: {
        description: 'Slider automatically moves when section comes into view',
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
