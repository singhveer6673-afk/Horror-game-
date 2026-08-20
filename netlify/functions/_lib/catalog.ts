export const catalog = [
  { id: 'p1', priceInr: 1499, stock: 42, name: 'Sonic Buds Pro' },
  { id: 'p2', priceInr: 2299, stock: 25, name: 'Aura Smartwatch' },
  { id: 'p3', priceInr: 899, stock: 88, name: 'Urban Sling Bag' },
  { id: 'p4', priceInr: 1199, stock: 31, name: 'Glow Care Kit' },
  { id: 'p5', priceInr: 799, stock: 0, name: 'ChefMate Organizer' }
];

export function priceCart(items: Array<{ productId: string; quantity: number }>) {
  let subtotalInr = 0;
  for (const item of items) {
    const product = catalog.find((candidate) => candidate.id === item.productId);
    if (!product || product.stock < item.quantity) throw new Error('OUT_OF_STOCK_OR_INVALID_PRODUCT');
    subtotalInr += product.priceInr * item.quantity;
  }
  const discountInr = Math.round(subtotalInr * 0.05);
  const shippingInr = subtotalInr === 0 || subtotalInr > 999 ? 0 : 79;
  return { subtotalInr, discountInr, shippingInr, totalInr: subtotalInr - discountInr + shippingInr };
}
