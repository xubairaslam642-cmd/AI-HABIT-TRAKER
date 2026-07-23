import { ArrowLeft, LogOut, ShieldCheck } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { PageShell } from '../components/layout/PageShell'
import { useAuth } from '../context/AuthContext'

type ProtectedPageProps = {
  onBackToHome?: () => void
}

export function ProtectedPage({ onBackToHome }: ProtectedPageProps) {
  const { signOut, loading, session } = useAuth()

  return (
    <PageShell className="flex items-center py-6 sm:py-8">
      <div className="w-full rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-[0_30px_90px_-24px_rgba(2,6,23,0.95)] shadow-slate-950/60 backdrop-blur-xl sm:p-10">
        <button
          type="button"
          onClick={() => onBackToHome?.()}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/15"
        >
          <ArrowLeft size={16} /> Back home
        </button>

        <div className="mt-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-200">
            <ShieldCheck size={14} />
            Protected area
          </div>

          <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
            You are signed in and your session is active.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Your Supabase authentication session is now available to the app. The rest of the product experience will be wired in later milestones.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
            Signed in as <span className="font-semibold text-white">{session?.user?.email ?? 'your account'}</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => void signOut()} className="gap-2" disabled={loading}>
              <LogOut size={16} /> {loading ? 'Signing out...' : 'Sign out'}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
