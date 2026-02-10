import type { Template } from './index'

export const saasTemplate: Template = {
  name: 'SaaS',
  description: 'Software as a Service template with features, pricing, and documentation',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'AppName | The Best Tool for Your Team',
        description: 'Streamline your workflow with our powerful SaaS platform. Start your free trial today.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'The Tool Your Team Needs',
          subtitle: 'Streamline your workflow, boost productivity, and collaborate better. Trusted by 10,000+ teams worldwide.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/signup',
                label: 'Start Free Trial',
                appearance: 'default',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/demo',
                label: 'Book a Demo',
                appearance: 'outline',
              },
            },
          ],
        },
        {
          blockType: 'logoCloud',
          heading: 'Trusted by Leading Companies',
          logos: [],
        },
        {
          blockType: 'iconList',
          heading: 'Why Teams Love Us',
          items: [
            { icon: 'zap', title: 'Lightning Fast', description: 'Built for speed with real-time sync across all devices.' },
            { icon: 'shield', title: 'Enterprise Security', description: 'SOC 2 compliant with end-to-end encryption.' },
            { icon: 'users', title: 'Team Collaboration', description: 'Work together seamlessly with built-in collaboration tools.' },
            { icon: 'bar-chart', title: 'Powerful Analytics', description: 'Get insights that help you make better decisions.' },
          ],
        },
        {
          blockType: 'content',
          columns: [
            {
              size: 'full',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Features That Matter' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Everything you need to run your business, nothing you don\'t.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'tabs',
          heading: 'Product Features',
          tabs: [
            {
              label: 'Dashboard',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'paragraph', children: [{ type: 'text', text: 'A beautiful, customizable dashboard that gives you a complete overview of your business at a glance.' }] },
                  ],
                },
              },
            },
            {
              label: 'Automation',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'paragraph', children: [{ type: 'text', text: 'Automate repetitive tasks and workflows to save time and reduce errors.' }] },
                  ],
                },
              },
            },
            {
              label: 'Integrations',
              content: {
                root: {
                  type: 'root',
                  children: [
                    { type: 'paragraph', children: [{ type: 'text', text: 'Connect with 100+ tools you already use, including Slack, Zapier, and more.' }] },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'stats',
          heading: 'Proven Results',
          stats: [
            { value: '10K+', label: 'Active Teams' },
            { value: '99.9%', label: 'Uptime' },
            { value: '50%', label: 'Time Saved' },
            { value: '4.9/5', label: 'Rating' },
          ],
        },
        {
          blockType: 'testimonial',
          heading: 'What Our Customers Say',
          testimonials: [
            {
              quote: 'This tool has transformed how our team works. We\'ve cut our meeting time in half and our productivity has skyrocketed.',
              author: 'Jane Smith',
              role: 'VP of Operations, TechCorp',
            },
            {
              quote: 'The best investment we\'ve made for our remote team. Onboarding was a breeze and support is incredible.',
              author: 'Mark Johnson',
              role: 'CEO, StartupXYZ',
            },
          ],
        },
        {
          blockType: 'pricing',
          heading: 'Simple, Transparent Pricing',
          description: 'Start free, upgrade when you need to.',
          plans: [
            {
              name: 'Starter',
              price: '$0',
              period: 'forever',
              features: ['Up to 5 users', 'Basic features', 'Community support'],
              cta: { label: 'Get Started', link: '/signup' },
            },
            {
              name: 'Pro',
              price: '$29',
              period: 'per user/month',
              features: ['Unlimited users', 'All features', 'Priority support', 'Advanced analytics'],
              cta: { label: 'Start Trial', link: '/signup?plan=pro' },
              highlighted: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              period: '',
              features: ['Custom deployment', 'Dedicated support', 'SLA guarantee', 'Custom integrations'],
              cta: { label: 'Contact Sales', link: '/contact' },
            },
          ],
        },
        {
          blockType: 'callToAction',
          heading: 'Ready to Get Started?',
          text: 'Join thousands of teams already using our platform.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/signup',
                label: 'Start Free Trial',
                appearance: 'default',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'Features',
      slug: 'features',
      meta: {
        title: 'Features | AppName',
        description: 'Explore all the powerful features of our platform.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Powerful Features',
          subtitle: 'Everything you need to succeed, built into one platform.',
        },
        {
          blockType: 'iconList',
          heading: 'Core Features',
          items: [
            { icon: 'layout', title: 'Intuitive Interface', description: 'Clean, modern design that\'s easy to use.' },
            { icon: 'zap', title: 'Real-time Sync', description: 'Changes sync instantly across all devices.' },
            { icon: 'lock', title: 'Bank-level Security', description: 'Your data is protected with enterprise-grade security.' },
            { icon: 'globe', title: 'Works Everywhere', description: 'Access from any device, anywhere in the world.' },
          ],
        },
      ],
    },
    {
      title: 'Pricing',
      slug: 'pricing',
      meta: {
        title: 'Pricing | AppName',
        description: 'Simple, transparent pricing for teams of all sizes.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Simple Pricing',
          subtitle: 'No hidden fees. No surprises. Cancel anytime.',
        },
        {
          blockType: 'pricing',
          plans: [
            {
              name: 'Starter',
              price: '$0',
              period: 'forever',
              features: ['Up to 5 users', 'Basic features', 'Community support'],
              cta: { label: 'Get Started', link: '/signup' },
            },
            {
              name: 'Pro',
              price: '$29',
              period: 'per user/month',
              features: ['Unlimited users', 'All features', 'Priority support', 'Advanced analytics'],
              cta: { label: 'Start Trial', link: '/signup?plan=pro' },
              highlighted: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              period: '',
              features: ['Custom deployment', 'Dedicated support', 'SLA guarantee', 'Custom integrations'],
              cta: { label: 'Contact Sales', link: '/contact' },
            },
          ],
        },
        {
          blockType: 'faq',
          heading: 'Frequently Asked Questions',
          items: [
            { question: 'Can I change plans later?', answer: 'Yes, you can upgrade or downgrade at any time.' },
            { question: 'Is there a free trial?', answer: 'Yes, all paid plans come with a 14-day free trial.' },
            { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards and PayPal.' },
          ],
        },
      ],
    },
    {
      title: 'Contact',
      slug: 'contact',
      meta: {
        title: 'Contact | AppName',
        description: 'Get in touch with our team.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Contact Us',
          subtitle: 'Have questions? We\'re here to help.',
        },
        {
          blockType: 'content',
          columns: [
            {
              size: 'half',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h3',
                      children: [{ type: 'text', text: 'Sales' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'sales@appname.com\nBook a demo to see how we can help your team.' }],
                    },
                  ],
                },
              },
            },
            {
              size: 'half',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h3',
                      children: [{ type: 'text', text: 'Support' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'support@appname.com\nCheck our docs or reach out for help.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
      ],
    },
  ],
  navigation: {
    name: 'Main Navigation',
    items: [
      { label: 'Home', link: { type: 'custom', url: '/' } },
      { label: 'Features', link: { type: 'custom', url: '/features' } },
      { label: 'Pricing', link: { type: 'custom', url: '/pricing' } },
      { label: 'Docs', link: { type: 'custom', url: '/docs', newTab: true } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: false,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Start Free Trial',
      link: '/signup',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', link: { type: 'custom', url: '/features' } },
          { label: 'Pricing', link: { type: 'custom', url: '/pricing' } },
          { label: 'Integrations', link: { type: 'custom', url: '/integrations' } },
          { label: 'Changelog', link: { type: 'custom', url: '/changelog' } },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Documentation', link: { type: 'custom', url: '/docs' } },
          { label: 'API Reference', link: { type: 'custom', url: '/api' } },
          { label: 'Blog', link: { type: 'custom', url: '/blog' } },
          { label: 'Status', link: { type: 'custom', url: '/status' } },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', link: { type: 'custom', url: '/about' } },
          { label: 'Careers', link: { type: 'custom', url: '/careers' } },
          { label: 'Contact', link: { type: 'custom', url: '/contact' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'github', url: 'https://github.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
    copyright: '© {year} AppName. All rights reserved.',
    description: 'The tool your team needs to succeed.',
  },
}
