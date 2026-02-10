import type { Block } from 'payload'
import { spacing } from '@/fields/spacing'

export const Map: Block = {
  slug: 'map',
  interfaceName: 'MapBlock',
  labels: {
    singular: 'Map',
    plural: 'Maps',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'latitude',
          type: 'number',
          label: 'Latitude',
          required: true,
          admin: {
            width: '50%',
            description: 'e.g., 41.9028 for Rome',
          },
        },
        {
          name: 'longitude',
          type: 'number',
          label: 'Longitude',
          required: true,
          admin: {
            width: '50%',
            description: 'e.g., 12.4964 for Rome',
          },
        },
      ],
    },
    {
      name: 'zoom',
      type: 'number',
      label: 'Zoom Level',
      defaultValue: 14,
      min: 1,
      max: 20,
      admin: {
        description: '1 (world) to 20 (building level)',
      },
    },
    {
      name: 'height',
      type: 'select',
      label: 'Map Height',
      defaultValue: 'medium',
      options: [
        { label: 'Small (300px)', value: 'small' },
        { label: 'Medium (450px)', value: 'medium' },
        { label: 'Large (600px)', value: 'large' },
        { label: 'Full Screen', value: 'full' },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Map Style',
      defaultValue: 'roadmap',
      options: [
        { label: 'Roadmap', value: 'roadmap' },
        { label: 'Satellite', value: 'satellite' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Terrain', value: 'terrain' },
      ],
    },
    {
      name: 'marker',
      type: 'checkbox',
      label: 'Show Marker',
      defaultValue: true,
    },
    {
      name: 'address',
      type: 'textarea',
      label: 'Address (displayed below map)',
      admin: {
        description: 'Optional address text to display',
      },
    },
    spacing,
  ],
}
