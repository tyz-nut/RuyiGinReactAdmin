/**
 * RBAC 权限组件 AuthWrapper (v-auth 的 React 实现)
 * 如意管理系统框架层 — core/auth/AuthDirective.tsx
 */
import React, { useMemo } from 'react'
import { usePermission } from './usePermission'
import type { AuthDirectiveValue } from './types'

interface AuthWrapperProps {
  auth: AuthDirectiveValue
  children: React.ReactNode
  fallback?: React.ReactNode
}

export const AuthWrapper: React.FC<AuthWrapperProps> = ({ auth, children, fallback = null }) => {
  const { check } = usePermission()
  const allowed = useMemo(() => check(auth), [auth, check])
  if (allowed) return <>{children}</>
  return <>{fallback}</>
}

export function createAuthWrapper(defaultAuth: AuthDirectiveValue) {
  const Wrapped: React.FC<{ auth?: AuthDirectiveValue; children: React.ReactNode; fallback?: React.ReactNode }> = ({ auth, children, fallback }) => (
    <AuthWrapper auth={auth ?? defaultAuth} fallback={fallback}>{children}</AuthWrapper>
  )
  return Wrapped
}
