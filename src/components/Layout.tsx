import { Menu, Search, ShoppingCart, User } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const nav = [
  ['Home', '/'], ['Shop', '/shop'], ['Categories', '/categories'], ['Deals', '/deals'], ['Track Order', '/track-order']
];

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 text-white backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-2xl font-black tracking-tight"><span className="text-cyan-300">MASTI</span> MART</Link>
          <div className="hidden items-center gap-6 md:flex">{nav.map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}</div>
          <div className="flex items-center gap-3">
            <Link aria-label="Search products" to="/shop"><Search /></Link>
            <Link aria-label="Account" to="/account"><User /></Link>
            <Link aria-label="Cart" className="relative" to="/cart"><ShoppingCart /><b className="absolute -right-2 -top-2 rounded-full bg-indigo-500 px-1 text-xs">{items.length}</b></Link>
            <button aria-label="Open menu" className="md:hidden" onClick={() => setOpen(!open)}><Menu /></button>
          </div>
        </nav>
        {open && <div className="grid gap-3 bg-slate-900 p-4 md:hidden">{nav.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}</div>}
      </header>
      <main>{children}</main>
      <footer className="bg-slate-950 px-6 py-12 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div><h3 className="text-xl font-black text-white">MASTI MART</h3><p>Fun, premium and trustworthy shopping for India.</p></div>
          <div><h4 className="font-bold text-white">About</h4><p>About • Contact • FAQ • Social</p></div>
          <div><h4 className="font-bold text-white">Policies</h4><p>Shipping • Return • Privacy • Terms</p></div>
          <form><h4 className="font-bold text-white">Newsletter</h4><input className="mt-2 w-full rounded-xl px-4 py-3 text-slate-900" placeholder="Email address" /></form>
        </div>
      </footer>
    </>
  );
}
