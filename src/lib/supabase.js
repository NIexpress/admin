import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = !!(supabaseUrl && supabaseAnonKey);

console.log("Supabase Connection Check:", {
  urlExists: !!supabaseUrl,
  keyExists: !!supabaseAnonKey
});

// Create a safe client proxy if not configured to prevent crashes on import
export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : new Proxy({}, {
      get(target, prop) {
        return () => {
          console.warn(`Supabase client called but it is not configured. Missing environment variables.`);
          return {
            select: () => Promise.resolve({ data: [], error: null }),
            from: () => ({
              select: () => ({
                order: () => Promise.resolve({ data: [], error: null }),
                eq: () => Promise.resolve({ data: [], error: null })
              }),
              delete: () => Promise.resolve({ data: [], error: null }),
            }),
            order: () => Promise.resolve({ data: [], error: null }),
          };
        };
      }
    });

export { isConfigured };
