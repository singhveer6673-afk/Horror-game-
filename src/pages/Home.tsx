import { Headphones, PackageCheck, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { categories, demoProducts } from '../lib/products';

export function Home() {
  const why = [
    [ShieldCheck, 'Secure Payments'], [PackageCheck, 'Quality Products'], [Truck, 'Fast Delivery'], [RefreshCw, 'Easy Returns'], [Headphones, 'Customer Support']
  ] as const;
  return (
    <>
      <section className="overflow-hidden bg-slate-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div><motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl font-black md:text-8xl"><span className="text-cyan-300">MASTI</span> MART</motion.h1><p className="mt-5 text-2xl text-slate-300">Discover Products You'll Love.</p><div className="mt-8 flex flex-wrap gap-4"><Link className="rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-4 font-bold" to="/shop">Shop Now</Link><a className="rounded-2xl border border-white/20 px-6 py-4 font-bold" href="#deals">Explore Deals</a></div></div>
          <div className="relative h-80"><div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-300 via-indigo-500 to-fuchsia-500 opacity-70 blur-3xl" /><div className="absolute inset-12 rounded-[3rem] border border-white/20 bg-white/10 backdrop-blur" /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-black">Featured Categories</h2><div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-7">{categories.map((category) => <Link className="rounded-3xl bg-slate-100 p-5 font-bold hover:bg-indigo-100" to={`/shop?category=${encodeURIComponent(category)}`} key={category}>{category}</Link>)}</div></section>
      <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-black">Trending Products</h2><div className="mt-6 grid gap-6 md:grid-cols-3 lg:grid-cols-4">{demoProducts.filter((product) => product.featured).map((product) => <ProductCard product={product} key={product.id} />)}</div></section>
      <section id="deals" className="bg-gradient-to-r from-slate-950 to-indigo-950 px-6 py-16 text-white"><div className="mx-auto max-w-7xl"><h2 className="text-4xl font-black">Flash Deals end in 05:59:59</h2><p className="mt-2 text-slate-300">Every checkout is recalculated on the backend to prevent price manipulation.</p></div></section>
      <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-black">Why MASTI MART?</h2><div className="mt-6 grid gap-4 md:grid-cols-5">{why.map(([Icon, title]) => <div className="rounded-3xl border bg-white p-5 shadow" key={title}><Icon className="text-indigo-600" /><b>{title}</b></div>)}</div></section>
      <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-black">Happy Customers</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{['Fast delivery and easy checkout.', 'Premium look, genuine prices.', 'Tracking was clear end-to-end.'].map((review) => <blockquote className="rounded-3xl bg-white p-6 shadow" key={review}>“{review}”<br /><b>- Verified buyer</b></blockquote>)}</div></section>
    </>
  );
}
