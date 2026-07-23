import { ArrowLeft, Mail, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BenefitList } from '../components/marketing/BenefitList'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { InputField } from '../components/ui/InputField'
import { useAuth } from '../context/AuthContext'
import { loginBenefits } from '../lib/marketingContent'

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn, signUp, resetPassword, loading, error, message, clearFeedback } = useAuth()

  const heading = useMemo(() => (mode === 'login' ? 'Sign in' : 'Create account'), [mode])
  const subheading = useMemo(() => (mode === 'login' ? 'Access your dashboard' : 'Start your first secure streak'), [mode])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearFeedback()

    if (mode === 'login') {
      await signIn(email, password)
      return
    }

    await signUp(email, password)
  }

  const handleForgotPassword = async () => {
    if (!email) {
      return
    }

    clearFeedback()
    await resetPassword(email)
  }

  return (
    <PageShell className="flex items-center py-6 sm:py-8">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] p-8 sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_35%)]" />
          <div className="relative">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-sm text-slate-700 transition hover:bg-white"
            >
              <ArrowLeft size={16} /> Back home
            </Link>

            <div className="mt-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                <ShieldCheck size={14} />
                Secure access
              </div>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                Continue your calm streak with a more thoughtful routine.
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                Your progress, reflections, and daily rhythm stay in sync with a polished experience designed to feel effortless.
              </p>
            </div>

            <BenefitList items={loginBenefits} />
          </div>
        </section>

        <section className="p-8 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-emerald-700">{heading}</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-900">{subheading}</h3>
            </div>
            <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
              Secure
            </div>
          </div>

          {error ? (
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          {message ? (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {message}
            </div>
          ) : null}

          <form className="mt-8 space-y-4" noValidate onSubmit={handleSubmit}>
            <InputField
              label="Email address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={16} />}
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <InputField
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={<LockKeyhole size={16} />}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'login' ? 'signup' : 'login')
                  clearFeedback()
                }}
                className="text-emerald-700 transition hover:text-emerald-800"
              >
                {mode === 'login' ? 'Create an account' : 'Back to sign in'}
              </button>
              <button type="button" onClick={() => void handleForgotPassword()} className="text-emerald-700 transition hover:text-emerald-800">
                Forgot password?
              </button>
            </div>

            <Button fullWidth className="mt-2" disabled={loading} type="submit">
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </Button>
          </form>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            {mode === 'login' ? 'No account yet?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login')
                clearFeedback()
              }}
              className="font-semibold text-emerald-700 transition hover:text-emerald-800"
            >
              {mode === 'login' ? 'Create one here' : 'Sign in here'}
            </button>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
