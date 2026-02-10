import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const ScrollProgress: Block = {
  slug: 'scrollProg',
  interfaceName: 'ScrollProgressBlock',
  dbName: 'scroll_prog',
  labels: {
    singular: 'Scroll Progress',
    plural: 'Scroll Progress',
  },
  imageURL: '/blocks/scroll-progress.png',
  fields: [
    {
      name: 'style',
      type: 'select',
      label: 'Progress Style',
      defaultValue: 'bar',
      options: [
        { label: 'Horizontal Bar', value: 'bar' },
        { label: 'Circular', value: 'circle' },
        { label: 'Dots', value: 'dots' },
        { label: 'Vertical Line', value: 'line' },
        { label: 'Percentage', value: 'percentage' },
      ],
    },
    {
      name: 'position',
      type: 'select',
      label: 'Position',
      defaultValue: 'top',
      options: [
        { label: 'Top (Fixed)', value: 'top' },
        { label: 'Bottom (Fixed)', value: 'bottom' },
        { label: 'Left (Fixed)', value: 'left' },
        { label: 'Right (Fixed)', value: 'right' },
        { label: 'Floating (Bottom Right)', value: 'floating' },
      ],
    },
    {
      name: 'color',
      type: 'text',
      label: 'Progress Color',
      defaultValue: '#3b82f6',
      admin: {
        description: 'Hex color for the progress indicator',
      },
    },
    {
      name: 'backgroundColor',
      type: 'text',
      label: 'Track Color',
      defaultValue: 'rgba(0,0,0,0.1)',
      admin: {
        description: 'Background color of the progress track',
      },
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
    {
      name: 'trackElement',
      type: 'select',
      label: 'Track Progress Of',
      defaultValue: 'page',
      options: [
        { label: 'Entire Page', value: 'page' },
        { label: 'Parent Section', value: 'section' },
        { label: 'Next Section', value: 'next' },
      ],
    },
    {
      name: 'milestones',
      type: 'array',
      label: 'Milestones',
      admin: {
        description: 'Optional markers at specific progress points',
        condition: (_, siblingData) => siblingData?.style !== 'percentage',
      },
      fields: [
        {
          name: 'position',
          type: 'number',
          label: 'Position (%)',
          required: true,
          min: 0,
          max: 100,
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
        },
        {
          name: 'color',
          type: 'text',
          label: 'Color (optional)',
          admin: {
            description: 'Override color for this milestone',
          },
        },
      ],
    },
    {
      name: 'showOnMobile',
      type: 'checkbox',
      label: 'Show on Mobile',
      defaultValue: true,
    },
    {
      name: 'hideWhenComplete',
      type: 'checkbox',
      label: 'Hide When 100%',
      defaultValue: false,
    },
    {
      name: 'animateOnLoad',
      type: 'checkbox',
      label: 'Animate on Load',
      defaultValue: true,
      admin: {
        description: 'Show entrance animation when page loads',
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
