import type { ComponentType } from 'react'

type FeatureCard = {
  title: string
  description: string
  icon: ComponentType<{ size?: number }>
}

type FeatureGridProps = {
  items: FeatureCard[]
}

export function FeatureGrid({ items }: FeatureGridProps) {
  return (
    <div className="mt-4 grid gap-3 md:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.title} className="rounded-[1.35rem] border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Icon size={18} />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
          </div>
        )
      })}
    </div>
  )
}
