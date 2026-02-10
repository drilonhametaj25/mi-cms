import type { Block } from 'payload'
import { animationConfig } from '@/fields/animationConfig'
import { spacing } from '@/fields/spacing'

export const Video: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  labels: {
    singular: 'Video',
    plural: 'Videos',
  },
  fields: [
    {
      name: 'source',
      type: 'select',
      label: 'Video Source',
      required: true,
      defaultValue: 'youtube',
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
        { label: 'Self-hosted', value: 'file' },
      ],
    },
    {
      name: 'url',
      type: 'text',
      label: 'Video URL',
      required: true,
      admin: {
        description: 'YouTube/Vimeo URL or direct video file URL',
      },
    },
    {
      name: 'poster',
      type: 'upload',
      label: 'Poster Image',
      relationTo: 'media',
      admin: {
        description: 'Thumbnail image shown before video plays',
      },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Video Title',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'autoplay',
          type: 'checkbox',
          label: 'Autoplay',
          defaultValue: false,
          admin: { width: '25%' },
        },
        {
          name: 'loop',
          type: 'checkbox',
          label: 'Loop',
          defaultValue: false,
          admin: { width: '25%' },
        },
        {
          name: 'muted',
          type: 'checkbox',
          label: 'Muted',
          defaultValue: false,
          admin: { width: '25%' },
        },
        {
          name: 'controls',
          type: 'checkbox',
          label: 'Show Controls',
          defaultValue: true,
          admin: { width: '25%' },
        },
      ],
    },
    {
      name: 'aspectRatio',
      type: 'select',
      label: 'Aspect Ratio',
      defaultValue: '16:9',
      options: [
        { label: '16:9 (Widescreen)', value: '16:9' },
        { label: '4:3 (Standard)', value: '4:3' },
        { label: '1:1 (Square)', value: '1:1' },
        { label: '9:16 (Vertical)', value: '9:16' },
      ],
    },
    spacing,
    animationConfig,
  ],
}
