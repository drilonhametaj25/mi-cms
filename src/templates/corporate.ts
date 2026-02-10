import type { Template } from './index'

export const corporateTemplate: Template = {
  name: 'Corporate',
  description: 'Professional corporate/business template with services, team, and company info',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'Acme Corp | Business Solutions',
        description: 'Leading provider of business solutions. Helping companies grow since 1990.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Business Solutions for the Modern World',
          subtitle: 'We help companies transform their operations, increase efficiency, and drive growth through innovative solutions and expert consulting.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Get in Touch',
                appearance: 'default',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/services',
                label: 'Our Services',
                appearance: 'outline',
              },
            },
          ],
        },
        {
          blockType: 'logoCloud',
          heading: 'Trusted by Industry Leaders',
          logos: [],
        },
        {
          blockType: 'stats',
          heading: 'Our Track Record',
          stats: [
            { value: '30+', label: 'Years Experience' },
            { value: '500+', label: 'Clients Served' },
            { value: '50+', label: 'Industries' },
            { value: '98%', label: 'Client Satisfaction' },
          ],
        },
        {
          blockType: 'iconList',
          heading: 'Our Services',
          items: [
            { icon: 'briefcase', title: 'Consulting', description: 'Strategic advice to help you make better business decisions.' },
            { icon: 'bar-chart', title: 'Analytics', description: 'Data-driven insights to optimize your operations.' },
            { icon: 'users', title: 'HR Solutions', description: 'Talent management and workforce optimization.' },
            { icon: 'cog', title: 'Operations', description: 'Process improvement and efficiency solutions.' },
          ],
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
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Why Choose Us?' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'With over 30 years of experience, we bring deep industry knowledge and proven methodologies to every engagement. Our team of experts works closely with you to understand your unique challenges and deliver tailored solutions.' }],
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
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Our Approach' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'We believe in building long-term partnerships with our clients. Our collaborative approach ensures that solutions are not only effective but sustainable, driving lasting value for your organization.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'testimonial',
          heading: 'Client Success Stories',
          testimonials: [
            {
              quote: 'Acme Corp helped us streamline our operations and reduce costs by 25%. Their expertise and professionalism exceeded our expectations.',
              author: 'Robert Chen',
              role: 'CFO, Manufacturing Inc.',
            },
            {
              quote: 'Working with Acme was a game-changer for our company. They brought fresh perspectives and practical solutions to our challenges.',
              author: 'Sarah Williams',
              role: 'CEO, Retail Corp',
            },
          ],
        },
        {
          blockType: 'latestPosts',
          heading: 'Insights & News',
          description: 'The latest from our thought leadership team.',
          columns: '3',
          limit: 3,
          showReadMore: true,
          readMoreLink: '/news',
        },
        {
          blockType: 'callToAction',
          heading: 'Ready to Transform Your Business?',
          text: 'Schedule a consultation with our experts today.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Contact Us',
                appearance: 'default',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'About',
      slug: 'about',
      meta: {
        title: 'About Us | Acme Corp',
        description: 'Learn about our company, values, and leadership team.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'About Acme Corp',
          subtitle: 'Delivering excellence since 1990.',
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
                      children: [{ type: 'text', text: 'Our Mission' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'To empower businesses to achieve their full potential through innovative solutions, expert guidance, and a commitment to excellence.' }],
                    },
                    {
                      type: 'heading',
                      tag: 'h2',
                      children: [{ type: 'text', text: 'Our History' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Founded in 1990, Acme Corp has grown from a small consulting firm to a global leader in business solutions. Over the decades, we have helped thousands of companies across industries transform their operations and achieve sustainable growth.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'iconList',
          heading: 'Our Values',
          items: [
            { icon: 'target', title: 'Excellence', description: 'We strive for the highest quality in everything we do.' },
            { icon: 'handshake', title: 'Integrity', description: 'We operate with honesty and transparency.' },
            { icon: 'users', title: 'Collaboration', description: 'We work as partners with our clients.' },
            { icon: 'trending-up', title: 'Innovation', description: 'We embrace new ideas and technologies.' },
          ],
        },
        {
          blockType: 'team',
          heading: 'Leadership Team',
          members: [],
        },
      ],
    },
    {
      title: 'Services',
      slug: 'services',
      meta: {
        title: 'Our Services | Acme Corp',
        description: 'Comprehensive business solutions to help your company grow.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Services',
          subtitle: 'Comprehensive solutions for modern businesses.',
        },
        {
          blockType: 'iconList',
          heading: 'What We Offer',
          items: [
            { icon: 'briefcase', title: 'Strategic Consulting', description: 'Expert advice to guide your business strategy and decision-making.' },
            { icon: 'bar-chart', title: 'Business Analytics', description: 'Turn data into actionable insights with our analytics services.' },
            { icon: 'users', title: 'Human Capital', description: 'Optimize your workforce with our HR consulting and solutions.' },
            { icon: 'cog', title: 'Operations Excellence', description: 'Streamline processes and improve operational efficiency.' },
            { icon: 'globe', title: 'Digital Transformation', description: 'Navigate the digital landscape with our technology expertise.' },
            { icon: 'shield', title: 'Risk Management', description: 'Identify and mitigate risks to protect your business.' },
          ],
        },
        {
          blockType: 'callToAction',
          heading: 'Need a Custom Solution?',
          text: 'Contact us to discuss your specific requirements.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Get in Touch',
                appearance: 'default',
              },
            },
          ],
        },
      ],
    },
    {
      title: 'Team',
      slug: 'team',
      meta: {
        title: 'Our Team | Acme Corp',
        description: 'Meet the experts behind our success.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Team',
          subtitle: 'Industry experts committed to your success.',
        },
        {
          blockType: 'team',
          heading: 'Leadership',
          members: [],
        },
      ],
    },
    {
      title: 'News',
      slug: 'news',
      meta: {
        title: 'News & Insights | Acme Corp',
        description: 'Latest news and thought leadership from our team.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'News & Insights',
          subtitle: 'Stay informed with the latest from Acme Corp.',
        },
        {
          blockType: 'latestPosts',
          columns: '2',
          limit: 10,
        },
      ],
    },
    {
      title: 'Contact',
      slug: 'contact',
      meta: {
        title: 'Contact Us | Acme Corp',
        description: 'Get in touch with our team.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Contact Us',
          subtitle: "Let's discuss how we can help your business grow.",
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
                      children: [{ type: 'text', text: 'Headquarters' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: '100 Business Plaza\nSuite 500\nNew York, NY 10001\n\nPhone: (555) 100-2000\nEmail: info@acmecorp.com' }],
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
                      children: [{ type: 'text', text: 'Regional Offices' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'London | Singapore | Tokyo | Sydney\n\nContact your regional office for local support.' }],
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
      {
        label: 'About',
        link: { type: 'custom', url: '/about' },
        children: [
          { label: 'Our Story', link: { type: 'custom', url: '/about' } },
          { label: 'Leadership', link: { type: 'custom', url: '/team' } },
          { label: 'Values', link: { type: 'custom', url: '/about#values' } },
        ],
      },
      { label: 'Services', link: { type: 'custom', url: '/services' } },
      { label: 'Team', link: { type: 'custom', url: '/team' } },
      { label: 'News', link: { type: 'custom', url: '/news' } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: false,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Contact Us',
      link: '/contact',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Company',
        links: [
          { label: 'About', link: { type: 'custom', url: '/about' } },
          { label: 'Team', link: { type: 'custom', url: '/team' } },
          { label: 'Careers', link: { type: 'custom', url: '/careers' } },
          { label: 'News', link: { type: 'custom', url: '/news' } },
        ],
      },
      {
        title: 'Services',
        links: [
          { label: 'Consulting', link: { type: 'custom', url: '/services#consulting' } },
          { label: 'Analytics', link: { type: 'custom', url: '/services#analytics' } },
          { label: 'Operations', link: { type: 'custom', url: '/services#operations' } },
        ],
      },
      {
        title: 'Contact',
        links: [
          { label: 'Get in Touch', link: { type: 'custom', url: '/contact' } },
          { label: 'Locations', link: { type: 'custom', url: '/contact#locations' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'linkedin', url: 'https://linkedin.com' },
      { platform: 'twitter', url: 'https://twitter.com' },
    ],
    copyright: '© {year} Acme Corp. All rights reserved.',
    description: 'Business solutions for the modern world.',
  },
}
