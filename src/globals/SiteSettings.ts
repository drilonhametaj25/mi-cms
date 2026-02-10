import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
              defaultValue: 'MiCMS',
              admin: {
                description: 'The name of your website',
              },
            },
            {
              name: 'tagline',
              type: 'text',
              admin: {
                description: 'A short description or tagline for your site',
              },
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Main site logo',
              },
            },
            {
              name: 'logoDark',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Logo for dark mode (optional)',
              },
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Favicon (recommended: 32x32 PNG or ICO)',
              },
            },
          ],
        },
        {
          label: 'Social Links',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Social Media Links',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Twitter / X', value: 'twitter' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'YouTube', value: 'youtube' },
                    { label: 'TikTok', value: 'tiktok' },
                    { label: 'GitHub', value: 'github' },
                    { label: 'Discord', value: 'discord' },
                  ],
                },
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                  label: 'URL',
                },
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'email',
              type: 'email',
              admin: {
                description: 'Primary contact email',
              },
            },
            {
              name: 'phone',
              type: 'text',
              admin: {
                description: 'Primary contact phone number',
              },
            },
            {
              name: 'address',
              type: 'textarea',
              admin: {
                description: 'Physical address',
              },
            },
          ],
        },
        {
          label: 'Analytics',
          fields: [
            {
              name: 'googleAnalyticsId',
              type: 'text',
              label: 'Google Analytics ID',
              admin: {
                description: 'e.g., G-XXXXXXXXXX',
              },
            },
            {
              name: 'googleTagManagerId',
              type: 'text',
              label: 'Google Tag Manager ID',
              admin: {
                description: 'e.g., GTM-XXXXXXX',
              },
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'defaultMeta',
              type: 'group',
              label: 'Default Meta Tags',
              admin: {
                description: 'Fallback meta tags when page-specific tags are not set',
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  admin: {
                    description: 'Default page title',
                  },
                },
                {
                  name: 'titleSuffix',
                  type: 'text',
                  defaultValue: ' | Site Name',
                  admin: {
                    description: 'Suffix added to all page titles (e.g., " | My Company")',
                  },
                },
                {
                  name: 'description',
                  type: 'textarea',
                  admin: {
                    description: 'Default meta description (150-160 characters recommended)',
                  },
                },
                {
                  name: 'ogImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Default OG Image',
                  admin: {
                    description: 'Default Open Graph image (1200x630px recommended)',
                  },
                },
              ],
            },
            {
              name: 'organization',
              type: 'group',
              label: 'Organization (JSON-LD)',
              admin: {
                description: 'Used for structured data (schema.org Organization)',
              },
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  admin: {
                    description: 'Organization/company name',
                  },
                },
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description: 'Organization logo for structured data',
                  },
                },
                {
                  name: 'sameAs',
                  type: 'array',
                  label: 'Social Profiles',
                  admin: {
                    description: 'URLs of official social profiles',
                  },
                  fields: [
                    {
                      name: 'url',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
              ],
            },
            {
              name: 'robotsTxt',
              type: 'group',
              label: 'robots.txt Configuration',
              fields: [
                {
                  name: 'disallowPaths',
                  type: 'array',
                  label: 'Disallow Paths',
                  admin: {
                    description: 'Paths to block from search engines',
                  },
                  fields: [
                    {
                      name: 'path',
                      type: 'text',
                      required: true,
                      admin: {
                        placeholder: '/admin/*',
                      },
                    },
                  ],
                },
                {
                  name: 'additionalRules',
                  type: 'textarea',
                  label: 'Additional Rules',
                  admin: {
                    description: 'Custom robots.txt rules (advanced)',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
