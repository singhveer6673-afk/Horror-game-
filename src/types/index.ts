export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  tags: string[];
  specs: Record<string, string>;
  cjProductId?: string;
  featured?: boolean;
  published: boolean;
};

export type CartLine = { productId: string; variantId?: string; quantity: number };
export type CartItem = { product: Product; quantity: number };
export type OrderStatus = 'Pending Payment' | 'Paid' | 'Processing' | 'Sent to CJ' | 'Fulfilled' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Refunded';
export type PaymentStatus = 'pending' | 'created' | 'paid' | 'failed' | 'refunded';
export type SyncState = 'SYNCED' | 'SYNC_PENDING' | 'SYNC_ERROR' | 'OUT_OF_STOCK';
