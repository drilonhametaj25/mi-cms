import type { Template } from './index'

export const portfolioTemplate: Template = {
  name: 'Portfolio',
  description: 'Personal portfolio template for designers, developers, and creatives',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'John Doe | Designer & Developer',
        description: 'Portfolio of John Doe, a creative designer and developer based in San Francisco.',
      },
      layout: [
        {
          blockType: 'hero',
          title: "Hi, I'm John Doe",
          subtitle: "I'm a designer and developer who loves creating beautiful, functional digital experiences. Currently available for freelance work.",
          links: [
            {
              link: {
                type: 'custom',
                url: '/projects',
                label: 'View My Work',
                appearance: 'default',
              },
            },
            {
              link: {
                type: 'custom',
                url: '/contact',
                label: 'Get In Touch',
                appearance: 'outline',
              },
            },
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
                      children: [{ type: 'text', text: 'Featured Projects' }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'gallery',
          heading: '',
          images: [],
        },
        {
          blockType: 'iconList',
          heading: 'Skills & Expertise',
          items: [
            { icon: 'layout', title: 'UI/UX Design', description: 'Creating intuitive interfaces and user experiences.' },
            { icon: 'code', title: 'Frontend Development', description: 'Building responsive websites with React & Next.js.' },
            { icon: 'palette', title: 'Brand Design', description: 'Crafting visual identities that stand out.' },
            { icon: 'smartphone', title: 'Mobile Design', description: 'Designing for iOS and Android platforms.' },
          ],
        },
        {
          blockType: 'latestPosts',
          heading: 'Latest Articles',
          description: 'Thoughts on design, development, and the creative process.',
          columns: '3',
          limit: 3,
        },
      ],
    },
    {
      title: 'About',
      slug: 'about',
      meta: {
        title: 'About Me | John Doe',
        description: 'Learn more about my background, experience, and approach to design.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'About Me',
          subtitle: 'Designer, developer, and creative problem solver.',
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
                      type: 'paragraph',
                      children: [{ type: 'text', text: "I'm a multidisciplinary designer with over 8 years of experience creating digital products for startups and established brands. My approach combines strategic thinking with hands-on design and development skills." }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: "When I'm not designing, you can find me hiking in the mountains, reading about technology, or experimenting with new creative tools." }],
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          blockType: 'timeline',
          heading: 'Experience',
          items: [
            { year: '2020 - Present', title: 'Freelance Designer & Developer', description: 'Working with clients worldwide on web and mobile projects.' },
            { year: '2017 - 2020', title: 'Senior Designer at TechCo', description: 'Led design for flagship product used by millions.' },
            { year: '2015 - 2017', title: 'UI Designer at StartupXYZ', description: 'Designed interfaces for early-stage startup.' },
          ],
        },
      ],
    },
    {
      title: 'Projects',
      slug: 'projects',
      meta: {
        title: 'Projects | John Doe',
        description: 'A collection of my design and development work.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Projects',
          subtitle: 'A selection of work I\'m proud of.',
        },
        {
          blockType: 'gallery',
          heading: '',
          images: [],
        },
      ],
    },
    {
      title: 'Blog',
      slug: 'blog',
      meta: {
        title: 'Blog | John Doe',
        description: 'Thoughts on design, development, and creativity.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Blog',
          subtitle: 'Thoughts, tutorials, and insights.',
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
        title: 'Contact | John Doe',
        description: 'Get in touch for collaborations or just to say hi.',
      },
      layout: [
        {
          blockType: 'hero',
          title: "Let's Work Together",
          subtitle: "Have a project in mind? I'd love to hear about it.",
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
                      type: 'paragraph',
                      children: [{ type: 'text', text: "I'm currently available for freelance work and interesting collaborations. Whether you have a specific project in mind or just want to chat about possibilities, feel free to reach out." }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Email: hello@johndoe.com' }],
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
      { label: 'Projects', link: { type: 'custom', url: '/projects' } },
      { label: 'Blog', link: { type: 'custom', url: '/blog' } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: false,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Hire Me',
      link: '/contact',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Navigation',
        links: [
          { label: 'Home', link: { type: 'custom', url: '/' } },
          { label: 'About', link: { type: 'custom', url: '/about' } },
          { label: 'Projects', link: { type: 'custom', url: '/projects' } },
          { label: 'Blog', link: { type: 'custom', url: '/blog' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'github', url: 'https://github.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
    copyright: '© {year} John Doe. All rights reserved.',
    description: 'Designer & Developer based in San Francisco.',
  },
}
