/**
 * Blog types
 */

import type {
  ID,
  Timestamp,
  Status,
  SEOFields,
  MediaRef,
  CategoryType,
} from './common';

export interface BlogPost extends SEOFields {
  id: ID;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // richtext with inline blocks
  featured_image?: MediaRef;
  status: Status;
  author: ID;
  categories: ID[];
  tags: ID[];
  read_time: number; // auto-calculated
  created_at: Timestamp;
  updated_at: Timestamp;
  published_at?: Timestamp;
}

export interface Category {
  id: ID;
  name: string;
  slug: string;
  description?: string;
  parent?: ID; // self-referencing
  type: CategoryType;
}

export interface Tag {
  id: ID;
  name: string;
  slug: string;
}

export interface CreateBlogPostData {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  featured_image?: ID;
  status?: Status;
  author: ID;
  categories?: ID[];
  tags?: ID[];
  meta_title?: string;
  meta_description?: string;
}

export interface UpdateBlogPostData extends Partial<CreateBlogPostData> {
  published_at?: Timestamp;
}

export interface BlogPostQueryOptions {
  page?: number;
  limit?: number;
  status?: Status;
  category?: string;
  tag?: string;
  author?: string;
  sort?: string;
}

export interface CreateCategoryData {
  name: string;
  slug?: string;
  description?: string;
  parent?: ID;
  type: CategoryType;
}

export interface CreateTagData {
  name: string;
  slug?: string;
}
