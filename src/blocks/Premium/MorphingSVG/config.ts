import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'

export const MorphingSVG: Block = {
  slug: 'morphSVG',
  interfaceName: 'MorphingSVGBlock',
  dbName: 'morph_svg',
  labels: {
    singular: 'Morphing SVG',
    plural: 'Morphing SVGs',
  },
  imageURL: '/blocks/morphing-svg.png',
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
      name: 'shapes',
      type: 'array',
      label: 'SVG Shapes',
      required: true,
      minRows: 2,
      maxRows: 8,
      fields: [
        {
          name: 'svgPath',
          type: 'textarea',
          label: 'SVG Path (d attribute)',
          required: true,
          admin: {
            description: 'The d attribute of the SVG path. All paths must have the same number of points.',
          },
        },
        {
          name: 'color',
          type: 'text',
          label: 'Fill Color',
          defaultValue: '#3b82f6',
          admin: {
            description: 'Hex color for this shape',
          },
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          admin: {
            description: 'Optional label to display with this shape',
          },
        },
      ],
    },
    {
      name: 'presetShapes',
      type: 'select',
      label: 'Use Preset Shapes',
      admin: {
        description: 'Use built-in shape presets instead of custom paths',
      },
      options: [
        { label: 'Custom (use shapes array)', value: 'custom' },
        { label: 'Circle → Square → Triangle', value: 'geometric' },
        { label: 'Blob Morphing', value: 'blob' },
        { label: 'Star → Heart → Diamond', value: 'icons' },
        { label: 'Wave Patterns', value: 'waves' },
      ],
      defaultValue: 'custom',
    },
    {
      name: 'morphTrigger',
      type: 'select',
      label: 'Morph Trigger',
      defaultValue: 'scroll',
      options: [
        { label: 'On Scroll (Scrubbed)', value: 'scroll' },
        { label: 'Auto Loop', value: 'interval' },
        { label: 'On Hover', value: 'hover' },
        { label: 'On Click', value: 'click' },
      ],
    },
    {
      name: 'morphDuration',
      type: 'number',
      label: 'Morph Duration (seconds)',
      defaultValue: 1,
      min: 0.3,
      max: 5,
      admin: {
        condition: (_, siblingData) =>
          siblingData?.morphTrigger === 'interval' || siblingData?.morphTrigger === 'hover',
      },
    },
    {
      name: 'intervalDelay',
      type: 'number',
      label: 'Interval Delay (seconds)',
      defaultValue: 3,
      min: 1,
      max: 10,
      admin: {
        condition: (_, siblingData) => siblingData?.morphTrigger === 'interval',
        description: 'Time between shape changes',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'svgSize',
          type: 'select',
          label: 'SVG Size',
          defaultValue: 'large',
          admin: { width: '50%' },
          options: [
            { label: 'Small (200px)', value: 'small' },
            { label: 'Medium (300px)', value: 'medium' },
            { label: 'Large (400px)', value: 'large' },
            { label: 'Extra Large (500px)', value: 'xlarge' },
            { label: 'Full Width', value: 'full' },
          ],
        },
        {
          name: 'viewBox',
          type: 'text',
          label: 'ViewBox',
          defaultValue: '0 0 200 200',
          admin: {
            width: '50%',
            description: 'SVG viewBox attribute (e.g., "0 0 200 200")',
          },
        },
      ],
    },
    {
      name: 'strokeOnly',
      type: 'checkbox',
      label: 'Stroke Only (No Fill)',
      defaultValue: false,
    },
    {
      name: 'strokeWidth',
      type: 'number',
      label: 'Stroke Width',
      defaultValue: 2,
      min: 1,
      max: 10,
      admin: {
        condition: (_, siblingData) => siblingData?.strokeOnly,
      },
    },
    {
      name: 'backgroundColor',
      type: 'text',
      label: 'Background Color',
      admin: {
        description: 'Optional background color for the section',
      },
    },
    {
      name: 'showLabels',
      type: 'checkbox',
      label: 'Show Shape Labels',
      defaultValue: false,
    },
    {
      name: 'showProgress',
      type: 'checkbox',
      label: 'Show Progress Indicator',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) => siblingData?.morphTrigger === 'interval',
      },
    },
    spacing,
    premiumAnimationConfig,
  ],
}
