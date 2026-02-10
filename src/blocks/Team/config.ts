import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Team: Block = {
  slug: 'team',
  interfaceName: 'TeamBlock',
  labels: {
    singular: 'Team',
    plural: 'Team Sections',
  },
  imageURL: '/blocks/team.png',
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
      name: 'members',
      type: 'array',
      label: 'Team Members',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role / Title',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Photo',
          relationTo: 'media',
        },
        {
          name: 'bio',
          type: 'textarea',
          label: 'Short Bio',
        },
        {
          name: 'social',
          type: 'array',
          label: 'Social Links',
          maxRows: 5,
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  label: 'Platform',
                  options: [
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'Twitter/X', value: 'twitter' },
                    { label: 'GitHub', value: 'github' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Website', value: 'website' },
                    { label: 'Email', value: 'email' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Columns',
      defaultValue: '4',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
    },
    spacing,
    animationConfig,
  ],
}
