import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { productsById } from '../lib/products';
import type { CartItem } from '../types';

type CartContextValue = {
  items: CartItem[];
  add: (productId: string, quantity?: number) => void;
  setQty: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = 'masti-mart-cart-v1';

function readCart(): CartItem[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]') as CartItem[];
    return parsed.filter((item) => productsById.has(item.product.id));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const save = (next: CartItem[]) => {
    setItems(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };
  const add = (productId: string, quantity = 1) => {
    const product = productsById.get(productId);
    if (!product || product.stock < 1) return;
    const next = items.some((item) => item.product.id === productId)
      ? items.map((item) => item.product.id === productId ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item)
      : [...items, { product, quantity: Math.min(quantity, product.stock) }];
    save(next);
  };
  const setQty = (productId: string, quantity: number) => save(items.map((item) => item.product.id === productId ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) } : item));
  const remove = (productId: string) => save(items.filter((item) => item.product.id !== productId));
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * 0.05);
  const shipping = subtotal === 0 || subtotal > 999 ? 0 : 79;
  const total = subtotal - discount + shipping;
  const value = useMemo(() => ({ items, add, setQty, remove, clear: () => save([]), subtotal, discount, shipping, total }), [items, subtotal, discount, shipping, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
