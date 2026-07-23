import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search, Settings2 } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { useHabits } from '../hooks/useHabits'
import { HabitCard } from '../components/habits/HabitCard'
import { HabitDashboard } from '../components/habits/HabitDashboard'
import { HabitForm } from '../components/habits/HabitForm'
import { EmptyState } from '../components/common/EmptyState'
import { LoadingState } from '../components/common/LoadingState'
import type { Habit, HabitDraft } from '../types/habit'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function DashboardPage() {
  useDocumentTitle('Dashboard')
  const { activeHabits, draft, setDraft, createHabit, archiveHabit, updateHabit, toggleCheckIn } = useHabits()
  const [query, setQuery] = useState('')
  const [, setComposerOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)
  const [loading, setLoading] = useState(false)

  const filteredHabits = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) {
      return activeHabits
    }

    return activeHabits.filter((habit) => habit.title.toLowerCase().includes(value) || habit.category.toLowerCase().includes(value))
  }, [activeHabits, query])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft.title.trim()) {
      return
    }

    setLoading(true)
    setTimeout(() => {
      if (editingHabit) {
        updateHabit(editingHabit.id, {
          title: draft.title,
          description: draft.description,
          category: draft.category,
          frequency: draft.frequency,
          color: draft.color,
        })
      } else {
        createHabit(draft)
      }

      setComposerOpen(false)
      setEditingHabit(null)
      setLoading(false)
    }, 220)
  }

  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit)
    setDraft({
      title: habit.title,
      description: habit.description,
      category: habit.category,
      frequency: habit.frequency,
      color: habit.color,
    })
    setComposerOpen(true)
  }

  const resetComposer = () => {
    setComposerOpen(false)
    setEditingHabit(null)
    setDraft({
      title: '',
      description: '',
      category: 'Wellness',
      frequency: 'daily',
      color: 'from-emerald-500 to-teal-500',
    })
  }

  return (
    <PageShell className="py-6 sm:py-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Daily rhythm</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Your habits, thoughtfully organized.</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="gap-2">
              <Settings2 size={16} /> Preferences
            </Button>
            <Button onClick={() => setComposerOpen(true)} className="gap-2">
              <Plus size={16} /> New habit
            </Button>
          </div>
        </header>

        <div className="mt-6">
          <HabitDashboard habits={activeHabits} />
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              aria-label="Search habits"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search habits"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-emerald-500"
            />
          </div>
          <p className="text-sm text-slate-500">{filteredHabits.length} habit{filteredHabits.length === 1 ? '' : 's'} in view</p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            {loading ? (
              <LoadingState />
            ) : filteredHabits.length > 0 ? (
              <AnimatePresence mode="popLayout">
                {filteredHabits.map((habit) => (
                  <motion.div key={habit.id} layout>
                    <HabitCard
                      habit={habit}
                      onCheckIn={toggleCheckIn}
                      onArchive={archiveHabit}
                      onEdit={handleEdit}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <EmptyState title="No habits Yet" description="Create your first ritual and turn it into part of your weekly rhythm." />
            )}
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Habit composer</p>
                <p className="text-sm text-slate-500">Create thoughtful routines that feel worth keeping.</p>
              </div>
              <Button variant="secondary" onClick={resetComposer}>Reset</Button>
            </div>

            <div className="mt-5">
              <HabitForm
                draft={draft}
                onChange={(updates: Partial<HabitDraft>) => setDraft((current) => ({ ...current, ...updates }))}
                onSubmit={handleSubmit}
                submitLabel={editingHabit ? 'Save changes' : 'Create habit'}
              />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
