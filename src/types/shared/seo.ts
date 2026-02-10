/**
 * SEO types
 */

import type { MediaRef } from './common';

export interface MetaData {
  title: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  robots?: string;
  openGraph?: OpenGraphData;
  twitter?: TwitterCardData;
}

export interface OpenGraphData {
  title: string;
  description?: string;
  type: 'website' | 'article' | 'product';
  url: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  siteName?: string;
  locale?: string;
}

export interface TwitterCardData {
  card: 'summary' | 'summary_large_image';
  title: string;
  description?: string;
  image?: string;
  site?: string;
  creator?: string;
}

// JSON-LD Schema types
export type JsonLdType =
  | 'WebSite'
  | 'Organization'
  | 'BreadcrumbList'
  | 'Article'
  | 'BlogPosting'
  | 'Product'
  | 'FAQPage'
  | 'LocalBusiness';

export interface BreadcrumbItem {
  name: string;
  url: string;
  position: number;
}

export interface JsonLdWebSite {
  '@type': 'WebSite';
  name: string;
  url: string;
  description?: string;
  potentialAction?: {
    '@type': 'SearchAction';
    target: string;
    'query-input': string;
  };
}

export interface JsonLdOrganization {
  '@type': 'Organization';
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
}

export interface JsonLdBreadcrumbList {
  '@type': 'BreadcrumbList';
  itemListElement: {
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }[];
}

export interface JsonLdArticle {
  '@type': 'Article' | 'BlogPosting';
  headline: string;
  description?: string;
  image?: string;
  author: {
    '@type': 'Person';
    name: string;
  };
  datePublished: string;
  dateModified?: string;
}

export interface JsonLdProduct {
  '@type': 'Product';
  name: string;
  description?: string;
  image?: string;
  sku?: string;
  offers: {
    '@type': 'Offer';
    price: number;
    priceCurrency: string;
    availability: string;
    url: string;
  };
}

export interface JsonLdFAQPage {
  '@type': 'FAQPage';
  mainEntity: {
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }[];
}

export interface SitemapEntry {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}
