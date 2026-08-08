import { createClient } from '@supabase/supabase-js';

// Read from environment variables (works on localhost with .env)
// Fall back to hardcoded values for production (Cloudflare Pages)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ghiydlxlvrfkgzngnonk.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoaXlkbHhsdnJma2d6bmdub25rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0MTg3NDcsImV4cCI6MjA4ODk5NDc0N30.sNJwfPB5c3AxxlCfm3F9hOtM4nas64U7sIU5kxtEZWY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export const isConfigured = true;
