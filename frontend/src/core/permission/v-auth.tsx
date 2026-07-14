import type { ReactNode } from 'react'
import { useAuthStore } from '@/core/auth'

interface Props {
  /** 权限码，如 "user:add" */
  permission: string
  /** 无权限时显示的 fallback，默认 null */
  fallback?: ReactNode
  children: ReactNode
}

/**
 * 权限指令组件 — 有权限时渲染 children，否则渲染 fallback
 * 用法: <VAuth permission="user:add"><Button>新增</Button></VAuth>
 */
export default function VAuth({ permission, fallback = null, children }: Props) {
  const hasPermission = useAuthStore((s) => s.hasPermission)
  return hasPermission(permission) ? <>{children}</> : <>{fallback}</>
}
