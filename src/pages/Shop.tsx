import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { categories, demoProducts } from '../lib/products';

const sortOptions = ['Popular', 'Newest', 'Price low to high', 'Price high to low', 'Rating', 'Discount'];

export function Shop() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('Popular');
  const [available, setAvailable] = useState(false);
  const products = useMemo(() => demoProducts
    .filter((product) => (!query || `${product.name} ${product.description} ${product.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())) && (!category || product.category === category) && (!available || product.stock > 0))
    .sort((a, b) => sort === 'Price low to high' ? a.price - b.price : sort === 'Price high to low' ? b.price - a.price : sort === 'Rating' ? b.rating - a.rating : sort === 'Discount' ? b.discount - a.discount : 0), [query, category, sort, available]);
  return <section className="mx-auto max-w-7xl px-6 py-10"><h1 className="text-4xl font-black">Shop</h1><div className="my-6 grid gap-3 rounded-3xl bg-slate-100 p-4 md:grid-cols-4"><input className="rounded-xl p-3" placeholder="Search products, tags, categories" value={query} onChange={(event) => setQuery(event.target.value)} /><select className="rounded-xl p-3" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select className="rounded-xl p-3" value={sort} onChange={(event) => setSort(event.target.value)}>{sortOptions.map((item) => <option key={item}>{item}</option>)}</select><label className="p-3"><input type="checkbox" checked={available} onChange={(event) => setAvailable(event.target.checked)} /> In stock only</label></div>{products.length ? <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="rounded-3xl border p-12 text-center">No products found. Try another search.</div>}</section>;
}
