import { createClient } from '@supabase/supabase-js';
export const supabase=createClient(import.meta.env.VITE_SUPABASE_URL||'https://example.supabase.co',import.meta.env.VITE_SUPABASE_ANON_KEY||'demo-anon-key');
export const hasSupabase=Boolean(import.meta.env.VITE_SUPABASE_URL&&import.meta.env.VITE_SUPABASE_ANON_KEY);
