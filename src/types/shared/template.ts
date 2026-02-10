/**
 * Template types
 */

export type TemplateId =
  | 'starter'
  | 'agency'
  | 'ecommerce'
  | 'portfolio'
  | 'blog'
  | 'saas'
  | 'restaurant';

export type TemplateCategory =
  | 'business'
  | 'creative'
  | 'ecommerce'
  | 'blog'
  | 'portfolio';

export interface TemplateColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}

export interface TemplateFonts {
  heading: string;
  body: string;
}

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  preview: string; // path to preview image
  category: TemplateCategory;
  features: TemplateFeature[];
  blocks_used: string[];
  color_scheme: TemplateColorScheme;
  fonts: TemplateFonts;
}

export type TemplateFeature =
  | 'premium-animations'
  | 'portfolio'
  | 'contact-form'
  | 'blog'
  | 'ecommerce'
  | 'testimonials'
  | 'pricing'
  | 'gallery'
  | 'team'
  | 'faq';

export interface TemplateSeedData {
  pages: TemplatePageSeed[];
  navigation: TemplateNavigationSeed;
  siteSettings: TemplateSiteSettingsSeed;
}

export interface TemplatePageSeed {
  title: string;
  slug: string;
  layout: unknown[]; // Block configurations
  isHomepage?: boolean;
}

export interface TemplateNavigationSeed {
  main: {
    label: string;
    slug: string;
  }[];
  footer?: {
    label: string;
    slug: string;
  }[];
}

export interface TemplateSiteSettingsSeed {
  site_name: string;
  tagline?: string;
}
