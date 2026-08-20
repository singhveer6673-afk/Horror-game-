import { hasSupabaseConfig } from '../lib/supabase';

export function Account() {
  return <section className="mx-auto max-w-5xl px-6 py-10"><h1 className="text-4xl font-black">Account</h1><p>{hasSupabaseConfig ? 'Supabase Auth is configured.' : 'Add Supabase env vars to enable email/password, Google, verification and reset flows.'}</p>{['Profile', 'Orders', 'Addresses', 'Wishlist', 'Security', 'Logout'].map((section) => <div className="mt-4 rounded-3xl border p-5" key={section}>{section}</div>)}</section>;
}
