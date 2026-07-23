import { CheckCircle2 } from 'lucide-react'

type HabitItem = {
  title: string
  status: string
  detail: string
}

type HeroCardProps = {
  habits: HabitItem[]
}

export function HeroCard({ habits }: HeroCardProps) {
  return (
    <div className="relative rounded-[2rem] border border-slate-200/80 bg-white p-4 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] sm:p-5">
      <div className="rounded-[1.5rem] border border-slate-200/80 bg-slate-50 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Today’s focus</p>
            <p className="mt-1 text-sm text-slate-500">A calm rhythm for your goals</p>
          </div>
          <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            3 habits
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {habits.map((habit) => (
            <div key={habit.title} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{habit.title}</p>
                  <p className="text-xs text-slate-500">{habit.detail}</p>
                </div>
              </div>
              <span className="text-sm text-slate-600">{habit.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
