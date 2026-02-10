/**
 * Product types
 */

import type {
  ID,
  Timestamp,
  Currency,
  ProductType,
  SEOFields,
  MediaRef,
} from './common';

export type ProductStatus = 'draft' | 'published' | 'archived';

export interface Product extends SEOFields {
  id: ID;
  title: string;
  slug: string;
  description: string; // richtext
  price: number;
  compare_at_price?: number;
  currency: Currency;
  sku: string;
  stock_quantity: number;
  status: ProductStatus;
  product_type: ProductType;
  images: MediaRef[];
  categories: ID[];
  tags: ID[];
  stripe_product_id?: string;
  stripe_price_id?: string;
  created_by?: ID;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface CreateProductData {
  title: string;
  slug?: string;
  description: string;
  price: number;
  compare_at_price?: number;
  currency?: Currency;
  sku: string;
  stock_quantity?: number;
  status?: ProductStatus;
  product_type: ProductType;
  images?: ID[];
  categories?: ID[];
  tags?: ID[];
  meta_title?: string;
  meta_description?: string;
}

export interface UpdateProductData extends Partial<CreateProductData> {}

export interface ProductQueryOptions {
  page?: number;
  limit?: number;
  status?: ProductStatus;
  category?: string;
  tag?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: string;
}

export interface CartItem {
  product_id: ID;
  title: string;
  price: number;
  quantity: number;
  image?: MediaRef;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  currency: Currency;
}
