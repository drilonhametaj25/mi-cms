/**
 * Page types
 */

import type {
  ID,
  Timestamp,
  Status,
  SEOFields,
  MediaRef,
} from './common';

// Block type will be a union of all block types
// For now, using a generic interface
export interface BlockBase {
  id: string;
  blockType: string;
}

export interface Page extends SEOFields {
  id: ID;
  title: string;
  slug: string;
  status: Status;
  layout: BlockBase[];
  template?: string;
  created_by?: ID;
  created_at: Timestamp;
  updated_at: Timestamp;
  published_at?: Timestamp;
}

export interface CreatePageData {
  title: string;
  slug?: string; // auto-generated if not provided
  status?: Status;
  layout?: BlockBase[];
  template?: string;
  meta_title?: string;
  meta_description?: string;
  og_image?: ID;
}

export interface UpdatePageData extends Partial<CreatePageData> {
  published_at?: Timestamp;
}

export interface PageQueryOptions {
  page?: number;
  limit?: number;
  status?: Status;
  template?: string;
  sort?: string;
}
