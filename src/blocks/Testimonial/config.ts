import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Testimonial: Block = {
  slug: 'testimonial',
  interfaceName: 'TestimonialBlock',
  labels: {
    singular: 'Testimonial',
    plural: 'Testimonials',
  },
  imageURL: '/blocks/testimonial.png',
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
      name: 'quotes',
      type: 'array',
      label: 'Testimonials',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'text',
          type: 'textarea',
          label: 'Quote',
          required: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'author',
              type: 'text',
              label: 'Author Name',
              required: true,
              admin: {
                width: '50%',
              },
            },
            {
              name: 'role',
              type: 'text',
              label: 'Role / Company',
              admin: {
                width: '50%',
              },
            },
          ],
        },
        {
          name: 'avatar',
          type: 'upload',
          label: 'Avatar',
          relationTo: 'media',
        },
        {
          name: 'rating',
          type: 'number',
          label: 'Rating (1-5)',
          min: 1,
          max: 5,
          defaultValue: 5,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'layout',
          type: 'select',
          label: 'Layout',
          defaultValue: 'grid',
          options: [
            { label: 'Grid', value: 'grid' },
            { label: 'Carousel', value: 'carousel' },
            { label: 'Single (Featured)', value: 'single' },
          ],
          admin: {
            width: '50%',
          },
        },
        {
          name: 'columns',
          type: 'select',
          label: 'Columns',
          defaultValue: '3',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
          ],
          admin: {
            width: '50%',
            condition: (_, siblingData) => siblingData?.layout === 'grid',
          },
        },
      ],
    },
    {
      name: 'showRating',
      type: 'checkbox',
      label: 'Show Star Ratings',
      defaultValue: true,
    },
    spacing,
    animationConfig,
  ],
}
