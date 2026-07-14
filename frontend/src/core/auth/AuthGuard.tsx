/**
 * 路由守卫组件
 * 如意管理系统框架层 — core/auth/AuthGuard.tsx
 */
import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Spin } from 'antd'
import { useAuth } from './useAuth'
import { usePermission } from './usePermission'
import type { RouteMeta } from './types'

interface AuthGuardProps {
  children: React.ReactNode
  meta?: RouteMeta
  loginPath?: string
  forbiddenPath?: string
}

export const AuthGuard: React.FC<AuthGuardProps> = ({
  children, meta, loginPath = '/login', forbiddenPath = '/403',
}) => {
  const { isAuthenticated, loading } = useAuth()
  const { check } = usePermission()
  const location = useLocation()

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
      <Spin size="large" />
    </div>
  }

  if (meta?.ignoreAuth) return <>{children}</>
  if (!isAuthenticated) return <Navigate to={loginPath} state={{ from: location.pathname }} replace />

  if (meta?.roles || meta?.permissions) {
    const allowed = check({ permissions: meta.permissions ?? [], roles: meta.roles ?? [], mode: 'some', roleMode: 'some' })
    if (!allowed) return <Navigate to={forbiddenPath} replace />
  }

  return <>{children}</>
}
