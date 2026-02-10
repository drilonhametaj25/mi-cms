import type { Field } from 'payload'

export const seoFields: Field[] = [
  {
    name: 'meta',
    type: 'group',
    label: 'SEO',
    fields: [
      {
        name: 'title',
        type: 'text',
        label: 'Meta Title',
        maxLength: 60,
        admin: {
          description: 'Recommended: 50-60 characters. Leave empty to use page title.',
        },
      },
      {
        name: 'description',
        type: 'textarea',
        label: 'Meta Description',
        maxLength: 160,
        admin: {
          description: 'Recommended: 150-160 characters.',
        },
      },
      {
        name: 'image',
        type: 'upload',
        label: 'Open Graph Image',
        relationTo: 'media',
        admin: {
          description: 'Recommended: 1200x630px. Used when shared on social media.',
        },
      },
      {
        name: 'noIndex',
        type: 'checkbox',
        label: 'No Index',
        defaultValue: false,
        admin: {
          description: 'Prevent search engines from indexing this page.',
        },
      },
    ],
  },
]

// Simplified version as a single group field
export const seo: Field = {
  name: 'meta',
  type: 'group',
  label: 'SEO',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta Title',
      maxLength: 60,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta Description',
      maxLength: 160,
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Open Graph Image',
      relationTo: 'media',
    },
    {
      name: 'noIndex',
      type: 'checkbox',
      label: 'No Index',
      defaultValue: false,
    },
  ],
}
