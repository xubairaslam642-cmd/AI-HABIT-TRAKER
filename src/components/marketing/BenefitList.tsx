import type { ComponentType } from 'react'

type BenefitItem = {
  title: string
  icon: ComponentType<{ size?: number }>
}

type BenefitListProps = {
  items: BenefitItem[]
}

export function BenefitList({ items }: BenefitListProps) {
  return (
    <div className="mt-8 space-y-3">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm">
            <div className="rounded-full bg-slate-100 p-2 text-slate-700">
              <Icon size={16} />
            </div>
            <span className="text-sm text-slate-700">{item.title}</span>
          </div>
        )
      })}
    </div>
  )
}
