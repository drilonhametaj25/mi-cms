import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const AuthorBio: Block = {
  slug: 'authorBio',
  interfaceName: 'AuthorBioBlock',
  labels: {
    singular: 'Author Bio',
    plural: 'Author Bios',
  },
  fields: [
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'horizontal',
      options: [
        { label: 'Horizontal', value: 'horizontal' },
        { label: 'Vertical (Card)', value: 'vertical' },
        { label: 'Compact', value: 'compact' },
      ],
    },
    {
      name: 'bio',
      type: 'textarea',
      admin: {
        description: 'Custom bio text (leave empty to use user bio if available)',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showSocialLinks',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '50%' },
        },
        {
          name: 'showPostCount',
          type: 'checkbox',
          defaultValue: false,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      admin: {
        condition: (_, siblingData) => siblingData?.showSocialLinks,
        description: 'Add custom social links (overrides user social links)',
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Twitter/X', value: 'twitter' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'GitHub', value: 'github' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Website', value: 'website' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    spacing,
  ],
}
