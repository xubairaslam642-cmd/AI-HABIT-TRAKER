export type HabitCategory = 'Wellness' | 'Focus' | 'Mindset' | 'Lifestyle' | 'Learning' | 'Health'

export type HabitFrequency = 'daily' | 'weekly' | 'custom'

export type Habit = {
  id: string
  title: string
  description: string
  category: HabitCategory
  frequency: HabitFrequency
  color: string
  archived: boolean
  createdAt: string
  updatedAt: string
  checkIns: string[]
}

export type HabitDraft = {
  title: string
  description: string
  category: HabitCategory
  frequency: HabitFrequency
  color: string
}
