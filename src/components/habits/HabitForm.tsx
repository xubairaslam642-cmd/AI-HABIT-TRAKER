import type { FormEvent } from 'react'
import { Button } from '../ui/Button'
import { InputField } from '../ui/InputField'
import type { HabitDraft } from '../../types/habit'

type HabitFormProps = {
  draft: HabitDraft
  onChange: (updates: Partial<HabitDraft>) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  submitLabel: string
}

const categories = ['Wellness', 'Focus', 'Mindset', 'Lifestyle', 'Learning', 'Health'] as const
const frequencies = ['daily', 'weekly', 'custom'] as const
const colors = ['from-emerald-500 to-teal-500', 'from-sky-500 to-indigo-500', 'from-violet-500 to-fuchsia-500', 'from-amber-500 to-orange-500'] as const

export function HabitForm({ draft, onChange, onSubmit, submitLabel }: HabitFormProps) {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <InputField
        label="Habit name"
        value={draft.title}
        onChange={(event) => onChange({ title: event.target.value })}
        placeholder="Morning stretch"
      />

      <label className="block space-y-2 text-sm text-slate-700">
        <span className="font-medium">Description</span>
        <textarea
          value={draft.description}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder="Describe the action you want to make feel effortless."
          className="min-h-[100px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-emerald-500"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block space-y-2 text-sm text-slate-700">
          <span className="font-medium">Category</span>
          <select
            value={draft.category}
            onChange={(event) => onChange({ category: event.target.value as HabitDraft['category'] })}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2 text-sm text-slate-700">
          <span className="font-medium">Frequency</span>
          <select
            value={draft.frequency}
            onChange={(event) => onChange({ frequency: event.target.value as HabitDraft['frequency'] })}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
          >
            {frequencies.map((frequency) => (
              <option key={frequency} value={frequency}>
                {frequency}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-700">Color</p>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => onChange({ color })}
              className={`h-10 w-10 rounded-full bg-gradient-to-r ${color} ${draft.color === color ? 'ring-2 ring-slate-900 ring-offset-2' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  )
}
