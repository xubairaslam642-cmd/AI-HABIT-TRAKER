import { useMemo, useState } from 'react'
import { getSeedHabits } from '../lib/habitData'
import type { Habit, HabitDraft } from '../types/habit'

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => getSeedHabits())
  const [draft, setDraft] = useState<HabitDraft>({
    title: '',
    description: '',
    category: 'Wellness',
    frequency: 'daily',
    color: 'from-emerald-500 to-teal-500',
  })

  const activeHabits = useMemo(() => habits.filter((habit) => !habit.archived), [habits])
  const archivedHabits = useMemo(() => habits.filter((habit) => habit.archived), [habits])

  const createHabit = (nextHabit: HabitDraft) => {
    const timestamp = new Date().toISOString()
    const habit: Habit = {
      id: `habit-${Date.now()}`,
      ...nextHabit,
      archived: false,
      createdAt: timestamp,
      updatedAt: timestamp,
      checkIns: [],
    }

    setHabits((current) => [habit, ...current])
    setDraft({
      title: '',
      description: '',
      category: 'Wellness',
      frequency: 'daily',
      color: 'from-emerald-500 to-teal-500',
    })
  }

  const updateHabit = (habitId: string, updates: Partial<Habit>) => {
    setHabits((current) =>
      current.map((habit) => (habit.id === habitId ? { ...habit, ...updates, updatedAt: new Date().toISOString() } : habit)),
    )
  }

  const deleteHabit = (habitId: string) => {
    setHabits((current) => current.filter((habit) => habit.id !== habitId))
  }

  const archiveHabit = (habitId: string) => {
    updateHabit(habitId, { archived: true })
  }

  const toggleCheckIn = (habitId: string, date: string) => {
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== habitId) {
          return habit
        }

        const exists = habit.checkIns.includes(date)
        return {
          ...habit,
          checkIns: exists ? habit.checkIns.filter((item) => item !== date) : [...habit.checkIns, date],
          updatedAt: new Date().toISOString(),
        }
      }),
    )
  }

  return {
    habits,
    activeHabits,
    archivedHabits,
    draft,
    setDraft,
    createHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    toggleCheckIn,
  }
}
