import type { Block } from 'payload'
import { premiumAnimationConfig } from '@/fields/premiumAnimationConfig'
import { spacing } from '@/fields/spacing'
import { linkGroup } from '@/fields/linkGroup'

export const VideoShowcase: Block = {
  slug: 'vidShow',
  interfaceName: 'VideoShowcaseBlock',
  dbName: 'vid_show',
  labels: {
    singular: 'Video Showcase',
    plural: 'Video Showcases',
  },
  imageURL: '/blocks/video-showcase.png',
  fields: [
    {
      name: 'videoSource',
      type: 'select',
      label: 'Video Source',
      defaultValue: 'upload',
      options: [
        { label: 'Upload', value: 'upload' },
        { label: 'External URL', value: 'url' },
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
      ],
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      label: 'Video File',
      admin: {
        condition: (_, siblingData) => siblingData?.videoSource === 'upload',
      },
    },
    {
      name: 'videoUrl',
      type: 'text',
      label: 'Video URL',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.videoSource === 'url' ||
          siblingData?.videoSource === 'youtube' ||
          siblingData?.videoSource === 'vimeo',
        description: 'Full URL to video file or embed',
      },
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      label: 'Poster Image',
      admin: {
        description: 'Thumbnail shown before video plays',
      },
    },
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
      name: 'playOn',
      type: 'select',
      label: 'Play Trigger',
      defaultValue: 'click',
      options: [
        { label: 'Click', value: 'click' },
        { label: 'Scroll (Scrub)', value: 'scroll' },
        { label: 'Hover', value: 'hover' },
        { label: 'Auto (In View)', value: 'auto' },
      ],
    },
    {
      name: 'showProgress',
      type: 'checkbox',
      label: 'Show Progress Bar',
      defaultValue: true,
      admin: {
        condition: (_, siblingData) => siblingData?.playOn === 'scroll',
      },
    },
    {
      name: 'loop',
      type: 'checkbox',
      label: 'Loop Video',
      defaultValue: false,
    },
    {
      name: 'muted',
      type: 'checkbox',
      label: 'Muted by Default',
      defaultValue: true,
    },
    {
      name: 'showControls',
      type: 'checkbox',
      label: 'Show Video Controls',
      defaultValue: false,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'aspectRatio',
          type: 'select',
          label: 'Aspect Ratio',
          defaultValue: '16:9',
          admin: { width: '50%' },
          options: [
            { label: '16:9 (Widescreen)', value: '16:9' },
            { label: '21:9 (Cinematic)', value: '21:9' },
            { label: '4:3 (Standard)', value: '4:3' },
            { label: '1:1 (Square)', value: '1:1' },
            { label: '9:16 (Vertical)', value: '9:16' },
          ],
        },
        {
          name: 'maxWidth',
          type: 'select',
          label: 'Max Width',
          defaultValue: 'large',
          admin: { width: '50%' },
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Large (1200px)', value: 'large' },
            { label: 'Medium (800px)', value: 'medium' },
          ],
        },
      ],
    },
    {
      name: 'overlayStyle',
      type: 'select',
      label: 'Overlay Style',
      defaultValue: 'gradient',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Gradient', value: 'gradient' },
        { label: 'Dark', value: 'dark' },
        { label: 'Blur', value: 'blur' },
      ],
    },
    {
      name: 'playButtonStyle',
      type: 'select',
      label: 'Play Button Style',
      defaultValue: 'circle',
      admin: {
        condition: (_, siblingData) => siblingData?.playOn === 'click',
      },
      options: [
        { label: 'Circle', value: 'circle' },
        { label: 'Rounded', value: 'rounded' },
        { label: 'Minimal', value: 'minimal' },
        { label: 'Large', value: 'large' },
      ],
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        name: 'cta',
        label: 'Call to Action',
      },
    }),
    spacing,
    premiumAnimationConfig,
  ],
}
