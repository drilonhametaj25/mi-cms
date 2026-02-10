/**
 * Common types - Single Source of Truth
 * Import these types throughout the application
 */

// Base types
export type ID = string; // UUID
export type Timestamp = string; // ISO 8601

// Enums
export type Currency = 'EUR' | 'USD' | 'GBP';
export type Status = 'draft' | 'published';
export type UserRole = 'admin' | 'editor' | 'user';
export type ProductType = 'physical' | 'digital';
export type PaymentMethod = 'stripe' | 'paypal';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type CategoryType = 'product' | 'blog' | 'both';

// Interfaces
export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
}

export interface SEOFields {
  meta_title?: string;
  meta_description?: string;
  og_image?: MediaRef;
  no_index?: boolean;
}

export interface MediaRef {
  id: ID;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface PaginatedResponse<T> {
  docs: T[];
  totalDocs: number;
  totalPages: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

// Utility types
export interface TimestampFields {
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface PublishableFields extends TimestampFields {
  status: Status;
  published_at?: Timestamp;
}

export interface SlugField {
  slug: string;
}
