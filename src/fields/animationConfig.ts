import type { Field } from 'payload'

export const animationConfig: Field = {
  name: 'animationConfig',
  type: 'group',
  label: 'Animation',
  admin: {
    condition: (data) => {
      // Always show, but collapsed by default
      return true
    },
    description: 'Configure scroll-triggered animation for this block',
  },
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      label: 'Enable Animation',
      defaultValue: true,
    },
    {
      name: 'preset',
      type: 'select',
      label: 'Animation Preset',
      defaultValue: 'fadeInUp',
      options: [
        { label: 'Fade In', value: 'fadeIn' },
        { label: 'Fade In Up', value: 'fadeInUp' },
        { label: 'Fade In Down', value: 'fadeInDown' },
        { label: 'Fade In Left', value: 'fadeInLeft' },
        { label: 'Fade In Right', value: 'fadeInRight' },
        { label: 'Scale In', value: 'scaleIn' },
        { label: 'Slide In Up', value: 'slideInUp' },
        { label: 'Slide In Down', value: 'slideInDown' },
        { label: 'Slide In Left', value: 'slideInLeft' },
        { label: 'Slide In Right', value: 'slideInRight' },
        { label: 'Stagger Children', value: 'stagger' },
      ],
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.enabled),
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'duration',
          type: 'number',
          label: 'Duration (seconds)',
          defaultValue: 0.8,
          min: 0.1,
          max: 3,
          admin: {
            step: 0.1,
            width: '50%',
            condition: (data, siblingData) => Boolean(siblingData?.enabled),
          },
        },
        {
          name: 'delay',
          type: 'number',
          label: 'Delay (seconds)',
          defaultValue: 0,
          min: 0,
          max: 2,
          admin: {
            step: 0.1,
            width: '50%',
            condition: (data, siblingData) => Boolean(siblingData?.enabled),
          },
        },
      ],
    },
  ],
}

// Simpler version for inline use
export const animationPreset: Field = {
  name: 'animationPreset',
  type: 'select',
  label: 'Animation',
  defaultValue: 'fadeInUp',
  options: [
    { label: 'None', value: 'none' },
    { label: 'Fade In', value: 'fadeIn' },
    { label: 'Fade In Up', value: 'fadeInUp' },
    { label: 'Fade In Down', value: 'fadeInDown' },
    { label: 'Fade In Left', value: 'fadeInLeft' },
    { label: 'Fade In Right', value: 'fadeInRight' },
    { label: 'Scale In', value: 'scaleIn' },
    { label: 'Stagger', value: 'stagger' },
  ],
}
