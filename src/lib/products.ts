import type { Product } from '../types';

export const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Gadgets', 'Accessories', 'Trending'];

export const demoProducts: Product[] = [
  {
    id: 'p1', slug: 'sonic-buds-pro', name: 'Sonic Buds Pro', category: 'Electronics',
    description: 'Low-latency wireless earbuds with deep bass, ENC calling and a 32-hour case battery.',
    price: 1499, originalPrice: 2999, discount: 50, rating: 4.6, reviewCount: 218, stock: 42,
    images: ['https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1200&q=80'],
    tags: ['audio', 'buds', 'deal'], specs: { Warranty: '6 months', Battery: '32 hours', Source: 'Demo seed' }, featured: true, published: true
  },
  {
    id: 'p2', slug: 'aura-smartwatch', name: 'Aura Smartwatch', category: 'Gadgets',
    description: 'AMOLED smartwatch with fitness tracking, Bluetooth calling and IP68 splash resistance.',
    price: 2299, originalPrice: 4999, discount: 54, rating: 4.4, reviewCount: 163, stock: 25,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'],
    tags: ['watch', 'fitness'], specs: { Display: 'AMOLED', Water: 'IP68', Source: 'Demo seed' }, featured: true, published: true
  },
  {
    id: 'p3', slug: 'urban-sling-bag', name: 'Urban Sling Bag', category: 'Fashion',
    description: 'Premium compact sling with anti-theft pocket and water-resistant finish.',
    price: 899, originalPrice: 1599, discount: 44, rating: 4.3, reviewCount: 91, stock: 88,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80'],
    tags: ['bag', 'travel'], specs: { Material: 'Polyester', Capacity: '8L', Source: 'Demo seed' }, published: true
  },
  {
    id: 'p4', slug: 'glow-care-kit', name: 'Glow Care Kit', category: 'Beauty',
    description: 'Curated grooming and skin-care essentials for daily freshness.',
    price: 1199, originalPrice: 1999, discount: 40, rating: 4.5, reviewCount: 137, stock: 31,
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80'],
    tags: ['beauty', 'care'], specs: { Items: '5', Skin: 'All types', Source: 'Demo seed' }, featured: true, published: true
  },
  {
    id: 'p5', slug: 'chefmate-organizer', name: 'ChefMate Organizer', category: 'Home & Kitchen',
    description: 'Space-saving kitchen rack with modular shelves and premium matte finish.',
    price: 799, originalPrice: 1299, discount: 38, rating: 4.2, reviewCount: 62, stock: 0,
    images: ['https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80'],
    tags: ['kitchen', 'home'], specs: { Material: 'Steel', Source: 'Demo seed' }, published: true
  }
];

export const findProduct = (slug: string) => demoProducts.find((product) => product.slug === slug);
export const productsById = new Map(demoProducts.map((product) => [product.id, product]));
