import type { Habit, HabitDraft } from '../types/habit'

const seedHabits: Habit[] = [
  {
    id: 'habit-1',
    title: 'Morning stretch',
    description: 'A brief reset to start the day with intention.',
    category: 'Wellness',
    frequency: 'daily',
    color: 'from-emerald-500 to-teal-500',
    archived: false,
    createdAt: '2026-07-01T08:30:00.000Z',
    updatedAt: '2026-07-01T08:30:00.000Z',
    checkIns: ['2026-07-20', '2026-07-21', '2026-07-22'],
  },
  {
    id: 'habit-2',
    title: 'Deep work block',
    description: 'Protect a focused sprint before notifications creep in.',
    category: 'Focus',
    frequency: 'daily',
    color: 'from-sky-500 to-indigo-500',
    archived: false,
    createdAt: '2026-07-02T09:00:00.000Z',
    updatedAt: '2026-07-02T09:00:00.000Z',
    checkIns: ['2026-07-20', '2026-07-22'],
  },
  {
    id: 'habit-3',
    title: 'Evening reflection',
    description: 'Capture the day in three slow notes before rest.',
    category: 'Mindset',
    frequency: 'daily',
    color: 'from-violet-500 to-fuchsia-500',
    archived: false,
    createdAt: '2026-07-03T21:00:00.000Z',
    updatedAt: '2026-07-03T21:00:00.000Z',
    checkIns: ['2026-07-19', '2026-07-21'],
  },
]

export const createHabitDraft = (): HabitDraft => ({
  title: '',
  description: '',
  category: 'Wellness',
  frequency: 'daily',
  color: 'from-emerald-500 to-teal-500',
})

export const getSeedHabits = (): Habit[] => seedHabits
