import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PageShell } from '../components/layout/PageShell'
import { supabase } from '../lib/supabase'

export function AuthCallbackPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('Finishing up your secure sign-in…')

  useEffect(() => {
    const finalizeAuth = async () => {
      const searchParams = new URLSearchParams(location.search)
      const error = searchParams.get('error')
      const errorDescription = searchParams.get('error_description')
      const code = searchParams.get('code')

      if (error) {
        setStatus('error')
        setMessage(errorDescription ?? 'We could not complete that request. Please try again.')
        return
      }

      if (!supabase) {
        setStatus('error')
        setMessage('Supabase is not configured for this environment.')
        return
      }

      try {
        if (code) {
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
          if (exchangeError) {
            throw exchangeError
          }
        }

        setStatus('success')
        setMessage('Authentication is complete. Redirecting you to your dashboard…')
        window.setTimeout(() => navigate('/app', { replace: true }), 800)
      } catch (authError) {
        const fallbackMessage = authError instanceof Error ? authError.message : 'We could not complete authentication.'
        setStatus('error')
        setMessage(fallbackMessage)
        window.setTimeout(() => navigate('/login?status=confirmed', { replace: true }), 1200)
      }
    }

    void finalizeAuth()
  }, [location.search, navigate])

  return (
    <PageShell className="flex items-center justify-center py-10 sm:py-16">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Secure handoff</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">
          {status === 'success' ? 'You are all set' : status === 'error' ? 'We hit a snag' : 'Finishing up'}
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">{message}</p>
      </div>
    </PageShell>
  )
}
