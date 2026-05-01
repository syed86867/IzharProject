import { createClient } from '@supabase/supabase-js'

let supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
let supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

if (!supabaseUrl || !supabaseAnonKey) {
  // createClient(undefined, ...) throws — app would show a blank screen. Use placeholders so UI still loads.
  // eslint-disable-next-line no-console
  console.warn(
    'Supabase env vars missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env — using placeholders until then (API calls will fail).',
  )
  supabaseUrl = supabaseUrl || 'https://placeholder.supabase.co'
  supabaseAnonKey =
    supabaseAnonKey ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiJ9.placeholder'
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
