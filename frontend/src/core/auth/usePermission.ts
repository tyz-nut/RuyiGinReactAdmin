/**
 * 权限检查 Hook
 * 如意管理系统框架层 — core/auth/usePermission.ts
 */
import { useAuth } from './useAuth'
import type { AuthDirectiveValue } from './types'

export interface PermissionResult {
  allowed: boolean
  hasRole: (role: string | string[]) => boolean
  hasPermission: (permission: string | string[]) => boolean
  check: (value: AuthDirectiveValue) => boolean
}

export function usePermission(): PermissionResult {
  const { hasRole, hasPermission, user } = useAuth()

  const check = (value: AuthDirectiveValue): boolean => {
    if (!user) return false
    if (typeof value === 'string') return hasPermission(value)
    if (Array.isArray(value)) return hasPermission(value)

    const { permissions = [], mode = 'some', roles = [], roleMode = 'some' } = value
    if (roles.length > 0) {
      const roleOk = roleMode === 'every' ? roles.every((r) => hasRole(r)) : roles.some((r) => hasRole(r))
      if (!roleOk) return false
    }
    if (permissions.length > 0) {
      return mode === 'every' ? permissions.every((p) => hasPermission(p)) : permissions.some((p) => hasPermission(p))
    }
    return true
  }

  return { allowed: !!user, hasRole, hasPermission, check }
}
