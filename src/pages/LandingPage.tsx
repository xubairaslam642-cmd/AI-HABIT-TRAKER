import { ArrowRight, Play, Sparkles, ShieldCheck, BarChart3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FeatureGrid } from '../components/marketing/FeatureGrid'
import { HeroCard } from '../components/marketing/HeroCard'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { featureCards, heroStats } from '../lib/marketingContent'

export function LandingPage() {
  return (
    <PageShell>
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-3 shadow-[0_20px_60px_-28px_rgba(15,23,42,0.25)] backdrop-blur">
        <Link to="/" className="flex items-center gap-3" aria-label="AI Habit Tracker home">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Northstar</p>
            <p className="text-xs text-slate-500">A calmer way to build momentum</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Primary navigation">
          <Link to="/login" className="text-sm font-semibold text-slate-600 transition hover:text-slate-900">
            Log in
          </Link>
          <Button onClick={() => window.location.assign('/login')}>Get started</Button>
        </nav>
      </header>

      <main className="flex flex-1 items-center py-10 sm:py-14 lg:py-20">
        <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              <Sparkles size={14} />
              Designed for calm, consistent progress
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              A premium habit space for people building meaningful routines.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Organize your daily rituals, protect your focus, and stay motivated with a product that feels as thoughtful as your goals.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => window.location.assign('/login')} className="gap-2">
                Start your first streak <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" className="gap-2">
                <Play size={16} /> Watch the experience
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 shadow-sm backdrop-blur">
                  <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.06 }} className="relative" aria-label="Product preview">
            <div className="absolute inset-0 -translate-y-3 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-slate-100 to-transparent blur-3xl" />
            <HeroCard
              habits={[
                { title: 'Morning stretch', status: 'Completed', detail: 'Smart reminder synced' },
                { title: 'Deep work block', status: 'In progress', detail: 'AI pacing is on track' },
                { title: 'Evening reflection', status: 'Queued', detail: 'Gentle nudge ready' },
              ]}
            />
            <div className="mt-4 rounded-[1.5rem] border border-slate-200 bg-white/70 p-4 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.3)] backdrop-blur">
              <div className="flex items-center gap-2 text-slate-600">
                <BarChart3 size={16} />
                <span className="text-sm font-semibold">Momentum insights</span>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">Weekly progress, streak patterns, and reflection prompts stay organized in one calm workspace.</p>
            </div>
            <FeatureGrid items={featureCards} />
          </motion.section>
        </div>
      </main>
    </PageShell>
  )
}
