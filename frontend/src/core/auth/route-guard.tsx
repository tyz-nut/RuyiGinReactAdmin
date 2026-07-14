import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuthStore } from './auth-store'

interface Props {
  children: ReactNode
  /** 需要的权限码，不传仅校验登录态 */
  permission?: string
}

/** 路由守卫 — 校验登录态 + 可选权限 */
export default function RouteGuard({ children, permission }: Props) {
  const { isLoggedIn, hasPermission } = useAuthStore()
  const location = useLocation()

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (permission && !hasPermission(permission)) {
    return <Navigate to="/403" replace />
  }

  return <>{children}</>
}
