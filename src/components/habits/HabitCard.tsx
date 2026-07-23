import { Archive, CheckCircle2, Circle, PenLine, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Habit } from '../../types/habit'

type HabitCardProps = {
  habit: Habit
  onCheckIn: (habitId: string, date: string) => void
  onArchive: (habitId: string) => void
  onEdit: (habit: Habit) => void
}

export function HabitCard({ habit, onCheckIn, onArchive, onEdit }: HabitCardProps) {
  const today = new Date().toISOString().slice(0, 10)
  const completed = habit.checkIns.includes(today)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_25px_70px_-35px_rgba(15,23,42,0.3)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className={`inline-flex rounded-full bg-gradient-to-r ${habit.color} px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white`}>
            {habit.category}
          </div>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">{habit.title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{habit.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => onEdit(habit)} className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50">
            <PenLine size={16} />
          </button>
          <button type="button" onClick={() => onArchive(habit.id)} className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50">
            <Archive size={16} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Today</p>
          <p className="text-sm text-slate-500">{completed ? 'You completed this habit today.' : 'Log today’s check-in.'}</p>
        </div>
        <button
          type="button"
          onClick={() => onCheckIn(habit.id, today)}
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition ${completed ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-900 text-white'}`}
        >
          {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {completed ? 'Completed' : 'Check in'}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Sparkles size={14} />
          {habit.checkIns.length} check-ins logged
        </span>
        <span>Frequency: {habit.frequency}</span>
      </div>
    </motion.article>
  )
}
