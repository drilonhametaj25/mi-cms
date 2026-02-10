import type { Block } from 'payload'

export const Spacer: Block = {
  slug: 'spacer',
  interfaceName: 'SpacerBlock',
  labels: {
    singular: 'Spacer',
    plural: 'Spacers',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'heightDesktop',
          type: 'select',
          label: 'Desktop Height',
          defaultValue: 'medium',
          options: [
            { label: 'Extra Small (16px)', value: 'xs' },
            { label: 'Small (32px)', value: 'small' },
            { label: 'Medium (64px)', value: 'medium' },
            { label: 'Large (96px)', value: 'large' },
            { label: 'Extra Large (128px)', value: 'xlarge' },
            { label: 'XXL (192px)', value: 'xxlarge' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'heightTablet',
          type: 'select',
          label: 'Tablet Height',
          options: [
            { label: 'Same as Desktop', value: '' },
            { label: 'Extra Small (16px)', value: 'xs' },
            { label: 'Small (32px)', value: 'small' },
            { label: 'Medium (64px)', value: 'medium' },
            { label: 'Large (96px)', value: 'large' },
            { label: 'Extra Large (128px)', value: 'xlarge' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'heightMobile',
          type: 'select',
          label: 'Mobile Height',
          options: [
            { label: 'Same as Tablet', value: '' },
            { label: 'Extra Small (16px)', value: 'xs' },
            { label: 'Small (32px)', value: 'small' },
            { label: 'Medium (64px)', value: 'medium' },
            { label: 'Large (96px)', value: 'large' },
          ],
          admin: { width: '33%' },
        },
      ],
    },
  ],
}
