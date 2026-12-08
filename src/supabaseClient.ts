import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseUrl.startsWith('https://')) {
  throw new Error('Invalid Supabase URL. Check environment variables.');
}

if (!supabaseAnonKey) {
  throw new Error('Supabase key is missing.');
}

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);