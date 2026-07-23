import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

type ProtectedRouteProps = {
  children: ReactNode
  fallback?: ReactNode
}

export function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-sm text-slate-600">
        Checking your session...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <>{fallback ?? <Navigate to="/login" replace />}</>
  }

  return <>{children}</>
}
