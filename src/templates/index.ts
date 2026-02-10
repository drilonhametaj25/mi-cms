import type { SiteSetting } from '@/payload-types'

export interface TemplateNavItem {
  label: string
  link: {
    type: 'custom' | 'reference'
    url?: string
    newTab?: boolean
  }
  children?: TemplateNavItem[]
}

export interface TemplateFooterColumn {
  title: string
  links: Array<{
    label: string
    link: {
      type: 'custom' | 'reference'
      url?: string
      newTab?: boolean
    }
  }>
}

export interface TemplatePage {
  title: string
  slug: string
  layout: Array<Record<string, unknown>>
  meta?: {
    title?: string
    description?: string
  }
}

export interface Template {
  name: string
  description: string
  pages: TemplatePage[]
  navigation: {
    name: string
    items: TemplateNavItem[]
  }
  header: {
    transparentMode?: boolean
    sticky?: boolean
    cta?: {
      enabled: boolean
      label: string
      link: string
      style: 'primary' | 'secondary' | 'outline'
    }
  }
  footer: {
    columns?: TemplateFooterColumn[]
    socialLinks?: Array<{
      platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'github'
      url: string
    }>
    copyright?: string
    description?: string
  }
  siteSettings?: Partial<SiteSetting>
}

// Template imports
import { agencyTemplate } from './agency'
import { portfolioTemplate } from './portfolio'
import { blogTemplate } from './blog'
import { ecommerceTemplate } from './ecommerce'
import { saasTemplate } from './saas'
import { restaurantTemplate } from './restaurant'
import { corporateTemplate } from './corporate'

export const templates: Record<string, Template> = {
  agency: agencyTemplate,
  portfolio: portfolioTemplate,
  blog: blogTemplate,
  ecommerce: ecommerceTemplate,
  saas: saasTemplate,
  restaurant: restaurantTemplate,
  corporate: corporateTemplate,
}

export function getTemplateNames(): string[] {
  return Object.keys(templates)
}

export function getTemplate(name: string): Template | undefined {
  return templates[name]
}
