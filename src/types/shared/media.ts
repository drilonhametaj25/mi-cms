/**
 * Media types
 */

import type { ID, Timestamp } from './common';

export interface MediaSize {
  url: string;
  width: number;
  height: number;
  filename: string;
}

export interface Media {
  id: ID;
  filename: string;
  alt: string;
  mime_type: string;
  file_size: number;
  width: number;
  height: number;
  url: string;
  sizes?: {
    thumbnail?: MediaSize;
    card?: MediaSize;
    tablet?: MediaSize;
  };
  created_by?: ID;
  created_at: Timestamp;
}

export interface UploadMediaData {
  file: File;
  alt: string;
}
