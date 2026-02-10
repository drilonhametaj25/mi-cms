import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  labels: {
    singular: 'Pricing',
    plural: 'Pricing Tables',
  },
  imageURL: '/blocks/pricing.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Section Subtitle',
    },
    {
      name: 'plans',
      type: 'array',
      label: 'Pricing Plans',
      required: true,
      minRows: 1,
      maxRows: 5,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Plan Name',
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'highlighted',
              type: 'checkbox',
              label: 'Highlighted / Featured',
              defaultValue: false,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Plan Description',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'price',
              type: 'text',
              label: 'Price',
              required: true,
              admin: { width: '33%', description: 'e.g., 29, 99, Custom' },
            },
            {
              name: 'currency',
              type: 'text',
              label: 'Currency',
              defaultValue: '€',
              admin: { width: '33%' },
            },
            {
              name: 'period',
              type: 'select',
              label: 'Period',
              defaultValue: 'month',
              options: [
                { label: 'Per Month', value: 'month' },
                { label: 'Per Year', value: 'year' },
                { label: 'One Time', value: 'once' },
                { label: 'Custom', value: 'custom' },
              ],
              admin: { width: '33%' },
            },
          ],
        },
        {
          name: 'features',
          type: 'array',
          label: 'Features',
          fields: [
            {
              name: 'feature',
              type: 'text',
              label: 'Feature',
              required: true,
            },
            {
              name: 'included',
              type: 'checkbox',
              label: 'Included',
              defaultValue: true,
            },
          ],
        },
        {
          name: 'cta',
          type: 'group',
          label: 'Call to Action',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Button Label',
              defaultValue: 'Get Started',
            },
            {
              name: 'url',
              type: 'text',
              label: 'Button URL',
            },
          ],
        },
        {
          name: 'badge',
          type: 'text',
          label: 'Badge Text',
          admin: {
            description: 'e.g., "Most Popular", "Best Value"',
          },
        },
      ],
    },
    {
      name: 'showComparison',
      type: 'checkbox',
      label: 'Show Comparison Mode',
      defaultValue: false,
    },
    spacing,
    animationConfig,
  ],
}
