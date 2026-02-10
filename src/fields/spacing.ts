import type { Field } from 'payload'

export const spacingOptions = [
  { label: 'None', value: 'none' },
  { label: 'Small (32px)', value: 'small' },
  { label: 'Medium (64px)', value: 'medium' },
  { label: 'Large (96px)', value: 'large' },
  { label: 'X-Large (128px)', value: 'xlarge' },
]

export const spacing: Field = {
  name: 'spacing',
  type: 'group',
  label: 'Spacing',
  admin: {
    description: 'Configure vertical padding for this block',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'paddingTop',
          type: 'select',
          label: 'Padding Top',
          defaultValue: 'medium',
          options: spacingOptions,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'paddingBottom',
          type: 'select',
          label: 'Padding Bottom',
          defaultValue: 'medium',
          options: spacingOptions,
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}

// Tailwind class mapping for use in components
export const spacingClasses = {
  none: '',
  small: 'py-8',
  medium: 'py-16',
  large: 'py-24',
  xlarge: 'py-32',
} as const

export const paddingTopClasses = {
  none: '',
  small: 'pt-8',
  medium: 'pt-16',
  large: 'pt-24',
  xlarge: 'pt-32',
} as const

export const paddingBottomClasses = {
  none: '',
  small: 'pb-8',
  medium: 'pb-16',
  large: 'pb-24',
  xlarge: 'pb-32',
} as const

export type SpacingSize = keyof typeof spacingClasses
