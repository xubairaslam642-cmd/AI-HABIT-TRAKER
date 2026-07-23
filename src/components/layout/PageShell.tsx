import type { ReactNode } from 'react'

type PageShellProps = {
  children: ReactNode
  className?: string
}

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <div className={`min-h-screen bg-[linear-gradient(135deg,_#f8fafc_0%,_#f3f4f6_55%,_#eef2ff_100%)] text-slate-900 ${className}`.trim()}>
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">{children}</div>
    </div>
  )
}
