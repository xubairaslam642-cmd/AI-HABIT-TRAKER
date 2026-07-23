import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { missingConfigMessage } from './authConstants'

function buildRedirectUrl(path: string) {
  if (typeof window === 'undefined') {
    return path
  }

  const baseUrl = window.location.origin
  if (path.startsWith('http')) {
    return path
  }

  return `${baseUrl}${path}`
}

type AuthContextValue = {
  session: Session | null
  loading: boolean
  error: string | null
  message: string | null
  isAuthenticated: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  clearFeedback: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    // Initialize the auth session once so protected routes can respond immediately on reload.
    if (!supabase) {
      setLoading(false)
      setError('Supabase is not configured. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY values to continue.')
      return
    }

    let isMounted = true

    const initializeSession = async () => {
      if (!supabase) {
        setLoading(false)
        return
      }

      const { data, error: sessionError } = await supabase.auth.getSession()

      if (!isMounted) {
        return
      }

      if (sessionError) {
        setError(sessionError.message)
      } else {
        setSession(data.session)
      }

      setLoading(false)
    }

    initializeSession()

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession)
      if (currentSession) {
        setError(null)
        setMessage(null)
      }
    })

    return () => {
      isMounted = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  const clearFeedback = useCallback(() => {
    setError(null)
    setMessage(null)
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      setError(missingConfigMessage)
      return
    }

    setLoading(true)
    clearFeedback()

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })

    if (signInError) {
      setError(signInError.message)
    } else {
      setMessage('Signed in successfully.')
    }

    setLoading(false)
  }, [clearFeedback])

  const signUp = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      setError(missingConfigMessage)
      return
    }

    setLoading(true)
    clearFeedback()

    const { error: signUpError } = await supabase.auth.signUp({ email, password })

    if (signUpError) {
      setError(signUpError.message)
    } else {
      setMessage('Account created. Check your inbox to confirm your email if required.')
    }

    setLoading(false)
  }, [clearFeedback])

  const signOut = useCallback(async () => {
    if (!supabase) {
      setError(missingConfigMessage)
      return
    }

    setLoading(true)
    clearFeedback()

    const { error: signOutError } = await supabase.auth.signOut()

    if (signOutError) {
      setError(signOutError.message)
    } else {
      setSession(null)
      setMessage('Signed out successfully.')
    }

    setLoading(false)
  }, [clearFeedback])

  const resetPassword = useCallback(async (email: string) => {
    if (!supabase) {
      setError(missingConfigMessage)
      return
    }

    setLoading(true)
    clearFeedback()

    const redirectTo = buildRedirectUrl('/auth/callback')
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })

    if (resetError) {
      setError(resetError.message)
    } else {
      setMessage('Password reset instructions were sent to your email.')
    }

    setLoading(false)
  }, [clearFeedback])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      loading,
      error,
      message,
      isAuthenticated: Boolean(session),
      signIn,
      signUp,
      signOut,
      resetPassword,
      clearFeedback,
    }),
    [clearFeedback, error, loading, message, resetPassword, session, signIn, signOut, signUp],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
