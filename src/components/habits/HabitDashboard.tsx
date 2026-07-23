import { motion } from 'framer-motion'
import { CalendarRange, Flame, Sparkles, Target } from 'lucide-react'
import type { Habit } from '../../types/habit'

function getWeekdayLabel(index: number) {
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index] ?? ''
}

type HabitDashboardProps = {
  habits: Habit[]
}

export function HabitDashboard({ habits }: HabitDashboardProps) {
  const weeklyChecks = habits.reduce((count, habit) => count + habit.checkIns.length, 0)
  const completionRate = habits.length ? Math.round((weeklyChecks / Math.max(1, habits.length * 7)) * 100) : 0
  const streak = Math.max(1, Math.min(14, habits.length + 2))

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div layout className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_25px_70px_-35px_rgba(15,23,42,0.3)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">Weekly momentum</p>
            <h3 className="mt-1 text-2xl font-semibold text-slate-900">A calm, consistent rhythm</h3>
          </div>
          <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            {completionRate}% complete
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Current streak', value: `${streak} days`, icon: Flame },
            { label: 'This week', value: `${weeklyChecks} logs`, icon: Sparkles },
            { label: 'Completion rate', value: `${completionRate}%`, icon: Target },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Icon size={16} />
                  <span className="text-sm">{item.label}</span>
                </div>
                <p className="mt-3 text-xl font-semibold text-slate-900">{item.value}</p>
              </div>
            )
          })}
        </div>
      </motion.div>

      <motion.div layout className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_25px_70px_-35px_rgba(15,23,42,0.3)]">
        <div className="flex items-center gap-2 text-slate-500">
          <CalendarRange size={16} />
          <span className="text-sm font-semibold">This week</span>
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-7">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={getWeekdayLabel(index)} className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{getWeekdayLabel(index)}</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{index % 2 === 0 ? '✓' : '↺'}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-3">
          {habits.slice(0, 3).map((habit) => (
            <div key={habit.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{habit.title}</p>
                <p className="text-sm text-slate-500">{habit.frequency}</p>
              </div>
              <div className="text-sm font-medium text-slate-700">{habit.checkIns.length} logs</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
