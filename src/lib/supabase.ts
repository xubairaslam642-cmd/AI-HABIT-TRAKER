import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''

// Keep auth state in sync with the browser so sessions survive refreshes and redirects.
const supabaseAuthConfig = {
  persistSession: true,
  autoRefreshToken: true,
  detectSessionInUrl: true,
} as const

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: supabaseAuthConfig,
    })
  : null

export type AuthSession = Session | null
