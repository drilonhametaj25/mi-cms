import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: {
    singular: 'Gallery',
    plural: 'Galleries',
  },
  imageURL: '/blocks/gallery.png',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
    },
    {
      name: 'images',
      type: 'array',
      label: 'Images',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Caption',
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
            { label: 'Masonry', value: 'masonry' },
            { label: 'Slider', value: 'slider' },
          ],
          admin: {
            width: '33%',
          },
        },
        {
          name: 'columns',
          type: 'select',
          label: 'Columns',
          defaultValue: '3',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
            { label: '5 Columns', value: '5' },
            { label: '6 Columns', value: '6' },
          ],
          admin: {
            width: '33%',
            condition: (_, siblingData) => siblingData?.layout !== 'slider',
          },
        },
        {
          name: 'gap',
          type: 'select',
          label: 'Gap',
          defaultValue: 'medium',
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
          ],
          admin: {
            width: '33%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'lightbox',
          type: 'checkbox',
          label: 'Enable Lightbox',
          defaultValue: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'aspectRatio',
          type: 'select',
          label: 'Aspect Ratio',
          defaultValue: 'auto',
          options: [
            { label: 'Auto', value: 'auto' },
            { label: 'Square (1:1)', value: 'square' },
            { label: 'Landscape (16:9)', value: 'landscape' },
            { label: 'Portrait (3:4)', value: 'portrait' },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
    spacing,
    animationConfig,
  ],
}
