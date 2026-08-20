const sections = ['Products: add/edit/delete/import CJ/update stock/publish', 'Orders: payment, order, CJ and tracking status', 'Customers: account and order history', 'Coupons: percentage/fixed/expiry/minimum/limits', 'CJ Sync Center: products, inventory, orders, tracking, retries'];
const stats = ['Revenue', 'Orders', 'Customers', 'Products', 'Pending orders', 'Paid orders', 'Failed payments', 'CJ fulfillment status'];

export function Admin() {
  return <section className="mx-auto max-w-7xl px-6 py-10"><h1 className="text-4xl font-black">Admin Dashboard</h1><p className="rounded-2xl bg-amber-50 p-4">Admin writes must go through Supabase `admin_users` authorization and service-role Netlify Functions after deployment.</p><div className="mt-6 grid gap-4 md:grid-cols-4">{stats.map((stat) => <div className="rounded-3xl bg-white p-6 shadow" key={stat}><b>{stat}</b><p className="text-3xl font-black">—</p></div>)}</div>{sections.map((section) => <div className="mt-4 rounded-3xl border p-5" key={section}>{section}</div>)}</section>;
}
