import { Sparkles } from 'lucide-react'

export function LoadingState() {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-[1.75rem] border border-slate-200/80 bg-white p-8 shadow-[0_20px_70px_-36px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <Sparkles size={16} />
        </span>
        <div>
          <p className="text-slate-900">Preparing your experience…</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">calm and focused</p>
        </div>
      </div>
    </div>
  )
}
