import type { Template } from './index'

export const agencyTemplate: Template = {
  name: 'Agency',
  description: 'Creative agency template with portfolio showcase, services, and team sections',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'Creative Agency | Transform Your Brand',
        description: 'Award-winning creative agency specializing in branding, web design, and digital marketing.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'We Create Digital Experiences That Matter',
          subtitle: 'Award-winning creative agency helping brands stand out in the digital world through innovative design and strategy.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Start a Project',
                appearance: 'default',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/portfolio',
                label: 'View Our Work',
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
                      children: [{ type: 'text', text: 'Our Services' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'We offer a full range of creative services to help your brand succeed.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'iconList',
          heading: 'What We Do',
          items: [
            { icon: 'palette', title: 'Brand Identity', description: 'Creating memorable brands that resonate with your audience.' },
            { icon: 'globe', title: 'Web Design', description: 'Beautiful, functional websites that drive results.' },
            { icon: 'megaphone', title: 'Digital Marketing', description: 'Strategic campaigns that grow your business.' },
            { icon: 'video', title: 'Video Production', description: 'Compelling video content that tells your story.' },
          ],
        },
        {
          blockType: 'stats',
          heading: 'Results That Speak',
          stats: [
            { value: '150+', label: 'Projects Completed' },
            { value: '50+', label: 'Happy Clients' },
            { value: '10+', label: 'Years Experience' },
            { value: '25+', label: 'Awards Won' },
          ],
        },
        {
          blockType: 'testimonial',
          heading: 'What Clients Say',
          testimonials: [
            {
              quote: 'Working with this agency transformed our brand. Their creative vision and attention to detail exceeded all expectations.',
              author: 'Sarah Johnson',
              role: 'CEO, TechStart Inc.',
            },
          ],
        },
        {
          blockType: 'callToAction',
          heading: 'Ready to Transform Your Brand?',
          text: "Let's create something amazing together. Get in touch to discuss your project.",
          links: [
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Get Started',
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
        title: 'About Us | Creative Agency',
        description: 'Learn about our story, values, and the team behind our creative work.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'About Our Agency',
          subtitle: "We're a team of passionate creatives dedicated to helping brands tell their stories.",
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
                      children: [{ type: 'text', text: 'Our Story' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Founded in 2014, we started with a simple mission: create meaningful digital experiences that connect brands with their audiences. Today, we continue that mission with a growing team of designers, developers, and strategists.' }],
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
                      children: [{ type: 'text', text: 'Our Values' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Creativity, collaboration, and craftsmanship are at the heart of everything we do. We believe in building lasting partnerships with our clients based on trust and transparency.' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'team',
          heading: 'Meet Our Team',
          members: [],
        },
      ],
    },
    {
      title: 'Services',
      slug: 'services',
      meta: {
        title: 'Our Services | Creative Agency',
        description: 'Explore our full range of creative and digital services.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Services',
          subtitle: 'Full-service creative solutions for modern brands.',
        },
        {
          blockType: 'iconList',
          heading: 'What We Offer',
          items: [
            { icon: 'palette', title: 'Brand Identity', description: 'Logo design, brand guidelines, visual identity systems.' },
            { icon: 'globe', title: 'Web Design & Development', description: 'Custom websites, e-commerce, web applications.' },
            { icon: 'megaphone', title: 'Digital Marketing', description: 'SEO, social media, content marketing, PPC.' },
            { icon: 'video', title: 'Video & Motion', description: 'Brand videos, animations, social content.' },
            { icon: 'camera', title: 'Photography', description: 'Product photography, lifestyle shoots, headshots.' },
            { icon: 'pen-tool', title: 'Print Design', description: 'Brochures, packaging, marketing materials.' },
          ],
        },
      ],
    },
    {
      title: 'Portfolio',
      slug: 'portfolio',
      meta: {
        title: 'Our Work | Creative Agency',
        description: 'Explore our portfolio of creative projects and case studies.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Our Work',
          subtitle: 'A selection of projects we\'re proud of.',
        },
        {
          blockType: 'gallery',
          heading: 'Featured Projects',
          images: [],
        },
      ],
    },
    {
      title: 'Contact',
      slug: 'contact',
      meta: {
        title: 'Contact Us | Creative Agency',
        description: 'Get in touch to discuss your project.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Get In Touch',
          subtitle: "Ready to start your project? We'd love to hear from you.",
        },
        {
          blockType: 'content',
          columns: [
            {
              size: 'twoThirds',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: "Fill out the form below and we'll get back to you within 24 hours." }],
                    },
                  ],
                },
              },
            },
            {
              size: 'oneThird',
              richText: {
                root: {
                  type: 'root',
                  children: [
                    {
                      type: 'heading',
                      tag: 'h3',
                      children: [{ type: 'text', text: 'Contact Info' }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'hello@agency.com\n+1 (555) 123-4567\n123 Creative Street\nNew York, NY 10001' }],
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
      { label: 'About', link: { type: 'custom', url: '/about' } },
      { label: 'Services', link: { type: 'custom', url: '/services' } },
      { label: 'Portfolio', link: { type: 'custom', url: '/portfolio' } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: true,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Start a Project',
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
          { label: 'Services', link: { type: 'custom', url: '/services' } },
          { label: 'Portfolio', link: { type: 'custom', url: '/portfolio' } },
          { label: 'Contact', link: { type: 'custom', url: '/contact' } },
        ],
      },
      {
        title: 'Services',
        links: [
          { label: 'Branding', link: { type: 'custom', url: '/services#branding' } },
          { label: 'Web Design', link: { type: 'custom', url: '/services#web' } },
          { label: 'Marketing', link: { type: 'custom', url: '/services#marketing' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'instagram', url: 'https://instagram.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
    copyright: '© {year} Creative Agency. All rights reserved.',
    description: 'Award-winning creative agency helping brands stand out.',
  },
}
