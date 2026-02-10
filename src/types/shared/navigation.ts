/**
 * Navigation types
 */

import type { ID, Timestamp, MediaRef } from './common';

export interface NavigationItem {
  id: string;
  label: string;
  url?: string;
  page_id?: ID;
  children?: NavigationItem[];
  openInNewTab?: boolean;
}

export interface Navigation {
  id: ID;
  name: string; // e.g., 'main', 'footer'
  items: NavigationItem[];
  updated_at: Timestamp;
}

// Globals
export interface SiteSettings {
  site_name: string;
  tagline?: string;
  logo?: MediaRef;
  favicon?: MediaRef;
  social_links?: SocialLink[];
  analytics_id?: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export type SocialPlatform =
  | 'facebook'
  | 'twitter'
  | 'instagram'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'github'
  | 'discord';

export interface HeaderGlobal {
  navigation?: ID;
  cta_button?: CTAButton;
  transparent_on_hero?: boolean;
}

export interface CTAButton {
  label: string;
  url: string;
  style?: 'primary' | 'secondary' | 'outline';
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterLink {
  label: string;
  url?: string;
  page_id?: ID;
}

export interface FooterGlobal {
  navigation?: ID;
  copyright?: string;
  columns?: FooterColumn[];
}

export interface SEODefaults {
  title_suffix?: string;
  default_og_image?: MediaRef;
  robots_config?: RobotsConfig;
}

export interface RobotsConfig {
  index: boolean;
  follow: boolean;
  googleBot?: string;
}
