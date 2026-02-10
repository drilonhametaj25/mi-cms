import type { Template } from './index'

export const blogTemplate: Template = {
  name: 'Blog',
  description: 'Content-focused blog template with categories and newsletter',
  pages: [
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'The Blog | Insights & Stories',
        description: 'Discover articles on technology, design, and personal growth.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Welcome to The Blog',
          subtitle: 'Exploring ideas at the intersection of technology, design, and life.',
          links: [
            {
              link: {
                type: 'custom',
                url: '/blog',
                label: 'Start Reading',
                appearance: 'default',
              },
            },
          ],
        },
        {
          blockType: 'latestPosts',
          heading: 'Latest Posts',
          description: 'Fresh content published regularly.',
          columns: '3',
          limit: 6,
          showReadMore: true,
          readMoreLink: '/blog',
        },
        {
          blockType: 'newsletter',
          heading: 'Stay Updated',
          description: 'Subscribe to get the latest articles delivered to your inbox.',
          buttonLabel: 'Subscribe',
        },
        {
          blockType: 'categoryFilter',
          heading: 'Browse by Category',
          variant: 'pills',
        },
      ],
    },
    {
      title: 'Blog',
      slug: 'blog',
      meta: {
        title: 'All Articles | The Blog',
        description: 'Browse all articles and posts.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'All Articles',
          subtitle: 'Browse our complete collection of posts.',
        },
        {
          blockType: 'categoryFilter',
          variant: 'pills',
          showAll: true,
        },
        {
          blockType: 'postGrid',
          columns: '3',
          showExcerpt: true,
          showAuthor: true,
          showDate: true,
          showCategory: true,
        },
      ],
    },
    {
      title: 'About',
      slug: 'about',
      meta: {
        title: 'About | The Blog',
        description: 'Learn about the author and the story behind this blog.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'About',
          subtitle: 'The story behind the words.',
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
                      children: [{ type: 'text', text: "Hi, I'm the author of this blog. I write about technology, design, personal development, and the occasional adventure. My goal is to share insights that inspire and educate." }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: "I've been writing online for over 10 years, and this blog is my latest project. I hope you find something here that resonates with you." }],
                    },
                  ],
                },
              },
            },
          ],
        },
      ],
    },
    {
      title: 'Contact',
      slug: 'contact',
      meta: {
        title: 'Contact | The Blog',
        description: 'Get in touch for collaborations or questions.',
      },
      layout: [
        {
          blockType: 'hero',
          title: 'Contact',
          subtitle: 'Have a question or want to collaborate?',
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
                      children: [{ type: 'text', text: "I'd love to hear from you! Whether you have a question about an article, want to suggest a topic, or are interested in collaborating, feel free to reach out." }],
                    },
                    {
                      type: 'paragraph',
                      children: [{ type: 'text', text: 'Email: hello@theblog.com' }],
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
      { label: 'Blog', link: { type: 'custom', url: '/blog' } },
      { label: 'About', link: { type: 'custom', url: '/about' } },
      { label: 'Contact', link: { type: 'custom', url: '/contact' } },
    ],
  },
  header: {
    transparentMode: false,
    sticky: true,
    cta: {
      enabled: true,
      label: 'Subscribe',
      link: '/#newsletter',
      style: 'primary',
    },
  },
  footer: {
    columns: [
      {
        title: 'Navigation',
        links: [
          { label: 'Home', link: { type: 'custom', url: '/' } },
          { label: 'Blog', link: { type: 'custom', url: '/blog' } },
          { label: 'About', link: { type: 'custom', url: '/about' } },
          { label: 'Contact', link: { type: 'custom', url: '/contact' } },
        ],
      },
      {
        title: 'Categories',
        links: [
          { label: 'Technology', link: { type: 'custom', url: '/blog/category/technology' } },
          { label: 'Design', link: { type: 'custom', url: '/blog/category/design' } },
          { label: 'Lifestyle', link: { type: 'custom', url: '/blog/category/lifestyle' } },
        ],
      },
    ],
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'instagram', url: 'https://instagram.com' },
    ],
    copyright: '© {year} The Blog. All rights reserved.',
    description: 'Insights and stories on technology, design, and life.',
  },
}
