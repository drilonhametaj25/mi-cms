/**
 * Order types
 */

import type {
  ID,
  Timestamp,
  Currency,
  OrderStatus,
  PaymentMethod,
  Address,
} from './common';

export interface OrderItem {
  product_id: ID;
  title: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: ID;
  order_number: string;
  customer_email: string;
  customer_name: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: Currency;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_intent_id?: string;
  shipping_address: Address;
  billing_address: Address;
  user?: ID; // nullable for guest checkout
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface CreateOrderData {
  customer_email: string;
  customer_name: string;
  items: OrderItem[];
  shipping_address: Address;
  billing_address?: Address;
  payment_method: PaymentMethod;
  user?: ID;
}

export interface UpdateOrderData {
  status?: OrderStatus;
  payment_intent_id?: string;
  shipping_address?: Address;
  billing_address?: Address;
}

// Payment related types
export interface PaymentResult {
  success: boolean;
  paymentId: string;
  clientSecret?: string; // Stripe
  orderId?: string; // PayPal
  error?: string;
}

export interface CaptureResult {
  success: boolean;
  transactionId: string;
  error?: string;
}

export interface RefundResult {
  success: boolean;
  refundId: string;
  amount: number;
  error?: string;
}

export interface WebhookResult {
  success: boolean;
  eventType: string;
  orderId?: string;
  error?: string;
}
