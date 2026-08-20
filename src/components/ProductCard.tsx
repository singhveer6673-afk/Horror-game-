import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <motion.article whileHover={{ y: -6 }} className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-200/80">
      <Link to={`/product/${product.slug}`}>
        <img className="h-52 w-full rounded-2xl object-cover" src={product.images[0]} alt={product.name} />
        <div className="mt-3 flex items-center justify-between"><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">{product.category}</span><span className="flex items-center gap-1 text-amber-500"><Star size={16} fill="currentColor" />{product.rating}</span></div>
        <h3 className="mt-2 text-lg font-black text-slate-950">{product.name}</h3>
      </Link>
      <p className="text-sm text-slate-500">{product.stock ? `${product.stock} in stock` : 'Out of stock'}</p>
      <div className="mt-2 flex items-end gap-2"><b className="text-2xl">₹{product.price}</b><del className="text-slate-400">₹{product.originalPrice}</del><span className="text-sm font-bold text-emerald-600">{product.discount}% off</span></div>
      <div className="mt-4 flex gap-2"><button disabled={!product.stock} onClick={() => add(product.id)} className="flex-1 rounded-2xl bg-slate-950 px-4 py-3 font-bold text-white disabled:bg-slate-300"><ShoppingBag className="inline" size={18} /> Add</button><button className="rounded-2xl border p-3" aria-label="Add to wishlist"><Heart /></button></div>
    </motion.article>
  );
}
